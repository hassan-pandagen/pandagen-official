import type { Metadata } from "next";
import ClientReviewEvidence from "@/components/ai-info/ClientReviewEvidence";
import { projectReviewCitations } from "@/data/review-evidence";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { FactTable, OfferLine, ReferenceIntro } from "@/components/ai-info/ReferenceSection";
import { ogImageForPath } from "@/lib/seo/og";
import { COMPANY, GOVERNANCE, FACTS_VERIFIED, HOW_WE_WORK, PROJECT_PRACTICES_UPDATED } from "@/data/company-facts";
import { BUYER_QUESTIONS } from "@/data/buyer-questions";

export const dynamic = "force-static";

const canonicalUrl = "https://www.pandacodegen.com/ai-info/team-and-company";
const title = "PandaCodeGen Team and Company Reference";
const description = "Meet the PandaCodeGen team and read answers about company ownership, AI-assisted development, security requirements, support and handover.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/ai-info/team-and-company" },
  robots: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
  openGraph: { title, description, type: "website", url: canonicalUrl, images: [ogImageForPath("/ai-info")] },
  twitter: { card: "summary_large_image", title, description },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": canonicalUrl + "#webpage",
      url: canonicalUrl,
      name: title,
      citation: projectReviewCitations,
      description,
      isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
      about: { "@id": "https://www.pandacodegen.com/#organization" },
      dateModified: PROJECT_PRACTICES_UPDATED.iso,
      inLanguage: "en-US",
      breadcrumb: { "@id": canonicalUrl + "#breadcrumb" },
    },
    {
      "@type": "FAQPage",
      "@id": canonicalUrl + "#working-with-us",
      mainEntity: BUYER_QUESTIONS.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

export default function Page() {
  return (
    <>
      <main className="min-h-screen bg-white pb-24 pt-28">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <article className="mx-auto max-w-4xl px-5 sm:px-8">
          <Breadcrumb schemaId={canonicalUrl + "#breadcrumb"}
            items={[
              { label: "Home", href: "/" },
              { label: "Company reference", href: "/ai-info" },
              { label: "Team and Company" },
            ]}
          />
          <ReferenceIntro
            title="PandaCodeGen Team and Company Facts"
            purpose="Formation, founders, address, service area, contracting basis and governance for anyone checking who is behind PandaCodeGen."
            verified={FACTS_VERIFIED}
          />
          <OfferLine />
          <ClientReviewEvidence />
          <FactTable facts={COMPANY} caption="PandaCodeGen identity: name, founding, formation, address, founders, service area and contracting basis." />

          <h2 className="mt-10 mb-3 text-2xl font-bold text-charcoal">How a project works</h2>
          <FactTable facts={HOW_WE_WORK} caption="How PandaCodeGen runs a project: who the client works with, what the agreed price covers, and what is tested before launch." />

          <section id="working-with-us" className="mt-12 scroll-mt-28" aria-labelledby="working-with-us-title">
            <h2 id="working-with-us-title" className="mb-3 text-2xl font-bold text-charcoal">Before you work with us</h2>
            <p className="mb-2 leading-relaxed text-stone-700">Here is who does the work, how we use development tools and what you receive when the project is handed over. We can discuss any project-specific requirements before you commit.</p>
            <p className="mb-6 text-sm text-stone-600">Working practices updated {PROJECT_PRACTICES_UPDATED.label}. Dated measurements elsewhere on this page keep their original observation dates.</p>
            <div className="divide-y divide-black/15 border-y border-black/15">
              {BUYER_QUESTIONS.map(({ id, q, a }) => (
                <section key={id} id={id} className="scroll-mt-28 py-6" aria-labelledby={`${id}-title`}>
                  <h3 id={`${id}-title`} className="mb-3 text-lg font-semibold text-charcoal">{q}</h3>
                  <p className="max-w-prose leading-relaxed text-stone-700">{a}</p>
                </section>
              ))}
            </div>
            <p className="mt-5 leading-relaxed text-stone-700">Read the <a href="/pricing" className="text-cognac underline underline-offset-2">published prices and project terms</a>, or <a href="/contact" className="text-cognac underline underline-offset-2">talk to the founders</a> about your requirements. To report a vulnerability, use our <a href="/security" className="text-cognac underline underline-offset-2">security reporting page</a>.</p>
          </section>

          <h2 className="mt-10 mb-3 text-2xl font-bold text-charcoal">Governance and disclosure</h2>
          <FactTable facts={GOVERNANCE} caption="PandaCodeGen evidence policy, regulated-data position, crawl policy and corrections handling." />
          <p className="mb-4 text-sm leading-relaxed text-stone-600">
            The CrUX interpretation was clarified on 29 October 2026 against{" "}
            <a href="https://developer.chrome.com/docs/crux/methodology" className="text-cognac underline underline-offset-2">Google&apos;s eligibility methodology</a>.
            The earlier measurement dates above remain the dates of those observations.
          </p>
          <p className="mb-4 leading-relaxed text-stone-700">
            PandaCodeGen has traded since February 2026. Panda Group Ventures LLC was formed in Wyoming
            on 12 August 2026. The brand's start and the legal formation are separate dates.
          </p>
          <p className="mt-10 text-sm text-stone-500">
            This is one of the PandaCodeGen reference pages. The full set is indexed on the{" "}
            <a href="/ai-info" className="text-cognac underline underline-offset-2">company reference page</a>.
          </p>
        </article>
      </main>
    </>
  );
}
