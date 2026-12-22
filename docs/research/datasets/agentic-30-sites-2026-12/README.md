# Agentic Browsing across 30 live sites (rerun, 22 Dec 2026)

- The same 30 sites as `../agentic-30-sites/` (30 Nov 2026), with the same site numbers.
- Tool: PageSpeed Insights API v5, `category=agentic-browsing`, mobile, one run per site.
  Lighthouse 13.9.0 on all 30. Run times in `raw.json` are UTC.
- Script: `../agentic-30-sites/run.mjs`. A check counts as passed at a score of 0.9 or more, which is
  how Lighthouse shows it. `passed` and `scored` in `summary.csv` give the fraction for each site.
- Results: accessibility tree 13 of 30 passed, layout shift 25 of 30, llms.txt 13 of 15 scored,
  ARD 4 of 5 scored (all four Wix sites passed, one WordPress site failed). 12 of 30 passed every
  scored check. 15 sites were scored on two checks, 10 on three and 5 on four.
- One framework site redirected to its sign-in page, so that page was measured.
- Not a random sample of the web, and too small to generalise. URLs are kept out of this repo.
