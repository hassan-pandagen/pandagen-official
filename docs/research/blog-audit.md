# Blog audit (one file for the whole blog)

Started 4 Dec 2026. Every post is checked for buyer intent (Steve Toth's customer test) and freshness, using real Search Console searches. Posts change one at a time, after the tothbot review and owner approval; nothing is deleted from ranking pages.

## Status: where we are (updated 23 Dec 2026)

**Rule: posts marked Done are locked.** Don't rework them again until their check-back date. The only edits allowed before then are fact rechecks the spec guard flags (prices, dates) or a change the owner asks for. Details of each change are in `article-checkpoints-log.md`.

**Second pass, 23 Dec 2026: 24 posts.** Six separate checks, a final read and a data-set question on each; details in `article-checkpoints-log.md` ("second pass on 24 posts"). Locked until 6 and 20 January 2027.

**Third pass, 23 Dec 2026: 18 posts.** The 16 queue posts of 22 December had only a combined review, so each got six separate checks and a final read. sanity-vs-supabase and wordpress-to-nextjs-migration-agencies got their first full review. Details in `article-checkpoints-log.md` ("third pass"). Locked until 6 and 20 January 2027.

**Done: Part 1 (15 posts, reworked 30 Nov to 3 Dec, live).** divi-theme-slow, cheap-web-developer, wix-migration-cost, website-rebuild-cost-2026, custom-website-5000-whats-included, wix-vs-custom-website, webflow-vs-custom-website, gohighlevel-keep-crm-replace-website, fix-meta-ad-tracking-2026, build-vs-buy-software-2026-cost-comparison, wordpress-april-2026-evidence, class-registration-software-vs-custom-booking-system, why-competitor-outranks-you, how-to-document-business-workflows, agentic-browsing-pagespeed-score.

**Done: Batch 1, all 15 posts plus one extra.** Posts 1 to 7 pushed 6 Dec 2026 (ca652a06); posts 8 to 15 and the extra pushed 9 Dec 2026 (a44acd29). Check back 20 Dec, 3 Jan 2027 and 6 Mar 2027 for posts 1 to 7; 23 Dec, 6 Jan 2027 and 9 Mar 2027 for posts 8 to 15. Request indexing for posts 8 to 15 after the 9 Dec deploy.

| Order | Post | Status |
|---|---|---|
| 1 | how-to-migrate-wordpress-to-nextjs | Done, live 6 Dec |
| 2 | top-nextjs-agencies-2026 | Done, live 6 Dec |
| 3 | website-migration-cost-2026 | Done, live 6 Dec |
| 4 | shopify-stocky-sunset-date-2026 | Done, live 6 Dec; shortened 23 Dec |
| 5 | shopify-app-costs-real-monthly-bill | Done, live 6 Dec (app bill calculator) |
| 6 | webflow-true-cost | Done, live 6 Dec (Webflow cost calculator, partner price count) |
| 7 | shopify-store-speed-optimization | Done, live 6 Dec |
| 8 | woocommerce-too-slow | Done 7 Dec, live 9 Dec (title, FAQs, test-store benchmark section) |
| 9 | squarespace-too-slow | Done 7 Dec, live 9 Dec (title, opening, H2, 26-site data section) |
| 10 | wix-too-slow | Done 7 Dec, live 9 Dec (title, 59-site data section) |
| 11 | gohighlevel-website-speed | Done 7 Dec, live 9 Dec |
| 12 | what-is-headless-commerce | Done 8 Dec, live 9 Dec (platforms table, IDC buyer profile, 44-store measured table and CSV) |
| 13 | cloudflare-emdash-wordpress-replacement | Done 8 Dec, live 9 Dec (import wording, dates, stable wording); rewritten 23 Dec with a new tracker row |
| 14 | wordpress-plugin-security-2026 | Done 9 Dec, live 9 Dec (evergreen guide, checklist, 7-row incident log, facts to 8 Dec) |
| 15 | nextjs-hosting-zero-cost | Done 9 Dec, live 9 Dec (terms quote as the Hobby rule, one title, 13 FAQs, our own Vercel bill, build-minute table, surprise-bill section); add Elastic build numbers after the ~10 Jan 2027 invoice |
| extra | gohighlevel-keep-crm-replace-website | Done 8 Dec, live 9 Dec (HighLevel handoff test data); not in the original 15 |

**17 Dec plan for class-registration-software-vs-custom-booking-system (locked until then):** impressions went from 1 (23-29 Nov) to 299 (30 Nov-6 Dec) after the 3 Dec rework, position 30.3, 0 clicks. If it's still on page 2-3 on 17 Dec: say which of the 7 tools have a free plan and its limits; add a dated price row per tool and where to read reviews; turn the long queries (vendor support, calendar-year setup) into FAQs.

**CTR check, 10 Dec 2026 (Search Console 9 Sep to 8 Dec).** Filters: brand queries out, search operators and `site.vercel.com` rows out, queries over 7 words out, under 30 impressions per query out, positions 1 to 10 only. Of 2,328 page and query rows, 19 survived. Result: no page is a clean title test today.
- pagepro-alternatives (258 filtered impressions, position 2 to 3, 0 clicks) is automated. Every "naturaily / pagepro / blazity alternatives" impression is desktop, spread over about 20 mostly European countries, many at position 1. That's rank tracking, not buyers. Drop it from batch 2's top 3. Left as is (owner, 10 Dec). Recheck 23 Dec: if it gets any mobile or US impressions or a click, do the 10-minute title fix with Naturaily in the title.
- The three biggest real gaps were already changed in batch 1: top-nextjs-agencies-2026 (313, positions 5.6 to 8.2), website-migration-cost-2026 (201, positions 7.2 to 9.9), squarespace-too-slow (197, positions 8.4 to 9.5). Judge them at the 20 and 23 Dec check-backs before touching titles again.
- Small real candidates (30 to 50 impressions in 90 days, so small prizes): woocommerce-low-conversion-rate (position 6.3), wordpress-traffic-drop-speed (position 5.2), is-squarespace-bad-for-seo (position 9.0).
- Benchmarked 10 Dec against the Advanced Web Ranking web CTR figures in Steve's CTR Benchmarker sheet (position 1 30.37%, 5 3.61%, 10 0.85%), positions 1 to 20, same filters, competitor-name queries out: all 33 scored rows sit below benchmark, but the gap adds up to only about 25 clicks in 90 days. Largest: website-migration-cost-2026 about 8, top-nextjs-agencies-2026 about 6, nextjs-hosting-zero-cost about 5, squarespace-too-slow about 2; every other page 1 or less. Titles aren't the bottleneck; positions 6 to 11 are. Batch 2 is content work, not title tests.

**Batch 2 (picked 10 Dec, Search Console 8 Sep to 7 Dec, buyer pages first).** Done marks the posts reworked, with their commits in article-checkpoints-log.md.
1. pagepro-alternatives: left as is (automated impressions), recheck 23 Dec
2. leaving-webflow-2026: done 11 Dec
3. wordpress-ai-security-risk-2026: done 11 Dec; shortened and re-read 23 Dec
4. will-migrating-hurt-my-seo: done 10 Dec
5. squarespace-migration-cost: done 11 Dec
6. best-website-builder-for-gohighlevel-agencies: done 11 Dec; shortened, prices re-read 23 Dec
7. website-redesign-cost: done 11 Dec
8. webflow-migration-cost: done 12 Dec (both directions; owns "webflow migration cost")
9. top-custom-web-development-agencies-usa-2026: done 12 Dec (shortlist + alternatives, 8 entries rechecked)
10. meta-conversions-api-setup-cost: done 13 Dec (consultant-first, Meta facts reread, 6 FAQs)
11. shopify-headless: done 14 Dec; shortened and re-read 23 Dec
12. elementor-kills-seo: done 18 Dec (30-site dataset, six-check table, retitled to "Elementor SEO")
13. webflow-user-accounts-sunset-date-2026: done 18 Dec (retitled "Discontinued: How to Replace Memberships", facts from Webflow's 25 Nov article, reconciliation worksheet)
14. how-to-fix-slow-wordpress: done 16 Dec
15. shopify-dawn-theme-slow: done 16 Dec

**Where we are, 18 Dec 2026.** 88 posts in src/data/blog.ts; 60 have a review section in article-checkpoints-log.md (Part 1, batches 1 to 4, and the reviews from 15 to 18 Dec, Elementor, Webflow User Accounts, wordpress-vs-nextjs, nextjs-sanity-stack and how-website-speed-affects-seo included). New this week: website-migration-checklist and website-rfp-template. **28 to go**, about mid-January at 2 to 3 a day.

Order: real search volume first (seodata US, 18 Dec), then Search Console impressions (90 days to 16 Dec, impressions / clicks). The first three: elementor-kills-seo ("elementor seo" cluster about 600/month, position 32), webflow-user-accounts-sunset-date-2026 (90 to 140/month, position 8), wordpress-vs-nextjs (about 190/month, position 15 to 17). pagepro-alternatives rechecked 18 Dec: every "alternatives" query on the site stopped on 20 Nov and none has measurable volume, so it stays parked (recheck 23 Dec as planned).

1. [x] elementor-kills-seo (193 / 3)
2. [x] webflow-user-accounts-sunset-date-2026 (213 / 0)
3. [x] wordpress-vs-nextjs (193 / 1)
4. [ ] pagepro-alternatives (471 / 0). Rechecked 22 Dec: 1 to 22 Dec had 4 impressions, all desktop (2 US, 1 UK, 1 France), 0 clicks. The two US impressions meet the title-fix rule, but titles are frozen until the January test, so decide it there. Outside review, 23 Dec: leave it, check backlinks once on 3 January, and redirect it to top-nextjs-agencies-2026 if it has none and is under 100 sessions.
5. [x] nextjs-sanity-stack (260 / 3)
6. [x] how-website-speed-affects-seo (162 / 0)
7. [x] wordpress-traffic-drop-speed (162 / 0)
8. [x] ai-built-website-checklist (108 / 7)
9. [x] for-agencies-offer-custom-web-development (98 / 0)
10. [x] website-portability (93 / 1)
11. [x] gohighlevel-vs-wordpress (88 / 0)
12. [x] lovable-site-not-showing-on-google (76 / 0)
13. [x] wordpress-migration-cost (58 / 0) (tothbot review applied 22 Dec, title frozen)
14. [x] woocommerce-low-conversion-rate (54 / 0)
15. [x] how-to-speed-up-your-website (51 / 0)
16. [x] what-is-llms-txt (41 / 0)
17. [x] google-universal-commerce-protocol-what-it-means-for-your-store (38 / 0)
18. [x] which-website-builders-can-go-headless (38 / 0)
19. [x] shopify-plus-still-slow (37 / 0)
20. [x] website-developer-agency (27 / 0)
21. [x] aeo-playbook-built-into-every-website (27 / 0)
22. [x] google-algorithm-updates (23 / 0)
23. [x] ai-referral-revenue-2026 (17 / 0)
24. [x] woocommerce-migration-cost (16 / 0)
25. [x] web-accessibility-glossary (14 / 0)
26. [x] how-much-does-a-website-cost (13 / 0)
27. [x] do-you-own-your-website (12 / 0)
28. [x] web-accessibility-statistics-2026 (8 / 0)
29. [x] why-we-chose-nextjs-over-wordpress-2026 (7 / 0)
30. [x] is-it-cheaper-to-build-your-own-website (5 / 0)
31. [x] core-web-vitals-explained (4 / 0)
32. [x] cms-market-share-2026 (4 / 0)
33. [x] ai-search-visibility-tracking (3 / 0)

After the last post: let Google recrawl through December and January (request indexing for each pushed post; judge nothing before its 28-day check). Then a full Screaming Frog crawl (180 URLs in the sitemap, under the free 500-URL limit): broken links, redirect chains, missing or duplicate titles and descriptions, canonicals, orphan pages, heavy images. Fix, push, resubmit the sitemap. Measure in February and March against each post's baseline.

**Does first-party data help? (set 11 Dec, judge at the 90-day checks)**
- The test: compare pages that gained our own data with pages that only got rewrites, on the queries each one targeted, over equal 90-day windows. Pages with data: will-migrating-hurt-my-seo (123-URL test), wordpress-ai-security-risk-2026 (AI Engine count), leaving-webflow-2026 (outage count), cloudflare-emdash-wordpress-replacement, what-is-headless-commerce. One page proves nothing, so look for a pattern across several.
- Every few weeks, search ChatGPT and Perplexity for each page's key numbers, for example "AI Engine 15 advisories" and "Webflow 41 incidents", and note whether our page is cited.
- Key figures sit in plain HTML tables in the server HTML, with the dataset linked and dated. The CSV or JSON files are proof, not a traffic source. All 14 datasets carry Dataset schema from 11 Dec (src/data/datasets.ts).

**New pages, after batch 1 (keyword volumes 6 Dec, seodata.dev, US):** Webflow vs WordPress (1,600 a month), Shopify cost per month (about 740), Webflow vs Wix (720), website maintenance cost (about 1,700; rewrite website-monthly-running-cost, and only once a maintenance price is on /pricing). Check that webflow-vs-custom-website doesn't already show for the Webflow comparisons first.

## Part 1: the 15 posts reworked 30 Nov to 3 Dec

Checked 4 Dec 2026 against Steve Toth's test ("Stop publishing content your customer would never search for"):
**would the person searching this realistically become our customer?** Our customer is a business owner or
team hiring someone to build, move, fix or run a website, store or business system.

Data: Google Search Console, page + query, 3 Sep to 2 Dec 2026 (90 days). Six posts show no query rows:
they were not indexed for most of the window, so they are judged on topic and title until data arrives.

## Summary

| Verdict | Count | Posts |
|---|---|---|
| Pass: buyer intent | 12 | divi-theme-slow, cheap-web-developer, wix-migration-cost, website-rebuild-cost-2026, custom-website-5000-whats-included, wix-vs-custom-website, webflow-vs-custom-website, gohighlevel-keep-crm-replace-website, fix-meta-ad-tracking-2026, build-vs-buy-software-2026-cost-comparison, wordpress-april-2026-evidence, class-registration-software-vs-custom-booking-system |
| Mixed: needs a buyer angle | 2 | why-competitor-outranks-you, how-to-document-business-workflows |
| Fails: readers are not buyers | 1 | agentic-browsing-pagespeed-score |

## Post by post

| # | Post | Real searches (impressions) | Who is searching | Verdict | Next step |
|---|---|---|---|---|---|
| 1 | divi-theme-slow | "divi speed optimization" (62), "divi performance" (22), "divi site rebuild" (14), "switch from divi" (7), "divi to custom theme migration" (6) | Owners of slow Divi sites; some fix it themselves, some want a rebuild or migration | Pass | Keep. Rebuild and migration searches are the buyers; make sure the post links to the WordPress service. Ranking page: light touch only |
| 2 | cheap-web-developer | no data yet (never crawled) | Someone about to hire a developer | Pass | Keep. Wait for the first crawl |
| 3 | wix-migration-cost | "cost to migrate a 50-page Wix site" (40), "move dozens of client sites off Wix" (15), "costs and vendor steps moving from Wix" (12) | Owners and agencies pricing a Wix move | Pass (strong) | Keep. Long questions like these are what the December 2026 core update targets |
| 4 | website-rebuild-cost-2026 | "website rebuild timeline" (5), "cost of rebuilding website" (3), "cost to redesign a B2B SaaS site" (1) | Businesses budgeting a rebuild | Pass | Keep |
| 5 | custom-website-5000-whats-included | no data yet | Buyers comparing a $5,000 quote | Pass | Keep |
| 6 | wix-vs-custom-website | "custom website vs wix" (3), "builders with the best export options" (1) | Wix owners deciding whether to leave | Pass | Keep |
| 7 | webflow-vs-custom-website | "webflow vs custom website" (12), "webflow vs custom code" (7), "webflow vs custom CMS cost and speed" (4), "for enterprise websites" (1) | Teams choosing a platform | Pass (strong) | Keep |
| 8 | gohighlevel-keep-crm-replace-website | no data yet | GoHighLevel users unhappy with its site builder | Pass | Keep |
| 9 | fix-meta-ad-tracking-2026 | no data yet | Store owners whose Meta ads under-report sales | Pass | Keep. Links to the tracking work we sell |
| 10 | build-vs-buy-software-2026-cost-comparison | no data yet (not recrawled since 8 Jun) | Owners deciding on custom software | Pass | Keep. Wait for the recrawl |
| 11 | wordpress-april-2026-evidence | no data yet | WordPress owners checking for the plugin attacks | Pass | Keep. Hacked or worried owners hire care plans and migrations |
| 12 | class-registration-software-vs-custom-booking-system | "class registration software reviews" (1), "class registration software" (1) | Training schools choosing booking software | Pass | Keep |
| 13 | why-competitor-outranks-you | "outrank your competitors easily" (18), "comparison content and AEO rankings" (12), "why is my competitor outranking me" (5). About 20 junk rows ("clearing ...;general;rank for 1+ competitors") from an automated rank tracker, not people | Mostly do-it-yourself SEO readers; a few business owners worried about rankings | Mixed | Refocus the opening on business owners and link the AI SEO service. Ignore the junk rows |
| 14 | how-to-document-business-workflows | "approval workflows in PandaDoc" (1) | Operations staff writing process docs; only some are planning custom software | Mixed | Refocus as "document your workflow before you hire custom software", linking custom software and build-vs-buy |
| 15 | agentic-browsing-pagespeed-score | "lighthouse agentic browsing" (50), "agentic browsing lighthouse" (15), "lighthouse agentic browsing scoring" (12), "agentic browsing score" (10) | Developers and SEO people curious about a new Lighthouse feature | Fails | Owner decision (it ranks around position 7 with 1,094 impressions): keep as a developer reference, refocus on "what this score means for your business website", or noindex |

## What this means

- 12 of 15 pass. The 30 Nov to 1 Dec rework mostly chose buyer topics, and those are the posts that got indexed.
- The weakest post is agentic-browsing-pagespeed-score, and it is also one of the higher-impression ones.
  Under Steve's test, impressions from non-buyers don't help and may teach Google that visitors leave
  after one page. It is a ranking page, so changes wait for the owners.
- Several posts have no query data yet. Re-run this check at the 17 Dec and 31 Dec check-backs, when the
  newly indexed posts have a few weeks of searches.
- The other 81 posts get the same test in one report after the service pages are finished.

## Part 2: batch 1, the 15 highest-impression posts not yet reworked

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

## Part 3: batch 1 measured checks and proposed changes

Entity Enhancer exports (Excel and CSV) for the 4 priority topics are kept outside the repo, in the owner's Documents/tothbot-outputs/blog-audit-batch1 folder.

Rules for every change: add, don't delete; facts only from dated sources or `spec-facts.json`; the update date changes only with real content changes; no years in new titles; titles change only where buyers already see the page on page 1 and don't click; owner approves; each change logged.

## Measured problems (from the CSV)

| Post | Hedge sentences | Passive % | Contractions /1k | AI tells /1k (Claude / GPT) | Note |
|---|---|---|---|---|---|
| how-to-migrate-wordpress-to-nextjs | **11** | 9 | 0.5 | 4.1 / 3.1 | Stiff, warning-heavy |
| top-nextjs-agencies-2026 | 4 | 9 | **0.0** | **6.2 / 5.2** | Opening is disclaimers |
| website-migration-cost-2026 | 1 | **13** | 2.6 | **5.9 / 5.9** | Opening answers first (good) |
| shopify-stocky-sunset-date-2026 | 0 | **12** | 2.0 | **8.1 / 7.1** | Read-only window ended ~29 Nov |
| shopify-app-costs-real-monthly-bill | 2 | 11 | 9.7 | 1.8 / 1.0 | Wrong question for its searches |
| webflow-true-cost | 0 | 4 | **0.0** | 1.1 / **8.0** | Short (1,919 words) for a cost query |
| shopify-store-speed-optimization | 3 | 6 | 9.2 | 2.1 / 3.6 | Healthy |
| gohighlevel-website-speed | 4 | 6 | 15.5 | 1.5 / 1.3 | Healthiest; best clicks |
| woocommerce-too-slow | 2 | 9 | 9.3 | 2.1 / 2.7 | "2023" references to check |
| squarespace-too-slow | 2 | 6 | 1.1 | **5.3** / 4.2 | |
| wix-too-slow | 1 | 8 | **0.0** | 3.9 / **6.6** | |
| what-is-headless-commerce | 3 | 9 | 1.4 | **5.4 / 5.4** | |
| cloudflare-emdash-wordpress-replacement | 3 | 8 | 3.6 | 4.5 / 4.3 | "2024" references to check |
| wordpress-plugin-security-2026 | 1 | 10 | 3.5 | **6.3** / 3.9 | |
| nextjs-hosting-zero-cost | 5 | 10 | 7.3 | 0.6 / 2.7 | 16 FAQs |

Targets: hedges stated once; passive under 5%; contractions present (human writing uses them); AI tells under ~2 per 1,000 words.

## Priority pages: proposed additions

### 1. how-to-migrate-wordpress-to-nextjs (898 impr, pos 24.8; grade 74, C)
- Searches: "wordpress to next.js migration services" (179, pos 43), "...agency" (63, 39), "best vercel partner for migrating a wordpress site to next.js" (19, pos 9.2).
- Proof block near the top (promise, proof, support): MyCustomPatches, every page, product and blog post moved to Next.js in about 22 days, with Search Console crawl checks before DNS cutover (company-facts).
- New section "Hiring it out: cost, timeline, choosing an agency": /pricing figures ($1,500 up to 7 pages; $3,500 for 8 to 20 pages with the full move and redirect map; $5,000+), delivery 1–2 / 2–4 / 3–6 weeks, a checklist, link "WordPress to Next.js migration services".
- "Do I need a Vercel partner?": reuse the checked answer from blog.ts (No; directory of 114 partners checked 2 Aug 2026; PandaCodeGen isn't listed).
- Collapse 11 hedges into one limits statement; add contractions; cut the flagged phrases.
- Service page: title "WordPress to Next.js Migration Services".

### 2. top-nextjs-agencies-2026 (2,257 impr, pos 9.2, 0 clicks)
- Searches: "top next js development agency" (116, pos 6.5), "best next.js development agency" (72, 7.9), "best next.js agency in the southeast us" (52, 8.2), "pandacodegen.com alternatives" (78, 2.2).
- The opening spends its first sentences on disclaimers. Put the answer first: the 8 agencies and what each fits, then the one disclosure sentence (we compiled it; we're on it).
- Title test (no year in the new title), and a description that names who each agency fits.
- Recheck each agency's facts against its own site before any edit (vendor facts age fast).

### 3. website-migration-cost-2026 (2,121 impr, pos 9.7, 1 click)
- Search: "website migration cost" (419, pos 10).
- The opening already answers first with a price. Add a price-by-size table at the top (page count × platform), and cut passive voice (13%) and the AI tells (5.9/1k).
- Title and description test, no year in the new title.

### 4. shopify-stocky-sunset-date-2026 (979 impr, pos 7.1)
- Searches: "shopify+sunset" (41, pos 3.1), "stocky shopify app sunsetting", "what should I do before Stocky shuts down".
- The post says read-only export access lasts at least 90 days after 31 Aug 2026; that window ended around 29 Nov. Recheck Shopify's transition page, then rewrite the opening as "Stocky is gone: what to use now" and add whether exports are still possible.
- Sources to verify (forums and vendors, not facts until checked): Shopify Community threads; MRPeasy, Starshipit and Deposco alternatives posts.

## The other 11 (lighter touch)
- shopify-app-costs-real-monthly-bill: searches want the cost of building a Shopify or mobile app; add a sourced section. Done 5 Dec: we build neither custom Shopify apps nor store mobile apps (owner), so no price of ours; an app bill calculator was added instead.
- webflow-true-cost, shopify-store-speed-optimization, woocommerce-too-slow: buyer searches at position 30+; content and links, not titles. Recheck overdue Webflow facts.
- squarespace-too-slow, wix-too-slow: near page 1; title tests; contractions and AI-tell clean-up.
- gohighlevel-website-speed: keep; recheck the 4 overdue GoHighLevel facts.
- what-is-headless-commerce, cloudflare-emdash-wordpress-replacement, wordpress-plugin-security-2026: add the business-owner decision section; recheck EmDash facts and old-year references.
- nextjs-hosting-zero-cost: low priority; recheck the 17 overdue Vercel facts.
