"""Count Webflow's published incidents over a 12-month window.

Source: Webflow's public Statuspage API (status.webflow.com), which returns the
most recent 50 incidents. Run:
    py -3.13 count_incidents.py            # fetches live, saves incidents.json
    py -3.13 count_incidents.py --offline  # re-counts the saved incidents.json
"""
import json, sys, urllib.request
from collections import Counter
from datetime import datetime, timedelta, timezone
from pathlib import Path

HERE = Path(__file__).parent
URL = "https://status.webflow.com/api/v2/incidents.json"
END = datetime(2026, 12, 11, tzinfo=timezone.utc)
START = END - timedelta(days=365)

def ts(s):
    return datetime.fromisoformat(s.replace("Z", "+00:00")) if s else None

if "--offline" not in sys.argv:
    with urllib.request.urlopen(URL, timeout=30) as r:
        (HERE / "incidents.json").write_bytes(r.read())
incidents = json.loads((HERE / "incidents.json").read_text(encoding="utf-8"))["incidents"]

oldest = min(ts(i["created_at"]) for i in incidents)
assert oldest <= START, f"API window starts {oldest:%Y-%m-%d}, after {START:%Y-%m-%d}: count would be incomplete"

rows = [i for i in incidents if START <= ts(i["created_at"]) < END]
impact = Counter(i["impact"] for i in rows)
hours = sorted(
    (ts(i["resolved_at"]) - ts(i["created_at"])).total_seconds() / 3600
    for i in rows if i.get("resolved_at")
)
comp = Counter(c["name"] for i in rows for c in i.get("components", []))
months = Counter(ts(i["created_at"]).strftime("%Y-%m") for i in rows)

print(f"Window: {START:%d %b %Y} to {END:%d %b %Y}")
print(f"Incidents: {len(rows)}")
print("By impact:", dict(impact))
if hours:
    mid = hours[len(hours) // 2]
    print(f"Open to resolved, hours: median {mid:.1f}, longest {hours[-1]:.1f}, resolved {len(hours)}")
print("By month:", dict(sorted(months.items())))
print("Components named most:", comp.most_common(8))
print("\nmajor/critical:")
for i in rows:
    if i["impact"] in ("major", "critical"):
        dur = (ts(i["resolved_at"]) - ts(i["created_at"])).total_seconds() / 3600 if i.get("resolved_at") else None
        print(f"  {i['created_at'][:10]}  {i['impact']:8}  {dur and round(dur, 1)}h  {i['name']}")
