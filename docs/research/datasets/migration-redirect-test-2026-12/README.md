# Migration redirect test, A Step Above Medical (astepabovemed.com)

WordPress (The Events Calendar plugin) to Next.js. Relaunch 20 Oct 2026. Client named with permission in our case study.

**URL list:** every page Search Console showed for the property from 1 Aug 2025 to 19 Oct 2026, the day before launch. That's 123 URLs. 48 earned at least one click; the second column of old-urls.txt is clicks for those 48 and impressions for the other 75. Fragment URLs (`#about-us`) are left out.

**Method:** `redirect_test.py old-urls.txt out.csv` asks curl for each URL's first status, then follows redirects and records the final status, the hop count and the final URL. Run from Pakistan, desktop user agent.

**Result (live site, 10 Dec 2026):**
- Hops: 0 for 1 URL (the homepage), 1 for 122. 123 of 123 end on a 200 page, and 0 go to the homepage.
- Old class URLs go straight to their city page.
- First-response time for the 123 old URLs: median 408 ms, 90th percentile 462 ms, slowest 1,310 ms.

**Search Console, same property, equal 49-day windows:** 1 Sep to 19 Oct 2026 had 261 clicks, 2,649 impressions and an average position of 7.8. 20 Oct to 7 Dec 2026 had 1,263 clicks, 23,148 impressions and an average position of 12.5. Content and ad campaigns also changed, so the rebuild isn't the only cause.
