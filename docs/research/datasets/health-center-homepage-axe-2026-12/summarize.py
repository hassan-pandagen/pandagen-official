# Turns the private results into dataset.json, which names no one. Usage: python summarize.py <private folder>
import collections, glob, json, os, statistics as st, sys
rows = [r for f in sorted(glob.glob(f"{sys.argv[1]}/raw-*.json")) for r in json.load(open(f, encoding="utf-8"))]
def read(r):  # a real page about health care, loaded without an error and without a login or robot check in front of it
    return not (r.get("skipped") or r.get("netError") or r.get("err") or "v" not in r or r.get("status", 0) >= 400 or r.get("wall")) and r.get("text", 0) >= 200 and r.get("health")
ok = [r for r in rows if read(r)]
pages = sorted(({"accessibilityPlugin": bool(r.get("plugin")), "failures": dict(sorted((x["id"], x["n"]) for x in r["v"]))} for r in ok),
               key=lambda p: (len(p["failures"]), sum(p["failures"].values()), sorted(p["failures"]), p["accessibilityPlugin"]))  # sorted by result, so the order says nothing about who is who
failed = [p for p in pages if p["failures"]]; plug = [p for p in pages if p["accessibilityPlugin"]]
rules = collections.Counter(k for p in pages for k in p["failures"])
out = {
    "collected": "2026-12-27", "source": "HRSA, Health Center Service Delivery Sites (public list)", "checker": "axe-core 4.14.1, tags wcag2a, wcag2aa, wcag21a, wcag21aa, inner frames left out", "view": "headless Chrome, 1280 x 900, reduced motion, 6 seconds after load",
    "drawn": len(rows), "read": len(pages), "notRead": len(rows) - len(pages),
    "failedAtLeastOneCheck": len(failed), "noFailureFound": len(pages) - len(failed),
    "medianKindsOfFailure": st.median(len(p["failures"]) for p in pages), "medianFailingElements": st.median(sum(p["failures"].values()) for p in pages),
    "withAccessibilityPlugin": {"pages": len(plug), "failed": sum(1 for p in plug if p["failures"])},
    "withoutAccessibilityPlugin": {"pages": len(pages) - len(plug), "failed": sum(1 for p in pages if not p["accessibilityPlugin"] and p["failures"])},
    "pagesPerRule": dict(rules.most_common()), "pages": pages,
}
path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "dataset.json")
text = json.dumps({k: v for k, v in out.items() if k != "pages"}, indent=2)[:-2] + ',\n  "pages": [\n    ' + ",\n    ".join(json.dumps(p) for p in pages) + "\n  ]\n}\n"
open(path, "w", encoding="utf-8", newline="\n").write(text); json.loads(text)
print({k: v for k, v in out.items() if k not in ("pages", "pagesPerRule")}); print(rules.most_common(20))
