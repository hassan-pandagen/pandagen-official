# Published prices for moving a WordPress site to custom code (28 Dec 2026)

Used on /services/wordpress-migration.

- Sample: 20 US Google searches such as "wordpress to next.js migration services" and "headless wordpress agency pricing", two result pages each. They returned 230 websites. We picked 162 by title as companies that might sell this move, and 154 could be read. Not a random sample, and some of the 154 turned out not to sell it.
- Method: `collect.py` finds the pages, follows robots.txt and prints every line with an amount, including on the company's own pricing page. An AI assistant then read each one in context and kept the lowest price the company gives for moving a WordPress site to Next.js, Astro or another custom front end. Five of them keep WordPress as the editor.
- Result: 37 publish their own price, from $350 to £50,000 (about $64,000). The middle one is about $3,100, and the middle half run from $1,500 to $5,000. 15 say how many pages the price covers. For eight of those it's 8 pages or fewer, and the middle price of the eight is $2,000.
- Left out: six companies that give only an estimate in a cost guide ($2,000 to $18,000), one that charges by the month only (from $250), moves of content without a new site, website prices that don't mention the move, companies that quote only a market range, and PandaCodeGen.
- Currency: ten prices were in euros, pounds, Canadian or Australian dollars. We converted them at the European Central Bank's rates for 24 December 2026. European prices are usually before tax.
- Limits: a starting price isn't a quote, and what it includes differs from company to company. Prices change, so check the company's page.

Company names removed from `dataset.json`.
