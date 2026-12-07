# Live Squarespace home pages vs Squarespace's own page budgets (7 Dec 2026)

First-party data for /blog/squarespace-too-slow.

## Method

- `collect.py` searches Serper (US, unquoted "powered by squarespace" plus one of 12 business types) and keeps up to 3 sites per type.
- A site counts only if its own home page HTML carries Squarespace markers ("This is Squarespace." or static1.squarespace.com assets). 26 sites passed.
- Each home page ran once through PageSpeed Insights, mobile strategy (Lighthouse lab, simulated slow mobile network). Page weight, image and font requests come from that run. Blocks are counted from the home page HTML (`class="sqs-block`).
- Field LCP is Google's Chrome UX Report 75th percentile, shown only where Google has enough real traffic (5 of 26, all origin-level).
- `dataset.json` holds every site by ID only. The ID-to-URL list is kept out of the repo (in `output/`), because the page describes these businesses by type and never names them.

## Budgets (Squarespace's "Reducing your page size" article, last updated by Squarespace 2 Oct 2026, read 7 Dec 2026)

5 MB or less per page; 1 MB the safest size for cellular; no more than 60 blocks per page; images below 500 KB.

## Results (26 home pages)

| Budget | Sites over it |
|---|---|
| Page over 5 MB | 9 of 26 |
| Page over 1 MB | 26 of 26 |
| More than 60 blocks | 11 of 26 |
| At least one image over 500 KB | 8 of 26 |

Median page weight 4.09 MB. Median block count 48.5. Median lab LCP 15.5 s on PageSpeed's simulated mobile connection; the 5 sites with field data had a real-user p75 LCP of 2.1 to 3.2 s, so the lab figure describes a slow test connection, not typical visits.

## Limits

- A sample found through search, not a random sample of Squarespace sites. Sites that print "Powered by Squarespace" may differ from those that don't.
- Home pages only, one lab run each.
- Font files are counted, not font families, so they can't be compared directly with Squarespace's two-font design rule.
- The sites will change; rerunning gives a new sample on a new date.
