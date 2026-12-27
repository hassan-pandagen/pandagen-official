# Draws health center home pages from HRSA's public list. Usage: python sample.py <private folder> <any whole number as the seed>
# The list of websites stays in <private folder>. Nothing published here names a health center, and our own seed is left out for the same reason.
import collections, json, random, re, sys, urllib.parse, urllib.request
LAYER = "https://gisportal.hrsa.gov/server/rest/services/HealthCareFacilities/HealthCareFacilities/MapServer/18/query"
SIZE = 150
q = urllib.parse.urlencode({"where": "1=1", "outFields": "GRANT_NUM,SITE_URL", "returnGeometry": "false", "f": "json"})
rows = [f["attributes"] for f in json.load(urllib.request.urlopen(LAYER + "?" + q, timeout=120))["features"]]
by_grant = collections.defaultdict(collections.Counter)
for r in rows:
    u = re.sub(r"^https?:/*", "", (r["SITE_URL"] or "").strip().lower()).split("?")[0].strip("/ ")
    if re.fullmatch(r"[a-z0-9.-]+\.[a-z]{2,}", u):  # a home page only: no path, so county sub-pages drop out
        by_grant[r["GRANT_NUM"]][re.sub(r"^www\.", "", u)] += 1
hosts = sorted({c.most_common(1)[0][0] for c in by_grant.values()})
own = [h for h in hosts if not h.endswith((".gov", ".us", ".edu", ".mil"))]  # the center's own site, not a county's or a university's
random.seed(int(sys.argv[2])); picked = random.sample(own, SIZE)
json.dump(picked, open(f"{sys.argv[1]}/sample.json", "w"))
print(f"{len(rows)} sites, {len({r['GRANT_NUM'] for r in rows})} grants, {len(by_grant)} list a home page, {len(hosts)} different websites, {len(own)} of their own, {len(picked)} drawn")
