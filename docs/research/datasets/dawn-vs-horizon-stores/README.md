# Live Shopify stores on Dawn vs Horizon (16 Dec 2026)

Used on /blog/shopify-dawn-theme-slow, section "Is Horizon faster than Dawn?".

## Method

1. `collect.py` reuses the discovery in `../headless-vs-theme-stores`: Serper searches for Shopify store showcases, theme examples and 18 niches ("shopify store examples coffee" and so on). Every outbound domain in those articles became a candidate.
2. Each home page was fetched once. Shopify writes `Shopify.theme` into the page; its `schema_name` is the theme the store was built from, even if the store renamed its copy. Only stores with `schema_name` exactly "Dawn" or "Horizon" were kept (223 stores on other themes were seen and skipped). One product page was taken from each home page's own links.
3. Found 33 Dawn and 15 Horizon stores with a product link. Each home and product page ran through PageSpeed Insights (mobile) 3 times; the median of each number is kept. 29 Dawn and 13 Horizon stores finished; the rest timed out.

## Results (medians)

| | Dawn (29) | Horizon (13) |
|---|---|---|
| Lighthouse score, home / product | 67 / 73 | 72 / 64 |
| Lab LCP, home / product | 5.2 s / 4.3 s | 3.3 s / 3.2 s |
| Page weight, home / product | 3.6 MB / 3.1 MB | 4.5 MB / 3.9 MB |
| Own JavaScript (store domain + Shopify), home / product | 480 KB / 559 KB | 527 KB / 610 KB |
| Third-party JavaScript, home / product | 435 KB / 677 KB | 1,061 KB / 1,079 KB |
| Real-user LCP p75, home, page-level data only | 1.3 s (14 stores) | 1.6 s (12 stores) |

Spread of Lighthouse scores across stores (median, with the middle half in brackets): Dawn home 67 (60 to 88), product 73 (60 to 82); Horizon home 72 (61 to 85), product 64 (56 to 91). The middle halves overlap almost completely, so the score gaps don't separate the themes. "Median" in the table is the median across stores of each store's three-run median. Own JavaScript is anything from the store's domain or a host containing "shopify"; everything else is third-party.

The 6 stores dropped (4 Dawn, 2 Horizon) all failed on PageSpeed Insights timeouts. Lighthouse 13.8.0, mobile, run from Google's servers.

## Limits

- Different stores, not the same store on both themes. Store content and apps differ.
- 13 Horizon stores is a small sample; Horizon is newer.
- Stores found through showcase articles lean towards established brands.
- Lab scores move a few points between runs; three runs per page reduce that, they don't remove it.

## Files

- `collect.py`: discovery, theme detection and measurement. Re-runnable.
- `dataset.json`: per-store results by ID (D01..., H01...), no URLs. The ID-to-URL map is in `output/dawn-vs-horizon-urls.json` (git-ignored).
