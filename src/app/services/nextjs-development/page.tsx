import { ogImageForPath } from "@/lib/seo/og";
import type { Metadata } from "next";
import ServicePageSchema from "@/components/services/ServicePageSchema";
import ServiceDetailPreview from "@/components/pages/services/ServiceDetailPreview";
import { servicePreview } from "@/components/pages/services/service-data";
import { previewServiceFaqs } from "@/components/pages/services/preview-faqs";
import { startingPrice } from "@/data/company-facts";

// 14 Dec 2026: added for "next.js development company" and "next.js development agency"
// (seodata.dev, US). Content lives in audience-services.ts. The shortlist post keeps the
// "best next.js agency" searches.

const path = "/services/nextjs-development";
const name = "Next.js Development Services";
const title = `Next.js Development Company | From ${startingPrice("Starter")}`;
const description = `A Next.js development company for websites, stores and portals. Builds from ${startingPrice("Starter")}, fixed in writing, with a Sanity editor your team can use.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title: `${title} | PandaCodeGen`, description, url: `https://www.pandacodegen.com${path}`, siteName: "PandaCodeGen", type: "website", images: [ogImageForPath(path)] },
  twitter: { card: "summary_large_image", title: `${title} | PandaCodeGen`, description },
};

export default function NextjsDevelopmentPage() {
  return <><ServicePageSchema path={path} name={name} description={description} breadcrumb="Next.js development" faqs={previewServiceFaqs("nextjs-development")} /><ServiceDetailPreview service={servicePreview("nextjs-development")} /></>;
}
