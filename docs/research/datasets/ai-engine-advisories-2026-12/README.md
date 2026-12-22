# AI Engine advisories since 9 Oct 2026

Used on /blog/wordpress-ai-security-risk-2026 (the warning box, the opening and two FAQs).

## Method

- Current version and installs: WordPress.org plugin API, read 23 Dec 2026 (plugin.json).
- Advisories: the wpvulnerability.net feed for ai-engine (advisories.json), which combines CVE records and Wordfence entries. Each advisory is dated by its latest source date.
- Window: published on or after 9 Oct 2026, the day after our previous snapshot (8 Oct).
- Type comes from the advisory's CWE label, the standard name for the kind of weakness. If that's missing, the CVE description is used.
- Re-run: `py -3.13 count_advisories.py` (live) or `--offline` (re-count the saved JSON).

## Result (23 Dec 2026)

- Current version 4.0.4, released 22 Dec 2026. 90,000+ active installs. 55 advisories on record in total.
- 16 published between 9 Oct and 10 Dec 2026: 7 missing authorization, 5 cross-site scripting, 1 cross-site request forgery, 1 path traversal, 1 file upload, 1 information exposure. On 11 Dec the same count gave 15.
- All 16 are fixed in 3.9.9 or earlier. The highest score was CVSS 8.8 (cross-site request forgery, fixed in 3.8.9).

## Limits

- Advisories show what was found and fixed, not what was exploited. The install count isn't a count of exposed sites.
- CVSS scores and fixed versions are the publishers' own.
