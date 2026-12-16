"""Live Shopify stores on Dawn compared with stores on Horizon (Dec 2026).

Step 1: Serper searches for Shopify store showcases and theme examples. Every outbound domain those articles link to,
        plus the result domains, becomes a candidate (same discovery as headless-vs-theme-stores).
Step 2: each candidate home page is fetched once. Shopify writes the theme into the page as Shopify.theme; its
        "schema_name" is the theme the store was built from, even when the store renamed its copy. Only stores whose
        schema_name is exactly "Dawn" or "Horizon" are kept. One product page is taken from the home page's own links.
Step 3: PageSpeed Insights (mobile, Lighthouse) on the home and product page, RUNS times each; the median of each
        number is kept. Same measurements as headless-vs-theme-stores: score, lab LCP, page weight, the store's own
        JavaScript (its domain and Shopify) and third-party JavaScript, and Chrome UX Report field LCP where Google has it.
Stores are stored by ID only in dataset.json; the ID-to-URL map goes to output/ (git-ignored).
Run: py -3.13 collect.py            (re-runnable; results change as the stores change)
"""
import importlib.util, json, pathlib, re, statistics, time, urllib.parse
from collections import Counter
from concurrent.futures import ThreadPoolExecutor

ROOT = pathlib.Path(__file__).resolve().parent
_spec = importlib.util.spec_from_file_location('hvt', ROOT.parent / 'headless-vs-theme-stores' / 'collect.py')
hvt = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(hvt)  # reuse its fetch, candidates and measure

OUT = hvt.OUT
PER_GROUP = 50
RUNS = 3
hvt.QUERIES = hvt.QUERIES + [
    'shopify dawn theme store examples', 'stores using shopify dawn theme', 'best stores built on dawn theme',
    'shopify horizon theme examples', 'stores using shopify horizon theme', 'horizon theme shopify live store',
    'shopify free theme store examples', 'small shopify store examples 2026', 'shopify store examples small business',
] + [f'shopify store examples {niche}' for niche in (
    'clothing', 'jewelry', 'skincare', 'coffee', 'candles', 'pet supplies', 'home decor', 'fitness', 'books',
    'art prints', 'furniture', 'kids', 'food', 'outdoor gear', 'tea', 'supplements', 'stationery', 'plants')]
THEME = re.compile(r'Shopify\.theme\s*=\s*(\{.*?\});', re.S)


def theme_of(html):
    m = THEME.search(html)
    if not m:
        return None, None
    try:
        t = json.loads(m.group(1))
    except ValueError:
        return None, None
    return t.get('schema_name'), t.get('schema_version')


def median_measure(url, own):
    runs = [hvt.measure(url, own) for _ in range(RUNS)]
    out = {}
    for k in runs[0]:
        vals = [r[k] for r in runs if isinstance(r[k], (int, float))]
        out[k] = statistics.median(vals) if vals else runs[0][k]
    out['field_lcp_p75_ms'] = runs[0]['field_lcp_p75_ms']; out['field_scope'] = runs[0]['field_scope']
    out['runs'] = len(runs)
    return out


def main():
    cands = hvt.candidates(); print(len(cands), 'candidate domains', flush=True)
    groups, tally = {'Dawn': [], 'Horizon': []}, Counter()

    def check(host):
        try:
            final, _, html = hvt.fetch(f'https://{host}/')
        except Exception:
            return host, None, None, None, None
        name, version = theme_of(html)
        return host, final, name, version, hvt.product_page(final, html)

    with ThreadPoolExecutor(max_workers=8) as ex:
        for host, final, name, version, prod in ex.map(check, cands):
            if not final: tally['excluded: home page did not load'] += 1; continue
            if not name: tally['excluded: not a Shopify theme store'] += 1; continue
            if name not in groups: tally[f'other theme: {name}'] += 1; continue
            if not prod: tally[f'excluded: {name}, no product link on home page'] += 1; continue
            groups[name].append((final, prod, version))
    print({k: len(v) for k, v in groups.items()}, flush=True)
    todo = [(g, x) for g in groups for x in groups[g][:PER_GROUP]]

    def run(item):
        i, (theme, (home, prod, version)) = item
        own = hvt.site_of(urllib.parse.urlparse(home).netloc)
        try:
            h, p = median_measure(home, own), median_measure(prod, own)
        except Exception as e:
            print(f'{theme} {i} failed: {type(e).__name__}', flush=True); return None
        return {'id': f'{theme[0]}{i + 1:02d}', 'theme': theme, 'theme_version': version, 'home': h, 'product': p,
                'tested_on': time.strftime('%Y-%m-%d'), '_urls': [home, prod]}

    with ThreadPoolExecutor(max_workers=6) as ex:
        rows = [r for r in ex.map(run, enumerate(todo)) if r]
    OUT.mkdir(exist_ok=True)
    (OUT / 'dawn-vs-horizon-urls.json').write_text(json.dumps({r['id']: r.pop('_urls') for r in rows}, indent=1), encoding='utf-8')
    med = lambda xs: round(statistics.median(xs), 1) if xs else None
    other = {k: v for k, v in tally.items() if k.startswith('other theme')}
    summary = {'collected': time.strftime('%Y-%m-%d'), 'runs_per_page': RUNS, 'found': {k: len(v) for k, v in groups.items()},
               'excluded': {k: v for k, v in tally.items() if k not in other}, 'other_themes_seen': sum(other.values())}
    for g in groups:
        rs = [r for r in rows if r['theme'] == g]
        summary[g] = {'stores': len(rs)}
        for page in ('home', 'product'):
            summary[g][page] = {'median_score': med([r[page]['performance_score'] for r in rs]),
                                'median_lab_lcp_s': med([r[page]['lab_lcp_ms'] / 1000 for r in rs]),
                                'median_page_mb': med([r[page]['page_bytes'] / 1048576 for r in rs]),
                                'median_own_js_kb': med([r[page]['own_js_bytes'] / 1024 for r in rs]),
                                'median_third_party_js_kb': med([r[page]['third_party_js_bytes'] / 1024 for r in rs]),
                                'field_lcp_p75_s_median': med([r[page]['field_lcp_p75_ms'] / 1000 for r in rs if r[page]['field_lcp_p75_ms'] and r[page]['field_scope'] == 'page']),
                                'with_page_field_data': sum(1 for r in rs if r[page]['field_lcp_p75_ms'] and r[page]['field_scope'] == 'page')}
    (ROOT / 'dataset.json').write_text(json.dumps({'summary': summary, 'stores': rows}, indent=1), encoding='utf-8')
    print(json.dumps(summary, indent=1))


if __name__ == '__main__':
    assert theme_of('<script>Shopify.theme = {"name":"My copy","schema_name":"Dawn","schema_version":"15.2.0"};</script>') == ('Dawn', '15.2.0')
    main()
