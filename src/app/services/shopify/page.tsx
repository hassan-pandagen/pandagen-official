import { ogImageForPath } from "@/lib/seo/og";
import type { Metadata } from "next";
import ServicePageSchema from "@/components/services/ServicePageSchema";
import ServiceDetailPreview from "@/components/pages/services/ServiceDetailPreview";
import { servicePreview } from "@/components/pages/services/service-data";
import { previewServiceFaqs } from "@/components/pages/services/preview-faqs";

// 14 Dec 2026: Shopify had only a section on /services/ecommerce. Keyword Planner (US, a month):
// "shopify developer" 2,400, "shopify store setup" 1,000, "shopify development agency" 390,
// "shopify speed optimization" 110. The Shopify client store can't be named, and the page
// doesn't mention that (owner, 14 Dec). It shows MyCustomPatches and the 44-store speed test.

const path = "/services/shopify";
const name = "Shopify Developer: Store Setup, Redesign & Speed";
const description = "Hire a Shopify developer for store setup, theme redesign, speed optimization or a move to Shopify. Every old URL redirected, real orders tested. From $1,500, fixed in writing.";

export const metadata: Metadata = {
  title: name,
  description,
  alternates: { canonical: path },
  openGraph: { title: `${name} | PandaCodeGen`, description, url: `https://www.pandacodegen.com${path}`, siteName: "PandaCodeGen", type: "website", images: [ogImageForPath(path)] },
  twitter: { card: "summary_large_image", title: `${name} | PandaCodeGen`, description },
};

export default function ShopifyServicePage() {
  return <><ServicePageSchema path={path} name={name} description={description} breadcrumb="Shopify" faqs={previewServiceFaqs("shopify")} /><ServiceDetailPreview service={servicePreview("shopify")} /></>;
}
