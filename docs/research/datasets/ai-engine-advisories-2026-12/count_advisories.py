"""AI Engine (WordPress plugin) advisories published after a cut-off date.

Sources: WordPress.org plugin API (current version, installs) and the
wpvulnerability.net plugin feed, which aggregates CVE and Wordfence records.
    py -3.13 count_advisories.py            # fetch live, save JSON, print
    py -3.13 count_advisories.py --offline  # re-count saved JSON
"""
import json, sys, urllib.request
from collections import Counter
from pathlib import Path

HERE = Path(__file__).parent
SINCE = "2026-10-09"  # day after our previous snapshot (8 Oct 2026)
SRC = {
    "plugin.json": "https://api.wordpress.org/plugins/info/1.2/?action=plugin_information&request%5Bslug%5D=ai-engine&request%5Bfields%5D%5Bsections%5D=0",
    "advisories.json": "https://www.wpvulnerability.net/plugin/ai-engine/",
}
if "--offline" not in sys.argv:
    for name, url in SRC.items():
        req = urllib.request.Request(url, headers={"User-Agent": "research-script"})
        with urllib.request.urlopen(req, timeout=30) as r:
            (HERE / name).write_bytes(r.read())

plugin = json.loads((HERE / "plugin.json").read_text(encoding="utf-8"))
vulns = json.loads((HERE / "advisories.json").read_text(encoding="utf-8"))["data"]["vulnerability"]

def published(v):
    return max([s.get("date") or "" for s in v.get("source") or []] or [""])

def kind(v):
    cwe = [c.get("name") or "" for c in (v.get("impact") or {}).get("cwe") or []]
    text = (" ".join(cwe) or " ".join(s.get("description") or "" for s in v.get("source") or [])).lower()
    for k in ("cross-site request forgery", "cross-site scripting", "basic xss", "missing authorization",
              "path traversal", "upload", "exposure of sensitive information"):
        if k in text:
            return {"basic xss": "cross-site scripting", "upload": "file upload", "exposure of sensitive information": "information exposure"}.get(k, k)
    return "other"

new = sorted((v for v in vulns if published(v) >= SINCE), key=published)
print(f"Current version {plugin['version']} (updated {plugin['last_updated']}), {plugin['active_installs']:,}+ installs")
print(f"All advisories on record: {len(vulns)}; published since {SINCE}: {len(new)}")
print("Fixed by version:", max((v["operator"]["max_version"] for v in new), key=lambda s: [int(p) for p in s.split(".")]))
print("By type:", dict(Counter(kind(v) for v in new)))
scores = [float((v.get("impact") or {}).get("cvss", {}).get("score") or 0) for v in new]
print("Highest CVSS:", max(scores))
for v in new:
    sc = (v.get("impact") or {}).get("cvss", {}).get("score")
    print(f"  {published(v)}  fixed in {v['operator']['max_version']:6}  CVSS {sc}  {kind(v)}")
