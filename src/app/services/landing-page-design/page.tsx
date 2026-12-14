import { ogImageForPath } from "@/lib/seo/og";
import type { Metadata } from "next";
import ServicePageSchema from "@/components/services/ServicePageSchema";
import ServiceDetailPreview from "@/components/pages/services/ServiceDetailPreview";
import { servicePreview } from "@/components/pages/services/service-data";
import { previewServiceFaqs } from "@/components/pages/services/preview-faqs";
import { startingPrice } from "@/data/company-facts";

// 14 Dec 2026: added for "landing page design services" (Keyword Planner, US, 480 a month).
// Content lives in audience-services.ts. The work shown is A Step Above Medical; no other
// business is named (owner, 14 Dec).

const path = "/services/landing-page-design";
const name = "Landing Page Design Services";
const title = `Landing Page Design Services | From ${startingPrice("Starter")}`;
const description = `Landing page design services for ads, launches and single offers. One page built around one action, with the form and tracking tested before launch. From ${startingPrice("Starter")}.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title: `${title} | PandaCodeGen`, description, url: `https://www.pandacodegen.com${path}`, siteName: "PandaCodeGen", type: "website", images: [ogImageForPath(path)] },
  twitter: { card: "summary_large_image", title: `${title} | PandaCodeGen`, description },
};

export default function LandingPageDesignPage() {
  return <><ServicePageSchema path={path} name={name} description={description} breadcrumb="Landing page design" faqs={previewServiceFaqs("landing-page-design")} /><ServiceDetailPreview service={servicePreview("landing-page-design")} /></>;
}
