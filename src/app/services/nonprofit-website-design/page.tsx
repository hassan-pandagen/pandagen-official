import { ogImageForPath } from "@/lib/seo/og";
import type { Metadata } from "next";
import ServicePageSchema from "@/components/services/ServicePageSchema";
import ServiceDetailPreview from "@/components/pages/services/ServiceDetailPreview";
import { servicePreview } from "@/components/pages/services/service-data";
import { previewServiceFaqs } from "@/components/pages/services/preview-faqs";

// 14 Dec 2026: added for "nonprofit website design" and "web design for nonprofits"
// (seodata.dev, US). Content lives in audience-services.ts.

const path = "/services/nonprofit-website-design";
const name = "Nonprofit Website Design";
const title = "Nonprofit Website Design | Reduced Rates for Nonprofits";
const description = "Nonprofit website design with a reduced rate for charities, ministries and community groups. An editor volunteers can use, WCAG 2.2 AA, price fixed in writing.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title: `${title} | PandaCodeGen`, description, url: `https://www.pandacodegen.com${path}`, siteName: "PandaCodeGen", type: "website", images: [ogImageForPath(path)] },
  twitter: { card: "summary_large_image", title: `${title} | PandaCodeGen`, description },
};

export default function NonprofitWebsiteDesignPage() {
  return <><ServicePageSchema path={path} name={name} description={description} breadcrumb="Nonprofit website design" faqs={previewServiceFaqs("nonprofit-website-design")} /><ServiceDetailPreview service={servicePreview("nonprofit-website-design")} /></>;
}
