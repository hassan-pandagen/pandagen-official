import type { Metadata } from "next";
import ServicePageSchema from "@/components/services/ServicePageSchema";
import ServiceDetailPreview from "@/components/pages/services/ServiceDetailPreview";
import { servicePreview } from "@/components/pages/services/service-data";
import { previewServiceFaqs } from "@/components/pages/services/preview-faqs";
import { ogImageForPath } from "@/lib/seo/og";

const path = "/services/wordpress";
// 14 Dec 2026: title and description now name the three things people hire for on a site
// they keep: speed repair, monthly care and redesign (seodata.dev, US: "wordpress maintenance
// services" about 1,300 a month, "wordpress speed optimization service" about 590).
const name = "WordPress Website Design & Development";
const title = "WordPress Speed Repair, Maintenance & Redesign";
const description = "Keep WordPress and fix it: speed repair after a free audit, monthly care from $500 for sites we built or someone else did, and redesigns that keep your URLs.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title: `${title} | PandaCodeGen`, description, url: `https://www.pandacodegen.com${path}`, type: "website", images: [ogImageForPath(path)] },
  twitter: { card: "summary_large_image", title: `${title} | PandaCodeGen`, description, images: [ogImageForPath(path)] },
};

export default function WordPressServicePage() {
  return <><ServicePageSchema path={path} name={name} description={description} breadcrumb="WordPress websites" faqs={previewServiceFaqs("wordpress")} /><ServiceDetailPreview service={servicePreview("wordpress")} /></>;
}
