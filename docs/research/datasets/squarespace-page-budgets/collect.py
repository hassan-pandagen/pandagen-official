"""Live Squarespace home pages measured against Squarespace's own page budgets (7 Dec 2026).

Step 1: Serper searches (powered by squarespace plus a business type, US, unquoted) find candidate sites.
Step 2: each home page is fetched; it counts only if its HTML carries Squarespace's own markers
        ("This is Squarespace." comment or static1.squarespace.com assets). Blocks are counted from the HTML.
Step 3: PageSpeed Insights (mobile, Lighthouse) gives page weight, image and font requests, LCP and score,
        plus Chrome UX Report field data where Google has enough traffic.
Sites are stored by ID only in dataset.json. The ID-to-URL map goes to output/ (git-ignored), because the
page describes these businesses by type and never names them.
Run: py -3.13 collect.py   (re-runnable; results change as the sites change)
"""
import json, pathlib, re, statistics, time, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor

ROOT = pathlib.Path(__file__).resolve().parent
REPO = ROOT.parents[3]
S = {}
for env in (REPO / '.env.local', REPO.parent / 'pandacodegen-crm/.env.local'):  # Serper key lives in the CRM repo
    for line in env.read_text(encoding='utf-8-sig').splitlines():
        if '=' in line and not line.lstrip().startswith('#'):
            k, v = line.split('=', 1); S.setdefault(k.strip(), v.strip().strip('"').strip("'"))

TYPES = ['photographer', 'restaurant', 'yoga studio', 'therapist', 'architect', 'bakery', 'law firm',
         'wedding planner', 'hair salon', 'dentist', 'nonprofit', 'interior designer']
PER_TYPE = 3
SKIP = re.compile(r'squarespace\.com|yelp\.|facebook\.|instagram\.|linkedin\.|pinterest\.|youtube\.|reddit\.|tripadvisor\.|'
                  r'theknot\.|weddingwire\.|google\.|wikipedia\.|tiktok\.|x\.com|twitter\.|apple\.com|amazon\.')
UA = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36'}
BUDGET = {'page_mb': 5, 'cellular_mb': 1, 'blocks': 60, 'image_kb': 500}


def serper(q):
    req = urllib.request.Request('https://google.serper.dev/search', data=json.dumps({'q': q, 'gl': 'us', 'num': 20}).encode(),
                                 headers={'X-API-KEY': S['SERPER_API_KEY'], 'Content-Type': 'application/json'})
    return json.load(urllib.request.urlopen(req, timeout=30)).get('organic', [])


def fetch(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.geturl(), r.read().decode('utf-8', 'replace')


def is_squarespace(html):
    return 'This is Squarespace.' in html or 'static1.squarespace.com' in html


def blocks(html):
    return len(re.findall(r'class="sqs-block[ "]', html))


def psi(url):
    q = urllib.parse.urlencode({'url': url, 'strategy': 'mobile', 'category': 'performance', 'key': S['PAGESPEED_API_KEY']})
    for attempt in range(3):
        try:
            return json.load(urllib.request.urlopen('https://www.googleapis.com/pagespeedonline/v5/runPagespeed?' + q, timeout=180))
        except Exception as e:  # PSI sometimes times out on heavy pages; retry twice
            err = e; time.sleep(10)
    raise err


def summarise(sid, kind, url, html, data):
    lh = data['lighthouseResult']; au = lh['audits']
    reqs = au.get('network-requests', {}).get('details', {}).get('items', [])
    imgs = [r.get('transferSize', 0) for r in reqs if r.get('resourceType') == 'Image']
    fonts = [r for r in reqs if r.get('resourceType') == 'Font']
    field = (data.get('loadingExperience') or {}).get('metrics', {})
    lcp_field = field.get('LARGEST_CONTENTFUL_PAINT_MS', {}).get('percentile')
    return {
        'id': sid, 'business_type': kind,
        'page_bytes': int(au['total-byte-weight']['numericValue']),
        'blocks': blocks(html),
        'images': len(imgs), 'largest_image_bytes': max(imgs, default=0),
        'images_over_500kb': sum(1 for b in imgs if b > 500 * 1024),
        'font_files': len(fonts),
        'lab_lcp_ms': int(au['largest-contentful-paint']['numericValue']),
        'performance_score': round(lh['categories']['performance']['score'] * 100),
        'field_lcp_p75_ms': lcp_field,
        'field_scope': (data.get('loadingExperience') or {}).get('origin_fallback') and 'origin' or ('page' if lcp_field else None),
        'lighthouse_version': lh.get('lighthouseVersion'), 'fetched': lh.get('fetchTime'),
        '_url': url,
    }


def main():
    found, seen = [], set()
    for kind in TYPES:
        n = 0
        for hit in serper(f'powered by squarespace {kind}'):  # free Serper plan rejects quoted phrases
            if n >= PER_TYPE:
                break
            host = urllib.parse.urlparse(hit['link']).netloc.lower().removeprefix('www.')
            if not host or host in seen or SKIP.search(host):
                continue
            seen.add(host)
            try:
                final, html = fetch(f'https://{host}/')
            except Exception:
                continue
            if is_squarespace(html):
                found.append((kind, final, html)); n += 1
        print(f'{kind}: {n} sites')
    print(f'{len(found)} verified Squarespace home pages; running PageSpeed...')

    def run(i_item):
        i, (kind, url, html) = i_item
        try:
            return summarise(f'S{i + 1:02d}', kind, url, html, psi(url))
        except Exception as e:
            print(f'S{i + 1:02d} PageSpeed failed: {type(e).__name__}')
            return None

    with ThreadPoolExecutor(max_workers=4) as ex:
        rows = [r for r in ex.map(run, enumerate(found)) if r]

    (REPO / 'output').mkdir(exist_ok=True)
    (REPO / 'output' / 'squarespace-page-budgets-urls.json').write_text(
        json.dumps({r['id']: r['_url'] for r in rows}, indent=1), encoding='utf-8')
    for r in rows:
        r.pop('_url')
    n = len(rows)
    over = lambda f: sum(1 for r in rows if f(r))
    summary = {
        'collected': time.strftime('%Y-%m-%d'), 'sites': n, 'budgets': BUDGET,
        'over_5mb': over(lambda r: r['page_bytes'] > 5 * 1024 * 1024),
        'over_1mb': over(lambda r: r['page_bytes'] > 1 * 1024 * 1024),
        'over_60_blocks': over(lambda r: r['blocks'] > 60),
        'with_image_over_500kb': over(lambda r: r['images_over_500kb'] > 0),
        'median_page_mb': round(statistics.median(r['page_bytes'] for r in rows) / 1024 / 1024, 2),
        'median_blocks': statistics.median(r['blocks'] for r in rows),
        'median_lab_lcp_s': round(statistics.median(r['lab_lcp_ms'] for r in rows) / 1000, 1),
        'with_field_data': over(lambda r: r['field_lcp_p75_ms'] is not None),
    }
    (ROOT / 'dataset.json').write_text(json.dumps({'summary': summary, 'sites': rows}, indent=1), encoding='utf-8')
    print(json.dumps(summary, indent=1))


if __name__ == '__main__':
    main()
