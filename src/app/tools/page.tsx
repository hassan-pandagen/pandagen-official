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
const description = `Free website tools built on data we collected ourselves: a Shopify speed test against ${stores} stores, a website cost calculator, a migration calculator, a site audit and app bill calculators. No signup.`;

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
    name: "Website cost calculator",
    forWho: "You have a quote for a website and want to know where it sits.",
    enter: "The quoted price, and the number of pages if you know it.",
    get: `Your amount beside ${quotePrices} listed prices: Upwork and Fiverr packages, Webflow Certified Partner starting prices and Next.js agency minimums. Plus a count of what marketplace listings put in writing.`,
    data: "Listings we read by hand on 1 and 5 December 2026, and Webflow's partner directory.",
  },
  {
    href: "/tools/website-migration-calculator",
    name: "Website migration calculator",
    forWho: "You're moving your site to a new platform and want to know what the move involves.",
    enter: "What your site runs on now, and how many pages, blog posts and products it has.",
    get: "A list of what has to move, the number of old links that need pointing to the new site, and our starting price for a site that size.",
    data: "Your own numbers, and our published prices and delivery times.",
  },
  {
    href: "/tools/shopify-speed-check",
    name: "Shopify speed test",
    forWho: "You run a Shopify store and want to know if it's slow or about normal.",
    enter: "The address of your home page or a product page.",
    get: `Google's mobile speed score and loading time for that page, next to the middle result of ${benchmark.theme.stores} theme stores and ${benchmark.headless.stores} headless stores, and a list of what to look at first.`,
    data: `${stores} live stores we tested on ${benchmark.collectedLabel}.`,
  },
  {
    href: "/free-audit",
    name: "Free website audit",
    forWho: "You want a quick technical check of any website, on any platform.",
    enter: "The address of one page.",
    get: "A mobile speed test, checks on what search engines and AI assistants can read in the page's HTML, and the security headers the site sends. Each flagged item comes with its evidence and a next step.",
    data: "A live test of your page each time you run it.",
  },
  {
    href: "/blog/shopify-app-costs-real-monthly-bill#app-bill-calculator",
    name: "Shopify app bill calculator",
    forWho: "Your Shopify bill is higher than the plan price and you want the real monthly total.",
    enter: "The apps you use, their plans and your monthly orders.",
    get: "A monthly and yearly total, including usage charges and Shopify's fee for a third-party payment provider.",
    data: `Published plan prices for ${apps} widely used Shopify apps, each read from the app's own listing or pricing page.`,
  },
  {
    href: "/blog/webflow-true-cost#calculator",
    name: "Webflow cost calculator",
    forWho: "You're pricing a Webflow site and want the full yearly budget, not only the plan.",
    enter: "The kind of site, your plan, seats, add-ons and monthly sales if it's a store.",
    get: "A budget for the first and second year: plan, transaction fees, Workspace seats, add-ons, domain and upkeep.",
    data: "Webflow's published prices, with the date we read each one.",
  },
  {
    href: "/tools/website-cost-check",
    name: "Website Cost Check for Claude and ChatGPT",
    forWho: "You'd rather ask an AI assistant than fill in a calculator.",
    enter: "A question in plain words, such as what a host charges after the first term.",
    get: `Answers from our dated price data inside Claude or ChatGPT: ${partners.toLocaleString("en-US")} Webflow partner starting prices, platform and hosting prices, and Shopify app bills.`,
    data: "The same price files the calculators use. The connector is free and read-only.",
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
          <p className="text-sm font-bold uppercase tracking-widest text-cognac">Free website tools</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            Free website tools. <span className="font-serif font-normal italic text-cognac">Built on data we collected.</span>
          </h1>
          <p className="mt-8 max-w-3xl text-lg leading-8 text-stone-700">
            {tools.length} tools for checking a website&apos;s speed, a quote or a monthly bill. Each one says where its numbers come from and when we read them. No signup.
          </p>
        </div>
      </section>

      <section className="px-6 py-14 md:py-20" aria-label="Tools">
        <div className="mx-auto max-w-5xl space-y-6">
          {tools.map((t) => (
            <article key={t.href} className="rounded-2xl border border-stone-300 bg-white/70 p-6 md:p-8">
              <h2 className="text-2xl font-bold md:text-3xl">
                <Link href={t.href} className="hover:text-cognac">{t.name}</Link>
              </h2>
              <p className="mt-3 text-lg leading-8 text-stone-700">{t.forWho}</p>
              <dl className="mt-5 grid gap-5 md:grid-cols-3">
                <div>
                  <dt className="text-sm font-bold uppercase tracking-wide text-stone-600">You enter</dt>
                  <dd className="mt-1 leading-7">{t.enter}</dd>
                </div>
                <div>
                  <dt className="text-sm font-bold uppercase tracking-wide text-stone-600">You get</dt>
                  <dd className="mt-1 leading-7">{t.get}</dd>
                </div>
                <div>
                  <dt className="text-sm font-bold uppercase tracking-wide text-stone-600">Data behind it</dt>
                  <dd className="mt-1 leading-7">{t.data}</dd>
                </div>
              </dl>
              <Link href={t.href} className="mt-6 inline-flex items-center gap-2 font-bold text-cognac underline-offset-4 hover:underline">
                Open the {t.name.charAt(0).toLowerCase() + t.name.slice(1)} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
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
