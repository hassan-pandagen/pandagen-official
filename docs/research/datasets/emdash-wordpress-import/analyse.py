"""Compare a WordPress WXR export with what EmDash's CLI converter wrote (8 Dec 2026).

Source: WordPress's public theme test data (github.com/WordPress/theme-test-data, themeunittestdata.wordpress.xml),
the export theme reviewers use because it holds the awkward cases: scheduled, draft and password-protected posts,
nested pages, comments, menus, galleries and every core block.
Conversion: a fresh `npm create emdash@1.7.1 -- --template node:blog --platform node`, then
  npx emdash import wordpress <wxr> --prepare -o <dir>    (default migration config, nothing edited)
  npx emdash import wordpress <wxr> -o <dir> --execute --json > <dir>/execute-result.json
This is the CLI route, which writes JSON files. It is not the admin WXR upload or the EmDash Exporter plugin.
Run: py -3.13 -I analyse.py <wxr> <import dir>   (writes results.json and public/resources/emdash-wordpress-import.csv)
"""
import collections, csv, glob, json, pathlib, re, sys, xml.etree.ElementTree as ET
wxr, out = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
ROOT = pathlib.Path(__file__).resolve().parent
ns = {'wp': 'https://wordpress.org/export/1.2/'}
ch = ET.parse(wxr).getroot().find('channel')
t = lambda i, tag: (i.find(f'wp:{tag}', ns).text or '') if i.find(f'wp:{tag}', ns) is not None else ''
items = ch.findall('item')
src = {int(t(i, 'post_id')): i for i in items if t(i, 'post_type') in ('post', 'page')}
files = [json.load(open(f, encoding='utf-8')) for f in glob.glob(str(out / 'posts' / '*.json')) + glob.glob(str(out / 'pages' / '*.json'))]
conv = {d['_wp']['id']: d for d in files}
res = json.load(open(out / 'execute-result.json', encoding='utf-8'))
redirects = json.load(open(out / '_redirects.json', encoding='utf-8'))
blocks = collections.Counter(b.get('_type') for d in files for b in d.get('content', []))
status = collections.Counter(f"{t(src[k], 'status')}{' (password)' if t(src[k], 'post_password') else ''} -> {d['status']}" for k, d in conv.items())
term_src = collections.Counter(c.get('domain') for i in src.values() for c in i.findall('category'))
nested = [k for k, i in src.items() if t(i, 'post_parent') not in ('', '0')]
rows = [  # (item, in WordPress export, after conversion, note)
    ('Posts and pages', len(src), len(conv), ''),
    ('Media files', sum(1 for i in items if t(i, 'post_type') == 'attachment'), res['summary']['mediaDownloaded'], 'downloaded'),
    ('Categories assigned', term_src['category'], sum(len(d['categories']) for d in files), ''),
    ('Tags assigned', term_src['post_tag'], sum(len(d['tags']) for d in files), ''),
    ('Post formats assigned', term_src['post_format'], 0, 'no field in the converted files'),
    ('Comments', sum(len(i.findall('wp:comment', ns)) for i in src.values()), sum(len(d.get('comments', [])) for d in files), 'EmDash docs: comments need the Exporter plugin 1.2.0+'),
    ('Menu items', sum(1 for i in items if t(i, 'post_type') == 'nav_menu_item'), 0, f"all {res['summary']['postsSkipped']} skipped: the default config turns menus off"),
    ('Scheduled posts', sum(1 for i in src.values() if t(i, 'status') == 'future'), sum(1 for d in files if d['status'] == 'scheduled'), 'kept as scheduled, with the date'),
    ('Drafts', sum(1 for i in src.values() if t(i, 'status') == 'draft'), sum(1 for d in files if d['status'] == 'draft'), 'includes the password-protected post'),
    ('Password-protected posts', sum(1 for i in src.values() if t(i, 'post_password')), 0, 'became a draft; EmDash has no per-entry passwords'),
    ('Sticky posts', sum(1 for i in src.values() if t(i, 'is_sticky') == '1'), 0, 'no field in the converted files'),
    ('Nested pages (with a parent)', len(nested), sum(1 for k in nested if 'parent' in conv.get(k, {})), 'flattened: /level-1/level-2/level-3/ maps to /pages/level-3'),
    ('Redirects written for old URLs', len(src), len(redirects), '_redirects.json'),
    ('Featured images', sum(1 for i in src.values() for m in i.findall('wp:postmeta', ns) if t(m, 'meta_key') == '_thumbnail_id'), sum(1 for d in files if d.get('featuredImage')), ''),
    ('Content blocks converted', sum(blocks.values()), sum(blocks.values()) - blocks['htmlBlock'], f"{blocks['htmlBlock']} kept as raw HTML blocks"),
    ('Links or images still pointing at the old WordPress domain', None, sum(len(re.findall(r'wpthemetestdata\.(?:wordpress|files\.wordpress)\.com', json.dumps(d['content']))) for d in files), 'the CLI does not rewrite URLs; EmDash docs say the admin import does'),
]
(ROOT / 'results.json').write_text(json.dumps({'emdash': '1.7.1', 'run': '2026-12-08', 'summary': res['summary'], 'status_map': status,
                                               'block_types': blocks, 'rows': rows}, indent=1), encoding='utf-8')
dest = ROOT.parents[3] / 'public' / 'resources' / 'emdash-wordpress-import.csv'
with open(dest, 'w', newline='', encoding='utf-8') as f:
    w = csv.writer(f); w.writerow(['item', 'in_wordpress_export', 'after_emdash_cli_conversion', 'note']); w.writerows(rows)
for r in rows: print(r)
print(status); print(blocks.most_common())
