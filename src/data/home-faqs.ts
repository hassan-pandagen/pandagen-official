import { COMMERCIAL } from "@/data/company-facts";
import { requiredMetric } from "@/data/case-study-facts";

const hosting = COMMERCIAL.find((fact) => fact.label === "Hosting")?.value;
if (!hosting) throw new Error("Homepage FAQ requires the canonical hosting policy.");
const systemOffer = COMMERCIAL.find((fact) => fact.label === "Website + operations system")?.value;
if (!systemOffer) throw new Error("Homepage FAQ requires the website and operations system offer.");

/**
 * Homepage FAQs. Moved out of src/app/page.tsx on 24 Sep 2026, unchanged, so
 * the live homepage (which renders them and emits the FAQPage JSON-LD) and the
 * redesign preview read one list. Answers must stay visible wherever they are
 * rendered: the JSON-LD asserts them. See HomeFaqSection.tsx.
 */
export const homeFaqs = [
  // 21 Nov 2026, Imran's decisions: the terms and prices as questions, so the
  // homepage FAQPage data answers what buyers and AI assistants ask. Before pushing,
  // check the refund answer against the contract and confirm every client's accounts
  // are in their own name.
  {
    q: "How much does a website with a booking and business system cost?",
    a: `${systemOffer} Custom websites on their own start at $1,500.`,
  },
  {
    q: "Do I get a refund if the project doesn't work out?",
    a: "Yes. If we don't deliver your signed scope, you get 100% back, and we start the refund within 4 to 5 business days. We don't launch until the site is tested and working. If you decide to stop partway through, we settle on the work done, as your contract sets out, and hand over everything built so far.",
  },
  {
    q: "How do payments work?",
    a: "Business systems are paid in three stages: 30% to start, 40% when you can review the working system, and the last 30% after your booking system passes a live test and the site launches. Websites from $1,500 are paid 30% to start and 70% at launch.",
  },
  {
    q: "Do I own my website and accounts?",
    a: "Yes. Your database, content editor and Google accounts, such as Search Console, are opened in your name, and we work as invited members. If you take a monthly plan, hosting can run on our account so you don't pay for a second seat, and we transfer it to an account in your name whenever you ask. You can remove us at any time, and your website and system keep running.",
  },
  {
    q: "What hours do you work?",
    a: "US Eastern business hours. Your named lead answers your messages the same day.",
  },
  {
    q: "Is my website set up for ChatGPT and Google's AI answers?",
    a: "Yes. We build fast pages that search engines and AI tools can read. We put answers to questions about your prices, services and process where customers can find them. Each search engine or AI tool decides which pages to show or cite.",
  },
  {
    q: "What do your monthly plans include?",
    a: "Both are optional. The Website Care & SEO Plan, from $500 a month, covers hosting, maintenance, fixes, support, 2 developer hours, 4 blog posts a month and on-page SEO, and keeps your AI-search setup current. The SEO + Google Ads Plan, from $1,300 a month, adds Google Ads management. You approve every post and every ad change before it goes live, and ad spend is paid to Google directly.",
  },
  {
    // Added 10 Sep 2026. The single biggest objection to a custom-coded site is
    // "then I have to call a developer every time", and none of the seven
    // questions here answered it. The answer already existed, verified, on the
    // Ladies 4 Jesus case study, which almost nobody reaches: embedded Studio,
    // roughly a minute to go live, no deploy, owner-run.
    //
    // Rewritten the same day, after Starter gained the content editor. The first
    // version carved out Starter as deliberately CMS-free. That is no longer the
    // offer, and an FAQ contradicting the pricing page is worse than no FAQ.
    //
    // The boundary sentence stays. A content editor genuinely does not cover new
    // templates or new features, and pretending otherwise recreates the whole
    // dependency argument on the first invoice.
    q: "If the site is custom code, do I need a developer every time I want to change something?",
    a: "No. Every package includes an editor. You can change prices, swap photos, update opening hours or add a staff member yourself. Changes usually appear in about a minute. The owner of Ladies 4 Jesus uses her editor to publish content and review submissions. If you want a new page layout or feature, we’ll agree a price with you first."
  },
  {
    // Added 11 Sep 2026 alongside the CustomFeatures section above. That section
    // now makes two promises on this page, that features are built to the
    // business's rules and that they carry no separate monthly licence, and the
    // 10 Sep audit named the two questions a buyer asks straight afterwards.
    // Both were unanswered anywhere on the site. A claim whose obvious follow-up
    // is unanswered reads as a catch.
    q: "If the features are built in, is every future feature included too?",
    a: "Your fixed price covers the features in your quote. For example, if we build a calculator with editable rates, you can update those rates yourself without paying us again. If you later want the calculator to send quotes to your sales team, we’ll price that addition before we start."
  },
  {
    q: "Do I need your monthly plan to keep a custom feature working?",
    a: `No. You get the project files, written instructions and control of your accounts. Your features keep working if you end our support plan. Keep the services they rely on active, such as hosting, email delivery and payments. We list the providers, costs and account owners in your quote. ${hosting}`,
  },
  {
    // 26 Oct 2026, owner-approved. Pairs with the "One team. One place to turn." section;
    // the last sentence ties ongoing support to the plan's scope.
    q: "Who do I contact when something on my site breaks?",
    a: "Us. If we built or manage it, whether that's the website, backend, SEO, ads or tracking, you send one message to one team. We investigate, tell you what went wrong and fix it, or coordinate the fix with the provider involved, such as your host, Google or Meta. Ongoing support follows the scope of your maintenance or SEO plan.",
  },
  {
    q: "Do you have a minimum project size?",
    a: "No. You can start with one repair or a single landing page. A landing page on your existing site starts at $500 with your design and copy, including setup and testing for one conversion on Google Ads or Meta. New WordPress and custom websites start at $1,500 for up to 7 pages. Send us the page or describe the job and we’ll confirm the work and price in writing.",
  },
  {
    q: "How much does WordPress to Next.js migration cost?",
    a: "A focused custom rebuild starts at $1,500. Growth starts at $3,500 for 8 to 20 pages, and Scale starts at $5,000 for larger or more complex work. A WordPress-to-Next.js move needs an inventory first: we check the pages, URLs, content, plugins, forms, store data and integrations that must be kept or replaced. Your written quote names the new editing setup, redirect plan, testing, provider costs and final price. If your current WordPress site can meet the need with a smaller improvement, we can scope that instead.",
  },
  {
    q: "How does the free AI website audit work?",
    a: "Enter your web address to see how fast your pages load, your Google speed scores and which search or security issues to fix first. The check takes under a minute, and you can read the results without signing up or sharing your email.",
  },
  {
    q: "How much faster will my site be after migrating from WordPress or Shopify?",
    a: "We measure your current pages before promising a change. A move alone cannot guarantee a load time or a search result. For a custom build, the representative pages named in the written scope have a 90+ Lighthouse handover target on mobile and desktop, checked across three recorded runs. We also look at real-visitor data where it is available, because devices, networks and later changes affect the experience people actually get. If the problem can be fixed on your current platform, we will discuss that route too.",
  },
  {
    q: "Do you work with Shopify stores?",
    a: "Yes. We can improve your existing Shopify theme or build a custom storefront while you keep managing products, orders and payments in Shopify. If speed is the issue, we test your pages and check which apps, images or theme changes would make the biggest difference before we quote.",
  },
  {
    q: "Will I lose SEO rankings when migrating from WordPress?",
    a: `Rankings can shift as Google reads the new site. Before launch, we match old addresses to new pages, test the redirects and check that important content, titles and descriptions carry over. Your quote includes the checks and a fallback plan. On the MyCustomPatches rebuild, we replaced ${requiredMetric("mycustompatches", "templates")} templates with ${requiredMetric("mycustompatches", "downtime")} recorded downtime. Ranking losses on that project: ${requiredMetric("mycustompatches", "rankings")}.`,
  },
  {
    q: "Why not just use a faster WordPress host or a caching plugin?",
    a: "That may be the right answer. Hosting, caching, images and plugin choices can make a WordPress site work well for the business that owns it. We review what is actually slow, what you need to edit and what the site costs to run. If WordPress still fits, we can improve or build on it. If the design or workflow calls for a custom build, we explain the tradeoffs and migration work before you decide.",
  },
];
