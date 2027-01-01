# Blog baseline, starting 30 Nov 2026

## Why we're doing this

13 of our 96 blog posts were not in Google's index (Search Console URL inspection, 30 Nov
2026), and the indexed ones got impressions but very few clicks. No manual actions and no
technical blocks (indexing allowed, canonicals correct, all in the sitemap). Google either read
these pages and chose not to index them, or never crawled them.

So the not-indexed posts are rewritten first, because they have nothing to lose. Every post
goes through every step, with no skipping (owner's rule): Steve Toth's tothbot checkpoints
(Next Question, Dealbreaker Detector, Entity Enhancer, Fresh Angle Finder, SnippetBrain on
every answer paragraph, Consensus fact check), a similarity check against sibling posts, our
own data where possible, a plain-writing (deslop) scan, and our rules: sourced and dated facts
only, published prices, the /terms refund line, the agreed redirect wording, no ranking or
citation promises. Then a tothbot review of the finished page, and fixes after we verify its
claims. Steve's advice (30 Nov): use SnippetBrain to win AI Overviews; test on a small scale.

Pages that rank aren't touched, except divi-theme-slow, the one deliberate experiment. If it
improves, the process moves to ranking pages. Next phase: indexed posts with impressions but
almost no clicks and low positions.

**Baseline numbers:** Search Console, 90 days to 27 Nov 2026. **Check dates:** 14 Dec 2026
(indexed? which title does Google show? impressions?) and 28 Dec 2026 (clicks, CTR, position).
**Status:** all committed, not pushed. The owner pushes. Suggested: first up to f4320b01 (the
shared FAQ card layout; that commit builds on its own, checked 30 Nov), check the live site,
then the rest. Request indexing for every URL below once the deploy is live.

Progress tracker: see blog-audit.md (status section).

## The posts

**1. divi-theme-slow** (the experiment, a ranking page)
- Before: indexed. 2,366 impressions, 23 clicks, 0.97% CTR, position 8.6.
- Changed: title "Why Is Divi Slow? What to Check in Divi 4 and 5", answer-first opening, H1
  without the year, SnippetBrain on 10 answer paragraphs, FAQ fixes from review, new FAQ "How
  long does a Divi migration take?" (published 1-2 weeks for up to 7 pages). Body, tables, URL
  unchanged. Light touch on purpose: no Next Question, Dealbreaker or Entity pass.
- 1 Dec 2026, additions only (commit 6d2d2e77): "Read your PageSpeed report in this order"
  triage table and two FAQs (Divi 5 by itself; staying on Divi 4). Nothing existing changed.
- Watch: CTR above 0.97% and the title Google shows. If it drops and stays down, revert
  cdd8a62f, bac6491f, d8694560 (and 6d2d2e77 if the additions are suspected).

**2. cheap-web-developer**
- Before: discovered, never crawled (live since 8 Sep). 0 impressions.
- Changed: full rewrite, 4,086 to about 2,400 words, one job: vetting a cheap developer. Title
  "Cheap Web Developer? 11 Questions to Ask Before You Pay". Low-cost quote checklist,
  10-row quote scorecard, 11 questions, what to secure first (Ladies 4 Jesus baseline lesson),
  domain-refusal steps, scope changes, handover checks. 16 FAQs. Moved to the Cost hub. Three
  tothbot review rounds applied.
- Fresh Angle: none qualified (Upwork's client fee change couldn't be verified).
- Sources: Google site-move guide and ICANN Transfer Policy (2024), checked 30 Nov.
- Watch: crawled and indexed by 14 Dec. Owner can paste Fiverr/Upwork listings later for a
  "what $300-$1,500 buys" dataset (both sites block automated reading).

**3. wix-migration-cost**
- Before: crawled 15 Sep, not indexed. 171 impressions, position 5.2.
- Changed: rewrite around what only this page has: Wix export table, layout-count lesson (a Wix
  magazine rebuild, client not named), Wix URL patterns, URL Redirect Manager stops when the
  domain moves, six-step domain and email exit. Timing now matches published figures (was
  "2-6 weeks"). 14 FAQs. Export animation uses icons, not typed arrows.
- Fresh Angle: Wix-managed headless option (Wix help center, updated 20 Oct 2026).
- Watch: indexed, impressions back.

**4. website-rebuild-cost-2026**
- Before: crawled 19 Sep, not indexed. 90 impressions, position 8.5.
- Changed: edited in place. Title without the year (URL keeps it), heading "Signs your website
  needs a rebuild", repetition cut, A Step Above Medical results moved up as a stat block with
  dates, website-only scope and the ad-spend note, all answer paragraphs 36-74 words,
  second-opinion CTA, 12 FAQs (incl. over budget, rebuild yourself, old site during the build,
  ownership).
- Fresh Angle: Lighthouse Agentic Browsing checks for a rebuild (Chrome docs).
- Watch: indexed, impressions back.

**5. how-to-document-business-workflows**
- Before: discovered, never crawled (published 18 Nov). 0 impressions. No article linked to it.
- Changed: link from how-to-budget-for-custom-software; SOP wording, four-step summary, test
  checklist, links to custom engineering and contact, 5 FAQs incl. "workflow vs SOP".
- Fresh Angle: none qualified (12 days old).
- Watch: crawled and indexed by 14 Dec.

**6. custom-website-5000-whats-included**
- Before: crawled 5 Jul, not indexed. 13 impressions, position 5.5.
- Changed: title "What a $5,000 Custom Website Includes, and What Costs More"; Scale scope in
  published wording, hosting and care plan, refund per /terms (old text was stale), duplicate
  paragraph and an unsourced page-count claim cut. 9 FAQs.
- Fresh Angle: agent-readiness checks, from our own 29 Aug test and 30 Nov recheck.
- Watch: indexed.

**7. wix-vs-custom-website**
- Before: crawled 19 Sep, not indexed. 48 impressions, position 10.1.
- Changed: now only the stay-or-leave decision ("When to Stay on Wix and When to Leave");
  export and exit detail linked to wix-migration-cost, not repeated. 8 FAQs.
- Fresh Angle: Wix Harmony AI editor (Wix press release, January 2026).
- Watch: indexed.

**8. webflow-vs-custom-website**
- Before: crawled 29 Aug, not indexed. 172 impressions, 1 click, position 13.0.
- Changed: "Which Fits Your Team and Budget": who edits, the Premium-to-Team plan jump. 8 FAQs.
- Fresh Angle: Webflow AI, MCP server and Cloud app hosting on all plans, AEO agents on Team.
- Sources: Starter free, Basic $15, Premium $25, Team $2,500 a month (yearly; Team annual
  contract), owner's screenshot of webflow.com/pricing, 30 Nov 2026; spec-facts updated.
  Add-on prices still dated 5 Aug 2026.
- Watch: indexed.

**9. gohighlevel-keep-crm-replace-website**
- Before: crawled 10 Sep, not indexed. 164 impressions, position 6.9.
- Changed: title "Keep GoHighLevel as Your CRM and Replace Only the Website", hybrid answer
  first ("hybrid builds start at $1,500"), UTM lead-source step, two duplicated paragraphs cut.
  13 FAQs.
- Fresh Angle: HighLevel MCP server (HighLevel docs, checked 30 Nov 2026).
- Watch: indexed.

**10. why-competitor-outranks-you**
- Before: crawled 19 Sep, not indexed. 122 impressions, position 27.0.
- Changed: opener "usually"; map results section (Google local ranking help); one summary
  table (gap, sign, fix); "How to check what AI tools say about your competitors" (a sample,
  not a measurement); ASAM figures with the ad-spend note; closing CTA. 13 FAQs, markup and
  visible text identical. Three tothbot review rounds applied.
- Fresh Angle: AI Overviews and AI Mode guidance (Google), Bing AI Performance.
- Sources: see the verification record below.
- Watch: indexed.

**11. fix-meta-ad-tracking-2026**
- Before: crawled 7 Aug, not indexed. 122 impressions, position 5.7.
- Changed: tothbot's rewrite after verification: every external claim linked inline, consent
  point stated once, undatable Event Match Quality screenshot removed, Google "April 2026
  merging" claim cut (Google's page says June, future tense), 3,776 to 2,781 body words,
  CTA "Book a measurement plan call". 12 FAQs. Three tothbot review rounds applied.
- Fresh Angle: Meta flags custom conversions suggesting a health condition (from 2 Sep 2025).
- Sources: see the verification record below.
- Watch: indexed.

**12. build-vs-buy-software-2026-cost-comparison**
- Before: crawled 8 Jun, not indexed. 4 impressions, position 21.5.
- Changed: title "Build vs Buy Software: A Full-Cost Test Before You Decide", "custom software
  vs off-the-shelf" heading; after tothbot's review: stray speed panel replaced with a build-or-
  buy panel, unsourced payback rule cut, "What to collect first", middle path "keep the tool
  and build around it", worked example labelled cost only with the overrun line, one CTA, ASAM
  build reason from the case study, moved to the Cost hub. 12 FAQs.
- Fresh Angle: done in the first pass. Vendor pricing links (HubSpot, Salesforce, HighLevel)
  checked 30 Nov 2026; the post quotes no prices.
- Watch: indexed.

**13. agentic-browsing-pagespeed-score**
- Before: crawled 29 Aug, not indexed. 1,322 impressions, 3 clicks, position 7.1.
- Changed: body and FAQs; 30 Nov recheck (Lighthouse 13.6.0, our site 3/3, raw output in
  docs/research/datasets/); the 4 Oct title pilot closed, its title kept and now used for the
  headline and card too; the table caption says the 29 Aug raw output wasn't kept. 9 FAQs.
- Watch: indexed. Tothbot second review pending.

**14. wordpress-april-2026-evidence**
- Before: crawled 1 Aug, not indexed. 7 impressions, position 14.3.
- Changed: title "Smart Slider 3 Pro and EssentialPlugin Attacks: What to Check", WordPress
  7.1.4 angle, the $1,500 offer moved from the opening to the closing box. 7 FAQs.
- Watch: indexed. Patchstack/Nextend source dates still 8 Oct. Tothbot second review pending.
- 1 Dec, tothbot pass (a18e679e): title "WordPress Plugin Supply-Chain Attacks: How to Check Your
  Site", 15-minute check (our estimate, not timed), triage table, Jun-Nov "After April" timeline from
  primary records, risk checklist, auto-updates table, host/firewall coverage, "we don't do cleanup".
  13 FAQs. Consensus 28/30 (BdThemes and "hacked site loses rankings" cut). Links in from
  cheap-web-developer and why-competitor-outranks-you. No dataset (we have no plugin-audit data).
- 1 Dec, incident table: timeline became a sourced table of 7 incidents (Smart Slider, EssentialPlugin,
  OptinMonster/TrustPulse/PushEngage CDN, ShapedPlugin, Rank Math PRO 3.0.123, UpdraftCentral keys, WP
  connect). ARVE (Jul) and BdThemes (Aug) added from the owner's browser copies of the Wordfence
  posts (Wordfence blocks automated reading): 9 incidents. ShapedPlugin versions from Wordfence's
  vulnerability record (owner's paste): Product Slider Pro <3.5.4, Smart Post Show Pro <4.0.2, Real
  Testimonials Pro <=3.2.5 unpatched in the record. Quick Page/Post Redirect noted, not counted. Rank Math free-plugin CVEs
  are vulnerabilities, not supply chain.

## Additions round (1 Dec 2026), after tothbot's "Steve-style" suggestions

Each addition is a table, worksheet, test or dataset the sibling posts don't have.
- cheap-web-developer: copyable quote scorecard (0/1/2, stop on any 0 for ownership or payments),
  "if it has already gone wrong" recovery steps, and "12 Fiverr listings we read" (hand-read 1 Dec
  2026, 7 regular + 5 Pro; 0 include hosting, 0 list redirects, 1 states code ownership). Dataset:
  docs/research/datasets/fiverr-gigs-2026-12-01/ (anonymised). Upwork added 1 Dec (302640c3, then 12 builds): 12
  Project Catalog packages (first 7 results for "wordpress website" + 5 related), 0 state ownership,
  redirects or hosting, every cheapest package with a page count 1-2 pages, 4 have no project reviews under a seller
  rating. Dataset: datasets/upwork-projects-2026-12-01/ (16 listings, 4 context-only). The dataset
  CSVs were gitignored by the *.csv export rule until 543d2e69.
- wix-migration-cost: Wix feature-to-replacement table (help-center source per row, 1 Dec 2026;
  members and blog posts can't be exported), redirect worksheet, pre-migration checklist.
- website-rebuild-cost-2026: 2x2 decision table, "what you bring", phased plan with exit evidence.
- how-to-document-business-workflows: fill-in template, exception log (illustrative until Panda
  Patches' real rules are supplied), ready-to-automate scorecard.
- build-vs-buy: blank worksheet with break-even formula, SaaS exit test, decision table by situation.
- why-competitor-outranks-you: first-hour Search Console checks, AI prompt-log sheet, Divi numbers
  as a worked example.
- fix-meta-ad-tracking-2026: 30-minute purchase test, reconciliation sheet, developer brief.
- agentic-browsing-pagespeed-score: 30-site dataset (30 Nov 2026, Lighthouse 13.6.0; 17 of 30
  failed the accessibility tree), triage table, real-agent test, developer brief. Dataset:
  docs/research/datasets/agentic-30-sites/ (anonymised; URL list kept privately). Cited in Divi,
  Wix and the competitor post.
- divi-theme-slow (additions only): PageSpeed triage table, two FAQs, one dataset paragraph.
- Internal links: cheap-web to rebuild, Wix and agentic; Wix to rebuild; rebuild and build-vs-buy
  to workflows; competitor to Meta, Divi and agentic.

## Site-wide changes in the same batch

- Refund wording matches /terms everywhere (pricing FAQ, claims register, company facts).
- Move-offer box no longer says "without losing pages or links".
- Shared FAQ card layout (BlogFaq) on 85 posts; every FAQ answer is in the initial HTML.
- /services/ai-seo: "What we build for AI search", incl. how each page is checked (tothbot
  named for research) and what clients get from it.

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

**wordpress-april-2026-evidence** incident table, all read 1 Dec 2026:
- Nextend advisory (smartslider.helpscoutdocs.com/article/2144-...): "The compromised update was released
  by the attacker on April 7, 2026." Patchstack Smart Slider analysis: "A clean version 3.5.1.36 has since
  been released."
- Patchstack EssentialPlugin: "it was never used until April 5, 2026". WordPress.org closure page
  (countdown-timer-ultimate): "closed as of April 7, 2026", "Reason: Security Issue."
- Wordfence ShapedPlugin post + Wordfence vulnerability record CVE-2026-10735 (owner's paste): Product
  Slider Pro < 3.5.4 patched 3.5.4; Smart Post Show Pro < 4.0.2 patched 4.0.2; Real Testimonials Pro
  <= 3.2.5 "No known patch available" (record last updated June 16); first infections 2026-05-18.
- Patchstack OptinMonster/TrustPulse/PushEngage: "No update was pushed to the plugins themselves."
- Wordfence ARVE (owner's paste): introduced July 28 08:42 EST, found 10:33; 10.8.7-10.8.8, patched
  10.9.0, CVE-2026-18072; "the release had not yet been distributed".
- Wordfence BdThemes (owner's paste): "No plugin update is required to become a victim." "No file is
  modified on disk." Plugins closed 2026-08-07; CVE-2026-92991 "Patched"; C2 tied to the ARVE and
  OptinMonster attackers ("related to the same threat actors").
- Rank Math kb/pro-3-0-123-security-incident (research agent, verbatim): "between October 15, 2026, at
  20:02 UTC and October 16, 2026, at 07:12 UTC"; "The malware can recreate its hidden backdoor whenever
  someone visits the website." Patchstack record: 3.0.123 vulnerable, 3.0.124 patched,
  CVE-2026-111862, published 17 Oct 2026 (re-read by me).
- TeamUpdraft statement: "The UpdraftPlus plugin itself and its downloads were not affected." Patchstack:
  "The fix is to delete your UpdraftCentral keys."
- Wordfence WP connect (Wordfence RSS feed): "A compromised developer account was used to push a
  remote-control backdoor into six WP connect plugins"; "never released to sites"; "closed ... the same
  evening".
- WordPress 7.1.5 release record: November 18, 2026 (re-read).
- Wordfence pages block automated reading; Wordfence facts came from the owner's browser copies or
  Wordfence's own feed, not a proxy.

## Planned

- Push (owner, 1 Dec 2026): all commits in one push. After the deploy: check a few FAQ pages at
  360px (no overflow, answers in the page source). Request indexing for wordpress-april-2026-evidence
  and cheap-web-developer first, then the other 12 in small batches to see which Google picks up
  first. Check back 14 Dec and 28 Dec against the baselines above: impressions and index status,
  not only position. Divi is judged only on its own numbers (rule in its entry).
- Three "from X to Y" migration pages (Steve Toth's suggestion), starting with WordPress to
  Webflow: honest about Webflow, from the team people come to when they leave it.
- Open with the owner: the care plan's minimum term and how to cancel; Panda Patches' real
  artwork rules for the workflow exception log;
  lead-magnet checklist and decision-tree graphic for the rebuild post.
- Done 1 Dec 2026: Upwork listings (12 builds) added to cheap-web-developer; 37 old audits archived (docs/research/AUDITS_ARCHIVED.md); outreach prospect
  script removed from the public repo (kept privately).

## 2026-12-01: /work/a-step-above-medical (tothbot case-study review)

- Applied: title "A Step Above Medical: Training Booking System Case Study" (client name kept; GSC query check failed, connection aborted), meta description with the 7 to 37 first-30-days result, subtitle names the school type (phlebotomy and IV therapy, from adsFix), visible video transcript, new "What is a medical training management system?" definition plus 8-item buyer checklist (each item already true on the page: PortalWorkflow, ADS_FIX, CSV FAQ), new "When a custom system isn't the right fit" section.
- Not applied: cutting to one soft CTA (Lance placed the booking buttons for Meta ad traffic, 18 Nov; owner's call), retitling without the client name, the listicle word-count and competitor rules (this is a case study, not a listicle).
- Check back: 15 Dec and 29 Dec.
- Same day, second pass: SnippetBrain on the opening, section leads and 7 FAQ answers (answer first, entity named, shorter "What did the new system replace?" 96 to 75 words); deslop scan of the whole page went from 6 measured phrases to 3 (removed "rather than", "connects the", "shows how"); robots now max-snippet:-1 and max-image-preview:large; og article:modified_time added. Listicle formula: not applied to the case study (Steve's own notes: page type must match search intent, proprietary content goes inside the listicle the SERP wants); proposed for /blog/class-registration-software-vs-custom-booking-system instead, awaiting the owner.
- 2 Dec 2026, third tothbot pass (owner's go): definition, checklist and who-it's-for moved above the before/after table (overrides Lance's 18 Nov placement, owner's call); "What can the team manage?" merged into "What did you build?" (9 FAQs); TechBullion FAQ links the article instead of a raw URL (FaqRows gained an optional link); ads paragraph split into four; transcript shown with timestamps from the VTT. Not changed: the top "Book a 15-minute workflow call" button (tothbot: keep only if it earns calls; needs booking data), dateModified (stays 2026-12-01, same refresh).

## 2 to 3 Dec 2026: /blog/class-registration-software-vs-custom-booking-system (listicle formula rebuild)

- Baseline (GSC, 18 to 30 Nov): indexed, last crawl 19 Nov; 2 impressions, 0 clicks; queries "class registration software reviews" (position 23) and "software for class registration in usa" (58). The reviews query matched a buyer's-guide shape.
- Rebuilt as a buyer's guide (owner's go): education first (definition, 11 features to look for, six pricing models table, three kinds of tool), then a summary table with a "Not ideal for" column and 8 reviews in one template (JoinCPR, Enrollware, ClassByte, CourseStorm, Regpack, Bookwhen, Acuity Scheduling, a custom build), then choosing (decision table, guidance by role, 3-year cost table, questions before signing, one soft CTA). Slug kept; title "Class Registration Software for Training Schools: A Buyer's Guide"; FAQs rewritten with no self-reference.
- Imran's 18 Nov "no vendor prices, no ranking" line replaced with the owner's OK: prices shown with a checked date, nothing ranked. CertClass dropped (site unreadable).
- Evidence: 17 vendor facts in spec-facts.json, each checked against the live page's raw HTML on 2 Dec; G2 and Capterra ratings from the owner's browser screenshots (G2 and Capterra block fetching; not bypassed), 30-day review. All page numbers and the 3-year sums read from spec-facts.json.
- Checks: tothbot Consensus Fact Check (applied 5 fixes: CPR-tool price wording, sixth pricing model, rhetorical line removed, caption assumption, labelled break-even example; skipped unsourced Stripe rate); helpful-content grade 84.6/100 B (US spelling fixed after); deslop 2.1 measured phrases per 1k words, 5 fixed; Entity Enhancer gaps added (cancellations and transfers, renewal reminders); 4 non-commodity excerpts from repo facts added (ASAM certificates, our price check, payment-link before/after, server-side Google Ads reporting). Production build passed; public-claims gate passed.
- Open: first-hand trials (JoinCPR, Acuity) for the experience gap; ChatGPT Deep Research reports for the off-page synthesizer; OG title choice.
- Check back: 17 Dec and 31 Dec.
- 3 Dec 2026, second commit (owner's go): three ChatGPT Deep Research reports (best CPR/class software; healthcare training booking systems; buy vs build) run through the tothbot off-page synthesizer, stage 2. None named PandaCodeGen; two misreported prices our guide has right (Regpack "no published prices", ClassByte "$59"). Added from the topic gaps: CPR Enroll review and table row (own pricing page checked 3 Dec; Deep Research's "free tier, from $69" was wrong), cheapest-tool wording corrected, booking-to-renewal workflow (8 steps), tool-by-school-size table, data/payments/compliance paragraph, "What a custom build involves" (from company-facts), three more contract questions, CPR Enroll 3-year row. MyTASystem dropped (no official page readable). Passive voice about 8% to about 4% (8 rewrites); deslop 1.3 measured phrases per 1k words. Production build passed; public-claims gate passed. Stage 3 off-site audit still open.
- 3 Dec 2026, tothbot listicle review of the live page (owner pasted): A Step Above Medical cut from the education half to one contextual link (stories already in the custom-build review); competitor limits reworded to cite the vendor's own pages. Open: title framing (review text cut off), real G2 product URLs for JoinCPR, ClassByte, Bookwhen, Acuity, a G2/Capterra column in the table, and whether to quote G2 'what reviewers say' complaints (our rule says no).
- 3 Dec 2026, meta title shortened to "Class Registration Software: 8 Tools Compared" (the old one ran to about 82 characters with the brand). seodata (US/month): "class registration software" 390, "course registration software" 110, "class scheduling software" 260.

## 3 Dec 2026: /services/training-business-websites (tothbot service-page and title review)

- Baseline (GSC, 3 Sep to 2 Dec): no impressions recorded.
- Changed: title tag "Class Booking System for Training Schools | From $10,000" (seodata: "class booking system" 90, "class booking software" 110; "training business website" 0); H1 leads with the keyword; case-study H2 and price H2 made descriptive; case-study paragraph split into one fact per sentence; FAQ 03 no longer repeats the counts (they stay whole in the case-study paragraph with the ads caveat).
- Left for the 4 Dec template audit: the shared "Build, test and hand over." H2, proof beyond one case study and one review.
- Check back: 17 Dec and 31 Dec.

## 3 Dec 2026: /services/medical-website-design (full tothbot pass on the other session's rebuild)

- Baseline (GSC, 3 Sep to 2 Dec): 2 impressions, position 84.5. Helpful-content grade before: 68.6, D (mode B).
- Changed: title "Medical Website Design for Clinics | From $1,500"; entities added where true (WCAG 2.2 AA, Google Business Profile, MedicalClinic schema, patient intake form, EHR/EMR, practice management system, telehealth, accepted insurance, provider bios, Core Web Vitals); A Step Above Medical repetition cut (booking counts moved off this page, kept on the training page); 3 vague headings rewritten; FAQs rewritten to answer first, HIPAA split from BAA providers; new FAQs: timeline, accessibility, Google Business Profile, who writes treatment pages. Passive voice 11% to 6%.
- Owner facts, 3 Dec: every build targets WCAG 2.2 AA (automated plus keyboard and screen-reader checks); treatment pages drafted by us, left unpublished in Sanity, corrected and approved by the client's clinician.
- Open: tool prices "as of October 2026" need a recheck; shared "Questions people ask." heading goes to the template pass.
- Check back: 17 Dec and 31 Dec.
- 3 Dec 2026, vendor recheck (raw HTML from each vendor's page): Vercel Pro $20, Supabase Pro from $25, Sanity Free $0 unchanged; new facts: Vercel HIPAA BAA add-on $350 a month on Pro, Supabase HIPAA only as a paid add-on on Team (from $599 a month). BAA FAQ now states both. Owner, 3 Dec: not locked to one stack, so the page offers Azure, AWS or Google Cloud when a practice already uses them.
- 3 Dec 2026, HIPAA hosting research (each provider's own page): AWS (AWS Artifact), Google Cloud (whole infrastructure) and Azure (Product Terms) BAAs at no extra charge; Neon self-serve BAA on Scale (free for now, 15% surcharge announced); Render needs Scale ($499 + 20% usage fee); Netlify and Railway Enterprise only; Jotform HIPAA forms from Gold ($99 a month yearly). New FAQ "What's the cheapest way to run a HIPAA website?"; stack line now names AWS, Google Cloud, Azure, Neon, Render and Railway (owner has built on Neon, Render and Railway).
- 3 Dec 2026, cheap-web-developer: still never crawled (Discovered, not indexed). Added a contextual link from /pricing section 02 ("Comparing a cheaper quote? Ask these 11 questions before you pay a deposit"). Check again 14 Dec.

## 3 Dec 2026: /services/ecommerce (full tothbot pass)

- Baseline (GSC 90 days): 155 impressions, position 8.6, 0 clicks; query list not pulled (GSC connection kept dropping), so the title is unchanged until the queries are checked. Helpful-content grade before: 77.7, C.
- Changed: proof section now says what MyCustomPatches is (independent client, migrated quote-request site, no checkout; owner settled the LLC question 3 Dec) and puts Panda Patches' $8,139/month AI-attributed revenue beside it, labelled founder-affiliated; payments (Square with Afterpay, Stripe, PayPal) and DHL/FedEx tracking with the 48-hour stalled-parcel check from the Panda Patches CRM; llms.txt out of the hero; FAQs answer first; merged duplicates (improve-without-rebuild, backend, passwords); new FAQs: timeline, payment providers, tracking emails, WCAG 2.2 AA. FAQ heading names the topic. 15 FAQs in schema.
- Open: Shopify Basic and Grow US prices (shopify.com shows local prices from Pakistan; owner to screenshot on a US VPN); title test after the query check.
- Check back: 17 Dec and 31 Dec.
- 3 Dec 2026, ecommerce title: GSC queries pulled (89 of 101 query impressions branded "pandacodegen.com"; no service query yet). Title now "Ecommerce Website Development: Shopify & WooCommerce" to match the H1 and the 1,900/month US term; description names payments, tracking and migration.
- 4 Dec 2026, Shopify US prices rechecked from the owner's screenshots (US VPN, both billing toggles): monthly unchanged ($39, $105, $399, Plus from $2,300); yearly Grow $79 to $89 and Advanced $299 to $359. Feeds the ecommerce page, /blog/shopify-headless, the speed-optimization post and the headless FAQ.
- 4 Dec 2026, ecommerce follow-up (tothbot review): store pages (ecommerce, WooCommerce) show store cards in the shared package block instead of bookings and client portal; export table intro states the 8 Oct 2026 read date; carrier tracking reworded to 'we scope the same setup'; payment FAQ names Shopify Payments. The doubled text in the review was a paste slip (one H1 on the page).
- 4 Dec 2026, service template pass: process heading "<Topic> steps, from first call to handover." and FAQ heading "<Topic> questions people ask before hiring us." on every service page without its own (14 pages); stack line (usual stack plus the client's platform or cloud) in section 03 on all but AI SEO and medical, which carry their own.

## 4 Dec 2026: brand audit (Steve's brand audit note; GSC 3 Sep to 2 Dec vs 4 Jun to 2 Sep)

- Exact-name searches ("pandacodegen", "panda codegen") 196 to 140 impressions, 32 to 18 clicks; position for "pandacodegen" 2.2 to 3.8. Owner's SERP screenshot: homepage first, AI Overview describes us correctly, X profile second; Google spell-corrects to "panda codegen" (Panda CSS has a `panda codegen` command), no knowledge panel. Branded clicks are 18 of 146 site clicks.
- "pandacodegen.com alternatives": 104 impressions, position 1.1, 0 clicks, answered by the Pagepro post. Added "PandaCodeGen alternatives" to the /ai-info fit section (own facts only; competitor-comparison stays redirected).
- Owner actions: display name "PandaCodeGen" (one word) on X, Clutch, GoodFirms, LinkedIn, Facebook; optional Wikidata item. Google Business Profile skipped (no physical US location).
- 4 Dec 2026, Wikidata item Q142374131 (PandaCodeGen) created by Hassan (account HassanJamal-Dev, COI declared on the user page): instance of business, official website, inception 12 Aug 2026, country US, X/LinkedIn/Crunchbase/Facebook IDs; all 4 press pieces as references. Linked from ORGANIZATION_PROFILES. Watch for a knowledge panel and for 'These are results for panda codegen' to stop.

## 4 Dec 2026: blog audit batch 1, post 1 of 15: /blog/how-to-migrate-wordpress-to-nextjs

- Baseline (GSC 5 Sep to 3 Dec): 1 click, 925 impressions, average position 28. Buyer phrases ("services", "agency") rank 29 to 43 with 0 clicks; "best vercel partner for migrating a wordpress site to next.js" 19 impressions at 9.2; "migracja wordpress na next.js" 23 at 23.5.
- Changed (three tothbot review rounds): answer-first 3-sentence opening (22 days stated as the owner's figure, matching the evidence box); 8 Steps summary cut to one sentence naming the real steps; new "Hiring It Out" section (prices and delivery from company-facts, 5-point checklist, Vercel partner answer); Step 1 adds the Links report and a full backup; Step 7 adds redirect targets that exist, are indexed and on topic; Step 8 adds the weekly log for weeks 3 to 6, keeping the redirect map, updating outside links and keeping the backup 2 to 4 weeks; "permanent redirects (301 or 308)" wording; FAQs answer first, one new Vercel-partner FAQ (6 total); CTA heading no longer a question; diagram moved below the summary and its label reads "Every old URL gets a decision before launch." (shared with website-migration-cost).
- Title "WordPress to Next.js Migration: Protecting SEO (2026)" to "WordPress to Next.js Migration: 8-Step SEO Plan" (no query carries a year); new meta description. Service page title left as "WordPress Migration Services: Move to Next.js".
- Dates: byline, footer and schema dateModified all 2026-12-04 (substantive change).
- Chunk test (375-word chunks, local): chunk 1 starts with the answer after the H1. Site-wide notes, not fixed here: the mobile menu drawer is not inside a <nav>, so it survives nav stripping; the last FAQs share a chunk with the Related Articles cards.
- Check back: 18 Dec and 1 Jan (impressions and position for the buyer and Vercel-partner queries).
- 4 Dec 2026, template (separate commit): mobile menu link lists wrapped in <nav aria-label="More pages">; Related Articles block is now <aside aria-label="Related articles"> (link_guard and wordcount_audit find it by data-related-posts, unchanged). Chunk test with nav, footer and aside stripped: words before the H1 down from about 110 to 19 (post 1) and 23 (post 2); the last chunk of post 1 now holds FAQs only. Note: article heroes use <header>, so a tool that strips every <header> would also drop the H1; don't wrap article intros differently without retesting.

## 5 Dec 2026: blog audit batch 1, post 2 of 15: /blog/top-nextjs-agencies-2026

- Baseline (GSC 5 Sep to 4 Dec, brand excluded): 0 clicks on every query. "top next js development agency" 116 impressions at 6.5; "best next.js development agency" 72 at 7.9; "best next.js agency in the southeast us" 52 at 8.2; "next.js development agency" 78 at 19.6; "next js agency" 91 at 26.5.
- AI visibility (5 Dec, "best Next.js agencies" and "top Next.js development agency", 3 runs each, US): ChatGPT (gpt-5.5) named us 0 of 6 and cited vercel.com, nextjs.org and clutch.co only; Claude (Sonnet 5.5) named us 0 of 6 but cited this post 3 of 6, alongside listicles (innovation-insight, spacetotech, eseospace, socialanimal, codersbucket). Google top 10 for both: innovation-insight #1; we are not in it. Gemini skipped (free quota), Perplexity skipped (no key). Raw runs in output/agency-visibility-2026-12-05/ (not committed).
- New first-party dataset: docs/research/datasets/nextjs-agencies-2026-12-05/ (Serper site: searches, then each page loaded and the phrase matched; CMS names only from service, technology or case-study pages). Only PandaCodeGen publishes a project price among the five sites checkable for price; five of seven readable sites describe redirect practice; FocusReactive, Pagepro and parts of Blazity block automated checks (not worked around).
- Changed (tothbot review): answer-first opening naming all 8 and their fits; table moved up (now 202 words after the H1, was 481); dataset table and section; PandaCodeGen's own exclusions in its row and as a list from NOT_A_FIT (no exclusions written for competitors); FAQs answer first, use the dataset, and keep PandaCodeGen to one factual mention; prices by page count, matching post 1.
- Title "Top Next.js Development Agencies in 2026: 8 Compared" to "Best Next.js Development Agencies 2026: Top 8, Prices Checked" (positions 5 to 8 with 0 clicks); new description. H1 unchanged. Dates 2026-12-05.
- Next: outreach to innovation-insight.com, spacetotech.com and codersbucket.com (cited by Claude and on Google page 1). Check back 19 Dec and 2 Jan for CTR on the position 5 to 8 queries.

## 5 Dec 2026: blog audit batch 1, post 3 of 15: /blog/website-migration-cost-2026

- Baseline (GSC 6 Sep to 5 Dec): "website migration cost" 401 impressions, position 10.1, 1 click (0.25%); "website migration costs" 361 at 8.3; "what is the cost of website migration" 166 at 9.8; "how much does it cost to migrate a website" 86 at 10.9; "how long does it take to migrate a website in 2026?" 52 at 8.1; all others 0 clicks.
- Changed (tothbot review): answer-first opening (host move vs platform move, prices by page count); Reddit quotes and animation moved below the cost matrix so chunk 1 is the answer; short-answer box now says what decides the price; timeline section opens with week ranges; FAQs answer first, two added from Google People Also Ask ("average cost", "is $1,500 a good price"), Shopify-apps FAQ dropped (15 left, its plan-fee point moved into the headless FAQ); one-line SEO answer linking post 1, and a link to the redesign cost guide for "update an existing website".
- Title "Website Migration Cost in 2026: Prices, Scope and Timeline" to "Website Migration Cost in 2026: From $1,500 by Site Size"; new description. Dates 2026-12-05.
- Found: queries containing "webflow migration cost" split across five pages with 0 clicks (hub 229 at 17.3, webflow-true-cost 106 at 22.0, leaving-webflow-2026 79 at 12.5, webflow-migration-cost 66 at 20.3). Fix when the audit reaches the Webflow posts: one angle per post, in-content links to the one that owns the cost query.
- Check back 2 Jan (4 weeks) against the 6 Sep to 5 Dec window.
- 5 Dec 2026, post 2 restructure (Steve's listicle formula, saved in the article-checkpoints skill): Block A education first (what an agency does, what to look for, tests, pricing models), Block B (summary table, own-site dataset, one review per agency on the same template with a declarative opener), Block C (decision table, guidance by role, comparison sheet), one CTA at the end; table of contents; quick answer and "main difference" sentence at the top; author bio; one "last verified" date line. Clutch listings added (min project size, hourly rate, most reviewed project size; collected 5 Dec in a browser via ChatGPT; public copy in datasets/nextjs-agencies-2026-12-05/clutch-listings.json). "Not ideal for" column from each Clutch-listed minimum; ours from NOT_A_FIT. Star ratings (all 4.8 to 5.0) and reviewer criticisms kept out of the page by owner decision; an own-site "built with" column was tried and dropped (reads as a dig, weak signal). Our row now shows App Router evidence (A Step Above Medical, MyCustomPatches, pandacodegen.com, checked 5 Dec).
- 5 Dec 2026, post 2 tothbot round 4: method paragraph now describes the 5 Dec checks (own site, Clutch listings) and the $1,000+ Clutch bracket vs our $1,500 price; quick picks neutral (no price pitch before the education block); MyCustomPatches result from case-study-facts (about 22 days, 13 templates, zero downtime, no rankings lost in 30 days; client-owner approved); FAQ "Where does PandaCodeGen rank" replaced by "How should I read a vendor-written agency list?"; lowest-minimum FAQ answered from the Clutch figures. Site-wide: bylines show the author's photo (separate commit). Only one client has verified, quantified results, so one case study, not two.
- 5 Dec 2026, post 2: second measured case study (A Step Above Medical first-30-day counts and the Google Ads spend note, read from MIGRATION_PROJECT_DETAILS, not retyped). Re-check the Clutch listings in early March 2027 (90-day rule).

## 5 Dec 2026: blog audit batch 1, post 4 of 15: /blog/shopify-stocky-sunset-date-2026

- Baseline (GSC 6 Sep to 5 Dec 2026): 875 impressions, 1 click, position 7.3; "shopify+sunset" 41 at 3.1; "stocky shopify app sunsetting" 29 at 20.6; "what should i do before stocky shuts down on august 31, 2026?" 6 at 18.7; "stocky sunset" 3 at 8.7; "how to migrate from stocky" 3 at 16.3.
- Shopify, read 5 Dec 2026: the migration page moved to /en/manual/inventory-and-locations/transitioning-from-stocky and still says "You'll have read-only access to export your data for at least 90 days after that date" (no end date); Stocky delisted 2 Feb 2026, can't be reinstalled; the Stocky FAQ says to contact Support if uninstalled and that data "might not be retrievable". Record correction: an earlier sub-check that read only the overview and FAQ pages reported no read-only wording; that was incomplete. Archived copies of Shopify's page and our previous version are in output/stocky-2026-12-05/ (not committed).
- Changed: from countdown to "what to do now". Title "Shopify Stocky Sunset: What to Do Now It Has Shut Down" (keeps "sunset"); answer-first opening (90-day minimum passed 29 Nov, no end date, export today if Stocky still opens); "Where things stand" box; new "What Shopify says now (read December 5, 2026)" section with Shopify's wording and links; past tense throughout; mid-page price pitch removed; links moved to Shopify's new URL; FAQs trimmed to the topic (7: "Can I still get my Stocky data back?", "What should replace Stocky?", one short custom/headless answer). URL and published date unchanged; dates 2026-12-05.
- Check back: 30, 60 and 90 days; test "shopify stocky sunset" and "stocky replacement" in ChatGPT, Perplexity and Claude every two weeks (old claims can take 2 to 3 months to drop).

## 5 Dec 2026: blog audit batch 1, post 5 of 15: /blog/shopify-app-costs-real-monthly-bill

- Baseline (GSC 6 Sep to 5 Dec 2026): 2,525 impressions, 3 clicks, position 18.0. 523 of 1,021 query impressions asked about building an app: "shopify mobile app pricing" 263 at 33.5, "shopify app pricing" 82 at 24.5, "shopify app cost estimate" 69 at 27.2, "shopify app development pricing" 66 at 43.1, "shopify app builder pricing" 61 at 28.6, "shopify app cost factors" 58 at 33.5, "shopify app development cost" 48 at 55.4; "how much do shopify subscription apps cost" 18 at 5.2.
- Changed: new H2 "What does it cost to build a Shopify app?" (answer first; table of builder prices, Apple and Google fees, Shopify App Store registration and revenue share, custom single-store apps; yearly figures computed from the stored prices); one linked line at the top; two short FAQs (11 total). Prices read 5 Dec 2026 from each company's own page (Tapcart from the owner's browser, the page loads prices by script) and stored in spec-facts.json. No price of ours: we don't sell custom Shopify apps or store mobile apps (owner, 5 Dec). Stocky box brought in line with post 4 (90-day minimum passed 29 Nov, no end date; suppliers can't be exported). New description; dates 2026-12-05.
- Title kept ("Shopify App Costs 2026: Published Prices, Checked Oct 4") on tothbot's advice: the builder searchers are unlikely customers and the title should stay on the app bill.
- Due: Okendo and Tidio rows last checked 4 Oct (prices load by script; need a browser read).
- Check back at 90 days after the push: the builder queries and the original app-cost queries. If builder impressions rise but the app-cost queries slip, remove the builder angle from the description first.
- 5 Dec 2026, post 5 follow-up (tothbot round 2): Okendo and Tidio rows rechecked in a headless browser (Playwright), since their prices load by script. Tidio: plans now sold by conversation quota with a Lyro AI track; Starter $29/mo, Growth from $49/mo (was from $59 on 4 Oct), Plus from $300 plus usage. Okendo: own pricing page now shows only custom-priced bundles; row now from the App Store listing ($19/$119/$299; the $499 to 10,000-orders plan is no longer listed). Both tables are server-rendered HTML (checked in the fetched page). Deferred, owner's call: ChatGPT fan-out test for "Shopify app costs"/"Shopify app pricing", an app-bill calculator as a linkable asset, an r/shopify complaint count.
- 5 Dec 2026, post 5: app bill calculator (tothbot's linkable-asset idea). Every app's plans read again on 5 Dec from its App Store listing and vendor page (headless browser where prices load by script). Changed since 19 Oct: Recharge Starter $99 + 1.49% + 19c to $149 + 1.5% + 20c (Scale $499 + 1.25% + 20c); Vitals single plan + usage fees to plans by order count ($29.99 / $79 / $179, Enterprise unpriced); Klaviyo free plan now 250 profiles and 500 emails. Unchanged rows re-dated. Calculator: 16 app plans in src/data/shopify-app-pricing.json, engine in src/lib/app-bill (also prices the worked example, now $351/mo: Recharge $212, Vitals Growth $79), 9 tests in npm test incl. a check that every calculator price appears in the dated spec-facts value. Unpublished prices (Attentive, Klaviyo over 500 profiles, Okendo over 3,500 orders, Vitals Enterprise) need the merchant's figure; Yotpo, Tidio Growth and PageFly Builder flagged as starting prices. Klaviyo's per-profile ladder couldn't be read headless (custom widget). Title changed to "Shopify App Costs 2026: Prices and App Bill Calculator" (the old one said "Checked Oct 4"). Follow-up: add the Recharge and Vitals changes to the SaaS price-increase tracker post.
- 5 Dec 2026, ChatGPT fan-out test (gpt-5.5 + web search, 5 runs each, raw in output/fanout-2026-12-05/, not committed): "Shopify app costs/pricing" searches are scoped to site:shopify.com, site:apps.shopify.com, shopify.dev and "official"; no third-party searches. "Best Next.js development agencies" searches Clutch and site:vercel.com/partners in every run. "Stocky alternatives/replacement" searches named apps on site:apps.shopify.com (Prediko, Inventory Planner, Sumtracker, Fabrikator, StockTrim, Stockroom, Supremo, Katana, Cin7). Page 2's three tables are server-rendered HTML.

## 5 Dec 2026: blog audit batch 1, post 6 of 15: /blog/webflow-true-cost

- Baseline (GSC 6 Sep to 3 Dec 2026): 3,291 impressions, 1 click, position 32.4. "webflow pricing" 684 at 28.8; "how much does a webflow website cost" 175 at 30.6 (the 1 click); "webflow cost" 135 at 35.2; "webflow project cost" 116 at 33.1; "webflow monthly subscription" 115 at 35.9; "webflow agency pricing" 92 at 51.5; calculator queries ("webflow price/cost/pricing calculator") 175 together at 39 to 57.
- Cannibalization check (query x page, same window): only the migration queries split. "webflow migration cost": website-migration-cost-2026 140 at 13, this post 68 at 21, webflow-migration-cost 9 at 33. "webflow migration cost 2026": leaving-webflow-2026 74 at 13, the hub 68 at 25, this post 20 at 36, webflow-migration-cost 18 at 20. Every pricing, plan and build query shows this post alone. This post keeps one link to the migration guide and no migration section; the split is for the Webflow migration post's own turn.
- Prices read 5 Dec 2026 from the price data on webflow.com/pricing (headless browser; raw HTML in output/webflow-pricing-2026-12-05/, not committed). No change to Basic $15/$25, Premium $25/$39, Team $2,500, Core $19, Growth $49. Newly recorded: monthly Core $28 and Growth $60, seats (full $39/$45, limited $15/$19), Premium bandwidth tiers (50 GB to 2.5 TB), Ecommerce Standard $29/$42 with a 2% fee, Plus $74/$84, Advanced $212/$235. Webflow's help centre sits behind a bot check, so the plan-change article was not reread; its dates (checked 25 Sep) are now in past tense, with the November 16 group worded as scheduled.
- Own dataset: all 2,105 listings in Webflow's Certified Partner directory read 5 Dec (one page a second; script and name-free data in docs/research/datasets/webflow-partner-prices/; the page reads its figures from src/data/webflow-partner-prices.json). 2,104 list a starting price: median $5,000, middle half $2,500 to $8,000; agencies $5,000, freelancers $3,000, Enterprise-labelled $10,000, US $6,000, elsewhere $4,500; 47% under $5,000, 77% under $10,000.
- Changed (tothbot review): title "Webflow Pricing 2026: Plans, Build Costs and a Calculator"; answer-first hero (plan prices both cycles, Ecommerce from $29, partner median $5,000, link to the calculator); bandwidth, Ecommerce and seat prices; new H2 "How much does it cost to have a Webflow website built?" with the partner table (minimums, not invoices, said once); the worked budget is printed by the calculator's engine; the CSV link is replaced by the Webflow cost calculator (src/lib/webflow-cost + src/components/blog/WebflowCostCalculator.tsx: site or store, plan, billing cycle, bandwidth, Workspace and seats, Localize/Analyze/Optimize, your own tools, domain, one-time work and hours; cash and ownership totals for years one and two; CSV download). Enterprise counts only once the reader types a quote. The CSV file stays in /public so outside links still work. Two FAQs added (8), WebApplication schema with no rating, dates 2026-12-05. 8 tests in npm test, incl. a check that calculator prices match the dated spec facts.
- Browser walk-through, 11 steps, each matching a hand sum: example $2,364; monthly billing $2,532; +100 GB $2,892; Core + 2 seats $3,528; Localize capped at 3 locales $2,688; store Standard with $10k sales $4,812; Plus $2,952; Team $32,064; Enterprise without a price $2,064, at $4,000 $50,064; reset $2,364. No console errors.
- Re-run the partner count and reread webflow.com/pricing before the spec facts warn (60 days, early Feb 2027). Check back at 90 days after the push: "webflow pricing", the build queries and the calculator queries.
- 6 Dec 2026, post 6 tothbot round 2: location rows now explained (10 priced listings show no country, so US 492 + elsewhere 1,602 = 2,094 of 2,104); "Most partners" changed to "Half of Webflow's Certified Partners" (it is the middle half); one clause saying the count covers Webflow's directory only and the prices are self-reported. Title kept (already "Webflow Pricing 2026: Plans, Build Costs and a Calculator", 58 characters). Year check (GSC 6 Nov to 3 Dec): 0 impressions for queries containing "2027" site-wide, 269 for "2026" (this post 95, agencies 43, migration hub 27, Stocky 6); keep 2026 titles, repeat the check in early January and switch only where 2027 has overtaken, after rereading prices. Webflow's Acceptable Use Policy (effective 6 Oct 2026) bars "page-scraping, robots, spiders" used "to access, copy, monitor, or obtain materials from the Platform or Webflow IP outside of what is intentionally made available"; robots.txt allows /certified-partners/ and signals search=yes, ai-input=yes. Publishing the collection script and row-level data is the owner's call.
- 6 Dec 2026, owner decision: publish everything (script, name-free per-partner data, and a totals CSV for citing at /resources/webflow-partner-starting-prices.csv, written by collect.py so a re-run refreshes it; .gitignore exception added). Decided after reading the Acceptable Use Policy clause above.

## Year-switch rule (6 Dec 2026, tothbot)

- Put 2027 in a title only where Search Console (last 28 days, per post) shows "2027" queries overtaking "2026". Retitle together with a real update (reread prices first), never as a date-only swap. Leave "checked <date>" labels and past facts as they are; keep URL and publish date; log the retitle date for the 90-day comparison.
- 6 Dec check: "2027" 0 impressions site-wide, "2026" 269. Batch 1 pushes with 2026 titles. Repeat the check in early January 2027.

## 6 Dec 2026: blog audit batch 1, post 7 of 15: /blog/shopify-store-speed-optimization

- Baseline (GSC 6 Sep to 3 Dec 2026): 2,629 impressions, 1 click, position 33.1. "shopify speed optimization" 307 at 31.6; "shopify speed score" 135 at 32.2; "shopify store speed optimization" 133 at 34.4; "shopify store optimization" 117 at 32.6; "shopify page speed optimization" 115 at 39.5; "what is a good shopify speed score" 60 at 41.1; closest to page 1: "shopify store speed test" 39 at 15.7, "shopify speed test" 44 at 21.7.
- Read 6 Dec: Shopify's old speed report URL redirects to its web performance reports (Core Web Vitals from real shoppers); no speed score on either help page. Theme Detector, reread: Dawn 71.7% of 10,834 stores pass on mobile (was 71.1% of 10,087), six or fewer apps 79.2% of 5,734; by app count 80.2% (1) / 71.1% (5) / 69.3% (6 to 10) / 60.6% (11 to 20) / 43.9% (21+). Raw text in output/shopify-speed-2026-12-06/ (not committed).
- Changed: answer-first opening summarising the page's seven steps in order plus the Core Web Vitals targets (existing intro and price line kept after it); "What is a good Shopify speed score" answered first in its section; speed-test heading now "How to Run a Shopify Speed Test Without Fooling Yourself" with a 5-step answer first; Theme Detector figures and spec facts updated; two FAQs (8); dates 2026-12-06. Title kept, per the audit plan ("position 31+ needs stronger proof and links, not a new title").
- Not done (proof gap): a first-party dataset, such as PageSpeed Insights or CrUX runs on a sample of Shopify stores by theme or app count. Owner's call; free to run, a few hours to build.
- Check back at 90 days after the push: the speed-test queries (15.7, 21.7) first, then "shopify speed score".

## 6 Dec 2026: keyword volumes (seodata.dev, US, free key) and pre-push fixes

- Batch 1 main terms: webflow pricing 5,400; webflow cost 480; webflow plans 480; how much is webflow 110; webflow ecommerce pricing 90; nextjs development company 390; next.js development services 210; website migration services 1,000 ($36.58 CPC); website migration cost 70; shopify inventory management app 320 ($78.42 CPC); stocky shopify 90; shopify stocky 70; shopify speed optimization 260; optimize shopify speed 260; shopify page speed 70; shopify speed score 70; shopify app pricing 70. Phrasings returning 0 mean no data, not no searches.
- Gaps (no page yet): webflow vs wordpress 1,600 ($17.12); webflow vs wix 720; shopify cost per month 480 + how much does shopify cost per month 260; website maintenance cost 880 + cost of web maintenance 720 + how much does it cost to maintain a website 170 (closest page: website-monthly-running-cost, 45 impressions at 21). Before writing Webflow vs WordPress/Wix, check whether webflow-vs-custom-website already shows for them. No maintenance price on a page until it is on /pricing.
- Later, not done: post 2 "Next.js development company" phrasing; post 3 "website migration services" belongs to the services page; post 4 could name Stocky replacement apps ("shopify inventory management app").
- Pre-push fixes (tothbot), no date bumps: post 6 Freelancer $16/$24 and Agency $35/$42 Workspace prices in the text, the calculator and a spec fact (read 5 Dec); post 7 "speed up your Shopify website" once in the opening, FAQ "Why is my Shopify store so slow?", the unsourced "days, not weeks" and "Most owners assume ... Often it is" lines reworded; post 5 FAQ "Why is Shopify charging me for apps I don't recognise?"; post 1 FAQ "Is WordPress outdated?". FAQ schema answers checked word for word against the visible text on all four pages.
- Rechecked, already right: post 6 location note (10 listings with no country) from 692fe20f; Stocky "at least 90 days": Shopify's transitioning-from-stocky page still says "You'll have read-only access to export your data for at least 90 days after that date." (reread 6 Dec), so the Stocky and app-cost quotes stand.

## 6 Dec 2026: batch 1 posts 1 to 7 pushed (origin/main ca652a06)

- Owner pushed 33 commits on 6 Dec 2026. Next: "Request indexing" for each URL below (URL Inspection, then Request indexing), post 7 first (last crawled 21 Nov).
- Check back: 20 Dec (+14 days), 3 Jan 2027 (+28 days, also the 2026 vs 2027 title check), 6 Mar 2027 (90 days). Compare against each post's baseline window above.

| # | Post | Search Console inspection | Indexing requested |
|---|---|---|---|
| 1 | /blog/how-to-migrate-wordpress-to-nextjs | [Inspect](https://search.google.com/search-console/inspect?resource_id=sc-domain%3Apandacodegen.com&id=https%3A%2F%2Fwww.pandacodegen.com%2Fblog%2Fhow-to-migrate-wordpress-to-nextjs) | |
| 2 | /blog/top-nextjs-agencies-2026 | [Inspect](https://search.google.com/search-console/inspect?resource_id=sc-domain%3Apandacodegen.com&id=https%3A%2F%2Fwww.pandacodegen.com%2Fblog%2Ftop-nextjs-agencies-2026) | |
| 3 | /blog/website-migration-cost-2026 | [Inspect](https://search.google.com/search-console/inspect?resource_id=sc-domain%3Apandacodegen.com&id=https%3A%2F%2Fwww.pandacodegen.com%2Fblog%2Fwebsite-migration-cost-2026) | |
| 4 | /blog/shopify-stocky-sunset-date-2026 | [Inspect](https://search.google.com/search-console/inspect?resource_id=sc-domain%3Apandacodegen.com&id=https%3A%2F%2Fwww.pandacodegen.com%2Fblog%2Fshopify-stocky-sunset-date-2026) | |
| 5 | /blog/shopify-app-costs-real-monthly-bill | [Inspect](https://search.google.com/search-console/inspect?resource_id=sc-domain%3Apandacodegen.com&id=https%3A%2F%2Fwww.pandacodegen.com%2Fblog%2Fshopify-app-costs-real-monthly-bill) | |
| 6 | /blog/webflow-true-cost | [Inspect](https://search.google.com/search-console/inspect?resource_id=sc-domain%3Apandacodegen.com&id=https%3A%2F%2Fwww.pandacodegen.com%2Fblog%2Fwebflow-true-cost) | |
| 7 | /blog/shopify-store-speed-optimization | [Inspect](https://search.google.com/search-console/inspect?resource_id=sc-domain%3Apandacodegen.com&id=https%3A%2F%2Fwww.pandacodegen.com%2Fblog%2Fshopify-store-speed-optimization) | |

## 7 Dec 2026: blog audit batch 1, post 8 of 15: /blog/woocommerce-too-slow

- Baseline (GSC 7 Sep to 6 Dec 2026): 1,402 impressions, 3 clicks, average position 32.2. Indexed, last crawled 29 Nov. Top queries: "woocommerce checkout slow" 189 at 42.9; "woocommerce add to cart slow" 72 at 28.8; "why is woocommerce so slow" 51 at 33.3; "woocommerce backend very slow" 16 at 24.1; "woocommerce performance" 21 at 6.6. Volumes (seodata.dev, US): speed up woocommerce 70; woocommerce optimization 50 ($16.71 CPC); speed up woocommerce backend 30 ($16.66); woocommerce checkout slow 20; woocommerce add to cart slow 20.
- Tothbot review: rank problem, not CTR; title should lead with the searched phrase; add backend FAQs; keep the 2023 release dates (correct history); keep URL and 2026 label; benchmark of request timings is the information-gain upgrade.
- Changed: title "WooCommerce Too Slow? Fix Checkout and Add to Cart (2026)" to "WooCommerce Checkout Slow? Causes and Fixes (2026)"; new meta description; two FAQs from the page's own wp-admin section; $1,500 pitch sentence moved out of the evidence paragraph into the terms section; server requirements FAQ rechecked 7 Dec 2026 (unchanged, adds "tested up to PHP 8.4"). lastModified not bumped (title and FAQ only).
- Next: local request-timing benchmark (owner approved 7 Dec), then decide on a paid-host rerun. Check back 21 Dec and 4 Jan 2027.
- 7 Dec 2026, later: first-party benchmark added as a new section "What we measured on a WooCommerce test store" (#test-store), linked from the review line at the top. Data: docs/research/datasets/woocommerce-request-timing/ (local Docker, WordPress 7.1.5, WooCommerce 11.3.1, PHP 8.3, median of 15). HPOS compatibility sync: place order 488 to 816 ms (1 item), 1,296 to 1,573 ms (10 items). Simulated 250 ms carrier rate: cached on repeat; with Debug mode about +500 ms every recalculation. Second mini-cart: add-to-cart response 4.5 KB to 16.1 KB, +6 to 8 ms, so the old "work happens two or three times over" claim was reworded to match. New FAQ on HPOS sync. CSV at /resources/woocommerce-request-timing.csv. lastModified and dateModified 2026-12-07 (substantive refresh). Tothbot approved the section 7 Dec. Next: rerun on a paid host for realistic absolute times (owner's call).

## 7 Dec 2026: blog audit batch 1, post 9 of 15: /blog/squarespace-too-slow

- Baseline (GSC 7 Sep to 6 Dec 2026): 1,350 impressions, 9 clicks (all from anonymised queries), average position 10.6. Indexed, last crawled 22 Nov. Top queries: "why is squarespace so slow" 153 at 9.5 with 0 clicks; "squarespace slow" 41 at 8.3; "speed up squarespace website" 25 at 28.1; "squarespace website speed" 21 at 24.7. Volumes (seodata.dev, US): why is squarespace so slow 50; squarespace speed optimization 50; speed up squarespace website 30 ($32.82 CPC).
- Tothbot review: CTR problem on page 1, so title and description first; open with a direct answer; add a "how to speed up" H2 for the how-to searches; move the pitch; recheck dated labels; original data later.
- Changed: title "Squarespace Too Slow in 2026? Diagnose Before Migrating" to "Why Is Squarespace So Slow? 4 Causes and Fixes" (H1 too); new description; opening paragraph now answers the question; diagnostic paragraph trimmed to the rule-outs; new H2 "How to speed up a Squarespace website" (#speed-up) over the media fix list; duplicate phone test sentence cut; $1,500 sentence moved to the closing section. Squarespace page-size, slow-loading and export guidance reread 7 Dec 2026 (unchanged; page-size article updated by Squarespace 2 Oct 2026, export article 9 Oct 2026). lastModified not bumped.
- Judge on page-level clicks and CTR, not query rows. Check back 21 Dec and 4 Jan 2027. Original-data section (a sample of live Squarespace sites, or a test site) is the follow-up.
- 7 Dec 2026, later: tothbot fixes (dates to 7 Dec, cause boxes now Images/Fonts/Animations/Third-party blocks, "nearly every route" reworded as our experience, first FAQ "Why is Squarespace so slow?"). Then first-party data section "How heavy are real Squarespace sites? We measured 26" (#sample) under the budgets section, linked from the review line: 26 live Squarespace home pages (Serper search, Squarespace markers verified, one PageSpeed mobile run each). 9 of 26 over 5 MB, none under 1 MB, 11 over 60 blocks, 8 with an image over 500 KB; median 4.09 MB and 48.5 blocks. Page weight defined as Lighthouse transferred bytes including third parties; blocks = sqs-block elements in HTML; images over 512,000 bytes transferred. Limits stated once (search sample, home pages, one run, font files not families, lab LCP 15.5 s vs real-user 2.1 to 3.2 s on 5 sites). New FAQ "How heavy are real Squarespace sites?". CSV at /resources/squarespace-page-budgets.csv; sites by ID and type only. lastModified 2026-12-07.
- 7 Dec 2026, FAQ pass (tothbot): first answer now names the four causes plus the sample numbers; added "How do I speed up a Squarespace website?" and "Why is my Squarespace site not loading at all?". 8 FAQs, schema matches visible text. Commit ebcd5d08.

## 7 Dec 2026: blog audit batch 1, post 10 of 15: /blog/wix-too-slow

- Baseline (GSC 7 Sep to 6 Dec 2026): 886 impressions, 1 click (anonymised query), average position 11.0. Indexed, last crawled 30 Oct. Top queries: "why is wix so slow" 116 at 12.8; "why is wix website builder so slow" 31 at 16.2; "why wix is so slow" 12 at 9.3; no query row has a click. Volumes (seodata.dev, US): why is wix so slow 140; why is my wix site so slow 30 ($9.93 CPC); wix website loading slow 30 ($4.82).
- Tothbot review: CTR page like post 9. Changed: title "Wix Website Too Slow? A 2026 Diagnostic and Fix Guide" (page tag "Why Is My Wix Site So Slow? A 2026 Measurement and Fix Guide") to "Why Is Wix So Slow? Causes and Fixes (2026)", H1 to match; new description; opening now answers the question; duplicated "hypotheses" paragraph cut; editor-vs-site intro reworded so it no longer copies the Squarespace post; "no platform average" box cut (Wix sample planned); app claim softened and sourced to Wix's Core Web Vitals article ("Limit the number of apps and widgets on each page"); ranking FAQ "brief dip is expected" replaced with what to check. FAQs: first renamed "Why is Wix so slow?", added "How do I speed up a Wix site?" (6 total, schema matches). Wix docs reread 7 Dec 2026: Site Speed dashboard article updated 2026-02-11, Core Web Vitals article updated 2026-10-05. Offer was already in the closing section only. lastModified 2026-12-07. Commit bf1300d4.
- Data section added the same day: "What loads on real Wix sites? We tested 59" (#sample), from docs/research/datasets/wix-third-party-scripts (168 candidates, 59 measured, home + one inner page, Lighthouse 13.6.0). Wix JS median 1,145 KB vs third-party 145 KB; LCP element an image on 52 of 59; 27 of 59 load a script from the same third-party domain on both pages; 22 home pages load none. Apps section retitled "Apps and scripts that load on more than one page" and now follows images. FAQs "Why is Wix so slow?" and "What PageSpeed score does a Wix site get?" (median 75, 30 to 100) use the data. CSV: /resources/wix-third-party-scripts.csv.
- Google hadn't recrawled since 30 Oct, so the title change and the data ship in one push: log one change date, 7 Dec 2026, against the 7 Sep to 6 Dec baseline. Request indexing after the push. Check back 21 Dec and 4 Jan 2027.

## 7 Dec 2026: blog audit batch 1, post 11 of 15: /blog/gohighlevel-website-speed

- Baseline (GSC 7 Sep to 6 Dec 2026): 1,835 impressions, 12 clicks (all from hidden queries), average position 8.7. Submitted and indexed, last crawled 4 Dec. Visible query rows cover only about 240 impressions: "speed up highlevel website" 36 at 8.9; "highlevel speed optimization tool" 29 at 10.2; "highlevel speed optimization" 28 at 7.6; "highlevel speed optimization software" 28 at 10.2. seodata.dev has no US volume for any GoHighLevel speed term. Judge by page-level clicks, impressions and position.
- Protect-and-extend changes (tothbot): title and H1 "HighLevel Site Slow? How to Speed Up GoHighLevel (2026)" (the only title test); intro now says "HighLevel speed optimization" and "Go High Level", and the "three things decide speed" claim is reworded as our platform-side checks; new section "How to test your HighLevel page" linking /free-audit; plain-language leads on the "what you control" and acceptance sections; nine-step H3 now "How to speed up a HighLevel website"; offer moved from the short answer to the closing section; FAQs "How do I make GoHighLevel faster?" and "Are GoHighLevel websites good for SEO?" shortened to point at their sections; byline read time 11 to 23 min to match the post data. HighLevel's guides were not reread, so the "Reviewed" and "rechecked" lines are unchanged.
- Next: HighLevel live-site study (80 mobile / 95 desktop against HighLevel's benchmark, headline in initial HTML, JS payload, cache headers, LCP element) as a separate dated refresh, title unchanged. Request indexing after the push. Check back 21 Dec and 4 Jan 2027.

## 8 Dec 2026: blog audit batch 1, post 12 of 15: /blog/what-is-headless-commerce

- Baseline (GSC 7 Sep to 6 Dec 2026): 2,714 impressions, 0 clicks, average position 27.9. Target keyword "headless ecommerce".
- Information-gain research (Serper filetype:pdf, 22 PDFs read): two facts the top-10 pages we could check (4 of 8: elogic, yotpo, objectedge, prismic) don't mention were used. IDC MarketScape, June 2024, as distributed by BigCommerce: enterprise headless buyers "typically multinational, multibrand firms transacting at a volume of $500+ million in annual revenue"; and BigCommerce API coverage (about 100% REST, about 40% GraphQL), cross-checked against BigCommerce's GraphQL Storefront docs read 8 Dec 2026 (GraphQL read-only for products; payments and tokens need REST). Left out: secondhand market forecasts, vendor case studies, and the HBR and Deloitte studies until the originals are opened. PDF list and extracted stats in the session scratchpad only.
- Changed (tothbot): one-sentence definition opens the page (includes "headless ecommerce"); new H2 "Headless commerce platforms" (#platforms) with a dated Shopify / BigCommerce / Medusa table framed as "what share of features does each API expose?"; benefits heading renamed "Benefits of headless commerce, and what each one costs"; Shopify keywords dropped from metadata and description, /blog/shopify-headless linked once; IDC buyer profile added to "Is headless commerce worth it?" as IDC's definition, not a rule; "What we charge" moved to the closing section; byline and schema read time 14 min (was 11 vs 15). "Read August 2, 2026" labels unchanged (not reread). 9 FAQs, schema matches visible text. lastModified and dateModified 2026-12-08.
- Next: live headless-store scan (API rate limits, JS payload) as first-party data. Request indexing after the push. Check back 22 Dec and 5 Jan 2027.

## 8 Dec 2026: /blog/gohighlevel-keep-crm-replace-website, first-party data

- Added "How fast does HighLevel handle a lead from a custom site? We tested it" (#handoff-test) after the lead-path section: 15-row results table from our own HighLevel trial account (8 Dec 2026, 60 runs per test), what it means for a custom site, limits, CSV and scripts. New FAQ "How fast does HighLevel process a lead sent from a custom site?". Data: docs/research/datasets/highlevel-handoff; CSV /resources/highlevel-handoff-tests.csv. Correction before publishing: a failed webhook gets 5 attempts over about 50 minutes, not one retry. Read time 13 min. lastModified and dateModified 2026-12-08. Request indexing after the push. Check back 22 Dec and 5 Jan 2027.
- 8 Dec 2026, tothbot fixes: baseline (GSC 8 Sep to 7 Dec 2026) 160 impressions, 0 clicks, position 18.1; only 3 visible queries ("go high level php", "gohighlevel crm open source", "is go high level open source"), so judge at page level. Quotes cut from five to two (Ideas Board "marked complete", and the "API too slow" Reddit quote, now answered with our 0.73 s median); the other three linked. $1,500 moved out of the opening and the worth-it section into the closing paragraph, with what it covers; FAQ answer says the same. Table: 5-minute row "59 of 60" with the lost call explained; name overwrite scoped to first name; race row says the late opportunity still made one every time. Limits add the Starter trial and "API outage not tested". Reread 8 Dec: webhook guide (no X-WH-Signature any more; signing-key rotation 21 Dec 2026 07:30 UTC; app webhooks retried up to 12 times, unlike the workflow Webhook action we measured), rate-limits page (defaults 100 per 10 s and 200,000 a day, Private Integration tokens counted per token and location; our trial token's headers said 25 and 10,000), MCP docs ("more than 700 actions across 38 HighLevel features", 717 in the table), Vercel crawler study (17 Dec 2024). One date line. Speed post's link anchor now names the test. Rerun the handoff tests by March 2027 (needs a new trial).
- 8 Dec 2026, tothbot check: rate limit labelled as one trial account's token (may differ by plan or token type); 21 Dec signing-key change dated "read December 8" with a recheck promised; retry line now quotes the guide ("we retry up to 12 times, excluding the original attempt"); FAQ answer on webhook failure now describes our workflow test. All 14 FAQ answers match visible text word for word. **Recheck the webhook guide after 21 Dec 2026.**

## 8 Dec 2026: blog audit batch 1, post 13 of 15: /blog/cloudflare-emdash-wordpress-replacement

- Baseline (GSC 8 Sep to 7 Dec 2026): 719 impressions, 1 click, average position 18.5. Submitted and indexed, last crawled 18 Nov. Visible queries are mostly "cloudflare emdash as opensource (spiritual) successor to wordpress" variants at 12 to 22, plus "cloudflare emdash" 10 at 29.7 and misspellings. seodata.dev: no US volume for any EmDash term; "wordpress alternative" 1,600 (different intent, not targeted here; a separate WordPress-alternatives page is a candidate after a SERP check).
- Tothbot review: news-timing page, refresh facts, one title, answer first, price to close, trim FAQs.
- Reread 8 Dec 2026: npm (emdash 1.7.1 on 7 Dec; 1.3.0 to 1.7.1 since 6 Oct; core packages 1.7.1, sandbox-workerd 0.9.10; 629,994 downloads 8 Nov to 7 Dec), GitHub API (emdash-cms/emdash 14,770 stars, 1,435 forks, 291 open issues and PRs, pushed 8 Dec; wp-emdash pushed 12 Oct; templates pushed 7 Dec), registry search (383 distinct plugin pages across 8 result pages; October's 38 came from the listing page, so the method differs and the caption says so), release notes 300 releases back to 15 Sep with no Next.js mention, Cloudflare 1.0 post wording ("spiritual successor to WordPress", "stable, free, and open source CMS"). Not reread: sandbox limits and docs (still 4 Oct, labelled).
- Changed: title, card title and H1 now all "Is Cloudflare EmDash a WordPress Replacement?"; new description and excerpt; opening leads "Yes for a pilot, not yet as a universal replacement" and quotes Cloudflare's phrase once with "open-source"; "one word, not the em dash punctuation mark" mention; $1,500 line moved to the closing box; April Fools section shortened and replaced by a dated EmDash tracker table (4 Oct and 8 Dec rows, add a row monthly); version, registry, repo and Next.js lines updated with dates; "six months old" to "eight months old"; FAQs 12 to 10 (dropped hosting-billing and production-use duplicates; April Fools and plugins answers shortened). spec-facts emdash-current-version 1.7.1 and emdash-registry-plugin-count 383 verified 2026-12-08. Read time 21 min. lastModified 2026-12-08.
- Next: add a tracker row each month; own pilot (import a WordPress site with the exporter, count what arrives) as the original-data refresh. Request indexing after the push. Check back 22 Dec and 5 Jan 2027.
- 8 Dec 2026, original data: new section "What survives a WordPress import? We converted a test site" (#import-test) before the requirements comparison. WordPress's theme test export converted with `emdash import wordpress` (EmDash 1.7.1, default config, CLI route): 79/79 posts and pages, 37/37 media, 363/363 category and tag assignments, scheduled post kept with its date; 0/33 comments, 0/70 menu items (off by default), 13 nested pages flattened, password-protected post became a draft, sticky lost, 86 of 1,022 blocks kept as raw HTML, 193 old-domain links left, 79 redirects written. Docs sentence on scheduled posts updated from the 8 Dec docs. New FAQ (11 total). Data: docs/research/datasets/emdash-wordpress-import; CSV /resources/emdash-wordpress-import.csv. Read time 23 min. Not tested: admin upload, Exporter plugin (EmDash only connects to public WordPress addresses).

### 2026-12-08 what-is-headless-commerce: measured section
- Replaced the "no before-and-after number" box with "What we measured on 44 live stores": 20 headless (Hydrogen/Next.js) vs 24 Shopify theme stores, PSI mobile, Lighthouse 13.7.0, 8 Dec.
- Real-user home LCP (page-level only): 1.48 s vs 1.45 s; lab LCP 3.5 vs 4.2 s; score 62.5 vs 72.5; own JS 696 vs 439 KB. Product-page field data mostly origin fallback, left out.
- "Is headless commerce faster than Shopify?" FAQ answer now states the result. Disclosure line reworded. readTime 15, wordCount 3660.
- Dataset: docs/research/datasets/headless-vs-theme-stores (collect.py, dataset.json, to_csv.py, README); CSV public/resources/headless-vs-theme-stores.csv (88 rows). URL map in git-ignored output/.
- Check back: 22 Dec and 5 Jan.

### 2026-12-08 cloudflare-emdash-wordpress-replacement: tothbot final check fixes
- Import summary now "The content came across; the structure around it (comments, menus, page nesting) didn't".
- Scheduled-post row names the test post's date (1 Jan 2030, in the future), matching the docs line.
- Date line: sandbox and other doc details are from 4 Oct and were not rechecked; only import docs reread 8 Dec.
- Registry caption: October and December counts may not be comparable. Meta description: "Cloudflare calls EmDash stable".
- Checked: title tag = H1, 11 FAQ answers match schema, both tables in server HTML, CSV link 200. "Six months" wording was already gone.
- GSC comparison after indexing: 8 Sep to 7 Dec baseline (719 impressions, 1 click, position 18.5), judge on totals and "emdash" queries.

### 2026-12-08 what-is-headless-commerce: tothbot check on the measured section
- Opening softened to "In the stores we measured, real-user load times were about the same"; gives the 16/20 stores with page-level data; lab LCP vs score explained (own JS a likely reason), product score gap noted (62 vs 65.5).
- Real-user rows say "with data"; caption says the 4 stores per group without data are left out. Limits name why 2 headless stores dropped (PSI timeout or page error).
- Examples paragraph marks Shopify, Medusa and Sanity facts as read 2 Aug and not reread.
- FAQ "faster than Shopify?" answer matches; 9 FAQ answers identical in schema and visible HTML.
- After push: request indexing (last crawl 17 Nov); compare 8 Sep-7 Dec vs after on "what is headless commerce", "headless commerce platforms", "benefits". No fifth scan-shaped test in this batch.

### 2026-12-08 wordpress-plugin-security-2026 (post 14): evergreen guide with dated incident log
- Baseline 8 Sep-7 Dec: 1,116 impressions, 1 click, position 8.5; bursts 8-19 Sep and 21-30 Oct, near zero since 17 Nov. Indexed, last crawl 30 Oct. Sibling posts don't show for the evergreen queries, so restructured in place.
- One title everywhere: "WordPress Plugin Security in 2026: Checks and Fixes" (was "WordPress Security 2026: PHP, Core & Plugin Vulnerabilities"; card differed).
- Answer-first opening (is WordPress secure + how to check plugins), 7-item checklist incl. "already hacked", incident log table (7 rows: fix, advisory, first attacks reported, days, did normal update deliver it) built from the page's own sources + NVD published dates read 8 Dec. Finding: 0 to 24 days, three within six days.
- Facts refreshed 8 Dec: WordPress 7.1.5 security release (18 Nov) and 7.2 (8 Dec); PHP 8.5.13/8.4.28/8.3.37/8.2.36 and 8.6.0 (19 Nov, bug-fix releases); SAML free 6.4.0 (4 Dec). One "last checked" line replaces the per-section and FAQ "Checked" labels.
- Date order fixed (state ended 18 Aug, Patchstack write-up 21 Aug), page and FAQ. MoveOffer box and mid-page service paragraph removed; one soft offer at the end. 2 new FAQs (Is WordPress secure? / How do I check my plugins?), 11 total, schema = visible.
- Not done: our own maintenance records (needs owner's numbers). Check back 22 Dec and 5 Jan; judge on totals and evergreen queries over a longer window.
- 9 Dec tothbot check: opening and log intro say days are counted from the fix or advisory, whichever the source gives; SSO free row adds the 27 Jul public exploit (20 days); paid-edition row says the advisory gap ran past the 16 Aug attempt; Rank Math cell "Malware delivered"; "once a month" line labelled as our reading; "less secure" section dated August 2026; SSO heading names the plugin; core releases dated. Six CVE/SSO FAQs cut to 50-60 words so they don't repeat the body. 11 FAQs = schema; table in server HTML.
- 9 Dec second check: Super Forms body uses 'six days after the fix'; log intro names the four dated incidents and marks Rank Math and Next.js as comparison; 'less secure' FAQ says 'In August 2026' like the body. Title tag = card = H1. Ready to push; change date 8 Dec.

## 2026-12-09 nextjs-hosting-zero-cost (batch 1, post 15)

- Baseline: last crawl 3 Dec 2026 (indexed). Tothbot review: focus on "is Vercel free", cut repetition, ~10 FAQs, answer-first pricing.
- Commercial use: Vercel's Fair Use Guidelines (updated 12 Nov 2026) no longer define commercial use; the Terms (updated 19 Oct 2026) say Hobby is for "personal or non-commercial use". Page now quotes the terms, adds one history sentence, and marks the practical line as our reading (client sites, stores, lead-gen sites go on Pro; borderline, ask Vercel). Old "financial gain", "being paid to build counts", AdSense and donations lines removed everywhere.
- One title everywhere: "Is Vercel Free? 2026 Hobby Limits and Pro Pricing". Executive Summary, About box, mid-article CTA, pitch paragraphs, "Choose the Right Plan" and Key Takeaways cut; answer-first opener kept with a last-checked line. New answer-first pricing H2 built on the worked bill. Hobby limits, commercial rule and Flat Rate CDN each stated once.
- Facts rechecked 9 Dec in spec-facts (verifiedAt 2026-12-09): Hobby build disk 64 GB, commercial-use rule from the terms, training qualifier now terms of 19 Oct 2026. Netlify $20 / 3,000 credits marked read in October 2026, not rechecked.
- FAQs 23 -> 11, schema matches the visible text (11/11). Word count about 4,700, read time 21 min.
- Not done: owner's own Vercel bill (tothbot to review wording first); "Vercel alternatives" page (SERP check first). Request indexing after the push. Check back 23 Dec and 6 Jan.
- 9 Dec tothbot check: Hobby list intro no longer cites the fair-use guidelines as a source. Build disk 64 GB confirmed on Vercel's Hobby docs 9 Dec (was 32 GB when read 20 Oct; changed on the page and in spec-facts). No "financial gain", "paid to build" or AdSense wording left (grep). Read time 21 min from about 4,700 words after the cuts (was 26 before). Title changed 9 Dec; compare against 8 Sep to 7 Dec.
- 9 Dec first-party data: new section #what-we-pay "What we actually pay for Vercel Pro" after the worked example (labelled as our own bill vs the made-up example). Read from our Vercel dashboard 9 Dec: Pro, 1 seat, 18 projects (9 custom domains, none named); invoices Jun-Nov 2026 $21.32-$25.99 incl. tax; credit covered usage 4 of 6 months, over by $0.70 (Jul) and $4.39 (Nov), pre-tax. Cycle ending 9 Nov: 58.67 GB of 1 TB, 2.9M CDN requests (team on legacy on-demand CDN, 10M included; Flat Rate Pro includes 1M), usage $24.39, four largest lines ISR writes $8.42, build CPU $3.89, Fast Origin Transfer $3.54, Fluid Active CPU $3.45. Spend Management budget advice added ($200 default, optional pause). New FAQ "What does Vercel Pro cost in practice?" (12 FAQs, schema matches 12/12). Tothbot approved with five fixes, all applied. Page date not bumped again.
- 9 Dec: build machine note added to #what-we-pay. Team default was Turbo (30 vCPU / 60 GB) Jun-Nov; owner switched all projects to Elastic (4-30 vCPU, Vercel's recommended) on 9 Dec. No savings figure yet: recheck build CPU minutes and build times on the invoice of 10 Jan 2027 (cycle 9 Dec - 9 Jan) and add the result.
- 9 Dec correction: Claude's dashboard check found most projects had their own build machine (Basic/Standard); only obare-magazine, pandacodegen-medical-template and cw-navigator ran on Turbo; pandagen-official was on Basic. No Elastic builds yet and no per-build cost shown. Paragraph reworded: Turbo was the team default, only a few projects built on it, expected saving stated without numbers. Recheck after the 10 Jan 2027 invoice using project-level Build CPU minutes.
- 9 Dec tothbot fixes: $3.89 build line marked as the total across all 18 projects; machine specs dated to Vercel's build docs read 9 Dec (Turbo 30 vCPU/60 GB, Elastic 4-30 vCPU/8-60 GB, default for new Pro accounts). Page date not bumped; update it when the January numbers go in (invoice ~10 Jan 2027).
- 9 Dec: build-minute cost table added under the build machine note (Vercel docs read 9 Dec: $0.0035 per CPU minute on all machines, rounded up to whole minutes; Basic $0.007, Standard $0.014, Enhanced $0.028, Turbo $0.105, Elastic $0.014-$0.105 per build minute). Worked line: 9-min build ~$0.95 Turbo vs ~$0.13 on 4 vCPU; Elastic costs 2x Basic for sub-minute builds. Google AI Overview called Basic/Standard $0.014 'lowest'; docs say Basic is $0.007.
- 9 Dec tothbot review: overage line now says $4.39 = $24.39 usage minus $20 credit. Elastic claims rechecked on Vercel's managing-builds docs 9 Dec (auto-scales on recent build durations, default for new Pro accounts, billed per CPU minute from 4 vCPUs, so $0.014-$0.105 per build minute holds). Read time 24 min / wordCount 5,300 after the additions (5,309 rendered). FAQ schema exact match 12/12. Bot protection and Reddit section waiting on thread URLs and the owner's pause-or-notify setting.
- 9 Dec: h3 #avoid-surprise-bill 'How we keep the Vercel bill from surprising us' replaces the old Spend Management paragraph. Owner's budget: $30 on-demand (beyond the $20 credit), notify-only at 50/75/100%, pause off (team-level pause takes all projects offline; checked in dashboard 9 Dec). Three owner-supplied Reddit threads linked with years from IDs (2024, 2025, 2026), described by title only; $1,477 poster's 'limit didn't stop charges' noted. Bot Protection: managed ruleset on all plans, doesn't work well behind a reverse proxy (Vercel docs 9 Dec); one store project, 24-hour snapshot 9 Dec (2.3k challenged, 6 denied, 22 rate limited, ~2.6k Bot Protection triggers), no savings claim, project unnamed. New FAQ 'How do I avoid a surprise Vercel bill?' (13 FAQs, schema 13/13). Read time 25 min (5,518 words). Owner to confirm the form/checkout bypass rule scope.

## 10 Dec 2026: will-migrating-hurt-my-seo (batch 2, post 1)

- **Baseline (9 Sep to 8 Dec):** 244 impressions, 0 clicks, average position 62.9. Indexed, last crawled 1 Nov. Top query was "website migration seo impact" (162 impressions, position 81). Volume (seodata, US): website migration seo 1,600; website migration seo checklist 720.
- **Filtered CTR check:** not a title test, because position 54 to 82 is a content gap.
- **Changed:**
  - Answer-first opening.
  - New section "What happened when we migrated a 123-URL site": A Step Above Medical, all 123 old URLs that Google knew end on a live page in one redirect, with no 404s and none sent to the homepage. Search Console over 49 days before and after: clicks 261 to 1,263, impressions 2,649 to 23,148, with the limits stated.
  - Dataset: docs/research/datasets/migration-redirect-test-2026-12.
  - Headings: "Website migration SEO checklist", "Common SEO migration problems beyond redirects", "SEO recovery after a migration". The recovery text was kept, since the page holds position 6.3 for that query.
  - Caveat repeats cut. The About and evidence boxes moved to the end, leaving one CTA.
  - New FAQ "Do redirect chains hurt SEO?". dateModified and lastModified set to 10 Dec.
  - The website-migration-cost-2026, how-to-migrate-wordpress-to-nextjs and wordpress-migration-cost posts already link here.
- **Owner decision:** the page states only the current, verifiable result. Before-fix details stay out of the post and out of the public dataset.
- **Check back:** 24 Dec and 7 Jan 2027, and 90 days against the baseline on the checklist terms. Request indexing after the push.

## 11 Dec 2026: leaving-webflow-2026

- **Baseline (9 Sep to 8 Dec 2026):** 1 click, 648 impressions, average position 12.0. Submitted and indexed, last crawled 22 Oct. Top queries: "webflow migration cost 2026" (76 impressions, position 13.3), "is webflow enterprise-ready enough to replace a legacy dxp?" (11, 6.8), "is webflow still relevant in 2026" (10, 10.0), "what's included in a professional webflow migration vs in-house?" (7, 5.3), "when should i migrate off webflow?" (6, 6.7).
- **Overlap:** "webflow migration cost" was split across leaving-webflow, webflow-true-cost and webflow-migration-cost, and none of them ranked well. That query now belongs to webflow-migration-cost, and this page only links to it.
- **Changes:**
  - Short answer moved under the H1, with the pitch taken out of it. The Reddit quotes moved into the pricing and outage sections.
  - Headings renamed to match searches, for example "Can you export your Webflow code?" and "Webflow alternatives: where to move next". The "Practical Conclusion" section was cut.
  - Ecommerce prices re-dated to 5 Dec, matching spec-facts. The deprecation section was shortened and now links to the User Accounts sunset post.
  - The Framer, AI-code and headless paragraphs became one paragraph labelled as our view. The no-guarantee repeats were cut. The SEO section links to the 123-URL test.
  - Takeaway 1 is fixed: the legacy Editor was removed on 4 Aug. "webflow migration cost" was dropped from the keywords.
  - FAQs: "still relevant", "enterprise vs DXP" and "professional vs in-house" added. The cost answer is now 2 sentences and points to the cost guide. The SEO answer is labelled as our view, the timeline answer no longer says "weeks rather than months", and the Vercel FAQ was removed. That leaves 9 FAQs, and all 9 match the schema.
  - dateModified and lastModified set to 11 Dec.
- **Added the same day:** a count of Webflow's status history (41 incidents in 12 months, 14 on hosted sites, 5 of them major; dataset in docs/research/datasets/webflow-status-2026-12). readTime set to 14 min.
- **tothbot second pass (11 Dec):** the outage line now says the 5 major incidents are among the 14 on hosted sites, and that "major" is Webflow's label. It also counts the 5 form-email incidents. Premium price dated "read December 5, 2026". "In our view" added to the timeline line. The "Webflow is finished" box was cut. All 9 FAQs match the server HTML. Judge over 90 days on "webflow alternatives", "leaving webflow" and the new FAQ queries, not "webflow migration cost".
- **Not done:** no paid code-export test.
- **Check back:** 25 Dec and 8 Jan 2027, then 90 days against this baseline. Request indexing after the push.

## 11 Dec 2026: wordpress-ai-security-risk-2026

- **Baseline (12 Sep to 10 Dec 2026):** 2 clicks, 543 impressions, average position 9.2. Submitted and indexed, last crawled 8 Dec. Most impressions come from anonymised queries. The named ones: "wordpressaiplugin" (7 impressions, position 16.9), "is it safe to connect ai to wordpress" (3, 10.7), "how to secure wordpress when using ai automation" (2, 24), "wordpress ai privacy" (2, 13). US volumes: wordpress ai 880, ai wordpress 720, wordpress ai plugin 110. No data for "is wordpress ai safe" or "wordpress mcp".
- **Fresh data:** the AI Engine records were two months old. A recheck on 11 Dec found version 4.0.0 (10 Dec) and 15 new advisories between 9 Oct and 5 Dec, all fixed by 3.9.8. Dataset: docs/research/datasets/ai-engine-advisories-2026-12.
- **Changes:**
  - Title and H1 are now "Is it safe to connect AI to WordPress?", with the answer first and the advisory count in the opening.
  - The warning box was rewritten with the 11 Dec figures, and the recheck date updated.
  - FAQs: "Is WordPress AI safe to use?" became "Is it safe to connect AI to WordPress?", now answered first with the count. Added "What is the latest AI Engine vulnerability?" and "Does connecting AI to WordPress send my content to the AI provider?". All 7 match the schema.
  - dateModified and lastModified set to 11 Dec.
- **tothbot pass (11 Dec):** the CVSS 8.8 flaw is now named as the cross-site request forgery item. The July table says all five are fixed in 3.6.2 or earlier and links the new dataset. The 5 Dec advisories are confirmed fixed in 3.9.6 and 3.9.8 (from the feed's "fixed in" versions). The Anthropic core note now says the fixes are in 7.1.4 and later (7.1.5 on 18 Nov, 7.2 on 8 Dec). The mid-page migration links are cut to one guide link, leaving one CTA, after the FAQ. Search Console shows no overlap with the plugin-security posts on AI queries. All 7 FAQs match the server HTML. Judge on "is it safe to connect ai to wordpress" and the privacy queries.
- **Check back:** 25 Dec and 8 Jan 2027, then 90 days against this baseline. Request indexing after the push.

## 11 Dec 2026: squarespace-migration-cost

- **Baseline (12 Sep to 10 Dec 2026):** 0 clicks, 221 impressions, average position 9.0. Submitted and indexed, last crawled 27 Sep. Named queries: "how much do migration services cost to move from squarespace to a visual no-code builder?" (27 impressions, position 6.1; website-migration-cost-2026 also shows for it at 2.4), "squarespace enterprise migration" (17, 18), "squarespace price increase" (3, 19.7). US volumes: squarespace to shopify 320, transfer squarespace to wordpress 260, export squarespace website 170, squarespace price increase 140, squarespace to wordpress 110.
- **Changes:**
  - The H1 is now the question, answered first with our published tiers. What doesn't export explains why sites move up a tier. The duplicate tiers box was cut.
  - The numbered, writer-style headings were renamed as questions and statements a reader searches for.
  - New section "Moving to WordPress, Shopify or custom code", from three dated Squarespace sources already in spec-facts: the export scope, the product CSV limits, and the Commerce APIs (no content API).
  - **Refund line corrected.** It said 10 to 12 business days. It now uses the standard line: 100% refund of fees paid for signed scope not delivered, started within 4 to 5 business days.
  - Cut a repeated no-guarantee sentence and a duplicated closing paragraph. The header date line was made accurate.
  - FAQs: the cost answer now gives the tiers plus what doesn't export, and the timeline answer no longer claims "three to eight weeks". The PageSpeed FAQ (off-intent) was replaced with "How do I move from Squarespace to Shopify?", and the export question was renamed for the export searches. All 9 match the schema.
  - dateModified and lastModified set to 11 Dec.
- **Check back:** 25 Dec and 8 Jan 2027, then 90 days. Request indexing after the push.

## 11 Dec 2026: best-website-builder-for-gohighlevel-agencies

- **Baseline (GSC, 11 Sep to 10 Dec):** 325 impressions, 1 click, position 11.3. Submitted and indexed, last crawled 31 Oct. Named queries are few: "pandacodegen.com alternatives" (38, 8.4), "gohighlevel server side tracking" (13, 73), long AI-style questions such as "gohighlevel's website builder feels limited for custom designs. what should agencies use instead?" (6, 9.2) and "how are white-label website builder licenses typically priced for agencies managing 50 client sites?" (1, 6).
- **Vendor recheck 11 Dec:** HighLevel $97 / $297 / $497 (the $497 card now reads "Founder"; the page is inconsistent on rebilling with markup), per-sub-account add-ons unchanged. Duda $52 Agency / $149 White Label billed yearly ($69 / $199 monthly), 4 sites on both. SiteSwan: Pro up to 100 sites, $5 per extra site, no free trial, and its FAQ says sites go offline at cancellation and can't be hosted elsewhere. Simvoly lists no reseller prices publicly. Webflow from spec-facts (5 Dec).
- **Changes:**
  - Answer-first opening: the HighLevel builder is the default, with three named reasons to move.
  - The Short Answer bullets became a captioned table: best for, price found, and what happens if you leave.
  - Writer-style headings became reader questions. Cut the repeated "don't assume / no platform-wide score" hedges and the pull quote.
  - All prices re-dated to 11 Dec. Removed the unverified Duda AWS/CloudFront line and the Simvoly "reseller discounts" claim. SiteSwan's exit terms are now quoted.
  - The Webflow uptime section now uses our 41-incident count (first-party dataset) in place of the generic advice.
  - FAQs: updated the cost, AI-builder, SEO, SaaS Mode and Webflow uptime answers. Added three from GSC queries: limited custom designs, cost for 50 client sites, and moving a SiteSwan site. 14 FAQs, all matching the schema.
  - dateModified and lastModified set to 11 Dec.
- **Check back:** 25 Dec and 8 Jan 2027, then 90 days. Request indexing after the push.
- **Tothbot round 1 (same day, before push):**
  - Added two first-party tables. "What 50 client sites cost on each option" uses published list prices only, with "ask for a quote" wherever no price is public (Duda's extra-site price isn't shown). "What happens to client sites when you leave" quotes each vendor's own terms: HighLevel ToS (June 2026) and the Snapshot article, Simvoly white-label terms (1 Dec 2026), Duda terms (Sept 2026), the SiteSwan FAQ, and Webflow code export (20 Oct).
  - Cut the thin checklist sections, the duplicate speed and SSR checks, the generic 3-year inputs table, and the middle 90+ pitch. Dates are now labelled per vendor. The verdict is labelled "in our view".
  - FAQs: 14 became 12. Merged SEO with speed (now with Google's Core Web Vitals thresholds) and white-label with SaaS Mode, shortened the first answer, and replaced the SiteSwan FAQ with a general exit FAQ. All 12 match the schema. readTime 19 min.

## 11 Dec 2026: website-redesign-cost

- **Baseline (GSC, 11 Sep to 10 Dec):** 153 impressions, 0 clicks, position 11.1. Submitted and indexed, last crawled 4 Sep. Google prefers this post for redesign queries: 44 redesign/revamp/refresh impressions, against 23 for website-rebuild-cost-2026. Top queries: "how much does a full-stack platform redesign typically cost" (16, 9.1), "website redesign total" (7, 22.6), "how do you scope a website redesign project" (6, 11.2), "is $1500 a good price for a website?" (1, 6).
- **Data check:** the Upwork and Fiverr samples have no redesign listings, so there's no market data. Used our A Step Above Medical redirect test (123 URLs, 48 with clicks, all one hop) for the URL-map cost, in place of the unsupported "thousands of URLs" line.
- **Changes:**
  - The H1 is now the question, with the answer first: tiers, what moves the price, and when it's a rebuild instead.
  - Short answer rewritten: update vs redesign vs rebuild, plus the redirect line.
  - Cut the "no market-wide bands" hedge box.
  - Headings are now reader questions. Fixed the "six items" count (it's seven).
  - Refund line corrected to the standard wording. Shortened the performance box.
  - FAQs: rewrote the how-often, payment, starting-price and redesign-vs-rebuild answers. Added three from GSC queries: is $1,500 a good price, full-stack platform redesign cost, how to scope a redesign. 12 FAQs, all matching the schema.
  - Title, description and dates set to 11 Dec.
- **Check back:** 25 Dec and 8 Jan 2027, then 90 days. Request indexing after the push.

## 12 Dec 2026: webflow-migration-cost (batch 2, post 8)

- **Baseline (12 Sep to 10 Dec 2026):** 0 clicks, 160 impressions, average position 15.4. Submitted and indexed, last crawled 24 Oct. Most queries are about moving TO Webflow: "wordpress to webflow migration cost" (17, 23.6), "webflow migration cost for enterprise websites" (15, 11.5), "what does it cost to migrate from softr to webflow?" (4, 3.3), "what's the price to migrate a website to webflow?" (2, 1.0). Ambiguous: "webflow migration cost 2026" (22, 25.8), "webflow migration cost" (17, 30.2).
- **tothbot (12 Dec):** cover both directions, with moving to Webflow as a short separate section; keep the partner table on webflow-true-cost and link to it; be honest that our work is moving off Webflow; title names both directions; one offer at the end; reread or label stale dates; cut the outage quotes.
- **Changes:** title "Webflow Migration Cost 2026: Moving to Webflow or Leaving It", H1 "Moving In or Moving Off", new description. Opening answers both directions (partner median $5,000, middle half $2,500 to $8,000, read 5 Dec; our tiers to leave). Outage quotes cut. New section "How much does it cost to move a site to Webflow?" from src/data/webflow-partner-prices.json, linking the pricing guide for the full table. Plan prices re-dated 5 Dec from spec-facts; Basic limits labelled as read 2 Aug; Team recheck date dropped (now 5 Dec). Terms block moved below the FAQs and sources, next to the closing offer. FAQs: cost answer covers both directions, hosting answer re-dated, added "How much does it cost to migrate a website to Webflow?" and "What do Webflow agencies charge?" (10 FAQs, 10/10 match the schema). dateModified and lastModified 12 Dec; readTime 19 min on both.
- **Check back:** 26 Dec and 9 Jan 2027, then 90 days against 160 impressions. Request indexing after the push.
- **tothbot round 2 (12 Dec):** date line now says the Enterprise listing, Basic limits and CMS import rules were last read 2 Aug and not rechecked. "Which move" cut to two sentences. Tier prices removed from the 50-to-100 paragraph, its FAQ and the enterprise line (kept in the opening, table and cost FAQ). "Webflow reorganizes this lineup" replaced with "Plan names and prices can change"; timeline FAQ labelled "In our view". Title tag already names both directions (changed 12 Dec). FAQs 10/10 match. Open: whether we also build in Webflow (asked the owner).

## 2026-12-12 top-custom-web-development-agencies-usa-2026

- Baseline (12 Sep to 10 Dec): 144 impressions, 0 clicks, position 9.0. Indexed, last crawled 6 Sep. Top query "pandacodegen.com alternatives" 21 impressions at 1.5; also "which web development agencies should I shortlist?" (1.0), headless WordPress + Next.js migrations (7.0), certified WordPress agency partner for a redesign (10.8), "web development agency alternative" (33.3), "upstatement alternatives" (9).
- Tothbot: one page, one job: honest US shortlist organised around "when to pick someone else, and who". Don't split into a separate alternatives page unless alternatives queries outgrow the shortlist ones.
- Changes: retitled "Top Custom Web Development Agencies USA (2026): Shortlist and Alternatives"; H1 adds "PandaCodeGen Alternatives"; two-sentence answer-first opening with disclosure directly beneath; new "When to pick someone else instead of PandaCodeGen" section (9 cases); WooCommerce quote, pull quote, short-answer box, icon cards, "No universal winner" box and the PandaCodeGen terms list cut; every competitor reread on its own site 12 Dec (Barrel via Shopify directory); Big Drop and Huemor removed (sites refused the check); Barrel headless claim removed (not in directory listing), Platinum tier added; WordPress VIP partner directory added as a source; FAQs 7 to 8 (added shortlist, PandaCodeGen alternatives, certified WordPress partner, headless WordPress/Next.js; dropped best agency, Next.js, review counts).
- Checks: FAQ schema 8/8, tsc clean apart from the other session's PricingDesign error, unicode guard clean, deslop hits only in unchanged text.
- Check back: 26 Dec and 9 Jan; judge over 90 days against 144 impressions on the alternatives and shortlist queries. Request indexing after deploy.

### 2026-12-12 website-redesign-cost, tothbot round 2

- 123-URL window dated exactly (1 Aug 2025 to 19 Oct 2026, the full Search Console list, under the 1,000-row export limit).
- Tier prices now in the table and one FAQ only; the intro keeps "from $1,500"; short answer, cost paragraph, variables, fixed-price answer and two FAQs point to the table.
- Opinions labelled: "most people want an update" (in our experience), "two-to-three year rule is a sales cycle" (in our view), "slightly higher quote is the smaller number" (in our experience).
- NN/g "one in seven": reread 12 Dec; Tim Neusesser, 30 Aug 2024, cites VWO; now dated on the page.
- FAQs 12 to 10: starting price merged with "is $1,500 a good price"; redesign/migration/rebuild merged with "cheaper to redesign or rebuild". Schema 10/10.
- "What our redesign quote includes" moved below FAQs and sources, before the closing offer.
- Internal links from how-much-does-a-website-cost and website-migration-cost-2026 already exist.

### 2026-12-12 top-custom-web-development-agencies-usa-2026, tothbot round 2

- Title tag "Top Custom Web Development Agencies USA (2026): Shortlist and Alternatives" and H1 "Custom Web Development Agencies in the USA, and PandaCodeGen Alternatives" both carry "alternatives"; logged 12 Dec.
- Company-page facts (Platinum tier, Fueled, screened developers) now name the page they come from; 160 hours, 500 developers and the since-1998/2001/2009 years removed. Pick-someone-else list keeps no company facts and no price.
- Rule added to the disclosure: facts only from each company's own pages, no rating or ranking.
- Remote line matches company-facts: team works remotely from Karachi in US Eastern business hours.
- Headless FAQ: negative claim now "we didn't find it on the homepages we read on 12 December".
- Directory-ranking and red-flag sections cut to one paragraph each, red flags link to website-developer-agency.
- "Where PandaCodeGen may fit" moved to the end, before the closing CTA. FAQ schema 8/8. About 2,500 words.
- After push: request indexing; judge over 90 days against 144 impressions; rerun the AI alternatives test on a stated date and report it as one test.


## 2026-12-13 meta-conversions-api-setup-cost (batch 2 #10, tothbot round 1)
- Baseline (12 Sep to 10 Dec): 186 impressions, 2 clicks, position 16.4. Indexed, last crawled 22 Nov. Top query "meta conversions api consultant" 13 at 20.5.
- Title and H1 lead with the hire question: "Meta Conversions API Setup: Consultant, DIY and Cost". Opening says what a consultant does, what you get, and that Meta's one-click setup has no setup fees.
- Meta facts reread 13 Dec on developers.facebook.com: one-click wording ("no code, configuration, or setup fees"), Gateway ("only cost ... cloud resource or partner fees", AWS EKS/ECS Express or GCP), dedup 48-hour window. The April 15 announcement quote couldn't be found and was removed. Stape Meta CAPI Gateway from $8 per pixel per month billed annually, read 13 Dec.
- Merged the two routes sections into one, added a short Gateway H2, kept one "no market range" line, collapsed worksheet + vendor questions + sign-off into one checklist, new H2 "What does a full tracking setup include?".
- Panda Patches screenshots demoted: the undated seven-day lift screenshot removed, the 19-of-36 figure and EMQ numbers kept in one labelled section, capture year stated as not visible.
- Tier sentence in one place (scoping section) plus the cost FAQ. Offer above the FAQs, CTA at the end. FAQs 6 to 6 rewritten: cost, consultant or DIY, is it free, is it worth it, consent, pixel alone. FAQ schema 6/6. About 2,470 words, from 4,066.
- Not done, needs Imran's OK (live tracking test rule): the dedup test in a Meta test dataset and the reconciliation table from the Panda Patches account.
- After push: request indexing; judge over 90 days against 186 impressions. Check back 27 Dec and 10 Jan.

## 2026-12-13 meta-conversions-api-setup-cost (tothbot round 2)
- Checklist names the four routes the same way as the routes list (one-click or partner, Gateway, server-side tagging, direct).
- 48-hour claim now quotes Meta's "Deduplicate Pixel and Server Events" page word for word, dated 13 Dec.
- Undated screenshots replaced by a dated Panda Patches table (Imran approved): 10 Nov to 9 Dec 2026, 149 paid orders, 149 Purchase events sent and accepted, 120 with _fbc/_fbp/UTM, 29 with none (pay links 18, staff-made 11), 38 with _fbc. 0 paid on own domain (Square/PayPal hosted pages); 17 reseller orders excluded. Read-only SELECTs on the orders table; method in the Panda Patches session's notes. Counts only.
- Tier sentence and cost FAQ checked: same wording, no contradiction. FAQ schema 6/6. About 2,620 words.
- Next refresh: dedup test on a separate Meta test dataset (Imran OK'd 13 Dec), and Events Manager's count for 10 Nov to 9 Dec.
- 13 Dec, tothbot on the table: added "about 19%", what "accepted" does and doesn't prove, all 10 website orders carried an identifier, a plain method note (no table or column names), and the 5 unpaid orders excluded. No date bump. Judge over 90 days.
- 13 Dec, tothbot round 3: 19.5% stated exactly; last column "No _fbc, _fbp or UTM" with a caption (founder-affiliated, one account, UTC, paid orders only, not "no customer data"); coverage sentence says identifier coverage, not match quality (EMQ not checked for these orders). After push: request indexing, judge over 90 days against 186 impressions on the consultant, free and worth-it queries.

## 14 Dec 2026: service pages, batch 1 (audit first, then changes)

Why: US search, 14 Nov to 11 Dec: all service pages together got 83 impressions; one blog post got 1,812. Buyer terms with real volume (seodata.dev, US, 14 Dec) point at service pages, not posts.

Audit findings:
- Buyer searches ("best next.js development agency", "headless commerce development services", redesign scoping) land on blog posts. Rule from now: one main term per page; where a post holds a buyer term, the service page takes a different one and the two link to each other.
- Cluster links already come from data (topical-map.ts, hubs.ts, service-guides.ts, TopicUpLink). The gaps were in the direction of the link, not the amount: WordPress "keep and fix" posts sent readers to the migration page, and anchors for Webflow, Wix, Squarespace and WooCommerce said "migration" for pages that also sell design and redesign.
- /services/wordpress was missing from the main menu.
- Canonicals, sitemap entries and redirects are clean. /services/sanity-development is a permanent redirect to CMS development.

Changes:
- Small business page (e64bb2ed): title "Small Business Website Design & Redesign | From $1,500", redesign row and FAQ, links from three posts. Baseline 13 Sep to 11 Dec: 58 impressions, 0 clicks, position 9.1.
- WordPress page: title "WordPress Speed Repair, Maintenance & Redesign"; speed repair (free audit, quoted to scope) and monthly care (from $500, takes outside sites) rows and FAQs. Owner confirmed both facts 14 Dec. Baseline: 14 impressions, position 7.8.
- WordPress migration page: the "Improve" route now links to the WordPress page. Baseline: 219 impressions, position 39.5.
- Training page: title "Class Registration & Booking System for Schools | From $10,000". Baseline: 5 impressions, position 49.4.
- TopicUpLink: six WordPress keep-and-fix posts now point at /services/wordpress; five budget and ownership posts get a "Related service" link to the small business page; anchors match what each page sells.
- Menu: "WordPress websites & care" (new) and "WordPress migration".
- Next.js shortlist (ac98f16f): Clutch column kept, wording only.

Not done, waiting on the owner: Webflow "agency" wording (evidence question), titles for the services index, ecommerce and backend pages (need each page's query list first), new pages (maintenance, redesign, nonprofit, Next.js development).

Check back: 12 Jan 2027, US clicks and impressions on /services/* and enquiries.

Later on 14 Dec:
- Webflow page title is now "Webflow Agency: Development, Redesign & Migration" (owner's call: a specialist partner can build, the founders stay the client's contact). Baseline 13 Sep to 11 Dec: 30 impressions, position 39.8.
- Website and operations system is "from $10,000" everywhere; the "$12,000 full package" line is removed (959c04de).
- Care plan: hosting is included when we host; on a client's own host, hosting is swapped for other work or the price is lowered (bd14b562).

## 14 Dec 2026: new service page, /services/website-maintenance

- Target: "website maintenance services" (about 2,900 a month) and "website maintenance plans" (about 720), seodata.dev, US. "Website maintenance cost" stays with /blog/website-monthly-running-cost, which now links to the page; the page lists that guide first.
- No baseline: the page is new. No page of ours was aimed at these terms; the plan was only described on /pricing and /services/ai-seo.
- Facts: the "Ongoing services" and "Hosting" entries in company-facts.ts, plus the owner's 14 Dec answers (outside sites accepted; hosting included only when we host; on a client's host, hosting is swapped for other work or the price is lowered).
- Proof: the 30 Nov 2026 report sent to A Step Above Medical (listings, search, Google Business Profile, security updates; 56 clicks 18 to 31 Aug, 685 clicks 1 to 28 Nov). Owner says the client approved these numbers. The page says the relaunch happened in the same period.
- Registered in: sitemap, main menu, services index, llms.txt, homepage markdown, markdown paths, service guides, TopicUpLink.
- Checks: FAQ schema 7 of 7 in the page text, canonical self-referencing, type check clean, link guard OK.
- Training page title put back to "Class Booking System for Training Schools". A 3 Dec note gives "class registration software" to the guide, and I had missed it.
- To do: tothbot round; a redacted sample report to download; request indexing after deploy.
- Later 14 Dec: owner confirmed every plan client gets a monthly written report, with extra tracking added when it's simple; stated on the page. The steps, paths and FAQ headings and intros are now written for this page (new optional pathIntro and faqIntro fields on the service template). The package and ownership sections stay as they are, by the owner's choice.

## 14 Dec 2026: two more new service pages, and the template wording

- /services/website-redesign: target "website redesign services" (about 8,100 a month, seodata.dev, US; a broad, crowded term). The cost search stays with /blog/website-redesign-cost and "small business website redesign" with the small business page. Proof: A Step Above Medical (rebuilt from WordPress, first-month bookings) and Ladies 4 Jesus.
- /services/nextjs-development: target "next.js development company" (about 390) and "next.js development agency" (about 140). The shortlist post keeps "best next.js agency" (72 impressions at position 7.9) and now links to this page.
- Both are registered in the sitemap, menu, services index, llms.txt, homepage markdown and service guides. Seven guides link to them through TopicUpLink's RELATED_SERVICE map.
- Template wording: the steps heading and intro, the paths intro, the FAQ heading and the FAQ intro are now written per page on all service pages (82aa623e). The stack sentence still follows the paths intro on build pages.
- Not built: nonprofit website design (needs the owner's answers on donation tools and proof). Titles for the services index, ecommerce and backend pages are unchanged; Search Console kept dropping the per-page query pull.
- Check back: 12 Jan 2027.

## 14 Dec 2026: nonprofit page, Payload CMS, and the tothbot round on two service pages

- /services/nonprofit-website-design: new. Target "nonprofit website design" (about 1,600 a month) and "web design for nonprofits" (about 1,000), seodata.dev, US. Owner's answers the same day: Ladies 4 Jesus is the one nonprofit client we can name; no donation build yet, so the page says we can add online giving through a provider and claims no past work; nonprofits get a reduced rate, extra training and small features at no charge when practical. No figure for the reduced rate and nothing about what a named client paid or got free. Registered in the sitemap, menu, services index, llms.txt, homepage markdown and service guides.
- Payload CMS: added to the CMS page (a details row), the Next.js page (stack FAQ) and the nonprofit page. Wording is limited to what Payload publishes (open source, MIT licence, runs inside the Next.js app; read 14 Dec 2026). No client deployment is claimed.
- Tothbot round, /services/website-redesign and /services/nextjs-development: the ad-spend note now follows the bookings figure, timelines say "typically", the redirect answer names Google's site move guide and its read date, the Next.js tiers use the names Starter, Growth and Scale, and the redesign price says the tiers are for a custom rebuild while an in-platform redesign is quoted to its own scope. Not changed: tothbot said $500 a month isn't on /pricing; it is.
- Titles for the three "page 1, no clicks" pages: Search Console (13 Sep to 11 Dec) shows the services index, ecommerce and backend pages appear only for our own name (107, 89 and 49 impressions). A title change wouldn't win clicks there. The ecommerce title now says "Ecommerce Website Design & Development" because "design" is the larger search (about 3,600 against 1,900).
- Untouched pages (medical, WooCommerce, Wix, Squarespace, custom engineering, AI SEO): their titles already match the largest term we found for each, so they stay.
- Check back: 12 Jan 2027.
- Sample monthly report: /resources/sample-monthly-website-report.pdf, linked from the maintenance page. A shortened copy of the 30 Nov A Step Above Medical report. Kept: the four headline figures, the period table and the section outline. Removed: contact names, listing links, account notes, address and profile findings, the search-by-search and page tables, and the security specifics. The HTML source is not in the repo.
- Sample monthly report: /resources/sample-monthly-website-report.html (noindex), linked from the maintenance page. A shortened copy of the 30 Nov A Step Above Medical report. Kept: the four headline figures, the period table and the section outline. Removed: contact names, listing links, account notes, address and profile findings, the search-by-search and page tables, and the security specifics. It is a web page because the repo ignores every PDF.

## 14 Dec 2026: shopify-headless, tothbot round

- Baseline (Search Console, before this edit): 380 impressions, 0 clicks, average position 25.4; "shopify oxygen hosting pricing" at position 10.
- Opening now gives the cost answer in two sentences. New section "Is Shopify Oxygen hosting free?" sits under the cost table. New table of each cost line with the date it was last read.
- Removed: "The 2026 decision in one view", the four-parts block, the Stocky paragraph, both mid-page boxes and the repeated app rule after the migration steps. "What changes" and "What can a theme not do" are folded into "Is headless Shopify worth it?". The offer and price now appear once, at the end.
- FAQs: the cost question now asks about the build; three added (cost factors, monthly cost after launch, cost against a theme); the Oxygen answer is shorter because the section holds the detail. Schema matches 11 of 11.
- Reread on 14 Dec 2026 from Shopify's own pages: Oxygen plans and limits, the Headless channel price, API versioning, and the Storefront API wording, now quoted: requests from real buyers "aren't subject to a fixed request-per-minute limit".
- Shopify plan prices: the automated read on 14 Dec showed lower figures, which was not the US view. The owner checked shopify.com/pricing in a US browser the same day: Basic $39 ($29 yearly), Grow $105 ($89), Advanced $399 ($359), Plus from $2,300. The stored prices were right; their read date is now 14 Dec.
- lastModified 2026-12-14. Request indexing after the push; judge over 90 days.

## 14 Dec 2026: nonprofit page, tothbot round

- Price: the page now says the published prices are before the nonprofit rate and the reduction shows as its own line in the quote. The cost and discount FAQs are merged; the freed slot answers what happens when the volunteer who runs the site leaves (written instructions plus a repeat walkthrough).
- Online giving: added that card details stay with the provider. The package section swaps its two business cards for nonprofit ones (events and volunteer sign-up, newsletter and online giving). The Payload sentence is off this page. The lead now says we'll tell you if the current site can be fixed for less.
- The Ladies 4 Jesus case study links to the page.
- Not changed: tothbot's "$500 a month isn't on /pricing" (it is); no "church website design" targeting; the title keeps the phrase first.
- Owner, 14 Dec: the reduced rate is given on the organization's word, no paperwork. Online giving stays as something we add; the page now says we've built Stripe and Square card payments before (case-study-facts.json) and a donation form uses the same setup.

## 14 Dec 2026: website redesign page, ChatGPT review

- Redirect wording: unchanged addresses are kept, changed ones are redirected; redirects, internal links and canonical tags are tested before launch (redesign, nonprofit and one other audience page that used the same sentence).
- Four FAQs added: revisions, a site another agency built, downtime during the redesign, domain and email. The page now has 11.
- The Wix and Squarespace pages link to the redesign page as their related service.
- Nonprofit page: PayPal added to the payments we've built (owner: on Panda Patches).
- Not changed: the title (the small business page owns "small business website redesign"); the 30 / 70 payment and refund lines, which match company-facts and the owner's refund wording; the shared package section, which is the owners' 21 Nov decision. A before-and-after comparison is not built; it needs old-site screenshots.
- Redesign price, one definition (owner asked, 14 Dec): the service page now matches /blog/website-redesign-cost. A redesign starts at $1,500, $3,500 or $5,000 by scope (page layouts, content, redirects), in place or rebuilt. "Quoted to scope" for an in-place redesign is gone from this page. The cost article is unchanged.
- Shared package section (all service pages that show it): the label is now "What your project can include", and it says a website starts at $1,500 and becomes a business system, from $10,000, when a client portal, bookings or payments are added.
- Redesign page, before and after: no old-site screenshots exist, and the owner says the look barely changed. The page now has a table of what changed on A Step Above Medical: look kept, WordPress to Next.js and Sanity, the team portal, phone speed 62 to 99, accessibility 82 to 100, Google clicks 56 to 685. Record: docs/research/datasets/asam-pagespeed-2026-12-13.json.
- Owner, 14 Dec: before the rebuild the school ran registration by hand (message, confirmation call, then a payment link). The table's registration row now says so.
- Same day: the hand-run registration story is also on the training page, and the case study table has an Accounting row (QuickBooks sync). The 21 Oct case study note says the team replied by email and the old site never collected phone numbers, so the wording is "replied, confirmed the place, sent a payment link" and no confirmation call is claimed.

## 14 Dec 2026: small business page, tothbot round

- Prices: Starter no longer says "moving your current site included" (the Growth tier carries the full move and redirect map). A redesign in place starts from the same prices as a new site, matching the redesign page and /blog/website-redesign-cost. WordPress builds stay quoted to scope (the page never said "WordPress, from $1,500").
- Platform facts dated: Wix export and domain transfer, Squarespace export (help centres, read October 2026; spec-facts wix-domain-transfer-rules, squarespace-export-scope; the Wix export point is sourced in /blog/wix-migration-cost).
- "Moved without downtime" replaced with what we do: change only the website's records at launch. Timelines say "typically". Redirect wording: addresses that change.
- Proof: the A Step Above Medical first-month bookings result, with the ad-spend note, added to the work intro.
- Removed the "What happens after launch?" FAQ, which repeated the support row. 9 FAQs.
- Not changed: tothbot's "$500 a month isn't on /pricing" (it is); the "Quoted in" strip is shared across pages. A nonprofit link can't sit in this page's plain-text fields; the menu and services index link to it.

## 14 Dec 2026: WordPress page and Next.js second round, tothbot

- WordPress: the client's "6x" quote is off this page (no definition, next to a measured 7 to 37). The work intro now says the three projects moved off WordPress and shows our redesign and migration work, with the ad-spend note. The hosting rule is stated once (care row). Price: a WordPress build or repair is quoted to scope; a custom site replacing WordPress starts at $1,500. Four generic FAQs removed (plugins, being technical, hosting and backups, timing with no timeline). Kinsta and Hostinger no longer named (no dated read). The package section swaps its portal and payments cards for speed repair and safe host moves.
- Next.js: the Payload answer now says when we'd pick it over Sanity (editor and data on your own hosting).
- Not changed: "$500 a month isn't on /pricing" (it is); the WordPress title (set 14 Dec to "WordPress Speed Repair, Maintenance & Redesign" for the speed and maintenance searches); llms.txt in every build (already stated in the AI SEO page's "Already in every build" row). No WordPress repair or care case study exists, so none is implied.
- Open: the WordPress.com export table on /services/wordpress-migration was read 8 Oct 2026; reread before its 60-day review.

## 14 Dec 2026: training page, tothbot round

- "Our one training-school build so far" stated in the work intro and FAQ. The Search Console disclaimer is kept once (the project caveat) and removed from the FAQ. "google Ads" capitalisation fixed by keeping the ad note as its own sentence. Price block opens "The booking system starts at $10,000"; a course website without booking from $1,500. AI-search setup in the $10,000 line matches company-facts. Migration FAQ: "where your current tool allows it". QuickBooks every 30 minutes is stated as this client's sync.
- Not changed, pending the owner: the client's "6x" quote. Imran approved it on 21 Nov in Dillon's exact words beside 7 to 37 with the ad note (SystemProof.tsx). It was removed from the WordPress page earlier today before that note was read.

## 14 Dec 2026: medical page, tothbot round; 6x decision

- Medical: the HIPAA answer now says we can scope one but haven't delivered a HIPAA project yet, and that compliance is shared. The BAA-providers question is merged into the cheapest-HIPAA answer, which names its source pages and read date. The clinician-review process is stated as our standard scope, with the clinician responsible for clinical accuracy. Google Business Profile work is listed and priced in the proposal. The cost answer says we haven't built a medical practice site at these prices yet. 13 FAQs.
- Not changed: the hero review is a separate client's, and the template labels it as such.
- Owner, 14 Dec: keep Dillon's "6x" quote as Imran approved it (21 Nov). Restored on the WordPress page; it stays on the training page.

## 14 Dec 2026: redesign page, tothbot second round

- Clicks row: September (153, 30 days, before launch) against 1 to 28 November (685, 28 days), labelled unpaid Google Search results. The earlier 18 to 31 Aug window was 14 days against 28. The maintenance page now uses the same pair.
- Scores labelled lab tests, not real-visitor data, with the note that the platform and code changed as well as the design. "The look" row says it was kept on purpose and the redesign here was the platform and booking.
- Package section: the portal and payments cards become "Your search listings kept" and "A free written check first". ServicePackage now takes the page slug.
- The offline and domain-and-email FAQs are merged. 10 FAQs.
- Not changed: "$500 isn't on /pricing" (it is); the "Quoted in" strip is shared.

## 14 Dec 2026: Wix page, tothbot round

- Cost FAQ timelines say "typically". The package section's portal and payments cards become "Your pages, posts and images moved" and "Your search listings kept" on the Wix and Squarespace pages.
- Not changed: "$500 isn't on /pricing" (it is); the "Quoted in" strip is shared. The portability register (67 quotes from 54 vendor pages, read 8 Oct 2026) is due a reread; flagged by the WordPress and Wix reviews.

## 14 Dec 2026: Squarespace page, tothbot round; 6x quote dated

- Dillon's "6x" now reads "in a message to us on 21 November 2026, his words rather than our count" on the training, WordPress, AI SEO and WordPress migration pages, and the homepage caption names him with the date. Source: the ASAM group chat, 21 Nov 2026, 1:30 am; owner confirms Dillon is happy to be quoted by name.
- Squarespace (owner's call, same day): no "we haven't published a Squarespace migration" line; the work intro says why businesses move off Squarespace instead. Timelines say "usually". The agency FAQ drops the reference calls and keeps the standard refund wording. Redirect wording: each address that changes. The existing caveat under Emblematic Studio stays.
- Not changed: "$500 isn't on /pricing" (it is); Squarespace plan prices and limits are in the portability register, due a reread.

## 14 Dec 2026: maintenance page, tothbot round

- The build-package section no longer shows on this page. Hosting rule stated in the details and its FAQ only. The lead says the plan is care plus content in one. Clicks labelled unpaid, with both window lengths and the relaunch between them. The project caveat is specific to the 30 Nov report instead of the 11 Nov screenshot note. Description now mentions the monthly report. The "after a build" FAQ no longer mentions post-launch support.
- Owner's answers, same day, now on the page: maintenance only is offered for less (no figure); month to month with 30 days' notice; support 9 to 5 US Eastern, urgent issues acknowledged within 1 hour, 4 hours outside those hours; a broken update is rolled back and fixed free; weekly backups, daily with automatic restore at extra charge; 2 developer hours cover small changes, more is quoted first, AI-search upkeep doesn't use them. Three FAQs added (contract, developer hours, broken update). 10 FAQs.
- Backups row now adds the providers' own backups, read 14 Dec 2026: Supabase Pro keeps 7 days of daily database backups (Storage objects not included; Free plan has none); Cloudflare D1 Time Travel restores up to 30 days on Workers Paid. Sources in the code comment.
- Maintenance cluster (tothbot hub-and-spoke note): the two WordPress security posts now link to /services/website-maintenance as their related service, so three posts point to it instead of one.

### 14 Dec 2026, /services/wordpress-migration (tothbot review)
- Removed the "What your project can include" package block; the page sells one move, not the whole system.
- Client heading now "Off WordPress. Fixed in weeks." and says MyCustomPatches is a quote-request site with no online checkout.
- Reddit section cut to one quote (the decade of plugins line), copy says one line from one thread.
- Refund line now the standard wording. Vercel Pro price carries its read month.
- Hero says what this service doesn't do: host-to-host moves and WordPress builds or fixes sit on /services/wordpress. Host FAQ fixed (stray colon) and says the same.
- FAQs merged from 15 to 11 (dropped plugin security, old addresses, simple WordPress site, repair or migrate; each covered by another answer or section). Timing FAQ says "typically". New description. FAQ schema 13/13 with ownership answers.

### 14 Dec 2026, /services/ecommerce (tothbot review)
- $8,139/month AI-attributed revenue now says revenue, not profit, how a sale counts (referrer or the customer's "How did you find us" answer), and links the method post /blog/ai-referral-revenue-2026. Figure and window unchanged (ai-monthly-revenue.json, June to October 2026).
- Design line added (category and product pages, variant selection, mobile path to checkout). Checkout FAQ no longer promises; it says the plan is built to keep orders working and is tested. Order-history FAQ names the route (Admin API or a migration app; admin CSV doesn't take orders). Timeline FAQ says "Typically".
- Dropped two FAQs already covered in the details (payment providers, tracking emails). New description.
- ServicePackage refund line now the standard wording on every page that shows it.
- Not acted on: "$500 not on /pricing" (it is); export table length and "Quoted in" position (shared layout); 8 Oct export rows wait for the portability reread.
- Store price rule (owner, 14 Dec): a Shopify or WooCommerce store on the platform's own checkout follows the website tiers; a custom checkout, customer portal or order system is a business system from $10,000. Added to the ecommerce price copy.

### 14 Dec 2026, /services/woocommerce (tothbot review)
- 973-store study now named (2025 University of Hamburg study; source in spec-facts hamburg-chatgpt-ecommerce). $8,139 line gets the same method and "not profit" wording as ecommerce.
- Stripe FAQ softened: cards stay in the same Stripe account and we check whether the new store can reuse them. "Late 2023" now "WooCommerce 8.2 (October 2023)", matching /blog/woocommerce-too-slow.
- Says what we do inside WooCommerce (checkout settings, plugin conflicts, order storage, theme weight, stores we didn't build); repairs quoted to scope after a free written check. Work section links the checkout timing test (/blog/woocommerce-too-slow#test-store).
- Store price rule applied to price copy and cost FAQ. Dropped three duplicate FAQs (rankings, subscriptions, do products move). New description. FAQ schema 13/13.

### 14 Dec 2026, /services/cms-development (tothbot review)
- Not acted on: tothbot's "say we haven't shipped Payload". Owner: Payload is one of our options and stays presented as one; the line came from our own brief.
- "Which CMS" FAQ now gives plain rules: keep WordPress if it does the job, Sanity for a hosted editor, Payload for open source inside your own Next.js app and database.
- A Step Above Medical booking numbers (7 to 37) moved out of the editor proof; the case study carries them.
- Sanity prices now come from spec-facts with each read month (Free December 2026, Growth October 2026), and the note says the Sanity project and billing are in the client's name. Links the Sanity versus WordPress post.
- $10,000 line kept in the price copy only (removed from the portal FAQ). Dropped the "includes an editor" FAQ, covered by the Sanity FAQ. New title "CMS Website Development: Sanity & Next.js" and description. FAQ schema 12/12.

### 14 Dec 2026, /services/custom-engineering (tothbot review)
- Four automation FAQs with the same closing sentence merged into one ("Which workflows can you automate?") with the Panda Patches tracking example; unused businessFeatures list removed (deadcode output unchanged).
- AI assistant FAQ now names our own proof: the site assistant runs on Claude and answers from our published service facts and FAQs. SaaS kept as offered, no "haven't built" line (owner rule, 14 Dec).
- HubSpot $1,500 onboarding fee cut (no dated source). ASAM 7 to 37 FAQ says website bookings only and the rise isn't credited to the build alone.
- Refund FAQ now standard wording; support stated once as 30 days on a business system. "Live booking test" now "live acceptance test" in price copy and CRM FAQ. Ownership FAQ is one plain sentence. Vercel Pro carries its read month.
- Links /blog/how-to-document-business-workflows. New description with "systems from $10,000". 16/16 FAQ schema.
- Standalone CRM price (owner, 14 Dec): a CRM, portal or staff tool without a new website is quoted to scope after a free written check, usually less than the $10,000 package. Added to price copy.
- Owner, 14 Dec: AI assistant and SaaS FAQs now name our own built work (site assistant on Claude, Website Cost Check app in Claude's and ChatGPT's directories, Panda Patches CRM). Work link now points to /tools/website-cost-check.

### 14 Dec 2026, /services/gohighlevel (tothbot review)
- Proof is now our own handoff test (8 Dec 2026, 60 runs per test: API median 0.73 s, tag 2.8 s, opportunity 6.8 s), linked to /blog/gohighlevel-keep-crm-replace-website#handoff-test. Northdeck kept as the custom-site example; negative caveat replaced with what every connection gets.
- Says we build outside the GHL builder. Webhook FAQ drops the undated "premium trigger" claim and adds the retry finding (5 tries over about 50 minutes) and how failures are caught.
- HighLevel prices now from spec-facts ($97 / $297 / $497), read date moved to 11 Dec 2026 to match the agencies post's reread (same values).
- Google AI FAQ reworded. Dropped three overlapping FAQs. New title and description. FAQ schema 12/12.
- Owner, 14 Dec: added 'We also work with GoHighLevel agencies on their clients' sites.'

### 14 Dec 2026, /services/ai-seo (tothbot review)
- Lead now opens with the AI SEO offer for small businesses with a working website; the "we built it" route comes second.
- Orbit Media stat carries its read month (spec orbit-media-ai-lead-rate). Monitoring stated as two agreed AI-search surfaces. Edit-access FAQ covers WordPress, Wix and Squarespace logins.
- Refund FAQ now the standard line applied to the month's agreed scope. Package section hidden on this page (build template text and build support terms).
- Dropped three overlapping FAQs (AEO vs GEO, setup included, $500 includes articles). New title and description. FAQ schema 14/14.
- Kept: 6x quote (owner confirmed Dillon's permission), the two labelled daily AI-impression readings (no window total in the owner-supplied screenshots).
- Owner, 14 Dec: tothbot / Steve Toth sentence cut. Terms: month to month, 30 days' notice, at least 3 months to judge results (scope FAQ and timing FAQ).

### 14 Dec 2026, /services/backend-development (tothbot review)
- Next.js FAQ now names our own proof: ASAM's staff portal runs on Next.js with Supabase (asam-portal package.json), Panda Patches CRM on React and Vite with Supabase. Negative "not a Next.js case" caveats removed.
- Backups stated (Supabase Pro daily, kept 7 days; restore tested before launch; care plan or client checks after), plus one line that a review isn't a security certificate and health or payment data needs its own compliance review.
- Price copy: live acceptance test; a portal or backend for an existing site is quoted to scope, usually less (owner rule, 14 Dec). Supabase Pro price from spec-facts with read month; links /blog/sanity-vs-supabase.
- Ownership FAQ: hosting may sit on our account, the database stays in the client's name. ASAM FAQ keeps the process change only, no booking numbers. Plugin list matches the case study.
- Dropped three FAQs (Supabase replaces backend, Supabase vs Sanity, backend in $1,500 site). Package section hidden here. New description. FAQ schema 10/10.

### 14 Dec 2026, /services/webflow (tothbot review)
- Not acted on: partner disclosure and "we haven't published a Webflow build" (owner rules: don't question white-label delivery; never write "haven't built"). Lead and title kept.
- Work section now leads with our own Webflow research (5 Dec 2026 partner directory read, 2,104 of 2,105 listings with a starting price; plan prices; export limits), linked to /blog/webflow-true-cost. Negative "did not begin on Webflow" lines removed.
- 16 November pricing transition now in the past tense (problem intro and cost note). Redesign quote: after a free written check, alongside the move price.
- Orbit stat cut from the Webflow AI FAQ. Dropped three overlapping FAQs (collections twice, animations, cost). New description. FAQ schema 11/11.

### 14 Dec 2026, new tool: /tools/shopify-speed-check
- A Shopify framing of the free audit: same scan, limits and lead flow (no new API route). Adds a comparison of the visitor's mobile score and LCP with the medians of the 44 stores we measured on 8 Dec 2026 (24 theme, 20 headless), read from the dataset summary through src/data/shopify-store-benchmark.ts. A /products/ URL compares with product pages, anything else with home pages.
- The same block shows on /free-audit when the scanned page is detected as Shopify.
- Linked from /services/ecommerce (cost links), /blog/shopify-store-speed-optimization (step 3) and the sitemap. FAQ schema 4/4.
- Checked: tsc, audit tests 62/62, unicode guard, link guard, page renders with the dataset medians. Not checked: a live scan in a browser (the API only accepts same-origin browser requests), so the comparison block itself has not been seen with real results.
- Connector research (primary sources read 14 Dec 2026): Claude directory lets a listed server change tools by deploying, with Anthropic notified of material changes (mcp-review@anthropic.com); ChatGPT scans the server daily and holds new tools until approved while the listing stays live. Both want first-party or authorised data, so the speed check stays on the website and the connector gets only our own price data.

### 14 Dec 2026, new tool: /tools/website-quote-check, the /tools hub, app schema
- Keyword check (seodata, US monthly, 14 Dec): website cost calculator / price calculator / cost estimator 590 each; web design cost calculator 210 to 320; website quote 320; free website audit 2,400 and website audit tool 2,400 (crowded); shopify page speed 70, shopify speed test 30; webflow pricing calculator 50; website migration cost 70 ("migration calculator" has no volume). The quote check is titled for "website cost calculator".
- /tools/website-quote-check: enter a quote (and page count) and see it beside 2,135 listed prices: 12 Upwork packages, 7 Fiverr and 5 Fiverr Pro gigs (read 1 Dec), 2,104 Webflow partner starting prices and the Clutch minimums of 7 Next.js agencies (read 5 Dec, our own profile left out, agencies not named). Shows our published starting price for the page count from the three /pricing plans. Runs in the browser, no form, nothing sent.
- Data: src/data/website-quote-markets.json, built by scripts/build_quote_markets.py from the public datasets; quoteCheck.test.mjs pins it to the CSVs and our prices to the pricing FAQ. Support counts here are "in at least one package" (9 of 24); the blog's 4 of 24 is "every package".
- /tools hub lists the six tools with what goes in, what comes out and the data behind each (CollectionPage + ItemList of WebApplication, FAQ 3/3). WebApplication schema added to the Shopify speed test, the quote check and /free-audit; breadcrumbs now pass through /tools.
- Linked from the footer (Free Tools), /blog/cheap-web-developer, the speed test page and the sitemap.
- Connector: new read-only tool compare_website_quote (same data, without our own prices), server version 1.1.0, listed on /tools/website-cost-check. On push: email mcp-review@anthropic.com about the added tool; ChatGPT picks it up on its daily scan and holds it until approved.
- Checked: tsc, cost-check tests 12/12, unicode guard, link guard, deadcode unchanged, pages render 200, FAQ schema 3/3 and 4/4. Not checked: the quote inputs in a browser, a production build, the connector tool through a real MCP client.
- Owner feedback after a browser look, 14 Dec: tool page headings stepped down (data-page="tool" rule in Restyled.module.css); the Shopify test no longer shows the platform and main-concern dropdowns; the quote check now has tap-to-pick amounts, a "who quoted you" dropdown that filters the listings and a site-size dropdown; both pages gained a three-step "how to use" section.
- Owner test on a real store, 14 Dec: the speed result came back "Unavailable" because the PageSpeed call was cut off at 20 s; now 45 s (route limit 60 s). Results now rank what to fix: four Lighthouse scores out of 100 with Google's good / needs work / poor bands, a "Fix these first for speed" list from the test's own failed audits (High before Medium), and our page checks labelled Fix first / Worth a look / Looks fine from the status they already had. Our own checks show no number: their scores are rough heuristics.
- Owner feedback, 14 Dec: quote check cards rewritten in plain English. Each card is headed "What <seller type> charge for a website", says in one sentence who those sellers are, and uses cheapest / most expensive / typical price. Page copy simplified; FAQ now 6 with two buyer questions added (freelancer cost on Upwork or Fiverr, Webflow agency cost). FAQ schema 6/6.

### 14 Dec 2026, migration calculator and two more connector tools
- /tools/website-migration-calculator: pick the current platform, enter pages, posts and products, tap what else the site does. Shows what has to move, the count of old links to redirect (pages + posts + products, stated as "at least") and the plan our published prices start it on, read from COMMERCIAL in company-facts.ts. No hours, no invented cost figures. Title targets "website migration cost" (70 a month). FAQ schema 4/4. In the hub, sitemap and linked from the quote check.
- Connector 1.2.0: get_pandacodegen_services_and_prices (SERVICES, COMMERCIAL and PROJECTS as published on /ai-info) and estimate_pandacodegen_project (same plan logic as the calculator). Both read-only. The enquiry tool is not built: it writes a lead, and testing it needs Imran's OK.
- Quote check: verdict is now one plain sentence ("$3,000 is too low for these sellers. All 7 start at a higher price."); how-to steps sit beside the tool on the quote check and the Shopify test.
- Checked: tsc, cost-check tests 13/13 (plan logic pinned to company-facts.ts), unicode and link guards, pages 200, both new connector tools answered on the local server. Not checked: the calculators clicked through in a browser, a production build, the tools through Claude or ChatGPT.

### 14 Dec 2026, new service page: /services/ai-automation, and CRM keyword targeting
- Keyword Planner (US, monthly, read 14 Dec via the Panda Patches Google Ads account): ai automation agency 4,400; ai customer service chatbot 4,400; chatbot for customer service 1,900; ai integration 1,600; ai chatbot for website 1,000; ai workflow automation 1,000; ai chatbot cost 880; ai automation services 720; ai automation consultant 720; ai consulting for small business 720; ai chatbot development services 590; ai integration services 590; ai agent development 590; ai chatbot for small business 480; custom ai solutions 480; ai chatbot development company 390; custom ai agents 390; custom ai chatbot 260; custom ai assistant 170; mcp server development 70. CRM builders: crm developer 320, crm development services 320, crm development company 210, custom crm development 140, hire crm developer 140.
- Search Console, 14 Sep to 12 Dec: no impressions for any CRM-builder or AI-automation query. /services/custom-engineering had 45 impressions, nearly all brand.
- No page on the site targeted chatbots, assistants or AI automation, so a new service page was added. Proof is only work already published: the site assistant on Claude, Website Cost Check in both app directories, the Panda Patches CRM paid-invoice automation and AI patch generator, A Step Above Medical's automatic emails. Price is "quoted to scope"; no new number. 9 FAQs (schema 9/9). Registered in nav, footer, services index, sitemap, OG, llms.txt, markdown paths and company facts (so /ai-info, the assistant and the connector mention it).
- Not on the page: a Panda Patches AI chatbot. The owner mentioned one; the repo has no facts about it yet.
- /services/custom-engineering title now "Custom CRM Development Services & Custom Software", description leads with custom CRM development.
- Checked: tsc, unicode and link guards, assistant, catalog and cost-check tests, markdown version 200, deadcode unchanged. Not checked: the page in a browser, a production build. Recheck Search Console for these queries around 11 Jan 2027.
- 14 Dec, later: owner said "we have our chatbot". Checked the Panda Patches store project: its Panda Assistant chatbot was taken off the live site on 19 Sep 2026 (docs/CHATBOT-PAUSED-2026-09-19.md there) and the store runs Tawk live chat, so it is not cited. Added the Panda Patches MCP server instead (public page pandapatches.com/mcp-server, 9 Dec 2026): live prices, design limits and delivery windows for AI assistants.

## 14 Dec 2026: WordPress developer phrases in blog links

- Keyword Planner (US, a month): "wordpress developer" 1,900, "wordpress website design" 1,900, "wordpress development services" 590. The service page title was changed earlier today to speed repair, maintenance and redesign, so these phrases had no home. Owner asked to use them on the WordPress blog posts.
- Link text to /services/wordpress changed in seven posts (no new claims, no lastModified bump): gohighlevel-vs-wordpress, wordpress-plugin-security-2026, how-to-fix-slow-wordpress (two links), wordpress-traffic-drop-speed, divi-theme-slow, elementor-kills-seo, wordpress-ai-security-risk-2026. The last one pointed its "repair" link at the migration page; it now points at /services/wordpress.
- /services/wordpress: one FAQ added, "Can I hire you as a WordPress developer for a site I already have?", built from facts already on the page.
- Checked: tsc, unicode guard, link guard. Not checked: pages in a browser. Recheck Search Console for these three phrases around 11 Jan 2027.

## 14 Dec 2026: long-tail phrases on service pages and in blog-to-service links

- Keyword Planner (US, a month): website developers for small business 1,900; web design for small businesses 1,900; website designers for small business 1,000; average cost of website design for small business 390; small business web design packages about 230; website redesign agency 390; answer engine optimization 2,900; seo services for small business 2,900; chatgpt seo 390; custom crm system 880; website migration services 480.
- New FAQs, all from facts already published: small business page (designers or developers, packages, average cost), redesign page (what to ask a redesign agency), AI SEO page (what AEO is, ChatGPT SEO, regular SEO plans), WordPress migration page (migration from other platforms). CRM page lead says "custom CRM system"; its eyebrow is now "Custom CRM & software development".
- Blog link box (TopicUpLink): the link text to the migration, ecommerce, CRM and AI SEO pages now uses the searched phrase in place of "how we scope a ...". Six more posts point at a service page (four at Next.js development, including nextjs-hosting-zero-cost with 11,454 impressions; one at redesign; one at AI SEO). Two more posts point at the small business page.
- Checked: tsc, unicode guard, link guard (96 posts), assistant and catalog tests, FAQ schema matches the page on all five service pages. Not checked: pages in a browser, a production build. Recheck Search Console around 11 Jan 2027.

## 14 Dec 2026: H1s matched to page titles

- Checked every service page's URL, title and H1 against its target phrase. Two H1s didn't match their titles: /services/custom-engineering said "Custom software development." under a title about custom CRM development, and /services/ecommerce left out "design". Now "Custom CRM development." and "Ecommerce website design and development."
- Search Console, 14 Sep to 12 Dec: /services/ecommerce showed only for our own name, so no ranking depends on its current wording.
- Open, owner's call: a separate /services/shopify page, and renaming /services/custom-engineering to a CRM address with a redirect.

## 14 Dec 2026: /services/shopify

- Keyword Planner (US, a month): shopify developer 2,400; shopify store setup 1,000; shopify development agency 390; shopify speed optimization 110. Shopify had only a section on /services/ecommerce, which showed in Search Console for our own name and nothing else. Owner chose a separate page over renaming the ecommerce page.
- The Shopify store we built can't be named (owner, 14 Dec: the client didn't allow it). The page says so in the work section and in one FAQ, shows MyCustomPatches and Panda Patches, and states that neither runs on Shopify. Other claims restate the ecommerce page and the published prices.
- Registered in the nav, footer, services index and groups, sitemap, OG cards, llms.txt and markdown paths. Seven Shopify posts now point their service link at the new page.
- Checked: tsc, unicode guard, link guard, deadcode unchanged, assistant and catalog tests, page and markdown version 200, FAQ schema 10 of 10. Not checked: the page in a browser, a production build. Owner to request indexing after the push.
- 14 Dec, later: owner asked for two lines off /services/shopify (the unnamed-client sentence and "neither runs on Shopify"). Work section now describes MyCustomPatches as what it is, a site moved from WordPress, and draws the link to Shopify work in one sentence. Panda Patches is no longer mentioned there. The FAQ "Have you built Shopify stores before?" became "What Shopify work do you take on?". The page doesn't call either project a Shopify build.
- 14 Dec, later: the Shopify page shared four blocks word for word with /services/ecommerce (store move, process, steps, running costs). Rewritten for Shopify from the same facts: /products/ and /collections/ addresses, preview theme, test orders, apps billed through Shopify or by card.
- ChatGPT comparison (owner's CSV, 196 URLs, 14 Dec): eight agencies have 12 to 45 service and audience pages; the live site has 15. With the six pages waiting to be pushed we'd have 21, inside the 18 to 21 it suggested. Its count can't see unpushed pages, so "build redesign, maintenance and Next.js pages" is already done locally.

## 14 Dec 2026: industries FAQ, last WordPress links, wider keyword check

- Small business page: one FAQ says the same website and system suit law firms, contractors, dentists, restaurants and real estate agents (owner's instruction). It claims the capability and cites the medical training school build; it doesn't claim work in those industries. No separate industry pages.
- Four WordPress posts that had no link to /services/wordpress now carry one in the link box (wordpress-migration-cost, wordpress-vs-custom-code-real-cost-3-years, wordpress-april-2026-evidence, cloudflare-emdash-wordpress-replacement). The other two already point at the Next.js page.
- Keyword Planner (US, a month), groups not checked before: technical seo services 1,900; church website design 480; web app development company 480; hire full stack developer 480; website copywriting services 390; saas development company 320; customer portal software 320; gohighlevel expert 210; squarespace expert 210; appointment booking website 210; api integration services 210; website audit services 210. Sanity, headless, Supabase, Meta CAPI and Stripe phrases are 20 a month or less.
- Landing page design services (480): owner offered the MN Plastic Surgery landing page as proof. Held: the 20 Nov memo records that engagement as stopped and refunded, not a client or reference, and the page shows patient photos. Needs the practice's OK before it's named.
- Checked: tsc, unicode and link guards, FAQ schema 13 of 13, 24 pages return 200 on the dev server.

## 14 Dec 2026: /services/landing-page-design

- Keyword Planner (US): "landing page design services" 480 a month. Owner confirmed the MN Plastic Surgery practice has not agreed to be shown, so it isn't named or pictured. The work shown is A Step Above Medical's course pages (book and pay online with Stripe), labelled as a full website.
- Price: a standalone landing page sits under the published Starter price; a single page on an existing site is quoted to scope. No new price invented.
- Registered in the nav, services index, sitemap, OG cards, llms.txt and markdown paths. Seven FAQs.
- Checked: tsc, unicode and link guards, deadcode unchanged, catalog tests, page 200, FAQ schema 7 of 7. Not checked: the page in a browser, a production build since this commit.
- 14 Dec, later: owner set the landing page price at $500 (one page on an existing site, the client's words, one form or booking link, test enquiry before launch). Ad tracking and copywriting from scratch are add-ons; a standalone landing page stays under Starter. Published on /services/landing-page-design (title, price, cost section, FAQ) and in company-facts.ts as a new "Landing page" price fact, which feeds /ai-info, llms.txt, the site assistant and the connector. "Minimum project size" now mentions it. Two service facts added (Shopify, Landing pages). Not added to the /pricing cards.
- Checked: tsc, unicode guard, cost-check, assistant and catalog tests, FAQ schema 7 of 7, /ai-info and llms.txt show the price, connector returns it.
- 14 Dec, later: /pricing shows the landing page as the first row of the starting points (from $500, text from the "Landing page" fact, link to the service page), and the "Your build" line names it.
- Checked after this change: tsc, unicode and link guards, deadcode unchanged, cost-check 13, audit-security 62, assistant 9, catalog 8, FAQ schema matches on /pricing and nine service pages, production build in the audit folder.
- 14 Dec, owner's browser review of /services/ai-automation: the section 02 heading ran to four lines beside a small paragraph. Heading shortened to "Still answering the same questions by hand?", and the paragraph beside section headings on service pages now scales from 17px to 20px on wide screens.
- 14 Dec, owner: the italic PT Serif accent inside Anton headlines "isn't going with the flow". Under Anton (every page in the condensed shell: home, services, pricing, tools, blog) the emphasised words now take the headline face and keep their rust colour. One rule in HeadingEmphasis.module.css; pages set in Zodiak keep the italic. Not checked in a browser by me.
- 14 Dec, owner's browser review: service page headlines wrapped to four lines on wide screens and left the right side empty. The hero headline's largest size drops from 6.6rem to 5rem so each of the two parts fits one line on most pages. Three long second lines shortened (redesign, nonprofit, training) and the CMS one. Seven pages had a highlight word that no longer appeared in the headline, so nothing was highlighted; each now names a phrase that is there. Not checked in a browser by me.

## 14 Dec 2026: service page hero images no longer repeat the work image

Seven service pages showed the same screenshot in the hero and in "See the work". Each hero now shows a different website, with a caption that says what it is. Work sections unchanged.

- shopify: Saforne storefront preview (client, design preview)
- ai-automation: Panda Patches CRM, orders by lead source (our own system; same system as the work image, different screen)
- squarespace: NorthDeck Group homepage (independent client)
- medical-website-design: medical practice concept, labelled as a concept and not a client project
- website-maintenance: Ladies 4 Jesus (client, moved from WordPress)
- landing-page-design: Emblematic Studio quote request page (client)
- website-redesign: MyCustomPatches process section (independent client, moved from WordPress)

Checks: tsc clean, unicode guard pass, all seven pages 200 with the new caption. Not checked: how the taller 1.6 ratio screenshots (NorthDeck, Emblematic) sit in the hero.

## 14 Dec 2026: installments on the pricing page, AI info and llms.txt

Owner: on projects from $5,000 we take a payment to start, a payment at launch and the rest in two or three monthly payments after launch. Same total, no interest, and it can be billed with the monthly plan. No client or client fee is named.

- New company fact "Installments" (feeds /ai-info, llms.txt, the assistant and the connector).
- New pricing FAQ "Can I pay for my website in monthly installments?", shown after "When do I pay?".
- Keyword Planner, US monthly: website payment plans 140, website financing 70, pay as you go website 50, pay monthly websites 30, website design monthly payments 20. Nearby and larger: website design cost 1,000, affordable website design 720, website subscription 390, affordable web design for small business 260, website design packages 140. The word "financing" is left out on purpose.
- Not stated on the page: who holds the code during the installment period. Owner has not decided; the homepage and pricing page still promise handover at launch.

Checks: tsc clean, unicode guard pass, pricing FAQ schema 10/10, assistant and catalog tests pass, /pricing, /ai-info and llms.txt show the text.
- 14 Dec, owner decision: on a payment plan the code and hosting project are handed over when the final payment is made; the site is live from launch and the domain, content and business data stay with the client throughout. Added to the Installments fact and the pricing FAQ. The handover-at-launch promise elsewhere applies to projects paid in full.
- 14 Dec, owners (Hassan and Imran): the payment plan is 30% to start, 20% before launch and the remaining 50% in up to six monthly payments after launch. Fact and pricing FAQ updated.
- 14 Dec: one line under the send button on the quote modal and the contact form: "Projects from $5,000 can be paid over up to six months. Same total, no interest.", linking to the pricing questions. Text only: no new field, nothing in the lead payload changes. tsc clean, unicode guard pass, lead payload test 6/6. Not checked in a browser by me; no live form test run.

## 15 Dec 2026: batch 3, post 1: saas-software-pricing-audit-2026 merged into build-vs-buy-software-2026-cost-comparison

- **Baseline, audit post (14 Sep to 12 Dec):** 219 impressions, 0 clicks, position 7.2. Almost all from AI-prompt-style queries; the only human query was "saas spend audit" (2 impressions, position 51). Crawled, currently not indexed (last crawl 9 Dec). Impressions stopped 14 Nov. That date falls inside Google's November core update (10 to 22 Nov); the link is an inference, not shown.
- **Baseline, build-vs-buy:** 2 impressions, 0 clicks. URL unknown to Google. The page is indexable, self-canonical and in the sitemap; it had four internal links.
- **Decision (owner, after the review):** merge, keep build-vs-buy, redirect the audit.
- **Survivor retargeted at "custom CRM vs off-the-shelf"** (Keyword Planner US: custom crm 880, custom crm system 880, build vs buy software 70). New title and H1 "Custom CRM vs Off-the-Shelf: A Full-Cost Test", answer-first opening on the CRM question, CRM section moved to the top.
- **Dataset:** docs/research/datasets/crm-list-prices-2026-12. HubSpot Sales Hub, Salesforce and HighLevel list prices read from the vendors' own pricing pages on 15 Dec 2026, with HubSpot's required onboarding fees ($1,500 Professional, $3,500 Enterprise). Pipedrive refused the request and Zoho's prices were not in the page text, so neither is used. First-year arithmetic for ten seats is labelled as arithmetic on list prices.
- **Moved in from the audit:** what to collect (twelve months of charges, renewal and notice dates, billed unit), what relies on a tool before you cancel, the realized-saving check.
- **Dropped:** the 2026 price-change table, the Shopify cancellation section, dormant-user and seasonality material, the audit FAQs.
- **Links:** post links to /services/custom-engineering as "custom CRM development"; the price tracker and the Shopify app bill post now point at the survivor; service guide titles renamed. Redirect is one hop, permanent.
- **FAQs:** 12 to 9, CRM question first. Schema 9/9.
- **Checkpoint findings:** Next Question: CRM price question answered with the table; "custom CRM cost" deserves its own post. Dealbreakers: onboarding fees and per-seat growth now stated; key-person risk stays in the scenarios. Entities: HubSpot Sales Hub, Salesforce Starter and Pro Suite, HighLevel named with plans. Fresh angle: billed unit (seat or account) decides how the bill grows. Similarity: one page for this intent now. SnippetBrain: opening cut from 86 to 63 words. Consensus: vendor prices are first-hand reads; no market claims added. Evidence: no number without a dated source. Deslop: three flagged phrases in the new text rewritten.
- **Not done:** our own CRM running costs (needs the Panda Patches bills); a check of who ranks for "custom crm vs off the shelf"; the Salesforce page text was cut off, so higher editions are not listed.
- **After push:** request indexing for the survivor. Judge over 90 days from 15 Dec. Check back 29 Dec and 12 Jan.
- 15 Dec, review round 2 on the merged post: a note that HubSpot's Starter shows $7 and $20 without labelling the billing term, and that every listed price excludes add-ons, contacts and usage; HighLevel's $3,564 marked as the plan alone, with a link to our per-sub-account add-on list; a line saying a ten-user custom CRM isn't in the sums because it's priced only to a written scope; one heading now uses "build your own CRM"; the custom CRM service page lists the post in its guides. Search results for "custom CRM vs off-the-shelf CRM" on 15 Dec are held by CRM vendors (Nutshell, SugarCRM), Lovable, Dotsquares, Capterra and a dev.to post. Keyword Planner, US monthly: custom crm software 170, build your own crm 140, custom crm development 140, custom crm development cost 70, custom built crm 50, off the shelf vs custom software 40; the exact phrase has no data. Vendor price searches are large (hubspot pricing 8,100; gohighlevel pricing 5,400; salesforce pricing 2,900) and not a target for this page.

## 15 Dec 2026: shopify-slow-losing-sales (batch 3, post 2) retargeted to "Shopify sales declining"

- Baseline (15 Sep to 13 Dec): 53 impressions, 0 clicks, position 19.5. Indexed, last crawl 10 Oct. Queries: "shopify sales declining" 7 at 24, "shopify product sales decline" 5 at 24.8, A/B-testing low conversion variants 6, "why shopify growth slows" 2. No speed query reaches it.
- Volumes (seodata, project key, US): shopify conversion rate optimization 390 (not targeted, too broad), shopify conversion rate 260, average / improve shopify conversion rate 90 each, shopify no sales 70, shopify traffic but no sales 30. No data for the decline phrases.
- Decision (owner's outside review): retarget, no merge with the speed post, cut instead.
- Next question: added "why did my sales suddenly drop", "traffic but no sales", "A/B test a fix" as sections and FAQs. Left for other posts: speed fixes, headless.
- Dealbreakers: one offer kept at the end; Lighthouse target stated as a delivery target on named pages, no ranking or revenue promise.
- Entities: Conversion rate breakdown report and its four step names, Web Performance reports (LCP, INP, CLS, 75th percentile, page URL, page type, device filter), five attribution models with last non-direct click default. All reread on Shopify's help pages 15 Dec.
- Fresh angle: check measurement first, with the founder-affiliated Panda Patches count (149 paid orders, 149 sent, 10 Nov to 9 Dec) linked to its source section and labelled.
- Similarity: removed the headless, speed-mistakes, rebuild-signals and speed-quote sections that the speed and headless posts own; linked to them.
- Snippet paragraphs: opening and the first paragraph under each H2 lead with the answer.
- Fact check: payback sums recomputed (28 orders, $250, 9.6 months, -$131, $4,560). Example and worksheet moved from pounds to dollars (number formats and two labels only). No new third-party numbers. Uncited line about app uninstall leftovers went with its section.
- Cut: about 3,875 words to about 1,800. FAQs 6 to 6 (two speed ones and ROI out; sudden drop, traffic but no sales, A/B test in). SalesImpactAnimation component deleted (only this post used it).
- Checks: tsc clean, unicode guard 0, link guard OK, deadcode unchanged, FAQ schema 6/6, page 200, old merged URL 308 in one hop.
- Not done: anchor text in shopify-store-speed-optimization still says "where a slow Shopify store loses orders" (file has another agent's uncommitted changes).
- Check back: 29 Dec and 12 Jan. Request indexing after the push.
- Second review round (15 Dec): added a do-this-today test order line, "compare with the same weeks last year" and "if sales are declining slowly" subsections; Orders page named as the true count with the usual Shopify tracking causes; Panda Patches example reframed as the reconcile method, stated as not a Shopify store, window and counting rule added; attribution claim tied to Shopify's help page; payback cut to one paragraph; Lighthouse line removed from the offer. FAQs: slow decline and theme-or-app change in, slow-store cost out, A/B folded into the conversion rate answer. Checks rerun: tsc, unicode guard, link guard, FAQ schema 6/6.

## 15 Dec 2026: divi-theme-slow (batch 3, post 3) retitled to "Divi Speed Optimization" and rebuilt

- Baseline (15 Sep to 13 Dec): 1,608 impressions, 19 clicks, position 10.7. Last three weeks (23 Nov to 13 Dec): 189 impressions, 0 clicks, position 34.7. Week of 7 to 13 Dec: "divi speed optimization" 3 at 25, "divi performance" 3 at 19.7, "divi lento" 2 at 36. Indexed, last crawl 8 Dec.
- Daily view: position 7 to 10 until 14 Nov, fell from 15 Nov (inside the core update window), worse from 26 Nov. The fall began before the 30 Nov title change. Cause not proven.
- Queries (90 days): divi speed optimization 53, divi performance 22, divi cdn integration 16 (pos 9.1), divi 5 performance 13, divi speed 9. No "slow" query except "divi lento".
- Volumes (seodata, project key): speed up divi 20, divi vs elementor speed 20; no data for the rest.
- Search results for "divi speed optimization" (15 Dec): Elegant Themes' own guide, WP Rocket, WPMU DEV, FastPixel, Divi Life, DiviFlash, Divi Engine, DiviGear, WP Zone, one DEV post. Nearly all are settings walkthroughs.
- Owner approved a rewrite (this post was the standing exception to the checkpoint rewrite until today).
- Changes: new title and H1; opening answers "how to speed up Divi"; new settings table; new image, CDN and Safe Mode sections; Divi 5 section updated to 5.20.1 (update log read 15 Dec, release dated 5 Dec) and to the Migrator page's current wording on unsupported modules. Cut: how many sites use Divi, business cost, migration SEO list, fix-cost table (unsourced price ranges), the 14-toggle list and two quotes whose source page now redirects, the two-site and 30-site samples, the "Google's AI summary" line, the $1,500 line in the opening, the animation and quote. Agent-readability cut to two sentences and a link.
- Sources reread 15 Dec: Elegant Themes Divi 5 Theme Options, update log, Migrator page, slow-loading article (dated 21 Aug 2025), Divi 5 launch guide (18 Sep 2026), display-issues article (8 Jul 2026). The old Divi 4 performance documentation URL now redirects to the help centre home.
- FAQs 12 to 11: added speed up, CDN, images; removed how many sites, migration time, "Divi 5 by itself", rankings after migration.
- Not done: the controlled per-setting test the outside review asked for. Divi is a paid download and the owner has no membership. Add it if a licence is bought.
- Checks: tsc clean, unicode guard, link guard, FAQ schema, page 200 (see commit).
- Check back: 12 Jan (28 days) and 15 Mar (90 days), against position 34.7. Request indexing after the push.
- First-party scan added the same day (15 Dec): 37 live Divi home pages from Elegant Themes' public showcase posts (2019 to 2021), one mobile PageSpeed Insights run each, Lighthouse 13.8.0. 32 on Divi 4, 4 on Divi 5; lab LCP within 2.5 s on 5; CLS 0.1 or lower on 17; image savings of 100 KiB or more on 22; median score 55, six at 90 or higher (five of them Divi 4). Script and rows by ID in docs/research/datasets/divi-live-sites-2026-12/; the ID-to-domain list is kept outside the repo. One of 38 rows returned no result and is excluded. The render-blocking columns were not used on the page (counts not checked). This is a scan of other sites, not the per-setting test, which still needs a Divi licence.
- Final review fixes (15 Dec): scan section moved below the PageSpeed report table; Divi 4 line replaced with "this sample can't compare the versions"; selection-bias and same-design limits added; lab LCP labelled as a simulated slow phone; direct links to the rows and the script; "what it means" softened; Medium threshold tied to the launch guide; read time 10 min. Left for the owner: the page ends with two offers (the help block and the shared move offer added 22 Nov).

## 15 Dec 2026: agentic-browsing-pagespeed-score (batch 3, post 4: trim after the owner's outside review)

- Baseline (Search Console, 15 Sep to 13 Dec): 384 impressions, 0 clicks, position 13.5. Last three weeks: 63 impressions, position 45.7. Indexed, last crawl 2 Dec. Top queries: lighthouse agentic browsing 10 (9.1), agentic browsing score 7 (6.1), agentic browsing lighthouse 6 (9.7), lighthouse agentic browsing scoring 4 (8.8). Keyword tool (seodata, project key): no volume data for the eight phrases tried.
- Search results for "lighthouse agentic browsing score" (15 Dec): every result was Chrome's own documentation.
- Changes: a trim, not a rewrite. Title and H1 now match and lead with "Lighthouse": "Lighthouse Agentic Browsing Score: What 0 of 3 Means and How to Fix It" (70 characters, so search results will cut the end). Body 4,364 to 2,611 words in the source, FAQs not counted. Cut: "does it lead to sales", "why fix this first" (its 30-site table moved under the three checks), "the bottom line", the About box with the $1,500 line, the "thirty-eight" aside, the 0.906 figure from the August run (raw output not kept), the Quick Answer boxes, the quote. Merged: "what the standard says" and "who reads the tree" into one section; "is it worth fixing" into the first section. WebMCP and llms.txt shortened, with links to the llms.txt guide and the glossary. One offer at the end.
- Facts rechecked 15 Dec: PageSpeed Insights runs Lighthouse 13.8.0; the category config on the main branch (13.8.0) has the same seven audits, all weight 1, shown as a fraction; agent-accessibility-tree.js still lists 33 rules with a binary score; Chrome's scoring page still says Chrome 150 or later and the WebMCP origin trial, and doesn't mention ARD. pandacodegen.com and astepabovemed.com home pages rerun through the API: both 3/3, four WebMCP and ARD audits not applicable.
- Corrected: heading-order is not among the 33 rules, so "headings in order" was removed from the fix text and from one FAQ answer.
- Not rerun: the 30-site sample (30 Nov, Lighthouse 13.6.0). The page says so. ard-schema.js was last read 30 Nov; the OpenAI and W3C pages 31 Jul.
- FAQs 14 to 9: removed page builder, crawler vs agentic browser, ready for AI agents, cost to fix, build WebMCP now. Two answers updated to 13.8.0.
- Read time 13 min on the page and the card (they disagreed before: 9 and 18).
- Checks: tsc clean, unicode guard, link guard, deadcode unchanged, FAQ schema 9/9, page 200, deslop scan.
- Check back: 29 Dec and 12 Jan, against position 45.7 for the last three weeks. Request indexing after the push.
- Second-look fixes (15 Dec): title and H1 shortened to "Lighthouse Agentic Browsing Score: 0 of 3 Explained" (51 characters); "scored for most sites" wording with the 15 December read named; the 30 November date now sits only by the table and the llms.txt check; the client rerun is labelled as our own API check with no screenshot; the second "book a call" line removed; WebMCP and llms.txt FAQ answers cut to two sentences.
- OpenAI source removed (15 Dec): the help-centre URL we cited on 31 July now shows an article about ChatGPT Atlas being retired and says nothing about ARIA. The Atlas sentence, the reference and the schema citation came out; the paragraph now rests on the Lighthouse audit itself.
- Link added from /blog/what-is-llms-txt (its "agentic browsing guide" mention was plain text). Not added to the AI SEO service page's guide list: that list is at its limit of 7, so one guide would have to be swapped out. Left for the owner.
- divi-theme-slow (15 Dec, owner agreed): the "Need help with your Divi website?" block removed so the page ends with one offer, the shared move offer. The link to the WordPress service page stays as one sentence.
- Service guide lists (15 Dec, owner agreed): the agentic browsing post replaced "How website speed affects SEO" on the AI SEO page (list stays at 7). The speed post moved to the WordPress page list (now 6), since the AI SEO page was its only service-page link.

## 15 Dec 2026: aeo-web-performance-glossary (batch 3, post 5: kept as a glossary, trimmed and retitled)

- Baseline (Search Console, 15 Sep to 13 Dec): 193 impressions, 0 clicks, position 9.1. Last three weeks: 8 impressions, position 39.4. Indexed, last crawl 21 Nov. One real query: "aeo glossary of terms every seo should know" (66 impressions, position 7.5). Keyword tool (seodata, project key): seo terms 1,600; seo glossary 880; what is aeo 880; aeo meaning 390 (mixed meanings); ai overviews 33,100; zero click searches 720; what is ai search 140; geo vs aeo 40; no data for aeo glossary.
- Outside review's decision: keep, don't merge with the accessibility glossary, treat as a low-volume reference page that supports other pages through links.
- Changes: title and H1 now "AEO Glossary: 27 AI Search & Web Performance Terms" (year dropped: a glossary isn't searched by year). One-sentence AEO definition at the top plus a line on AEO's other meanings. Each card heading is now a question ("What is ...?"). Each card is a definition, a limit, and where useful one example and one link. Removed: every "Why it matters" and "Ask your agency" block (the questions moved to one closing list), "How This Should Be Billed", the $1,500 sentence, the three stat cards. Terms with their own posts (agentic browsing, llms.txt, Core Web Vitals, LCP, INP, CLS, 301) cut to two sentences and a link. Words on the page about 5,200 to about 2800.
- Structure: cards now render from the same text as the DefinedTerm structured data, so the two can't drift.
- Added one term: AI Overviews and AI Mode (sourced to Google's generative AI guide). Not added: zero-click, and citation versus mention (no primary source read).
- Sources reread 15 Dec: Google generative AI guide, JavaScript SEO basics, structured data guidelines, redirects, Core Web Vitals, helpful content; web.dev vitals, INP, CLS, TTFB; OpenAI bots page; Schema.org speakable; Next.js ISR. Wording corrected to match them: Core Web Vitals "align with what core ranking systems seek to reward" (was "used in ranking systems"); INP became a Core Web Vital "in 2024" (web.dev gives no month); a permanent redirect is "a signal" for the canonical (was "strong signal"); E-E-A-T "isn't a specific ranking factor"; Google says Search ignores llms.txt. The agentic browsing card now matches the 15 Dec agentic post. The OpenAI help-centre FAQ link was removed (that address now shows an unrelated article), with the "referral tagging" line that relied on it.
- FAQs 5 to 6: added "What does AEO mean?" and "What is AI search?", removed query fan-out (the card covers it); the other four rewritten shorter. The Lovable and v0 questions I flagged in the handoff belong to the Lovable post's own entry, not this one; that was my misreading.
- Links: accessibility glossary linked from the closing section (it already linked here); AI SEO service page already lists this post.
- Read time 12 min on the page and the card (was 24).
- Checks: tsc clean, unicode guard, link guard, deadcode unchanged, FAQ schema 6/6, page 200, 27 defined terms all with a card and a jump link (checked on the dev page; glossary_guard.py itself needs a production build and was not run).
- Check back: 12 Jan (28 days) and 15 Mar (90 days). Request indexing after the push.
- Second-look fixes (15 Dec): byline shortened; "other meanings" line cut to one plain sentence (the customs and clothing-company examples had no source); the llms.txt FAQ now quotes Google's own words; the CSR and SSR comparison boxes removed (they repeated the cards). Title, description and card all say 27.

## 15 Dec 2026 - copy audit fixes (owner approved)

- Tool links: webflow-true-cost now links the quote checker beside the partner price table; website-migration-cost-2026 links the migration calculator before "Go straight to your platform". No lastModified bump (one link each).
- Homepage and pricing FAQ say which payment split goes with which price (websites 30 / 70, systems 30 / 40 / 30).
- Service pages: "What the proposal resolves" and "From the work archive" labels removed; the press strip moved below the client project and review; Next.js and landing page openings reworded; "redirect map" in price lines became "redirects for your old addresses"; "acceptance checks" became "the tests you will use to approve the work".
- WordPress page: a redesign that stays on WordPress starts from $1,500 (owner, 15 Dec); new builds and repairs stay quoted to scope.
- Written-check form line changed (owner confirmed it matches the reply sent). Imran to be told before the push.
- Checks: tsc clean, unicode guard 0, link guard OK, deadcode unchanged, changed pages 200 locally. Live topic pages all 200 (the audit saw 500s on the local server only).
- WordPress price (owner, 15 Dec, second answer): a new or redesigned WordPress site starts from the same prices as a custom build ($1,500 for up to 7 pages); repairs and speed work stay quoted to scope. Changed on the WordPress page (label now "From $1,500"), services index, pricing page and FAQ, small business page, ai-info pages, llms.txt, company facts, the assistant instructions and the GoHighLevel vs WordPress post.
- WordPress price follow-up (15 Dec): the same wording now also in the quote checker, pricing page metadata and schema, the minimum-project fact, the homepage FAQ, and the French and German pricing text.
- Second review fixes (15 Dec): payment split beside the right offer on the training school and small business pages; the shared "becomes a business system" paragraph reworded on 14 service pages; services index label removed and the press strip moved below the service chooser; homepage shows one payment schedule per line; contact form budget split into $5,000 to $9,999 and $10,000 to $14,999 (old value still accepted; Cal.com form to be matched by hand). Tests pass, tsc clean, unicode guard 0.

## 2026-12-16 how-to-fix-slow-wordpress (batch 3, post 6)
- Baseline (GSC 16 Sep - 14 Dec): 148 impressions, 0 clicks, avg position 37.4; indexed, last crawl 30 Sep 2026. Top query "wordpress site slow how to fix" 71 impr (pos 41.4). No other URL of ours gets these queries (no cannibalization). Volumes (seodata, US): wordpress speed optimization 390, slow wordpress site 140, why is my wordpress site so slow 110, wordpress slow admin 70.
- Changed: title "Fix a Slow WordPress Website: Find the Cause, Then Fix It"; answer-first opening; new H2s "Why is my WordPress site so slow?", "Six fixes to try today", "Why the WordPress admin and editor are slow"; plain-language 8-step list; step 8 and the impact section cut down; duplicate builder bullet and Query Monitor repeats removed; free speed audit CTA; new admin FAQ; 4 new primary sources (Heartbeat API, WP 6.1 cache checks, Lighthouse TTFB audit, web.dev TTFB).
- Verified 16 Dec: WP optimization factors; Lighthouse 600 ms; Site Health 600 ms page cache threshold and persistent object cache check (WP 6.1); web.dev good TTFB 0.8 s; Heartbeat 15-120 s via an admin-ajax handler; Query Monitor 4.2.0 groups queries by component (exact panel name not confirmed, so not used).
- Not acted on: tothbot's "sitemap is the only path" (18 posts link in) and breadcrumb "Unnamed item" (schema names every item; Google check passes). Brand list kept (real products, described by category).
- Check back: 30 Dec and 13 Jan; then 30/60/90 days. Owner to request indexing after the push.

## 2026-12-16 saas-price-increases-2026-tracker (batch 4, post 1)
- Baseline (GSC 16 Sep - 14 Dec): 490 impressions, 0 clicks, avg position 11.6 (lifted by off-topic tool queries at pos 1-3); named queries at pos 18-52; indexed, last crawl 23 Nov. Volumes (seodata, US): saas price increase 50, saas price increases 30, saas annual price increase 30, average saas price increase 30 (CPC $26.72).
- Changed: title/H1 "Software Price Increases 2026: Microsoft 365, Webflow, Klaviyo"; answer-first intro with the Microsoft figures; table H2 now "How much did SaaS prices increase in 2026?" with the cross-vendor range (-35.9% to +38.9%) and "no published industry average"; Webflow rollout dates in the past tense; Webflow "before" source relabelled as the September 2022 prices; Klaviyo "not a 25% discount" wording; Webflow service link; usage-evidence list cut; FAQ answer with figures.
- Verified 16 Dec: Microsoft licensing page (July 1, renewal, $6-7, $12.50-14, Premium $22 unchanged); Klaviyo billing FAQ and discount example. Webflow help article returns 403 to automated reads (last checked 27 Nov); Webflow current prices from spec-facts (5 Dec). Microsoft plans page timed out (Copilot bundles not rechecked).
- Check back: 30 Dec, 13 Jan; judge by named queries, not average position.

## 2026-12-16 how-to-achieve-100-pagespeed (batch 4, post 2)
- Baseline (GSC 16 Sep - 14 Dec): 307 impressions, 0 clicks, avg position 18.9; indexed, last crawl 23 Nov 2026. Top query "analyze page speed" 22 impr (pos 12.1). Volumes (seodata, US): google pagespeed score 320 (CPC $23.20), analyze page speed 170, how to increase page speed score 0.
- Changed: title/H1 "Google PageSpeed Score: How to Check It and Reach 90+" (4 Oct title pilot ended; ledger no longer in the repo); answer-first opening; first H2s now "How to check your PageSpeed score", "What is a good PageSpeed score?" (with the Lighthouse 10 weights table), "Is 70 good enough?" (moved up, now with the CWV field thresholds), new "How to read a PageSpeed report: our own run". The June 20 screenshot was replaced by a dated PSI API table. Steps 2 and 4 duplicate text removed. Three FAQs rewritten; the SEO FAQ now uses Google's own page-experience wording. 2 sources added (PSI about, Search Central page experience).
- Our run (PSI API, 16 Dec, Lighthouse 13.8.0, 3 runs each, identical): mobile 99 (LCP 1.7 s, TBT 0 ms, CLS 0.02), desktop 100 (LCP 0.5 s, TBT 10 ms, CLS 0.005); no URL or origin field data.
- Verified 16 Dec: Lighthouse bands and v10 weights; score fluctuation causes; PSI 75th percentile over 28 days; good thresholds LCP 2.5 s, INP 200 ms, CLS 0.1; lab vs field may differ; Search Central "Core Web Vitals are used by our ranking systems" and "doesn't guarantee ... rank at the top".
- Cannibalization: "page speed" queries go mostly to this post (76 impr, pos 21.5) and shopify-store-speed-optimization (555 impr, pos 40.7, Shopify-specific queries, a different intent); how-website-speed-affects-seo 27. No action. Internal links: 20+ posts already link in, including the three tothbot named. Font advice left as check-it-yourself steps.
- Check back: 30 Dec, 13 Jan.

## 2026-12-16 is-squarespace-bad-for-seo (batch 4, post 3)

- Baseline (GSC 16 Sep to 14 Dec 2026): 228 impressions, 0 clicks, position 15.2. Indexed, last crawl 9 Nov 2026.
- Top queries: "is squarespace bad for seo" 34 (pos 20.5) and with "?" 34 (pos 9.0); "migration seo squarespace" 15 (32.1); "is squarespace good for seo" 13 (15.8); "squarespace seo problems" 9 (26.6); "squarespace seo audit" 7 (24.7); "squarespace seo performance 2026" 6 (14.8).
- Volumes (seodata, US): squarespace seo 2,400; is squarespace good for seo 90; is squarespace bad for seo 50; squarespace seo problems 10; squarespace seo audit 10.
- Cannibalization: no overlap (squarespace-too-slow 16 impressions, squarespace-migration-cost 1). Missing-words script: no gaps.
- Kept the question target; added "Squarespace SEO" to the front of the title. SERP for the head term not checked (no search API key in .env.local).
- Changes: answer-first "No." opening and meta description; Quick answer box; H2s renamed to match queries (Is Squarespace good for SEO, Squarespace SEO problems, Squarespace SEO audit, Squarespace SEO performance); new Migration SEO checklist section; merged the "real ceiling" box into the four limits; speed and page-weight sections compressed into one; accessibility cut to two sentences; traffic-plateau section removed (one link kept); new FAQ "Is Squarespace good for SEO?".
- Facts rechecked 16 Dec against vendor pages: URL mappings (400 KB, "around 2500" lines, top-to-bottom priority), SEO checklist 500 KB / 5 MB, six fixed schema types, Extensions on all plans, Map block one pin, blog URLs "always begin with the blog page URL slug", WebAIM 2026 table (Squarespace 33.0, Wix 33.3, WordPress 52.8, 2nd lowest of 9).
- Corrected: robots.txt "not editable" reworded to "only two documented checkboxes" (no doc says not editable); Business Information single-location claim removed (not found); Wix "SEO & GEO" dashboard name; Wix group redirects removed (not found), CSV import up to 500 at a time; Wix presets limited to store, booking, blog, event and portfolio pages.
- Check back 30 Dec, 13 Jan, then 60 and 90 days (14 Feb, 16 Mar 2027). Request indexing after deploy.

## 2026-12-16 sanity-vs-wordpress (batch 4, post 4)

- Baseline (GSC 16 Sep to 14 Dec 2026): 204 impressions, 0 clicks, position 19.7. Indexed, last crawl 11 Dec 2026. Judge on "sanity vs wordpress" (54 impressions, pos 25.3) and its variants; the 50 "pandacodegen.com alternatives" impressions (pos 6.7) distort the average.
- Volumes (seodata, US): sanity cms 2,400; sanity pricing 480; sanity cms pricing 390; sanity vs wordpress 40; sanity cms vs wordpress 0; wordpress vs sanity 0.
- Cannibalization ("sanity" queries by page): this post 99, nextjs-sanity-stack 28, sanity-vs-supabase 5. Separate jobs: this post is the choice, the stack guide is the build.
- Search results for "sanity vs wordpress" (US web search, 16 Dec): vendor and agency comparison articles (Sanity's own page, Pagepro x3, G2, Multidots, Seahawk and others). Format fits; no service pages near the top.
- Changes: title tag "Sanity vs WordPress (2026): Which Editor Fits Your Site?" (H1 kept); "main difference" opening with "Sanity CMS vs WordPress"; new at-a-glance table (hosting, upkeep, content structure, developer, cost); H2 "Sanity vs WordPress comparison: five editing tasks"; new "When is Sanity the better fit?" list; one link to /services/cms-development for agency searchers; Related resource line now points at /services/cms-development (was custom CRM); "Is Sanity free" FAQ no longer repeats the plan limits; all dates now December 2026.
- Facts rechecked 16 Dec: Sanity pricing (Free $0 forever, 20 seats, 2 public datasets, 10k documents, 1M API CDN requests, 100 GB, 3 days drafts, 2 roles; Growth $15/seat, 50 seats, 25k documents, private datasets, 90 days, 5 roles; Enterprise custom; add-ons monthly), Studio hosted or self-hosted, WordPress synced patterns, revisions, GPLv2. spec-facts sanity-free-plan and sanity-growth-price verifiedAt set to 2026-12-16.
- Corrected: "WordPress is free, open-source software" now "open-source software (GPLv2 or later)"; wordpress.org/about doesn't say free. Cost line now "no licence fee".
- Own claims kept: 63 Panda Patches posts and L4J nine content types / about sixty seconds / /studio match the case studies; three training sessions and "most clients come to move off WordPress" are from the owner's answers (note in stack-guides.ts, 8 Oct).
- Not done: related cards are chosen by the shared topical-map algorithm, left alone. Sanity pricing page and pandacodegen alternatives page are open decisions for the owner.
- Check back 30 Dec, 13 Jan, then 60 and 90 days (14 Feb, 16 Mar 2027). Request indexing after deploy.

## 2026-12-16 shopify-dawn-theme-slow (batch 4, post 5)

- Baseline (GSC 16 Sep to 14 Dec 2026): 171 impressions, 0 clicks, position 14.7. Indexed, last crawl 18 Nov 2026. Only one visible query ("dawn performance", 1 impression); about 170 impressions are hidden rare queries. Judge by impressions and position.
- Volumes (seodata, US): dawn theme 260; fastest shopify theme 70; shopify dawn theme slow, is dawn theme fast, dawn theme speed, shopify theme speed all 0 listed.
- Search results for "shopify dawn theme slow" (US web search, 16 Dec): mostly Shopify Community threads, shopify.dev performance docs, fastest-theme lists, and this post. Kept as a diagnosis post; not widened to "fastest Shopify theme".
- Changes: title tag "Shopify Dawn Theme Slow? Find the Cause"; answer-first opening naming the four causes plus Horizon; new "Why is my Dawn theme slow? Common symptoms" section in forum wording; new "Is Dawn fast?" section; Horizon paragraph rewritten; four evidence cards removed (kept the list); $1,500 line removed from the evidence section (pricing kept once, near the end); step 5 folded into step 3; "speed quote" checklist removed; duplicate shopify-slow-losing-sales link removed; new FAQ "Is Horizon faster than Dawn?" (test method, no numbers); links to shopify-store-speed-optimization and the PageSpeed guide.
- Facts rechecked 16 Dec: Dawn latest release 16.2.0 (16 Nov), repo active, README "HTML-first, JavaScript-only-as-needed", "first source available theme"; Horizon README "the flagship of a new generation of first party Shopify themes", theme blocks; Shopify CDN backed by Cloudflare, Brotli and gzip, HTTP/3, Early Hints; Web Performance report up to 36 hours delay, 90 days, new or private-mode stores may lack data; Theme Check AssetSizeJavaScript; prices match company-facts (1,500 / 3,500 / 5,000).
- Corrected: "16.0.0, August 10" now 16.2.0, November 16; "many new stores now start there" and "free theme family" removed (no Shopify page says so; tothbot's "Shopify now starts new stores on Horizon" not used for the same reason); "supported, not deprecated" now "still maintained" (no Shopify support statement found, releases show maintenance).
- Not sourced from Shopify docs: "uninstalling an app doesn't always remove its code" (kept as is, hedged). Owner to confirm: "In the production Dawn stores we have traced".
- Follow-up same day: new dataset docs/research/datasets/dawn-vs-horizon-stores (29 Dawn, 13 Horizon live stores, PSI mobile x3 medians). Added H2 "Is Horizon faster than Dawn? What we measured on 42 live stores" with the table; "production Dawn stores we have traced" replaced by the measured own vs third-party JavaScript split; Horizon FAQ now uses the numbers. Bing page export: this post 5 impressions, pos 4.6 (keywords export still to do).
- Check back 30 Dec, 13 Jan, then 60 and 90 days (14 Feb, 16 Mar 2027). Request indexing after deploy.

## 2026-12-16 is-wix-bad-for-seo (batch 4, post 6)

- Baseline (GSC 16 Sep to 14 Dec 2026): 163 impressions, 0 clicks, position 40.1. Indexed, last crawl 11 Dec 2026. Queries spread over problems / good / friendly / bad / robots.txt / hard / review at positions 25 to 71.
- Volumes (seodata, US): wix seo 2,400; is wix good for seo 320; why is wix so slow 140; is wix bad for seo 90; is wix seo friendly 20; wix seo problems 0; wix robots.txt 0.
- Google results (Serper, 16 Dec): Reddit r/SEO at 1 and 2, Quora 3-4, Tooltester, Seobility, YouTube, Website Builder Expert, Wix help. PAA: Are Wix sites bad for SEO, Why are people leaving Wix, Is Wix still good in 2026, most SEO friendly website builder.
- Bing: this post 1 impression; wix-too-slow 251 (pos 7.3). Speed stays on wix-too-slow.
- Changes: title tag "Is Wix Good for SEO? Real Problems and Limits (2026)"; H1 "Is Wix Bad for SEO? The Real Problems and Limits"; answer-first opening with good/friendly/problems; short answer box now "Is Wix SEO friendly?"; new first-party test of 58 live Wix sites replaces the two-page curl test; new "How to edit robots.txt on Wix" steps; URL section renamed "Wix SEO problems"; new PAA sections (Why are people leaving Wix, Is Wix still good in 2026, most SEO friendly website builder); multilingual paragraph and row cut; Squarespace section cut to two sentences; $1,500 line removed; sources trimmed (multilingual x2, Screaming Frog); FAQ "Is Wix bad" replaced by "Is Wix good" and new robots.txt FAQ.
- New dataset docs/research/datasets/wix-server-html (16 Dec): 58 of 59 live Wix homepages loaded without JavaScript; 58 title, 58 canonical, 48 H1, 52 with 100+ words; medians 435 words, 872 KB HTML, 56 scripts. Honest user agent, not Googlebot.
- Facts rechecked 16 Dec: blog prefix rules, 5,000 redirects, 500 per CSV, custom domain, homepage rule, group redirects, auto 301 on page slugs but not blog posts, 5 markups under 7,000 characters, 10 extra tags, robots.txt editor steps under SEO & GEO, llms.txt conditions, SSR and AI-crawler quotes, Velo quote, canonical/sitemap note, Site Speed 10 sessions. HTTP Archive Aug 2026 arithmetic rechecked (81.2%, 48.7%); Web Almanac 2025: Wix 74%, WordPress 45%.
- Corrected: "8,000 characters per page" removed (not on Wix's page); Site Speed "Wix Analytics for all browsers" now "Wix's own visitor data"; Screaming Frog "free up to 500 URLs" removed (site returned 403).
- Not rechecked: Mueller 2022 video quotes (YouTube transcript not readable); Web Almanac 1,634 KB / 1,615 KB quote read from a summary only.
- Check back 30 Dec, 13 Jan, then 60 and 90 days (14 Feb, 16 Mar 2027). Request indexing after deploy.
- 17 Dec, tothbot follow-up on the Horizon section: added score spread (middle half of stores), lab vs field contrast with the 2.5 s line, 2.4x / 1.6x third-party ratios, denominators and timeout reason, own vs third-party definition, PSI settings, "largest element", "directional" wording; "three of the four layers travel with the store" softened to apps, media and content staying with the store.
- 17 Dec, tothbot follow-up part 2: Dawn table shows own JS for product pages (559 vs 610 KB); one line that Horizon was heavier yet faster in the lab; table header labelled our sample, December 2026; FAQ says different stores, not one store on both themes.
- 17 Dec, is-wix-bad-for-seo follow-up: short answer now "Wix serves crawlable HTML" (title and canonical are Wix defaults, so a platform result); H1 claim replaced by the inspection (8 of 10 no-H1 homepages used H2 to H6 only, 2 near-empty image pages, "likely" a heading-level choice); 6 under-100-word pages described as image-led; Source and method paragraph (59 found via search, 58 loaded, W49 HTTP error, honest UA, what was counted, survivorship limit); FAQ reworded; README limits updated.

## 2026-12-17 payload-cms-pricing (new post)

- Why: "payload cms pricing" 210/mo US, CPC $14.89 (seodata, 17 Dec); "payload cloud" 90, "payload pricing" 40. No Payload post before; GSC had 3 Payload impressions in 90 days. SERP top 10: Payload's own pages, Reddit "is payload cms still free?", G2, three agency blogs, no PAA. Chosen over a "pandacodegen.com alternatives" page (0 volume; Google reads it as "codegen"; already answered at position 1-2 by the Pagepro alternatives and shortlist posts).
- First-hand: our Payload 3 demo built for a proposal (prospect, unnamed): Vercel Pro team, Neon Free via Vercel Marketplace (US East), SQLite locally, migrations only, no uploads, Claude API billed separately. Owner confirmed Vercel Pro and Neon Free on 17 Dec.
- Facts read 17 Dec, added to spec-facts: payload-license, payload-figma, payload-enterprise, payload-cloud-status (pricing page 404, Cloud not named on home/get-started/enterprise), payload-cloud-launch (3 Apr 2023, out of beta 5 Jul 2023), payload-deploy-options, payload-database-adapters (MongoDB, Postgres, SQLite; D1 not listed), payload-security-release (3.97.0 on 16 Dec, critical security fixes, 4.0 beta same), neon-free-plan, neon-free-limits, cloudflare-d1-paid, cloudflare-r2-pricing.
- tothbot review applied: answer-first opening with the query; cheapest-setup line; Cloud "unknown" with date and pages checked; demo H2 renamed and marked not production; Neon Free ceiling (100 CU-hours, compute suspended to next period, scale-to-zero can't be disabled) and the Launch rate; Vercel requires Pro for commercial use, Cloudflare paid from $5; "few hours a month" estimate cut; free-feature list replaced with what Payload's docs show; refund line cut from the build section; Enterprise and Cloud FAQs shortened. Linked from /services/nextjs-development and /services/cms-development guides; Related resource now points at the Next.js service.
- Not done: related cards still come from the shared topical-map algorithm (tothbot wanted sanity-vs-wordpress and the monthly running-cost post; both are linked in the body instead). link_guard needs a full build to check this post. Neon terms don't say whether Free allows production; the page says what Neon's plans page says instead.
- Owner follow-up: the demo runs Payload 3.94.2; 3.97.0 carries critical security fixes.
- Check back 31 Dec and 14 Jan 2027. Request indexing after deploy.

## 2026-12-17 sanity-pricing (new post)

- Why: "sanity pricing" 480/mo US, "sanity cms pricing" 390, "sanity io pricing" 70, "sanity.io pricing" 70 (seodata, 17 Dec). GSC: 0 impressions for Sanity pricing queries in 90 days. SERP: Sanity's pages, Reddit (Free plan storage), agency blogs (Robotostudio, Lucky Media, Pagepro, Cosmic), SpendHound. PAA: cost, is it free, is it good, completely free.
- Facts read 17 Dec, added to spec-facts: sanity-free-quotas, sanity-free-limit-behavior, sanity-seat-counting, sanity-growth-overage, sanity-addons, sanity-enterprise, sanity-billing-terms, sanity-apicdn-counting; sanity-growth-price gets amounts.seat. Growth datasets, Contributor role, Increased quota contents and Enterprise features are quoted from sanity.io/pricing.
- First-hand: owner read three Sanity dashboards on 17 Dec, month to date, all Free: A Step Above Medical (CDN 165.7k, 17%; webhooks 2 of 2), Panda Patches founder-owned (CDN 86.3k, 9%), Ladies 4 Jesus (CDN 3.9k). Dataset note docs/research/datasets/sanity-free-usage/README.md.
- tothbot review applied: SnippetBrain opening; cached-requests wording; blocking line says which pages stop; projection ~300,000 (about 30%); "how we build" claim removed; webhook cap dated to the dashboards; Studio requests not billed; 5-editor example; sanity.io and headless CMS named; add-on prices dated in the sentence; "need none of them" cut; build section cut to one sentence; Payload section answers first; FAQs shortened, "Is Sanity a good CMS?" answered from our three sites. Links in from payload-cms-pricing and sanity-vs-wordpress (cost paragraph). Contentful comparison skipped (not sourced).
- 17 Dec: owner confirmed A Step Above Medical and Ladies 4 Jesus are OK with their usage numbers on the page.
- Check back 31 Dec and 14 Jan 2027; watch "sanity pricing" and "sanity cms pricing" in GSC and Bing.

## 2026-12-17 push

- Pushed by the owner on 17 Dec 2026 (origin/main at d13f25f1, 19 commits): sanity-pricing, payload-cms-pricing, is-wix-bad-for-seo, shopify-dawn-theme-slow, sanity-vs-wordpress, is-squarespace-bad-for-seo, how-to-achieve-100-pagespeed, saas-price-increases-2026-tracker, how-to-fix-slow-wordpress; related cards from each post's own links; Hassan and Imran photos.
- Indexing: owner to request in GSC and submit in Bing URL Submission for those 9 URLs after the Vercel deploy (Brave has no known submission console).

## 2026-12-17 how-long-does-a-custom-website-take (tothbot review applied)

- Baseline (GSC 16 Sep to 15 Dec): 23 impressions, 0 clicks, position 11.5; indexed, last crawl 15 Dec. Only internal referrer found by GSC: do-you-own-your-website.
- Target: "how long does it take to build a website" (seodata US 720/mo, CPC $19.27); "timeline for website design" 170; "website development timeline" 70. "how long does it take to build a custom website" 0.
- Changes: title "How Long Does It Take to Build a Website? Custom Timeline (2026)"; H1 subtitle "1 to 6 Weeks, Depending on Scope"; answer-first opening with the published tier ranges; "Why the quoted number" folded into the formula section; duplicate "developer hours divided by eight" and "describes a hope" removed; new H2s for small business, redesign or migration, and speeding it up; "Scope signals" renamed "What makes a website take longer?"; tier prices via startingPrice() and a $10,000 bookings/payments/portal row; payment split per tier (30/70 and 30/40/30); "single" content claims softened to "common"; MyCustomPatches line now names the WordPress to Next.js move and zero downtime (calendar vs business days not stated: not on record); design section cut to 3 sentences; one-week answer starts "Yes, for a Starter site with ready content"; CTA "Get a schedule for your project"; FAQs reworded (no twelve-week example, no 8 to 16 week range). Dates moved to 17 Dec.
- Inbound links added from website-migration-cost-2026, will-migrating-hurt-my-seo and /pricing (the cost guide already linked). related-picks re-run.
- Not done: delivered-projects table (needs owner OK for rows beyond MyCustomPatches).
- Check back: 31 Dec and 14 Jan.
- Follow-up review applied 17 Dec: H2s for the three People Also Ask questions ("How many hours..." replaces "The schedule formula" heading; "Is $1,500 a good price"; "What does a $10,000 website look like", linking the $5,000 post and do-you-own-your-website); one line that the ranges are for an agency-built custom site, not a template builder; H1 now "1 to 6 Weeks for Most Sites"; "usually" claims softened; one-week answer "at the fast end of Starter"; FAQ renamed "What slows a website project down most?"; MyCustomPatches line says the record doesn't give calendar or business days (decade-old and zero downtime are on the case study page). Related resource now /pricing (MONEY_OVERRIDE) instead of custom CRM; the Payload card replaced by do-you-own-your-website. 30/70 isn't on /pricing itself but is in company-facts and on /ai-info and service pages. If the deploy isn't on 17 Dec, move dateModified, lastModified and the visible date to the deploy date.

## 2026-12-17 shopify-vs-custom-website (tothbot review applied)

- Baseline (GSC 17 Sep to 16 Dec): 58 impressions, 0 clicks, position 10.1. Indexed, last crawl 30 Nov; only referrer found: /blog/topic/shopify (Dawn, headless and app-cost posts already link it). Queries: "shopify vs custom e-commerce" pos 4.8, "shopify vs custom website" pos 20.3, long-tail questions at pos 1 to 11.
- Volumes (seodata US): "shopify vs custom website" 20; variants 0. PAA: own website or Shopify, $100 sale, still relevant, downsides.
- New spec facts (checked 17 Dec on Shopify help pages): shopify-variant-limits (2,048 variants, 3 options), shopify-checkout-customization-plans (info/shipping/payment apps Plus only).
- Changes: title "Shopify vs Custom Website (2026): Which Fits Your Store?"; answer-first opening (main difference, "own website"); dealbreaker table near the top with dated Shopify prices, gateway fee, checkout, variants, apps, hosting; H2s for Shopify cost, the $100 sale, downsides, high traffic and integrations, comparing proposals; "What we run ourselves" (Panda Patches, founder-owned, facts from the case study); Reddit quotes moved below the options and labelled merchant opinions, not verified; WebAIM section renamed and cut to one paragraph; sections 6 to 8 renamed Who should stay / try headless / go fully custom; $1,500 custom-commerce line fixed (store scoped individually, Scale $5,000, systems $10,000); payment split per tier; "most stores land on" cut; FAQs reworded answer-first. Related cards now app-cost, headless, WooCommerce (Stocky gone). Headless post anchor made descriptive.
- Not done: hosted-checkout question (no Shopify source checked); Reddit links not re-fetched (Reddit blocks automated fetches), owner to click them before push. Shopify URL path claim kept as before (no Shopify page found this turn).
- Check back: 31 Dec, 14 Jan, 15 Feb.
- Follow-up review applied 17 Dec: "most stores" claims removed (opening now "Stay on Shopify unless..." with "own website"); table intro dates plan prices and limits 17 Dec and the payment provider fee October 2026 (re-read failed: the fetcher saw non-US prices and no fee rows, so the register stays); URL bullet now sourced to Shopify's URL redirect page (fixed /products and /collections paths), added to Primary sources with the variant and checkout pages; capacity line now "every plan includes hosting (unlimited web hosting on the pricing page)"; custom variants "set by the data model"; Panda Patches "our founder", checkout through Square (configurator quote request, Square and Vercel are on the case study); store placement and 30/70 in one sentence; proposals lead sentence; WebAIM comparison rewritten as of 8 Oct; section numbers removed. "Is Shopify still relevant" skipped (no dated source). Owner: request indexing for Dawn, headless and app-cost posts too.
- Added "Is Shopify still relevant in 2026?" H2 at the owner's request, from Shopify's Q3 2026 press release (3 Nov 2026): revenue $3.742B up 32%, GMV $119.1B up 29%; spec fact shopify-q3-2026-results. No stock-price claims.
- Third tothbot pass 17 Dec: "still relevant" kept, shortened, moved below the downside section, source added to Primary sources; hosting softened to "Shopify hosts the store on every plan"; visible date line now names what was checked 17 Dec and the October fee read. Owner to re-read the fee row on the US pricing page by hand if possible.
- 17 Dec: owner checked the Shopify US pricing page by hand (third-party fees 2/1/0.6/0.2% confirmed) and both Reddit quotes (live, wording matches; Carey251 now 9 upvotes). Fee fact re-dated 17 Dec.

## 2026-12-17 woocommerce-vs-custom-website (tothbot review applied)

- Baseline (GSC 17 Sep to 16 Dec): 48 impressions, 1 click, position 15.9; indexed, last crawl 5 Dec; only referrer found: /blog/topic/custom-development (woocommerce-migration-cost, too-slow, low-conversion-rate and shopify-vs-custom already link it). Main query: "does a custom woocommerce build pay off compared with a theme and plugins" pos 8.
- Volumes (seodata US): "woocommerce vs custom website" 0; "woocommerce vs shopify" 1,900; "woocommerce alternatives" 260; "custom woocommerce development" 50; "is woocommerce good" 40. SERPs checked (Serper) for the pay-off query, downsides, alternatives and "woocommerce vs shopify vs custom website" (mostly WooCommerce vs Shopify pages; a three-way page is a candidate, not started).
- Verified 17 Dec on WooCommerce docs: HPOS default from 8.2 (new spec fact woocommerce-hpos-default), cart/checkout/my-account excluded from page cache, built-in "Product CSV Importer and Exporter".
- Changes: title "WooCommerce vs Custom Website (2026): When a Rebuild Pays Off"; answer-first opening (who maintains the moving parts, plugins); animation box cut; dealbreaker table of dated WooCommerce defaults from the register (checkout, shipping estimate, cart fragments, APIs, HPOS, plugins, hosting/code); H2s for the pay-off question, downsides (incl. "is WooCommerce good"), alternatives (links Shopify comparison); "What we moved off WordPress, and what we run ourselves" replaces the Panda Patches box (MyCustomPatches limits stated; Panda Patches "owned by our founder"); "Tune before you rebuild" box cut; cost preamble cut; closing opinion softened; payment split per tier; ownership line from company-facts; extension -> plugin in headings; FAQs answer-first; timeline guide linked from the how-long section. Related resource now /services/woocommerce.
- Related cards (all posts): picks list now carries every in-body link; the 2 hub slots prefer hub mates the post itself links to before the topic ranking. link_guard OK on 97 posts.
- Second tothbot pass 17 Dec (f5dee5d2): date line now splits the 17 Dec doc checks from the October code reads; cost-comparison paragraph moved back under the six cost lines; the four option cards cut; short answer cut to the headless and full-order-test bullets; downsides opens with the answer, "Is WooCommerce good?" its own paragraph; extension -> plugin throughout ("extensions" once in parentheses, no attribution claim); checkout row links the blocks-default and checkout-fields sources; MyCustomPatches described the same way in both sections; Supabase function count cut. Kept: "no ranking losses in the 30 days after launch" (case-study-facts.json rankings, verified). Ownership line matches company-facts "Ownership on handover". Not done: "Does WooCommerce take a percentage?" (pricing page not checked), three-way page.
- Check back: 31 Dec, 14 Jan, 15 Feb.

## 2026-12-17 squarespace-vs-custom-website (tothbot review applied)

- Baseline (GSC 17 Sep to 16 Dec): 142 impressions, 0 clicks, position 18.7; indexed, last crawl 27 Oct; only referrer found: /blog/webflow-true-cost. Main query "squarespace vs custom website" 35 impr, pos 16.7; "how customizable is squarespace" 5, pos 34.
- Volumes (seodata US): squarespace vs wordpress 2,400; squarespace alternatives 1,000; is squarespace good 320; squarespace pros and cons 210; how customizable is squarespace 40; squarespace vs custom website no data. (seodata REST now needs a User-Agent header; 404 = no data for the keyword.) SERPs checked (Serper) for the main query, "squarespace limitations" and "how customizable is squarespace".
- Verified 17 Dec on Squarespace help: export (page updated 10 Dec, matches register, re-dated); six schema types owners can't edit or remove (new fact squarespace-structured-data); code injection on Core, Plus, Advanced and some legacy plans, not on checkout (new squarespace-code-injection-plans); 7.1 "you don't need to switch templates", switching listed for 7.0 (new squarespace-template-switching; the 8 Oct "not possible" wording is gone). robots.txt: Squarespace documents only a settings checkbox (AI crawlers); "not editable" claim removed, not verified.
- Changes: title "Squarespace vs Custom Website (2026): When to Stay, When to Build"; answer-first opening (control vs maintenance); date line split 17 Dec docs / October API; option cards cut; short answer cut to 3 bullets; dated dealbreaker table (APIs, site export, product export, structured data, code injection, redesign, hosting/code); H2s "How customizable is Squarespace?" (completely-custom answer moved up), "What are the disadvantages of Squarespace?", "Is Squarespace good? The pros and cons"; export section renamed "What Squarespace's APIs and exports cover" with MyCustomPatches labelled "not a Squarespace move"; one export wording everywhere; "90%" line cut; Acuity/Campaigns paragraph cut to one sentence; duplicate add-on, "Custom does not mean" and "Check who controls" paragraphs removed; section numbers removed; sections 8/9 renamed "Who should stay on Squarespace" / "Who should go custom"; Reddit quotes moved below the options, labelled "Squarespace users' opinions, not verified", 503/refund quote dropped; pricing section has page counts, $10k 30/40/30 and refund line; WooCommerce comparison linked; sources added (schema, code injection, templates, AI-crawler robots setting, APIs, product export); FAQs: export and cost answers reworded.
- Inbound: squarespace-migration-cost, squarespace-too-slow, is-squarespace-bad-for-seo, shopify-vs-custom and wix-vs-custom already link here.
- Not done: "Is Squarespace still good in 2026?" (no source), ChatGPT-edit, Canva and redesign-ROI questions; alternatives / vs WordPress page (later candidate).
- Second tothbot pass 17 Dec: pros and cons as two lists; disadvantages paragraph names the October/December check dates; crawler-rules bullet labelled; "in our judgment" on the 40-page example; "Is Squarespace good enough?" FAQ cut to two sentences pointing at the H2. Table kept at seven rows (tothbot OK). Rankings FAQ kept: a custom build defines its own routes, so /blog/ paths can stay. Also is-squarespace-bad-for-seo: robots.txt table cell "not editable" -> "the only documented controls are two checkboxes", "exposes none of the three" -> "documents none of the three" (no lastModified bump, wording only).
- Check back: 31 Dec, 14 Jan, 15 Feb.

## 2026-12-17 webflow-vs-custom-website (tothbot review applied)

- Baseline (GSC 17 Sep to 16 Dec): 112 impressions, 0 clicks, position 19.6; indexed, last crawl 1 Dec; referrers /blog/topic/webflow and shopify-vs-custom. Queries: "webflow vs custom website" 12 (pos 31), "how does webflow compare to custom cms development in terms of cost and speed?" 4 (pos 6), "do webflow sites rank better for seo than custom builds?" 3 (pos 10.3), "webflow vs custom code" 3 (pos 15.7), "webflow cloud vs traditional webflow hosting" 1 (pos 6).
- Volumes (seodata US): webflow vs wordpress 1,600; webflow alternatives 480; is webflow good 90; pros and cons / limitations / worth it 30 each; vs custom website/code/development no data. SERPs (Serper): main query, "webflow limitations", "is webflow worth it"; no PAA box on any.
- Verified 17 Dec on webflow.com/pricing (USD): Basic $15, Premium $25 yearly; Team $2,500 annual contract incl. Webflow Localize (2 locales) and AEO agents; Basic 300 static pages, 10 GB, unlimited forms; Localize Essential $9 / Advanced $29; Analyze $9; Optimize $299. Six price facts re-dated; new facts webflow-localize-advanced, webflow-basic-limits, webflow-team-inclusions. help.webflow.com returns 403 to automated reads: code export and legacy Editor date not re-read (export wording now the register's, 20 Oct; legacy Editor date stays as the linked FAQ).
- Changes: title "Webflow vs Custom Website (2026): When to Stay, When to Build" (H1 kept); main-difference sentence opens; date line split (17 Dec prices / October docs); cards and "How to read the four factors" box cut; question table replaced by a dated dealbreaker table (plan jump, code export, Starter, ecommerce fee, legacy Editor, Webflow Cloud/DevLink, custom-side ownership); new H2s: cost-and-speed (best query), "Is Webflow good?", "Do Webflow sites rank better for SEO than custom builds?", "Webflow Cloud vs traditional Webflow hosting" (renamed), "What Webflow agencies charge" (partner dataset, Dec 2026, starting prices not quotes, links Website Cost Check), "Who should stay on Webflow" / "Who should go custom" (duplicate "still the right choice" and "stops fitting" sections merged in); cost H2 opens with the number ($900 vs $90,000 over three years before add-ons, arithmetic from the register); three repeating closing cost paragraphs cut to one; export wording = register everywhere (page + 2 FAQs); ASAM labelled "isn't a Webflow move"; pricing section with page counts, $10k 30/40/30, refund line; agent-readability moved out of the CTA (was dark text on the dark box), shortened, "one page, tested 29 August 2026", above Primary sources; sibling comparisons linked; readTime 10 min.
- Inbound: link added from leaving-webflow-2026; webflow-true-cost, webflow-migration-cost, squarespace/shopify/wix vs custom already link.
- Not done: webflow vs ghost, designer vs editor, legacy Editor and localization-alternative queries; webflow vs wordpress / alternatives pages (later candidates).
- Second tothbot pass 17 Dec: H1 now matches the title; cost-and-speed answer cut to two sentences (adds the partner median as self-reported starting prices, different scope); Ecommerce row = Standard $29 yearly + 2% only (Plus/Advanced monthly prices not in the register, cut); legacy Editor row "not rechecked December 17", FAQ added to Primary sources; Team date removed from the 30 Nov Cloud/AI sentence; "no cap"/"no ceiling" -> "far fewer built-in caps"; Team row capitalised ("Includes everything..."); partner data dated "December 5, 2026"; #is-1500-good anchor confirmed; User Accounts links dropped so the cards lead with squarespace-vs-custom, then webflow-true-cost / webflow-migration-cost (related-picks regenerated). Build + link_guard OK.
- Check back: 31 Dec, 14 Jan, 15 Feb.

## 2026-12-17 wix-vs-custom-website (tothbot review)
- Title and H1 "Wix vs Custom Website (2026): When to Stay, When to Build"; sales line in the opening replaced with the main-difference sentence.
- Generic 5-row matrix replaced with a dated dealbreaker table (site export, product export, URLs, account transfer, domain, business email, hosting). New spec facts verified 17 Dec on support.wix.com: wix-product-csv-export (5,000 rows per file, images take rows, no digital products), wix-contacts-export (50,000), wix-free-site-transfer (free sites only; no rule stated for Premium), wix-url-prefixes (/post/, /product-page/, changeable with redirects).
- New H2s: disadvantages of Wix, is Wix good (pros/cons lists), does Wix lock you in (export section renamed), can you keep Wix and still go custom (Wix Headless, Oct facts). Stay/custom sections renamed "Who should stay on Wix" / "Who should go custom".
- Harmony: Wix press release and "Aria" not found on Wix's newsroom 17 Dec; January date and Aria cut, source now the Harmony help-centre section.
- "same afternoon" cut; timeline opens "1 to 6 weeks for most sites" with the timeline guide link; MyCustomPatches labelled a WordPress move. 58-site test on is-wix-bad-for-seo linked once. Tiers section matches siblings ($10k 30/40/30, refund line, production accounts wording). FAQs: "URL patterns rarely survive" replaced with the documented prefixes; export wording matches the page; cost FAQ adds Scale definition and the $10k tier.
- Not done: Studio Two (Wix newsroom 2 Nov 2026) not added; why-is-Wix-slow/expensive queries answered only by a link.
- Second tothbot pass 17 Dec: Reddit quotes moved below the options under "What Wix users say", labelled "Wix users' opinions, not verified"; new H2 "Why are people leaving Wix?"; is-Wix-good opens with the small-business sentence; lock-in opens "Partly: your data exports, but the site itself doesn't"; site-export claims reworded "we found no documented export"; 5,000-row cap kept in table + lock-in only; Harmony "AI-assisted" cut; launch-speed line labelled our view; duplicate timeline paragraph cut; performance InsightBox cut; Scale one sentence; ASAM labelled a WordPress move; sibling links moved down so cards lead with wix-too-slow and is-wix-bad-for-seo; wix-migration-cost now links the comparison. Kept (already in register): domain 60-day rule and Workspace irreversible (24 Oct), Headless premium-plan qualifier (8 Oct). Build + link_guard OK.
- Check back: 31 Dec, 14 Jan, 15 Feb.

## 2026-12-18 wordpress-vs-custom-code-real-cost-3-years (tothbot review)
- Baseline (17 Sep to 16 Dec): 29 impressions, 1 click, position 8.7; queries all anonymized; indexed, last crawled 9 Nov. Kept as the cost-model page (siblings are platform dealbreaker pages).
- Title "WordPress vs Custom Website Cost (2026): A 3-Year Model" (H1 kept). Opening now gives the worked-example result ($4,550 to $12,600 vs $7,820 to $13,100, ranges overlap). Sibling comparison line with five links near the top; related cards now the siblings.
- Four cards cut; baseline section merged (no "comparisons we get asked to referee"); maintenance H2 "How much does WordPress maintenance cost?" with a "cost lines people forget" table (who pays / what to check; our checklist, so no vendor dates).
- Worked model: constructed-input label and custom-column assumptions ($0 plugins, free CMS allowance, no paid email/search/monitoring) moved beside the table; Growth tier fit (8 to 20 pages) stated; sensitivity at 1, 2 and 4 hours a month ($1,800 per hour-month over 3 years); Care & SEO Plan ($500/mo, $18,000 over 36 months) explained as not like-for-like with the maintenance line. Vercel Pro $20 dated from the register (checked Dec 3).
- Security and performance cut to two sentences each; duplicate slow-WordPress link removed; EmDash anchor matches the target post; H2s "WordPress vs custom code: which should you pay for?", "Is WordPress good?", "What are the disadvantages of WordPress?"; pricing section matches the siblings ($10k 30/40/30, refund line); best-alternative FAQ answer-first. dateModified/lastModified 2026-12-18, readTime 13.
- Not done: second worked example (store or booking site) would need new constructed numbers; ASAM before-and-after needs figures on record with permission. Inbound links: 12 posts already link here (Google lists only 2 referrers).
- Second tothbot pass 18 Dec: sensitivity arithmetic confirmed; Vercel date exact (December 3, 2026); WordPress plugin, update and auto-update docs added to Primary sources; "Is WordPress good?" and disadvantages framed "in our experience", plugins (also called extensions); disadvantages split from a new "When custom may win" H2; define + baseline merged; visible-formulas section cut (payback formula kept); sensitivity merged into scenarios. Care plan inclusions match company-facts. Build + link_guard OK.
- Final tothbot check 18 Dec: care-plan wording confirmed against /pricing and company facts; "two lines" sentence now names them (update testing, plugin replacement); six-group invoice list cut to one sentence pointing at the forgotten-lines table; dateModified, lastModified and sitemap all 2026-12-18. Tothbot verdict: ready to publish. Optional fix applied ("the last of those" now names portability and exit risk). Dates confirmed in the local render and sitemap. Bing page report (16 Dec): 1 impression, position 3, no query data.
- Check back: 17 Jan, 16 Feb, 18 Mar.

## 2026-12-18 elementor-kills-seo (batch 2, post 12, tothbot review)
- Baseline (18 Sep to 16 Dec): 193 impressions, 3 clicks, CTR 1.55%, position 18.0. elementor seo 51 imp pos 32.7; is elementor seo friendly 4 pos 24.8; is elementor good for seo 3 pos 41. By month Sep 70, Oct 19, Nov 36, Dec 68. Indexed, last crawled 21 Nov. Volumes (seodata US, 18 Dec): elementor seo 210 (CPC $5.51), seo with elementor 110, seo elementor 90, elementor and seo 90, wordpress elementor seo 90.
- New dataset docs/research/datasets/elementor-live-sites-2026-12: 30 live sites from Elementor's showcase blog posts (2018 to 2022, 212 still on Elementor), server HTML headings plus PSI mobile once (Lighthouse 13.8.0). 10 of 30 one H1 and no skipped levels; 8 no H1, 5 more than one, 14 skip a level; headings in server HTML 30 of 30; median score 69 (8 of 29 at 90+, 4 under 50), median LCP 5.0 s, DOM 779, JS 504 KiB, 3.8 MB. E13 has no score: PSI cannot measure its Speed Index (3 re-runs). Dataset schema added (src/data/datasets.ts).
- Changed: title "Elementor SEO (2026): Does It Hurt Rankings, and What to Fix" (H1 and URL kept); answer-first opening ("No, Elementor isn't bad for SEO by itself"); short answer cut to three audit and decision bullets; new H2s "Is Elementor SEO friendly?", "How do you do SEO with Elementor?" (six-check table: headings, first HTML, SEO plugin, element count, builder files, Pro version), "What we found on 30 live Elementor sites", "Does Elementor affect Core Web Vitals?" (with which-post-answers-what line); heading section softened and tied to the sample, unicode arrow removed, Agentic Browsing cut to one sentence; cards, builder-work bullets, quote, route-level audit and Related reading cut; optimize section merged and shortened; CVE section cut to one paragraph linking the plugin security post, CVE FAQ removed; FAQs answer-first; Elementor help page date updated to its 19 Nov 2026 revision (features unchanged); Yoast SEO and Rank Math Elementor integrations verified on WordPress.org 18 Dec.
- Inbound: how-to-fix-slow-wordpress anchor now "Elementor SEO"; divi-theme-slow links it from its data section with "Elementor SEO".
- Check back: 17 Jan, 16 Feb, 18 Mar, judged on "elementor seo" and variants, not the average position.
- 18 Dec, tothbot final check applied: one showcase home page was a default WordPress "Hello world" page and another a 29-word splash, so run.py now keeps only home pages with 100+ words and records words and links. Re-run gave 200 confirmed sites; new sample: 9 of 30 clean outline (8 no H1, 6 more than one, 15 skip), headings and links in server HTML 30 of 30, median score 69 (7 of 29 at 90+, 4 under 50), LCP 4.9 s (6 of 30 within 2.5 s), TBT 114 ms, CLS 0.0015 (2 above 0.1), DOM 956, JS 715 KiB, total 3.5 MiB (0.2 to 36.2 MiB), Pro 28 of 30, versions 3.20 to 4.4 (5 without). Wording: "Yes, it can be", headings and links only, Yoast and Rank Math worded as each listing says, sample numbers labelled "our sample, 18 December 2026", "a fast Elementor site is possible" cut, Agentic Browsing sentence cut (unverified), figure moved below the first paragraph, Wordfence CVE-2026-32475 advisory added to primary sources, version row added.

## 2026-12-18 website-migration-checklist (new template page, from the Search Console gap scan)
- Why: Nectiv webinar (templates and case studies get the most AI clicks) plus our gap scan. seodata US monthly, 18 Dec: website migration checklist 320, seo migration checklist 320, website launch checklist 210. Google top 10 is agency blogs; we had no checklist page.
- New page /blog/website-migration-checklist: answer-first opening, 30 steps in four phases as real ordered lists, free CSV downloads (checklist + redirect map template, no email gate) in public/resources, redirect map explainer with example.com rows, SEO-critical step subset, Google site-move facts (read 18 Dec; Google page updated 20 Aug 2026: redirects "generally at least 1 year", permanent redirects "don't cause a loss in PageRank", Change of Address only for domain moves), platform guide links, tiers + refund line, 6 FAQs. Added to the migration cluster; cover derived from the site-plan photo (mirrored crop) so covers stay unique.
- Inbound: will-migrating-hurt-my-seo's SEO checklist section links it. Also changed: wordpress-to-nextjs-migration-agencies anchor now "our WordPress to Next.js migration service" (the split query from the scan). Webflow migration links already used the right anchors, no change.
- Not done: the service page title (another tool has uncommitted edits in that file); RFP template page (next template).
- Check back: 17 Jan, 16 Feb, 18 Mar (impressions for "website migration checklist" / "seo migration checklist").

## 2026-12-18 website-rfp-template (new template page, from the Search Console gap scan)
- Why: same gap scan. seodata US monthly, 18 Dec: web design rfp template 90, website rfp template 50, website redesign rfp template 20.
- New page /blog/website-rfp-template: answer-first opening, free Word download (public/resources/website-rfp-template.docx, generated from src/data/website-rfp-template.json), the 10-section template on the page, bidder-side advice from the RFPs we answer, a redesign section, budget links, tiers and refund line, 6 FAQs. Pricing cluster; cover is a mirrored crop of contract-handover.
- Inbound: cheap-web-developer compare-quotes section links it. /tools now lists the migration checklist and the RFP template.
- Check back: 17 Jan, 16 Feb, 18 Mar (impressions for the three template queries).

## 2026-12-18 webflow-user-accounts-sunset-date-2026 (batch 2, post 13, tothbot review)
- Baseline (90 days to 16 Dec): 213 impressions, 0 clicks, position 8.3; queries tiny. Indexed, last crawled 9 Nov. Five posts link in. Volumes (seodata US, 18 Dec): webflow membership 210 (CPC $5.15), webflow member(s) 210, webflow memberships 140 (CPC $19.92), webflow user accounts 90, webflow user account 90, webflow membership site 50, memberstack webflow 50.
- Sources re-read 18 Dec: Webflow User Accounts sunset article (updated 25 Nov 2026: User pages stay and can only be redirected, % before the hyphen e.g. /sign%-up, data not accessible and not in the CMS, gates may still restrict content, Stripe subscriptions for Webflow Ecommerce customers keep charging, Outseta 50% off 12 months + free VIP migration, Memberstack unlimited trial + 50% off 6 months). Webflow updates page: launched 11 Dec 2024, "shift to a Website Experience Platform", enable through 31 Jan 2025, Logic ends 27 Jun 2025. Vendor pages 18 Dec: Outseta free migration on every paid plan; Memberstack unlimited free trial + 30-day money-back guarantee, passwords do not transfer; neither shows the 50% offers.
- Changes: title "Webflow User Accounts Discontinued: How to Replace Memberships" (URL kept), answer-first opening with membership/members, key dates box, "What to check first" table (6 rows from Webflow's article), new member reconciliation worksheet (public/resources/webflow-member-reconciliation.csv, force-added), H2s "Are Webflow User Accounts discontinued?", "What happens to my Stripe subscriptions?", "Can Webflow still do memberships?", "How do I redirect /sign-up and /log-in?" with 5 steps. Wrong Nov 9 claims removed (static pages, gates removed, paid content public, draft on publish). Offers stated as Webflow lists them and as the vendors state them, dated, check expiry. "Ran a little over three years" cut; Logic date and Website Experience Platform now quoted from the announcement. Fix-or-deferral section cut to "Which option fits" with "In our view". ASAM added as a labelled build example (not a Webflow recovery). Cost and terms: $10,000 tier at 30/40/30, 15/30 support days (company-facts), refund line. FAQs rewritten; new FAQ on deleting User pages. Dates 2026-12-18; wordCount removed; readTime 12 min.
- Check back: 17 Jan, 16 Feb, 18 Mar on "webflow user accounts" and the membership queries.
- 18 Dec, tothbot final check ("ready to publish once five small things are fixed"): offers paragraph now "Webflow's article says..." and "vendor pages didn't show a 50% discount or an expiry date"; "Not natively" became "Webflow no longer offers built-in memberships"; /log%-in example cut (only Webflow's /sign%-up example kept); support line says "30 calendar days" (matches webflow-migration-cost and company-facts); "Why" FAQ uses the announcement's own "top recommended partners" wording (Zapier and Make, Outseta and Memberstack, both quoted on the updates page).

## 2026-12-18 wordpress-vs-nextjs (batch 2, post 14, tothbot review)
- Baseline (18 Sep to 16 Dec): 196 impressions, 1 click, CTR 0.51%, position 14.9. is next.js faster than wordpress 37 imp pos 18.7; next.js vs wordpress 14 pos 16.8; wordpress to nextjs cost 4 pos 18.2; next.js vs wordpress small business 4 pos 34.2; css grid / curl / wget / pandas vs next.js are junk matches. By month Sep 27, Oct 75, Nov 63, Dec 31. Indexed, last crawled 9 Nov. Volumes (seodata US, 18 Dec): next js vs wordpress 40 (CPC $3.09), nextjs vs wordpress 30, wordpress vs nextjs 30, next js wordpress 90, nextjs wordpress 90 (CPC $26.85), headless wordpress next js 30; nextjs cms 390 left to nextjs-sanity-stack and payload-cms-pricing.
- Changes: title "Next.js vs WordPress (2026): Is Next.js Faster, and Which Fits?", H1 "Next.js vs WordPress: Which Fits Your Business?", answer-first opening ("Not by itself"), disclosure moved to the date line. Recommendation box replaced by the ASAM before and after (62 on 17 Oct from the baseline report, not re-runnable; 99 on 13 Dec, linked JSON; bookings 7 to 37 with Google Ads spend up about 27%, one site not a benchmark). New H2s: Is Next.js faster than WordPress? (with Elementor 4.9 s / 6 of 30 and Divi 5 of 37 labelled as page-builder sites, no Next.js sample), Which is better (five-row table: editor, workflows, upkeep, backups, exit), for a small business ($1,500 and $10,000 tiers), Can you use Next.js with WordPress? (headless, REST API). Migration, cost and plugin-speed sections cut to short paragraphs linking how-to-migrate-wordpress-to-nextjs, will-migrating-hurt-my-seo, wordpress-vs-custom-code-real-cost-3-years, wordpress-migration-cost and how-to-fix-slow-wordpress. Three security sections merged into one. "What are you buying", "differences day to day", "Who handles", "More of our migration work" and Related reading cut or folded in; "Who should keep WordPress / Who should choose Next.js". Proposal: $10,000 tier at 30/40/30 and the refund line. MyCustomPatches now "quote-request site with no checkout, off a decade-old WordPress install, owner reports about 22 days".
- Verified 18 Dec: Supabase backups page ("Database backups do not include objects you store via the Storage API, as the database only includes metadata"); Patchstack EssentialPlugin (already cited in wordpress-april-2026-evidence, checked 1 Dec); GitHub blog 23 Dec 2025 on Shai-Hulud ("credential harvesting", malicious scripts injected into JavaScript packages). Elementor numbers now match the re-run CSV (the live page still shows the old run until the push).
- FAQs: SEO opens "Neither is better by itself", speed opens "It depends on what you compare" with the ASAM pair, migration says "usually most page addresses", Supabase wording, hosting wording, $10,000 tier. Dates 2026-12-18; wordCount removed; readTime 13 min.
- Check back: 17 Jan, 16 Feb, 18 Mar on "is next.js faster than wordpress" and "next.js vs wordpress". Run a per-query Pages check in GSC for "next.js vs wordpress" and "wordpress to nextjs cost" (cannibalization).
- 18 Dec, tothbot final check ("ready to publish once fixed"): "lab LCP" written in both Elementor figures; Divi now "our sample of 37 live Divi sites, tested 15 December 2026, median lab LCP about 5.0 s, 5 of 37 within 2.5 s"; Next.js defined with its docs quote ("a React framework for building full-stack web applications", nextjs.org/docs read 18 Dec) and added to sources; cost section cut to two sentences, anchor "what a WordPress to Next.js migration costs" so that query lands on wordpress-migration-cost. Elementor page still has 30 sites: the two placeholder pages were replaced by the next two confirmed hosts. Push both pages together so the numbers match.

## 2026-12-18 nextjs-sanity-stack (batch 2, post 15, tothbot review)

- Baseline (90 days to 16 Dec): 266 impressions, 3 clicks, position 17.2; last crawl 8 Dec. Agency queries at 6 to 10, developer queries at 15 to 45, "does sanity automatically generate hreflang" at 1 (3 impressions). seodata US: sanity nextjs / next-sanity / next sanity / sanity next js 140 each, next js sanity 70.
- Title "Next.js and Sanity (2026): When to Use Them, What They Cost"; H1 kept. Opening answer-first ("What is Sanity in Next.js?", next-sanity named once); sales line and "code you own" removed. Decision box cut to two bullets.
- PlatformComparisonAnimation replaced by a dated six-row dealbreaker table under "What rules out a Sanity Next.js build?" (two systems, hiring pool, preview setup, languages, Free plan limits, exit).
- New H2s: What is next-sanity? (GROQ added, how-queries-work source); Is Next.js still relevant in 2026? (W3Techs read 18 Dec: Next.js 4.4% of all sites, 6.0% of sites with a known JS library; Sanity under 0.1% of sites with a known CMS; finding() calls removed); Why are people leaving Next.js? ("Our view", shortened); Does Sanity automatically generate hreflang tags? ("No"); Which agencies can take over an unfinished Next.js and Sanity site? (handover checklist, our three builds named as our own); Who should choose Next.js and Sanity / something simpler.
- "What we built on it" table: ASAM, Ladies 4 Jesus, Panda Patches (co-founder owned): what Sanity holds, what sits outside, who edits. Duplicate Ladies 4 Jesus and Panda Patches sections merged; Panda Patches "no ranking losses in the first 30 days" cut from this page (the case study keeps its own record).
- Verified 18 Dec in the Ladies 4 Jesus repo (last commit 15 Dec): next 16.3.3, react 19.2.4, tailwindcss 4, sanity 6, revalidate = 60 on every content page, ten registered schema types (was nine in August: blog/news post added), status field on testimony, comment, message and report, approved-only queries for testimonies and comments. Q&A has no status field, so the page now says four moderated types. Sanity quotes from keeping-your-data-safe ("selects documents, not queries"; public datasets queryable "without being authorized"), added to sources.
- Cut: pricing section to three sentences linking sanity-pricing (10,000 / 25,000 documents and $15 seat match it), the WordPress links paragraph, the duplicated content-modeling paragraph, the August "does not yet demonstrate" paragraph (stale). CTA now carries the $1,500 and $10,000 tiers and the refund line.
- Links both ways: this page links sanity-pricing, wordpress-vs-nextjs, payload-cms-pricing and nextjs-hosting-zero-cost; each of those now links back with a descriptive anchor. FAQs rewritten (Is Sanity free opens "Yes, Sanity has a $0 Free plan"; Contentful FAQ says what to compare first). Dates 2026-12-18; readTime 12 min.
- Check back: 1 Jan, 15 Jan, 15 Feb on "sanity nextjs", "next-sanity" and "does sanity automatically generate hreflang".
- 18 Dec, tothbot final check ("nearly ready"): Free plan and Growth wording now matches sanity-pricing (no time limit, 20 user seats, public datasets only; Growth adds private datasets, the Editor, Developer and Contributor roles, 25,000 documents); Ladies 4 Jesus row says ten schema types (two single pages, eight document types); measurement box relabelled "One lab run, 2 August 2026" with the site-has-changed note; takeover line says "should be able to". Ladies 4 Jesus hosting confirmed by its response headers (Server: Vercel, 18 Dec). Old W3Techs figures (4.6% / 3.5%) no longer appear anywhere on the page.

## 2026-12-18 how-website-speed-affects-seo (batch 2, post 16, tothbot review)

- Baseline (18 Sep to 16 Dec): 166 impressions, 0 clicks, position 25.5; Dec to 16th 96 impressions; last crawled 4 Sep. Queries are the "does page speed affect seo" family at positions 20 to 56. seodata US: website speed seo / seo page speed / page speed and seo 1,300 each; does page speed affect seo 210; site speed and seo 170; core web vitals ranking factor 70; page speed ranking factor 50.
- Title "Does Page Speed Affect SEO? What Google Says and Our Data (2026)"; H1 "Does Website Speed Affect SEO? Yes, Narrowly." Opening answer-first; sales line and "Five propositions" sentence cut; date line 18 Dec.
- New H2s: Is page speed a ranking factor? (four-claim table: claim, verdict, what to check; bounce claim now "Not supported" plus slow pages can still lose visitors); Does a slow site hurt SEO? (page experience matters most when results are similarly helpful); Do Core Web Vitals affect SEO? (CrUX, 75th percentile); What is a good page speed score? (two sentences to how-to-achieve-100-pagespeed); How many live sites meet Google's 2.5-second LCP? (Elementor 6 of 30, 18 Dec; Divi 5 of 37, 15 Dec; lab, page-builder sites only); One rebuild we measured (ASAM 62 to 99 with bookings 7 to 37, ads +27%, platform/hosting/templates changed together, no ranking claim).
- Cut: Panda Patches "no number on purpose" section, mobile-first section and quote (now a table row), "What Google confirms" (merged into the CWV H2), case-study section (one sentence in business impact), platform and migration sections merged into "Is the platform the problem?".
- Verified 18 Dec: page experience guidance ("Core Web Vitals are used by our ranking systems"; no single signal; good report results don't guarantee top rankings; most relevant content even if page experience is sub-par; great page experience can contribute when lots of helpful content exists); web.dev vitals (75th percentile; 2.5 s, 200 ms, 0.1; last updated 31 Oct 2024); CrUX overview (informs page experience ranking); PSI about page (previous 28-day collection period, 75th percentile); crawl budget guide at developers.google.com/crawling/docs/crawl-budget (1 million+ pages, or 10,000+ changing daily); mobile-first indexing moved to /search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing.
- Google links: the 8 Sep comment in the page keeps Google URLs out of a sources list; claims are attributed by name in the text. Owner asked whether to add a Primary sources list.
- FAQs rewritten (opens "Yes, a little, and not through a score", "There is no fixed loss", "No guaranteed timeline" with the 28-day field window). Dates 2026-12-18; readTime 9 min; wordCount removed.
- Check back: 1 Jan, 15 Jan, 15 Feb on "does page speed affect seo", "website speed seo" and "page speed ranking factor".
- 18 Dec, tothbot final check ("ready to publish once fixed"): asked about Google links, tothbot advised inline links plus a visible Primary sources list with matching citation schema (no reason found to avoid them; the Core Web Vitals sibling already links Google). Owner put the question to tothbot and followed it: the 8 Sep no-Google-sources comment is removed, eight sources added (page experience, Core Web Vitals, web.dev vitals, CrUX overview, PSI about, Lighthouse performance scoring, crawl budget, mobile-first indexing), each "read 18 December 2026", inline links on the key claims. Lighthouse bands verified ("90 to 100 (green): Good"). Crawl budget check now "may point to crawl or quality issues"; slow-site answer "It can matter"; date line "read that day". Deploy with the Elementor commit (one push covers both).

## 2026-12-19 website-rfp-template (filled-in example added)

- Why: seodata US 18 Dec: rfp for website redesign 210, web design rfp template 90, website rfp template 50, website rfp example 50, website development rfp template 30, website redesign rfp template 20; nonprofit, ecommerce and maintenance RFP templates 0. Too thin to split into separate pages, so one page with two downloads. A redesign version of the Word file waits for January GSC data.
- Added: src/data/website-rfp-example.json (Alder Creek Literacy Council, a made-up nonprofit replacing a 2019 WordPress site; .example addresses; every name, date and figure labelled invented) and public/resources/website-rfp-example.docx (shaded EXAMPLE banner, five "Why it's written this way" notes). scripts/make_rfp_docx.py now builds both Word files from the JSON (the old generator lived outside the repo).
- Page: title "Website RFP Template and Example: Free Web Design RFP (Word)", second download button, new H2 "Website RFP example: the template filled in" (five-row table of key lines and why, full example in a details block, Word link), opening and date line mention the example, new FAQ "Is there a website RFP example I can copy?". /tools listing mentions the example. Dates 2026-12-19; readTime 9 min.
- Checked in Word: the example exports to four pages; launch date (1 Aug 2027) and grant deadline (31 Aug 2027) agree.
- Check back: 17 Jan, 16 Feb, 18 Mar on website rfp template, web design rfp template, website rfp example, rfp for website redesign.

## 2026-12-19 website-rfp-template (response form, scoring sheet, sample proposal, 27-RFP counts)

- Why: the owner said the page looked like every other template. A review of 17 ranking pages found the same outline everywhere, unweighted criteria, and Word files behind forms; none offered a response form, a price score on three-year cost, a scoring sheet or a sample proposal next to the RFP it answers.
- Data: 27 website RFPs we reviewed (Oct to Dec 2026), aggregate counts only, in docs/research/datasets/website-rfps-reviewed/README.md with method and limits. No issuer names or rows in the repo; insurance count not published (undercounted).
- Added: src/data/website-rfp-forms.json (Annex A columns and five example rows, Annex B lines, 0 to 5 scale, three example bids and scores). Template and example JSON: questions deadline two weeks before, at least four weeks to respond, Annex A and B items, two "How we score" lines. scripts/make_rfp_docx.py renamed to make_rfp_files.py: new Word layout (cover with At a glance, tables for dates, scope refs 5.n, criteria, landscape annexes) plus public/resources/website-rfp-scoring-sheet.xlsx. Sample proposal PDF (15 pages, prices blank) built outside the repo from C:/Projects/proposals/_SAMPLES/alder-creek/deck/ac.mjs.
- Page: four downloads; new H2s "What 27 real website RFPs asked for", response form and pricing schedule, "How to score website proposals" (computed worked example), sample proposal; bidder's-side list now carries counts and sources; redesign section adds 7 of 18 for redirects; ten primary sources (Oregon DAS, 2 CFR 200.318/319/320, UK PA23 and 2021 evaluation note, Partners for Public Good, NASCIO/USDR, ASU, Minnesota OSP). Evaluator feedback paraphrased, not quoted. FAQs: three new (scoring, price weight, sample proposal), three updated. readTime 15 min.
- Checked: Excel recalculation matches the page (three-year totals 26,900 / 20,400 / 21,100; totals 73.96 / 81.00 / 90.17); Word exports 6 and 8 pages; every new source URL returns 200 and the three 2 CFR quotes match Cornell's text; tsc, eslint, build, unicode_guard and link_guard pass; deslop flags reworded.
- Check back: 17 Jan, 16 Feb, 18 Mar (same queries as above, plus how to score website proposals and website rfp scoring).

## 2026-12-19 wordpress-traffic-drop-speed (diagnosis rewrite, WordPress checklist, worksheet)

- Baseline (GSC, last 3 months to 18 Dec): 163 impressions, 0 clicks, average position 9.4.
- Title "WordPress Traffic Drop Diagnosis: Find the Cause in 2026"; H1 "WordPress Traffic Drop Diagnosis: Find the Cause Before the Fix"; description opens "Traffic fell? Check tracking first". Answer-first opening built on Google's traffic-drop guide (reporting glitch, technical, security or spam, algorithmic update, seasonality or changing interest), dated line "rechecked December 19, 2026".
- Patterns table moved under the first answer, with a new row for a sharp sitewide drop (Search Status Dashboard, Security issues, Manual actions, release log). Question H2s: why did my website traffic drop suddenly, did a Google update cause my traffic drop, how do you handle a sudden drop in website traffic (Search Console sequence, now with robots.txt and Sitemaps), how long does traffic take to recover.
- New H2 "WordPress settings to check against the drop date": Reading screen noindex setting (WordPress 5.3+), auto-updates and admin emails (5.5+), SEO plugin noindex/sitemap, cache/CDN/firewall, permalinks, Security issues report; links wordpress-april-2026-evidence. Verified against WordPress.org docs 19 Dec.
- Recovery section: the unverified "core-update assessment can extend beyond the rollout" line replaced with Google's core-update guidance (wait at least a full week after completion; a few months with no effect may mean waiting for the next core update). Path four links google-algorithm-updates and why-competitor-outranks-you and adds a conversions-by-landing-page check.
- Trimmed: "why no percentage" box merged into one sentence in the speed section; speed section to two sentences plus the test box; migration to three sentences (will-migrating-hurt-my-seo, migration guide, /services/wordpress-migration kept as the cluster money page for link_guard); /services/wordpress and /pricing links dropped; AI paragraph now "We don't promise". Related reading now the worksheet plus the two siblings.
- New download: public/resources/traffic-drop-diagnosis-worksheet.csv (16 hypotheses with what to check; columns for what fell, dates, evidence, result, owner).
- Sources: six primary sources (Google traffic drops, page experience, core updates, Search Status Dashboard, WordPress Reading screen, WordPress auto-updates), linked inline, listed with read dates and emitted as citation schema. dateModified and lastModified 2026-12-19.
- FAQs: "How do I check if my site is too slow?" removed; two added (Google update, recovery time); the rest answer-first.
- Checked: tsc, eslint, build, unicode_guard (only the known squarespace flag) and link_guard pass; deslop flags reworded. Other tool's icon hunks in page.tsx left unstaged.
- Check back: 18 Jan, 17 Feb, 19 Mar (impressions, clicks, CTR for wordpress traffic drop and website traffic dropped queries). Request indexing after deploy.

## 2026-12-19 ai-built-website-checklist (tothbot review)

- Baseline (GSC, 18 Sep to 16 Dec): 108 impressions, 7 clicks, CTR 6.48%, average position 6.1; by month Sep 29, Oct 47, Nov 19, Dec 13; every query anonymized. Indexed, last crawled 8 Dec.
- One title everywhere (title tag, H1, schema, blog card): "AI-Built Website Checklist: 8 Checks Before Launch". "And after changes" moved to the description. First words and URL unchanged.
- Answer-first opening listing the eight checks (uses "AI-generated website" once). Start-here box shortened so it doesn't repeat it.
- New H2 "Five problems that should stop a launch": table of dealbreakers mapped to checks 2, 3, 4, 6 and 8. "Why we check beyond the success screen" moved up under it.
- New question H2s: "What is needed to launch a website?" and "Is my AI-built website secure?" (journeys only, not a security assessment; the old scope-table sentence saying the same was cut). "Vibe-coded" used once in check 6.
- Trims: one Pass caveat in check 7, the "no universal promise" sentence in When to repeat.
- All 15 cited pages re-read 19 Dec. Builder rows updated: Lovable (code, visitor errors and failed connector requests; plan must include monitoring; checks use credits), Replit (uptime checks email you if the app goes down; paid plans, not Scheduled Deployments), Webflow (AEO agents need a Team or Enterprise plan and use AI credits). Bolt, v0, Wix, Framer unchanged. Stripe (Services Agreement prohibits live-mode testing with real payment details; duplicate webhook events), Resend (email.sent vs email.delivered), Google URL Inspection (Test live URL, View tested page, HTML tab; unicode arrow removed) and W3C Easy Checks confirmed.
- Builder table now "rechecked on 19 December 2026"; hero date line shows published and updated dates; Method note dated. Visible Primary sources list (15) with citation schema. dateModified and lastModified 2026-12-19.
- Checked: tsc, eslint, build, unicode_guard (only the known squarespace flag), link_guard pass. Scanner flags were all in unchanged text, left as is.
- Check back: 18 Jan, 17 Feb, 19 Mar. No query rows, so track page clicks and CTR. Request indexing after deploy. Live-site sample of AI-built sites belongs on lovable-site-not-showing-on-google if we run it.

## 2026-12-19 for-agencies-offer-custom-web-development (tothbot review)

- Baseline (GSC, 18 Sep to 16 Dec): 102 impressions, 0 clicks, average position 10.9; by month Sep 57, Oct 35, Nov 6, Dec 4. Top queries: white label css partner 15 (pos 11.8), web development partnership 7 (pos 14.4). Indexed, last crawled 15 Dec.
- Title and H1 "White-Label Web Development Partnership: How to Structure It (2026)"; URL unchanged. Answer-first opening defining white-label web development, linking /partners. Dated line: terms checked against /partners and /terms 19 Dec.
- Every commercial number aligned with /partners (read 19 Dec): referral 15% net-14, no minimums; white-label 35% markup example ($3,500 to $4,725, 25.9% gross margin before agency costs), one pilot then no minimums, mutual NDA, full source-code handoff, quote aimed within one to two business days subject to brief completeness, priority scheduling; joint venture 50/50 on jointly sourced clients. New models table replaces the three cards; source line under it; citation schema for /partners and /terms.
- Commercial terms: 30/70 for websites and 30/40/30 for the $10,000 tier (company-facts, 21 Nov); support line now says bugs in delivered work and missing scope are fixed at no charge after the window. Settlement "up to 10 to 12 business days" kept: it is on /terms (line 91), now attributed to it.
- Cut: experience claims ("outsourcing failures we have been called in to repair", "the one we see under-scoped most often"), the illustrative $5,000/$7,000 box (replaced by the /partners example), the duplicate disclosure paragraph, the BlogQuote, the "What to check in a delivery partner" section (accountability and change control folded into the matrix; signals box kept under the fit check), "What the agency can say" (merged into ownership), last three workable-model bullets, GoHighLevel paragraph (one link kept), top-nextjs-agencies-2026 and pagepro-alternatives links (one shortlist link kept).
- New question H2s: what is a white-label development partner, is white-label web development worth it for an agency (the four-ways list), how much does white-label web development cost. Step-by-step shortened to the /partners flow.
- Fresh angle: freelancer asking prices from our hand-read samples of 1 Dec 2026 (12 Upwork website-build listings: cheapest packages $90 to $100, largest $200 to $899, 8 to 12 pages; 5 Fiverr Pro gigs top packages $830 to $1,650), labelled asking prices, linking cheap-web-developer.
- FAQs answer-first (margin uses the /partners example; "Only if the agreements say so"; capacity "No."). The four Next.js/WordPress FAQs tothbot asked about belong to why-we-chose-nextjs-over-wordpress-2026, not this post (header error), so nothing removed.
- Checked: tsc, eslint, build, unicode_guard (only the known squarespace flag), link_guard pass; two scanner phrases reworded. Other tool's icon import split and CTA icon size left unstaged.
- Check back: 18 Jan, 17 Feb, 19 Mar on white label css partner, web development partnership, white label web development. Request indexing after deploy.

## 2026-12-19 website-portability (tothbot review)

- Baseline (GSC 18 Sep to 16 Dec): 98 impressions, 1 click, position 9.9; by month Oct 47, Nov 15, Dec 36. Top query "website builder tools with the best site export and migration options to avoid vendor lock-in" (12 impressions, position 10.2). Indexed, last crawl 8 Dec. seodata (US): export squarespace website 170, export website 90, export wix website 90, export webflow site 30.
- Re-read every source on 19 Dec: all vendor rows, licence lines and the Next.js/Sanity sources (59 pages, 92 quotes and list headings matched by script). Wix and Squarespace had reworded four quoted sentences since 8 Oct: Wix orders (scope note), Wix terms (revised 22 Oct; old "does not claim ownership" sentence no longer served, licence now cites Wix's site and content ownership help page), Squarespace design and Squarespace orders ("on every plan" removed, the page no longer says it). PORTABILITY_CHECKED moved to 2026-12-19, which also updates the service-page comparisons.
- Fragment quotes replaced or given their heading (new `listedUnder` field): Wix orders, Squarespace pages and posts (plus trial-site and "More than one blog page" items), Webflow images, Shopify products (now "moving products to a new Shopify store"), GoHighLevel domain. WordPress's "called and" typo kept with [sic]. Rows sharing one sentence say "Same sentence as the X row" instead of repeating it.
- Contradictions fixed: orders bullet now names only built-in exports, WooCommerce noted as needing its extension; domain bullet reworded (6 platforms sell domains, GoHighLevel registrant note).
- Title "Website Builder Export Options: What 8 Platforms Let You Take (2026)", H1 adds "Vendor Lock-In", opening names the least lock-in platforms with "if you control the hosting account". New H2s: which website builders let you export your site, what is vendor lock-in with a website builder, eight platform sections as questions, save-before-leaving and ask-before-signing as questions.
- Dealbreaker summary above the table; caption "as of"; our column set apart with a border and "(our terms)".
- Length: platform tables and licence quotes collapsed behind disclosures (rows stay in the HTML); domain sentences removed from the cancel steps; licence section cut to three sentences with the ownership-checklist link; save list cut to headlines linking website-migration-checklist; one cost sentence linking Wix, Squarespace and Webflow migration cost; leaving-webflow-2026 linked from Webflow. Visible text about 4,100 words, read time 35 to 18 min.
- Sources list now named by platform and topic with the host shown; citation schema carries the same names and URLs. FAQs reordered (least lock-in first) and cut to two sentences.
- Not changed: handover section (rests on company facts shown on /pricing and /ai-info, not /terms); author bio migration line kept: owner confirmed 19 Dec that our delivered client sites were WordPress migrations, and that we build on GoHighLevel and can move Webflow sites. Real export tests offered, not run (need the owner's OK for accounts).
- Checked: tsc, eslint, build, unicode_guard (only the known squarespace flag), link_guard pass; deslop 0.7 phrases per 1k, one repeated label reworded. Other tool's icon import split and CTA icon size left unstaged.
- Check back: 18 Jan, 17 Feb, 19 Mar on the long lock-in queries and export squarespace website. Request indexing after deploy.

## 2026-12-21 website-rfp-template (tothbot review, all six checks)
- Before: new page (published 18 Dec, rebuilt 19 Dec), indexed, last crawled 19 Dec 18:18 UTC; no Search Console data yet.
- Changed: "The 7 steps of a website RFP" list near the top (each step links to its section); new "What to ask shortlisted bidders in the interview" (15 of 27 had an interview or demo); bidder's-side H2 renamed "Common website RFP mistakes, from the bidder's side"; scoring H2 as a question; missing terms worked in once each (web design or website development, scope of work, evaluation criteria, scoring matrix, total cost of ownership, sitemap, site audit, 301); worked example reworded to what the numbers show (A second on build only, last on three years; A's $400 a month is over the example's $250 budget; C wins either way); content-move count 18 everywhere; ASU named for the two-week questions deadline; "all 22 that published criteria listed cost or value"; Oregon named on the price-separation rule; "14 of those set a question deadline"; Annex B phases separated by semicolons; "check your own procurement rules" by the downloads; pricing cut to one line (websites from $1,500 for up to 7 pages, systems from $10,000) plus the refund line; FAQs rewritten to open with the question's subject; redesign FAQ now "How do you write an RFP for a website redesign?"; new FAQ "How much does it cost to run a website RFP?". UK quotes kept (tothbot agreed).
- Parked: AI-for-RFP-writing angle as the first refresh in 30 to 60 days; pre-read offer wording for public buyers (owner to decide); "opens in Google Docs" until tested; re-check the Oregon quotes before the push (its page carries an under-review banner).
- Reasoning checks (22 Dec, tothbot): hero note names our conflict and the buyer-protecting rules; downloads box says the buyer's procurement rules come first, federal rules apply only to federal grant money, and the example's names and budget must be replaced; "small sample, read it as a pattern" moved above the counts table; Annex A points to the 15-page sample proposal; Annex B says why a fixed layout matters (23 asked for running costs, 4 supplied a form) and to use your own contract term; worked example says over-budget handling is the buyer's call and the bids illustrate arithmetic only; each scoring rule ends with its result; scoring sheet stated to give the same totals (73.96, 81.00, 90.17). Pre-read offer (owner approved 22 Dec): "We'll review a draft for anyone, whether or not we later bid, and we never use it to gain an advantage in the bidding", on the closing box and the FAQ.
- Follow-up (21 Dec): Oregon quotes re-checked against the live page, all four match word for word (formula, 0 to 5 labels, "Rate each proposal independently", "At no time should the evaluation committee"). Hawaii State Procurement Office added as a second source for the price formula ("(Low Bid / Offeror Bid) x Total Points"); no second source found yet for the price-separation rule (Georgia, Nebraska and Montana guides unreachable or moved).
- Watch: indexing and first impressions 4 Jan and 18 Jan 2027.

## 2026-12-22 gohighlevel-vs-wordpress (tothbot review, all six checks plus reasoning checks; title frozen)
- Before (20 Sep to 19 Dec): 95 impressions, 0 clicks, position 25.5; US 24 at 39.8. Top query "gohighlevel vs wordpress" 20 at 41.6; hosting and plugin queries at 14 to 56. Indexed, last crawled 11 Dec. seodata US: gohighlevel wordpress hosting 70, gohighlevel wordpress plugin 30.
- Re-checked 22 Dec against live sources: HighLevel $97 / $297 / $497 (the $497 card now reads "Founder", FAQ says "Pro"); hosting $10 ($9 annual), Utility $220 ($208), Unlimited $497 ($414); backups up to 30 days, staging, plugin auto-installed; WordPress.org now "over 83,000" plugins (was 74,000); LeadConnector 20,000+, tested to 7.1.5, 2.3 from 23 reviews (was 11); nested URLs still beta; WordPress 5.6 auto-update wording and sitemap contents match their sources; HighLevel pricing raw HTML 1,482 words, 1,009 KB, now has a canonical tag.
- Changed: new H2 "What do you get with HighLevel's WordPress hosting?" (three plans, specs from HighLevel's article, speed unproven until tested); new H2 "What happens to a HighLevel site if you stop paying?" (90-day retention, export advice, $27 pause; no site-export article found) plus a matching FAQ; speed section cut to one paragraph and a link to gohighlevel-website-speed; plugin test steps; result clauses on the short answer and two choose-when bullets; Where we sit says when we'd send people to the builder; upkeep paragraph says what to do when an update breaks a form, with the Care & SEO Plan line labelled as our price; SnippetBrain openers on forms, tracking, speed, SEO, cost, third option and five FAQs; "only when" attributed to HighLevel's docs; one checked date (22 Dec). spec-facts: HighLevel and plugin-count facts re-verified, plugin count updated.
- Not done: proof moved next to tracking claims (our raw-HTML check is about crawlable text, not tracking); a first-party maintenance number (no data); single audience (agency lines left as they are); Fresh Angle JavaScript-off test held until after the January title test.
- Follow-up (22 Dec, tothbot second read): duplicate "for one site" removed; hosting tiers named "Standard/Utility/Unlimited hosting" so they don't blur with the $297 Unlimited plan; hosting article noted as still current on 22 Dec; cancellation facts dated 22 Dec and the export line softened to "check with HighLevel before you rely on exporting"; agency upkeep line labelled; tracking opener reworded. Sibling agencies post checked: it already names the $497 plan both ways and has no plugin count, so nothing to fix there.
- Correction (22 Dec): the "couldn't find an export article" line was wrong; HighLevel's "Can HighLevel websites be exported?" (modified 10 Feb 2026, already cited by website-portability) says it doesn't support exporting websites to manage or edit elsewhere. Page and FAQ now quote it; both cancellation and export articles added to the sources.
- Watch: 5 Jan and 19 Jan 2027, hosting queries and "gohighlevel vs wordpress" positions.

## 2026-12-22 lovable-site-not-showing-on-google (tothbot review, all six checks plus reasoning checks; title frozen)
- Before (22 Sep to 20 Dec): 78 impressions, 0 clicks, position 19.1; US 16 at 29. Visible queries: "lovable website not showing on google" 9 at 18.4, one lovable.app subdomain 7 at 42.6. Indexed, last crawled 12 Nov. seodata US: lovable custom domain 30; no data for the other phrases.
- Re-checked 22 Dec: Lovable projects page (TanStack Start from May 13, 2026; June 22 for Enterprise; templates and remixes keep their stack; package.json check); Lovable SEO page (restricted, unpublished and branded workspace URLs never appear in search, connect a custom domain; review no longer runs Lighthouse; first scan starts on its own, Scan again reruns it); Lovable upgrade page (React + Vite to TanStack Start, 10 to 35 credits, reversible); Chrome 150 and experimental label for Agentic Browsing; Vercel 11.50% and 23.84%, published 17 Dec 2024; Anthropic crawler page lists agents, nothing on JavaScript.
- Changed: sales line moved from the opening to the closing box; opening names lovable.app vs custom domain; stack check (ask Lovable or package.json) and the upgrade option added; Step 1 says the checks apply to both stacks and that searching your own address is a different test from ranking; Step 3 names Googlebot and the two "currently not indexed" statuses; Step 4 count fixed (six checks, duplicate sentence cut); Step 5 links core updates generally and adds re-inspect and request indexing, plus a pointer to the four migration conditions; duplicate "never indexable" lines and the pull quote cut; the three-tile grid cut; scan wording matches the current docs; AI crawler section and FAQ open answer-first, Anthropic source added; FAQ openers rewritten; cost FAQ tied to page count and the $10,000 systems tier.
- Added later on 22 Dec: our own two-site test, repeated (plain and Markdown requests 3 rounds, 6 Google Rich Results runs, missing page, sitemap, canonical), raw files in docs/research/datasets/lovable-crawl-test. This replaces the "not done" note below.
- Not done: a first-party curl vs URL Inspection test (owner has no older Lovable project, 22 Dec; dropped, the page stays on vendor docs and Google's URL Inspection); edge and bot-blocking section held until after the January title test.
- Watch: 5 Jan and 19 Jan 2027.

## 2026-12-22 wordpress-migration-cost (tothbot review, all six checks plus reasoning checks; title frozen)

- Before (22 Sep to 20 Dec): 85 impressions, 0 clicks, position 31.1; US 39 at 27.3. Top queries: "wordpress migration cost" 23 at 19.5, "website migration costs" 17 at 59.2, "wordpress to next.js migration agency" 12 at 38.1. Indexed, last crawled 15 Dec. seodata US: no data for the four phrases.
- Re-checked 22 Dec: Kinsta migration page (title "Unlimited Free WordPress Migrations From All Hosts"); SiteGround transfer article (free Migrator plugin, one free professional migration for new clients, more are paid); WordPress.com pricing (free, $4, $8, $25, $45 billed annually; free domain for the first year on annual plans). Settlement days match our terms page.
- Changed: opening states Starter covers up to 7 pages and uses SiteGround's current offer; page count sets the starting tier, templates, data and integrations move the quote (takeaways, tier box, tier intro, cost FAQ); Care & SEO Plan running cost added (labelled our price) plus a running-cost FAQ; pull quote and five-tile grid cut; second Kinsta/SiteGround passage shortened; "$0 to five figures", "every inventory" and "called in to finish" softened; "so" clauses on templates and mid-project pricing; MyCustomPatches labelled a separate business; quote heading names agencies and the agency phrase used once; rankings, worth-it, professional-scope and plugins FAQs answer-first; dates set to 22 Dec.
- Held: AI-coding-tools fresh angle until after the January title test.
- Watch: 5 Jan and 19 Jan 2027.

## 2026-12-22 woocommerce-low-conversion-rate (tothbot review, all six checks plus reasoning checks; title frozen)

- Before (20 Sep to 19 Dec): 51 impressions, 0 clicks, position 6.5, no US impressions; "woocommerce low conversion rate" 43 at 6.2. Indexed, last crawled 8 Dec. seodata US: woocommerce conversion rate 20, increase woocommerce sales 10.
- Re-checked 22 Dec: WooCommerce source on GitHub (30-variation threshold, guest checkout label and default, 11/9 classic billing fields, shipping-address setting off), the 7.8 cart fragments and 8.3 blocks posts, order statuses doc, GA4 benchmarking and Purchase journey help pages, Contentsquare. IRP now leads with November 2026: 2.12% overall; 0.19% to 5.80% across its 19 sector pages. Dynamic Yield's benchmark address now redirects to a Mastercard product page.
- Changed: sales line out of the opening; every section and all six FAQs answer-first; order statuses, GA4 event names and the Purchase journey report named; each funnel stage links to the section that covers it; small-store note on thin segments; our 7 Dec test-store result (59 ms to 312 ms with a simulated 250 ms carrier rate) placed next to the checkout claim; Statista, Salesforce and Adobe figures cut; Shopify checkout paragraph cut; "most common false alarm we see" cut (no data behind it); first link no longer goes to a Shopify post; closing box says what the free audit and the written review return. spec-facts: seven facts re-verified, IRP facts replaced.
- Held: order-status versus GA4 staging test until after the January title test. No case study linked, because none is a WooCommerce conversion repair.
- Second opinion on the edited page (tothbot, 22 Dec): "ready after quick edits". Applied: IRP read date in a full sentence, Dynamic Yield cut to two sentences, checkout test says it does not measure lost orders, shipping rebuild line softened, wc-ajax check restored, one price line in repair or rebuild. Not applied: "glued" pull quotes (plain-text paste only; they render as blocks).
- Watch: 5 Jan and 19 Jan 2027.

## 2026-12-22 how-to-speed-up-your-website (tothbot review, all six checks plus reasoning checks; title frozen)

- Before (last 90 days to 22 Dec): 51 impressions, 0 clicks, position 7.6, no US impressions; only visible query "page speed insights localhost" 1. Indexed, last crawled 16 Sep. seodata US: website speed optimization 1,000; how to improve website speed 320; why is my website slow 90; how to speed up your website 30.
- Re-checked 22 Dec: web.dev thresholds, LCP and HTTP cache guides; PageSpeed Insights "about" page (CrUX, 28 days, origin fallback, score bands); Lighthouse overview (DevTools tests local and signed-in pages); MDN defer and async.
- Measured 22 Dec: three mobile and three desktop PageSpeed runs of this page (median 98 and 100, LCP 1.7 s and 0.6 s, 819 KB and 877 KB). Data and script in docs/research/datasets/speed-guide-pagespeed-2026-12. Replaces the 2 Aug single run, which had no LCP.
- Changed: direct-answer opening; new "Why is my website slow?" symptom table linked to the checks; new "What should you do first?"; localhost answer in the tools section and FAQ; all 12 checks rewritten answer-first for an owner; crawler block cut to two sentences; platform-ceiling box, AMP, 3-second, rankings and CDN FAQs cut; A Step Above Medical 62 to 99 placed next to the 90+ handover target (one run each, stated); prices, payment split and refund line in one place; free audit is now the main next step, the call second. About 4,400 words to about 3,700 including navigation.
- Held: actually removing the 78 KB of unused JavaScript and publishing a before and after (code work, not copy).
- Second opinion on the edited page (tothbot, 22 Dec): applied free audit as the button and the call as the second link, "stop tuning" softened to field data and retesting, clearer server-wait test, test-by-region line restored, clearer table link. Kept: the A Step Above Medical result (named client with an approved case study, one run each already stated).
- Watch: 5 Jan and 19 Jan 2027.

## 2026-12-22 what-is-llms-txt (tothbot review, all six checks plus reasoning checks; title frozen)

- Before (last 90 days): 40 impressions, 0 clicks, position 2.7, no US impressions, queries hidden. Indexed, last crawled 14 Sep. seodata US: llms txt 2,900; llms.txt generator 260; llms.txt example 30.
- Re-checked 22 Dec: llmstxt.org v2.1; Google's AI optimization guide; Ahrefs' 137,210-domain study (15 June 2026); Lighthouse llms-txt audit source; the Anthropic and Perplexity files (200, plain text); Shopify, Wix, Squarespace, Webflow and Yoast help pages. Measured: our homepage 377,738 bytes of HTML, llms.txt 53,031 bytes with 170 link lines, llms-full.txt 39,846 bytes.
- Errors fixed: said we have no llms-full.txt (we do, since 28 Nov); said every build ships with llms.txt (it's by scope); "Cursor, GitHub Copilot and RAG frameworks read llms.txt" (no official source found, removed); "ten to thirty links" (the specification sets no number, and ours has far more); minimum project size (we have none); "makes accurate citations more likely" (no evidence).
- Changed: new "Do I need an llms.txt file?"; copyable example file; robots.txt, sitemap.xml and llms.txt table; platform table (Shopify and Wix create one already); generator, llms-full.txt and after-publishing sections; "so why bother?" next to the 97% figure, with Ahrefs' sample limit; every section and FAQ answer-first, one FAQ added; ending matches the offer, free audit is the main button.
- Held: full versus short file test with ten questions (needs the owner's OK for paid API use); 30-day log count of requests to both files.
- Second opinion on the edited page (tothbot, 22 Dec, main text pasted, tables and FAQs summarised): small fixes first. Applied: what the 97% covers, "harmless" removed, bot names in the Ahrefs box, what to do with an auto-made file. Its wording for the coding-tools line had no source, so the line now cites Ahrefs. Links it asked to restore were already on the page.
- Watch: 5 Jan and 19 Jan 2027.

## 2026-12-22 google-universal-commerce-protocol-what-it-means-for-your-store (rebuilt from the tothbot review; title and H1 frozen)

- Before (last 90 days): 36 impressions, 0 clicks, position 23.9, US 4. Queries: google universal commerce protocol 4 at 85.2; ucp status small merchants 2 at 42.5. Crawled, currently not indexed (last crawl 11 Dec). seodata has no US volume for the six UCP terms tried.
- Checked 22 Dec on official pages: Google Merchant Center help, UCP FAQ, integration hub overview and 10 Dec post; Shopify Help Center; WooCommerce 11.4 post, release notes and 19 Nov payments post; BigCommerce's October article.
- Our own check: /.well-known/ucp on 12 retailers, 9 returned a profile, 2 returned 404, 1 blocked (docs/research/datasets/ucp-profile-check-2026-12).
- Changed: rebuilt around "what does my platform already do, and what's left for me". Added a status block, platform table, self-check, Shopify steps and off switch, WooCommerce 11.4, five steps in order. Cut the three phases, the UCP/MCP/A2A/AP2 table, the eight-domain audit, request verification and the headless CMS FAQ. All nine FAQs rewritten. About 3,090 words to about 2,000. Main button is now the free page review.
- Rounds 3 and 4 ran on the rebuilt text (Pro model), so they also served as the second opinion. Applied: test limits stated, "no rebuild" limited to Shopify and WooCommerce, BigCommerce in the rebuild answer, checkout is optional, staging-test reason, year made clear. Kept: "generally available" and "more would join soon" (both in Google's 10 Dec post), Google Pay (Google help page).
- Recheck: UCP access by platform in late January 2027, because the Canada and Australia hub rollout is due early in 2027.
- Watch: indexing after the push, then 5 Jan and 19 Jan 2027.

## 2026-12-22 last 16 posts of the queue (posts 18 to 33; titles and H1s frozen)

Each post had a full tothbot review on the old text, a rewrite, and a final read by tothbot on the new text. Search Console window: 20 Sep to 19 Dec 2026, 0 clicks on all 16. seodata US volumes: core web vitals 3,600; how much does a website cost 2,400; google algorithm updates 1,600; answer engine optimization 880; cms market share 110; website developer agency, web accessibility statistics and nextjs vs wordpress 30 each. No volume returned for the main terms tried on 18, 19, 23, 24, 25, 27, 30 and 33.

| # | Post | Impressions, position (US) | Last crawl | Main change |
|---|---|---|---|---|
| 18 | which-website-builders-can-go-headless | 40, 5.5 (2) | 19 Aug | API table; plain-request test of public sites |
| 19 | shopify-plus-still-slow | 37, 7.9 | 19 Sep | Own data: outside scripts outweighed store code on 23 of 42 product pages |
| 20 | website-developer-agency | 27, 30.9 (6) | 24 Oct | New data set agency-site-check-2026-12: 12 of 13 loaded, 1 linked a priced page |
| 21 | aeo-playbook-built-into-every-website | 27, 14.6 (20) | 24 Oct | Eleven-step table |
| 22 | google-algorithm-updates | 22, 38.3 (2) | 15 Dec | "Which update matches your drop" table |
| 23 | ai-referral-revenue-2026 | 17, 34.5 | 21 Dec | Both dated readings on the first screen |
| 24 | woocommerce-migration-cost | 15, 17.5 | 24 Oct | Data move separated from rebuild |
| 25 | web-accessibility-glossary | 16, 10.3 | 17 Aug | Four checks, US law section |
| 26 | how-much-does-a-website-cost | 21, 20.7 (7) | 15 Dec | First-year breakdown first |
| 27 | do-you-own-your-website | 12, 12.4 | 24 Oct | "Check what you own" table |
| 28 | web-accessibility-statistics-2026 | 8, 6.6 | 8 Dec | Key-figures table, own August scan |
| 29 | why-we-chose-nextjs-over-wordpress-2026 | 7, 11.6 | 29 Oct | Side by side, what we gave up |
| 30 | is-it-cheaper-to-build-your-own-website | 4, 8.5 | 15 Sep | Break-even hourly value |
| 31 | core-web-vitals-explained | 4, 34.5 | 29 Oct | Own data: 20 of 26 stores failed the lab test and passed with real visitors |
| 32 | cms-market-share-2026 | 4, 5.0 | 30 Nov | W3Techs reading of 22 Dec, change since 2022 |
| 33 | ai-search-visibility-tracking | 3, 8.7 (1) | 8 Dec | Free test first, linked-not-named section |

- Checked 22 Dec: Google Search Status Dashboard, W3Techs, WebAIM Million 2026, ADA.gov, WCAG 2.2, Shopify Help, Wix and WordPress.com prices ($4, renews at $5), LitExtension, WooCommerce API docs.
- Final read, applied: answer-first openings, plain explanations of technical terms, opinions labelled as ours, unsupported lines cut, a next step for legal worry (25, 28), a refusing developer (27), an app vendor who blames the theme (19), leaving us (29) and a stuck DIY build (30).
- Final read, not applied: merging glossary terms (the title promises 29); sources it couldn't see because links don't show in pasted text; author bios kept; new proof lines we have no dated evidence for; its ten-question assistant test for 33 (not run).
- Microsoft 365 ($7.00) and Webflow Starter limits on 26 re-read on 22 Dec, both unchanged.
- Watch: indexing after the push, then 5 Jan and 19 Jan 2027.

### Second read of three earlier posts (same day)

- gohighlevel-vs-wordpress: 2.3 plugin rating now described as low; attribution answer first; two plain explanations.
- lovable-site-not-showing-on-google: "do this first" in the opening; ownership wording matches our terms.
- wordpress-migration-cost: fixed `&apos;` showing as text in a list; claims about agencies and published averages softened; pointer to the Next.js post corrected, because that post no longer holds the cost arithmetic.

### Confirmation read of all 19 posts (same day)

Tothbot read each corrected text once more (Pro), looking only for contradictions, errors and unclear sentences. Applied: wording fixes on all 19. Real slips fixed: the word "slightly" against "worse" (28), the $1,500 cash saving against $700 with time counted (30), delivery time for large sites now matches our published 3 to 6 weeks (29), and a 2023 column so readers can check Shopify's dip (32). wordpress-migration-cost gained three worked tier examples. Not applied: "44 updates" was questioned but is right (44 updates plus 2 ranking-issue rows); labels it read as joined to sentences are separate elements on the page.

## 2026-12-22 four StackGuide and cost posts (titles and H1s frozen)

Search Console, 90 days to 19 Dec 2026; seodata US volumes.

| Post | Searches seen | Main change |
|---|---|---|
| supabase-vercel-cost | supabase pricing 48 at 9.3 (4,400 a month); supabase pricing calculator 7 at 4.7 | Free, Pro and Team table; bill calculator tested against spec-facts |
| website-rebuild-cost-2026 | website rebuild estimate 24 at 10.3 | How to estimate; accounts and order history section; timelines match /pricing; one unsupported line removed |
| website-monthly-running-cost | how much does a website cost per month 20 at 14 (880 a month) | Cost by type table; paying monthly |
| class-registration-software-vs-custom-booking-system | class registration software 178 at 19.9 (390 a month), class enrollment software 118 | Quick picks; free options and their limits; ratings; wrong claim that every CPR tool connects to the certifying body corrected |

- 25 vendor facts re-read on 22 Dec, one change (Hostinger first term $2.99/mo, $143.52 upfront). Ten facts added.
- Tothbot review before the edits and a final read after. Not applied: publishing invoices as proof; notes on labels that only ran together in pasted text.
- Vercel says Flat Rate CDN stops covering ISR Writes events from 20 January 2027. Meaning unclear, left off the page; recheck then.
- Watch: indexing after the push, then 5 Jan and 19 Jan 2027.

## 2026-12-23 plugin security, slow WooCommerce, headless commerce, Shopify app costs (titles and H1s frozen)

Search Console, 28 to 90 days to 19 Dec 2026; seodata US volumes.

| Post | Searches seen | Main change |
|---|---|---|
| wordpress-plugin-security-2026 | queries hidden; 1,779 impressions in 28 days (wordpress plugin security 720 a month) | What to do this week, Am I affected table, WP Rocket (CVE-2026-125812), WordPress and PHP version-share dataset, December PHP fixes; about 1,700 words shorter |
| woocommerce-too-slow | checkout slow 180 at 49, add to cart slow 126 at 33 | Start with the part that's slow table; add to cart, checkout and admin sections; test store kept |
| what-is-headless-commerce | headless commerce 1,084 at 33.4 (1,600 a month) | Plain definition, benefit and cost table, shorter; Medusa licence corrected; two quotes removed |
| shopify-app-costs-real-monthly-bill | shopify mobile app pricing 240 at 34, development cost 87 at 58 | Prices and calculator first, mobile and custom app cost factors, one section on cutting the bill replacing eight audit steps; FAQs 13 to 10 |

- New dataset: docs/research/datasets/wordpress-version-share-2026-12 (WordPress.org stats, 22 Dec 2026).
- Tothbot review before and a final read after. Not applied: publishing invoices or clients' patch times as proof; re-running the 44-store test now (possible in January).
- Watch: 5 Jan and 19 Jan 2027.

## 2026-12-23: headless Shopify, EmDash, WordPress AI security, Agentic Browsing

- **shopify-headless** (278 impressions, position 38.8 in 28 days to 21 Dec): about 3,850 to 2,350 words. Cost table kept; cost factors, after-launch costs, Oxygen/Plus, going back to a theme and SEO steps answer the queries directly. Oxygen hosting re-read 23 Dec.
- **cloudflare-emdash-wordpress-replacement** (169, 38.4): about 5,500 to 2,400 words. EmDash vs WordPress table, pricing, plain should-you-move section. Facts re-read 23 Dec (1.8.0, 433 registry plugins, 30-call limit; "five minor releases" was wrong, it is eight).
- **wordpress-ai-security-risk-2026** (116, 26.2): about 3,600 to 1,850 words. Risk table, seven steps, 16 AI Engine advisories refreshed to 10 Dec. Corrected a line that said the missing-permission flaws only affected logged-in users.
- **agentic-browsing-pagespeed-score** (119, 42.3): 13 to 8 minutes. The 30-site test was rerun on 22 Dec on Lighthouse 13.9.0 (`agentic-30-sites-2026-12`).
- **Correction in our own data:** the 30 Nov summary counted a check as passed only at a score of exactly 1. Lighthouse's pass mark is 0.9. Layout shift failures were 4, not 9; sites passing every scored check were 11, not 9. The script, summary.csv and README are fixed and the page says so. "Most sites are scored on three" was also wrong: 15 of 30 were scored on two.
- Not applied from outside review: rerunning the EmDash import on our own WordPress sites, monthly price and advisory history, publishing invoices or client patch times.
- Titles and H1s unchanged. Check back 6 and 20 January 2027.

## 2026-12-23: Stocky, Meta tracking, HighLevel (2), $5,000 website, workflows, booking, catalog, build vs buy, software budget, rebuilding a system, AEO glossary

Titles and H1s unchanged on all twelve. Search Console 28 days to 21 Dec 2026; seodata US volumes.

| Post | Seen in search | Main change |
|---|---|---|
| shopify-stocky-sunset-date-2026 | 51 impressions, position 22.7 | About 3,000 to 1,250 words. Dated status table, can and can't do list from Shopify's own guide, dated log of Shopify's wording |
| fix-meta-ad-tracking-2026 | 68, 28.5 | About 3,900 to 1,500 words. Causes table, 30-minute test |
| gohighlevel-keep-crm-replace-website | 69, 36.7 | About 4,700 to 1,800 words. Lead test table kept; PHP question answered |
| best-website-builder-for-gohighlevel-agencies | 60, 16.9 | About 5,700 to 1,900 words. 50-client cost table on month-to-month prices; Simvoly and Duda extra-site prices added (both now published) |
| custom-website-5000-whats-included | 22, 26.2 | About 3,250 to 1,500 words. Table from $500 to $10,000. The old example was a booking system, which starts at $10,000; now said plainly |
| how-to-document-business-workflows | 52, 48.8 | Free Excel template (public/resources/workflow-documentation-template.xlsx) |
| online-booking-small-business-website | 9, 21.8 | Prices re-read, Square added, setup steps, venue section |
| product-catalog-website-without-cart | 9, 12.8 | Four ways to build it first; developer example moved down |
| build-vs-buy-software-2026-cost-comparison | none | About 3,650 to 1,350 words. Three-year cost for ten people. The page said we don't publish a CRM price; the service page says from $10,000, so it now matches |
| how-to-budget-for-custom-software | none | First-year example at published prices |
| when-to-rebuild-an-aging-system | 1 | Six signs, repair or connect or rebuild table, how to switch |
| aeo-web-performance-glossary | "aeo glossary of terms every seo should know" 55 at 7.8 | Eight terms to learn first; Agentic Browsing line corrected to match our December data |

- Numbered and bulleted lists on StackGuide pages had lost their markers; fixed in StackGuide.module.css.
- HubSpot's prices could not be re-read on 23 Dec (page is built with JavaScript). The page gives the 15 Dec reading and says so.
- Outside review before or after each rewrite. Not applied: monthly reruns of the HighLevel test, publishing store-against-Meta gaps, doubts about delivery times and free bug fixes (both confirmed by the owners).
- Check back 6 and 20 January 2027.

## 2026-12-23: second pass on 24 posts, six checks each

Sixteen posts had been reviewed with all six checks in one message. Each check was asked again on its own (next questions, entities, fresh angle, answer paragraphs, fact check, jobs and dealbreakers), then the edited text of all 24 posts got a final read with a data-set question. Titles and H1s unchanged.

| Post | Main change |
|---|---|
| what-is-headless-commerce | AI shopping answer from Shopify's docs, plainer table labels, Medusa license linked |
| class-registration-software-vs-custom-booking-system | New table: monthly cost at 25, 100, 200 and 400 registrations. Picks by school type, AI crawler access, ownership wording |
| shopify-app-costs-real-monthly-bill | Answer first ($0 to about $150 an app), leads for each section, dates on the billing examples corrected |
| woocommerce-too-slow | Answer first, WooCommerce 11.4 AI shopping section, order of checks matches our test (extra carts add little server time) |
| shopify-headless | Headless defined, first-year floor $5,468, checkout limit in plain words, 90 score described as a target |
| cloudflare-emdash-wordpress-replacement | Stay-on-WordPress line, Cloudflare AI bot settings, "converted a test file" not "moved a site", Next.js check extended to 1.8.0 |
| supabase-vercel-cost | What each service does, what the $45 leaves out, spend cap near the top, who holds the hosting account |
| wordpress-plugin-security-2026 | "Am I affected?" first, hacked-site heading, softer patch-timing claims, technical steps in plain words |
| website-rebuild-cost-2026 | Payment splits, worked estimate, "yours once you've paid in full" everywhere |
| website-monthly-running-cost | Yearly totals, what the range leaves out, installments separated from the normal split |
| agentic-browsing-pagespeed-score | 30-site finding first, many sites scored on two checks, WebMCP form attributes from Chrome's docs |
| wordpress-ai-security-risk-2026 | Version check in the opening, flaw table in plain words, OpenAI files row corrected to "read or delete" |
| shopify-stocky-sunset-date-2026 | Export first, POS Pro price, Stocky APIs stopped on 31 August (Shopify's page), read-only dates explained |
| fix-meta-ad-tracking-2026 | Causes in the opening, Pixel explained, who should own the Pixel, when the free setup isn't enough |
| gohighlevel-keep-crm-replace-website | HighLevel's end-of-life note on old API keys linked, build time, payment, care plan and refund, clearer test table |
| best-website-builder-for-gohighlevel-agencies | Webflow team fee added ($24 or $42), note for business owners, exit wording made consistent, AI-readability check |
| custom-website-5000-whats-included | Own booking system separated from a ready-made tool, hosting account under a plan |
| how-to-document-business-workflows | Watch a real order, AI line softened |
| online-booking-small-business-website | Wix paid plan and Square's higher free-plan card fee stated |
| product-catalog-website-without-cart | Link to the ten-plugin data, plainer list wording |
| build-vs-buy-software-2026-cost-comparison | AI charges "depend on the vendor", build time by quote, Salesforce date |
| how-to-budget-for-custom-software | $45 and $500 explained as different things, Vercel budget alert against pause |
| when-to-rebuild-an-aging-system | Ends or Ended on every date, when to replace against rebuild |
| aeo-web-performance-glossary | Plainer definitions, 24-site data linked |

Data sets: one built this pass (cost by volume, worked out from published prices). Nine needed none, because the page already has its own data. Two asked for data we had already published, which is now linked (quote plugins, AI crawler access). The other twelve ideas weren't built: most need client invoices, job histories or order records (permission first), and three are new work for later (a Meta test-order run, an EmDash import with the Exporter plugin, booking costs at 3, 10 and 25 staff).

Not applied, and why:
- Client invoices, usage figures, job histories and before/after order errors: private, need permission.
- Webflow "$25" clash between two posts: not an error. Premium is $25 a month paid yearly and $39 month to month; Basic is $25 month to month.
- Limits on free bug fixes, no minimum project size and refund timing: confirmed by the owners.
- Cloudflare blocking AI bots by default on pages with ads: the current docs say new domains allow them.
- AI-assistant visits showing as direct in Meta: no official source found.
- Prices of the ten alternatives on supabase-vercel-cost: not re-read; the page gives their date, 18 November.
- Cart tests with JavaScript off, a WebMCP push, cutting sources, FAQs, tables or whole sections, and anything that changes a frozen title.

Checked: tsc, eslint, build, all guards, schema, dates, tests, links, phone and desktop pictures. Check back 6 and 20 January 2027.

## 2026-12-23: third pass, the 16 queue posts of 22 December and two missed posts

The 16 posts below were reviewed on 22 December with all checks in one combined message, and without a separate answer-paragraph check. Each of the six checks was asked again on its own, vendor facts were re-read on official pages, and the edited text got a final read. Two posts had never been on the queue list and got the same treatment. Titles and H1s unchanged.

| Post | Main change |
|---|---|
| sanity-vs-supabase | First full review. Supabase table default from 30 October 2026, costs marked "from", plainer FAQ |
| wordpress-to-nextjs-migration-agencies | First full review. Five agencies re-read 23 Dec: four prices or offers had changed |
| which-website-builders-can-go-headless | Plan and request-limit columns from vendor docs, questions before signing, staff keep the same admin |
| shopify-plus-still-slow | What Plus is, no-code steps, Shopify's own speed limits, AI shopping section |
| website-developer-agency | Direct answers, build times, a real project, monthly cost with and without a plan |
| aeo-playbook-built-into-every-website | First job this week, citation against mention, OpenAI and Google sources linked |
| google-algorithm-updates | Wait-or-act answer, "Could it be AI answers instead?", speed answer no longer contradicts the list |
| ai-referral-revenue-2026 | One-store limit up front, missing space before a number fixed, plainer method note |
| woocommerce-migration-cost | Shopify app rating with review count, times, care plan, Magento quoted separately |
| web-accessibility-glossary | Fix order, scan against overlay against audit, plainer definitions, December scan added |
| how-much-does-a-website-cost | Time column, builder price table, system against store, fixed against hourly |
| do-you-own-your-website | Owning against controlling, message to send the developer, our own terms under one heading, bot settings row |
| web-accessibility-statistics-2026 | Platform and lawsuit answers first, AI agents (Google's guide), new scan of our own site |
| why-we-chose-nextjs-over-wordpress-2026 | Price and time under the table, decision steps moved up, care plan named, AI-readability row |
| is-it-cheaper-to-build-your-own-website | Wix plan that takes payments ($29), small-job prices, $20 example explained |
| core-web-vitals-explained | "First thing to try" column with owner and developer jobs, small-site answer moved up, CrUX Vis |
| cms-market-share-2026 | Share shouldn't decide the system, starting points by platform, plainer trend wording |
| ai-search-visibility-tracking | AI visibility defined, separate Google AI report open to all sites since 31 August, AI SEO price |

Data set built: `datasets/own-site-axe-2026-12` (axe-core on every page of the live site). Two scans on 23 December agreed: 62 problems on 8 of 180 pages (61 low contrast, 1 list markup). All eight were fixed and scanned clean locally, including a washed-out label on the security page (row opacity). The fixes also touch how-to-migrate-wordpress-to-nextjs, website-migration-checklist, wordpress-vs-nextjs, the app bill calculator and the A Step Above Medical case study.

Not applied, and why:
- Shopify's "0.25 or more is poor" kept: that is the wording on Shopify's help page.
- Glossary entries kept: other pages link to them and precision is their job.
- Refund timing, delivery times and "WordPress peaked in 2022" (title) kept: confirmed terms, or frozen until January.
- Paid AI tracker prices, reply times and how long a monthly check takes: no figure we can stand behind yet.
- WHOIS, robots.txt, WAVE and AI-answer data sets on other companies' sites: ideas for later.
- pagepro-alternatives: outside review says leave it. Impressions look automated and titles are frozen. On 3 January check backlinks once; if there are none and it is under 100 sessions, redirect it to top-nextjs-agencies-2026.

Checked: tsc, eslint, build, guards, schema, dates, tests, links, phone and desktop pictures. Check back 6 and 20 January 2027.

## 23 December 2026: registration guide worked example, and a Shopify demo

- class-registration-software-vs-custom-booking-system: the four demo situations became one worked group booking (payment, later class, refund, certificate) with a "What staff still do" column. Every step was read in the training portal's own code. Refunds are sent in Stripe by staff; the portal records them.
- /services/shopify now leads with House Hours, a labelled Shopify storefront demo, at /work/shopify-storefront-demo. Code is in its own folder outside this repo. Products, prices, stock and cart come from Shopify's public sample store. The product pictures are our own renders, because Shopify states no licence for its sample photos.
- website-migration-cost-2026: compared before and after the 5 December rewrite (read-only, no edit made). Decide once the January 2027 core update has finished.

Checked: tsc, eslint, tests, claims, build, axe, phone and desktop pictures. Check back 6 and 20 January 2027.

## 23 December 2026: internal link audit

Tool: scripts/internal_link_audit.py on a production build of commit fe151f00. 189 sitemap pages and 23,850 links counting menus and footers. That's the 180 pages of the same day's axe scan plus 8 new French and German pages and /work/shopify-storefront-demo. No broken, redirected, empty or unreachable links before or after. Links inside page content, with status and link text: datasets/internal-links-2026-12/links.csv (3,340 rows; French and German pages were checked but aren't in the file).

Impressions below are Google Search Console web search, all countries, 23 September to 21 December 2026.

- Query "wordpress to next.js migration services": how-to-migrate-wordpress-to-nextjs 172 impressions at position 52, /services/wordpress-migration 82 at 54, wordpress-to-nextjs-migration-agencies 19 at 78. Our own links now point at one page per intent: the service page for "services", wordpress-to-nextjs-migration-agencies for "wordpress to next.js migration agency", the how-to post for the steps. This doesn't guarantee a position.
- The how-to post and the agency list link to the service page near the top. 42 pages link to it from their content, in 21 wordings. The most used are "WordPress migration" (9 pages), "WordPress and website migration services" (9), "WordPress migration service" (5) and "WordPress to Next.js migration services" (5).
- wordpress-to-nextjs-migration-agencies had no links from other posts and now has three.
- Service pages no post linked to: landing page (now 4 posts), AI automation (2), medical (1), nonprofit (1).
- Posts with no service link: four of six now have one. The two accessibility posts wait until the accessibility service page exists.
- Posts no other post linked to: cms-market-share-2026 (now 1) and product-catalog-website-without-cart (2). shopify-stocky-sunset-date-2026 went from 1 to 2.
- 27 scrolling tables can now be reached with a keyboard. Tested with real Tab and arrow keys at 390 px on the 14 pages that hold 26 of them: all 35 tables on those pages take focus, show a focus ring, scroll and let go. Not tested: the results table in the free audit, which only shows after an audit runs.

- axe scan of all 189 pages at 390 px: two faults, both fixed after fe151f00. The copyable scorecard on cheap-web-developer couldn't be reached with a keyboard, and the review note on /services/training-business-websites was dark text on a dark panel (1.47:1).
- Structured data on aeo-playbook-built-into-every-website, google-algorithm-updates and is-it-cheaper-to-build-your-own-website said 22 December while the page and post list said 23. All now say 23, the day the text changed.

fe151f00 holds links and table attributes only. No title or H1 changed, and no lastModified date moved because of a link.

Posts changed: agentic-browsing-pagespeed-score, ai-referral-revenue-2026, ai-search-visibility-tracking, custom-website-5000-whats-included, gohighlevel-keep-crm-replace-website, gohighlevel-vs-wordpress, how-long-does-a-custom-website-take, how-much-does-a-website-cost, how-to-achieve-100-pagespeed, how-to-document-business-workflows, how-to-migrate-wordpress-to-nextjs, how-website-speed-affects-seo, is-it-cheaper-to-build-your-own-website, leaving-webflow-2026, nextjs-sanity-stack, pagepro-alternatives, payload-cms-pricing, sanity-pricing, top-custom-web-development-agencies-usa-2026, top-nextjs-agencies-2026, webflow-user-accounts-sunset-date-2026, website-redesign-cost, website-rfp-template, why-competitor-outranks-you, why-we-chose-nextjs-over-wordpress-2026, wix-vs-custom-website, wordpress-ai-security-risk-2026, wordpress-migration-cost, wordpress-to-nextjs-migration-agencies, wordpress-vs-nextjs. Also: src/app/tools/shopify-speed-check/page.tsx, src/app/tools/website-quote-check/page.tsx, src/components/audit/AuditWidget.tsx, src/components/blog/TopicUpLink.tsx.

Left for January:
- "webflow migration cost" (252 impressions) and "webflow migration cost 2026" (179) are split across website-migration-cost-2026, webflow-true-cost, leaving-webflow-2026 and webflow-migration-cost. Earlier notes name two different owners, webflow-migration-cost and webflow-true-cost, so settle that first.
- pagepro-alternatives: recheck on 3 January.
- Title test, once Google's January 2027 core update has finished.
- After the deploy: axe on the live site. The 62 problems on 8 pages found on 23 December are fixed in an earlier commit that isn't live yet.

Check back 6 and 20 January 2027.

## 23 December 2026: accessibility check of our own site

Tool: axe-core 4.11.1 (WCAG 2.0, 2.1 and 2.2 A and AA rules, target size switched on) plus our own scripts pressing real keys in Chromium, on a local production build. This is our own testing, not an outside audit, and no one has used the site with a screen reader yet.

Passed before any change, all 189 sitemap pages:
- Desktop axe at 1280 px: 0 problems.
- 320 px wide (the same as 400% zoom), with and without the WCAG text-spacing settings: no page scrolls sideways.
- Every page has a skip link, one H1, one main area, a page language and a text description on every image.
- Menus, dropdowns, popup form and cookie settings: focus moves in, Escape closes, focus goes back. Contact form errors are written in words and tied to their fields. The video review has captions and a transcript.

Found and fixed:
- Form field outlines were 1.5:1 to 2.4:1 against the page (3:1 needed). Now at least 5.1:1 on all 81 fields checked. Hint text was 2.5:1 to 3.4:1 on some fields (4.5:1 needed). Now at least 6.2:1.
- Tab walked out of the open chat window, because the focus loop counted a link inside its closed privacy section.
- Language links in the phone menu were 2.07:1.
- The chat button could cover a focused control, and covered Cookies and Security at the bottom of the French and German pages.
- Seven posts had a diagram cut off on phones, by up to half at 390 px. They now grow to fit. The platform picture on website-portability lost its bottom edge too.
- Those diagrams changed for as long as the page was open. Each now plays once, in under five seconds, and stops.
- Owner's decision, same day: the homepage background now slows to a stop in 4.5 seconds and the chat button hops once, about 4 seconds after the page loads (WCAG 2.2.2). The background's grain formula changed too, because the old one showed diagonal lines once the picture stood still.

After the fixes: 0 axe problems on 189 pages, and 48 full keyboard walks (24 page types, desktop and phone) with no trap, no unnamed control and a visible focus change at every stop.

Open:
- A person using a screen reader (NVDA and VoiceOver) still has to go through the main pages and forms.
- Repeat axe on the live site after the deploy.

## 27 December 2026: booking schools, clinics, AI sales and QuickBooks

Owner's go: strengthen the training-school topic, accessibility for clinics and health nonprofits, and the AI SEO page, using what the government has ordered. We checked first which topics already had a page.

Google, 29 November to 26 December, before any of this:

| Page | Views | Place |
|---|---|---|
| /blog/class-registration-software-vs-custom-booking-system | 3,629 | 25 |
| /services/medical-website-design | 244 | 74 |
| /services/nonprofit-website-design | 232 | 83 |
| /services/training-business-websites | 96 | 71 |
| /services/ai-seo | 36 | 21 |

No page showed for any QuickBooks search.

Added to pages we had (titles and H1s unchanged):
- Training: a section on the rules that apply to a school's website and records (ADA, HHS, OSHA, driver training, EPA, California), each row linked to its official text.
- Medical: a section on the 2027 accessibility dates, and a shorter FAQ.
- Nonprofit: one FAQ on the same dates, which says money passed on by a state counts too (45 CFR 84.10).
- AI SEO: the recorded sales now sit under the intro. The Google Ads comparison came off, because a later reading changed that figure.
- Class registration post: the 7 to 37 bookings line, with the ads note, near the top; the two CPR tools named beside their prices; one short paragraph on compliance.
- Links to the new guide from the build-vs-buy, class registration and online booking posts.

New pages:
- /blog/quickbooks-api-integration. "quickbooks api" has 2,400 searches a month and "quickbooks integration" 720 (Google Keyword Planner, US, read 27 December). Prices and limits come from Intuit, Zapier and Synder; how our sync behaves comes from its code. It sits in the cost topic so its related articles are the booking and build-or-buy guides.
- /services/website-accessibility. "ada compliant website design" has 390 searches a month and "website accessibility services" 90. The proof is our own testing of two sites we built, and the page says so. No price yet: the owner sets it.

Facts: 54 dated entries added to spec-facts.json. Re-read the HHS and Justice Department dates by 10 February, along with what Intuit says about ChatGPT, Claude and its own beta tool. By 25 February: the Intuit, Zapier and Synder prices, the Stripe, PayPal, Square and Donorbox fees, Google's AI setting and Cloudflare's bot settings.

Wording was checked by a second reviewer, one page at a time. We kept "Medicare or Medicaid" because HHS counts all of Medicare, and kept the seven connection steps because people search for them.

Later the same day the two new pages went through all six checkpoint checks, one check at a time, then a similarity check, a reasoning check and the question of whether each needs its own data. Both did:
- [Health center home pages](datasets/health-center-homepage-axe-2026-12/README.md): 150 websites drawn at random from the government's list of health centers, 126 readable, 106 with at least one WCAG failure on the home page. It's on the accessibility page in full, and in short form on the medical page, the nonprofit page and the accessibility statistics post.
- [QuickBooks connection prices](datasets/quickbooks-integration-prices-2026-12/README.md): 96 companies that sell QuickBooks connections, 21 with a starting price, middle $3,000 ($2,250 without the five that are a seller's own estimate). It's in the QuickBooks guide.

| Check | Accessibility page | QuickBooks guide |
|---|---|---|
| Next question | Added whether we test every page. How long a test takes needs the owner's figures | Added what the API does, how long a build takes and what other sellers charge |
| Dealbreakers | Added what access we need and patient information. Our price is still open | Added part payments, how to disconnect and who owns the code. Our price for a system someone already runs came on 28 December (below) |
| Entities | WCAG spelled out, Section 504, money passed on, VPAT, alt text | OAuth 2.0, idempotency, Stripe payout batches |
| Fresh angle | What the HHS rule leaves out (45 CFR 84.85) | Connecting ChatGPT or Claude to QuickBooks |
| Answer paragraphs | Opening and FAQs reworded to answer first | Section openings reworded to answer first |
| Fact check | Staff numbers beside each date, mobile apps named, small-group note on plug-ins | Price levels and extra calls reworded, private apps and test calls confirmed with Intuit |
| Similarity | Overlaps the medical and nonprofit pages on dates only, and they link here | No harmful overlap; sync detail stays on this page |
| Reasoning | Our results, not our effort, beside each claim | The seller price check, estimates counted separately |
| Own data | Yes, made | Yes, made |
| Final read, two rounds | Every fix that held up is in | Every fix that held up is in |

The five older pages first got only a second read and a last check. The owner asked why they hadn't had every check. So on 27 and 28 December each one went through all six, one at a time, then similarity, reasoning, the question of its own data and a final read:

| Check | Training | Medical | Nonprofit | AI SEO | Class registration post |
|---|---|---|---|---|---|
| Next question | Added what the system is, several locations, build time, help after launch and who sees student records | Added hosting, several clinics and support; shorter accessibility FAQ | Added the yearly cost, keeping WordPress and build time | Added checking it yourself, the monthly report and access | Added group bookings, free trials and monthly bills |
| Dealbreakers | Stripe's fee, moving from other tools, card details, ownership | Care plan price, another company's booking tool, staff edits, ownership | Donor and volunteer details, donor database, care after the free days | Mentions on other websites, the first month, what you keep | Bills after a build, AHA and Red Cross cards |
| Entities | Employers, moving a seat, renewals, Square and PayPal | Doctors, HIPAA-compliant design, patient portal | Redesign, WordPress, Sanity Studio, monthly gifts | GEO wording, Google's two kinds of AI answer | The names people use for the software, connections |
| Fresh angle | Students paid for by workforce programs (WIOA) | Patient forms and PDFs under the HHS rule | What online giving costs in fees | Which AI bots can reach your site | AHA course updates for CPR schools, left until after January |
| Answer paragraphs | Reworded | Five rewritten | Opening, cards and the HHS answer | Reworded | Five rewritten |
| Fact check | 28 of 36 claims accepted | 34 of 44 | 31 of 40 | 32 of 40 | 57 of 70 |
| Similarity | Overlaps the class post only | Small overlap | Small; look at redesign searches later | The $500 scope was said twice, one cut | Overlap with training is fine; repeats inside the post wait until after January |
| Reasoning | Each claim tied to a result | Our results put beside accessibility and speed | The payments claim names the store behind it | Both readings of the sales figure explained | Generalisations cut |
| Own data | Not needed | Not needed, shows the health center results | Yes, made | Not needed | Not needed |
| Final read | 19 of 25 claims accepted | 20 of 26 | 30 of 38 | 24 of 30 | 22 of 27 |

On the same final read the accessibility page had 36 of 45 claims accepted and the QuickBooks guide 32 of 40. Each claim it didn't accept was then fixed, or checked against the official page or our own records. The reviewer can't open either. It then read every line changed after that, 48 in all: AI SEO, training and medical were ready as they stood, and four small wording points on the other pages are fixed. We kept two lines it wanted softer: the $10,000 system price, which is the owner's wording, and that the HHS website rule covers health centers, because they receive HHS grants.

What that work turned up:
- [Nonprofit website prices](datasets/nonprofit-website-prices-2026-12/README.md): 114 companies read, 42 with a starting price for the build, middle about $2,600. Ours, $1,500 for up to 7 pages, is below it. The data went on the page now, not after the title test, because the page isn't in the test, sits at place 83 and has no clicks.
- Build time for a booking system now comes from our own project: ten weeks for A Step Above Medical, from the first version of the home page to launch.
- The CourseStorm row in the three-year table showed the plan price alone beside a total that included the fee per booking. The monthly column now has both.
- The shared terms line on every service page now says hosting is the exception to accounts in the client's name, when it comes with the care plan.
- On phones, some table labels touched the number beside them. Fixed in the shared style.

Before that, the second read had already changed these: training says the ADA rule is about the course, but students have to book it first. Medical and nonprofit name mobile apps and say some content is exempt. The class registration post says we built the school's system, and that we can't say how much of the rise came from the website.

Not taken from the review: a separate page for each data set's method, because each README covers it, and keeping the federal dates on one page only, because every copy reads the same entry in spec-facts.json.

Checks on the final build: types, lint, 181 tests, claims, dates, all guards, release check and the SEO check on 191 addresses, all passed. axe at 390 and 1280 px on the homepage, every service page and the three posts (33 pages): 0 problems. No page scrolls sideways.

Left alone: related cards on 62 older posts are out of date. Rebuilding them would change those pages during the January title test, so only four entries were edited by hand.

Check back 6 January (crawled yet?), 27 January and 10 February. If the accessibility page has no views or enquiries by mid-March, rethink it.

### 28 December 2026: the owner's answers, a QuickBooks price and the homepage cards

Confirmed by the owner: ten weeks for A Step Above Medical's website and system, "except hosting if you take it with our care plan" in the shared terms line, and the accessibility page's FAQ on access and patient information.

- **QuickBooks connection, from $1,000** (the owner said "1000 or 1200"). It covers one system already in use, one way, payments and refunds. It lives once, in COMMERCIAL, and shows on /pricing, in the guide, on the custom software page, on /ai-info and in llms.txt. How long it takes and how many days of support come with it weren't decided at that point. Later the same day the owner set the price at $800, with the time and support days (next entry).
- **YouTube** is in the footer, on the contact page, on the French and German pages and in the profile list search engines read. The Sanity Exchange profile came out of that list because it answers 410 Gone.
- **Homepage cards:** a dark block slides to the card under the mouse or the Tab key, the same effect as the main buttons. It jumps when reduced motion is on, and phones never load the second copy of the text.

| Check on the guide's price text | Result |
|---|---|
| Evidence | The price is the owner's. The hosting price is on Vercel's own page, read 22 December. "Customer records" was listed as an extra and came out: the sync we built adds the customer with their first payment |
| Next question and dealbreakers | Added a line that tells readers whether theirs is the $1,000 job, and that the sync needs somewhere to run |
| Entities, fresh angle, similarity, own data | No change. The price sits beside our own count of 21 sellers |
| Short answer and FAQ | The cost FAQ now opens with the range ($1,000 to $5,000). Both places say the same thing about our price |
| Wording scan | No em dashes, and none of its flagged phrases are in the new text |
| Second reviewer | Two reads. The first found the customer point and three unclear lines, all fixed. The second said ready |
| Kept on purpose | "Bookings, payments and a portal", because the $10,000 package has all three |

Checks on the final build: types, lint, 181 tests, claims, dates, all guards, release check and the SEO check on 191 addresses, all passed. axe at 390 and 1280 px on the homepage and eight other changed pages, and again on the homepage with the dark block showing: 0 problems.

### 28 December 2026: three prices, a take-over page and every check on 14 service pages

The owner answered six questions, and this is what followed.

- **Prices.** A QuickBooks connection is now from $800, down from the $1,000 above. It takes about two days, including the wait for Intuit's approval, and comes with 15 calendar days of free support. An accessibility test of up to five pages or forms is from $600. Reading an unfinished site's code costs $500, fixed, and comes off the bill if they hire us for that work within 30 days. All three live in COMMERCIAL, and /pricing has a new "Smaller jobs" block (#smaller-jobs).
- **New page: /services/website-takeover**, for a site someone else built or left unfinished. "website rescue" and "website code audit" have 70 searches a month each (seodata, US, read 28 December). The example is A Step Above Medical, described as what it was: a live WordPress site we moved to Next.js.
- **Dillon Lynch** is "Co-founder", not "Founder".

Three new data sets, all from 28 December:
- [Getting back into website accounts](datasets/website-account-recovery-rules-2026-12/README.md). The help pages of 16 services: 5 give the owner a set way back in, 7 look at proof case by case, 4 describe no way in. On the take-over page.
- [Prices for moving a WordPress site to custom code](datasets/wordpress-move-prices-2026-12/README.md). 37 companies publish one, middle about $3,100. On the WordPress migration page, with a link from the box in /blog/wordpress-migration-cost that said we don't publish a market range.
- [Prices for one landing page](datasets/landing-page-prices-2026-12/README.md). 39 companies publish one, middle about $700. On the landing page service.

The 14 service pages from December had one review each. Now each has been through every check, one at a time. Titles, H1s and addresses didn't change. Baselines are Search Console, 29 November to 27 December: views, then average place. None of the 14 had a click in that time.

| Check | Maintenance | Redesign | Next.js | AI automation | Take-over |
|---|---|---|---|---|---|
| Baseline | 10 views, place 70 | 7, place 16 | 6, place 29 | 1, place 10 | New page |
| Next question | Upkeep without the posts and SEO; a hacked site | Same prices in place or rebuilt | What the stack costs a month | Is our data used to train the AI | How long it takes; getting accounts back |
| Dealbreakers | No plan is ever required; what 2 developer hours cover | Moving off email and domain worries; what the price includes | Who owns the code, and who can take over | The spending cap; who holds the AI keys | Will you disappear as well; do I need your plan |
| Entities | Core, theme and plugins; security advisories | WCAG 2.2 AA, permanent redirects | Payload, database cost, security patches | MCP server, model usage bill | Transfer code, registrar, DNS |
| Fresh angle | A "traffic dropped?" check: needs the owner | A record of the old site before it goes: needs the owner | Form labels AI agents can read: needs the owner | Product feeds for AI shopping: needs the owner | Whether AI crawlers can get in: needs the owner |
| Answer paragraphs | Opening and answers lead with the price or the answer | Same | Same, and one "Websites" card instead of three | Same | Same, twice |
| Fact check, first read | 3 of 12 claims accepted | 5 of 15 | 4 of 14 | 4 of 12 | 4 of 16 |
| Similarity | Under 10% | 22.6% with Next.js, now 14.9% | Same pair | Under 10% | Under 10% |
| Reasoning | Search results tied to the client's own report | Old addresses tied to our own test of 123 | School result beside the claim | Unsupported "most owners" lines cut | School's move described as what it was |
| Own data | A second named client result would help more | Uses our 123-address test | A second named client result would help more | Has its own already | Yes, made: accounts at 16 services |
| Final read | Nothing wrong | Redirects in the $1,500 price: a question for the owner | Ownership answer now says "once you've paid in full" | Order system named as our co-founder's store; the spending-cap answer corrected | Care plan named, with what's in it |

| Check | Shopify | Landing page | Ecommerce | WooCommerce | CMS |
|---|---|---|---|---|---|
| Baseline | 4 views, place 20 | None, Google doesn't know the page | 15, place 19 | 39, place 65 | 21, place 48 |
| Next question | Who owns the store; stay on WooCommerce or move | How long it takes; what if clicks don't turn into enquiries | WooCommerce or Shopify, and what each costs to run | Will the store go down during the switch; QuickBooks and CRM links | Add an editor to the site we have; how long it takes |
| Dealbreakers | Payment fees, order history, losing rankings | Who writes the words; who owns the page | Custom checkout priced, from $10,000 | Four prices in place of two; repairs quoted after a free check | A $5,000 level, and what later changes cost |
| Entities | Shopify Payments, collections, Admin API | Google Ads and Meta conversion, click-to-call | Tax, shipping and returns as text | Separate extensions, order history, subscriptions | Headless CMS explained in plain words |
| Fresh angle | Buying inside Google's AI: used | ChatGPT visits as their own source: needs the owner | Product feeds for AI shopping: needs the owner | Which pages AI tools quote before and after a move: needs the owner | A monthly refresh list: needs the owner |
| Answer paragraphs | Opening and answers rewritten | Same | Same | Same | Same |
| Fact check, first read | 5 of 16 claims accepted | 4 of 14 | 5 of 19 | 6 of 21 | 5 of 20 |
| Similarity | 9.8% with ecommerce | Under 8% | 9.8% with Shopify | 10.0% with Webflow | 9.4% with Webflow |
| Reasoning | Labelled demo store and our 44-store speed test | Price tied to exactly what it covers | One reading date on the page, not two | Second example has its own checkout | 123-address test tied to "none went to the home page" |
| Own data | Has it: 44 live stores | Yes, made: 39 published prices | Has its own already | Has it: 15 timed runs | Uses our 123-address test |
| Final read | The answer on Google's AI contradicted itself: fixed | Card payments now named as a $10,000 build | Nothing wrong | Nothing to change | Nothing to change |

| Check | Custom software | GoHighLevel | Backend | Webflow | WordPress migration |
|---|---|---|---|---|---|
| Baseline | 4 views, place 40 | 14, place 43 | 9, place 21 | 14, place 33 | 139, place 59 |
| Next question | Which tools it connects to; how data is kept safe | What a replacement costs and how long it takes | Card and health records; what support covers | How long a move takes; is the old Editor gone | What the site costs a month after the move; which price a store falls under |
| Dealbreakers | What if we don't get what we signed for | Who fixes a lead that doesn't arrive; what if the plan has no API | Uploaded files aren't in the database backup; who can add staff | A price for the move in the opening | Support days and the care plan's price were missing |
| Entities | CRM explained; Stripe, Square, QuickBooks, DHL, FedEx | HighLevel and GHL named together; permanent redirects | Postgres, APIs, roles | Next.js and Sanity in the opening | "Migration agency", custom code and WooCommerce named |
| Fresh angle | A table against HubSpot and Salesforce: answered with our published sums | What to ask before you hire: used | What to ask a portal builder: used | AI crawlers after a move: needs the owner | Form labels AI agents can read: needs the owner |
| Answer paragraphs | Opening, cost and school answers rewritten | Six rewritten | Six rewritten | Six rewritten | Six rewritten |
| Fact check, first read | 6 of 20 claims accepted | 6 of 19 | 5 of 19 | 5 of 18 | 6 of 18 |
| Similarity | 11.6% with backend | 9.6% with Webflow | Same pair as custom software | 10.0% with WooCommerce | 7.6% with Next.js |
| Reasoning | Last 30% not due until the live test | Each timing labelled as our own trial account | "Not tied to one vendor" cut back to what exports | Partner prices described as what partners list | WordPress's own bills stay if it's kept as the editor |
| Own data | A second named client result would help more | Has it: 60 timed runs | A dated test of the access rules would help more | Has it: 2,105 partner prices, now with bands | Yes, made: 37 published prices |
| Final read | Our own app and our co-founder's store told apart | Nothing to change | Nothing to change | The store in the example is named | "Yours once you've paid in full"; the example's owner named |

The fact-check scores are low because the reviewer can't open a vendor's page or our own records, so most of the rest were marked "confirm". Each of those was checked against the vendor's page, our records or a published post, then fixed or kept.

What the work turned up, all fixed:
- Three lines promised more than we can: the WooCommerce heading "without losing orders or links", the GoHighLevel heading "Move the site without losing rankings" and the ecommerce opening "without losing the product pages Google already knows".
- Prices that disagreed between pages: WooCommerce showed two of its four, and a custom checkout had no price. It's from $10,000.
- The CRM case study said DHL parcels are checked daily. The schedule in the code says every 30 minutes.
- The ownership table on the GoHighLevel page put contacts in the same system as the products. They stay in HighLevel unless the client changes CRM.
- The WordPress page said a move ends the plugin licences and updates, with no exception. When WordPress is kept as the editor, its hosting and updates still have to be paid for.
- The backup answers didn't say that uploaded files aren't in the database backup.
- The redesign page said the written terms set how many review rounds there are. /pricing says three.
- "Most owners..." lines with nothing behind them, and slogan headings, on several pages.
- Two answers linked to the page they were on.
- The WooCommerce page lost its client review when a second project was added, because the layout showed one or the other. The review now sits below both projects and names the one it's about.

Not taken: "bookings, payments or a portal" for the $10,000 system, because the package has all three. One sentence for hosting on every page, because the two in use say different things: whose name it's in, and when it moves. And "from $1,000" for QuickBooks, which the reviewer still had from earlier in the day.

Settled by the owner later on 28 December: the $1,500 price covers moving an old site of up to 7 pages, with redirects for its old addresses. Four places had said otherwise: /pricing, /blog/how-much-does-a-website-cost, /blog/wordpress-to-nextjs-migration-agencies ("Redirects for old links are part of Growth and Scale") and an answer on the CMS page. The calculator and the Website Cost Check app said the $3,500 plan includes the move, and that a smaller site's move is priced in the quote. Other price lines named the redirects beside $3,500 only, which read as if $1,500 left them out. All of them now say the same, in English, German and French, and the old wording is in retired-claims.json. This was a price correction of a sentence or so per page, so the full review wasn't run again. Titles and headings are unchanged. Dates moved only on the two posts and the calculator, where the answer itself changed, and on the AI info pages, which show the price list.

Settled by the owner the same evening: a blog is never part of the website price, at any size. The client writes posts in the site's editor, and we write them on the Website Care & SEO Plan. Twelve places had said otherwise: the homepage ("depends on how many pages and posts you have"), the Wix page, an FAQ answer under two posts ("Growth adds a setup where you manage your own listings, products or posts"), the calculator and app note, the German and French pricing pages, and six posts: rebuild, WordPress, Squarespace, Webflow and general migration cost, and the agencies comparison. Three of those, plus the $5,000 website post, also read as if the editor itself came only at $3,500. The $1,500 site has had one since 10 September. All now agree, /pricing and the AI info pages say it outright, and the old wording is in retired-claims.json. The Squarespace post also promised 15 "working days" of support; it's 15 calendar days, and that wording is blocked too. Again a sentence or so per page, so the full review wasn't run again. Dates moved on the Wix page, the homepage and three posts (Squarespace, rebuild and WordPress migration cost). The general migration cost post keeps its date because its title is in the January test. Checks after this change: types, lint, 181 tests, claims, dates, all eight guards, the release check and the SEO check passed, and axe found 0 problems on the 28 pages it touched, at 390 and 1280 px.

Checks on the final build: types, lint, 181 tests, claims, dates, all eight guards, the release check and the SEO check on 192 addresses, all passed. axe at 390 and 1280 px on every service page and /pricing (33 pages) and on nine other changed pages (five posts, the French and German class guides, two case studies): 0 problems. No page we photographed scrolls sideways. The pictures showed two spacing bugs in the shared service page style, both fixed: two links under a work card touched, and the first line under a steps heading sat too close to it. The most alike pair, redesign and Next.js, shares 14.9% of its wording, down from 22.6%.

Check back 6 January (crawled yet?), 27 January and 10 February.

### 28 December 2026: ten more answers from the owner, and CRM prices put right

The owner settled prices, times and support days, and this is where they went.

- One automated workflow starts at $800 and a website chatbot at $1,500. A redesign inside Webflow starts at $1,500.
- The code check's list comes within 3 business days. An accessibility test of up to five pages or forms takes 5, and so does a $500 landing page. A speed repair takes 1 to 2 weeks. Landing pages and speed repairs come with 15 calendar days of support.
- A CRM or a portal on its own has no starting price: the client sends the scope and we send the quote. $10,000 is where a website with bookings, payments and a portal starts. Four posts, three FAQ answers, one line on the class booking post, and the search descriptions and price labels of the CRM and backend pages had put $10,000 on a system alone. The two posts that compare costs now use $10,000 and $20,000 as example build prices and say so.
- A Step Above Medical's booking system and portal took six of the project's ten weeks (8 September to 20 October 2026).
- We usually write a new site's first two posts at no extra cost, so the client can judge our writing before choosing a monthly plan. The blog itself is set up in the client's editor.

/pricing has two new cards, a workflow and a chatbot, and a line for people who only need a CRM or a portal. Titles and headings are unchanged. Post dates moved on four posts whose answers changed (build or buy, custom software budget, rebuilding an aging system, how long a website takes), on the WordPress service page and on the terms page, whose support clause changed.

| Check | AI page | CRM and backend pages | Two cost posts | Small jobs, Webflow, first posts |
|---|---|---|---|---|
| Baseline, 29 Nov to 27 Dec | 1 view, place 10 | 4, place 40, and 9, place 21 | None on either | Landing page, accessibility and take-over: none yet. Webflow 14, place 33 |
| Next question | How long a build takes, and a typical monthly AI bill: needs the owner | How long it takes: answered with the six weeks | How long a build takes: added, with the six weeks | What the $1,500 Webflow redesign covers: needs the owner |
| Dealbreakers | Support days and how it's paid: needs the owner | "Do I need a finished document?" No, a short list is enough. A large system can cost more, now said | The $500 plan includes posts and SEO, which a CRM doesn't need. Upkeep alone costs less, now said | Whether the first two posts cost extra. They don't, now said |
| Entities | Nothing to add | Roles, old data and connections are already on the pages | Yearly contracts and per-person prices are already there | Nothing to add |
| Fresh angle | Build cost apart from running cost: already its own block | A small table of package against CRM alone: not needed, both pages and /pricing say it in a sentence | "Buy if, build if": already in the post | One table of every small job: the six cards on /pricing do this |
| Answer paragraphs | Two shortened, price text split in three | Two shortened, price texts split in three | Two rewritten | Two now open with a full sentence |
| Fact check | 3 points raised, none needed a change | 6 raised, 1 taken: the opening now names the whole package | 8 raised, 2 taken: the five-person line and "as an example" | 7 raised, 1 taken: the ten-week line now names the staff portal |
| Similarity | Under 10% | 12.9% with each other, 11.6% before | Not service pages, not measured | Under 10% |
| Reasoning | Each price tied to one named job | Price tied to what the system has to do | With five people, the care plan alone costs as much as Salesforce, so building doesn't pay back | Each time says when the count starts |
| Own data | Prices agencies publish for a chatbot would make a good data set later | Uses our own project's dates | Vendor list prices, read 15 and 23 December | Uses our own project's dates |
| Evidence | Prices are the owner's | "Usually costs less" is the owner's, 14 December | Every total worked out again: all correct | Times are the owner's |
| AI wording scan | One known phrase, "before you commit", kept because it's exact | None | None | None |
| Can it be quoted alone? | Yes, each answer opens with the price | Yes, each answer opens with how it's priced | Yes | Yes, each answer opens with the time |
| People first | Says what costs extra | Says when a ready-made CRM is cheaper | Says when not to build | Says what isn't included |
| Final read | The spending cap line stays: the page already explains how each provider's cap works | Nothing to change | The six weeks now sit beside the ten, "yours depends on its scope" is added, and both posts name the plan's $500 | The landing page sentence was put back, and the first two posts are tied to a new site |

Not taken: "bookings, payments or a portal" for the $10,000 package, because it has all three, and "from $1,000" for QuickBooks, which is out of date. The reviewer also asked for a price range for a small CRM. The owner decided against one, because the scope has to come first.

The cost table in the build or buy post was slightly wider than its column on desktop and cut off the last heading. It fits now.

Checks on the final build: types, lint, 181 tests, claims, dates, all eight guards, the release check and the SEO check on 192 addresses, all passed. axe at 390 and 1280 px on 52 pages (every service page, /pricing, the AI info pages and each post that changed): 0 problems. No page we photographed scrolls sideways. A scan of all 195 built pages found no page that prices a CRM or a portal alone.

Check back 6 January (crawled yet?), 27 January and 10 February.

### 28 December 2026, evening: five more answers from the owner, and one page-count rule

What the owner settled:

- A chatbot or a workflow usually takes 2 weeks, with 15 calendar days of support, paid 30 / 70. If one is more complicated, we agree the dates first.
- A redesign follows the same page counts and prices as our other websites: $1,500 for up to 7 pages, $3,500 for 8 to 20, $5,000 for larger sites.
- A CRM or portal on its own is paid 30 / 40 / 30, or on the installment plan when the quote is $5,000 or more.
- A site with 300 old posts isn't a 7-page website. Setting up a new blog or moving a small one still doesn't change the price. An old blog with hundreds of posts gets its own price in the quote. No exact limit was given, so the migration calculator warns from 100 posts and says "expect a higher quote".
- The $15,000 to $30,000 range is gone from the Panda Patches case study. The answer now says what that store has, that a store with all of it costs well above our starting prices, and where a smaller one starts.

What the rereads turned up, all fixed:

- Wix cost post: bookings and member areas at $5,000. /pricing, the calculator and the Webflow page put a site with its own bookings, payments and portal at $10,000. The post now also says a ready-made booking tool such as Calendly fits any price, as two other posts already did.
- Squarespace cost post: every store at $5,000. A small store starts at $1,500 with us. Its opening also said "a blog doesn't add to any of them", with no limit.
- The redesign, Wix, Squarespace and Webflow cost posts and two FAQ answers said page count doesn't set the price ("page count is not one of them", "Why page count is the wrong way to price a Wix site"), beside prices set by page count. They now say it sets the starting price, and that layouts, content and features can raise it. The Wix post keeps the lesson from our own magazine rebuild.
- The CRM and backend pages said "either way you pay 30 / 40 / 30, or you can spread it", which hid that the installment plan has its own split: 30% to start, 20% before launch, the rest in up to six monthly payments.
- Webflow and CMS pages: "bookings" at $10,000 now reads "your own booking system".
- Price text on the Wix, Webflow, AI and redesign pages is split into short paragraphs.

Five retired claims were added and one reworded, so the retired-claims guard fails if the old lines come back. Titles and H1s are unchanged. One H2 changed, on the Wix post. Dates moved to 28 December on the Wix, redesign, Webflow and leaving-Webflow posts, the WordPress to Next.js guide and the Panda Patches case study, because their price answers changed.

Baseline, 29 November to 27 December (views, place; no clicks on any): Wix cost 164, 37.7; Squarespace cost 28, 20.1; Webflow cost 68, 21.3; WordPress cost 89, 52.3; redesign cost 68, 8.2; leaving Webflow 124, 22.0; WordPress to Next.js guide 299, 55; website cost 29, 44.6; custom software budget none; Wix or custom 45, 18.7; services: Wix 38, 40.9, Webflow 14, 32.6, redesign 7, 15.6, WordPress move 139, 59.0; calculator 34, 20.2; Panda Patches 17, 13.8; /pricing 42, 9.4.

| Check | What it found | What we did |
|---|---|---|
| Next question | When the 2 weeks start, and how many posts count as "hundreds" | Needs the owner. The chatbot answer now adds what's covered after the free support |
| Dealbreakers | Whether a small Wix or Webflow site with simple bookings really costs $10,000 | Answered: a ready-made booking tool fits any price |
| Entities | Not run again: a price correction adds no new topic | Nothing |
| Fresh angle | Not run again, for the same reason | Nothing |
| Answer paragraphs | The chatbot time answer opened with a fragment | It now opens with a full sentence that repeats the question |
| Fact check | 10 passages reviewed, 29 points raised: 16 taken, 7 need the owner, 4 were already answered on the page, 2 not taken | See below |
| Similarity | Not measured again: only price lines changed | Nothing |
| Data set idea | Not asked again | Counting the posts in our own moves could set the limit later |
| Evidence | Every price and time is the owner's or already on /pricing | All match company-facts.ts |
| AI wording scan | 128 new sentences | Nothing to change |
| Can it be quoted alone? | Panda Patches wasn't named as our co-founder's store in the price answer | Now it is |
| People first | "Our fixed prices start at" could be read as a set price | Now "our prices start at, fixed in writing before we start" |

Already on the page: the AI provider's bill (next paragraph of the same price box), who gets the code on the installment plan (same answer), how long a Wix move takes (the table below the answer) and when the Wix export rules were read. Not taken: a custom checkout alone at a different price, because $10,000 is the owner's rule for stores, and a line on how to send the scope, because every page has the form. "Under $5,000 you pay 30 / 40 / 30" was wrong for websites, which are paid 30 / 70. Settled by the owner right after: the 2 weeks start with the first payment, the support starts after launch, "hundreds of posts" stays without an exact limit, with the calculator warning from 100, and the 2 weeks pause while we wait for the client's documents or logins. Waiting for the owner: a typical monthly AI bill, a size for "large catalogue", what happens when an installment is late, and whether the live test applies on the installment plan.

Checks on the final build: types, lint, 181 tests, claims, dates, all eight guards, the release check and the SEO check on 192 addresses, all passed. axe at 390 and 1280 px on the 32 pages that changed: 0 problems. No page we photographed scrolls sideways. A scan of the built pages found no old price line left.

Check back 6 January (crawled yet?), 27 January and 10 February.

### 28 December 2026, night: the website chat, asked about 1,100 questions

The owner asked for a check that the chat answers properly. Every answer was read one by one, by the AI assistant that ran the test and not by a person: 262 in the first round, 414 in the full round (one question for every post with an FAQ, every service page and every pricing answer, plus trick questions, follow-ups and five other languages), and the rest as repeats after each fix. Nothing was sent to the live chat, and no answer reached the team's Slack.

What was wrong, all fixed:

- It read each service page's questions but not the page's own text, so it said some things "aren't on our pages" when they were: rounds of design changes, refunds, weekend support, who writes the words. It now reads both.
- The filter that hides prices from people who didn't ask sometimes cut the sentence that held the answer. "Do you do SEO?" lost "Yes, our plan includes...". It now cuts only the amount.
- Two internal notes and three of its own rules reached the visitor. Those rules are reworded, and the test fails if one shows up again.
- Hosting was described without saying it's included with the maintenance or SEO plan.
- A Step Above Medical's record said students book in the portal. They book and pay on the website.
- "Members should book classes and pay online" got no price. Online booking on a new website now always gets both: from $1,500 with a ready-made tool, from $10,000 for a system of their own. Adding booking to a website someone already has is quoted from its scope.
- The privacy line in the chat window said the AI provider doesn't keep messages. It does for a limited time. The line now matches the privacy page, which had two old details of its own: it said 20 messages where the chat keeps 40, and mentioned a cache that was removed in October. It also called the chat by its old name.

Short price and time corrections, so the full checks were not run again on these posts:

- Webflow cost post: a 50 to 100 page site starts at $5,000 (it said Growth or Scale, by template count). The tier table gives the page ranges.
- WordPress cost post: all three page ranges and prices, and the same weeks as /pricing. A section said page count has no part in the time.
- How long a website takes: page count gives the range, and layouts move the date inside it.
- Emblematic Studio: layouts move the price up from the starting price. It said they replace the page count.

The retired-claims guard had missed all of these, because it only matched a phrase that sat on one line and page code wraps long sentences. It now matches across line breaks, and it catches all 11 of the old lines when run on the text from before.

Waiting for the owner: which payment methods we take, how many products make a "large catalogue", and whether we sign an NDA with a direct client.

Also fixed: the tier table on the WordPress cost post was wider than its column, so a computer screen cut off the fourth column while the text said to read it. Twenty other pages have a table a little or a lot wider than its column. They scroll sideways, and wait for the owner's word.

Checks on the final build: types, lint, 191 tests, claims, dates, all eight guards, the release check and the SEO check on 192 addresses, all passed. axe at 390 and 1280 px on the 14 pages that changed: 0 problems.

### 28 December 2026, late: tables that fit, our own accessibility test, payments, contracts and store sizes

The owner said go on six points. Layout, labels and short price lines changed. No title, H1 or page date did.

**Tables.** One rule in `src/app/globals.css` now covers every table in a scroll box, so no post needs its own. On a computer a table fits its column and the text wraps. On a phone two-column tables fit, and tables with three or more columns scroll sideways inside their own box, with a fade at the edge while more columns are hidden. The fade goes when the box has keyboard focus. That follows W3C's reflow guide (a data table may scroll in its own box, but each cell has to fit the screen), the US Web Design System's scrollable table and Adrian Roselli's pattern. Measured on 286 tables on 121 pages at 320, 390, 768, 1024 and 1280 px:

- Computer: 22 tables in 19 posts were cut off. Now none, and no word splits.
- Phone, 320 px: 101 tables had a cell wider than the screen. Now none.
- Tablet, 768 px: three six-column tables still scroll a little.

**Our own accessibility test.** On `5c808380` axe found no WCAG failure on 192 pages, but it can't see everything. Found by other tests or by eye, and fixed:

- Two small price lines on the homepage were too faint on phones (4.17 to 1, the rule is 4.5). Now about 5.2 at worst. Line numbers in code boxes went from 3.8 to about 6.9.
- At 320 px, 41 posts lost the end of their breadcrumb and four other spots lost a few letters. Text now wraps, and none of the 192 pages cuts off text at 320, 360, 390, 768 or 1280 px.
- On /work, two thumbnails on a phone both read "Panda Patches...". The names wrap now.
- The homepage video has a short text saying what it shows. No caption file: it has music only and the owner decided against one.
- The cookie bar came before the "Skip to main content" link. The skip link is first now, then the cookie choices.
- 172 scroll boxes were all called "Scrollable table". Each now has its own name. Empty corner headers became plain cells in seven posts and the stack guides, and five labels sat on elements that some screen readers skip.
- The EmDash post had an empty cell in its import table. It now says "Not counted", because our data has no number for it.

Left alone: `top-nextjs-agencies-2026` and `website-migration-cost-2026`, which are in the January title test.

Nobody has tested our own site with a screen reader yet. The owner tested A Step Above Medical by hand.

**Payments, contracts and NDAs** (owner): card through Square, PayPal, bank transfer or check. Projects start with a short quote by email and go back and forth from there. A small job starts once the quote is accepted, and a bigger one gets a signed contract, which usually includes an NDA. Any client who wants an NDA gets one. This is on /pricing, on the AI info page and in the chat, and we never say who has signed one. The chat had passed "Do you take checks?" and "Do you accept Wise?" on to the founders. It now names the four ways to pay, and says so when someone asks about a way we don't take.

**Checks on the finished build.** axe on 192 pages at 390 and at 1280 px: no WCAG failure. One best-practice note is left, on `top-nextjs-agencies-2026`. In the morning the best-practice notes covered 191 of the 192 pages. The chat answered 19 new questions and 53 older price, payment and contract answers with no wrong price or term. Types, lint, 191 tests, claims, dates, all eight guards, the release check and the SEO check on 192 addresses passed.

**Store sizes.** The owner asked for the usual meaning of a "large catalogue". No standard body defines it, and 500 products comes up most. So: up to 50 products from $1,500, 51 to 500 from $3,500, more than 500 from $5,000. Products, not sizes or colors. Subscriptions and custom commerce logic still start at $5,000, and a custom checkout, portal or order system at $10,000. The migration calculator uses the same numbers.

Short price corrections, so the full checks were not run again on these posts: custom-website-5000-whats-included, how-long-does-a-custom-website-take, how-much-does-a-website-cost, product-catalog-website-without-cart, shopify-vs-custom-website, squarespace-migration-cost, webflow-migration-cost, wix-migration-cost, woocommerce-low-conversion-rate, woocommerce-migration-cost, woocommerce-vs-custom-website, wordpress-to-nextjs-migration-agencies.

## 30 December 2026: one store's test result taken out of the headless study

While we were getting our speed data ready to share, one row looked wrong: a store page that weighed 5.9 KB and scored 100. Theme store T36's server refuses Google's PageSpeed test (error 403), so both of its rows measured the refusal page and not the store. We tested both pages again today and got the same refusal.

T36's lab figures are now empty in `docs/research/datasets/headless-vs-theme-stores/`, and `collect.py` drops a store that refuses the test. The store stays in the study, because its real-shopper times come from Google's Chrome data and its product details from our own request.

| Theme stores, home / product | Before (24 stores) | Now (23 stores) |
|---|---|---|
| Lighthouse score | 72.5 / 65.5 | 72 / 65 |
| Lab LCP | 4.2 s / 4.6 s | 4.3 s / 4.7 s |
| Own JavaScript | 439 KB / 477 KB | 439 KB / 483 KB |
| Third-party JavaScript | 959 KB / 1,072 KB | 962 KB / 1,104 KB |
| Page weight | 4.8 MB / 4.5 MB | 5.4 MB / 5.0 MB |

Changed on the site: the text, table and note in `what-is-headless-commerce`, the speed check at `/tools/shopify-speed-check` and the result box it shows, the free tools list, the data set's description and the CSV download. The study's conclusions are the same. We tested the 14 next lightest pages again and none was a refusal page. No other speed study here has a page that small.

This is a correction to published numbers, so the full checks were not run again on the post.

## 1 January 2027: new post and data set on how training schools take sign-ups

`/blog/how-training-schools-take-signups-and-payments`, "We Found No Way to Pay Online at 197 of 424 Training Schools". The owner asked for the check before running ads to training schools, then said yes to a post. It counts as a new post, which the January pause allows. No existing post changed.

**What it's built on.** Our own count of 424 US training school websites, read on 1 January 2027: 98 with a booking system, 129 with a cart, payment link or pay button, 158 with a form or appointment request, 39 with only a phone number, email or address. Data, rules and limits are in `docs/research/datasets/training-school-signups-2027-01/`, without school names. A script read the pages, and every school with no payment found was opened in a browser. 43 doubtful ones were settled from their enroll and booking pages.

**Who it's for.** A school owner, mostly from an ad, a partner or an AI answer. Search demand is small (seodata, US searches a month): course registration software 110, student enrollment software 90, class booking system 90, student registration system 40, online enrollment system 30.

**Sources read.** California's Private Postsecondary Education Act as amended on 1 January 2026 (sections 94902, 94920 and 94874), Texas Education Code 132.061, and Stripe's pages on payment links, limits and prices.

| Check | What it found | What we did |
|---|---|---|
| Next question | Installments, what happens after a cancellation, and how to get a signature before payment | An installments answer, a cancellation line in step 1, and the e-signature step. A guide for each state would be its own post |
| Dealbreakers | Does it need a new website, who sees the card number, what the free check covers, who tracks the balance | All answered. We say the check doesn't cover state rules |
| Entities | Enrollment agreement, WIOA, e-signature and refunds were thin or missing | Added. Waitlists are in the class registration guide. Chargebacks left out: nothing we read covers them |
| Fresh angle | The state rules that apply when the pay button is online. A second idea, labels that let AI agents use a form | The first is in the post. The second isn't a small school's problem |
| Answer paragraphs | Five openings didn't name their subject. A second pass on its own, ten answers one by one, found six more that leaned on the question or the page | All rewritten, answer first |
| Fact check | 28 claims, 17 marked down. "At most 227" was wrong, because pages behind a form or a login would have been missed. "Healthcare school" was wider than the group we counted | Both corrected. The state rules and client facts it couldn't open were already checked against the law and our records |
| Similarity | Measured: at most 3.8% of this post's five-word runs are in another post (the class registration guide). In Search Console, that guide gets nearly all our school searches (4,767 views since September 2025, place 25.8, no clicks), and they're about software. None of our pages shows for payment links or deposits | A new post, not a section in a 7,300-word guide. The reviewer agreed. This post keeps "registration software" out of its title, headings and opening. After 30 January, one link from the guide to this post |
| Data set idea | This is the data set | Published with the post |
| Evidence | We didn't measure sales | The post says so, and the calculator uses the reader's own numbers |
| AI wording scan | 1 phrase in 2,900 words | It's a plain sentence, so it stays |
| Passive voice | Four sentences hid who acts | Rewritten |
| Can it be quoted alone? | "30%" and "without it" had no subject. Two limits were repeated three and four times | Fixed, and each limit is now said at most twice on the page |
| People first | A line selling a landing page sat in the middle of the advice, and a reader had to look up who the state regulator is | The line is cut, and the two regulators are named. 11 of 12 on content, 4 of 4 on expertise, 5 of 5 on people first, no red flags. The missing point: we didn't compare it with pages that rank, because it has no main search |
| Headline | First title, "How 424 US Training Schools Take Sign-Ups and Payments": 6 out of 10, because it hid the finding | The new one got 8 |
| Reasoning | Numbers without a "so what" | Compare your kind of school with the 46%, look up three schools near you, ask a tool whether it charges for every booking |

The second opinion on the changed lines found one contradiction, "beauty schools" beside lash schools. Fixed.

Check back 30 January with the weekly run.
