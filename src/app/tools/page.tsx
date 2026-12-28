import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ogImageForPath } from "@/lib/seo/og";
import { benchmarkStores as stores, freeTools as tools } from "@/data/free-tools";

// 14 Dec 2026: one page listing every free tool on the site. The list is in src/data/free-tools.ts.

export const dynamic = "force-static";

const path = "/tools";
const canonicalUrl = `https://www.pandacodegen.com${path}`;

const title = "Free Website Tools: Speed Test, Cost and Quote Checks";
const description = `Check a website quote, estimate migration costs or compare Shopify speed with ${stores} stores. Try our free site audit and app bill calculators.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title: `${title} | PandaCodeGen`, description, type: "website", url: canonicalUrl, images: [ogImageForPath(path)] },
  twitter: { card: "summary_large_image", title: `${title} | PandaCodeGen`, description },
};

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
