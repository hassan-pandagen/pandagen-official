# Published prices for one landing page (28 Dec 2026)

Used on /services/landing-page-design.

- Sample: 20 US Google searches such as "landing page design services pricing" and "how much does a landing page cost", two result pages each. They returned 211 websites. We picked 141 by title as companies that design or build landing pages, and 129 could be read. Not a random sample.
- Method: `../wordpress-move-prices-2026-12/collect.py` finds the pages, follows robots.txt and prints every line with an amount, including on the company's own pricing page. An AI assistant then read each one in context and kept the lowest price the company gives for one landing page, designed and built.
- Result: 39 publish their own price, from $30 to $6,000. The middle one is about $700, and the middle half run from about $425 to $1,500. 13 include writing the words, eight expect you to supply them and 18 don't say.
- Left out: design without the build, monthly plans, one-page websites that aren't made for a campaign, small-website prices that could hold a landing page, companies that quote only a market range, do-it-yourself builders, marketplaces and PandaCodeGen.
- Currency: five prices were in euros, pesos, Canadian or Australian dollars. We converted them at the European Central Bank's rates for 24 December 2026.
- Limits: a starting price isn't a quote, and what it includes differs from company to company. Prices change, so check the company's page.

Company names removed from `dataset.json`.
