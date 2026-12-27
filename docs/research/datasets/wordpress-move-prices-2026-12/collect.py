# Two steps. Search: python collect.py <dataset folder> search <private folder>     Read: python collect.py <dataset folder> read <private folder>
# Search needs SERPER_API_KEY (serper.dev). Between the two, sellers.txt is made by hand: one website per line, picked by title.
# "read" follows robots.txt and prints every line with an amount, so a person can find the company's own price. Names stay in <private folder>.
import html, json, os, re, sys, urllib.parse, urllib.request, urllib.robotparser
from concurrent.futures import ThreadPoolExecutor
data, step, folder = sys.argv[1:4]
found = f"{folder}/search.json"; UA = "Mozilla/5.0 (compatible; price-survey/1.0)"; robots = {}
host = lambda u: urllib.parse.urlparse(u).netloc.lower().removeprefix("www.")
def get(u, seconds, size):
    with urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": UA}), timeout=seconds) as r: return r.read(size).decode("utf-8", "replace")
def search(a):
    body = json.dumps({"q": a[0], "gl": "us", "hl": "en", "num": 10, "page": a[1]}).encode()
    req = urllib.request.Request("https://google.serper.dev/search", body, {"X-API-KEY": os.environ["SERPER_API_KEY"], "Content-Type": "application/json"})
    return json.load(urllib.request.urlopen(req, timeout=30)).get("organic", [])
def allowed(u):
    p = urllib.parse.urlparse(u); base = f"{p.scheme}://{p.netloc}"
    if base not in robots:
        rp = urllib.robotparser.RobotFileParser()
        try: rp.parse(get(base + "/robots.txt", 6, 200_000).splitlines())
        except Exception: rp.allow_all = True
        robots[base] = rp
    return robots[base].can_fetch("price-survey", u)
def page(u):
    try: b = get(u, 8, 3_000_000) if allowed(u) else ""
    except Exception: b = ""
    t = re.sub(r"(?is)<(script|style|noscript|svg).*?</\1>", " ", b); t = re.sub(r"(?i)</(p|li|h\d|td|th|div|tr|section)>", "\n", t)
    return b, html.unescape(re.sub(r"<[^>]+>", " ", t))
def read(h):
    urls = json.load(open(found, encoding="utf-8")).get(h, [])[:3]; text = []
    for u in list(urls):
        b, t = page(u); text.append(t)
        for m in re.findall(r'href="([^"#?]*pric[^"#?]*)"', b, re.I)[:2]:  # the company's own pricing page too
            v = urllib.parse.urljoin(u, m)
            if host(v) == h and v not in urls: urls.append(v); text.append(page(v)[1])
    lines = [re.sub(r"\s+", " ", l).strip() for l in "\n".join(text).split("\n")]; lines = [l for l in lines if l]
    return h, bool(lines), [f"{lines[i-1][:90] if i else ''} >> {l[:230]}" for i, l in enumerate(lines) if re.search(r"[$€£₱]\s?\d", l)]
if step == "search":
    qs = json.load(open(f"{data}/dataset.json", encoding="utf-8"))["searches"]; hits = {}
    with ThreadPoolExecutor(4) as ex:
        for res in ex.map(search, [(q, p) for q in qs for p in (1, 2)]):
            for o in res: hits.setdefault(host(o["link"]), []).append(o["link"])
    json.dump({h: list(dict.fromkeys(u)) for h, u in hits.items()}, open(found, "w", encoding="utf-8"), indent=1); print(len(hits), "websites")
else:
    with ThreadPoolExecutor(12) as ex:
        for h, ok, money in ex.map(read, open(f"{folder}/sellers.txt").read().split()): print("##", h, "read" if ok else "not read"); [print("  ", m) for m in dict.fromkeys(money)]
