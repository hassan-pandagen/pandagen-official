"""Write public/resources/wix-third-party-scripts.csv from dataset.json (IDs only, no URLs)."""
import csv, json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent
OUT = ROOT.parents[3] / 'public' / 'resources' / 'wix-third-party-scripts.csv'
data = json.loads((ROOT / 'dataset.json').read_text(encoding='utf-8'))
kb = lambda b: round(b / 1024)
s = lambda ms: round(ms / 1000, 2) if ms is not None else ''

rows = [
    [f"What loads on live Wix sites: Wix's own JavaScript vs third-party scripts (measured {data['summary']['collected']})"],
    [f"{data['summary']['sites']} Wix sites found through search, by ID and business type only. Home page plus one inner page "
     "(About and Contact preferred, not random), one PageSpeed Insights mobile run each (Lighthouse 13.6). Sizes are bytes "
     "transferred. Wix JS = scripts from Wix domains, including Wix-hosted apps. Sentry monitoring is counted separately. "
     "Same-domain third-party scripts = a third-party domain whose scripts loaded on both pages. "
     "Method: https://www.pandacodegen.com/blog/wix-too-slow#sample"],
    [],
    ['Site ID', 'Business type', 'Inner page', 'Home page weight (MB)', 'Home Wix JS (KB)', 'Home third-party JS (KB)',
     'Home third-party script domains', 'Inner page third-party script domains', 'Third-party domains on both pages',
     'Home LCP element', 'Home lab LCP (s)', 'Home mobile performance score', 'Inner page mobile performance score',
     'Real-user LCP p75 (s)', 'Real-user data scope', 'Measured'],
]
for r in data['sites']:
    h, p = r['home'], r['inner']
    rows.append([r['id'], r['business_type'], r['inner_page_kind'], round(h['page_bytes'] / 1048576, 2),
                 kb(h['wix_js_bytes']), kb(h['third_party_js_bytes']), len(h['third_party_script_hosts']),
                 len(p['third_party_script_hosts']), '; '.join(r['site_wide_hosts']), h['lcp_element'] or '',
                 s(h['lab_lcp_ms']), h['performance_score'], p['performance_score'], s(h['field_lcp_p75_ms']),
                 h['field_scope'] or '', r['fetched']])
with OUT.open('w', newline='', encoding='utf-8') as f:
    csv.writer(f, lineterminator='\n').writerows(rows)
print(f'{len(rows) - 4} rows -> {OUT}')
