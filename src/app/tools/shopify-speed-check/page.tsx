import type { Metadata } from "next";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import { Gauge, ListChecks, Store } from "lucide-react";
import { ogImageForPath } from "@/lib/seo/og";
import { shopifyStoreBenchmark as benchmark } from "@/data/shopify-store-benchmark";

// 14 Dec 2026: the free audit, framed for Shopify stores. Same scan, same limits and the same
// lead flow as /free-audit; the only addition is the comparison with the 44 stores we measured
// (docs/research/datasets/headless-vs-theme-stores). No new API route.
const AuditWidget = dynamicImport(() => import("@/components/audit/AuditWidget"));

export const dynamic = "force-static";

const path = "/tools/shopify-speed-check";
const canonicalUrl = `https://www.pandacodegen.com${path}`;
const total = benchmark.theme.stores + benchmark.headless.stores;
const title = `Shopify Speed Test: Your Store vs ${total} Live Stores`;
const description = `Free Shopify speed test. Check a store page on mobile and see how it compares with ${total} live stores we measured, then get plain next steps. No signup.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title: `${title} | PandaCodeGen`, description, type: "website", url: canonicalUrl, images: [ogImageForPath(path)] },
  twitter: { card: "summary_large_image", title: `${title} | PandaCodeGen`, description },
};

const checks = [
  { icon: Gauge, title: "Mobile lab speed", body: "Google's PageSpeed test of the page you enter: the performance score and when the main content appears." },
  { icon: Store, title: `Compared with ${total} live stores`, body: `Your result beside the middle result of ${benchmark.theme.stores} Shopify theme stores and ${benchmark.headless.stores} headless stores we tested the same way.` },
  { icon: ListChecks, title: "What to look at first", body: "Technical checks on the page's HTML, with the evidence and a next step for each one that's flagged." },
];

const rows = [
  ["Theme stores, home page", benchmark.theme.home],
  ["Theme stores, product page", benchmark.theme.product],
  ["Headless stores, home page", benchmark.headless.home],
  ["Headless stores, product page", benchmark.headless.product],
] as const;

const faqs = [
  {
    q: "What is a normal speed score for a Shopify store?",
    a: `In our test on ${benchmark.collectedLabel}, the middle Shopify theme store scored ${benchmark.theme.home.score} out of 100 on its home page and ${benchmark.theme.product.score} on a product page, on mobile. That's ${benchmark.theme.stores} stores from design showcase lists, so treat it as a reference point and not a rule for every store.`,
  },
  {
    q: "Does this test my checkout?",
    a: "No. It reads one public page, the way a visitor's phone would load it. It doesn't log in, add to cart or place an order, so it can't tell you whether checkout, payments or purchase tracking work.",
  },
  {
    q: "Should I test my home page or a product page?",
    a: "Both, one at a time. A product page is where the buying happens, and in our test product pages were slower than home pages. Paste a product URL and the comparison switches to product pages.",
  },
  {
    q: "Does a low score mean I need a new store?",
    a: "No. Slow Shopify pages often come from large images, apps that load on every page and third-party scripts, and those can be fixed inside the theme. We say so when a fix is enough.",
  },
];

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": `${canonicalUrl}#app`,
      name: "Shopify speed test",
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
        { "@type": "ListItem", position: 3, name: "Shopify speed test", item: canonicalUrl },
      ],
    },
    { "@type": "FAQPage", mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ],
};

export default function ShopifySpeedCheckPage() {
  return (
    <main data-page="tool" className="min-h-screen bg-paper text-charcoal">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />

      <section className="border-b border-stone-300 px-6 pb-16 pt-28 md:pb-24 md:pt-40">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="max-w-xl">
            <p className="text-sm font-bold uppercase tracking-widest text-cognac">Free Shopify speed test</p>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Shopify speed test. <span className="font-serif font-normal italic text-cognac">See how your store compares.</span>
            </h1>
            <p className="mt-8 text-lg leading-8 text-stone-700">
              Paste a store page. We run Google&apos;s mobile speed test on it and put your result beside {total} live stores we measured ourselves, so you know whether your store is slow or about normal.
            </p>
            <p className="mt-5 text-base leading-7 text-stone-600">
              Results on screen, no signup. You can email yourself the findings or ask for a free founder review afterwards.
            </p>

            <div className="mt-10 space-y-5">
              {checks.map(({ icon: Icon, title: checkTitle, body }) => (
                <div key={checkTitle} className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cognac/10 text-cognac">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-bold text-charcoal">{checkTitle}</h2>
                    <p className="mt-1 text-sm leading-6 text-stone-600">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="min-w-0">
            <AuditWidget benchmark={benchmark} shopify />
          </div>
        </div>
      </section>

      <section className="border-b border-stone-300 px-6 py-14" aria-labelledby="how-title">
        <div className="mx-auto max-w-5xl">
          <h2 id="how-title" className="text-3xl font-bold">How to use the speed test</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            <li className="rounded-xl border border-stone-300 bg-white/70 p-5">
              <p className="text-sm font-bold uppercase tracking-wide text-cognac">Step 1</p>
              <h3 className="mt-2 text-lg font-bold">Paste a store page</h3>
              <p className="mt-2 leading-7 text-stone-700">Use your home page, or a product page address with /products/ in it. Any public Shopify store works, including a competitor&apos;s.</p>
            </li>
            <li className="rounded-xl border border-stone-300 bg-white/70 p-5">
              <p className="text-sm font-bold uppercase tracking-wide text-cognac">Step 2</p>
              <h3 className="mt-2 text-lg font-bold">Wait up to a minute</h3>
              <p className="mt-2 leading-7 text-stone-700">We run Google&apos;s mobile speed test on that one page. Nothing is installed and you don&apos;t log in.</p>
            </li>
            <li className="rounded-xl border border-stone-300 bg-white/70 p-5">
              <p className="text-sm font-bold uppercase tracking-wide text-cognac">Step 3</p>
              <h3 className="mt-2 text-lg font-bold">Read the comparison</h3>
              <p className="mt-2 leading-7 text-stone-700">Your score and loading time appear beside the middle result of the stores we measured, with what to look at first.</p>
            </li>
          </ol>
        </div>
      </section>

      <section id="method" className="scroll-mt-28 px-6 py-16 md:py-24" aria-labelledby="method-title">
        <div className="mx-auto max-w-5xl">
          <h2 id="method-title" className="text-3xl font-bold md:text-5xl">How we measured the {total} stores.</h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-700">
            On {benchmark.collectedLabel} we collected live stores from design showcase articles and sorted them by their own code: {benchmark.theme.stores} run a Shopify theme and {benchmark.headless.stores} are headless, built on Hydrogen or Next.js. For each store we ran the home page and one product page through Google&apos;s PageSpeed Insights on mobile. The table shows the middle result of each group.
          </p>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full max-w-3xl text-left">
              <thead>
                <tr className="border-b border-stone-300 text-sm">
                  <th scope="col" className="py-3 pr-4 font-semibold">Group and page</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Performance score</th>
                  <th scope="col" className="py-3 font-semibold">Main content appears (LCP)</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([label, medians]) => (
                  <tr key={label} className="border-b border-stone-200">
                    <th scope="row" className="py-3 pr-4 font-normal">{label}</th>
                    <td className="py-3 pr-4">{medians.score} / 100</td>
                    <td className="py-3">{medians.lcpSeconds.toFixed(1)} s</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 max-w-3xl leading-7 text-stone-700">
            These are lab tests on a simulated phone, not what your real visitors measured, and {total} stores from showcase lists don&apos;t stand for every Shopify store. The full method and every store&apos;s numbers are in{" "}
            <a href="https://github.com/hassan-pandagen/pandagen-official/tree/main/docs/research/datasets/headless-vs-theme-stores" className="underline">the public dataset</a>, and the write-up is in{" "}
            <Link href="/blog/what-is-headless-commerce" className="underline">our headless commerce guide</Link>.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16" aria-labelledby="faq-title">
        <h2 id="faq-title" className="text-3xl font-bold">Shopify speed test questions</h2>
        {faqs.map(({ q, a }) => (
          <div key={q}>
            <h3 className="mt-8 text-xl font-bold">{q}</h3>
            <p className="mt-3 leading-7">{a}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-20" aria-labelledby="next-title">
        <h2 id="next-title" className="text-2xl font-bold">After the test</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-7">
          <li><Link href="/blog/shopify-store-speed-optimization" className="underline">How to speed up a Shopify store, step by step</Link></li>
          <li><Link href="/blog/shopify-app-costs-real-monthly-bill#app-bill-calculator" className="underline">Total your monthly Shopify app bill</Link></li>
          <li><Link href="/services/ecommerce" className="underline">Ecommerce website design and development</Link></li>
          <li><Link href="/tools" className="underline">All our free website tools</Link></li>
        </ul>
      </section>
    </main>
  );
}
