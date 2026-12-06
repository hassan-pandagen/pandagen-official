import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeDollarSign, CalendarCheck, Calculator, EyeOff, Layers, Receipt, RefreshCw, ShoppingBag, Sparkles } from "lucide-react";
import { ogImageForPath } from "@/lib/seo/og";
import FadeIn from "@/components/ui/FadeIn";
import CopyAddress from "@/components/pages/CopyAddress";
import partnerIndex from "@/data/webflow-partner-price-index.json";
import partnerSummary from "@/data/webflow-partner-prices.json";
import webflowPricing from "@/data/webflow-pricing.json";
import appPricing from "@/data/shopify-app-pricing.json";
import { allSpecs, spec } from "@/data/spec-facts";
import { compareQuote, PLATFORMS, type PriceIndex } from "@/lib/cost-check/costCheck";

// The public page for the Website Cost Check connector (/api/mcp): what it answers, how to add it,
// where each figure comes from and how it stays current. It is the documentation URL in the Claude
// and ChatGPT directory listings. Every figure and date here is read from the files the tools use,
// and the example answer is computed by the same function the connector calls.

export const dynamic = "force-static";

const URL = "https://www.pandacodegen.com/tools/website-cost-check";
const ENDPOINT = "https://www.pandacodegen.com/api/mcp";
const PARTNER_FACT = spec("webflow-partner-starting-prices");
const INDEX = partnerIndex as unknown as PriceIndex;

const longDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const PRICED = partnerSummary.priced.toLocaleString("en-US");
const COUNTRIES = Object.keys(INDEX.groups).filter((g) => !["all", "agency", "freelancer", "enterprise", "us", "outsideUs"].includes(g));
const FACT_COUNT = Object.values(allSpecs()).filter((f) => (PLATFORMS as readonly string[]).includes(f.vendor)).length;

// The hero's example: the connector's own answer for an $8,500 quote from a UK agency.
const EXAMPLE_AMOUNT = 8500;
const example = compareQuote(INDEX, EXAMPLE_AMOUNT, { country: "United Kingdom", partnerType: "agency" });
const uk = example.comparisons.find((c) => c.group === "United Kingdom")!;
const agencies = example.comparisons.find((c) => c.group === "agency")!;

const platformRows = PLATFORMS.map((vendor) => {
  const dates = Object.values(allSpecs()).filter((f) => f.vendor === vendor).map((f) => f.verifiedAt).sort();
  return { vendor, count: dates.length, oldest: dates[0], newest: dates[dates.length - 1] };
});

const stats = [
  { value: PRICED, label: "Webflow partner starting prices" },
  { value: String(PLATFORMS.length), label: "platforms and hosts priced" },
  { value: String(appPricing.apps.length), label: "Shopify apps with published plans" },
  { value: "0", label: "logins, cookies or stored queries" },
];

const tools = [
  {
    icon: BadgeDollarSign,
    name: "Compare a Webflow quote",
    ask: "I was quoted $8,500 by a UK agency for a Webflow site. How does that compare?",
    gives: `Where the amount sits among ${PRICED} listed partner starting prices: the share listing less, the median and the middle half, by partner type and for ${COUNTRIES.length} countries.`,
  },
  {
    icon: Layers,
    name: "Platform prices and limits",
    ask: "What does Hostinger charge after the first term?",
    gives: `${FACT_COUNT} plan prices, fees and limits across ${PLATFORMS.length} platforms and hosts, each with the date we read it and the vendor page it came from.`,
  },
  {
    icon: Calculator,
    name: "Webflow yearly cost",
    ask: "What would a Webflow store with $10,000 a month in sales cost over a year?",
    gives: "A first-year and second-year budget: plan, transaction fee, Workspace seats, add-ons, and your own costs such as the domain and upkeep time.",
  },
  {
    icon: ShoppingBag,
    name: "Shopify app prices",
    ask: "What do the main Shopify review apps cost?",
    gives: `The published plans of ${appPricing.apps.length} widely used Shopify apps, read from each app's listing or pricing page.`,
  },
  {
    icon: Receipt,
    name: "Shopify app bill",
    ask: "Klaviyo, Loox and Recharge with 700 orders a month: what's my app bill?",
    gives: "Your monthly and yearly total, including usage charges that grow with orders or messages, and Shopify's fee for a third-party payment provider.",
  },
];

const upkeep = [
  { icon: CalendarCheck, title: "Read and dated", body: "Each figure is read from the vendor's own page and stored with that date and the page's address." },
  { icon: RefreshCw, title: "Rechecked on a clock", body: `Each figure has a review period, usually 30 to 90 days, and the partner directory is read again every ${PARTNER_FACT.reviewDays} days. A check flags anything past its date.` },
  { icon: EyeOff, title: "Never passed off as current", body: "Until we've read the page again, the connector marks an old figure “due for recheck” in its answer." },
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

const EYEBROW = "text-sm font-bold uppercase tracking-widest text-cognac";
const H2 = "text-3xl font-bold tracking-tight md:text-5xl";
const LINK = "text-cognac underline underline-offset-2 hover:text-charcoal";
const BUTTON = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-bold transition-[color,background-color,border-color,transform] duration-150 ease-out active:scale-[.97] motion-reduce:transition-none";

export default function WebsiteCostCheckPage() {
  return (
    <main className="min-h-screen bg-paper text-charcoal">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />

      {/* Hero: what it is, and a real answer from it */}
      <section className="border-b border-charcoal/15 px-6 pb-16 pt-28 md:pb-24 md:pt-40">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="max-w-xl">
            <p className={EYEBROW}>Free connector for Claude and ChatGPT</p>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Website Cost Check. <span className="font-serif font-normal italic text-cognac">Real prices, with the date we read them.</span>
            </h1>
            <p className="mt-8 text-lg leading-8 text-stone-700">
              Add it to your AI assistant and ask what a website should cost. It answers from data we collect and keep current: {PRICED} Webflow
              partner starting prices, dated plan prices for {PLATFORMS.length} platforms and hosts, and published plans for {appPricing.apps.length} Shopify apps.
            </p>
            <p className="mt-5 text-base leading-7 text-stone-600">Free to use, with no login. It only reads data, and it doesn&apos;t keep anything you send it.</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href="#add-it" className={`${BUTTON} bg-charcoal text-white hover:bg-cognac`}>
                Add it to your assistant <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#ask" className={`${BUTTON} border border-charcoal/30 bg-white text-charcoal hover:border-charcoal`}>
                See what you can ask
              </a>
            </div>
          </div>

          <figure className="min-w-0" aria-labelledby="example-caption">
            <div className="rounded-3xl border border-charcoal/15 bg-white p-5 shadow-sm sm:p-7">
              <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-charcoal px-4 py-3 text-sm leading-6 text-white">
                I was quoted {usd(EXAMPLE_AMOUNT)} by a UK agency for a Webflow site. How does that compare?
              </div>
              <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-cognac/10 px-3 py-1 text-xs font-bold text-cognac">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Used Website Cost Check: compare_webflow_quote
              </p>
              <div className="mt-4 space-y-3 text-sm leading-6 text-stone-700">
                <p>
                  Of the {uk.listings} UK-based Webflow partners that list a starting price, {Math.round(uk.percentBelow)}% list less than {usd(EXAMPLE_AMOUNT)}.
                  The UK median is {usd(uk.median)}, and the middle half sits between {usd(uk.middleHalf[0])} and {usd(uk.middleHalf[1])}.
                </p>
                <p>
                  Among the {agencies.listings.toLocaleString("en-US")} agencies worldwide, {Math.round(agencies.percentBelow)}% list less.
                </p>
                <p className="text-stone-600">
                  These are the prices partners list for their smallest project, so they show where your quote sits, not whether it&apos;s fair.
                  Pages, content and migration work all move the price.
                </p>
                <p className="text-xs text-stone-500">Source: Webflow Certified Partner directory, read {longDate(example.collected)}.</p>
              </div>
            </div>
            <figcaption id="example-caption" className="mt-3 text-xs leading-5 text-stone-600">
              An example answer, worded from the connector&apos;s actual output for this question.
            </figcaption>
          </figure>
        </div>

        <dl className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-charcoal/15 bg-charcoal/15 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col bg-paper px-5 py-6">
              <dt className="text-sm leading-5 text-stone-600">{s.label}</dt>
              <dd className="order-first text-3xl font-bold tabular-nums tracking-tight text-charcoal md:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* How to add it */}
      <section id="add-it" className="scroll-mt-24 px-6 py-16 md:py-24" aria-labelledby="add-it-heading">
        <div className="mx-auto max-w-6xl">
          <p className={EYEBROW}>Set up</p>
          <h2 id="add-it-heading" className={`mt-4 ${H2}`}>Add it in under a minute</h2>
          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            <li className="rounded-2xl border border-charcoal/15 bg-white p-6">
              <span className="font-mono text-sm font-bold text-cognac">01</span>
              <h3 className="mt-3 text-lg font-bold">Copy the address</h3>
              <div className="mt-4"><CopyAddress value={ENDPOINT} /></div>
            </li>
            <li className="rounded-2xl border border-charcoal/15 bg-white p-6">
              <span className="font-mono text-sm font-bold text-cognac">02</span>
              <h3 className="mt-3 text-lg font-bold">Add it as a connector</h3>
              <p className="mt-3 leading-7 text-stone-600">
                In Claude, open Settings, then Connectors, and choose &ldquo;Add custom connector&rdquo;. Any other tool that takes a remote MCP
                server works too: it uses Streamable HTTP with no sign-in.
              </p>
            </li>
            <li className="rounded-2xl border border-charcoal/15 bg-white p-6">
              <span className="font-mono text-sm font-bold text-cognac">03</span>
              <h3 className="mt-3 text-lg font-bold">Ask as you normally would</h3>
              <p className="mt-3 leading-7 text-stone-600">
                The assistant decides when a question needs the connector, and shows you each call it makes and what came back.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {/* The five tools */}
      <section id="ask" className="scroll-mt-24 border-y border-charcoal/15 bg-white px-6 py-16 md:py-24" aria-labelledby="ask-heading">
        <div className="mx-auto max-w-6xl">
          <p className={EYEBROW}>Five tools</p>
          <h2 id="ask-heading" className={`mt-4 max-w-3xl ${H2}`}>Questions it can answer with real numbers</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {tools.map(({ icon: Icon, name, ask, gives }) => (
              <FadeIn key={name} className="flex flex-col rounded-2xl border border-charcoal/15 bg-paper p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-cognac/10 text-cognac">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-lg font-bold">{name}</h3>
                <p className="mt-3 font-serif text-lg italic leading-7 text-charcoal">&ldquo;{ask}&rdquo;</p>
                <p className="mt-4 text-sm leading-6 text-stone-600">{gives}</p>
              </FadeIn>
            ))}
            <FadeIn className="flex flex-col justify-between rounded-2xl bg-charcoal p-6 text-white">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.17em] text-orange-300">Try it</p>
                <p className="mt-4 font-serif text-2xl leading-snug">Ask your own question, with your own numbers.</p>
                <p className="mt-3 text-sm leading-6 text-stone-300">Free, no login, and nothing you send is kept.</p>
              </div>
              <a href="#add-it" className={`${BUTTON} mt-8 w-fit bg-white text-charcoal hover:bg-orange-300`}>
                Add it to your assistant <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Data and upkeep */}
      <section className="px-6 py-16 md:py-24" aria-labelledby="data-heading">
        <div className="mx-auto max-w-6xl">
          <p className={EYEBROW}>Where the figures come from</p>
          <h2 id="data-heading" className={`mt-4 max-w-3xl ${H2}`}>Every number carries its date and its source</h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-700">
            Platforms change their prices, so we treat every figure as a reading taken on a day, not a fact that lasts. Each answer includes the
            date and the page it came from, so you or your assistant can check it.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {upkeep.map(({ icon: Icon, title, body }) => (
              <div key={title} className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cognac/10 text-cognac">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-stone-600">{body}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <ul className="space-y-5 leading-7 text-stone-700">
              <li>
                <strong className="text-charcoal">Webflow partner starting prices.</strong> {partnerSummary.partners.toLocaleString("en-US")} listings on{" "}
                <a href={INDEX.source} className={LINK}>Webflow&apos;s Certified Partner directory</a>, read on {longDate(INDEX.collected)}; {PRICED} list a
                starting price. Method and totals in <Link href="/blog/webflow-true-cost#build-cost" className={LINK}>our Webflow pricing study</Link>, with a{" "}
                <a href="/resources/webflow-partner-starting-prices.csv" className={LINK}>CSV of the totals</a>.
              </li>
              <li>
                <strong className="text-charcoal">Webflow plan prices.</strong> Read from <a href={webflowPricing.source} className={LINK}>webflow.com/pricing</a> on {longDate(webflowPricing.checked)}.
              </li>
              <li>
                <strong className="text-charcoal">Shopify app plans.</strong> {appPricing.apps.length} apps, read on {longDate(appPricing.checked)} from each app&apos;s listing or pricing page.
                Method in <Link href="/blog/shopify-app-costs-real-monthly-bill" className={LINK}>our Shopify app costs post</Link>.
              </li>
            </ul>

            <div className="overflow-x-auto rounded-2xl border border-charcoal/15 bg-white" tabIndex={0} role="region" aria-label="Platform figures and the dates they were read">
              <table className="w-full min-w-[460px] text-sm">
                <caption className="sr-only">Platform figures the connector returns, with the range of dates they were read</caption>
                <thead className="border-b border-charcoal/15 bg-stone-50 text-left">
                  <tr>
                    <th className="px-4 py-3 font-bold">Platform or host</th>
                    <th className="px-4 py-3 text-right font-bold">Figures</th>
                    <th className="px-4 py-3 font-bold">Read between</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charcoal/10">
                  {platformRows.map((r) => (
                    <tr key={r.vendor}>
                      <td className="px-4 py-2.5 font-medium">{r.vendor}</td>
                      <td className="px-4 py-2.5 text-right tabular-nums">{r.count}</td>
                      <td className="px-4 py-2.5 text-stone-600">{r.oldest === r.newest ? longDate(r.oldest) : `${longDate(r.oldest)} and ${longDate(r.newest)}`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Limits and privacy */}
      <section className="border-t border-charcoal/15 px-6 py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">What it can&apos;t tell you</h2>
            <ul className="mt-6 list-disc space-y-3 pl-5 leading-7 text-stone-700">
              <li>Whether a quote is fair. Pages, content, integrations and migration work all move a price, and starting prices don&apos;t show them.</li>
              <li>How a quote for another platform compares. The partner price data covers Webflow only.</li>
              <li>Anything about your own website or store. It doesn&apos;t visit your site or connect to any account.</li>
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">What happens to what you send</h2>
            <p className="mt-6 leading-7 text-stone-700">
              Your assistant sends the connector only the values a tool needs, such as an amount, a country or a list of apps. We don&apos;t store
              them, we don&apos;t receive your conversation or your account details, and it sets no cookies. The full wording is in{" "}
              <Link href="/privacy#website-cost-check" className={LINK}>our privacy policy</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section className="bg-charcoal px-6 py-16 text-white md:py-24" aria-labelledby="who-heading">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.17em] text-orange-300">Built and kept current by PandaCodeGen</p>
            <h2 id="who-heading" className="mt-5 max-w-2xl font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl">
              We build, rebuild and move websites. This is the price data we wish every buyer had.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-300">
              PandaCodeGen is a web development agency working on Webflow, Shopify, WordPress and custom Next.js sites. The connector is free
              whether or not you ever work with us. If you&apos;d like to talk a quote or a project through with a person, you can reach
              one of the founders directly.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link href="/contact#contact-quote-form" className={`${BUTTON} bg-white text-charcoal hover:bg-orange-300`}>
              Talk to a founder <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/work" className={`${BUTTON} border border-white/30 text-white hover:border-white`}>
              See our work
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-10">
        <p className="mx-auto max-w-6xl text-sm leading-6 text-stone-600">
          Found a wrong figure or a problem? Email <a href="mailto:info@pandacodegen.com" className={LINK}>info@pandacodegen.com</a>. We reply on US Eastern working days.
        </p>
      </section>
    </main>
  );
}
