# Agentic Browsing across 30 live sites (30 Nov 2026)

- Tool: PageSpeed Insights API v5, `category=agentic-browsing`, mobile. Lighthouse 13.6.0 on all 30.
- Files: `run.mjs` (re-runs everything; needs `PAGESPEED_API_KEY` in the environment and a
  `sites.json` next to it), `raw.json` (per-site audit results, URLs removed, sites numbered
  site-01 to site-30), `summary.csv`. The site list with URLs (`sites.json`) and the
  un-anonymised raw file are kept outside this public repo, in the owner's private datasets
  folder, so the run can be repeated without publishing third-party sites.
- Groups and how the sites were picked:
  - WordPress (10): eight small medical practices, one roofing contractor and one small software company.
    Platform confirmed from the HTML (wp-content paths).
  - Builders (10): 4 Wix, 3 Squarespace, 3 Webflow small-business sites from the vendors' own
    showcase pages and search results. Platform confirmed from the HTML (wixstatic, squarespace
    CDN, data-wf-site).
  - Framework (10): 8 Next.js, 1 Astro, 1 Nuxt sites from the Tranco sample in
    scripts/scan/sample.json (ranks 10,001-60,000). These are larger organisations than the other
    two groups, so the groups aren't matched for size.
- Not a random sample of the web, and too small to generalise. The blog post names no site.
- "n/a" means Lighthouse marked the audit not applicable (for llms.txt, no file was scored).
- Corrected 23 Dec 2026: `summary.csv` first counted a check as passed only at a score of exactly 1.
  Lighthouse shows 0.9 and above as passed (`PASS_THRESHOLD` in its source), so layout shift was
  under-counted: 26 of 30 passed, not 21. Every scored check: 11 of 30, not 9. `run.mjs` is fixed
  and `summary.csv` rebuilt from the same `raw.json`.
