"""What the 8 agencies publish on their own sites (5 Dec 2026).
Signals: a published price, named CMS platforms, redirect / URL-mapping practice in migration content.
Step 1: Serper site: searches find candidate pages. Step 2: each candidate page is fetched and the exact
phrase must appear in its HTML, so a search snippet alone never counts. Raw evidence goes to dataset.json."""
import json, pathlib, re, subprocess, urllib.request
ROOT = pathlib.Path(__file__).resolve().parent
S = {}
for env in (ROOT.parents[3] / '.env.local', ROOT.parents[4] / 'pandacodegen-crm/.env.local'):
    for line in env.read_text(encoding='utf-8-sig').splitlines():
        if '=' in line and not line.lstrip().startswith('#'):
            k, v = line.split('=', 1); S.setdefault(k.strip(), v.strip().strip('"').strip("'"))
AGENCIES = {'Bejamas': 'bejamas.com', 'Blazity': 'blazity.com', 'Brainhub': 'brainhub.eu', 'FocusReactive': 'focusreactive.com',
            'Naturaily': 'naturaily.com', 'Netguru': 'netguru.com', 'Pagepro': 'pagepro.co', 'PandaCodeGen': 'pandacodegen.com'}
CMS = ['Sanity', 'Contentful', 'Storyblok', 'Payload', 'Strapi', 'Prismic', 'DatoCMS', 'Hygraph', 'Directus', 'Builder.io', 'WordPress']
SIGNALS = {
    'price': ('"from $" OR "starting at $" OR "fixed price" OR "pricing"', r'(?:from|starting at|starts at)\s*(?:\$|€|£|USD|EUR)\s?\d[\d,.]*k?|\$\s?\d{1,3}(?:,\d{3})+\s*(?:fixed|starting)|fixed[- ]price'),
    'cms': ('"Next.js" (' + ' OR '.join(CMS) + ')', None),
    'redirects': ('migration (redirects OR "redirect map" OR "301")', r'redirect map|301 redirect|redirects? (?:map|mapping|plan)|url mapping|map(?:ping)? (?:every|all|old) urls?'),
}
def serper(q):
    req = urllib.request.Request('https://google.serper.dev/search', data=json.dumps({'q': q, 'gl': 'us', 'num': 10}).encode(),
                                 headers={'X-API-KEY': S['SERPER_API_KEY'], 'Content-Type': 'application/json'})
    with urllib.request.urlopen(req, timeout=60) as f: return json.load(f).get('organic', [])
def fetch(url):
    out = subprocess.run(['curl', '-sL', '-m', '40', '-A', 'Mozilla/5.0 (research check; pandacodegen.com)', url], capture_output=True).stdout
    text = re.sub(r'(?s)<(script|style)[^>]*>.*?</\1>', ' ', out.decode('utf-8', 'replace'))
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', text))
result = {}
for name, dom in AGENCIES.items():
    row = {}
    for sig, (q, pat) in SIGNALS.items():
        hits = serper(f'site:{dom} {q}')[:4]
        found = []
        for h in hits:
            t = fetch(h['link'])
            if len(t) < 500: found.append({'url': h['link'], 'blocked_or_empty': True}); continue
            if sig == 'cms':
                names = sorted({c for c in CMS if re.search(r'\b' + re.escape(c) + r'\b', t)} - set())
                if names: found.append({'url': h['link'], 'cms': names})
            else:
                m = re.search(pat, t, re.I)
                if m: found.append({'url': h['link'], 'match': t[max(0, m.start() - 80): m.end() + 80]})
        row[sig] = found
        print(name, sig, [ (f.get('match') or f.get('cms') or 'blocked') for f in found ][:2], flush=True)
    result[name] = row
(ROOT / 'dataset.json').write_text(json.dumps(result, ensure_ascii=False, indent=1), encoding='utf-8')
print('saved')
