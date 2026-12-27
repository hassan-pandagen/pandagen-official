# Two steps. Search: python collect.py search <private folder>   Read: python collect.py read <private folder>
# Search needs SERPER_API_KEY (serper.dev). Between the two, sellers.txt is made by hand: one website per line, companies that build QuickBooks
# connections only. "read" prints every line with a dollar amount so a person can find the starting price. Names stay in <private folder>.
import html, json, os, re, sys, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
step, folder = sys.argv[1:3]
here = os.path.dirname(os.path.abspath(__file__)); found = f"{folder}/search.json"
host = lambda u: urllib.parse.urlparse(u).netloc.lower().removeprefix("www.")
def search(a):
    body = json.dumps({"q": a[0], "gl": "us", "hl": "en", "num": 10, "page": a[1]}).encode()
    req = urllib.request.Request("https://google.serper.dev/search", body, {"X-API-KEY": os.environ["SERPER_API_KEY"], "Content-Type": "application/json"})
    return json.load(urllib.request.urlopen(req, timeout=30)).get("organic", [])
def page(u):
    try:
        with urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0 (compatible; price-survey/1.0)"}), timeout=8) as r: b = r.read(3_000_000).decode("utf-8", "replace")
    except Exception: return "", ""
    t = re.sub(r"(?is)<(script|style|noscript|svg).*?</\1>", " ", b); t = re.sub(r"(?i)</(p|li|h\d|td|th|div|tr|section)>", "\n", t)
    return b, html.unescape(re.sub(r"<[^>]+>", " ", t))
def read(h):
    urls = json.load(open(found, encoding="utf-8")).get(h, [])[:3]; lines = []
    for u in list(urls):
        b, t = page(u); lines += [t]
        for m in re.findall(r'href="([^"#?]*pric[^"#?]*)"', b, re.I)[:2]:  # the seller's own pricing page too
            v = urllib.parse.urljoin(u, m)
            if host(v) == h and v not in urls: urls.append(v); lines += [page(v)[1]]
    t = "\n".join(lines); return h, bool(t.strip()), "quickbooks" in t.lower(), [re.sub(r"\s+", " ", l).strip()[:260] for l in t.split("\n") if re.search(r"\$\s?\d", l)]
if step == "search":
    qs = json.load(open(f"{here}/dataset.json", encoding="utf-8"))["searches"]; hits = {}
    with ThreadPoolExecutor(3) as ex:
        for res in ex.map(search, [(q, p) for q in qs for p in (1, 2)]):
            for o in res: hits.setdefault(host(o["link"]), []).append(o["link"])
    json.dump({h: list(dict.fromkeys(u)) for h, u in hits.items()}, open(found, "w", encoding="utf-8"), indent=1); print(len(hits), "websites")
else:
    with ThreadPoolExecutor(8) as ex:
        for h, ok, qb, money in ex.map(read, open(f"{folder}/sellers.txt").read().split()): print("##", h, "read" if ok else "not read", "names QuickBooks" if qb else ""); [print("  ", m) for m in money]
