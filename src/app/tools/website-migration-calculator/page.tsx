import type { Metadata } from "next";
import Link from "next/link";
import { ogImageForPath } from "@/lib/seo/og";
import { COMMERCIAL, startingPrice } from "@/data/company-facts";
import MigrationCalculator from "@/components/tools/MigrationCalculator";

// 14 Dec 2026: the migration scope calculator. It adds up what a site move involves (pages, posts,
// products, old links to redirect) and shows the plan our published prices start it on. Prices and
// delivery times are read from COMMERCIAL in company-facts.ts.

export const dynamic = "force-static";

const path = "/tools/website-migration-calculator";
const canonicalUrl = `https://www.pandacodegen.com${path}`;
const terms = COMMERCIAL.map(({ label, value }) => ({ label, value }));
// "1 to 2 weeks." and "3 to 6 weeks. Ranges overlap..." both become the bare range.
const weeks = (plan: string) => terms.find((t) => t.label === `Delivery, ${plan}`)!.value.split(".")[0];

const title = "Website Migration Cost Calculator: Plan Your Move";
const description = `Free website migration calculator. Enter your pages, blog posts and products to see what has to move, how many old links need redirecting and a starting price from ${startingPrice("Starter")}. No signup.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title: `${title} | PandaCodeGen`, description, type: "website", url: canonicalUrl, images: [ogImageForPath(path)] },
  twitter: { card: "summary_large_image", title: `${title} | PandaCodeGen`, description },
};

const steps = [
  ["Pick your platform", "Tap what your site runs on now, such as WordPress, Wix or Shopify."],
  ["Enter your numbers", "Add how many pages, blog posts and products you have. A rough count is fine."],
  ["Read your plan", "You get a list of what has to move, the number of old links to redirect and our starting price."],
];

const ask = [
  ["A list of every old link and where it will go", "This is called a redirect map. Without it, visitors and Google hit error pages after the switch."],
  ["Who tests the forms, bookings and checkout after launch", "A form that looks fine can still send nothing. Someone has to send a real test through each one."],
  ["What happens if something breaks on launch day", "Ask how fast they can switch back to the old site, and who is watching in the first days."],
  ["Who owns the code, domain and accounts", "They should be in your name when the job is done."],
  ["What you pay each month afterwards", "Hosting, the editor, apps and upkeep. Get the number in writing before you sign."],
];

const faqs = [
  {
    q: "How much does a website migration cost?",
    a: `It depends on how much has to move. Our own prices start at ${startingPrice("Starter")} for a site of up to 7 pages, ${startingPrice("Growth")} for 8 to 20 pages with a full migration and redirect map, and ${startingPrice("Scale")} for more than 20 pages, a large catalogue or more than one language. These are starting prices. The written proposal sets the final price before work starts.`,
  },
  {
    q: "What is a redirect, and why does the number matter?",
    a: "A redirect sends anyone who opens an old web address to the right new page. Every page, blog post and product on your site has its own address, so a site with 20 pages and 100 posts has at least 120 links to redirect. Miss them and people who click an old link land on an error page.",
  },
  {
    q: "How long does a website migration take?",
    a: `For our builds: ${weeks("Starter")} for a Starter site, ${weeks("Growth")} for Growth and ${weeks("Scale")} for Scale. The dates for your project are written into the proposal.`,
  },
  {
    q: "Will moving my website hurt my Google rankings?",
    a: "It can if old links break or pages go missing. A careful move lowers that risk by listing every old address, redirecting each one and checking the new site before the switch. No one can promise rankings, because search engines decide those.",
  },
];

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": `${canonicalUrl}#app`,
      name: "Website migration cost calculator",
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
        { "@type": "ListItem", position: 3, name: "Website migration calculator", item: canonicalUrl },
      ],
    },
    { "@type": "FAQPage", mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ],
};

export default function WebsiteMigrationCalculatorPage() {
  return (
    <main data-page="tool" className="min-h-screen bg-paper text-charcoal">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />

      <section className="border-b border-stone-300 px-6 pb-16 pt-28 md:pb-24 md:pt-40">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="max-w-xl">
            <p className="text-sm font-bold uppercase tracking-widest text-cognac">Free website migration calculator</p>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Website migration calculator. <span className="font-serif font-normal italic text-cognac">See what your move involves.</span>
            </h1>
            <p className="mt-8 text-lg leading-8 text-stone-700">
              Moving your website to a new platform? Tell us what your site has now. You&apos;ll see what has to move, how many old links need pointing to the new site, and what we&apos;d charge to start.
            </p>
            <p className="mt-5 text-base leading-7 text-stone-600">
              It&apos;s free and there&apos;s no signup. What you type stays on your device.
            </p>
            <div className="mt-10">
              <h2 className="text-xl font-bold">How to use it</h2>
              <ol className="mt-4 space-y-4">
                {steps.map(([head, body], i) => (
                  <li key={head} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cognac text-sm font-bold text-white" aria-hidden="true">{i + 1}</span>
                    <p className="leading-7 text-stone-700"><strong className="text-charcoal">{head}.</strong> {body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="min-w-0">
            <MigrationCalculator terms={terms} />
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:py-24" aria-labelledby="ask-title">
        <div className="mx-auto max-w-5xl">
          <h2 id="ask-title" className="text-3xl font-bold md:text-5xl">Five things to ask before anyone moves your site.</h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-700">
            These apply to any agency or freelancer, not only us. Get the answers in writing.
          </p>
          <ol className="mt-8 max-w-3xl space-y-5">
            {ask.map(([head, body], i) => (
              <li key={head} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cognac/10 text-sm font-bold text-cognac" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3 className="text-lg font-bold">{head}</h3>
                  <p className="mt-1 leading-7 text-stone-700">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16" aria-labelledby="faq-title">
        <h2 id="faq-title" className="text-3xl font-bold">Website migration questions</h2>
        {faqs.map(({ q, a }) => (
          <div key={q}>
            <h3 className="mt-8 text-xl font-bold">{q}</h3>
            <p className="mt-3 leading-7">{a}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-20" aria-labelledby="next-title">
        <h2 id="next-title" className="text-2xl font-bold">After the calculator</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-7">
          <li><Link href="/blog/will-migrating-hurt-my-seo" className="underline">Will migrating hurt my SEO?</Link></li>
          <li><Link href="/tools/website-quote-check" className="underline">Compare a quote you already have with real prices</Link></li>
          <li><Link href="/free-audit" className="underline">Run a free audit on the site you have now</Link></li>
          <li><Link href="/tools" className="underline">All our free website tools</Link></li>
        </ul>
      </section>
    </main>
  );
}
