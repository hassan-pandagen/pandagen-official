# Blog audit batch 1: research pack (4 Dec 2026)

For the one-by-one tothbot review. Files in this folder:
- `batch1-research.csv`: measurable checks for all 15 posts (title and description length, words, FAQs, hedge sentences, passive %, contractions per 1,000 words, AI-tell rates, prices, old years, opening 60 words).
- `<slug>.txt`: the live text of each post, for grading and for pasting into tothbot.
- Entity Enhancer exports (Excel and CSV) for the 4 priority topics: `C:\Users\hassa\Documents\tothbot-outputs\blog-audit-batch1\`.
- Verdicts and search terms: `../blog-audit-batch1-2026-12-04.md`.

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
- shopify-app-costs-real-monthly-bill: searches want the cost of building a Shopify or mobile app; add a sourced section (we build React Native apps; quote price only from /pricing).
- webflow-true-cost, shopify-store-speed-optimization, woocommerce-too-slow: buyer searches at position 30+; content and links, not titles. Recheck overdue Webflow facts.
- squarespace-too-slow, wix-too-slow: near page 1; title tests; contractions and AI-tell clean-up.
- gohighlevel-website-speed: keep; recheck the 4 overdue GoHighLevel facts.
- what-is-headless-commerce, cloudflare-emdash-wordpress-replacement, wordpress-plugin-security-2026: add the business-owner decision section; recheck EmDash facts and old-year references.
- nextjs-hosting-zero-cost: low priority; recheck the 17 overdue Vercel facts.
