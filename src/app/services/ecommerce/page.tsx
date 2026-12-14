import { ogImageForPath } from "@/lib/seo/og";
import type { Metadata } from "next";
import ServicePageSchema from "@/components/services/ServicePageSchema";
import ServiceDetailPreview from "@/components/pages/services/ServiceDetailPreview";
import { servicePreview } from "@/components/pages/services/service-data";
import { previewServiceFaqs } from "@/components/pages/services/preview-faqs";

// 30 Sep 2026: renders the redesign (built under /preview/services). Metadata
// stay here; the FAQ structured data now comes from the FAQs the redesign shows.


const canonical = "https://www.pandacodegen.com/services/ecommerce";
// 3 Dec 2026: GSC showed 89 of 101 query impressions were "pandacodegen.com" (branded). seodata (US/month):
// "ecommerce website development" 1,900, "shopify website development" 1,000, "shopify development services" 720.
// Kept under 60 characters with the brand (tothbot review, 3 Dec); platforms go in the description.
// 14 Dec 2026: "design" added; "ecommerce website design" is searched about twice as often as
// "ecommerce website development" (seodata.dev, US: about 3,600 and 1,900 a month). The page
// ranked only for our own name, so there was no ranking to protect.
const name = "Ecommerce Website Design & Development";
const description = "Ecommerce website development on Shopify, WooCommerce or a custom storefront: product pages, checkout, order tracking and store migration. From $1,500, fixed price in writing.";

export const metadata: Metadata = {
  title: name,
  description,
  alternates: { canonical: "/services/ecommerce" },
  openGraph: {
    title: `${name} | PandaCodeGen`,
    description,
    url: canonical,
    siteName: "PandaCodeGen",
    type: "website",
    images: [ogImageForPath("/services/ecommerce")],
  },
  twitter: {
    card: "summary_large_image",
    title: `${name} | PandaCodeGen`,
    description,
  },
};

export default function EcommercePage() {
  // 4 Oct 2026: switched from an inline graph to ServicePageSchema, which emits the
  // same WebPage, BreadcrumbList and FAQPage nodes (FAQs from the list the redesign
  // renders) plus the Service node for the "What you keep" section on this page.
  return (
    <>
      <ServicePageSchema
        path="/services/ecommerce"
        name={name}
        description={description}
        breadcrumb="E-commerce"
        faqs={previewServiceFaqs("ecommerce")}
      />
      <ServiceDetailPreview service={servicePreview("ecommerce")} />
    </>
  );
}
