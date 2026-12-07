# What loads on live Wix sites: Wix's own JavaScript vs third-party scripts (7 Dec 2026)

First-party data for /blog/wix-too-slow.

## Method

- `collect.py` searches Serper (US, unquoted queries such as "{business type} website wix") across 24 business types, up to 5 sites per type, stopping at 60 sites.
- A site counts only if its home page HTML carries Wix markers ("Wix.com Website Builder", static.wixstatic.com or parastorage.com assets).
- Each site gets two pages: the home page and one inner page linked from it. About, Contact and similar pages are picked first, so the inner page is not random (33 About, 12 Contact, 14 other).
- Each page ran once through PageSpeed Insights, mobile strategy (Lighthouse 13.6.0). Sizes are bytes transferred.
- Script requests are split by host: Wix domains (wix.com, wixstatic, parastorage, wixapps, wixsite, wixmp and others in `WIX_HOSTS`) count as Wix, including Wix-hosted apps; Sentry's monitoring script (on 58 of 59) is counted separately; everything else is third-party.
- "On both pages" means the same third-party registrable domain (for example googletagmanager.com) loaded a script on the home page and on the inner page.
- The LCP element comes from Lighthouse's `lcp-breakdown-insight` audit.
- `dataset.json` holds every site by ID only. The ID-to-URL list stays out of the repo (in `output/`). `to_csv.py` writes `public/resources/wix-third-party-scripts.csv` from it.

## Selection

168 candidates checked: 62 home pages did not load, 46 had no Wix markers, 60 kept, 1 failed in PageSpeed, 59 measured.

## Results (59 sites)

| Measure | Result |
|---|---|
| Wix JS on the home page, median | 1,145 KB; over 1 MB on 35 |
| Third-party JS on the home page, median | 145 KB; more than Wix's own on 3 |
| Home pages with no third-party JS | 22 |
| Same third-party domain on both pages | 27 (Google Tag Manager 19, facebook.net 6, doubleclick.net 6) |
| Third-party JS on the home page only (no third-party script on the inner page) | 10 |
| Home page LCP element | image 52, text 7 |
| Home page weight, median | 3.0 MB; 12 over 5 MB |
| Mobile performance score, median | 75 (30 to 100) |
| Lab LCP, median | 6.6 s (simulated slow mobile) |
| Real-user data from Google | 2 sites |

The score and the lab LCP come from the same runs. LCP is one quarter of the Lighthouse score, so pages with a slow LCP and good results elsewhere still score around 70.

## Limits

- A sample found through search, not a random sample of Wix sites.
- Two pages per site, one run each. Two pages are not a whole site.
- Wix-hosted apps (Bookings, Chat, Forms) load from Wix's servers and can't be separated from Wix's core code.
- A few Wix services on other domains (for example wix-engage-visitors on firebaseapp.com) count as third-party, which slightly understates Wix's share.
- Business types are uneven, so nothing is claimed by type.
- The sites will change; rerunning gives a new sample on a new date.
