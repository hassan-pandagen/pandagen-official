import { ogImageForPath } from "@/lib/seo/og";
import type { Metadata } from "next";
import ServicePageSchema from "@/components/services/ServicePageSchema";
import ServiceDetailPreview from "@/components/pages/services/ServiceDetailPreview";
import { servicePreview } from "@/components/pages/services/service-data";
import { previewServiceFaqs } from "@/components/pages/services/preview-faqs";
import { startingPrice } from "@/data/company-facts";

// 28 Dec 2026, owner: taking over a website someone else built. Content lives in audience-services.ts;
// the account rules come from spec-facts.json and docs/research/datasets/website-account-recovery-rules-2026-12.

const path = "/services/website-takeover";
const name = "Website Rescue and Takeover Services";
const title = name;
const description = `Your developer is gone, or the site was never finished? We check the code for ${startingPrice("Code check")}, help you get the accounts into your name, then finish, fix or run it.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title: `${title} | PandaCodeGen`, description, url: `https://www.pandacodegen.com${path}`, siteName: "PandaCodeGen", type: "website", images: [ogImageForPath(path)] },
  twitter: { card: "summary_large_image", title: `${title} | PandaCodeGen`, description },
};

export default function WebsiteTakeoverPage() {
  return <><ServicePageSchema path={path} name={name} description={description} breadcrumb="Website takeover" faqs={previewServiceFaqs("website-takeover")} /><ServiceDetailPreview service={servicePreview("website-takeover")} /></>;
}
