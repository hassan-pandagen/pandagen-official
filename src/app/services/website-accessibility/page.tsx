import { ogImageForPath } from "@/lib/seo/og";
import type { Metadata } from "next";
import ServicePageSchema from "@/components/services/ServicePageSchema";
import ServiceDetailPreview from "@/components/pages/services/ServiceDetailPreview";
import { servicePreview } from "@/components/pages/services/service-data";
import { previewServiceFaqs } from "@/components/pages/services/preview-faqs";
import { startingPrice } from "@/data/company-facts";

// 27 Dec 2026, owner: aimed at clinics and health nonprofits ahead of the federal website dates in
// 2027 and 2028. Content lives in audience-services.ts; the dates come from spec-facts.json.
// Keyword Planner (US, a month): "ada compliant website design" 390, "website accessibility services" 90.

const path = "/services/website-accessibility";
const name = "Website Accessibility Services";
const title = "Website Accessibility Services: Testing and Fixes";
const description = `We test your website with a keyboard, a screen reader and automated checks, from ${startingPrice("Accessibility test")}, list the problems in writing, then fix them on the site you have.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title: `${title} | PandaCodeGen`, description, url: `https://www.pandacodegen.com${path}`, siteName: "PandaCodeGen", type: "website", images: [ogImageForPath(path)] },
  twitter: { card: "summary_large_image", title: `${title} | PandaCodeGen`, description },
};

export default function WebsiteAccessibilityPage() {
  return <><ServicePageSchema path={path} name={name} description={description} breadcrumb="Website accessibility" faqs={previewServiceFaqs("website-accessibility")} /><ServiceDetailPreview service={servicePreview("website-accessibility")} /></>;
}
