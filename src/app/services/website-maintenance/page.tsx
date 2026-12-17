import { ogImageForPath } from "@/lib/seo/og";
import type { Metadata } from "next";
import ServicePageSchema from "@/components/services/ServicePageSchema";
import ServiceDetailPreview from "@/components/pages/services/ServiceDetailPreview";
import { servicePreview } from "@/components/pages/services/service-data";
import { previewServiceFaqs } from "@/components/pages/services/preview-faqs";

// 14 Dec 2026: added for "website maintenance services" and "website maintenance plans"
// (seodata.dev, US). No page of ours was aimed at either. Content lives in audience-services.ts.

const path = "/services/website-maintenance";
const name = "Website Maintenance Services";
const title = "Website Maintenance Services & Plans | From $500/mo";
const description = "Website maintenance from $500 a month, even if someone else built your site. Includes fixes, security updates, on-page SEO, four posts and a monthly report.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title: `${title} | PandaCodeGen`, description, url: `https://www.pandacodegen.com${path}`, siteName: "PandaCodeGen", type: "website", images: [ogImageForPath(path)] },
  twitter: { card: "summary_large_image", title: `${title} | PandaCodeGen`, description },
};

export default function WebsiteMaintenancePage() {
  return <><ServicePageSchema path={path} name={name} description={description} breadcrumb="Website maintenance" faqs={previewServiceFaqs("website-maintenance")} /><ServiceDetailPreview service={servicePreview("website-maintenance")} /></>;
}
