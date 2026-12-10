import type { Metadata } from "next";
import { reviewCitation } from "@/data/review-evidence";
import { ogImageForPath } from "@/lib/seo/og";
import { MIGRATION_PROJECT_DETAILS } from "@/data/migration-projects";
import { AStepAboveMedicalStatusPreview as RedesignAStepAboveMedical, aStepAboveMedicalFaqs, VIDEO_REVIEW } from "@/components/pages/work/a-step-above-medical/Design";

// Owner-confirmed live on 20 Oct 2026.
// Search observations are separately attributed to owner-supplied screenshots.
const canonicalUrl = "https://www.pandacodegen.com/work/a-step-above-medical";
const details = MIGRATION_PROJECT_DETAILS.aStepAboveMedical;
const title = "A Step Above Medical: Training Booking System Case Study";
const description =
  "A Step Above Medical's WordPress site rebuilt with Next.js and a Supabase booking portal. Website bookings went from 7 to 37 in the first 30 days.";

export const metadata: Metadata = {
  title: { absolute: `${title} | PandaCodeGen` },
  description,
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  openGraph: {
    title,
    description,
    type: "article",
    modifiedTime: details.contentUpdatedOn,
    url: canonicalUrl,
    images: [ogImageForPath("/work/a-step-above-medical")],
  },
  twitter: { card: "summary_large_image", title, description },
  alternates: { canonical: "/work/a-step-above-medical" },
};

// Status and FAQs match the owner-confirmed live project record.
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: title,
      description,
      inLanguage: "en-US",
      isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
      breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` },
      about: { "@id": `${canonicalUrl}#project` },
      publisher: { "@id": "https://www.pandacodegen.com/#organization" },
      dateModified: details.contentUpdatedOn,
    },
    {
      "@type": "CreativeWork",
      "@id": `${canonicalUrl}#project`,
      name: "A Step Above Medical website and medical training management system",
      creativeWorkStatus: details.status,
      citation: [reviewCitation("a-step-above-medical"), reviewCitation("a-step-above-medical-trustpilot")],
      url: details.websiteUrl,
      description: details.summary,
      dateModified: details.confirmedOn,
      image: ["preview-homepage", "editor-locations", "editor-courses", "portal-classes", "portal-exports"].map(name => `https://www.pandacodegen.com/work/a-step-above-medical-${name}.png`),
      creator: { "@id": "https://www.pandacodegen.com/#organization" },
      video: { "@id": `${canonicalUrl}#video-review` },
    },
    {
      "@type": "VideoObject",
      "@id": `${canonicalUrl}#video-review`,
      name: "A Step Above Medical owners thank PandaCodeGen for their new website",
      description: "Dillon and Jaime Lynch, owners of A Step Above Medical, review the website PandaCodeGen rebuilt for their phlebotomy and IV therapy school. Recorded December 1, 2026. The case study has the measured results: 7 website bookings in the 30 days before launch and 37 in the first 30 days after.",
      thumbnailUrl: [`https://www.pandacodegen.com${VIDEO_REVIEW.poster}`],
      contentUrl: `https://www.pandacodegen.com${VIDEO_REVIEW.src}`,
      // Google wants a full datetime with a time zone; noon US Eastern keeps it on 1 Dec everywhere.
      uploadDate: `${VIDEO_REVIEW.recordedOn}T12:00:00-05:00`,
      duration: "PT25S",
      inLanguage: "en-US",
      transcript: VIDEO_REVIEW.transcript,
      publisher: { "@id": "https://www.pandacodegen.com/#organization" },
    },
    {
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      mainEntity: aStepAboveMedicalFaqs.map(faq => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.pandacodegen.com" },
        { "@type": "ListItem", position: 2, name: "Work", item: "https://www.pandacodegen.com/work" },
        { "@type": "ListItem", position: 3, name: "A Step Above Medical", item: canonicalUrl },
      ],
    },
  ],
};

export default function AStepAboveMedicalCaseStudy() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <RedesignAStepAboveMedical faqs={aStepAboveMedicalFaqs} />
    </>
  );
}
