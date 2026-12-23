import { alternatesFor } from "@/lib/i18n/config";
import { ogImageForPath } from "@/lib/seo/og";
import type { Metadata } from "next";
import ServicePageSchema from "@/components/services/ServicePageSchema";
import ServiceDetailPreview from "@/components/pages/services/ServiceDetailPreview";
import { servicePreview } from "@/components/pages/services/service-data";
import { previewServiceFaqs } from "@/components/pages/services/preview-faqs";

// 14 Nov 2026, Imran's brief: training providers (class registration, payments, rosters,
// certificates), with A Step Above Medical as the example. Content lives in
// audience-services.ts. Linked both ways with /services/medical-website-design, which
// targets practices and clinics.

const path = "/services/training-business-websites";
// 3 Dec 2026, seodata (US/month): "class registration software" 390, "class booking software" 110,
// "class booking system" 90; "training business website" and "training school booking system" 0.
// The guide targets "class registration software", so this page takes "class booking system".
const name = "Class Booking System for Training Schools";
const title = `${name} | From $10,000`;
const description = "Class booking systems from $10,000 for training schools. See how A Step Above Medical handles registration, payments, rosters and certificates.";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("training", "en"),
  openGraph: { title: `${name} | PandaCodeGen`, description, url: `https://www.pandacodegen.com${path}`, siteName: "PandaCodeGen", type: "website", images: [ogImageForPath(path)] },
  twitter: { card: "summary_large_image", title: `${name} | PandaCodeGen`, description },
};

export default function TrainingBusinessWebsitesPage() {
  return <><ServicePageSchema path={path} name={name} description={description} breadcrumb="Training business websites" faqs={previewServiceFaqs("training-business-websites")} /><ServiceDetailPreview service={servicePreview("training-business-websites")} /></>;
}
