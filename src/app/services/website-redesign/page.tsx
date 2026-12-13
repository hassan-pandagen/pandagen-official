import { ogImageForPath } from "@/lib/seo/og";
import type { Metadata } from "next";
import ServicePageSchema from "@/components/services/ServicePageSchema";
import ServiceDetailPreview from "@/components/pages/services/ServiceDetailPreview";
import { servicePreview } from "@/components/pages/services/service-data";
import { previewServiceFaqs } from "@/components/pages/services/preview-faqs";
import { startingPrice } from "@/data/company-facts";

// 14 Dec 2026: added for "website redesign services" (seodata.dev, US). Content lives in
// audience-services.ts. The cost question stays with /blog/website-redesign-cost.

const path = "/services/website-redesign";
const name = "Website Redesign Services";
const title = `Website Redesign Services | From ${startingPrice("Starter")}`;
const description = `Website redesign services from ${startingPrice("Starter")}, price fixed in writing. Every old URL listed and redirected, so the pages Google knows keep working.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title: `${title} | PandaCodeGen`, description, url: `https://www.pandacodegen.com${path}`, siteName: "PandaCodeGen", type: "website", images: [ogImageForPath(path)] },
  twitter: { card: "summary_large_image", title: `${title} | PandaCodeGen`, description },
};

export default function WebsiteRedesignPage() {
  return <><ServicePageSchema path={path} name={name} description={description} breadcrumb="Website redesign" faqs={previewServiceFaqs("website-redesign")} /><ServiceDetailPreview service={servicePreview("website-redesign")} /></>;
}
