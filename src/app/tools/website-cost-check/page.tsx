import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeDollarSign, Calculator, Layers, Receipt, Scale, ShoppingBag } from "lucide-react";
import { ogImageForPath } from "@/lib/seo/og";
import CopyAddress from "@/components/pages/CopyAddress";
import partnerIndex from "@/data/webflow-partner-price-index.json";
import partnerSummary from "@/data/webflow-partner-prices.json";
import webflowPricing from "@/data/webflow-pricing.json";
import appPricing from "@/data/shopify-app-pricing.json";
import { allSpecs, spec } from "@/data/spec-facts";
import { compareQuote, PLATFORMS, type PriceIndex } from "@/lib/cost-check/costCheck";
import styles from "./website-cost-check.module.css";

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
const ukShare = Math.round(uk.percentBelow);

const platformRows = PLATFORMS.map((vendor) => {
  const dates = Object.values(allSpecs()).filter((f) => f.vendor === vendor).map((f) => f.verifiedAt).sort();
  return { vendor, count: dates.length, oldest: dates[0], newest: dates[dates.length - 1] };
});

const stats = [
  { value: PRICED, label: "Webflow partner starting prices" },
  { value: String(PLATFORMS.length), label: "platforms and hosts priced" },
  { value: String(appPricing.apps.length), label: "Shopify apps with published plans" },
];

const tools = [
  {
    icon: BadgeDollarSign,
    name: "Compare a Webflow quote",
    ask: "I was quoted $8,500 by a UK agency for a Webflow site. How does that compare?",
    gives: `See the share listing less, the median and the middle half of starting prices. Compare by partner type or across ${COUNTRIES.length} country groups.`,
  },
  {
    icon: Scale,
    name: "Compare any website quote",
    ask: "I was quoted $4,500 for a website. Where does that sit?",
    gives: "See your amount beside listed prices from Upwork and Fiverr packages, Webflow partners and Next.js agencies, with what marketplace listings put in writing.",
  },
  {
    icon: BadgeDollarSign,
    name: "Our own services and prices",
    ask: "What does PandaCodeGen charge for a 12-page website, and what's included?",
    gives: "Our published plans, starting prices, delivery times, payment stages and refund terms, and which plan a project of your size starts on.",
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
    gives: "Budget for the first and second years, including the plan, transaction fees, Workspace seats, add-ons, domain and upkeep.",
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
    gives: "Get a monthly and yearly total, including usage charges and Shopify’s fee for a third-party payment provider.",
  },
];

const upkeep = [
  { title: "Read at the source", body: "We record each figure, its source and the date we read it." },
  { title: "Reviewed on a schedule", body: `Most figures have a 30- to 90-day review period. The partner directory has a ${PARTNER_FACT.reviewDays}-day cycle.` },
  { title: "Flagged when due", body: "The connector marks a figure “due for recheck” until we verify it again." },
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
        { "@type": "ListItem", position: 2, name: "Free tools", item: "https://www.pandacodegen.com/tools" },
        { "@type": "ListItem", position: 3, name: "Website Cost Check", item: URL },
      ],
    },
  ],
};

export default function WebsiteCostCheckPage() {
  return (
    <main className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />

      <section className={styles.hero} aria-labelledby="page-title">
        <div className={styles.container}>
          <div className={styles.heroGrid}>
            <div className={styles.intro}>
              <p className={styles.kicker}>A connector for Claude and ChatGPT</p>
              <h1 id="page-title">Website<br className={styles.titleBreak} /> Cost Check</h1>
              <p className={styles.lede}>
                Compare a Webflow quote, look up platform prices, or add up a Shopify app bill in your AI assistant.
                Every answer comes with its sources and dates.
              </p>
              <div className={styles.actions}>
                <a href="#add-it" className={`${styles.button} ${styles.primary}`}>
                  Add the connector <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
                </a>
                <a href="#ask" className={styles.secondary}>See what you can ask</a>
              </div>
              <p className={styles.note}>Free · Read-only · No separate login</p>
            </div>

            <figure className={styles.report} aria-labelledby="example-caption">
              <figcaption id="example-caption" className={styles.reportHeader}>
                <span>Example answer</span>
                <span>Webflow quote check</span>
              </figcaption>
              <div className={styles.reportBody}>
                <p className={styles.quoteLabel}>Quote from a UK agency</p>
                <p className={styles.quote}>{usd(EXAMPLE_AMOUNT)} <span>USD</span></p>
                <p className={styles.share}><strong>{ukShare}%</strong> of {uk.listings} UK partners list a lower starting price</p>
                <div className={styles.track} aria-hidden="true">
                  <span style={{ width: `${ukShare}%` }} />
                </div>
                <dl className={styles.reportMetrics}>
                  <div>
                    <dt>UK median</dt>
                    <dd>{usd(uk.median)}</dd>
                  </div>
                  <div>
                    <dt>Middle half of UK prices</dt>
                    <dd>{usd(uk.middleHalf[0])}–{usd(uk.middleHalf[1])}</dd>
                  </div>
                </dl>
                <p className={styles.reportContext}>
                  Worldwide, {Math.round(agencies.percentBelow)}% of {agencies.listings.toLocaleString("en-US")} agencies list a lower starting price.
                  Scope still determines what a project costs.
                </p>
              </div>
              <p className={styles.reportSource}>
                <a href={example.source}>Webflow Certified Partner directory</a>
                <span> Read {longDate(example.collected)}</span>
              </p>
            </figure>
          </div>

          <dl className={styles.stats}>
            {stats.map(({ value, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="add-it" className={styles.section} aria-labelledby="add-it-heading">
        <div className={`${styles.container} ${styles.split}`}>
          <header>
            <h2 id="add-it-heading">Add it to your assistant</h2>
            <p>
              Install it in one click from{" "}
              <a href="https://claude.ai/directory/connectors/website-cost-check" target="_blank" rel="noopener noreferrer">Claude&apos;s connector directory</a>{" "}
              or{" "}
              <a href="https://chatgpt.com/plugins/plugin_asdk_app_6b15671857048191a8b74a08c7722269" target="_blank" rel="noopener noreferrer">ChatGPT&apos;s plugin directory</a>.
              For another assistant that supports custom remote MCP connectors, use the address below.
            </p>
          </header>
          <ol className={styles.steps}>
            <li>
              <h3>Copy the connector address</h3>
              <div className={styles.address}><CopyAddress value={ENDPOINT} /></div>
            </li>
            <li>
              <h3>Add a custom connector</h3>
              <p>In Claude, go to Settings, then Connectors, then Add custom connector and paste the address. In another MCP client, choose Streamable HTTP. The connector requires no authentication.</p>
            </li>
            <li>
              <h3>Ask a cost question</h3>
              <p>Ask naturally. When your assistant uses Website Cost Check, you can inspect the tool call and its results.</p>
            </li>
          </ol>
        </div>
      </section>

      <section id="ask" className={`${styles.section} ${styles.examples}`} aria-labelledby="ask-heading">
        <div className={styles.container}>
          <h2 id="ask-heading">What you can ask</h2>
          <ul className={styles.questions}>
            {tools.map(({ icon: Icon, name, ask, gives }) => (
              <li key={name}>
                <h3><Icon size={18} strokeWidth={1.5} aria-hidden="true" /> {name}</h3>
                <div>
                  <p className={styles.prompt}>“{ask}”</p>
                  <p>{gives}</p>
                </div>
              </li>
            ))}
          </ul>
          <a href="#add-it" className={styles.secondary}>Add the connector <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" /></a>
        </div>
      </section>

      <section id="sources" className={styles.section} aria-labelledby="data-heading">
        <div className={styles.container}>
          <header className={styles.sectionIntro}>
            <h2 id="data-heading">Where the figures come from</h2>
            <p>Each answer includes the date we checked the price and the original source, so you can verify it yourself.</p>
          </header>

          <ul className={styles.upkeep}>
            {upkeep.map(({ title, body }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ul>

          <div className={styles.sourceGrid}>
            <dl className={styles.sourceList}>
              <div>
                <dt>Webflow partner starting prices</dt>
                <dd>
                  We read {partnerSummary.partners.toLocaleString("en-US")} listings in the{" "}
                  <a href={INDEX.source}>Webflow Certified Partner directory</a> on {longDate(INDEX.collected)}. Of those, {PRICED} list a starting price.
                  See <Link href="/blog/webflow-true-cost#build-cost">the study</Link> or <a href="/resources/webflow-partner-starting-prices.csv">download the totals (CSV)</a>.
                </dd>
              </div>
              <div>
                <dt>Webflow plan prices</dt>
                <dd>Read from <a href={webflowPricing.source}>Webflow’s pricing page</a> on {longDate(webflowPricing.checked)}.</dd>
              </div>
              <div>
                <dt>Shopify app plans</dt>
                <dd>
                  We checked {appPricing.apps.length} apps’ listings or pricing pages on {longDate(appPricing.checked)}.
                  See <Link href="/blog/shopify-app-costs-real-monthly-bill">how we calculated Shopify app costs</Link>.
                </dd>
              </div>
            </dl>
            <div className={styles.tableFrame}>
              <table className={styles.table}>
                <caption className="sr-only">Platform figures and verification dates</caption>
                <thead>
                  <tr>
                    <th scope="col">Platform or host</th>
                    <th scope="col">Figures</th>
                    <th scope="col">Read on</th>
                  </tr>
                </thead>
                <tbody>
                  {platformRows.map(({ vendor, count, oldest, newest }) => (
                    <tr key={vendor}>
                      <th scope="row">{vendor}</th>
                      <td>{count}</td>
                      <td>
                        <time dateTime={oldest}>{longDate(oldest)}</time>
                        {oldest !== newest && <> to <time dateTime={newest}>{longDate(newest)}</time></>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.disclosures}`} aria-label="Limits and privacy">
        <div className={`${styles.container} ${styles.disclosureGrid}`}>
          <div>
            <h2>What it can’t tell you</h2>
            <ul>
              <li>Whether a quote is fair. Pages, content, integrations and migration work all affect the price.</li>
              <li>How a quote for another platform compares. The partner price data covers Webflow only.</li>
              <li>Anything about your own site or store. The connector doesn’t visit your site or connect to an account.</li>
            </ul>
          </div>
          <div>
            <h2>What happens to your inputs</h2>
            <p>
              Your assistant sends only the values the tool needs, such as an amount, country or list of apps.
              We don’t store those values or receive your conversation or account details. The connector sets no cookies.
            </p>
            <p><Link href="/privacy#website-cost-check">Read our privacy policy</Link></p>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.publisher}`} aria-labelledby="who-heading">
        <div className={`${styles.container} ${styles.split}`}>
          <h2 id="who-heading">Built by PandaCodeGen</h2>
          <div>
            <p>
              We build and migrate Webflow, Shopify, WordPress and Next.js sites. If you’d like to talk through a quote or a project,
              you can reach one of the founders directly.
            </p>
            <div className={styles.actions}>
              <Link href="/contact#contact-quote-form" className={`${styles.button} ${styles.primary}`}>
                Talk to a founder <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <Link href="/work" className={styles.secondary}>See our work</Link>
            </div>
          </div>
        </div>
      </section>

      <footer className={styles.support}>
        <p className={styles.container}>
          Found a wrong figure or a problem? Email <a href="mailto:info@pandacodegen.com">info@pandacodegen.com</a>. We reply on US Eastern working days.
        </p>
      </footer>
    </main>
  );
}
