"""One plain request each to /robots.txt, /llms.txt and the home page of each domain. Usage: collect.py serp.json out.json"""
import json, re, sys, urllib.request, urllib.robotparser
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urlparse
SKIP = ("reddit.", "youtube.", "linkedin.", "facebook.", "quora.", "clutch.", "upwork.", "yelp.", "instagram.", "wikipedia.", "angi.", "thumbtack.", "bbb.", "tripadvisor.", "forbes.", "designrush.", "homeadvisor.", "houzz.", "pandacodegen.")
BOTS = ["GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended", "CCBot", "Googlebot"]
doms = []
for q, i, u in json.load(open(sys.argv[1])):
    h = urlparse(u).netloc
    if h not in doms and not any(s in h for s in SKIP): doms.append(h)
def get(u):
    try:
        r = urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "site-check/1.0"}), timeout=20)
        return r.status, r.headers.get("content-type", ""), r.read(3_000_000).decode("utf-8", "ignore")
    except Exception as e: return getattr(e, "code", 0), "", ""
def one(h):
    s, t, b = get(f"https://{h}/robots.txt"); ok = s == 200 and "<html" not in b.lower()
    row = {"robots": s, "robots_valid": ok, "blocked": []}
    if ok:
        p = urllib.robotparser.RobotFileParser(); p.parse(b.splitlines())
        row["blocked"] = [x for x in BOTS if not p.can_fetch(x, f"https://{h}/")]
    s, t, b = get(f"https://{h}/llms.txt"); row["llms"] = s == 200 and "<html" not in b.lower() and "<!doctype" not in b.lower() and len(b) > 40
    s, t, b = get(f"https://{h}/"); row["home"] = s
    row["h1_in_html"] = bool(re.search(r"<h1[^>]*>(?:(?!</h1>).)*[A-Za-z]{3}", b, re.S)) if s == 200 else None
    return h, row
with ThreadPoolExecutor(8) as ex: R = dict(ex.map(one, doms))
json.dump(R, open(sys.argv[2], "w"), indent=1)
ok = [r for r in R.values() if r["robots_valid"]]; hm = [r for r in R.values() if r["home"] == 200]
print("domains", len(R), "readable robots", len(ok), {b: sum(b in r["blocked"] for r in ok) for b in BOTS}, "llms", sum(r["llms"] for r in R.values()), "home", len(hm), "h1", sum(r["h1_in_html"] for r in hm))
