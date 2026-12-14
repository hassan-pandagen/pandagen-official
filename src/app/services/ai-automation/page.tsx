import { ogImageForPath } from "@/lib/seo/og";
import type { Metadata } from "next";
import ServicePageSchema from "@/components/services/ServicePageSchema";
import ServiceDetailPreview from "@/components/pages/services/ServiceDetailPreview";
import { servicePreview } from "@/components/pages/services/service-data";
import { previewServiceFaqs } from "@/components/pages/services/preview-faqs";

// 14 Dec 2026: AI automation, chatbots and assistants. Content lives in service-data.ts and
// preview-faqs.ts like every other service page.

const path = "/services/ai-automation";
const name = "AI Automation Agency: Chatbots, Assistants & Workflows";
const description = "AI automation services for small businesses: a custom AI chatbot for your website, an assistant that answers from your own information, and workflow automation. Quoted to scope.";

export const metadata: Metadata = {
  title: name,
  description,
  alternates: { canonical: path },
  openGraph: { title: `${name} | PandaCodeGen`, description, url: `https://www.pandacodegen.com${path}`, siteName: "PandaCodeGen", type: "website", images: [ogImageForPath(path)] },
  twitter: { card: "summary_large_image", title: `${name} | PandaCodeGen`, description },
};

export default function AiAutomationPage() {
  return <><ServicePageSchema path={path} name={name} description={description} breadcrumb="AI automation" faqs={previewServiceFaqs("ai-automation")} /><ServiceDetailPreview service={servicePreview("ai-automation")} /></>;
}
