# Article checkpoints log

One entry per post put through the checkpoint process (tothbot checkpoints plus our
evidence and writing rules). Test pages come from Search Console's not-indexed list, so no
ranking page is at risk. Divi (divi-theme-slow) is the single deliberate experiment on a
ranking page. Check each entry at +14 and +28 days: coverage state, impressions, clicks,
position.

## cheap-web-developer (30 Nov 2026)

- Baseline: "Discovered - currently not indexed", never crawled (live since 8 Sep 2026).
  0 impressions, 0 clicks in the 90 days to 27 Nov 2026.
- Likely cause: the page repeated five other posts (price buckets, our tiers, ownership,
  agency list, migration rules) at 4,086 words.
- Change: full rewrite to one job, vetting and comparing a cheap developer. About 2,400
  words. New: low-cost quote checklist, quote scorecard (10 rows), 11 questions, what to
  secure first (with the Ladies 4 Jesus no-baseline lesson), domain-refusal steps (ICANN
  Transfer Policy), scope changes, handover checks. 10 new FAQs, one per buyer objection.
  Title drops "(2026)"; URL unchanged.
- Sources checked 30 Nov 2026: Google site-move guide (redirects "generally at least 1
  year"), ICANN Transfer Policy (2024 version). First-party facts from /pricing, /terms,
  home-content.ts, /work.
- Not done: gig dataset (Fiverr and Upwork block automated reading; owner can paste listings
  later for a second update).
- Commit: see git log. Owner to request indexing after deploy.
- Check back: 14 Dec 2026 and 28 Dec 2026.

## divi-theme-slow (30 Nov 2026), the ranking-page experiment

- Baseline (90 days to 27 Nov 2026): 2,366 impressions, 23 clicks, 0.97% CTR, average
  position 8.6. Indexed.
- Change: title "Why Is Divi Slow? What to Check in Divi 4 and 5" (was "Divi Theme Slow? A
  2026 Diagnostic and Fix Guide"), new description and answer-first opening, H1 without
  the year, SnippetBrain pass on 5 H2 openers and 5 FAQs, one new FAQ (migration time),
  review line made consistent. Body, tables and URL unchanged.
- Commits: cdd8a62f, bac6491f, d8694560.
- Watch: the title Google actually shows (day 14), CTR against 0.97%, position over 60-90
  days. If it drops and stays down, revert those three commits.
- Check back: 14 Dec 2026 and 28 Dec 2026.

## wix-migration-cost (30 Nov 2026)

- Baseline: "Crawled - currently not indexed", last crawl 15 Sep 2026; had 171 impressions
  in the 90 days to 27 Nov before dropping out. Referred from /blog and wix-vs-custom-website.
- Likely cause: the same tier, ownership and Lighthouse boilerplate as many other posts, and
  a 2-6 week timing that contradicted our published 1-2 / 2-4 weeks.
- Change: rewrite (about 1,900 words, was 2,776). Kept what only this page has: Wix export
  table, the layout-count lesson from a Wix magazine rebuild, Wix URL patterns and the "Wix redirects stop when the
  domain moves" point, and the domain-and-email exit order (spec-facts asOf). Timing now
  matches the published figures. 10 FAQs from buyer objections, the domain/email one kept.
- 30 Nov 2026: the magazine client is not named anywhere (owner's decision); the lesson stays, unnamed.
- Check back: 14 Dec 2026 and 28 Dec 2026.

## how-to-document-business-workflows (30 Nov 2026), links only

- Baseline: "Discovered - currently not indexed", never crawled (published 18 Nov 2026).
  No links from any article; only listed in data files.
- Change: one contextual link from how-to-budget-for-custom-software (indexed sibling).
  No content change yet. Manual actions checked by the owner: none.
- Same day, after a tothbot review: content improved too (SOP wording, a four-step summary,
  the test steps as a checklist, a link to custom engineering and contact, a third FAQ). So
  this is no longer a links-only test; indexing matters more than a clean read.
- Check back: 14 Dec 2026.

## website-rebuild-cost-2026 (30 Nov 2026)

- Baseline: "Crawled - currently not indexed", last crawl 19 Sep 2026; 90 impressions at
  position 8.5 in the 90 days to 27 Nov before dropping out.
- Change: edited in place (structure kept). Title without the year (URL keeps it);
  answer-first opening and H2 openers; two repeated paragraphs and a duplicate list item cut;
  A Step Above Medical results moved up as a stat block with dates, website-only scope and
  the ad-spend note; redirect wording per the agreed rule; terms section with the refund
  line; second-opinion CTA before the FAQs; 10 FAQs (2 new: old site during the build,
  ownership). Layout kept (BlogFaq).
- Not done: lead-magnet checklist PDF and decision-tree graphic (need a design and an email
  flow; owner to decide).
- Check back: 14 Dec 2026 and 28 Dec 2026.
