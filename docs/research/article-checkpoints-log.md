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

## Done (30 Nov 2026): all 13 not-indexed posts plus the Divi experiment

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

**custom-website-5000-whats-included**
- Before: crawled 5 Jul, not indexed. 13 impressions, position 5.5.
- Changed: title "What a $5,000 Custom Website Includes, and What Costs More"; Scale scope in published
  wording, hosting and care plan, refund per /terms, duplicate paragraph cut, 9 FAQs.

**wix-vs-custom-website**
- Before: crawled 19 Sep, not indexed. 48 impressions, position 10.1.
- Changed: now only the stay-or-leave decision ("When to Stay on Wix and When to Leave");
  export and exit detail linked to wix-migration-cost instead of repeated; 8 FAQs.

**webflow-vs-custom-website**
- Before: crawled 29 Aug, not indexed. 172 impressions, 1 click, position 13.0.
- Changed: "Which Fits Your Team and Budget": who edits, the plan jump (prices dated Aug/Sep
  2026, not rechecked: webflow.com blocked our fetch), 8 FAQs.

**gohighlevel-keep-crm-replace-website**
- Before: crawled 10 Sep, not indexed. 164 impressions, position 6.9.
- Changed: hybrid answer first ("hybrid builds start at $1,500"), UTM lead-source step, two
  duplicated paragraphs cut, 13 FAQs.

**why-competitor-outranks-you**
- Before: crawled 19 Sep, not indexed. 122 impressions, position 27.0.
- Changed: new map-results section sourced to Google's local ranking help, ASAM figures now
  carry the ad-spend note, off-topic FAQ dropped, 9 FAQs.

**fix-meta-ad-tracking-2026**
- Before: crawled 7 Aug, not indexed. 122 impressions, position 5.7.
- Changed: "How do I check my Meta Pixel?" answered, long openers split, typed arrows removed,
  12 FAQs.

**build-vs-buy-software-2026-cost-comparison**
- Before: crawled 8 Jun, not indexed. 4 impressions, position 21.5.
- Changed: title "Build vs Buy Software: A Full-Cost Test Before You Decide", "custom software vs
  off-the-shelf" heading, ownership FAQ, ASAM ad note, 7 FAQs.

**agentic-browsing-pagespeed-score**
- Before: crawled 29 Aug, not indexed. 1,322 impressions, 3 clicks, position 7.1.
- Changed: body and FAQs only (search title left alone: it's Test 1 in TITLE_PILOT.md); 30 Nov
  recheck added; raw PSI output saved in docs/research/datasets/. 9 FAQs.

**wordpress-april-2026-evidence**
- Before: crawled 1 Aug, not indexed. 7 impressions, position 14.3.
- Changed: title leads with the incidents ("Smart Slider 3 Pro and EssentialPlugin Attacks"),
  WordPress 7.1.4 angle, 7 FAQs.

## Planned

- Three "from X to Y" migration pages (Steve Toth's suggestion), starting with WordPress to
  Webflow: honest about Webflow, from the team people come to when they leave it.
- Open: owner to say the care plan's minimum term and how to cancel; lead-magnet checklist
  and decision-tree graphic for the rebuild post (needs design and an email flow).

## Verification record

**fix-meta-ad-tracking-2026, checked 30 Nov 2026**
- https://www.facebook.com/business/news/pixel-conversionsapi-updates (Meta, dated April 15,
  2026; text supplied by the owner): "advertisers with a Conversions API setup for web events saw
  an average 17.8% lower cost per result compared to those without Conversions API"; one-click
  option "requires no technical expertise, no costs, no ongoing maintenance"; "If you're already
  using a partner integration or have a custom Conversions API setup, nothing changes."
- https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation/order-status: script
  tags on Thank you and Order status pages sunset August 28, 2025 (Plus) and August 26, 2026
  (non-Plus). Confirmed through search of the page text.
- https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/: full third-party
  cookie blocking (Safari 13.1) and the 7-day cap on script-writable storage, same post.
- https://developers.facebook.com/docs/marketing-api/reference/custom-conversion/: custom
  conversions suggesting a health condition or financial status flagged from September 2, 2025.
- Cut after checking: "Google began merging settings in April 2026". Google's help page
  (support.google.com/google-ads/answer/16884284) describes the change for June 2026, in the
  future tense.

**why-competitor-outranks-you, checked 30 Nov 2026**
- https://developers.google.com/search/docs/appearance/ai-features (fetched, HTTP 200): "There are
  no additional requirements to appear in AI Overviews or AI Mode, nor other special
  optimizations necessary." No "last updated" date shown in the page text.
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide: published May
  2026 (Search Central blog). Paraphrased, not quoted.
- https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview:
  month confirmed from the URL; page text not fetched, so the post says "February 2026".

**webflow-vs-custom-website**: Starter free, Basic $15, Premium $25, Team $2,500 a month (yearly
billing, Team annual contract), from the owner's screenshot of webflow.com/pricing, 30 Nov 2026.
