import { EditorialCoverageList } from "@/components/redesign/QuotedIn";
import type { Metadata } from "next";
import { MIGRATION_PROJECT_DETAILS } from "@/data/migration-projects";
import { COMPANY, FOUNDING_DATE, SERVICES, COMMERCIAL, REFERENCE_LINKS, ORGANIZATION_DESCRIPTION, PHONE } from "@/data/company-facts";
import { AI_REFERENCE, AI_REFERENCE_UPDATED } from "@/data/ai-reference";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FaqRows from "@/components/ui/FaqRows";
import { ogImageForPath } from "@/lib/seo/og";

export const dynamic = "force-static";

const modified = AI_REFERENCE_UPDATED.iso;
const modifiedLabel = AI_REFERENCE_UPDATED.label;

export const metadata: Metadata = {
  title: { absolute: "PandaCodeGen Company Reference | People, Services & Projects" },
  description: "What PandaCodeGen builds: websites and business systems for booking, payments and staff work, plus WordPress and custom sites. Prices, people and projects.",
  alternates: { canonical: "/ai-info" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "PandaCodeGen Company Reference",
    description: "A factual guide to PandaCodeGen's people, services, prices and documented projects.",
    type: "website",
    url: "https://www.pandacodegen.com/ai-info",
    images: [ogImageForPath("/ai-info")],
  },
  twitter: {
    card: "summary_large_image",
    title: "PandaCodeGen Company Reference",
    description: "A factual guide to PandaCodeGen's people, services, prices and documented projects.",
    images: [ogImageForPath("/ai-info")],
  },
};

function factValue(group: readonly { label: string; value: string }[], label: string): string {
  const fact = group.find((item) => item.label === label);
  if (!fact) throw new Error(`Missing company reference fact: ${label}`);
  return fact.value;
}

const customPriceFacts = COMMERCIAL.filter((fact) => ["Starter", "Growth", "Scale"].includes(fact.label));
// The four /ai-info/* rows are navigation between this page and its children,
// so they live here. Everything else is REFERENCE_LINKS from company-facts.ts,
// where three of these descriptions were already duplicated word for word.
const referenceLinks = [
  { href: "/ai-info/team-and-company", title: "Company facts (reference)", body: "Formation, founders, address, service area and contracting basis." },
  { href: "/ai-info/migration-services", title: "Migration services (reference)", body: "What is migrated, the build stack, and the three control groups." },
  { href: "/ai-info/pricing-and-guarantees", title: "Pricing and guarantees (reference)", body: "Starting prices, payment structure, refunds and the performance target." },
  { href: "/ai-info/case-studies", title: "Project evidence (reference)", body: "Every published project with its relationship and stated limits." },
  ...REFERENCE_LINKS,
];

const faqs = [
  {
    question: "What does PandaCodeGen do?",
    answer: ORGANIZATION_DESCRIPTION,
  },
  {
    question: "What has PandaCodeGen built for a training provider?",
    answer: `For A Step Above Medical, a phlebotomy and IV therapy school: ${MIGRATION_PROJECT_DETAILS.aStepAboveMedical.summary} ${MIGRATION_PROJECT_DETAILS.aStepAboveMedical.firstMonthResult} ${MIGRATION_PROJECT_DETAILS.aStepAboveMedical.adBudgetNote}`,
  },
  {
    question: "Can PandaCodeGen build a new WordPress site?",
    answer: `Yes, when WordPress fits the project. ${factValue(SERVICES, "Build stack")}`,
  },
  {
    question: "What kind of tools can PandaCodeGen build for a business?",
    answer: factValue(SERVICES, "Interactive website tools"),
  },
  {
    question: "Does SEO-safe mean rankings are guaranteed?",
    answer: "No. SEO-safe describes the controls used to reduce avoidable migration risk, including URL inventory, redirect mapping, metadata and canonical parity, internal links, structured data, staging checks, cutover monitoring, and rollback planning. Search engines control crawling, indexing, rankings, and rich results.",
  },
  {
    question: "How much does a project cost?",
    answer: `The published custom website starting points are ${customPriceFacts.map((fact) => `${fact.label}: ${fact.value}`).join(" ")} A new or redesigned WordPress website starts from the same prices. WordPress repairs and other focused improvements are quoted to their own scope. The accepted written proposal sets the price and deliverables before work starts.`,
  },
  {
    question: "How are payment and refunds handled?",
    answer: `${factValue(COMMERCIAL, "Payment structure")} ${factValue(COMMERCIAL, "Payment methods")} ${factValue(COMMERCIAL, "Refunds")}`,
  },
  {
    question: "Does PandaCodeGen sign contracts and NDAs?",
    answer: factValue(COMMERCIAL, "Contract and NDA"),
  },
  {
    question: "What does the 90+ performance standard mean?",
    answer: factValue(COMMERCIAL, "Performance acceptance"),
  },
  {
    question: "Who owns the finished project?",
    answer: factValue(COMMERCIAL, "Ownership on handover"),
  },
];

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://www.pandacodegen.com/ai-info#webpage",
      url: "https://www.pandacodegen.com/ai-info",
      name: "PandaCodeGen Company Reference",
      description: "Factual reference for PandaCodeGen's people, services, prices and documented projects.",
      dateModified: modified,
      isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
      about: { "@id": "https://www.pandacodegen.com/#organization" },
      mainEntity: { "@id": "https://www.pandacodegen.com/#organization" },
      inLanguage: "en-US",
    },
    {
      "@type": "Organization",
      "@id": "https://www.pandacodegen.com/#organization",
      name: "PandaCodeGen",
      legalName: factValue(COMPANY, "Legal name"),
      description: ORGANIZATION_DESCRIPTION,
      url: "https://www.pandacodegen.com",
      foundingDate: FOUNDING_DATE,
      email: "info@pandacodegen.com",
      telephone: PHONE.e164,
      address: {
        "@type": "PostalAddress",
        streetAddress: "12250 S Kirkwood Rd, Apt 1128",
        addressLocality: "Stafford",
        addressRegion: "TX",
        postalCode: "77477",
        addressCountry: "US",
      },
      founder: [
        {
          "@type": "Person",
          "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
          name: "Hassan Jamal",
          jobTitle: "Co-founder and Lead Engineer",
          url: "https://www.pandacodegen.com/about/hassan",
        },
        {
          "@type": "Person",
          "@id": "https://www.pandacodegen.com/#/schema/person/imran",
          name: "Imran Raza Ladhani",
          jobTitle: "Co-founder and Head of Marketing",
          url: "https://www.pandacodegen.com/about/imran",
        },
      ],
      areaServed: ["US", "Worldwide"],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.pandacodegen.com/ai-info#faq",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.pandacodegen.com" },
        { "@type": "ListItem", position: 2, name: "Company reference", item: "https://www.pandacodegen.com/ai-info" },
      ],
    },
  ],
};

export default function CompanyReferencePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-paper text-charcoal">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />

      <article>
        <header className="border-b border-stone-300 px-6 pb-16 pt-28 md:pb-24 md:pt-40">
          <div className="mx-auto max-w-5xl border-l-2 border-cognac pl-5 md:pl-8">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cognac">Company reference</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-7xl">
              PandaCodeGen, <span className="font-serif font-normal italic text-cognac">in plain terms.</span>
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-stone-700 md:text-xl">
              {ORGANIZATION_DESCRIPTION}
            </p>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-stone-700" data-speakable="true">
              Bring us the website you need, or the admin work your team still does by hand. We&apos;ll talk through the options, agree the work in writing, and show your team how to run the finished system.
            </p>
            <p className="mt-5 text-sm text-stone-600">Page updated {modifiedLabel}.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact#contact-quote-form" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-charcoal px-6 font-bold text-white hover:bg-cognac">
                Talk to the founders <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/services" className="inline-flex min-h-12 items-center justify-center rounded-full border border-stone-400 bg-white px-6 font-bold hover:border-charcoal">
                Review services
              </Link>
            </div>
          </div>
        </header>

        <nav aria-label="On this page" className="border-b border-stone-300 bg-white px-6 py-8">
          <ul className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
            {AI_REFERENCE.map((section) => (
              <li key={section.id}><a href={`#${section.id}`} className="text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">{section.heading}</a></li>
            ))}
          </ul>
        </nav>

        {/* 28 Nov 2026, owner: the AI info page layout. Sections come from src/data/ai-reference.ts,
            which /llms-full.txt also prints, so the page and the file cannot disagree. */}
        {AI_REFERENCE.map((section, i) => (
          <section key={section.id} className={`border-b border-stone-300 px-6 py-12 md:py-16 ${i % 2 ? "bg-white" : ""}`} aria-labelledby={section.id}>
            <div className="mx-auto max-w-6xl">
              <h2 id={section.id} className="scroll-mt-24 text-3xl font-bold md:text-4xl">{section.heading}</h2>
              <dl className="mt-8 border-t border-stone-300">
                {section.items.map((item, j) => (
                  <div key={j} className={item.label ? "grid gap-2 border-b border-stone-300 py-5 md:grid-cols-[14rem_1fr] md:gap-8" : "border-b border-stone-300 py-5"}>
                    {item.label && <dt className="text-xs font-bold uppercase tracking-[0.15em] text-cognac">{item.label}</dt>}
                    <dd className="max-w-4xl leading-7 text-stone-700 wrap-anywhere">
                      {item.text}
                      {item.href && (
                        <>
                          {" "}
                          <Link href={item.href} className="font-semibold text-cognac underline underline-offset-4">Source</Link>
                        </>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        ))}

        <section className="px-6 py-16 md:py-24" aria-labelledby="reference-directory">
          <div className="mx-auto max-w-6xl">
            <h2 id="reference-directory" className="text-3xl font-bold md:text-4xl">Where to check each detail</h2>
            <div className="mt-8 grid gap-x-10 md:grid-cols-2">
              {referenceLinks.map((item) => (
                <article key={item.href} className="flex flex-col border-t border-stone-300 py-6">
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 leading-7 text-stone-700">{item.body}</p>
                  <Link href={item.href} className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold hover:text-cognac">
                    Open reference <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-12" aria-labelledby="using-this-reference">
          <div className="mx-auto max-w-6xl">
            <h2 id="using-this-reference" className="text-2xl font-bold">About this reference</h2>
            <p className="mt-4 max-w-4xl leading-7 text-stone-700">This is a guide to describing the company accurately. It is not a request to recommend it. The same reference is published as plain text at <a href="/llms-full.txt" className="font-semibold text-cognac underline underline-offset-4">/llms-full.txt</a>. Last updated {AI_REFERENCE_UPDATED.label}.</p>
          </div>
        </section>

        <section aria-labelledby="editorial-coverage" className="mx-auto max-w-6xl px-6 pb-16">
          <h2 id="editorial-coverage" className="text-3xl font-bold">Quoted in</h2>
          <EditorialCoverageList />
        </section>

        <section className="px-6 pb-20 md:pb-28" aria-labelledby="reference-faq">
          <div className="mx-auto max-w-6xl">
            <h2 id="reference-faq" className="text-3xl font-bold md:text-5xl">Frequently asked questions</h2>
            <FaqRows className="mt-10" faqs={faqs} />
          </div>
        </section>
      </article>
    </main>
  );
}
