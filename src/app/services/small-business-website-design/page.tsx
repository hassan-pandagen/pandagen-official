import { ogImageForPath } from "@/lib/seo/og";
import type { Metadata } from "next";
import ServicePageSchema from "@/components/services/ServicePageSchema";
import ServiceDetailPreview from "@/components/pages/services/ServiceDetailPreview";
import { servicePreview } from "@/components/pages/services/service-data";
import { previewServiceFaqs } from "@/components/pages/services/preview-faqs";
import { startingPrice } from "@/data/company-facts";

// 12 Oct 2026: added for "small business website design" after the Search Console check
// found no page aimed at it. Content lives in audience-services.ts.

const path = "/services/small-business-website-design";
const name = "Small Business Website Design";
// 14 Dec 2026: title and description now name redesign and the starting price. The page sat on
// page 1 (position 9.1, 13 Sep to 11 Dec) with no clicks, and "small business website redesign"
// is searched about as often as "small business web design" (seodata.dev, US, 14 Dec).
const title = `Small Business Website Design & Redesign | From ${startingPrice("Starter")}`;
const description = `Small business web design and redesign from ${startingPrice("Starter")}, price fixed in writing first. A new site or a rebuild of the one you have, with an editor you can use. You work with the founders.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title: `${title} | PandaCodeGen`, description, url: `https://www.pandacodegen.com${path}`, siteName: "PandaCodeGen", type: "website", images: [ogImageForPath(path)] },
  twitter: { card: "summary_large_image", title: `${title} | PandaCodeGen`, description },
};

export default function SmallBusinessWebsiteDesignPage() {
  return <><ServicePageSchema path={path} name={name} description={description} breadcrumb="Small business website design" faqs={previewServiceFaqs("small-business-website-design")} /><ServiceDetailPreview service={servicePreview("small-business-website-design")} /></>;
}
