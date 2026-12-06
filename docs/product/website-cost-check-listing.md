# Website Cost Check: directory listing copy

Written 6 Dec 2026 for the Claude connector directory (claude.ai/directory/manage) and the ChatGPT
plugin directory. Code: `src/lib/cost-check/`, endpoint `/api/mcp`, public page `/tools/website-cost-check`.

Rules both directories enforce, and we keep: descriptions say what the tools do, never promote our
services or tell the assistant how to behave; no email capture; nothing stored. Before resubmitting,
check the numbers below against `src/data/webflow-partner-prices.json` (they change when collect.py re-runs).

## Shared fields

| Field | Value |
|---|---|
| Name | Website Cost Check |
| Server URL | https://www.pandacodegen.com/api/mcp |
| Transport and auth | Streamable HTTP, no authentication (public data only) |
| Documentation URL | https://www.pandacodegen.com/tools/website-cost-check |
| Privacy policy URL | https://www.pandacodegen.com/privacy#website-cost-check |
| Terms URL (ChatGPT) | https://www.pandacodegen.com/terms |
| Support | info@pandacodegen.com |
| Website | https://www.pandacodegen.com |
| Icon | public/apple-touch-icon.png (180 x 180). Make a 512 x 512 version if the form asks for one |
| Categories | Data & analytics; Commerce & shopping |
| Suggested slug | website-cost-check (permanent once published) |

One-liner (under 200 characters):

> Compare a Webflow quote with 2,104 listed partner starting prices, look up dated platform prices and limits, and total a Shopify app bill. Free, read-only, no login.

Description (under 2,000 characters):

> Website Cost Check answers website cost questions with dated figures and their sources.
>
> Compare a Webflow quote: shows where an amount in US dollars sits among the starting prices that 2,104 Webflow Certified Partners list on Webflow's partner directory (read 5 December 2026): the share listing a lower price, the median and the middle half, for all partners, agencies, freelancers or Enterprise partners, and for 14 countries with 30 or more priced partners. Starting prices are each partner's smallest project, so the tool reports a position, not whether a quote is fair.
>
> Platform prices and limits: plan prices, fees and limits for Webflow, Shopify, Wix, Squarespace, WooCommerce, WordPress.org, Framer, Vercel, Netlify, Hostinger, SiteGround and Bluehost, each with the date it was read from the vendor's page and the source link. Figures past their review period are marked as due for recheck.
>
> Webflow yearly cost: a first- and second-year budget from Webflow's published prices, including Ecommerce transaction fees, Workspace seats and add-ons.
>
> Shopify app prices and app bill: published plans for 16 widely used Shopify apps, and a monthly and yearly total for the apps a store uses, including usage charges and Shopify's third-party payment fee.
>
> All tools are read-only, call no other service and store nothing. Method and sources: pandacodegen.com/tools/website-cost-check.

## Tools (all readOnlyHint true, destructiveHint false, openWorldHint false)

| Tool | Title |
|---|---|
| compare_webflow_quote | Compare a Webflow quote with partner starting prices |
| get_platform_prices | Get dated plan prices and limits for a website platform |
| estimate_webflow_cost | Estimate a year of Webflow costs |
| list_shopify_app_prices | List published plan prices for popular Shopify apps |
| estimate_shopify_app_bill | Estimate a monthly Shopify app bill |

## ChatGPT test cases (exactly five positive, three negative)

Positive (the plugin should be used):

1. "I was quoted $8,500 by a UK agency to build a Webflow site. How does that compare with what Webflow partners list?" Expected: compare_webflow_quote with amountUsd 8500, country United Kingdom, partnerType agency; answer gives the share below and the median, and says starting prices are not final costs.
2. "What does Hostinger charge for its Premium plan, and what does it renew at?" Expected: get_platform_prices with platform Hostinger; answer gives both prices with their check date and source.
3. "Estimate a year of Webflow costs for an online store selling $10,000 a month on the Standard Ecommerce plan, billed monthly." Expected: estimate_webflow_cost with store true, ecommercePlan standard, monthlySales 10000, billing monthly; answer includes the 2% transaction fee line.
4. "What do Judge.me and Loox cost on Shopify?" Expected: list_shopify_app_prices with category Reviews; answer lists both apps' plans with the check date.
5. "My Shopify store uses Klaviyo's Email plan, Loox Convert and Recharge Starter. Each month we have 700 orders, 450 email profiles, 90 subscription renewals and $3,000 in renewal revenue. What's my monthly app bill?" Expected: estimate_shopify_app_bill; answer gives $381.99 a month (Klaviyo $20, Loox $149.99, Recharge $212) with per-app lines. Left-out usage figures come back in usageNotGiven.

Negative (the plugin should not be used):

1. "Write a short poem about building websites." Not a cost question.
2. "How do I add a contact form to my Webflow site?" A how-to question with no price involved.
3. "What's the weather in London tomorrow?" Unrelated.

## Demo video (ChatGPT asks for one; about 90 seconds)

1. Show the connector added in Claude or ChatGPT (developer mode).
2. Ask test case 1; expand the tool call to show the arguments and the dated, sourced answer.
3. Ask test case 5; show the monthly total and the per-app lines.
4. Ask negative case 2 and show the plugin is not called.
5. End on /tools/website-cost-check, scrolling past "How the prices stay current" and "What it can't tell you".

## Submission order

1. Claude directory (any paid Claude plan; the owner submits and accepts the seven policy acknowledgments).
2. ChatGPT plugin directory (business verification for the US LLC, domain verification token, the test cases and video above).
3. Google Connected Apps preview: join the waitlist at developers.google.com/connected-apps.
4. Later, once each portal is confirmed on the vendor's own site: Meta Muse, Microsoft 365 Copilot, Grok.

## Upkeep

- `npm run guard:specs` lists every figure past its review period; recheck and update value and date together.
- Re-run `docs/research/datasets/webflow-partner-prices/collect.py` every 60 days (next: early February 2027), then update the `webflow-partner-starting-prices` spec fact; the cost-check test fails until both dates match.
- 90 days after listing, read the developer portal's "Used a tool" count. Under 20 accounts and no enquiry naming the connector: keep it running, stop investing.
