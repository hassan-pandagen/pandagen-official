# What web design sites tell AI crawlers (23 Dec 2026)

Used on /blog/aeo-web-performance-glossary.

- Sample: 24 domains from the US top 10 for "website redesign cost", "web design agency" and "small business website design", without social sites and directories. Not a random sample.
- One plain request each to /robots.txt, /llms.txt and the home page. robots.txt rules were read with Python's robot parser for the home page address.
- 22 returned a readable robots.txt. 3 of 22 block GPTBot, ClaudeBot, Google-Extended and CCBot; 1 of 22 blocks OAI-SearchBot and PerplexityBot; none blocks Googlebot.
- 17 of 24 have an llms.txt file. That shows how common the file is, not that it helps.
- 20 home pages answered; 19 have the main heading in the HTML the server sends.
- Limits: a firewall can block a crawler that robots.txt allows. This check can't see that.

Names removed from `dataset.json`.
