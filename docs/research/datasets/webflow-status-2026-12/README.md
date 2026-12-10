# Webflow incident count, 12 months to 11 Dec 2026

Used on /blog/leaving-webflow-2026 ("Checking Webflow's outage history").

## Method

- Source: Webflow's public Statuspage API, https://status.webflow.com/api/v2/incidents.json, fetched 11 Dec 2026. It returns the 50 most recent incidents. The oldest of those is from 28 Aug 2025, so the 12-month window is complete (the script checks this).
- Window: 11 Dec 2025 to 11 Dec 2026, counted by the incident's creation time.
- "Affected hosted sites" means the incident title mentions hosted sites, or the incident lists the "Site Pages" component.
- Duration is from when the incident was opened to when it was marked resolved, as Webflow recorded it.
- Re-run: `py -3.13 count_incidents.py` (live) or `py -3.13 count_incidents.py --offline` (re-counts the saved incidents.json).

## Result

- 41 incidents. By Webflow's impact rating: 4 critical, 8 major, 22 minor, 7 none.
- Open to resolved: median 1.9 hours, longest 162.5 hours.
- 14 incidents affected hosted sites, 5 of them rated major. The longest was 15.9 hours, on 14 Apr 2026.
- Form notification emails failed for 24.9 hours (10 Feb 2026) and 40.3 hours (21 Sep 2026). Both were rated critical.

## Limits

- These are the incidents Webflow chose to publish. Most say "some hosted sites", so an incident doesn't mean every site was down.
- The impact ratings and resolve times are Webflow's own.
- This is one vendor's history, with no comparison against another host.
