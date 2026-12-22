# What agency sites show before the first call (22 Dec 2026)

Used on /blog/website-developer-agency.

- Sites: the 13 agency and developer-hiring sites named in our published comparison posts, plus our own as a control. Not a random sample.
- One plain request per page. Looked for a same-site link whose address or text mentions pricing, then for a $, EUR or GBP figure on that page.
- 12 of 13 loaded (one returned 403). One of the 12 linked from its home page to a pricing page with a figure. Two other links matched the word "pricing" but were articles or services, not prices.
- Limits: links added by scripts and prices deeper in a site are missed. Published as a count, without names.

Files: `collect.py` (takes the domains as arguments), `dataset.json` (names removed).
