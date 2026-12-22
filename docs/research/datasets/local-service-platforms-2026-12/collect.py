"""What local-service sites run on. One plain home-page request per domain. Usage: collect.py serp.json out.json"""
import json, re, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urlparse
SKIP = ("reddit.", "youtube.", "linkedin.", "facebook.", "quora.", "yelp.", "instagram.", "wikipedia.", "angi.", "thumbtack.", "bbb.", "tripadvisor.", "homeadvisor.", "houzz.", "nextdoor.", "expertise.", "threebestrated.", "bestprosintown.", "yellowpages.", "mapquest.", "homeguide.", "buildzoom.", "indeed.", "ziprecruiter.", "networx.", "porch.", "consumeraffairs.", "forbes.", ".gov", "healthgrades.", "zocdoc.", "todayshomeowner", "homedepot.", "lowes.")
SIG = [("WordPress", r"/wp-content/|/wp-includes/"), ("HighLevel", r"leadconnectorhq\.com|msgsndr\.com|filesafe\.space"), ("Wix", r"static\.wixstatic\.com|wix\.com website builder"), ("Squarespace", r"static1\.squarespace\.com|squarespace-cdn"), ("Webflow", r"website-files\.com|data-wf-site"), ("Duda", r"irp\.cdn-website\.com|dudaone|multiscreensite"), ("Shopify", r"cdn\.shopify\.com"), ("Next.js", r"/_next/static")]
doms = []
for q, i, u in json.load(open(sys.argv[1])):
    h = urlparse(u).netloc
    if h not in doms and not any(s in h for s in SKIP): doms.append(h)
def one(h):
    try: b = urllib.request.urlopen(urllib.request.Request(f"https://{h}/", headers={"User-Agent": "site-check/1.0"}), timeout=20).read(4_000_000).decode("utf-8", "ignore")
    except Exception as e: return h, f"no response ({getattr(e, 'code', type(e).__name__)})"
    m = [n for n, p in SIG if re.search(p, b, re.I)]
    return h, "+".join(m) or "other"
with ThreadPoolExecutor(8) as ex: R = dict(ex.map(one, doms))
json.dump(R, open(sys.argv[2], "w"), indent=1)
from collections import Counter; print(len(R), Counter(R.values())); print("\n".join(f"{k} {v}" for k, v in R.items()))
