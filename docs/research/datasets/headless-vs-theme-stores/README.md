# Headless storefronts vs Shopify theme stores (8 Dec 2026)

Used on /blog/what-is-headless-commerce, section "What we measured on 44 live stores".

## Method

1. `collect.py` searched Google (Serper) with 15 showcase queries, such as "shopify hydrogen store examples" and "best shopify stores design inspiration". Every outbound domain in those articles became a candidate: 676 domains.
2. Each home page was fetched once and sorted by its own HTML and headers:
   - **Hydrogen:** a Hydrogen or Oxygen header, or React Router/Remix context plus Shopify CDN assets.
   - **Next.js:** `/_next/` assets or `__NEXT_DATA__` plus Shopify or BigCommerce assets.
   - **Theme:** Shopify's `Shopify.theme` object in the HTML.
   - Everything else was dropped: 216 were none of these and 256 did not load. Another 55 matched but had no product link on the home page (Hydrogen 11, Next.js 26, theme 18).
3. That left 22 headless (12 Hydrogen, 10 Next.js) and 127 theme stores. All headless stores and the first 30 theme stores were run through PageSpeed Insights (mobile, Lighthouse 13.7.0): the home page and one product page linked from it. 20 headless and 24 theme stores finished; the rest failed on PageSpeed timeouts or a fetch error.
4. Recorded per page: performance score, lab LCP, page weight, JavaScript split into the store's own (its domain, Shopify, BigCommerce, vercel.app) and third-party, and Chrome UX Report field LCP (75th percentile) where Google has it. `field_scope` says whether that field figure is for the page itself or the whole site (Google's origin fallback). For each product page we also checked whether the first HTML response already carries Product JSON-LD.

## Results (medians)

| | Headless (20) | Theme (24) |
|---|---|---|
| Real-user LCP, home, page-level data only | 1.48 s (16 stores) | 1.45 s (20 stores) |
| Home pages within the 2.5 s "good" line | 16 of 16 | 19 of 20 |
| Lighthouse score, home / product | 62.5 / 62 | 72 / 65 |
| Lab LCP, home / product | 3.5 s / 3.9 s | 4.3 s / 4.7 s |
| Own JavaScript, home / product | 696 KB / 721 KB | 439 KB / 483 KB |
| Third-party JavaScript, home / product | 1,067 KB / 1,056 KB | 962 KB / 1,104 KB |
| Page weight, home / product | 4.8 MB / 3.3 MB | 5.4 MB / 5.0 MB |
| Product JSON-LD in first HTML | 16 of 20 | 20 of 24 |

Product-page field data was page-level for only 5 stores in each group (the rest was the whole site's figure), so it is not compared.

## Limits

- Showcase articles list known brands, so this is a sample of larger, well-funded stores, not small shops.
- One mobile PageSpeed run per page on one day. Lab scores move a few points between runs.
- 20 headless stores, fewer than the 30 planned, because only 22 qualified.
- It compares stores, not the same store before and after a move.
- Theme lab figures (score, lab LCP, JavaScript, page weight) come from 23 stores. T36's server refuses the PageSpeed test (error 403), so PageSpeed measured a 5.9 KB refusal page instead of the store.

## Correction, 30 December 2026

T36's refusal page was counted as a store until 30 December 2026. Its lab figures are now empty. The theme medians were 72.5 / 65.5 (score), 4.2 s / 4.6 s (lab LCP), 439 KB / 477 KB (own JavaScript), 959 KB / 1,072 KB (third-party JavaScript) and 4.8 MB / 4.5 MB (page weight). Its real-user figures come from Google's Chrome data and its product details from our own request, so those stay. `collect.py` now drops a store whose server refuses the test.

## CSV columns

One row per page (home and product) for each of the 44 stores.

- `store_id`: H01... headless, T01... theme. Stores are not named.
- `storefront`: hydrogen, next or theme.
- `lighthouse_score`: mobile Lighthouse performance score, 0-100. This and the other lab columns are blank for T36.
- `lab_lcp_ms`: Largest Contentful Paint in the lab test, milliseconds.
- `page_weight_bytes`, `own_js_bytes`, `third_party_js_bytes`: bytes transferred. Own JS is the store's domain plus Shopify, BigCommerce and vercel.app.
- `real_user_lcp_p75_ms`: Chrome UX Report 75th-percentile LCP. Blank when Google has no data.
- `real_user_data_scope`: `page` (this page's own data), `origin` (the whole site's figure) or `none`.
- `product_jsonld_in_first_html`: yes if the product page's first HTML response already has Product JSON-LD. Same value on both rows of a store.
- `tested_on`: date of the PageSpeed run.

## Files

- `collect.py`: discovery, classification and measurement. Re-runnable; results change as the stores change.
- `dataset.json`: per-store results by ID (H01, T01...), no URLs.
- `to_csv.py`: writes `public/resources/headless-vs-theme-stores.csv`.
- The ID-to-URL map is written to `output/headless-vs-theme-urls.json`, which git ignores. Stores are not named.
