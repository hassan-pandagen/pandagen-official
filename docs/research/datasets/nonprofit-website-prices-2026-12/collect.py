# Two steps. Search: python collect.py search <private folder>   Read: python collect.py read <private folder>
# Search needs SERPER_API_KEY (serper.dev). Between the two, sellers.txt is made by hand: one website per line, companies that build
# nonprofit websites only. "read" prints every dollar amount in context so a person can find the starting price. Names stay in <private folder>.
import gzip, html, json, os, re, sys, urllib.parse, urllib.request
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
        with urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0 (compatible; price-survey/1.0)"}), timeout=10) as r: b = r.read(3_000_000)
        b = (gzip.decompress(b) if b[:2] == b"\x1f\x8b" else b).decode("utf-8", "replace")
    except Exception: return "", ""
    return b, re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", re.sub(r"(?is)<(script|style|noscript|svg).*?</\1>", " ", b))))
def read(h):
    urls = json.load(open(found, encoding="utf-8")).get(h, [])[:3]; money = []; ok = False; links = []
    for u in urls + ["linked"]:
        for v in ([u] if u != "linked" else [x for x in dict.fromkeys(y.rstrip("/") for y in links + [f"https://{h}/pricing"]) if host(x) == h and x not in [y.rstrip("/") for y in urls]][:4]):  # the seller's own price pages too
            b, t = page(v); ok |= len(t) > 500; links += [urllib.parse.urljoin(v, m) for m in re.findall(r'href="([^"#?]*(?:pric|packages|cost)[^"#?]*)"', b, re.I)]
            last = -999
            for m in re.finditer(r"\$\s?\d[\d,.]*\s?[kK]?", t):
                if m.start() - last > 160: money.append((v, t[max(0, m.start() - 140): m.end() + 160])); last = m.start()
    return h, ok, money
if step == "search":
    qs = json.load(open(f"{here}/dataset.json", encoding="utf-8"))["searches"]; hits = {}
    with ThreadPoolExecutor(3) as ex:
        for res in ex.map(search, [(q, p) for q in qs for p in (1, 2)]):
            for o in res: hits.setdefault(host(o["link"]), []).append(o["link"])
    json.dump({h: list(dict.fromkeys(u)) for h, u in hits.items()}, open(found, "w", encoding="utf-8"), indent=1); print(len(hits), "websites")
else:
    with ThreadPoolExecutor(8) as ex:
        for h, ok, money in ex.map(read, open(f"{folder}/sellers.txt").read().split()): print("##", h, "read" if ok else "not read"); [print("  ", v, "|", m) for v, m in money]
