import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ogImageForPath } from "@/lib/seo/og";
import partnerSummary from "@/data/webflow-partner-prices.json";
import appPricing from "@/data/shopify-app-pricing.json";
import quoteData from "@/data/website-quote-markets.json";
import { shopifyStoreBenchmark as benchmark } from "@/data/shopify-store-benchmark";

// 14 Dec 2026: one page listing every free tool on the site, with what goes in, what comes out
// and the data behind it. Counts are read from the same files the tools use.

export const dynamic = "force-static";

const path = "/tools";
const canonicalUrl = `https://www.pandacodegen.com${path}`;
const stores = benchmark.theme.stores + benchmark.headless.stores;
const partners = partnerSummary.priced;
const quotePrices = (partners + quoteData.markets.reduce((n, m) => n + m.listings, 0)).toLocaleString("en-US");
const apps = appPricing.apps.length;

const title = "Free Website Tools: Speed Test, Cost and Quote Checks";
const description = `Free website tools built on data we collected ourselves: a Shopify speed test against ${stores} stores, a website quote checker, a migration calculator, a site audit and app bill calculators. No signup.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title: `${title} | PandaCodeGen`, description, type: "website", url: canonicalUrl, images: [ogImageForPath(path)] },
  twitter: { card: "summary_large_image", title: `${title} | PandaCodeGen`, description },
};

const tools = [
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
    data: `${stores} live stores we tested on ${benchmark.collectedLabel}.`,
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
    get: "A Word template with the 10 sections agencies need to send proposals you can compare: dates, scope, budget, what to include and how you'll choose.",
    data: "What we see from the bidder's side when we answer website RFPs.",
  },
];

const faqs = [
  {
    q: "Are these tools free?",
    a: "Yes. Every tool on this page is free and shows its results on screen without a signup. The two site tests let you email yourself the findings if you want a copy.",
  },
  {
    q: "Where does the data come from?",
    a: "We collected it ourselves. Each tool names its source and the date we read it, and the raw files for the store tests and the price listings are public in our GitHub repository.",
  },
  {
    q: "Do the tools work for sites you didn't build?",
    a: "Yes. They're made for any site or quote. The speed test and audit read one public page, and the calculators only use the numbers you type in.",
  },
];

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: title,
      description,
      isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
      inLanguage: "en-US",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: tools.map((t, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "WebApplication",
            name: t.name,
            url: `https://www.pandacodegen.com${t.href}`,
            description: t.get,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Any",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          },
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.pandacodegen.com" },
        { "@type": "ListItem", position: 2, name: "Free tools", item: canonicalUrl },
      ],
    },
    { "@type": "FAQPage", mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ],
};

export default function ToolsPage() {
  return (
    <main data-page="tool" className="min-h-screen bg-paper text-charcoal">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />

      <section className="border-b border-stone-300 px-6 pb-14 pt-28 md:pb-20 md:pt-40">
        <div className="mx-auto max-w-5xl">
          <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            Free website tools
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-stone-700">
            {tools.length} tools for checking a website&apos;s speed, a quote or a monthly bill. Each one says where its numbers come from and when we read them. No signup.
          </p>
        </div>
      </section>

      <section className="px-6 py-14 md:py-20" aria-label="Tools">
        <div className="mx-auto max-w-5xl space-y-6">
          {tools.map((t) => (
            <article key={t.href} className="border-t border-stone-300 py-5 md:py-6">
              <h2 className="text-2xl font-bold md:text-3xl">
                <Link href={t.href} className="inline-flex items-baseline gap-3 underline-offset-4 hover:text-cognac hover:underline">{t.name} <ArrowRight className="size-4 shrink-0" aria-hidden="true" /></Link>
              </h2>
              <p className="mt-2 max-w-3xl leading-7 text-stone-700">{t.get}</p>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-stone-600">{t.data}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-20" aria-labelledby="faq-title">
        <h2 id="faq-title" className="text-3xl font-bold">Questions about the tools</h2>
        {faqs.map(({ q, a }) => (
          <div key={q}>
            <h3 className="mt-8 text-xl font-bold">{q}</h3>
            <p className="mt-3 leading-7">{a}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
