# Blog audit, batch 1 of 6: the 15 highest-impression posts not yet reworked

Checked 4 Dec 2026. Two tests from Steve Toth's notes, run together:
1. **Buyer intent** ("Stop publishing content your customer would never search for"): would the person searching realistically become our customer?
2. **Freshness** (Content Freshness Audit SOP): days since the last real update, outdated years, prices, deadlines that have passed.

Data: Google Search Console, page and query, 3 Sep to 2 Dec 2026 (90 days); live pages for dates (JSON-LD `dateModified`) and text.
Our rule stays: the update date changes only when the content changes.

## Summary

| Verdict | Count | Posts |
|---|---|---|
| Buyers searching, page answers them | 8 | top-nextjs-agencies-2026, website-migration-cost-2026, webflow-true-cost, shopify-store-speed-optimization, gohighlevel-website-speed, woocommerce-too-slow, squarespace-too-slow, wix-too-slow |
| **Buyers searching, page answers something else** | 2 | how-to-migrate-wordpress-to-nextjs, shopify-app-costs-real-monthly-bill |
| Stale topic | 1 | shopify-stocky-sunset-date-2026 (deadline 31 Aug 2026 has passed) |
| Mixed: mostly curious readers | 3 | what-is-headless-commerce, cloudflare-emdash-wordpress-replacement, wordpress-plugin-security-2026 |
| Low: developers and automated queries | 1 | nextjs-hosting-zero-cost |
| Noindex or merge | 0 | |

All 15 were updated in the last 90 days. The freshness risks are elsewhere: 37 vendor facts in `spec-facts.json` are past their review date (17 Vercel, 4 GoHighLevel, 4 Webflow, 4 Shopify, 2 EmDash, 6 hosting providers), and the Stocky post describes a deadline that has passed.

## Post by post (top queries, 90 days)

| # | Post | Impr. / clicks / pos. | Top searches (impressions, position) | Verdict | Action |
|---|---|---|---|---|---|
| 1 | top-nextjs-agencies-2026 | 2,257 / 0 / 9.2 | "top next js development agency" (116, 6.5); "best next.js development agency" (72, 7.9); "pandacodegen.com alternatives" (78, 2.2) | Buyers | **Priority.** Buyers see it on page 1 and don't click: rewrite title and description |
| 2 | website-migration-cost-2026 | 2,121 / 1 / 9.7 | "website migration cost" (419, 10.0) | Buyers | **Priority.** One clear buyer term at position 10: title, description and answer-first opening |
| 3 | how-to-migrate-wordpress-to-nextjs | 898 / 1 / 24.8 | "wordpress to next.js migration services" (179, 43); "wordpress to next.js migration agency" (63, 39); "best vercel partner for migrating a wordpress site to next.js" (19, 9.2) | **Buyers, wrong page** | **Priority.** People are looking to hire, and the post teaches them to do it themselves. Add a "hiring someone to do it" section with costs and our service, and strengthen /services/wordpress-migration for "wordpress to next.js migration services" |
| 4 | shopify-app-costs-real-monthly-bill | 2,686 / 3 / 17.0 | "shopify mobile app pricing" (264, 33.5); "shopify app cost estimate" (70); "shopify app development pricing" (66); "shopify app development cost" (48) | **Buyers, wrong page** | Searchers want the cost of **building** a Shopify app or mobile app; the post covers app subscription bills. Add a sourced section on what a custom app costs (we build React Native apps), or a new post |
| 5 | shopify-stocky-sunset-date-2026 | 979 / 1 / 7.1 | "shopify+sunset" (41, 3.1); "stocky shopify app sunsetting" (32); "what should I do before Stocky shuts down on August 31, 2026?" (6) | Buyers, **stale** | The shutdown date has passed. Rewrite around "Stocky is gone: what to use now", after confirming the shutdown on Shopify's own pages |
| 6 | webflow-true-cost | 3,160 / 1 / 32.4 | "how much does a webflow website cost" (173, 30.4); "webflow cost" (133); "webflow monthly subscription" (112); "webflow migration cost" (67, 20.1) | Buyers | Buyers, but position 30+: recheck the 4 overdue Webflow facts, then a content pass |
| 7 | shopify-store-speed-optimization | 2,799 / 2 / 31.6 | "shopify speed optimization" (324, 31.6); "shopify store speed optimization" (147); "shopify speed score" (143) | Buyers | Updated 29 Nov; position 31+ needs stronger proof and links, not a new title |
| 8 | gohighlevel-website-speed | 1,906 / 14 / 8.3 | (not pulled; best click rate in the batch) | Buyers | Keep; recheck 4 overdue GoHighLevel facts |
| 9 | woocommerce-too-slow | 1,553 / 3 / 30.2 | (not pulled) | Buyers | Check the two "2023" references |
| 10 | squarespace-too-slow | 1,392 / 9 / 10.5 | (not pulled) | Buyers | Near page 1: title test |
| 11 | wix-too-slow | 896 / 1 / 10.9 | (not pulled) | Buyers | Near page 1: title test |
| 12 | what-is-headless-commerce | 2,975 / 0 / 25.5 | "define headless commerce" (8, 31); "headless commerce" (4); long tail of definitions | Mixed | Definition seekers. Add "should your store go headless?" and link /services/ecommerce; low priority |
| 13 | cloudflare-emdash-wordpress-replacement | 744 / 1 / 16.1 | "emdash cloudflare" (46, 31.7); "emdash vs wordpress" (24, 18.5); "cloudflare emdash wordpress comparison" (19) | Mixed | WordPress owners comparing; recheck 2 overdue EmDash facts; add "should a business switch?" |
| 14 | wordpress-plugin-security-2026 | 1,257 / 2 / 8.5 | Google shows almost no query rows (private or very long-tail searches) | Mixed | Lead with the owner's checklist and link the care plan |
| 15 | nextjs-hosting-zero-cost | 19,049 / 11 / 9.1 | "is vercel free" (231, 10.7); most other rows are automated searches like "+site.vercel.com docs hobby plan non-commercial personal use" | Low | Readers are developers and AI tools checking Vercel's plan. Its impressions are mostly machines, so it neither helps nor hurts much. Keep; recheck the 17 overdue Vercel facts; low priority |

## Priority order for changes

1. **Recheck the 37 overdue vendor facts** from each vendor's own page. Every post that quotes them updates at once.
2. **how-to-migrate-wordpress-to-nextjs + /services/wordpress-migration:** buyers searching "migration services/agency" are landing on a DIY guide.
3. **top-nextjs-agencies-2026 and website-migration-cost-2026:** buyer searches on page 1 with almost no clicks; title, description and opening.
4. **shopify-stocky-sunset-date-2026:** the deadline has passed.
5. **shopify-app-costs-real-monthly-bill:** answer the "cost to build a Shopify app" searches.

These are ranking pages: the owners approve each change, changes are batched, and each is logged so it can be reverted.
