"""Live headless storefronts compared with Shopify theme stores (Dec 2026).

Step 1 (discover): Serper searches for headless and Shopify store showcase articles. Every outbound domain those
        articles link to becomes a candidate, plus the result domains themselves.
Step 2: each candidate home page is fetched once and classified from its own response:
          hydrogen  - Shopify Hydrogen: a powered-by/oxygen header, or React Router/Remix context plus Shopify CDN assets
          next      - Next.js storefront (/_next/ assets or __NEXT_DATA__) with Shopify or BigCommerce assets, no theme
          theme     - Shopify Liquid theme (Shopify.theme object in the HTML)
        Anything else is dropped. One product page is taken from the home page's own /products/ links.
Step 3: PageSpeed Insights (mobile, Lighthouse) on the home and product page. Recorded per page: score, lab LCP,
        page weight, JavaScript split into the store's own and third-party, Chrome UX Report field LCP where Google
        has it, and whether the product page's first HTML already carries Product structured data.
Stores are stored by ID only in dataset.json; the ID-to-URL map goes to output/ (git-ignored).
Run: py -3.13 collect.py            (discover + measure; re-runnable, results change as the stores change)
"""
import json, pathlib, re, statistics, sys, time, urllib.parse, urllib.request
from collections import Counter
from concurrent.futures import ThreadPoolExecutor

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / 'wix-third-party-scripts'))
from collect import S, serper, psi, site_of, UA  # same keys, Serper and PageSpeed helpers as the Wix sample

ROOT = pathlib.Path(__file__).resolve().parent
REPO = ROOT.parents[3]
OUT = REPO / 'output'
PER_GROUP = 30
QUERIES = ['shopify hydrogen store examples', 'built with shopify hydrogen brands', 'headless shopify store examples',
           'headless shopify brands list', 'shopify oxygen hydrogen live storefronts', 'next.js shopify storefront brands examples',
           'bigcommerce catalyst storefront examples', 'headless bigcommerce store examples', 'headless commerce brand examples',
           'best shopify store examples', 'best shopify stores design inspiration', 'shopify plus brands examples',
           'shopify theme store examples fashion', 'shopify dawn theme live store examples', 'top shopify stores list']
SKIP = re.compile(r'shopify\.(com|dev|io)$|myshopify|bigcommerce\.com$|vercel|netlify|github|medium\.com|youtube|twitter|x\.com$|'
                  r'facebook|instagram|linkedin|pinterest|reddit|tiktok|google|apple\.com|amazon|wikipedia|wordpress\.org|'
                  r'cloudflare|w3\.org|schema\.org|gravatar|wp\.com|cdn|apps\.|substack|hubspot|typeform|calendly|klaviyo')


def fetch(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=25) as r:
        return r.geturl(), {k.lower(): v for k, v in r.headers.items()}, r.read().decode('utf-8', 'replace')


def classify(headers, html):
    hv = ' '.join(f'{k}:{v}' for k, v in headers.items()).lower()
    shopify_assets = 'cdn.shopify.com' in html
    if 'Shopify.theme' in html:
        return 'theme'
    if 'hydrogen' in hv or 'oxygen' in hv or (shopify_assets and ('__remixContext' in html or '__reactRouterContext' in html)):
        return 'hydrogen'
    if ('/_next/' in html or '__NEXT_DATA__' in html) and (shopify_assets or 'bigcommerce' in html.lower()):
        return 'next'
    return None


def product_page(final, html):
    host = urllib.parse.urlparse(final).netloc
    for h in re.findall(r'href="([^"]*/products/[^"#?]+)', html):
        u = urllib.parse.urljoin(final, h)
        if urllib.parse.urlparse(u).netloc == host:
            return u
    return None


def candidates():
    seen = set()
    for q in QUERIES:
        for hit in serper(q):
            for url in [hit['link']]:
                seen.add(urllib.parse.urlparse(url).netloc.lower().removeprefix('www.'))
            try:  # showcase articles: every outbound link is a possible store
                final, _, html = fetch(hit['link'])
            except Exception:
                continue
            src = site_of(urllib.parse.urlparse(final).netloc)
            for h in re.findall(r'href="(https?://[^"/]+)', html):
                host = urllib.parse.urlparse(h).netloc.lower().removeprefix('www.')
                if host and site_of(host) != src:
                    seen.add(host)
    return sorted(h for h in seen if h and not SKIP.search(h))


def measure(url, own):
    data = psi(url); lh = data['lighthouseResult']; au = lh['audits']
    refused = [w for w in lh.get('runWarnings') or [] if 'Status code' in w]
    if refused:  # the server sent an error page, so every figure would describe that page and not the store
        raise ValueError(refused[0])
    own_js = third_js = 0
    for r in au.get('network-requests', {}).get('details', {}).get('items', []):
        if r.get('resourceType') != 'Script':
            continue
        host = urllib.parse.urlparse(r.get('url', '')).netloc.lower()
        if not host:
            continue
        if site_of(host) == own or 'shopify' in host or 'bigcommerce' in host or host.endswith('.vercel.app'):
            own_js += r.get('transferSize', 0)
        else:
            third_js += r.get('transferSize', 0)
    field = data.get('loadingExperience') or {}
    return {'performance_score': round(lh['categories']['performance']['score'] * 100),
            'lab_lcp_ms': int(au['largest-contentful-paint']['numericValue']),
            'page_bytes': int(au['total-byte-weight']['numericValue']),
            'own_js_bytes': own_js, 'third_party_js_bytes': third_js,
            'field_lcp_p75_ms': field.get('metrics', {}).get('LARGEST_CONTENTFUL_PAINT_MS', {}).get('percentile'),
            'field_scope': ('origin' if field.get('origin_fallback') else 'page') if field.get('metrics') else None,
            'lighthouse_version': lh.get('lighthouseVersion')}


def main():
    cands = candidates(); print(len(cands), 'candidate domains', flush=True)
    groups, tally = {'hydrogen': [], 'next': [], 'theme': []}, Counter()

    def check(host):
        try:
            final, headers, html = fetch(f'https://{host}/')
        except Exception:
            return host, None, None, None, None
        return host, final, classify(headers, html), product_page(final, html), headers.get('cache-control')

    with ThreadPoolExecutor(max_workers=8) as ex:
        for host, final, kind, prod, cache in ex.map(check, cands):
            if not final: tally['excluded: home page did not load'] += 1; continue
            if not kind: tally['excluded: not Hydrogen, Next.js commerce or a Shopify theme'] += 1; continue
            if not prod: tally[f'excluded: {kind}, no product link on home page'] += 1; continue
            groups[kind].append((final, prod))
    print({k: len(v) for k, v in groups.items()}, dict(tally), flush=True)
    headless = (groups['hydrogen'] + groups['next'])[:PER_GROUP * 2]
    todo = [('hydrogen' if x in groups['hydrogen'] else 'next', x) for x in headless] + [('theme', x) for x in groups['theme'][:max(PER_GROUP, len(headless))]]

    def run(item):
        i, (kind, (home, prod)) = item
        own = site_of(urllib.parse.urlparse(home).netloc)
        try:
            _, _, phtml = fetch(prod)
            schema = bool(re.search(r'application/ld\+json[^>]*>[^<]*"@type"\s*:\s*"Product"', phtml))
            h, p = measure(home, own), measure(prod, own)
        except Exception as e:
            print(f'{kind} {i} failed: {type(e).__name__}', flush=True); return None
        return {'id': f'{"H" if kind != "theme" else "T"}{i + 1:02d}', 'storefront': kind, 'home': h, 'product': p,
                'product_schema_in_first_html': schema, 'fetched': time.strftime('%Y-%m-%d'), '_urls': [home, prod]}

    with ThreadPoolExecutor(max_workers=4) as ex:
        rows = [r for r in ex.map(run, enumerate(todo)) if r]
    OUT.mkdir(exist_ok=True)
    (OUT / 'headless-vs-theme-urls.json').write_text(json.dumps({r['id']: r.pop('_urls') for r in rows}, indent=1), encoding='utf-8')
    med = lambda xs: round(statistics.median(xs), 1) if xs else None
    summary = {'collected': time.strftime('%Y-%m-%d'), 'selection': dict(tally), 'found': {k: len(v) for k, v in groups.items()}}
    for g, sel in (('headless', lambda r: r['storefront'] != 'theme'), ('theme', lambda r: r['storefront'] == 'theme')):
        rs = [r for r in rows if sel(r)]
        summary[g] = {'stores': len(rs), 'with_lab_results': len(rs), 'by_storefront': dict(Counter(r['storefront'] for r in rs)),
                      'product_schema_in_first_html': sum(r['product_schema_in_first_html'] for r in rs)}
        for page in ('home', 'product'):
            summary[g][page] = {'median_score': med([r[page]['performance_score'] for r in rs]),
                                'median_lab_lcp_s': med([r[page]['lab_lcp_ms'] / 1000 for r in rs]),
                                'median_page_mb': med([r[page]['page_bytes'] / 1048576 for r in rs]),
                                'median_own_js_kb': med([r[page]['own_js_bytes'] / 1024 for r in rs]),
                                'median_third_party_js_kb': med([r[page]['third_party_js_bytes'] / 1024 for r in rs]),
                                'field_lcp_p75_s_median': med([r[page]['field_lcp_p75_ms'] / 1000 for r in rs if r[page]['field_lcp_p75_ms']]),
                                'with_field_data': sum(1 for r in rs if r[page]['field_lcp_p75_ms'])}
    (ROOT / 'dataset.json').write_text(json.dumps({'summary': summary, 'stores': rows}, indent=1), encoding='utf-8')
    print(json.dumps(summary, indent=1))


if __name__ == '__main__':
    main()
