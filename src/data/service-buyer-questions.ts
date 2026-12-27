import { WORDPRESS_HOST_MIGRATION } from "@/data/company-facts";
import type { ServiceFaq } from "@/data/service-faqs";
import { serviceSearchFoundations } from "./service-search-foundations";
import { businessAutomationFaqs } from "./business-features";

// Buyer questions describe the work we actually scope. They are not keyword-
// volume claims. Visible service FAQs, JSON-LD and assistant knowledge share them.
const questions: Record<string, ServiceFaq[]> = {
  wordpress: [
    { q: "Can you move my WordPress website to another hosting provider?", a: WORDPRESS_HOST_MIGRATION },
    { q: "Can you fix a slow WordPress website without rebuilding it?", a: "Yes, when the cause can be addressed on the existing site. We review representative pages, the theme, plugins, images and hosting before quoting a focused improvement. A new website or migration is a separate option when the current setup cannot meet the agreed requirements. We measure before promising a performance change." },
  ],
  "wordpress-migration": [
    { q: "Is moving WordPress to Next.js the same as changing hosts?", a: "No. Changing hosts moves the same WordPress site, theme and plugins to another company. Our WordPress-to-Next.js service rebuilds the website on a different framework, so we agree how the content, editing, addresses and features will work. If a new host would solve your problem, you don't need this, and we'll tell you before quoting."},
  ],
  ecommerce: [
    { q: "Can you improve an online store that is difficult to buy from?", a: "Yes. We go through your product pages, phone menu, cart, checkout and what happens after payment, then quote the changes that would make buying easier. If your current theme, apps or checkout settings can be fixed, we quote that smaller job instead of a rebuild. We can't promise more sales from either."},
  ],
  woocommerce: [
    { q: "Can you fix a slow WooCommerce checkout without replacing the store?", a: "Often, yes, and we check that first. Checkout is built fresh for each shopper, so a fast homepage score says little about it. We place test orders on your store, find the slow step, and quote a repair when one will do the job. A new storefront or a different platform is a separate quote, after we've checked that your payment provider and extensions will work with it."},
  ],
  wix: [
    { q: "Can you redesign my Wix website without moving platforms?", a: "Yes. We can scope a Wix redesign around the pages, mobile layout, content and forms you need while keeping the platform. We check the editor and connected Wix apps before pricing the work. If a required workflow cannot be supported in that setup, we explain the alternative and its costs before you decide." },
  ],
  squarespace: [
    { q: "Can you redesign my Squarespace website without starting over?", a: "Often, yes. We review the current version, page layouts, style settings, content and connected services, then agree what can be improved on the existing site. A redesign does not automatically require leaving Squarespace. A platform move receives a separate content, URL and feature plan if the requirements justify it." },
  ],
  webflow: [
    { q: "Can you improve a Webflow site our team struggles to update?", a: "Yes. We look at how your collections, page templates and logins are set up, then change the parts that get in the way, inside Webflow where that works. We show your team the edits they make most. New templates, connections or a move to another editor are quoted separately."},
  ],
  gohighlevel: [
    { q: "Can you fix a slow GoHighLevel website and keep the CRM?", a: "Yes. We test your public pages, images, scripts, forms and calendars to find what's slow. Then we quote a repair inside GoHighLevel, or a custom website connected to the same account, so your contacts, pipelines and automations stay where they are. A rebuild alone doesn't guarantee a faster site, so we test before we recommend one."},
  ],
  "cms-development": [
    { q: "Can you improve a website that is difficult to update?", a: "Yes. Tell us the changes you make most: words, photos, prices, staff or articles. If your current editor can be fixed to handle them, we do that. If it can't, we build a new website with a Sanity editor around those changes. You try your own edits before launch, and we leave written instructions."},
  ],
  "backend-development": [
    { q: "Can you add customer logins and private file uploads to our website?", a: "Yes, as its own project with its own quote. We agree who can sign in, what each person may open or upload, and how the new part connects to your website. We look at the database you already have first, and usually build on Supabase if you don't have one. A content editor or a Starter website doesn't include this work."},
  ],
  "custom-engineering": [
    ...businessAutomationFaqs,
    { q: "Can you replace spreadsheets with a customer portal or staff dashboard?", a: "Yes. We list the records, the retyping, the approvals and the people involved, then build one complete task first. At Panda Patches, our co-founder Imran's store, the production floor ran on a Google Sheet until our CRM replaced it, and we checked the imported rows line by line. Your quote lists the screens, permissions, connections, data to move and running costs."},
  ],
  "ai-seo": [
    { q: "Can you help if my business is missing from ChatGPT or Google AI answers?", a: "Yes, for the questions and pages we agree. We check that AI tools can open your pages, find missing or unsupported facts about your business, and ship one improvement a month. You get a report and a review each time. No service can guarantee that an AI tool will include or cite you." },
    { q: "What is the difference between AI SEO, AEO and GEO services?", a: "AI SEO is the broad name for helping AI tools find, understand and quote a business. Answer engine optimization (AEO) is the part about answering buyers' questions clearly on the page. Generative engine optimization (GEO) is the part about how AI tools describe your business. The work overlaps, so we sell it as one service: research and changes to your own pages, not a subscription to SEO software." },
  ],
};

export function serviceBuyerQuestions(slug: string): readonly ServiceFaq[] {
  const search = serviceSearchFoundations[slug];
  return [...(questions[slug] ?? []), ...(search ? [search.faq] : [])];
}
