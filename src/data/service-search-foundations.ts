import type { ServiceFaq } from "./service-faqs";

export type ServiceSearchFoundation = {
  heading: string;
  summary: string;
  checks: readonly [string, string][];
  faq: ServiceFaq;
};

// Public website scope, not a promise that a search/AI system will cite it.
// Each service's visible section and buyer FAQ read this same record.
export const serviceSearchFoundations: Record<string, ServiceSearchFoundation> = {
  wordpress: {
    heading: "WordPress SEO and AI search setup.",
    summary: "A WordPress website should explain what you sell and give search systems a clear route to its public pages. We review the content, page settings and theme output together.",
    checks: [["Pages people can find", "Review service and location pages, descriptive titles, headings and links. Check that important answers are available as readable page text."], ["A launch check", "Review sitemap and indexing settings, relevant structured data and mobile layouts. A migration also needs checks on existing addresses and redirects."]],
    faq: { q: "Is SEO and AI search setup included in a new WordPress website?", a: "Yes. The agreed WordPress build includes public-page content, titles, headings, links and launch checks. Repairs to an existing theme or its settings are quoted after review. Ongoing buyer research and visibility reporting are optional monthly work." },
  },
  "wordpress-migration": {
    heading: "SEO and AI search after a WordPress migration.",
    summary: "Google and AI tools already know your old pages. We list the ones worth keeping, point them to where the content moved, and check the new pages before and after the switch.",
    checks: [["Keep what works", "We list your addresses, titles, main content and internal links. Each address that changes gets a redirect, and we compare the agreed pages with the old ones before launch."], ["Check the new pages", "The text has to be in the page's HTML, with the right canonical address, sitemap, indexing settings and structured data. We check again after the switch."]],
    faq: { q: "Can Google and AI search read my website after a WordPress migration?", a: "Yes. The new pages arrive as finished HTML, so the text is there without running JavaScript. We keep useful addresses or redirect them, and compare the agreed content before launch. Google and AI tools still decide what they rank or quote, and ongoing search work is a separate monthly plan." },
  },
  ecommerce: {
    heading: "Ecommerce SEO and AI-readable product pages.",
    summary: "Shoppers and AI tools compare what your product and category pages say. We put the options, prices and answers there as text, where both can read them.",
    checks: [["Explain the product", "Sizes, materials, options and buying questions sit on the product page as text, with clear links between categories. You give us the exact figures, and we set them out."], ["Check the store", "We check page titles, canonical URLs, sitemap, indexing settings and product structured data. Cart, checkout and account pages stay out of search."]],
    faq: { q: "Can Google and AI search read my product pages?", a: "Yes, the public ones. Product and category pages get search settings and product structured data, and the price and stock status in that data have to match the page. Checkout, accounts and order records stay private. Writing product descriptions and ongoing search work are quoted separately." },
  },
  woocommerce: {
    heading: "WooCommerce SEO and AI search checks.",
    summary: "Shoppers often land on a product or category page first, so those need checking as much as your homepage. We look at the words on them and at what your theme and extensions add.",
    checks: [["Product and category pages", "We read the descriptions, options, buying answers, titles and links, and look for missing or repeated text."], ["What your theme and extensions add", "We check canonical URLs, sitemap, indexing settings and product structured data, including price and stock status. If the storefront is rebuilt, we agree which product addresses stay and which redirect."]],
    faq: { q: "What SEO and AI search checks do you make on WooCommerce?", a: "We check your product and category pages for clear descriptions, titles, links, canonical URLs, sitemap entries and product structured data, then quote the fixes. A rebuild also gets a list of every product address and where it goes. Ongoing search work is a separate monthly plan." },
  },
  wix: {
    heading: "Wix SEO and AI search access.",
    summary: "You do not need to leave Wix simply to address missing page titles, unclear content or indexing settings. We check what can be improved on the current website first.",
    checks: [["Use the page settings", "Review the titles, headings, descriptions and indexing controls available for your pages. Check that service information and answers appear as readable text."], ["Keep the redesign connected", "Review navigation, internal links and changed addresses. If you choose a platform move, the scope maps content and redirects before cutover."]],
    faq: { q: "Can you improve Wix SEO and AI search access without moving platforms?", a: "Yes, where the changes fit Wix's tools. We assess the agreed pages and available search settings, then quote improvements on Wix. A platform move is a separate decision with content and redirect planning. Monthly research and reporting are optional." },
  },
  squarespace: {
    heading: "Squarespace SEO and AI-readable content.",
    summary: "Clear service pages, readable answers and consistent links matter whether you stay on Squarespace or rebuild elsewhere. We review the existing site before recommending the next step.",
    checks: [["Pages with a clear purpose", "Review service/location content, page titles and headings, image descriptions and internal links. Use the platform settings available for the agreed page types."], ["Redesign and migration checks", "Review indexing and sitemap settings. A platform move needs a plan for page/blog content, existing URLs and redirects, alongside bookings and other connections."]],
    faq: { q: "Can you improve Squarespace SEO and AI search access?", a: "We review the agreed Squarespace content and available search controls before scoping improvements or a rebuild. A move also needs a plan for pages, posts and existing addresses. Ongoing buyer research and content work are priced separately." },
  },
  webflow: {
    heading: "Webflow SEO, CMS pages and AI search.",
    summary: "One Webflow collection can publish many pages from a single template, so one wrong field repeats on all of them. We check the template and the pages it makes.",
    checks: [["Titles and text", "We check how your collection fields fill in page titles, descriptions and headings, and that the important text and links reach the published page."], ["What search engines may list", "We check the sitemap, indexing settings and structured data. If you move, we also list your addresses, set the redirects and check the imported content."]],
    faq: { q: "Do you handle Webflow SEO and AI search setup?", a: "Yes, it's part of the website work. We check your collection templates as well as single pages, so each item gets a useful title, description and text. If you move off Webflow, we check the imported content and the redirects too. Monthly monitoring and writing are a separate plan." },
  },
  gohighlevel: {
    heading: "GoHighLevel website SEO and AI search.",
    summary: "Your CRM can stay as it is while the pages people find on Google get better. We check those pages, and the forms and calendars connected to them.",
    checks: [["Pages people can find", "We check titles, headings, text and links, and which search settings your current site lets you change."], ["A working route to you", "Addresses stay the same or get a redirect. We test each form and calendar, and your customer records stay private."]],
    faq: { q: "Can you improve GoHighLevel website SEO while keeping the CRM?", a: "Yes. We improve the public pages, or replace them with a custom site, and keep your forms, calendars and pipelines connected. Customer records stay private. Ongoing search work is an optional monthly plan." },
  },
  "cms-development": {
    heading: "CMS websites built for search and AI.",
    summary: "Google and AI tools never see your editor. They see the pages it publishes, so those are what we check.",
    checks: [["Fields that make good pages", "Each service, location or article has its own title, heading, description and links, and the editor asks for them."], ["A check after publishing", "We open the published page and check its text, canonical address and sitemap entry, and that the structured data matches the words on the page. If your content moves from an old site, each address that changes gets a redirect."]],
    faq: { q: "Will our CMS website be readable by Google and AI search?", a: "Yes. The pages arrive as finished HTML, so the text is there without running JavaScript. We check that before launch, along with the titles, links, sitemap and structured data. Google and AI tools still choose what they show, and ongoing search work is a separate monthly plan." },
  },
  "custom-engineering": {
    heading: "Searchable public pages. Private business records.",
    summary: "Google should be able to read your service pages and never your customer records. If the project has public pages, we set those up for search. The CRM or portal stays behind a login.",
    checks: [["Public pages", "Each one gets a clear title, readable text, links and structured data. An app that only staff use doesn't need any of this."], ["Private records", "We test who can open customer and staff records, and that a visitor without a login can't reach them."]],
    faq: { q: "Can our public website be found in AI search while the CRM stays private?", a: "Yes. Google and AI tools can read your service, product and help pages, while customer and staff records stay behind a login. We check both before launch. Ongoing search work on the public pages is a separate monthly plan." },
  },
  "backend-development": {
    heading: "Public website SEO. Private portal access.",
    summary: "A login system doesn't help anyone find you. Your public pages do that job, while customer accounts and files have to stay out of search.",
    checks: [["The public website", "If your service, help or product pages are part of the job, we check their text, titles, links and structured data."], ["The private part", "We test sign-in and permissions for records and files, so search engines and AI tools can't reach them."]],
    faq: { q: "Does backend development include SEO and AI search setup?", a: "Only when the job includes public pages. Those get clear titles, readable text, links and structured data. A portal on its own is private, so there's nothing to set up for search. Ongoing search work is a separate monthly plan." },
  },
};
