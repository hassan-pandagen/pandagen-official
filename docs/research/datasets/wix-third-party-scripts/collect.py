"""Live Wix sites: which third-party scripts load site-wide (7 Dec 2026).

Step 1: Serper searches (Wix footer wording plus a business type, US, unquoted) find candidate sites.
Step 2: each home page is fetched; it counts only if its HTML carries Wix's own markers
        (the "Wix.com Website Builder" generator tag, or static.wixstatic.com / parastorage.com assets).
        One inner page is picked from the home page's own links (about, contact, services first).
Step 3: PageSpeed Insights (mobile, Lighthouse) runs on both pages. From each run: page weight, JavaScript
        bytes split into Wix-owned and third-party, third-party script hosts, LCP and the LCP element type,
        plus Chrome UX Report field data where Google has enough traffic.
A third-party host that loads on both pages is counted as site-wide. That is an observation only: a script
that loads everywhere may still be in use (analytics, consent, a chat launcher shown on every page).
Sites are stored by ID only in dataset.json. The ID-to-URL map goes to output/ (git-ignored).
Run: py -3.13 collect.py   (re-runnable; results change as the sites change)
"""
import json, pathlib, re, statistics, time, urllib.parse, urllib.request
from collections import Counter
from concurrent.futures import ThreadPoolExecutor

ROOT = pathlib.Path(__file__).resolve().parent
REPO = ROOT.parents[3]
S = {}
for env in (REPO / '.env.local', REPO.parent / 'pandacodegen-crm/.env.local'):  # Serper key lives in the CRM repo
    for line in env.read_text(encoding='utf-8-sig').splitlines():
        if '=' in line and not line.lstrip().startswith('#'):
            k, v = line.split('=', 1); S.setdefault(k.strip(), v.strip().strip('"').strip("'"))

TYPES = ['photographer', 'restaurant', 'yoga studio', 'therapist', 'architect', 'bakery', 'law firm',
         'wedding planner', 'hair salon', 'dentist', 'nonprofit', 'interior designer', 'plumber', 'landscaper',
         'real estate agent', 'florist', 'tattoo studio', 'cafe', 'chiropractor', 'pet groomer', 'church', 'musician',
         'life coach', 'accountant']
PER_TYPE = 5
MAX_SITES = 60
QUERIES = ['proudly created with wix.com {}', '{} website wix', '{} wixsite', 'site created with wix {} near me',
           '{} wix studio website', 'made with wix {} services']  # free Serper plan rejects quotes
SKIP = re.compile(r'(^|\.)wix\.com$|wixsite\.com$|yelp\.|facebook\.|instagram\.|linkedin\.|pinterest\.|youtube\.|reddit\.|'
                  r'tripadvisor\.|theknot\.|weddingwire\.|google\.|wikipedia\.|tiktok\.|x\.com|twitter\.|apple\.com|amazon\.')
UA = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36'}
WIX_HOSTS = re.compile(r'(^|\.)(wix\.com|wixstatic\.com|parastorage\.com|wixapps\.net|wixsite\.com|wixmp\.com|wix-code\.com|editorx\.io|wix-host\.com)$')
PLATFORM = re.compile(r'(^|\.)sentry-cdn\.com$')  # loaded on every Wix site tested, incl. ones with no other scripts: Wix's error monitoring
CATEGORY = [  # first match wins; anything else is "other"
    ('analytics and ads', r'googletagmanager|google-analytics|doubleclick|googleadservices|googlesyndication|facebook\.net|'
                          r'facebook\.com|clarity\.ms|hotjar|tiktok|licdn|bing\.com|pinterest|pinimg|snapchat|segment|klaviyo|'
                          r'visitor-analytics|zi-scripts|clickagy|prospectdesk|cloudflareinsights|ahrefs|sitewit|omnisnippet'),
    ('code libraries and file hosting', r'cdnjs\.cloudflare|jsdelivr|b-cdn|bestfreecdn|jquery|ajax\.googleapis|digitaloceanspaces|unpkg'),
    ('apps hosted on Wix', r'wixappcloud\.com'),
    ('chat', r'tawk\.to|intercom|livechatinc|crisp\.chat|tidio|zendesk|zdassets|drift|hubspot|hs-scripts|olark|smartsupp'),
    ('fonts', r'fonts\.googleapis|fonts\.gstatic|typekit|fontawesome'),
    ('booking and forms', r'calendly|acuity|squareup|square\.site|vagaro|mindbodyonline|opentable|resy|jotform|typeform|'
                          r'mailchimp|list-manage|constantcontact|mailmunch|leadconnectorhq|getdeardoc'),
    ('embeds and widgets', r'elfsight|youtube|ytimg|vimeo|instagram|cdninstagram|maps\.googleapis|recaptcha|gstatic|'
                           r'trustpilot|addthis|sharethis|powr\.io|userway|accessibe|acsbapp|termly|cookiebot|onetrust|iubenda|clym|'
                           r'smartarget|kudobuzz|usercentrics|makkpressapps|blocky-app'),
]
INNER = re.compile(r'/(about|about-us|contact|contact-us|services|our-story|team|faq)/?$', re.I)


def serper(q):
    req = urllib.request.Request('https://google.serper.dev/search', data=json.dumps({'q': q, 'gl': 'us', 'num': 20}).encode(),
                                 headers={'X-API-KEY': S['SERPER_API_KEY'], 'Content-Type': 'application/json'})
    return json.load(urllib.request.urlopen(req, timeout=30)).get('organic', [])


def fetch(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
        return r.geturl(), r.read().decode('utf-8', 'replace')


def is_wix(html):
    return 'Wix.com Website Builder' in html or 'static.wixstatic.com' in html or 'parastorage.com' in html


def inner_page(final, html):
    host = urllib.parse.urlparse(final).netloc
    links = {urllib.parse.urljoin(final, h).split('#')[0].split('?')[0] for h in re.findall(r'href="([^"]+)"', html)}
    same = sorted(u for u in links if urllib.parse.urlparse(u).netloc == host and urllib.parse.urlparse(u).path not in ('', '/'))
    pref = [u for u in same if INNER.search(urllib.parse.urlparse(u).path)]
    return (pref or same or [None])[0]


def psi(url):
    q = urllib.parse.urlencode({'url': url, 'strategy': 'mobile', 'category': 'performance', 'key': S['PAGESPEED_API_KEY']})
    for attempt in range(3):
        try:
            return json.load(urllib.request.urlopen('https://www.googleapis.com/pagespeedonline/v5/runPagespeed?' + q, timeout=180))
        except Exception as e:  # PSI sometimes times out on heavy pages; retry twice
            err = e; time.sleep(10)
    raise err


def site_of(host):
    parts = host.lower().split('.')
    return '.'.join(parts[-3:]) if len(parts) > 2 and parts[-2] in ('co', 'com', 'org', 'net') and len(parts[-1]) == 2 else '.'.join(parts[-2:])


def first_node_snippet(obj):
    if isinstance(obj, dict):
        if obj.get('type') == 'node':
            return obj.get('snippet') or ''
        obj = list(obj.values())
    for v in obj if isinstance(obj, list) else []:
        found = first_node_snippet(v)
        if found:
            return found
    return ''


def category(host):
    return next((name for name, rx in CATEGORY if re.search(rx, host)), 'other')


def measure(url, own):
    data = psi(url); lh = data['lighthouseResult']; au = lh['audits']
    reqs = au.get('network-requests', {}).get('details', {}).get('items', [])
    wix_js = third_js = platform_js = 0; hosts = set()
    for r in reqs:
        if r.get('resourceType') != 'Script':
            continue
        host = urllib.parse.urlparse(r.get('url', '')).netloc.lower()
        size = r.get('transferSize', 0)
        if not host:
            continue  # inline or blob script
        if PLATFORM.search(host):
            platform_js += size
        elif WIX_HOSTS.search(host) or site_of(host) == own:
            wix_js += size
        else:
            third_js += size; hosts.add(host)
    snippet = first_node_snippet(au.get('lcp-breakdown-insight', {}).get('details', {})).lower()
    lcp_kind = 'image' if re.match(r'<(img|image|wow-image|picture)', snippet) or 'background' in snippet else \
               'video' if snippet.startswith('<video') else 'text' if snippet else None
    field = (data.get('loadingExperience') or {})
    return {
        'page_bytes': int(au['total-byte-weight']['numericValue']),
        'wix_js_bytes': wix_js, 'platform_monitoring_js_bytes': platform_js, 'third_party_js_bytes': third_js,
        'third_party_script_hosts': sorted(hosts),
        'lab_lcp_ms': int(au['largest-contentful-paint']['numericValue']), 'lcp_element': lcp_kind,
        'performance_score': round(lh['categories']['performance']['score'] * 100),
        'field_lcp_p75_ms': field.get('metrics', {}).get('LARGEST_CONTENTFUL_PAINT_MS', {}).get('percentile'),
        'field_scope': ('origin' if field.get('origin_fallback') else 'page') if field.get('metrics') else None,
        'lighthouse_version': lh.get('lighthouseVersion'),
    }


def main():
    found, seen = [], set()
    tally = Counter()
    for kind in TYPES:
        if len(found) >= MAX_SITES:
            break
        n = 0
        for qt in QUERIES:
            if n >= PER_TYPE or len(found) >= MAX_SITES:
                break
            for hit in serper(qt.format(kind)):
                if n >= PER_TYPE or len(found) >= MAX_SITES:
                    break
                host = urllib.parse.urlparse(hit['link']).netloc.lower().removeprefix('www.')
                if not host or host in seen or SKIP.search(host):
                    continue
                seen.add(host); tally['candidates checked'] += 1
                try:
                    final, html = fetch(f'https://{host}/')
                except Exception:
                    try:
                        final, html = fetch(f'https://www.{host}/')
                    except Exception:
                        tally['excluded: home page did not load'] += 1; continue
                if not is_wix(html):
                    tally['excluded: no Wix markers'] += 1; continue
                inner = inner_page(final, html)
                if not inner:
                    tally['excluded: no inner page linked'] += 1; continue
                found.append((kind, final, inner)); n += 1
        print(f'{kind}: {n} sites')
    print(f'{len(found)} Wix sites with an inner page; running PageSpeed on 2 pages each...')

    def run(i_item):
        i, (kind, home, inner) = i_item
        own = site_of(urllib.parse.urlparse(home).netloc)
        try:
            h, p = measure(home, own), measure(inner, own)
        except Exception as e:
            print(f'W{i + 1:02d} PageSpeed failed: {type(e).__name__}')
            return None
        both = sorted({site_of(x) for x in h['third_party_script_hosts']} & {site_of(x) for x in p['third_party_script_hosts']})
        cats = {b: category(next(x for x in h['third_party_script_hosts'] if site_of(x) == b)) for b in both}
        m = INNER.search(urllib.parse.urlparse(inner).path)
        return {'id': f'W{i + 1:02d}', 'business_type': kind, 'inner_page_kind': m[1].lower() if m else 'other',
                'home': h, 'inner': p, 'site_wide_hosts': both,
                'site_wide_categories': dict(Counter(cats.values())),
                'fetched': time.strftime('%Y-%m-%d'), '_urls': [home, inner]}

    with ThreadPoolExecutor(max_workers=4) as ex:
        rows = [r for r in ex.map(run, enumerate(found)) if r]
    tally['excluded: PageSpeed failed'] = len(found) - len(rows)

    (REPO / 'output').mkdir(exist_ok=True)
    (REPO / 'output' / 'wix-third-party-scripts-urls.json').write_text(
        json.dumps({r['id']: r.pop('_urls') for r in rows}, indent=1), encoding='utf-8')
    n = len(rows); med = lambda xs: statistics.median(xs) if xs else None
    with_sw = [r for r in rows if r['site_wide_hosts']]
    cat_sites = Counter(c for r in rows for c in r['site_wide_categories'])
    summary = {
        'collected': time.strftime('%Y-%m-%d'), 'sites': n, 'selection': dict(tally),
        'sites_with_site_wide_third_party_scripts': len(with_sw),
        'median_site_wide_hosts': med([len(r['site_wide_hosts']) for r in rows]),
        'max_site_wide_hosts': max((len(r['site_wide_hosts']) for r in rows), default=0),
        'sites_by_site_wide_category': dict(cat_sites.most_common()),
        'median_home_page_mb': round(med([r['home']['page_bytes'] for r in rows]) / 1048576, 2),
        'median_home_wix_js_kb': round(med([r['home']['wix_js_bytes'] for r in rows]) / 1024),
        'median_home_third_party_js_kb': round(med([r['home']['third_party_js_bytes'] for r in rows]) / 1024),
        'home_lcp_element': dict(Counter(r['home']['lcp_element'] for r in rows)),
        'median_home_lab_lcp_s': round(med([r['home']['lab_lcp_ms'] for r in rows]) / 1000, 1),
        'with_field_data': sum(1 for r in rows if r['home']['field_lcp_p75_ms'] is not None),
    }
    (ROOT / 'dataset.json').write_text(json.dumps({'summary': summary, 'sites': rows}, indent=1), encoding='utf-8')
    print(json.dumps(summary, indent=1))


if __name__ == '__main__':
    main()
