# Blog baseline, starting 30 Nov 2026

## Why we're doing this

13 of our 96 blog posts were not in Google's index (Search Console URL inspection, 30 Nov
2026), and the ones that were indexed got impressions but very few clicks. No manual actions,
no technical blocks (indexing allowed, canonicals correct, all in the sitemap). Google either
read these pages and chose not to index them, or never crawled them.

So we rewrite the not-indexed posts first, because they have nothing to lose. Each one goes
through the same process: Steve Toth's tothbot checkpoints (Next Question, Dealbreaker
Detector, Entity Enhancer, Fresh Angle Finder, SnippetBrain on every answer paragraph,
Consensus fact check) plus our own rules (sourced facts only, published prices, the /terms
refund line, no ranking promises). Steve's advice (30 Nov): use SnippetBrain to win AI
Overviews, and test new ideas on a small scale first.

Pages that rank are not touched, with one deliberate exception: divi-theme-slow, our single
experiment on a ranking page. If it improves, the same process moves to other ranking pages.
Next phase (from 2 Dec): indexed posts with impressions but almost no clicks and low positions.

**Baseline numbers:** Search Console, 90 days to 27 Nov 2026. **Check dates:** 14 Dec 2026
(indexed yet? which title does Google show? impressions?) and 28 Dec 2026 (clicks, CTR,
position). After pushing, request indexing for every URL below.

## Done (30 Nov 2026)

**divi-theme-slow** (experiment, ranking page)
- Before: indexed. 2,366 impressions, 23 clicks, 0.97% CTR, position 8.6.
- Changed: title "Why Is Divi Slow? What to Check in Divi 4 and 5", answer-first opening,
  SnippetBrain on 10 answer paragraphs, 1 new FAQ. Body, tables and URL unchanged.
- Watch: CTR above 0.97%, the title Google shows. If it drops and stays down, revert
  commits cdd8a62f, bac6491f, d8694560.

**cheap-web-developer**
- Before: discovered, never crawled. 0 impressions.
- Changed: full rewrite (4,086 to about 2,400 words), one job: vetting a cheap developer.
  Title "Cheap Web Developer? 11 Questions to Ask Before You Pay", 16 FAQs, moved to the
  Cost hub.
- Watch: crawled and indexed by 14 Dec.

**wix-migration-cost**
- Before: crawled 15 Sep, not indexed. 171 impressions, 0 clicks, position 5.2.
- Changed: rewrite around what only this page has (Wix export table, layout-count lesson,
  URL Redirect Manager, domain and email exit steps). Timing matches published figures.
  14 FAQs.
- Watch: indexed, impressions back.

**website-rebuild-cost-2026**
- Before: crawled 19 Sep, not indexed. 90 impressions, 0 clicks, position 8.5.
- Changed: edited in place. Title without the year, repetition cut, A Step Above Medical
  results moved up with their conditions, all answer paragraphs 36-74 words, 12 FAQs,
  second-opinion CTA.
- Watch: indexed, impressions back.

**how-to-document-business-workflows**
- Before: discovered, never crawled (published 18 Nov). 0 impressions. No article linked to it.
- Changed: link from how-to-budget-for-custom-software; SOP wording, four-step summary,
  test checklist, CTA, 4 FAQs.
- Watch: crawled and indexed by 14 Dec.

## In progress (30 Nov 2026), baseline recorded

| Post | Before |
|---|---|
| custom-website-5000-whats-included | Crawled 5 Jul, not indexed. 13 impressions, position 5.5 |
| wix-vs-custom-website | Crawled 19 Sep, not indexed. 48 impressions, position 10.1 |
| webflow-vs-custom-website | Crawled 29 Aug, not indexed. 172 impressions, 1 click, position 13.0 |
| gohighlevel-keep-crm-replace-website | Crawled 10 Sep, not indexed. 164 impressions, position 6.9 |
| why-competitor-outranks-you | Crawled 19 Sep, not indexed. 122 impressions, position 27.0 |
| fix-meta-ad-tracking-2026 | Crawled 7 Aug, not indexed. 122 impressions, position 5.7 |
| build-vs-buy-software-2026-cost-comparison | Crawled 8 Jun, not indexed. 4 impressions, position 21.5 |
| agentic-browsing-pagespeed-score | Crawled 29 Aug, not indexed. 1,322 impressions, 3 clicks, position 7.1 |
| wordpress-april-2026-evidence | Crawled 1 Aug, not indexed. 7 impressions, position 14.3 |

Each gets its own 3-4 line entry above when its changes are committed.

## Planned

- Three "from X to Y" migration pages (Steve Toth's suggestion), starting with WordPress to
  Webflow: honest about Webflow, from the team people come to when they leave it.
- Open: owner to say the care plan's minimum term and how to cancel; lead-magnet checklist
  and decision-tree graphic for the rebuild post (needs design and an email flow).
