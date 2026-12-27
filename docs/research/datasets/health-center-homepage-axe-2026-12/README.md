# Automatic accessibility check of 126 US health center home pages (27 Dec 2026)

Used on /services/website-accessibility, with a shorter version on /services/medical-website-design and /blog/web-accessibility-statistics-2026.

- Sample: HRSA's public list, Health Center Service Delivery Sites, read 27 Dec 2026: 15,958 sites under 1,415 Health Center Program grants, 1,291 different websites. We left out government, university and military addresses, which left 1,273, and drew 150 at random with `sample.py`.
- Why these: they receive grants from the US health department (HHS), so its Section 504 website rule (45 CFR 84.84) will apply to them from 11 May 2027, or 10 May 2028 with fewer than 15 employees.
- Method: `scan.mjs` loads each home page once in Chrome and runs axe-core 4.14.1 with its WCAG 2.0 and 2.1 A and AA rules. `summarize.py` writes `dataset.json`.
- Read: 126. Not read: 24 (13 returned an error, 7 addresses no longer work, 3 wouldn't open, 1 asked for a login).
- Result: 106 of 126 (84%) failed at least one check, and 20 had no failure. Text contrast failed on 77 pages, links with no name on 65, pictures with no description on 21, and 17 stop visitors zooming in on a phone.
- Accessibility plug-ins: 39 pages loaded one and 32 of those (82%) failed. Of the 87 without one, 74 (85%) failed. Plug-ins were left as they load, with nothing switched on.
- Repeat: we scanned 36 of the pages a second time the same day. All 36 gave the same pass or fail, and 32 gave exactly the same list of failures.
- Limits: one page per website, on one day. An automatic check finds only part of what stops people, so a page with no failures can still have problems. This isn't a legal finding about anyone.

The health centers and the plug-in makers aren't named, and the pages in `dataset.json` are sorted by result.
