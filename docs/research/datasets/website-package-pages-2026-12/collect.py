"""What small-business website package pages state. One plain request per page. Usage: collect.py urls.txt out.json"""
import html, json, re, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
CHECKS = {
 "price": r"\$ ?[1-9][\d,]{1,}",
 "page_count": r"\b(?:\d+|one|three|five|ten)[ +-]*(?:to \d+ )?(?:custom |core |inner |designed |responsive |unique )*pages?\b",
 "ownership": r"you(?:'ll| will|’ll)? (?:\w+ )?own|ownership|yours to keep|belongs to you",
 "support_period": r"(?:\d+|one|two|three|six|twelve)[ -](?:days?|weeks?|months?)[^.]{0,40}(?:support|warranty|maintenance|bug)|(?:support|warranty|bug fix)[^.]{0,30}(?:\d+|one|two|three|six)[ -](?:days?|weeks?|months?)",
 "redirects": r"redirect",
 "refund": r"money.back|(?<!non-)(?<!non)refund",
 "monthly_cost": r"\$ ?\d[\d,.]*[^.$]{0,14}(?:/ ?mo|per month|a month|monthly|/month)"}
def one(u):
    try: b = urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "site-check/1.0"}), timeout=25).read(4_000_000).decode("utf-8", "ignore")
    except Exception as e: return u, None
    t = re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", re.sub(r"(?s)<(script|style|noscript).*?</\1>|<!--.*?-->", " ", b))))
    return u, {k: [t[max(0, m.start()-45):m.end()+45] for m in re.finditer(p, t, re.I)][:3] for k, p in CHECKS.items()}
with ThreadPoolExecutor(8) as ex: R = dict(ex.map(one, open(sys.argv[1]).read().split()))
json.dump(R, open(sys.argv[2], "w", encoding="utf-8"), indent=1, ensure_ascii=False)
ok = {u: r for u, r in R.items() if r}
print("read", len(ok), "of", len(R), {k: sum(bool(r[k]) for r in ok.values()) for k in CHECKS})
