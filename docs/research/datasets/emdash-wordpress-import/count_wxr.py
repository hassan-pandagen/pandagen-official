"""Count what a WordPress WXR export contains, by type, so the EmDash import can be checked item by item.
Run: py -3.13 -I count_wxr.py <export.xml>   (prints JSON)"""
import collections, json, sys, xml.etree.ElementTree as ET
root = ET.parse(sys.argv[1]).getroot(); ch = root.find('channel')
ns = {'wp': 'https://wordpress.org/export/1.2/'}
if ch.find('wp:wxr_version', ns) is None: ns = {'wp': 'http://wordpress.org/export/1.2/'}
t = lambda i, tag: (i.find(f'wp:{tag}', ns).text or '') if i.find(f'wp:{tag}', ns) is not None else ''
items = ch.findall('item')
out = {'by_type_status': collections.Counter(f"{t(i, 'post_type')}/{t(i, 'status')}" for i in items),
       'comments': sum(len(i.findall('wp:comment', ns)) for i in items),
       'categories': len(ch.findall('wp:category', ns)), 'tags': len(ch.findall('wp:tag', ns)), 'other_terms': len(ch.findall('wp:term', ns)),
       'password_protected': sum(1 for i in items if t(i, 'post_password')),
       'sticky': sum(1 for i in items if t(i, 'is_sticky') == '1'),
       'with_custom_fields': sum(1 for i in items if i.findall('wp:postmeta', ns) and t(i, 'post_type') in ('post', 'page')),
       'term_assignments': sum(len(i.findall('category')) for i in items if t(i, 'post_type') in ('post', 'page'))}
print(json.dumps(out, indent=1))
