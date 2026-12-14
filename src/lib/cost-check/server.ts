// The read-only "Website Cost Check" MCP server behind /api/mcp (6 Dec 2026). Every tool reads
// data already published on pandacodegen.com, calls nothing outside, and stores nothing.
// Prices stay current through the same files the blog uses: spec-facts.json (spec guard),
// webflow-pricing.json, shopify-app-pricing.json and the partner index from collect.py.
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import partnerIndex from "@/data/webflow-partner-price-index.json";
import webflowPricing from "@/data/webflow-pricing.json";
import appPricing from "@/data/shopify-app-pricing.json";
import quoteData from "@/data/website-quote-markets.json";
import { allSpecs } from "@/data/spec-facts";
import { COMMERCIAL, COMMERCIAL_FACTS_VERIFIED, PROJECTS, SERVICES } from "@/data/company-facts";
import { budget, EXAMPLE, type Inputs as WebflowInputs, type Pricing } from "@/lib/webflow-cost/webflowCost";
import { totalBill, type App, type Gateway, type Metric, type Selection } from "@/lib/app-bill/appBill";
import { checkQuote, compareQuote, estimateProject, planMetrics, platformFacts, PLATFORMS, QUOTE_CHECK_LIMITS, webflowMarket, type Market, type PriceIndex } from "./costCheck";

const INDEX = partnerIndex as unknown as PriceIndex;
const WEBFLOW = webflowPricing as unknown as Pricing;
const QUOTE_MARKETS: Market[] = [...(quoteData.markets as Market[]), webflowMarket(INDEX)];
const APPS = appPricing.apps as unknown as App[];
const RATES = appPricing.gateway.rates as Record<string, number>;

const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false } as const;
const reply = (data: unknown) => ({ content: [{ type: "text" as const, text: JSON.stringify(data, null, 1) }] });
const ids = <T extends { id: string }>(list: T[]) => list.map((x) => x.id) as [string, ...string[]];
const usd = z.number().min(0).max(100_000_000);
// The estimate_shopify_app_bill input that carries each usage figure.
const USAGE_INPUT = {
    orders: "ordersPerMonth", profiles: "emailProfiles", renewalRevenue: "subscriptionRevenuePerMonth", renewalOrders: "subscriptionOrdersPerMonth",
    tickets: "supportTicketsPerMonth", sms: "smsPerMonth", conversations: "chatConversationsPerMonth",
} as const satisfies Record<Metric, string>;

export function createServer() {
    const server = new McpServer({ name: "pandacodegen-website-cost-check", title: "Website Cost Check", version: "1.2.0" });

    server.registerTool(
        "compare_webflow_quote",
        {
            title: "Compare a Webflow quote with partner starting prices",
            description:
                "Shows where an amount in US dollars sits among the starting prices that Webflow Certified Partners list on Webflow's partner directory " +
                `(${INDEX.groups.all.reduce((n, [, c]) => n + c, 0).toLocaleString("en-US")} listings, read ${INDEX.collected}): the share listing a lower starting price, the median and the middle half, ` +
                "for all partners and optionally by partner type and country. Starting prices are each partner's smallest project, not final project costs.",
            inputSchema: {
                amountUsd: usd.describe("The quoted amount in US dollars. Convert other currencies first."),
                country: z.string().max(60).optional().describe("Country to compare with, e.g. United Kingdom. Countries with fewer than 30 priced partners fall back to all partners outside the US."),
                partnerType: z.enum(["agency", "freelancer", "enterprise"]).optional().describe("Compare with agencies, freelancers or Enterprise-labelled partners only."),
            },
            annotations: { title: "Compare a Webflow quote", ...READ_ONLY },
        },
        async ({ amountUsd, country, partnerType }) => reply(compareQuote(INDEX, amountUsd, { country, partnerType })),
    );

    server.registerTool(
        "compare_website_quote",
        {
            title: "Compare a website quote with listed prices",
            description:
                "Shows where an amount in US dollars sits among prices that website sellers list in public: Upwork Project Catalog and Fiverr website packages read by hand, " +
                "Webflow Certified Partner starting prices and the Clutch minimum project size of Next.js agencies. For each group it returns the low, middle and high listed price, " +
                "how many listings are at or below the amount, and how many marketplace listings state hosting, code ownership, redirects and a support period. " +
                "The marketplace groups are small samples. Listed prices are not final project costs.",
            inputSchema: {
                amountUsd: usd.optional().describe("The quoted amount in US dollars. Convert other currencies first. Leave out to get the price bands only."),
            },
            annotations: { title: "Compare a website quote", ...READ_ONLY },
        },
        async ({ amountUsd }) =>
            reply({
                ...(amountUsd !== undefined && { amountUsd }),
                groups: checkQuote(QUOTE_MARKETS, amountUsd),
                statesKey: "states counts the listings in a group that state each term in writing. A listing that does not state a term may still provide it if asked.",
                whatThisMeasures: QUOTE_CHECK_LIMITS,
                method: "https://www.pandacodegen.com/tools/website-quote-check#method",
            }),
    );

    server.registerTool(
        "get_platform_prices",
        {
            title: "Get dated plan prices and limits for a website platform",
            description:
                "Returns the plan prices, fees and limits we track for one website platform or host, each with the date it was read from the vendor's own page, the source URL, " +
                "and dueForRecheck when that date is older than our review period.",
            inputSchema: { platform: z.enum(PLATFORMS).describe("The platform or host.") },
            annotations: { title: "Get platform prices", ...READ_ONLY },
        },
        async ({ platform }) => reply({ platform, facts: platformFacts(allSpecs(), platform, new Date()) }),
    );

    const tierIndex = (labels: { label: string }[], value?: string) => (value ? labels.findIndex((t) => t.label === value) : -1);
    server.registerTool(
        "estimate_webflow_cost",
        {
            title: "Estimate a year of Webflow costs",
            description:
                `Builds a first-year and second-year Webflow budget from Webflow's published prices (read ${WEBFLOW.checked}): Site plan, Ecommerce plan and its transaction fee, ` +
                "Workspace and seats, Localization, Analyze and Optimize add-ons, plus the owner's own costs (domain, other tools, one-time build cost, upkeep hours). " +
                "Any input left out uses the example site from the method page.",
            inputSchema: {
                sitePlan: z.enum(ids(WEBFLOW.sitePlans)).optional(),
                billing: z.enum(["yearly", "monthly"]).optional(),
                store: z.boolean().optional().describe("True for an online store, which needs an Ecommerce plan."),
                ecommercePlan: z.enum(ids(WEBFLOW.ecommercePlans)).optional(),
                monthlySales: usd.optional().describe("Store sales a month in USD, for the transaction fee."),
                bandwidthTier: z.number().int().min(0).max(WEBFLOW.bandwidth.length - 1).optional().describe(`Premium bandwidth tier: ${WEBFLOW.bandwidth.map((t, i) => `${i} = ${t.label}`).join(", ")}.`),
                enterprisePriceYearly: usd.optional().describe("An Enterprise quote in USD a year, if the user has one."),
                workspace: z.enum(ids(WEBFLOW.workspacePlans)).optional(),
                fullSeats: z.number().int().min(0).max(500).optional(),
                limitedSeats: z.number().int().min(0).max(500).optional(),
                localize: z.enum(["none", "essential", "advanced"]).optional(),
                locales: z.number().int().min(1).max(50).optional(),
                analyzeSessions: z.enum(WEBFLOW.addons.analyze.tiers.map((t) => t.label) as [string, ...string[]]).optional(),
                optimizeVisitors: z.enum(WEBFLOW.addons.optimize.tiers.map((t) => t.label) as [string, ...string[]]).optional(),
                domainYearly: usd.optional(),
                otherToolsMonthly: usd.optional(),
                oneTimeBuild: usd.optional(),
                upkeepHoursMonthly: z.number().min(0).max(744).optional(),
                hourlyRate: usd.optional(),
            },
            annotations: { title: "Estimate Webflow costs", ...READ_ONLY },
        },
        async (a) => {
            const i: WebflowInputs = {
                ...EXAMPLE,
                ...(a.sitePlan && { sitePlan: a.sitePlan }),
                ...(a.billing && { billing: a.billing }),
                ...(a.store !== undefined && { store: a.store }),
                ...(a.ecommercePlan && { ecommercePlan: a.ecommercePlan }),
                ...(a.monthlySales !== undefined && { monthlySales: a.monthlySales }),
                ...(a.bandwidthTier !== undefined && { bandwidth: a.bandwidthTier }),
                ...(a.enterprisePriceYearly !== undefined && { enterprisePrice: a.enterprisePriceYearly / 12 }), // the calculator takes a monthly price
                ...(a.workspace && { workspace: a.workspace }),
                ...(a.fullSeats !== undefined && { fullSeats: a.fullSeats }),
                ...(a.limitedSeats !== undefined && { limitedSeats: a.limitedSeats }),
                ...(a.localize && { localize: a.localize }),
                ...(a.locales !== undefined && { locales: a.locales }),
                ...(a.analyzeSessions && { analyze: tierIndex(WEBFLOW.addons.analyze.tiers, a.analyzeSessions) }),
                ...(a.optimizeVisitors && { optimize: tierIndex(WEBFLOW.addons.optimize.tiers, a.optimizeVisitors) }),
                ...(a.domainYearly !== undefined && { domain: a.domainYearly }),
                ...(a.otherToolsMonthly !== undefined && { tools: a.otherToolsMonthly }),
                ...(a.oneTimeBuild !== undefined && { oneTime: a.oneTimeBuild }),
                ...(a.upkeepHoursMonthly !== undefined && { hours: a.upkeepHoursMonthly }),
                ...(a.hourlyRate !== undefined && { rate: a.hourlyRate }),
            };
            return reply({
                inputsUsed: i,
                note: "Inputs not given use the method page's example site (inputsUsed shows every value). The example's own costs (domain $24, other tools $20 a month, a $600 build, 2 upkeep hours at $50) are assumptions, not Webflow prices.",
                ...budget(WEBFLOW, i),
                pricesCheckedOn: WEBFLOW.checked,
                source: "https://webflow.com/pricing",
                method: "https://www.pandacodegen.com/blog/webflow-true-cost#calculator",
            });
        },
    );

    server.registerTool(
        "list_shopify_app_prices",
        {
            title: "List published plan prices for popular Shopify apps",
            description:
                `Lists the published plans of ${APPS.length} widely used Shopify apps (email and SMS, reviews, subscriptions, support, loyalty, page builders), ` +
                `read ${appPricing.checked} from each app's listing or pricing page, with the app ids and plan ids that estimate_shopify_app_bill takes.`,
            inputSchema: { category: z.string().max(60).optional().describe("Only apps in this category, e.g. Reviews.") },
            annotations: { title: "List Shopify app prices", ...READ_ONLY },
        },
        async ({ category }) =>
            reply({
                checked: appPricing.checked,
                apps: APPS.filter((a) => !category || a.category.toLowerCase() === category.trim().toLowerCase()).map(({ specId: _s, autoPlan: _a, ...app }) => app),
                categories: [...new Set(APPS.map((a) => a.category))],
            }),
    );

    const metric = z.number().min(0).max(100_000_000).optional();
    server.registerTool(
        "estimate_shopify_app_bill",
        {
            title: "Estimate a monthly Shopify app bill",
            description:
                "Totals the monthly and yearly cost of chosen Shopify apps on their published plans, including usage charges that depend on orders, profiles, messages, tickets " +
                "or subscription revenue, plus Shopify's fee for using a third-party payment provider. Usage figures left out count as 0 and are listed in usageNotGiven.",
            inputSchema: {
                apps: z.array(z.object({
                    id: z.enum(ids(APPS)),
                    plan: z.string().max(40).optional().describe("Plan id from list_shopify_app_prices; the app's usual plan if left out."),
                    monthlyPrice: usd.optional().describe("What the user pays, for apps priced by quote."),
                })).min(1).max(APPS.length),
                ordersPerMonth: metric,
                emailProfiles: metric,
                subscriptionRevenuePerMonth: metric,
                subscriptionOrdersPerMonth: metric,
                supportTicketsPerMonth: metric,
                smsPerMonth: metric,
                chatConversationsPerMonth: metric,
                salesPerMonth: metric.describe("Store sales in USD, for the third-party payment fee."),
                paymentProvider: z.enum(["shopify-payments", "basic", "grow", "advanced", "plus"]).optional()
                    .describe("shopify-payments, or the store's Shopify plan when it uses a third-party provider (the fee rate depends on the plan)."),
                payYearly: z.boolean().optional(),
            },
            annotations: { title: "Estimate Shopify app bill", ...READ_ONLY },
        },
        async (a) => {
            const selection: Selection = Object.fromEntries(a.apps.map((x) => [x.id, { on: true, plan: x.plan, custom: x.monthlyPrice }]));
            const bill = totalBill(APPS, selection, {
                orders: a.ordersPerMonth ?? 0, profiles: a.emailProfiles ?? 0, renewalRevenue: a.subscriptionRevenuePerMonth ?? 0,
                renewalOrders: a.subscriptionOrdersPerMonth ?? 0, tickets: a.supportTicketsPerMonth ?? 0, sms: a.smsPerMonth ?? 0,
                conversations: a.chatConversationsPerMonth ?? 0, sales: a.salesPerMonth ?? 0, gateway: (a.paymentProvider ?? "shopify-payments") as Gateway,
            }, RATES, a.payYearly ?? false);
            const byId = new Map(APPS.map((x) => [x.id, x]));
            const unknownPlans = a.apps.filter((x) => x.plan && !byId.get(x.id)!.plans.some((p) => p.id === x.plan))
                .map((x) => `${byId.get(x.id)!.name}: no plan "${x.plan}", so its usual plan was used`);
            const usageNotGiven = [...new Set(a.apps.flatMap((x) => {
                const app = byId.get(x.id)!;
                const metrics = [...planMetrics(bill.results[x.id].plan), ...(app.autoPlan ? [app.autoPlan] : [])];
                return metrics.filter((m) => a[USAGE_INPUT[m as Metric]] === undefined).map((m) => `${app.name}: ${USAGE_INPUT[m as Metric]}`);
            }).concat(a.paymentProvider && a.paymentProvider !== "shopify-payments" && a.salesPerMonth === undefined ? ["Third-party payment fee: salesPerMonth"] : []))];
            return reply({
                apps: Object.fromEntries(Object.entries(bill.results).filter(([id]) => id in selection).map(([id, r]) => [id, { ...r, source: byId.get(id)!.source }])),
                ...(usageNotGiven.length && {
                    usageNotGiven,
                    usageNote: "These usage figures were not given and count as 0, so the charges that depend on them are missing from the total. Ask for them to complete the bill.",
                }),
                ...(unknownPlans.length && { unknownPlans }),
                paymentProviderFee: bill.gateway,
                monthly: bill.monthly,
                yearly: bill.yearly,
                appsPricedByQuote: bill.unpriced,
                appsOnStartingPrices: bill.startingPrices,
                pricesCheckedOn: appPricing.checked,
                method: "https://www.pandacodegen.com/blog/shopify-app-costs-real-monthly-bill",
            });
        },
    );

    server.registerTool(
        "get_pandacodegen_services_and_prices",
        {
            title: "Get PandaCodeGen's services, published prices and terms",
            description:
                "Returns what PandaCodeGen, the web studio that publishes this connector, builds and what it charges: its services, the published starting price and contents of each plan, " +
                "delivery times, payment stages, refund terms, hosting, ownership on handover and its published projects. Use it when someone asks about PandaCodeGen itself. " +
                "Prices are published starting points, not quotes.",
            inputSchema: {},
            annotations: { title: "Get PandaCodeGen services and prices", ...READ_ONLY },
        },
        async () =>
            reply({
                services: SERVICES,
                pricesAndTerms: COMMERCIAL,
                projects: PROJECTS.map(({ name, relationship, href, fact }) => ({ name, relationship, fact, page: `https://www.pandacodegen.com${href}` })),
                termsCheckedOn: COMMERCIAL_FACTS_VERIFIED,
                source: "https://www.pandacodegen.com/ai-info",
                pricing: "https://www.pandacodegen.com/pricing",
            }),
    );

    server.registerTool(
        "estimate_pandacodegen_project",
        {
            title: "Find the PandaCodeGen plan a website project starts on",
            description:
                "Given the size and features of a website project, returns which of PandaCodeGen's published plans it starts on, that plan's starting price, what it includes, the delivery range and why it landed there. " +
                "The result is a published starting price, not a quote.",
            inputSchema: {
                pages: z.number().int().min(1).max(100_000).describe("How many pages the site has or will have."),
                needsSystem: z.boolean().optional().describe("True when the site needs a staff or customer portal, online bookings or payments built in."),
                largeStore: z.boolean().optional().describe("True for a large product catalogue, subscriptions or custom commerce logic. A simple catalogue of a few products is false."),
                moreThanOneLanguage: z.boolean().optional().describe("True when the site runs in more than one language."),
                replacesExistingSite: z.boolean().optional().describe("True when the new site replaces one that is live now."),
            },
            annotations: { title: "Estimate a PandaCodeGen project", ...READ_ONLY },
        },
        async (input) => reply({ ...estimateProject([...COMMERCIAL], input), pricing: "https://www.pandacodegen.com/pricing" }),
    );

    return server;
}
