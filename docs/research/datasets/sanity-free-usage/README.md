# Sanity Free plan usage on three live sites (17 Dec 2026)

Used on /blog/sanity-pricing, section "How much of the Free plan do real sites use?".

## Method

Read by the owner from each project's usage page in Sanity's dashboard (sanity.io/manage) on 17 December 2026. Month to date, 1 to 17 December 2026 (quotas reset each calendar month in UTC). Both projects are on the Free plan. To re-run: open the project, Usage, Month, and record the same rows.

## Results

| Resource | A Step Above Medical | Panda Patches (founder-owned) | Ladies 4 Jesus | Free limit |
|---|---|---|---|---|
| API CDN requests | 165.7k (17%) | 86.3k (9%) | 3.9k | 1m / month |
| API requests | 261 | 11.2k (4%) | 0 | 250k / month |
| Bandwidth | 737.6 MB | 4.8 GB (5%) | 148.8 MB | 100 GB / month |
| Assets | 267 MB | 1.7 GB | 19.4 MB | 100 GB |
| Documents | 368 | 316 | 25 | 10k |
| User seats | 2 | 3 | 3 | 20 |
| Datasets | 1 | 1 | 1 | 2 |
| Webhooks | 2 (at the cap) | 1 | 0 | 2 |

A Step Above Medical's daily API CDN requests ran between about 7,000 and 15,000 (dashboard daily chart), so a full month lands near 320k, about a third of the allowance.

## Limits

- Three sites, one half-month. Not a survey.
- All three read from Sanity's dashboard (Usage or Overview page), month to date on the same day.
- The webhook cap of 2 is what all three dashboards show; Sanity's pricing page doesn't list webhooks in its plan table.
