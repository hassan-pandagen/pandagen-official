import { ogImageForPath } from "@/lib/seo/og";
import type { Metadata } from "next";
import FadeIn from "@/components/ui/FadeIn";
import partnerIndex from "@/data/webflow-partner-price-index.json";
import partnerSummary from "@/data/webflow-partner-prices.json";
import webflowPricing from "@/data/webflow-pricing.json";
import appPricing from "@/data/shopify-app-pricing.json";
import { allSpecs, spec } from "@/data/spec-facts";
import { PLATFORMS } from "@/lib/cost-check/costCheck";

// The public page for the Website Cost Check connector (/api/mcp): what it answers, how to add it,
// where each figure comes from and how it stays current. Required as the documentation URL for the
// Claude and ChatGPT directory listings. Every date here is read from the same files the tools use.

const URL = "https://www.pandacodegen.com/tools/website-cost-check";
const ENDPOINT = "https://www.pandacodegen.com/api/mcp";
const PARTNER_FACT = spec("webflow-partner-starting-prices");

const longDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const PRICED = partnerSummary.priced.toLocaleString("en-US");
const COUNTRIES = Object.keys(partnerIndex.groups).filter((g) => !["all", "agency", "freelancer", "enterprise", "us", "outsideUs"].includes(g));

const platformRows = PLATFORMS.map((vendor) => {
  const facts = Object.values(allSpecs()).filter((f) => f.vendor === vendor);
  const dates = facts.map((f) => f.verifiedAt).sort();
  return { vendor, count: facts.length, oldest: dates[0], newest: dates[dates.length - 1] };
});

const tools = [
  {
    name: "Compare a Webflow quote",
    ask: "I was quoted $8,500 by a UK agency for a Webflow site. How does that compare?",
    gives: `Where the amount sits among ${PRICED} starting prices listed by Webflow Certified Partners: the share listing less, the median and the middle half, for all partners, agencies, freelancers or Enterprise partners, and for ${COUNTRIES.length} countries with 30 or more priced partners.`,
  },
  {
    name: "Platform prices and limits",
    ask: "What does Hostinger charge after the first term?",
    gives: `The plan prices, fees and limits we track for ${PLATFORMS.length} platforms and hosts, each with the date we read it from the vendor's page and a link to that page.`,
  },
  {
    name: "Webflow yearly cost",
    ask: "What would a Webflow store with $10,000 a month in sales cost over a year?",
    gives: "A first-year and second-year budget: Site or Ecommerce plan, transaction fee, Workspace and seats, add-ons, and your own costs such as the domain and upkeep time.",
  },
  {
    name: "Shopify app prices",
    ask: "What do the main Shopify review apps cost?",
    gives: `The published plans of ${appPricing.apps.length} widely used Shopify apps, read from each app's listing or pricing page.`,
  },
  {
    name: "Shopify app bill",
    ask: "Klaviyo, Loox and Recharge with 700 orders a month: what is my app bill?",
    gives: "The monthly and yearly total for the apps you name, including usage charges that grow with orders, profiles or messages, and Shopify's fee for a third-party payment provider.",
  },
];

export const metadata: Metadata = {
  title: { absolute: "Website Cost Check: Free Connector for Claude and ChatGPT | PandaCodeGen" },
  description: `A free, read-only connector that lets AI assistants compare a Webflow quote with ${PRICED} partner starting prices, look up dated platform prices and total a Shopify app bill. No login.`,
  alternates: { canonical: "/tools/website-cost-check" },
  openGraph: {
    title: "Website Cost Check: a free connector for Claude and ChatGPT",
    description: "Dated website cost data your AI assistant can use: Webflow quotes, platform prices, Shopify app bills.",
    url: URL,
    siteName: "PandaCodeGen",
    type: "website",
    images: [ogImageForPath("/tools/website-cost-check")],
  },
  robots: { index: true, follow: true },
};

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": `${URL}#connector`,
      name: "Website Cost Check",
      url: URL,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any MCP client, such as Claude or ChatGPT",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      publisher: { "@id": "https://www.pandacodegen.com/#organization" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.pandacodegen.com" },
        { "@type": "ListItem", position: 2, name: "Website Cost Check", item: URL },
      ],
    },
  ],
};

const H2 = "text-2xl font-bold text-charcoal mb-4";
const TH = "px-4 py-3 text-left text-charcoal font-bold";
const TD = "px-4 py-3 align-top";

export default function WebsiteCostCheckPage() {
  return (
    <main className="bg-paper min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />

      <div className="pt-20 md:pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="mb-12 animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl font-bold text-charcoal mb-6">Website Cost Check</h1>
            <p className="text-lg text-stone-700 leading-relaxed">
              Website Cost Check is a free connector that gives Claude, ChatGPT and other AI assistants dated website cost data they can&apos;t
              produce from memory: where a Webflow quote sits among {PRICED} listed partner starting prices, what a platform&apos;s plans cost
              today, and what a set of Shopify apps adds up to each month. It needs no login, only reads data, and stores nothing you send it.
            </p>
          </div>

          <div className="space-y-10 text-stone-600 leading-relaxed">
            <FadeIn as="section" className="border-l-2 border-stone-300 pl-6">
              <h2 className={H2}>How to add it</h2>
              <p>The connector&apos;s address is:</p>
              <p className="mt-3"><code className="bg-stone-100 px-2 py-1 rounded text-charcoal break-all">{ENDPOINT}</code></p>
              <ul className="list-disc list-inside space-y-2 mt-4">
                <li>In Claude, open Settings, then Connectors, choose &ldquo;Add custom connector&rdquo; and paste the address.</li>
                <li>In any other assistant or tool that supports remote MCP servers, add the address as a server. It uses Streamable HTTP and needs no sign-in.</li>
              </ul>
              <p className="mt-4">Then ask your question the way you would ask a person. The assistant decides when to use the connector, and you can see each call it makes.</p>
            </FadeIn>

            <FadeIn as="section" className="border-l-2 border-stone-300 pl-6">
              <h2 className={H2}>What you can ask it</h2>
              <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Scrollable table">
                <table className="w-full min-w-[640px] text-sm border border-stone-200 rounded-lg overflow-hidden">
                  <caption className="sr-only">The connector&apos;s five tools, with an example question for each</caption>
                  <thead className="bg-stone-50">
                    <tr className="border-b border-stone-200">
                      <th className={TH}>Tool</th>
                      <th className={TH}>Example question</th>
                      <th className={TH}>What you get</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {tools.map((t) => (
                      <tr key={t.name}>
                        <td className={`${TD} font-medium text-charcoal`}>{t.name}</td>
                        <td className={TD}>&ldquo;{t.ask}&rdquo;</td>
                        <td className={TD}>{t.gives}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </FadeIn>

            <FadeIn as="section" className="border-l-2 border-stone-300 pl-6">
              <h2 className={H2}>Where the figures come from</h2>
              <p>
                Every answer carries the date its figures were read and the page they came from, so you or your assistant can check them.
              </p>
              <ul className="list-disc list-inside space-y-2 mt-4">
                <li>
                  <strong className="text-charcoal">Webflow partner starting prices:</strong> {partnerSummary.partners.toLocaleString("en-US")} listings
                  on <a href={partnerIndex.source} className="text-cognac underline underline-offset-2">Webflow&apos;s Certified Partner directory</a>,
                  read on {longDate(partnerIndex.collected)}, {PRICED} with a starting price. These are the prices partners list for their
                  smallest project, not what finished projects cost. The method and the totals are in{" "}
                  <a href="/blog/webflow-true-cost#build-cost" className="text-cognac underline underline-offset-2">our Webflow pricing post</a>, with a{" "}
                  <a href="/resources/webflow-partner-starting-prices.csv" className="text-cognac underline underline-offset-2">CSV of the totals</a>.
                </li>
                <li>
                  <strong className="text-charcoal">Webflow plan prices:</strong> read from{" "}
                  <a href={webflowPricing.source} className="text-cognac underline underline-offset-2">webflow.com/pricing</a> on {longDate(webflowPricing.checked)}.
                </li>
                <li>
                  <strong className="text-charcoal">Shopify app plans:</strong> {appPricing.apps.length} apps, read on {longDate(appPricing.checked)} from each
                  app&apos;s Shopify App Store listing or the vendor&apos;s own pricing page. The calculator and method are in{" "}
                  <a href="/blog/shopify-app-costs-real-monthly-bill" className="text-cognac underline underline-offset-2">our Shopify app costs post</a>.
                </li>
                <li>
                  <strong className="text-charcoal">Platform prices and limits:</strong> each figure read from the vendor&apos;s own page and stored with that date:
                </li>
              </ul>
              <div className="overflow-x-auto mt-4" tabIndex={0} role="region" aria-label="Scrollable table">
                <table className="w-full min-w-[520px] text-sm border border-stone-200 rounded-lg overflow-hidden">
                  <caption className="sr-only">Platform figures the connector returns, with the range of dates they were checked</caption>
                  <thead className="bg-stone-50">
                    <tr className="border-b border-stone-200">
                      <th className={TH}>Platform or host</th>
                      <th className={`${TH} text-right`}>Figures tracked</th>
                      <th className={TH}>Checked between</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {platformRows.map((r) => (
                      <tr key={r.vendor}>
                        <td className={`${TD} font-medium text-charcoal`}>{r.vendor}</td>
                        <td className={`${TD} text-right tabular-nums`}>{r.count}</td>
                        <td className={TD}>{r.oldest === r.newest ? longDate(r.oldest) : `${longDate(r.oldest)} and ${longDate(r.newest)}`}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </FadeIn>

            <FadeIn as="section" className="border-l-2 border-stone-300 pl-6">
              <h2 className={H2}>How the prices stay current</h2>
              <p>
                Platforms change their prices, so every figure has a review period, usually 30 to 90 days. A check runs over the whole list and
                flags each figure once it passes that period; we then read the vendor&apos;s page again and update the value and its date. Until
                that happens, the connector marks the figure &ldquo;due for recheck&rdquo; in its answer instead of presenting it as current. The
                partner directory is read again every {PARTNER_FACT.reviewDays} days, and this page shows the dates from the same files the
                connector reads.
              </p>
            </FadeIn>

            <FadeIn as="section" className="border-l-2 border-stone-300 pl-6">
              <h2 className={H2}>What it can&apos;t tell you</h2>
              <ul className="list-disc list-inside space-y-2">
                <li>Whether a quote is fair. Pages, content, integrations and migration work all move a price, and starting prices don&apos;t show them.</li>
                <li>How a quote for another platform compares. The partner price data covers Webflow only.</li>
                <li>Anything about your own website or store. It doesn&apos;t visit your site or connect to any account.</li>
              </ul>
            </FadeIn>

            <FadeIn as="section" className="border-l-2 border-stone-300 pl-6">
              <h2 className={H2}>Privacy</h2>
              <p>
                The assistant sends the connector only the values a tool needs, such as an amount, a country or a list of apps. We don&apos;t store
                them, we don&apos;t receive your conversation or your account details, and the connector sets no cookies. The full wording is in{" "}
                <a href="/privacy#website-cost-check" className="text-cognac underline underline-offset-2">our privacy policy</a>.
              </p>
            </FadeIn>

            <FadeIn as="section" className="border-l-2 border-stone-300 pl-6">
              <h2 className={H2}>Who runs it and how to reach us</h2>
              <p>
                PandaCodeGen, a web development agency, built and maintains the connector and its data. To report a wrong figure or a problem,
                email <a href="mailto:info@pandacodegen.com" className="text-cognac underline underline-offset-2">info@pandacodegen.com</a> or use{" "}
                <a href="/contact" className="text-cognac underline underline-offset-2">our contact page</a>. We reply on US Eastern working days.
              </p>
            </FadeIn>
          </div>
        </div>
      </div>
    </main>
  );
}
