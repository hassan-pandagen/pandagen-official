"""Is a Wix page readable without JavaScript? (Dec 2026)

Takes the live Wix sites from ../wix-third-party-scripts (their URL map is in output/, git-ignored), fetches each home
page once as plain HTML with no JavaScript run, and records what a crawler that doesn't render JavaScript would see:
<title>, an <h1>, a canonical tag, how many words of visible text, the HTML size and the number of <script> tags.
The fetch identifies itself honestly; it does not pretend to be Googlebot.
Run: py -3.13 collect.py
"""
import json, pathlib, re, statistics, time, urllib.request
from concurrent.futures import ThreadPoolExecutor

ROOT = pathlib.Path(__file__).resolve().parent
REPO = ROOT.parents[3]
URLS = json.loads((REPO / 'output' / 'wix-third-party-scripts-urls.json').read_text(encoding='utf-8'))
UA = {'User-Agent': 'PandaCodeGen-research/1.0 (+https://www.pandacodegen.com)'}


def text_words(html):
    body = re.sub(r'(?is)<(script|style|noscript|svg)[^>]*>.*?</\1>', ' ', html)
    body = re.sub(r'(?s)<[^>]+>', ' ', body)
    return len(re.findall(r'[A-Za-z]{2,}', body))


def check(item):
    sid, url = item
    url = url[0] if isinstance(url, list) else url
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
            raw = r.read(); html = raw.decode('utf-8', 'replace')
    except Exception as e:
        return {'id': sid, 'error': type(e).__name__}
    return {'id': sid, 'title': bool(re.search(r'(?is)<title[^>]*>\s*\S', html)),
            'h1': bool(re.search(r'(?is)<h1[\s>]', html)),
            'canonical': bool(re.search(r'(?i)<link[^>]+rel=["\']canonical', html)),
            'words': text_words(html), 'html_kb': round(len(raw) / 1024), 'scripts': len(re.findall(r'(?i)<script[\s>]', html)),
            'fetched': time.strftime('%Y-%m-%d')}


def main():
    with ThreadPoolExecutor(max_workers=8) as ex:
        rows = list(ex.map(check, URLS.items()))
    ok = [r for r in rows if 'error' not in r]
    med = lambda k: statistics.median(r[k] for r in ok) if ok else None
    summary = {'collected': time.strftime('%Y-%m-%d'), 'sites': len(rows), 'loaded': len(ok),
               'with_title': sum(r['title'] for r in ok), 'with_h1': sum(r['h1'] for r in ok),
               'with_canonical': sum(r['canonical'] for r in ok), 'with_100_plus_words': sum(r['words'] >= 100 for r in ok),
               'median_words': med('words'), 'median_html_kb': med('html_kb'), 'median_scripts': med('scripts'),
               'html_kb_range': [min(r['html_kb'] for r in ok), max(r['html_kb'] for r in ok)] if ok else None}
    (ROOT / 'dataset.json').write_text(json.dumps({'summary': summary, 'sites': rows}, indent=1), encoding='utf-8')
    print(json.dumps(summary, indent=1))


if __name__ == '__main__':
    assert text_words('<script>var a="hidden words"</script><p>Hello there world</p>') == 3
    main()
