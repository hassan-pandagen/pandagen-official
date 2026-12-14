import type { Metadata } from "next";
import Link from "next/link";
import { ogImageForPath } from "@/lib/seo/og";
import partnerIndex from "@/data/webflow-partner-price-index.json";
import quoteData from "@/data/website-quote-markets.json";
import QuoteCheck from "@/components/tools/QuoteCheck";
import { checkQuote, webflowMarket, type Market, type OwnPrice, type PriceIndex } from "@/lib/cost-check/costCheck";

// 14 Dec 2026: the quote check widened beyond Webflow. Compares an amount with the prices on the
// Upwork, Fiverr and Clutch listings we read by hand and the Webflow partner directory. All
// figures come from src/data/website-quote-markets.json and webflow-partner-price-index.json.

export const dynamic = "force-static";

const path = "/tools/website-quote-check";
const canonicalUrl = `https://www.pandacodegen.com${path}`;
const GITHUB = "https://github.com/hassan-pandagen/pandagen-official/tree/main/docs/research/datasets";

const listed = quoteData.markets as Market[];
const markets: Market[] = [...listed.slice(0, 3), webflowMarket(partnerIndex as unknown as PriceIndex), ...listed.slice(3)];
const ownPricing = quoteData.ownPricing as OwnPrice[];
const bands = Object.fromEntries(checkQuote(markets).map((m) => [m.id, m]));
const totalListings = markets.reduce((n, m) => n + m.listings, 0).toLocaleString("en-US");
const marketplace = listed.filter((m) => m.states);
const marketplaceCount = marketplace.reduce((n, m) => n + m.listings, 0);
const stated = (term: string) => marketplace.reduce((n, m) => n + (m.states?.[term] ?? 0), 0);

const usd = (n: number) => `$${n.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
const span = (b: { low: number; high: number }) => `${usd(b.low)} to ${usd(b.high)}`;

const title = "Website Cost Calculator: Compare a Quote With Listed Prices";
const description = `Free website cost calculator. Enter a quote and see where it sits among ${totalListings} listed prices: Upwork and Fiverr packages, Webflow partners and Next.js agencies. No signup.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title: `${title} | PandaCodeGen`, description, type: "website", url: canonicalUrl, images: [ogImageForPath(path)] },
  twitter: { card: "summary_large_image", title: `${title} | PandaCodeGen`, description },
};

const terms = [
  ["hosting", "Hosting included in the price"],
  ["ownership", "Who owns the code"],
  ["redirects", "Redirecting old links as a step"],
  ["support", "A support period in at least one package"],
] as const;

const faqs = [
  {
    q: "How much does a website cost?",
    a: `It depends on who builds it and what's in scope. In the listings we read, Upwork starter packages were ${span(bands.upwork.entry)} and Fiverr Pro premium packages were ${span(bands.fiverrPro.top!)}. Webflow Certified Partners list a middle starting price of ${usd(bands.webflowPartner.entry.median)}, and the Next.js agencies we looked at set a minimum project size of ${span(bands.nextjsAgency.entry)} on Clutch.`,
  },
  {
    q: "Can this tell me if my quote is fair?",
    a: "No. It shows where your amount sits among prices that sellers list in public. A fair price depends on the pages, the content, the integrations and whether an old site is being moved, and a listing's starting price covers its smallest job.",
  },
  {
    q: "Is a low quote a bad sign?",
    a: `Not on its own. Read what the quote states. Of the ${marketplaceCount} Upwork and Fiverr listings we read, ${stated("ownership")} stated who owns the code, ${stated("redirects")} listed redirecting old links as a step and ${stated("hosting")} included hosting in the price. A listing that doesn't state something may still do it if you ask, so ask before you pay.`,
  },
  {
    q: "What should a website quote include?",
    a: "The pages and features being built, who owns the code, domain and accounts, how old links are redirected if the site replaces another one, what you pay each month after launch, how long support lasts, and when each payment is due.",
  },
];

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": `${canonicalUrl}#app`,
      name: "Website cost calculator and quote check",
      url: canonicalUrl,
      description,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any, runs in a web browser",
      browserRequirements: "Requires JavaScript",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      publisher: { "@id": "https://www.pandacodegen.com/#organization" },
    },
    { "@type": "WebPage", "@id": `${canonicalUrl}#webpage`, url: canonicalUrl, name: title, description, isPartOf: { "@id": "https://www.pandacodegen.com/#website" }, inLanguage: "en-US" },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.pandacodegen.com" },
        { "@type": "ListItem", position: 2, name: "Free tools", item: "https://www.pandacodegen.com/tools" },
        { "@type": "ListItem", position: 3, name: "Website cost calculator", item: canonicalUrl },
      ],
    },
    { "@type": "FAQPage", mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ],
};

export default function WebsiteQuoteCheckPage() {
  return (
    <main data-page="tool" className="min-h-screen bg-paper text-charcoal">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />

      <section className="border-b border-stone-300 px-6 pb-16 pt-28 md:pb-24 md:pt-40">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="max-w-xl">
            <p className="text-sm font-bold uppercase tracking-widest text-cognac">Free website cost calculator</p>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Website cost calculator. <span className="font-serif font-normal italic text-cognac">See where a quote sits.</span>
            </h1>
            <p className="mt-8 text-lg leading-8 text-stone-700">
              Enter or pick the price you were quoted for a website. You&apos;ll see it beside {totalListings} prices that sellers list in public, from marketplace packages under $100 to agencies with a $50,000 minimum.
            </p>
            <p className="mt-5 text-base leading-7 text-stone-600">
              It runs in your browser. No signup, and nothing you type is sent to us.
            </p>
          </div>
          <div className="min-w-0">
            <QuoteCheck markets={markets} ownPricing={ownPricing} />
          </div>
        </div>
      </section>

      <section className="border-b border-stone-300 px-6 py-14" aria-labelledby="how-title">
        <div className="mx-auto max-w-5xl">
          <h2 id="how-title" className="text-3xl font-bold">How to use the calculator</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            <li className="rounded-xl border border-stone-300 bg-white/70 p-5">
              <p className="text-sm font-bold uppercase tracking-wide text-cognac">Step 1</p>
              <h3 className="mt-2 text-lg font-bold">Enter your quote</h3>
              <p className="mt-2 leading-7 text-stone-700">Type the price in US dollars or tap one of the amounts. If you were quoted in another currency, convert it first.</p>
            </li>
            <li className="rounded-xl border border-stone-300 bg-white/70 p-5">
              <p className="text-sm font-bold uppercase tracking-wide text-cognac">Step 2</p>
              <h3 className="mt-2 text-lg font-bold">Pick who quoted you</h3>
              <p className="mt-2 leading-7 text-stone-700">Choose a marketplace freelancer, a Webflow partner or a Next.js agency, and you only see the listings worth comparing with.</p>
            </li>
            <li className="rounded-xl border border-stone-300 bg-white/70 p-5">
              <p className="text-sm font-bold uppercase tracking-wide text-cognac">Step 3</p>
              <h3 className="mt-2 text-lg font-bold">Read where it sits</h3>
              <p className="mt-2 leading-7 text-stone-700">Each card shows the lowest, middle and highest listed price, and how many listings your amount would cover.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="px-6 py-16 md:py-24" aria-labelledby="terms-title">
        <div className="mx-auto max-w-5xl">
          <h2 id="terms-title" className="text-3xl font-bold md:text-5xl">What the marketplace listings state.</h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-700">
            Price is half of a quote. The other half is what the seller puts in writing. We read each Upwork and Fiverr listing and counted how many state these four things.
          </p>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-stone-300 text-sm">
                  <th scope="col" className="py-3 pr-4 font-semibold">The listing states</th>
                  {marketplace.map((m) => (
                    <th key={m.id} scope="col" className="py-3 pr-4 font-semibold">{m.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {terms.map(([key, label]) => (
                  <tr key={key} className="border-b border-stone-200">
                    <th scope="row" className="py-3 pr-4 font-normal">{label}</th>
                    {marketplace.map((m) => (
                      <td key={m.id} className="py-3 pr-4">{m.states![key]} of {m.listings}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 max-w-3xl leading-7 text-stone-700">
            A count of 0 means the listing doesn&apos;t say it, not that the seller wouldn&apos;t do it if asked. The full reading is in{" "}
            <Link href="/blog/cheap-web-developer" className="underline">our 11 questions to ask before you pay a cheap web developer</Link>.
          </p>
        </div>
      </section>

      <section id="method" className="scroll-mt-28 px-6 pb-16" aria-labelledby="method-title">
        <div className="mx-auto max-w-5xl">
          <h2 id="method-title" className="text-3xl font-bold">Where the prices come from</h2>
          <ul className="mt-6 max-w-3xl list-disc space-y-3 pl-5 leading-7 text-stone-700">
            <li>
              <strong>Upwork and Fiverr.</strong> We read public listings by hand in a normal browser on 1 December 2026: {bands.upwork.listings} Upwork Project Catalog website packages, {bands.fiverr.listings} Fiverr gigs and {bands.fiverrPro.listings} Fiverr Pro gigs. Both sites block automated reading, so nothing was scraped. The data is public for{" "}
              <a href={`${GITHUB}/upwork-projects-2026-12-01`} className="underline">Upwork</a> and <a href={`${GITHUB}/fiverr-gigs-2026-12-01`} className="underline">Fiverr</a>.
            </li>
            <li>
              <strong>Webflow Certified Partners.</strong> The starting price each partner lists on Webflow&apos;s partner directory, {bands.webflowPartner.listings.toLocaleString("en-US")} listings. The method is in <Link href="/blog/webflow-true-cost#build-cost" className="underline">our Webflow cost guide</Link>.
            </li>
            <li>
              <strong>Next.js agencies.</strong> The minimum project size on the public Clutch profiles of {bands.nextjsAgency.listings} agencies, read on 5 December 2026. See <Link href="/blog/top-nextjs-agencies-2026" className="underline">our Next.js agency comparison</Link>.
            </li>
          </ul>
          <p className="mt-6 max-w-3xl leading-7 text-stone-700">
            The marketplace samples are small. They describe the listings we read, not Upwork or Fiverr as a whole.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16" aria-labelledby="faq-title">
        <h2 id="faq-title" className="text-3xl font-bold">Website cost questions</h2>
        {faqs.map(({ q, a }) => (
          <div key={q}>
            <h3 className="mt-8 text-xl font-bold">{q}</h3>
            <p className="mt-3 leading-7">{a}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-20" aria-labelledby="next-title">
        <h2 id="next-title" className="text-2xl font-bold">After the check</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-7">
          <li><Link href="/pricing" className="underline">Our published prices and what each plan includes</Link></li>
          <li><Link href="/free-audit" className="underline">Run a free audit on the site you have now</Link></li>
          <li><Link href="/tools" className="underline">All our free website tools</Link></li>
        </ul>
      </section>
    </main>
  );
}
