"""Writes dataset.json as public/resources/headless-vs-theme-stores.csv, one row per store page. Run: py -3.13 to_csv.py"""
import csv, json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent
OUT = ROOT.parents[3] / 'public' / 'resources' / 'headless-vs-theme-stores.csv'
COLS = ['performance_score', 'lab_lcp_ms', 'page_bytes', 'own_js_bytes', 'third_party_js_bytes',
        'field_lcp_p75_ms', 'field_scope', 'lighthouse_version']

stores = json.loads((ROOT / 'dataset.json').read_text(encoding='utf-8'))['stores']
with OUT.open('w', newline='', encoding='utf-8') as f:
    w = csv.writer(f)
    w.writerow(['id', 'storefront', 'page', *COLS, 'product_schema_in_first_html', 'fetched'])
    for s in stores:
        for page in ('home', 'product'):
            w.writerow([s['id'], s['storefront'], page, *[s[page][c] for c in COLS], s['product_schema_in_first_html'], s['fetched']])
print(len(stores) * 2, 'rows ->', OUT)
