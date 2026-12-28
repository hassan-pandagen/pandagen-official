import { serviceBuyerQuestions } from "@/data/service-buyer-questions";
import { COMMERCIAL, WORDPRESS_HOST_MIGRATION } from "@/data/company-facts";
import { MIGRATION_PROJECT_DETAILS } from "@/data/migration-projects";

function startingPrice(label: string) {
  const value = COMMERCIAL.find(item => item.label === label)?.value.match(/From (\$[\d,]+)/)?.[1];
  if (!value) throw new Error(`Missing starting price: ${label}`);
  return value;
}

/**
 * Shared by the visible migration page, its FAQ schema and the website assistant.
 */
export function migrationFaqs(): { q: string; a: string }[] {
  return [
    ...serviceBuyerQuestions("wordpress-migration"),
    // 28 Dec 2026: the rankings question moved to service-ownership-answers.ts, which this page also shows.
    { q: "Can I keep WordPress as the editor and use Next.js for the front end?", a: "Yes. That's called a headless setup: your team keeps writing in WordPress and a Next.js site shows the pages. It suits teams with years of posts and editors who know WordPress well. You still host and update WordPress and its plugins, so we compare that running cost with a new editor such as Sanity before you choose." },
    // 20 Oct 2026: Hassan's rule of thumb as quoted by CIO Grid that day (company-facts "Press").
    { q: "How do I know it's time to move off WordPress?", a: "It's time to plan a move when quotes, orders and customer messages are handled outside the site, in email, spreadsheets or another tool. That's probably costing your team time, and adding more plugins rarely fixes it. While the fixes still fit inside the system, keep maintaining it. Hassan gave that rule of thumb to CIO Grid in October 2026, using the rebuild of Panda Patches, our co-founder's store, as his example." },
    // 20 Oct 2026: answers the "can you do it for me" follow-up for a host-only move.
    { q: "Can you move my WordPress site to a new host instead?", a: `Yes. First check whether your new host includes free migration; if it covers your site, use it. If it doesn't, or the site runs a store, business email or connected services, we can do it. ${WORDPRESS_HOST_MIGRATION} That work sits under our WordPress service, not this one.` },
    // 14 Dec 2026, Keyword Planner (US): "website migration services" 480.
    { q: "Do you offer website migration services for sites that aren't on WordPress?", a: "Yes. We also move sites from Wix, Squarespace, Webflow, Shopify, WooCommerce and GoHighLevel. The steps are the same: list every page and address, move the content, redirect what changes and check Search Console after launch. Our free website migration calculator shows what has to move before you ask for a quote." },
    { q: "What moves in a WordPress to Next.js migration?", a: "Pages, posts, images, titles, descriptions and addresses move to the new site. WordPress plugins don't run in Next.js, so forms, sliders, booking tools and SEO settings have to be rebuilt or replaced, and we list each one with its replacement before we quote. Products, customer accounts and past orders from WooCommerce get their own transfer plan."},
    { q: "Can my team edit the new site?", a: "Yes. We agree what your team will change, set up an editor for it, leave written instructions and give a live demo. It can be a new editor such as Sanity, or WordPress itself if your team would rather keep it. New kinds of page and new features are quoted separately."},
    { q: "How long does a WordPress migration take?", a: `Typically 1 to 2 weeks for up to 7 pages, 2 to 4 weeks for 8 to 20 pages and 3 to 6 weeks for a larger site. More content, store data, connections and slow approvals add time. Bookings or a portal take longer. ${MIGRATION_PROJECT_DETAILS.aStepAboveMedical.buildTime} Your current site stays live during the build, and your proposal gives the dates.`},
    { q: "How much does a WordPress migration cost?", a: `A WordPress migration starts at ${startingPrice("Starter")} for up to 7 pages (Starter), ${startingPrice("Growth")} for 8 to 20 pages (Growth) and ${startingPrice("Scale")} for more than 20 pages (Scale). Each one includes moving your content and redirecting your old addresses. A store is priced the same way while it keeps Shopify's or WooCommerce's own checkout. A website with bookings, payments and a portal starts at ${startingPrice("Website + operations system")}. A small blog doesn't add to the price, and one with hundreds of posts gets its own. We count your pages, posts and plugins first, and your proposal fixes the price, outside charges and dates.`},
  ];
}

