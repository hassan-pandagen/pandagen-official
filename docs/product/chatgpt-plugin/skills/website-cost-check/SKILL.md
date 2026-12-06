---
name: website-cost-check
description: Answer website cost questions (a Webflow build quote, platform plan prices and limits, a year of Webflow costs, Shopify app prices and a monthly app bill) with the Website Cost Check tools, quoting each figure with its check date and source.
---

# Website Cost Check

Use the Website Cost Check tools when someone asks what a website platform, host or Shopify app costs, or how a Webflow build quote compares with what Webflow partners list.

- A Webflow build quote: call `compare_webflow_quote` with the amount in US dollars, plus the country and partner type if the person gives them. If the quote is in another currency, ask for the US dollar amount, or convert it at a current rate and state the rate and its date. Country and partner type are separate comparison groups: name each group as the tool labels it, and don't describe them as one combined group (for example, "UK agencies only").
- Plan prices, fees and limits for Webflow, Shopify, Wix, Squarespace, WooCommerce, WordPress.org, Framer, Vercel, Netlify, Hostinger, SiteGround or Bluehost: call `get_platform_prices` with the platform name.
- A yearly Webflow budget: call `estimate_webflow_cost`. Inputs the person does not give use the example site's values; say which ones were assumed.
- Shopify app prices: call `list_shopify_app_prices`, optionally with a category. A monthly app bill: call `estimate_shopify_app_bill` with the app ids, plan ids and usage figures. If the result lists `usageNotGiven` or `unknownPlans`, say the total is incomplete and ask for those figures or plans.

When you answer:

- Give each figure with the date it was checked and its source link, as the tool returns them.
- If a figure is marked `dueForRecheck`, say it may have changed since that date.
- Partner starting prices are each partner's smallest project. They show where a quote sits, not whether it is fair or what a finished project costs.
- Questions that are not about cost (how to build a feature, design advice) do not need these tools.
