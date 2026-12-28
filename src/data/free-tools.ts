import partnerSummary from "./webflow-partner-prices.json";
import appPricing from "./shopify-app-pricing.json";
import quoteData from "./website-quote-markets.json";
import { shopifyStoreBenchmark as benchmark } from "./shopify-store-benchmark";

// Every free tool on the site: what goes in, what comes out and the data behind it. The /tools page shows
// this list and llms.txt prints it (28 Dec 2026). Counts are read from the same files the tools use.

/** Shopify stores in the speed comparison. */
export const benchmarkStores = benchmark.theme.stores + benchmark.headless.stores;
const partners = partnerSummary.priced;
const quotePrices = (partners + quoteData.markets.reduce((n, m) => n + m.listings, 0)).toLocaleString("en-US");
const apps = appPricing.apps.length;

export const freeTools = [
  {
    href: "/tools/website-quote-check",
    name: "Check a website quote",
    get: `Your amount beside ${quotePrices} listed prices: Upwork and Fiverr packages, Webflow Certified Partner starting prices and Next.js agency minimums. Plus a count of what marketplace listings put in writing.`,
    data: "Listings we read by hand on 1 and 5 December 2026, and Webflow's partner directory.",
  },
  {
    href: "/tools/website-migration-calculator",
    name: "Plan a website migration",
    get: "A list of what has to move, the number of old links that need pointing to the new site, and our starting price for a site that size.",
    data: "Your own numbers, and our published prices and delivery times.",
  },
  {
    href: "/tools/shopify-speed-check",
    name: "Test your Shopify store speed",
    get: `Google's mobile speed score and loading time for that page, next to the middle result of ${benchmark.theme.stores} theme stores and ${benchmark.headless.stores} headless stores, and a list of what to look at first.`,
    data: `${benchmarkStores} live stores we tested on ${benchmark.collectedLabel}.`,
  },
  {
    href: "/free-audit",
    name: "Free website audit",
    get: "A mobile speed test, checks on what search engines and AI assistants can read in the page's HTML, and the security headers the site sends. Each flagged item comes with its evidence and a next step.",
    data: "A live test of your page each time you run it.",
  },
  {
    href: "/blog/shopify-app-costs-real-monthly-bill#app-bill-calculator",
    name: "Shopify app bill calculator",
    get: "A monthly and yearly total, including usage charges and Shopify's fee for a third-party payment provider.",
    data: `Published plan prices for ${apps} widely used Shopify apps, each read from the app's own listing or pricing page.`,
  },
  {
    href: "/blog/webflow-true-cost#calculator",
    name: "Webflow cost calculator",
    get: "A budget for the first and second year: plan, transaction fees, Workspace seats, add-ons, domain and upkeep.",
    data: "Webflow's published prices, with the date we read each one.",
  },
  {
    href: "/tools/website-cost-check",
    name: "Website Cost Check for Claude and ChatGPT",
    get: `Answers from our dated price data inside Claude or ChatGPT: ${partners.toLocaleString("en-US")} Webflow partner starting prices, platform and hosting prices, and Shopify app bills.`,
    data: "The same price files the calculators use. The connector is free and read-only.",
  },
  {
    href: "/blog/website-migration-checklist#download",
    name: "Website migration checklist",
    get: "A 30-step checklist for moving a site without losing search traffic, forms or email, and a redirect map template. Both are CSV files that open in Excel or Google Sheets.",
    data: "Google's site-move guidance and the steps we follow on our own migrations.",
  },
  {
    href: "/blog/website-rfp-template#download",
    name: "Website RFP template",
    get: "A Word template with the 10 sections agencies need to send proposals you can compare (dates, scope, budget, what to include and how you'll choose), plus a filled-in example.",
    data: "What we see from the bidder's side when we answer website RFPs.",
  },
];
