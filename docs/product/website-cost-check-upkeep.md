# Website Cost Check: upkeep and recheck schedule

Website Cost Check is our read-only price tool for AI assistants. It runs as one MCP server on our site. The Claude connector and the ChatGPT plugin both call that same server, so one push updates both.

Last updated 6 Dec 2026.

## Where it lives

| What | Where |
|---|---|
| MCP server (live) | https://www.pandacodegen.com/api/mcp |
| Public page | https://www.pandacodegen.com/tools/website-cost-check |
| Privacy section | https://www.pandacodegen.com/privacy#website-cost-check |
| Claude directory | Published 6 Dec 2026. Listing: claude.ai/directory/connectors/website-cost-check. Manage: claude.ai/admin-settings/directory/submissions/website-cost-check (Imran's Claude account) |
| ChatGPT plugin | Submitted 6 Dec 2026, version 1.0.0, in review. Manage: platform.openai.com > Plugins > Website Cost Check (OpenAI organization "PandaCodeGen") |
| Review emails | info@pandacodegen.com (Anthropic's approval landed in Zoho's Newsletter folder, so check there) |
| Demo video for OpenAI | Owner's Google Drive, shared "anyone with the link". Keep it shared until the review ends |

Code and data:

| File | What it does |
|---|---|
| `src/app/api/mcp/route.ts` | The HTTP route |
| `src/lib/cost-check/server.ts` | The five tools, their descriptions and annotations |
| `src/lib/cost-check/costCheck.ts` | Quote comparison, platform facts, the recheck flag |
| `src/lib/webflow-cost/webflowCost.ts` | Webflow yearly cost engine |
| `src/lib/app-bill/appBill.ts` | Shopify app bill engine |
| `src/data/spec-facts.json` | Dated platform and host facts (12 vendors) |
| `src/data/webflow-pricing.json` | Webflow plan prices for the cost engine |
| `src/data/shopify-app-pricing.json` | Plans for 16 Shopify apps |
| `src/data/webflow-partner-price-index.json` | 2,105 Webflow partner starting prices |
| `docs/research/datasets/webflow-partner-prices/collect.py` | Rebuilds the partner index |
| `docs/product/chatgpt-plugin/` | ChatGPT ZIP source (plugin.json, mcp.json, skill, icons) |
| `docs/product/website-cost-check-listing.md` | Claude listing text and test prompts |

## The five tools

| Tool | Answers | Data |
|---|---|---|
| `compare_webflow_quote` | Where a quote sits among Webflow partner starting prices | Partner index |
| `get_platform_prices` | Plan prices and limits for Webflow, Shopify, Wix, Squarespace, WooCommerce, WordPress.org, Framer, Vercel, Netlify, Hostinger, SiteGround, Bluehost | spec-facts.json |
| `estimate_webflow_cost` | First and second year Webflow budget | webflow-pricing.json |
| `list_shopify_app_prices` | Published plans for 16 Shopify apps | shopify-app-pricing.json |
| `estimate_shopify_app_bill` | Monthly and yearly bill for the apps a store uses | shopify-app-pricing.json |

Never rename or remove a tool. Both directories approved these exact names, and users' assistants call them by name.

## How the recheck clock works

- Every fact in spec-facts.json has a `verifiedAt` date and a `reviewDays` period (90 if not set).
- Past `reviewDays`, the tool still answers but marks the fact `dueForRecheck: true`. Assistants then tell users the figure may be out of date. That is honest but looks weak, so recheck before the date.
- `npm run guard:specs` warns at `reviewDays` and FAILS at twice that.
- Clocks in use: Vercel and hosting intro prices 30 days, Shopify and Webflow prices 60 days, docs and limits 90 days, slow-changing facts 180 or 365 days.

## Recheck schedule

Dates are when each fact becomes "due for recheck". "Fails" is when the guard fails.

### Overdue now

| Due | Fails | Vendor | Facts | Source |
|---|---|---|---|---|
| 10 Nov 2026 | **10 Dec 2026** | SiteGround | `siteground-startup-intro`, `siteground-startup-renewal` | siteground.com/web-hosting.htm (CAPTCHA: check by hand from a US browser) |
| 19 Nov 2026 | 19 Dec 2026 | Vercel | `vercel-hobby-price` (also confirm the "non-commercial" qualifier against the fair use guidelines) | vercel.com/pricing |
| 28 Nov 2026 | 28 Dec 2026 | Hostinger | `hostinger-premium-intro` (Cyber Week sale ended; re-read the normal price) | hostinger.com/web-hosting |

### December 2026

| Due | Vendor | Facts | Source |
|---|---|---|---|
| 7 Dec | Wix | `wix-headless-price` | dev.wix.com Wix Headless docs |
| 16 Dec | Framer, Webflow, Wix | `framer-form-webhook-retries`, `webflow-recurring-aeo-agents`, `wix-automation-run-logs` | their help pages |
| 18 Dec | Vercel | `vercel-cdn-on-demand-included`, `vercel-flat-rate-cdn-tiers`, `vercel-function-rates`, `vercel-image-transformation-rate`, `vercel-pro-hard-limit`, `vercel-standard-build-minute` | vercel.com/pricing and docs |
| 19 Dec | Netlify | `netlify-credit-pack`, `netlify-pro-credits`, `netlify-pro-price` | netlify.com/pricing |
| 19 Dec | Shopify | `shopify-third-party-payment-fee` (used by the app bill tool) | shopify.com/pricing |
| 19 Dec | Vercel | `vercel-hobby-build-resources`, `vercel-hobby-projects`, `vercel-pro-credit-notification`, `vercel-pro-deployments` | vercel.com/docs/plans |

### January 2027

| Due | Vendor | Facts | Source |
|---|---|---|---|
| 1 Jan | Shopify | `shopify-api-version-support`, `shopify-oxygen-limits`, `shopify-storefront-api-buyer-limits` | shopify.dev |
| 2 Jan | Vercel, WordPress.org | `vercel-pro-price`, `wordpress-org-plugin-count` | vercel.com, wordpress.org/plugins |
| 5 Jan | Bluehost, Hostinger | `bluehost-starter-intro`, `bluehost-starter-renewal`, `hostinger-premium-renewal` | bluehost.com, hostinger.com |
| 5 Jan | Vercel | 16 facts checked 6 Dec (Hobby limits, Pro included usage, regional rates, flat-rate CDN) | vercel.com/docs |
| 6 Jan | Shopify, Squarespace, Webflow, Wix, WooCommerce | 13 API and platform behaviour facts checked 8 Oct | developer docs |
| 17 Jan | Netlify | `netlify-personal-price` | netlify.com/pricing |
| 18 Jan | Hostinger, Vercel, Webflow | `hostinger-website-migration`, `vercel-blob-file-size`, `vercel-hobby-commercial-use`, `vercel-terms-model-training`, `webflow-starter-form-cap`, `webflow-starter-limits` | their pricing and docs pages |
| 22-23 Jan | Wix | `wix-domain-transfer-rules`, `wix-workspace-transfer`, `booking-wix-payments` | support.wix.com |

### February 2027 (the big price recheck)

| Due | Vendor | What | Source |
|---|---|---|---|
| 1 Feb | Vercel | `vercel-hipaa-baa-price` | vercel.com/docs/plans/pro-plan |
| 2 Feb | Shopify | `shopify-plan-plus` | shopify.com/pricing |
| 3 Feb | Webflow | All 14 Webflow price facts, plus `webflow-pricing.json` (`checked` date) | webflow.com/pricing |
| 3 Feb | Webflow | **Partner index**: re-run `collect.py`, then update `webflow-partner-starting-prices` and the page's "read" date | webflow.com/certified-partners/browse |
| 3 Feb | Shopify apps | **All 16 apps** in `shopify-app-pricing.json` (`checked` date), plus `shopify-app-store-developer-fees` | each app's Shopify App Store listing |
| 4 Feb | Shopify | `shopify-plan-basic`, `shopify-plan-grow`, `shopify-plan-advanced`, `shopify-headless-channel-price`, `shopify-oxygen-hosting` | shopify.com/pricing **from a US browser** (prices are set by country) |

### Later

| Due | What |
|---|---|
| 3 Mar 2027 | `vercel-hipaa-baa` |
| 6 Mar 2027 | 5 Shopify speed report and Theme Store facts. Also the **90-day review** (see below) |
| 18 Apr 2027 | Squarespace and Webflow export facts |
| 17 May 2027 | `vercel-pro-credit-change` |
| Oct 2027 | `shopify-hydrogen-license`, `woocommerce-blocks-checkout-default` |

To list what is due on any day: `npm run guard:specs`.

## How to recheck a fact

1. Open the source link. For Shopify, Hostinger, SiteGround and Bluehost use a US browser (the US RDP), because prices change by country.
2. If the value changed, update `value` (and `qualifier` if the wording changed). Update `verifiedAt` either way.
3. Don't change `reviewDays` to dodge a recheck.
4. For the Shopify apps, update each plan and the file's `checked` date. Note eligibility rules (like Loox Beginner's 500 orders in total) as warnings, not limits.
5. Run the tests: `npm run test:cost-check`, `npm run test:app-bill` and `npm run test:webflow-cost`, then `npx tsc --noEmit`.
6. Commit locally. The owner pushes. Both Claude and ChatGPT get the new data straight away, with no resubmission.
7. Optional: ask Claude or ChatGPT one test question to confirm the new date shows.

## What needs a resubmission and what doesn't

| Change | Claude | ChatGPT |
|---|---|---|
| New prices or dates | Push only | Push only |
| Bug fix inside a tool | Push only | Push only |
| Better tool description | Push only | Push, then Rescan on the MCPs tab |
| New tool | Push, then update the listing text | Push, Rescan, upload a new ZIP version with a higher version number, resubmit |
| Rename or remove a tool | Don't | Don't |
| Listing text, icon or category | Edit the listing (goes back to review) | New ZIP version, resubmit |

## Planned upgrades

1. **Before 10 Dec:** recheck SiteGround (the guard fails that day), then Vercel Hobby and Hostinger intro.
2. **Add "Add it in Claude" to the page:** a link on /tools/website-cost-check to the Claude directory listing, and one to ChatGPT once approved.
3. **Google Connected Apps waitlist:** the third directory, not yet applied.
4. **`compare_platforms` (v2 tool):** yearly cost side by side for the platforms a user names, built from spec-facts.json. After the ChatGPT review ends.
5. **Migration scope and redirect starter (later):** the second idea from the 6 Dec research. Site and SEO audits are crowded.
6. **Then:** Meta, Microsoft Copilot and Grok directories, if their submission routes are confirmed.

## Monitoring

- **Weekly:** Vercel > pandagen-official > Logs, last day. Filter by the /api/mcp path for tool calls, and by `clientUserAgent:*ChatGPT-User*` and `clientUserAgent:*OAI-SearchBot*` for ChatGPT fetches. Vercel keeps only 24 hours.
- **Claude listing dashboard:** rank, health, accounts that used a tool (30 days), tool calls, error rate.
- **ChatGPT:** review status on the plugin page, and OpenAI's email.
- **90-day review, about 6 Mar 2027:** compare users, tool calls and enquiries that mention the tool against the goal of about 50 users, 5 enquiries and 1 client.

## Rules for the tool's answers

- No email capture, no stored queries, no calls to other services.
- Tool descriptions don't promote PandaCodeGen or tell the assistant how to behave. Both directories check this.
- Never call a quote "fair". The partner data is starting prices on Webflow only.
- Every figure carries its source link and check date.
