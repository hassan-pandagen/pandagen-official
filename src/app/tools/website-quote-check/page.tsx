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

const title = "Website Cost Calculator: Compare Your Quote With Real Prices";
const description = `Free website cost calculator. Enter your quote and compare it with ${totalListings} real prices from Upwork and Fiverr freelancers, Webflow agencies and Next.js agencies. No signup.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title: `${title} | PandaCodeGen`, description, type: "website", url: canonicalUrl, images: [ogImageForPath(path)] },
  twitter: { card: "summary_large_image", title: `${title} | PandaCodeGen`, description },
};

const terms = [
  ["hosting", "Hosting is included in the price"],
  ["ownership", "Says who owns the website code"],
  ["redirects", "Old links are pointed to the new pages"],
  ["support", "Help after launch, in at least one package"],
] as const;

const faqs = [
  {
    q: "How much does a website cost?",
    a: `It depends on who builds it. In the listings we read, the cheapest Upwork packages were ${span(bands.upwork.entry)}. Webflow agencies and freelancers showed a typical lowest price of ${usd(bands.webflowPartner.entry.median)}. The Next.js agencies we looked at won't take a project under ${span(bands.nextjsAgency.entry)}.`,
  },
  {
    q: "How much does a freelancer charge for a website on Upwork or Fiverr?",
    a: `On Upwork, the cheapest packages we read were ${span(bands.upwork.entry)} and the most expensive were ${span(bands.upwork.top!)}. On Fiverr, the cheapest were ${span(bands.fiverr.entry)} and the most expensive ${span(bands.fiverr.top!)}. Fiverr Pro sellers charged up to ${usd(bands.fiverrPro.top!.high)}. The cheapest packages usually cover one page.`,
  },
  {
    q: "How much does a Webflow agency charge?",
    a: `Webflow keeps a public list of approved agencies and freelancers, and ${bands.webflowPartner.listings.toLocaleString("en-US")} of them show the lowest price they take a project for. The typical one is ${usd(bands.webflowPartner.entry.median)}. That's the price of their smallest job, so a bigger site costs more.`,
  },
  {
    q: "Can this tell me if my quote is fair?",
    a: "No. It shows you how your price compares with prices that sellers show in public. Whether it's fair depends on how many pages you need, who writes the content, what the site has to connect to, and whether an old site is being moved.",
  },
  {
    q: "Is a cheap quote a bad sign?",
    a: `Not always. Look at what the seller promises in writing. Of the ${marketplaceCount} Upwork and Fiverr listings we read, ${stated("ownership")} said who owns the code, ${stated("redirects")} said old links would be pointed to the new pages, and ${stated("hosting")} included hosting in the price. A seller may still do these things if you ask, so ask before you pay.`,
  },
  {
    q: "What should a website quote include?",
    a: "The pages and features you're getting, who owns the code, the domain and the accounts, what happens to your old links if this site replaces another one, what you pay each month after launch, how long you get help for, and when each payment is due.",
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
              Enter or pick the price you were quoted for a website. We&apos;ll show it next to {totalListings} real prices, from freelancer packages under $100 to agencies that won&apos;t start below $50,000.
            </p>
            <p className="mt-5 text-base leading-7 text-stone-600">
              It&apos;s free and there&apos;s no signup. What you type stays on your device.
            </p>
            <div className="mt-10">
              <h2 className="text-xl font-bold">How to use it</h2>
              <ol className="mt-4 space-y-4">
                <li className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cognac text-sm font-bold text-white" aria-hidden="true">1</span>
                  <p className="leading-7 text-stone-700"><strong className="text-charcoal">Enter your quote.</strong> Type the price in US dollars or tap one of the amounts. If your quote is in another currency, change it to dollars first.</p>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cognac text-sm font-bold text-white" aria-hidden="true">2</span>
                  <p className="leading-7 text-stone-700"><strong className="text-charcoal">Pick who quoted you.</strong> Tap a freelancer, a Webflow agency or a Next.js agency. You&apos;ll only see prices from that kind of seller.</p>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cognac text-sm font-bold text-white" aria-hidden="true">3</span>
                  <p className="leading-7 text-stone-700"><strong className="text-charcoal">See how it compares.</strong> Each card shows the lowest, the typical and the highest price, and how many sellers you could afford with your amount.</p>
                </li>
              </ol>
            </div>
          </div>
          <div className="min-w-0">
            <QuoteCheck markets={markets} ownPricing={ownPricing} />
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:py-24" aria-labelledby="terms-title">
        <div className="mx-auto max-w-5xl">
          <h2 id="terms-title" className="text-3xl font-bold md:text-5xl">What Upwork and Fiverr sellers promise in writing.</h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-700">
            The price is only half of a quote. The other half is what the seller promises in writing. We read every listing and counted how many promise these four things.
          </p>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-stone-300 text-sm">
                  <th scope="col" className="py-3 pr-4 font-semibold">The listing says</th>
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
            0 means the listing doesn&apos;t mention it. The seller may still do it if you ask. For more, read{" "}
            <Link href="/blog/cheap-web-developer" className="underline">our 11 questions to ask before you pay a cheap web developer</Link>.
          </p>
        </div>
      </section>

      <section id="method" className="scroll-mt-28 px-6 pb-16" aria-labelledby="method-title">
        <div className="mx-auto max-w-5xl">
          <h2 id="method-title" className="text-3xl font-bold">Where the prices come from</h2>
          <ul className="mt-6 max-w-3xl list-disc space-y-3 pl-5 leading-7 text-stone-700">
            <li>
              <strong>Upwork and Fiverr.</strong> We opened each listing ourselves and wrote down the prices on 1 December 2026: {bands.upwork.listings} website packages from Upwork&apos;s Project Catalog (its shop of fixed-price packages), {bands.fiverr.listings} Fiverr gigs and {bands.fiverrPro.listings} Fiverr Pro gigs. No robot or script was used. You can see the data for{" "}
              <a href={`${GITHUB}/upwork-projects-2026-12-01`} className="underline">Upwork</a> and <a href={`${GITHUB}/fiverr-gigs-2026-12-01`} className="underline">Fiverr</a>.
            </li>
            <li>
              <strong>Webflow agencies and freelancers.</strong> Webflow&apos;s official partner list, where {bands.webflowPartner.listings.toLocaleString("en-US")} sellers show the lowest price they take a project for. The method is in <Link href="/blog/webflow-true-cost#build-cost" className="underline">our Webflow cost guide</Link>.
            </li>
            <li>
              <strong>Next.js agencies.</strong> The smallest project that {bands.nextjsAgency.listings} agencies say they take, from their public pages on Clutch (a review site for agencies), read on 5 December 2026. See <Link href="/blog/top-nextjs-agencies-2026" className="underline">our Next.js agency comparison</Link>.
            </li>
          </ul>
          <p className="mt-6 max-w-3xl leading-7 text-stone-700">
            We only read a small number of Upwork and Fiverr listings. They show what those sellers charge, not what everyone on Upwork or Fiverr charges.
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
          <li><Link href="/tools/website-migration-calculator" className="underline">Moving an old site? See what the move involves</Link></li>
          <li><Link href="/free-audit" className="underline">Run a free audit on the site you have now</Link></li>
          <li><Link href="/tools" className="underline">All our free website tools</Link></li>
        </ul>
      </section>
    </main>
  );
}
