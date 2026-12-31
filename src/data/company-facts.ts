import { citationSummary, interviewSummary, pressSummary } from "./editorial-coverage";
/**
 * Single source of truth for every machine-readable company fact.
 *
 * WHY THIS EXISTS
 * The /ai-info reference pages were originally five granular URLs. They were
 * consolidated into one hub in July 2026 to stop the same fact being maintained
 * in several places and drifting apart -- contradictory facts across pages are
 * the entity liability the July claim remediation was cleaning up.
 *
 * The consolidation solved drift by removing surface. This module solves it
 * without that cost: every fact is declared once here and rendered by whichever
 * pages need it, so two pages cannot disagree. The granular URLs are back.
 *
 * RULES
 * 1. A fact appears in this file exactly once. If a page needs it, import it.
 * 2. Every value must be defensible as written, today. If it needs a date to be
 *    true, put the date in the value.
 * 3. Nothing aspirational, nothing rounded up, no superlatives.
 * 4. DELIBERATELY ABSENT, do not add: review-platform ratings (Clutch,
 *    Trustpilot, GoodFirms) and any aggregate rating claim. Individual named
 *    reviews are fine elsewhere on the site; an aggregate is not supportable.
 */

import { MIGRATION_PROJECT_DETAILS } from './migration-projects';
import { BUDGET_TIER_STARTS } from '../lib/forms/budgetRanges';
import { ASAM_SEARCH_EVIDENCE } from './asam-search-evidence';
import { caseStudy } from './case-study-facts';
import { asOf, spec } from './spec-facts';
import { aiOrders, aiRevenue, aiShareOfAll, corroboration, monthly, monthlyAiAverage, row, studyReadOnLabel, totalOrders, totalRevenue, usd, window_ } from './ai-referral-facts';

export interface Fact {
    label: string;
    value: string;
}

/**
 * The public phone number, in both the forms every surface needs.
 *
 * Declared here because it is a NAP fact — name, address, phone — and those have
 * to be byte-identical everywhere they appear or they stop corroborating the
 * entity and start confusing it. It was previously hardcoded in the header only,
 * which is how it disappeared entirely in 3e93feb (30 Jul 2026) during a nav
 * rewrite: nobody removed it on purpose, it just was not anywhere else.
 *
 * Restored 11 Aug 2026. A Step Above Medical called this number and the meeting
 * converted, so it is not decoration.
 *
 * The repo history also contains +1 (302) 250-4340 from an earlier commit. That
 * number is NOT current. Do not reinstate it from git history.
 */
export const PHONE = {
    /** For humans. */
    display: '+1 (302) 773-8982',
    /** For tel: hrefs and schema.org telephone. */
    e164: '+13027738982',
} as const;

/** Identity, formation and contracting. */
export const COMPANY: readonly Fact[] = [
    { label: 'Legal name', value: 'Panda Group Ventures LLC' },
    { label: 'Trading name', value: 'PandaCodeGen' },
    // Corrected 10 Sep 2026 against the Articles of Organization. This said
    // Texas, which was wrong: Stafford, Texas is the mailing and principal
    // office address, and the entity itself is formed in Wyoming. The two were
    // conflated here and in LLC_RENAME_TRACKER.md. Filed with the Wyoming
    // Secretary of State on 12 August 2026, original ID 2026-002054642.
    { label: 'Founded', value: 'PandaCodeGen has traded since February 2026. Panda Group Ventures LLC was formed on 12 August 2026.' },
    { label: 'Formation', value: 'Wyoming, United States, filed with the Wyoming Secretary of State on 12 August 2026.' },
    { label: 'Mailing and principal office', value: '12250 S Kirkwood Rd, Apt 1128, Stafford, TX 77477, United States' },
    { label: 'Founders', value: 'Hassan Jamal and Imran Raza Ladhani' },
    { label: 'Legal ownership', value: 'Karima Ramzan is the sole member and owner of Panda Group Ventures LLC. Hassan Jamal and Imran Raza Ladhani are the co-founders of the PandaCodeGen studio; that role is separate from ownership of the LLC.' },
    { label: 'Delivery location', value: 'The delivery team works remotely from Karachi, Pakistan. The Stafford, Texas address is a company mailing address, not a staffed client-facing studio.' },
    { label: 'Contract history', value: 'PandaCodeGen began trading before Panda Group Ventures LLC was formed. Some earlier projects used a different contracting business. The signed agreement for each project identifies its contracting party; the current contracting company is Panda Group Ventures LLC.' },
    { label: 'Phone', value: PHONE.display },
    { label: 'Service priority', value: 'United States first, with remote work available worldwide' },
    { label: 'Website languages', value: 'English throughout. French and German editions cover the homepage, services, pricing, contact, about, the training school booking service and guides to class registration, headless commerce and migration SEO.' },
    { label: 'Contracting', value: 'US-based contracting with work delivered remotely. Terms, jurisdiction and payment currency are stated in the accepted written agreement.' },
];

/** What the firm sells. */
export const WORDPRESS_HOST_MIGRATION = "We move existing WordPress websites between hosting providers while keeping WordPress. This is quoted separately from a redesign or a WordPress-to-Next.js rebuild. We review the files and database, destination-host compatibility, domain and email arrangements, and any store or connected services. The scope names backups, transfer checks, the cutover window and fallback plan before work starts.";

// 13 Oct 2026, owner: what kinds of tools we build for a business's own website. Every
// type named here exists in shipped work (Panda Patches configurator, calculator, file
// tools and AI generator; Cal.com booking; quote forms into the CRM).
const INTERACTIVE_TOOLS = `We build interactive tools that sit on a business's own website: price and quote calculators tied to your real prices, product configurators, file viewers and converters, colour and product matchers, booking and lead forms that feed your CRM, and AI generators that turn a description into a draft image or text. Where it suits the tool, it runs in the visitor's browser, so their files are not uploaded. A tool can end in a price, a quote or a booking, and we price it around the calculations and connections you need. The working example is the six free tools we built for Panda Patches, a founder-owned store: ${MIGRATION_PROJECT_DETAILS.pandaPatches.tools.replace(/^The store also runs six free tools we built: /, '')} AI generators are billed per use by the model provider. For example, ${MIGRATION_PROJECT_DETAILS.pandaPatches.aiGeneratorCost}`;

export const SERVICES: readonly Fact[] = [
    { label: 'AI search measurement', value: 'We distinguish citations, business-name mentions, website visits and enquiries or sales. The agreed reports and repeatable buyer-question checks use dated observations and consistent comparison periods. Referral tracking has gaps; impressions and citations are not visits or revenue. The measurement guide is /blog/ai-search-visibility-tracking.' },
    { label: 'AI-info and llms.txt', value: 'Every new website we build includes a short llms.txt guide for AI tools. Where it helps, we can also publish a public company-facts page. These organise information and links; they do not replace readable HTML, useful content, accurate structured data or crawl and indexing checks, and do not guarantee AI recommendations.' },
    { label: 'Website SEO and AI search foundations', value: 'New public website builds include the agreed search foundations: readable page content, descriptive titles and headings, internal links, appropriate structured data and sitemap/indexing checks. Redesigns and migrations review existing content and addresses, with a redirect plan for changes. Existing-platform fixes are scoped around the tools available. Private customer and staff records retain their access controls. Optional monthly AI SEO, AEO and GEO research, improvements and reporting are separately scoped; indexing, rankings and citations are not guaranteed.' },
    { label: 'AI SEO, AEO and GEO services', value: 'Optional monthly AI SEO services include answer engine optimization (AEO) and generative engine optimization (GEO). The starting scope is $500 per month: ten buyer questions, up to five priority pages, two agreed AI-search surfaces, one implemented improvement, a report and a review. Extra platforms, original articles, dashboards and larger changes are quoted separately. The work helps search systems access and understand useful business information; it does not guarantee citations, rankings, traffic or sales.' },
    // Owner-confirmed 9 October 2026: a separate host-to-host service.
    { label: 'WordPress hosting migration', value: WORDPRESS_HOST_MIGRATION },
    // 14 Nov 2026, Imran's brief: systems first, then websites from $1,500.
    { label: 'Primary offer', value: 'Websites and business systems: customer portals, online booking and payments, and connected admin workflows built around how a business runs, such as the training system for A Step Above Medical. Also business websites and online stores, including WordPress builds when they fit the client and custom builds when the requirements call for them. The founders work directly with clients on new sites, improvements and migrations, with a written scope, documentation and an editing walkthrough.' },
    // 28 Dec 2026: named three platforms, while Wix, Squarespace and WooCommerce have service pages too.
    { label: 'Platforms we move sites from', value: 'WordPress, WooCommerce, Webflow, Wix, Squarespace and GoHighLevel. A Shopify store can stay on Shopify and get a custom storefront.' },
    // Supabase sentence added 3 Oct 2026 at the owner's direction.
    { label: 'Build stack', value: 'WordPress for suitable website projects. Custom builds use Next.js, with Sanity as the CMS where a project needs editorial workflows. Every build that uses Sanity includes training on Sanity Studio for your team and written documentation for it. We also build the databases, logins and file storage a project needs, usually on Supabase, or on MongoDB or another database if you have a preference. The platform, licences and ongoing responsibilities are agreed in the proposal.' },
    // 14 Dec 2026, owner: AI automation is its own service page. Proof is work already published here.
    { label: 'AI automation, chatbots and assistants', value: 'We build AI chatbots for websites, custom AI assistants that answer from a business\'s own guides and records, workflow automation, and connectors (MCP servers) for Claude and ChatGPT. We run our own: the assistant on pandacodegen.com runs on Claude, and Website Cost Check is listed in Claude\'s and ChatGPT\'s app directories. A website chatbot starts at $1,500 and one automated workflow at $800. Either one usually takes 2 weeks from the first payment and includes 15 calendar days of free support after launch. If we\'re waiting for documents or logins, the 2 weeks pause until they arrive. Staff assistants, connectors and AI image or text generators are quoted from what they have to do. We look at the job for free, then fix the price in writing. The AI provider\'s usage bill is separate. The service page is /services/ai-automation.' },
    // 14 Dec 2026: two new service pages.
    { label: 'Shopify', value: 'Shopify store setup, theme design and redesign, speed repair (from $1,500, typically 1 to 2 weeks, with 15 calendar days of free support; the final price depends on the size of the store and is fixed in writing after we test it), and moves to Shopify from WooCommerce or WordPress. Service page: https://www.pandacodegen.com/services/shopify' },
    { label: 'Landing pages', value: 'Landing page design for ads, launches and single offers: one page built around one action, with the form tested before launch. From $500 on your existing site, including setup and testing for one conversion on Google Ads or Meta. It takes 5 business days once we have the design and copy, with 15 calendar days of free support after launch. Service page: https://www.pandacodegen.com/services/landing-page-design' },
    // 28 Dec 2026, owner: taking over a website someone else built.
    { label: 'Website takeover', value: 'We take over websites and web apps that someone else built: the developer has gone quiet, the build was never finished, an AI tool got most of the way, or the business changed hands. We list every account and whose name it is in, help the owner get control of them, then finish, fix, move or look after the site. A code check of an unfinished site is $500, fixed. The written list comes within 3 business days of getting the code and logins, and the $500 comes off the bill if they hire us for that work within 30 days. We do not open accounts that do not belong to the client. Service page: https://www.pandacodegen.com/services/website-takeover' },
    // 27 Dec 2026: accessibility testing and fixes. Our own testing, never "audited" or "compliant".
    { label: 'Website accessibility', value: 'We test a website with automated checks, a keyboard, zoom and a screen reader, give the owner a written list of problems, fix them on the current site and test again. We work to WCAG 2.2 AA. It is our own testing, not an official audit or an ADA certificate. The test starts at $600 for up to five pages or forms and takes 5 business days. The fixes get their own fixed price once the list is written. Service page: https://www.pandacodegen.com/services/website-accessibility' },
    { label: 'Custom work', value: 'Next.js, commerce, integrations, and internal tools when the scope requires them' },
    { label: 'Interactive website tools', value: INTERACTIVE_TOOLS },
    { label: 'What "SEO-safe" means', value: 'A controlled process, not a ranking promise. It describes the migration controls used to reduce avoidable risk: URL inventory, redirect mapping, metadata and canonical parity, internal links, structured data, staging checks, cutover monitoring and rollback planning. Search engines control crawling, indexing, ranking and rich results.' },
];

/** Commercial terms. Every figure here is a published starting point, not a quote. */
export const SUPPORT_CALENDAR_DAYS = { starter: 15, upgraded: 30 } as const;
export const POST_LAUNCH_SUPPORT = `Starter builds from $1,500, landing pages, speed repairs, website chatbots, automated workflows and QuickBooks connections include ${SUPPORT_CALENDAR_DAYS.starter} calendar days of free post-launch support. Growth, Scale and other upgraded projects include ${SUPPORT_CALENDAR_DAYS.upgraded} calendar days. We complete handover and obtain your acceptance before launch. The included support period starts on the day the work goes live. During included support, we fix issues in the work we delivered and help you use it. Any bug or glitch in the work we delivered, or anything missing from the agreed scope, is fixed at no extra charge, even after that period. We also help with small, straightforward requests at no charge when practical. New pages, features, integrations and larger changes are scoped and priced separately before work starts. Your written proposal records the launch date and coverage for your project. Ongoing maintenance is optional and quoted separately.`;
/** Short presentation of the policy above for compact homepage rows. */
export const POST_LAUNCH_SUPPORT_SUMMARY = `Starter: ${SUPPORT_CALENDAR_DAYS.starter} calendar days from launch. Larger builds: ${SUPPORT_CALENDAR_DAYS.upgraded}. Bugs in the work we delivered stay covered afterward, and new features are quoted separately.`;

export const SIGNED_SCOPE_REFUND = "If we fail to deliver the signed scope, we refund 100% of the fees paid for it and start the refund within 4 to 5 business days.";

export const COMMERCIAL: readonly Fact[] = [
    // Owner-confirmed 9 October 2026: calendar days, assigned by project tier.
    { label: 'Post-launch support', value: POST_LAUNCH_SUPPORT },
    // ADDED 6 Sep 2026. The one constraint the site never stated, and the one a
    // buyer hits before they reach a price. Every named Next.js agency on the
    // shortlist carries a minimum: Bejamas, Blazity and FocusReactive $10,000+,
    // Pagepro and Naturaily $25,000+, Netguru and Brainhub $50,000+, each read
    // first-hand from its Clutch profile on 6 Sep 2026. Those figures are
    // deliberately NOT published, because top-nextjs-agencies-2026 decided in
    // July not to treat third-party Clutch numbers as fixed facts. The fact
    // about ourselves needs no such maintenance.
    { label: 'Minimum project size', value: 'None. A single landing page on a website you already have starts at $500. WordPress and custom website builds start at the published Starter price of $1,500. Repairs and focused improvements are quoted to their own scope; the written proposal sets the price before work starts.' },
    // 10 Sep 2026: Starter gained the content editor. It previously read "built
    // and updated by us, no CMS", which was honest but was the single most
    // common reason a small buyer hesitated: it reads as a dependency. Two buyer
    // audits and a live client's own emails all landed there. The editor is a
    // named field list, not "a CMS", so the support load stays bounded on the
    // cheapest tier. Growth keeps its distance through migration and a content
    // model built for the client's own collections, not through basic editing.
    // 28 Dec 2026, owner: the $1,500 also covers moving an old site of up to 7 pages, with redirects for its
    // old addresses. Growth now differs by page count and content model, not by migration.
    // 28 Dec 2026, owner: setting up a blog never changes the website price. The client writes posts in the same
    // editor; we write them on the Website Care & SEO Plan. Same evening: a site with 300 old posts isn't a 7-page
    // website, so moving a blog with hundreds of posts gets its own price in the quote. No exact limit was given.
    { label: 'Starter', value: 'From $1,500. Up to 7 pages, with a content editor for your words, images, business details and blog posts. Set up, documented, and we train you on it. A blog doesn\'t count towards the 7 pages or change the price: we set it up in your editor, and you write the posts. If you already have a site of up to 7 pages, moving it and redirecting its old addresses is included. An old blog with hundreds of posts gets its own price in the quote, because we move and check every post. A store of up to 50 products fits here too, on Shopify\'s or WooCommerce\'s own checkout.' },
    // 14 Dec 2026, owner: landing page price. Service page: /services/landing-page-design.
    { label: 'Landing page', value: 'From $500. We build one page on your existing site using your design and copy, with one form or booking link. We test it on mobile and desktop and include setup and testing for one conversion on Google Ads or Meta. It takes 5 business days once we have your design and copy, and you get 15 calendar days of free support after launch. We quote new copy separately. A standalone site falls under Starter.' },
    // 28 Dec 2026, owner: a fixed $500 to check the code of a site nobody finished, credited if they hire us
    // within 30 days. Page: /services/website-takeover. The size line keeps a large app out of a $500 job.
    { label: 'Code check', value: '$500, fixed. For one website or web app that someone else started, or an AI tool built, and nobody finished. We read the code, use the site and send you a written list of what works, what\'s missing, what isn\'t safe and what it would cost to finish. You get the list within 3 business days of giving us the code and logins. If you hire us for that work within 30 days, the $500 comes off the bill. We look at your site for free first, and if the project is too big for this price, we tell you before you pay.' },
    // 28 Dec 2026, owner: from $600 for up to five pages or forms. Page: /services/website-accessibility.
    { label: 'Accessibility test', value: 'From $600. Covers up to five pages or forms. We test them with two automated checkers, a keyboard, zoom and a screen reader, then send you a written list of problems and how to fix each one. It takes 5 business days from the day we agree the pages. The fixes get their own fixed price once you\'ve read the list, and that includes a second test. It is our own testing, not an official audit.' },
    // 28 Dec 2026, owner: from $800 to connect a system the client already runs. Page: /blog/quickbooks-api-integration.
    // Our first one took about two days with the wait for Intuit (asam-portal, 10 to 12 Oct 2026), on a system we built.
    // The sync is still included in the $10,000 system below when the workflow needs it. Don't list customer
    // records as an extra: our sync adds the customer with their first payment (asam-portal, quickbooks/sync.ts).
    { label: 'QuickBooks connection', value: 'From $800. We connect one system you already use, such as your booking software, to QuickBooks Online, so its payments and refunds reach your books without retyping. The sync runs one way, into QuickBooks. Invoices, discounts, sales tax or syncing both ways cost more. We check your system for free first, then give you a fixed price and dates in writing. You get 15 calendar days of free support after it goes live.' },
    // 28 Dec 2026, owner: one automated workflow from $800 and one website chatbot from $1,500. Anything wider (staff
    // assistants, connectors, image or text generators) is quoted from its scope. Page: /services/ai-automation.
    // Same evening: usually 2 weeks each, 15 calendar days of support, paid 30 / 70. The 2 weeks run from the
    // first payment, and the support starts after launch. The 2 weeks pause while we wait for the client's documents or logins.
    { label: 'Automated workflow', value: 'From $800. One job your team repeats, done for you: a paid order sends its invoice, a booking sends its reminder, or a new lead lands in your CRM. We connect tools you already use and agree what your team sees if a step fails. It usually takes 2 weeks from your first payment, with 15 calendar days of free support after launch. If we\'re waiting for your documents or logins, the 2 weeks pause until they arrive. More tools and more rules cost more and take longer. We look at the job for free first, then give you a fixed price in writing.' },
    { label: 'AI chatbot', value: 'From $1,500. One chatbot on your website that answers from the pages and documents you approve, shows where each answer came from, and passes people to you or a contact form when it should. We test the questions you agree with us before launch and set a monthly spending cap. It usually takes 2 weeks from your first payment, with 15 calendar days of free support after launch. If we\'re waiting for your documents or logins, the 2 weeks pause until they arrive. If yours is more complicated, we agree the dates with you first. The AI provider bills you for usage, and we give you the expected monthly range before you commit.' },
    // 28 Dec 2026, owner: 1 to 2 weeks and 15 days of support. WordPress repairs keep their price after a free audit (16 Dec).
    { label: 'Speed repair', value: 'Priced after a free test of your site, and from $1,500 for a Shopify store. We fix what slows the agreed pages, then repeat the same tests so you can compare. It typically takes 1 to 2 weeks and includes 15 calendar days of free support.' },
    // 28 Dec 2026: store sizes. The owner asked for the usual meaning of "large", which is 500 products and up (CMS Minds; Webflow's
    // first store plan stops at 500 items). Up to 50 products Starter, 51 to 500 Growth, more than 500 Scale. Products, not sizes or colors.
    { label: 'Growth', value: 'From $3,500. 8 to 20 pages, or a store with 51 to 500 products, and a content model built around your own collections. Moving your old site and redirecting its old addresses is included, and an old blog with hundreds of posts gets its own price in the quote.' },
    { label: 'Scale', value: 'From $5,000. More than 20 pages, more than 500 products, subscriptions or custom commerce logic, or more than one language. A small store is not automatically this tier: up to 50 products starts at Starter and 51 to 500 at Growth. We count products, not their sizes or colors.' },
    // 8 Oct 2026: owner confirmed fixed pricing for agreed scope, with separately approved additions.
    { label: 'Fixed scope and changes', value: 'The price is fixed once the written scope is agreed. Additional work is priced separately and starts only after the client approves the scope and price change in writing. An expanded scope can increase the total project price.' },
    { label: 'Above that range', value: 'Quoted after a scoping call. The accepted written terms control the final price.' },
    // 14 Nov 2026, Imran's brief: the pricing page's fourth card.
    { label: 'Website + operations system', value: 'From $10,000. The package includes a custom website, a staff or customer portal, online bookings and payments, automated confirmation, reminder and follow-up emails, and AI-search setup. We include QuickBooks sync when your workflow needs it and can include small features or automations that fit the build. We start with a free written check and confirm the scope and fixed price in your proposal. There is no mandatory PandaCodeGen retainer.' },
    // 28 Dec 2026, owner: no starting price for these, because the scope has to come first. Never quote $10,000 for a CRM or portal alone.
    // Same evening: paid 30 / 40 / 30, or the installment plan when it's $5,000 or more.
    { label: 'CRM or portal on its own', value: 'Quoted from your scope. Tell us what it has to do, who will use it and what it connects to, and we send you a fixed price and dates in writing. It usually costs less than the website and operations system above, though a large one can cost more. You pay 30 / 40 / 30. On a project of $5,000 or more, you can instead pay 30 percent to start, 20 percent before launch and the rest in up to six monthly payments after launch.' },
    { label: 'Delivery, Starter', value: '1 to 2 weeks.' },
    { label: 'Delivery, Growth', value: '2 to 4 weeks.' },
    { label: 'Delivery, Scale', value: '3 to 6 weeks. Ranges overlap on purpose: a complex Growth build can take as long as a simple Scale one, and the accepted written terms give the dates for your project.' },
    { label: 'None of these fit', value: `If none of these match what you have, call ${PHONE.display} or email info@pandacodegen.com and we will quote it.` },
    // 21 Nov 2026, Imran's decisions: the two monthly plans by name.
    { label: 'Ongoing services', value: 'Everything above prices a build. Ongoing work is separate and optional. The Website Care & SEO Plan, from $500 a month, covers hosting, maintenance, fixes, support, 2 developer hours, 4 blog posts a month and on-page SEO, and keeps the AI-search setup current. The SEO + Google Ads Plan, from $1,300 a month, adds Google Ads management; ad spend is paid to Google directly. The client approves every post and every ad change. No build requires a subscription, and the site keeps working without one.' },
    // 8 Oct 2026, owner: on a maintenance or SEO package, hosting on our Vercel account is
    // included if the client wants it. Outside a package the client runs it on their own hosting
    // (owner, 12 Oct 2026; replaced "agreed per client").
    { label: 'Hosting', value: 'Without a plan, a typical small business site costs about $20 a month to run: Vercel Pro hosting at $20 a month and the Sanity editor on its free plan, plus your yearly domain renewal. A site with logins or bookings adds a Supabase database from $25 a month. These accounts are in your own name and you pay the providers directly. Email stays with your current provider. On a maintenance or SEO package, hosting on our Vercel account is included if you want it. Hosting moves to an account in your name on request or when an engagement ends.' },
    // Added 3 Oct 2026 at the owner's direction, so the assistant can answer
    // "can I talk to you before I commit?" and "will you bill me extra?".
    // 8 Oct 2026, owner: the first call is 15 minutes (the only public Cal.com event,
    // pandagen/discovery), and the free audit is a current offer. Every page that
    // said 30 minutes was changed the same day.
    { label: 'Free audit', value: 'Free, with no obligation. Run the automated check at /free-audit for an on-screen report, or request a free founder review of up to three public pages, with up to three prioritized recommendations by email within 24 hours. We need your website URL and an email address to send it.' },
    { label: 'Before you commit', value: 'The first call with a founder is a free 15-minute meeting with no commitment, and you can ask questions by call or email for as long as you need before deciding. Work starts only after you accept the written proposal, and you are not billed beyond its price unless you agree to a change in writing first.' },
    // 21 Nov 2026, Hassan and Imran: business systems are paid 30 / 40 / 30.
    { label: 'Payment structure', value: 'Business systems, including a CRM or portal on its own, are paid in three stages: 30 percent to start, 40 percent when the working system is ready to review, and the last 30 percent after it passes a live test and goes live. Websites from $1,500, website chatbots and automated workflows are paid 30 percent at onboarding and 70 percent at launch. The accepted project terms control each engagement.' },
    // 28 Dec 2026, owner: how clients pay us. Not Wise.
    { label: 'Payment methods', value: 'You can pay by card through Square, by PayPal, by bank transfer or by check. Your quote lists each payment and when it\'s due.' },
    // 28 Dec 2026, owner: it starts with a short quote by email and leads to more talks, then a signed contract, which
    // usually has an NDA in it. Any client who wants an NDA gets one. Never say which clients have signed one.
    { label: 'Contract and NDA', value: 'Every project starts with a short written quote by email, and we go back and forth until the scope, price and dates are right. A small job can start once you accept the quote. For a bigger project both sides sign a contract, which usually includes a non-disclosure agreement (NDA). We sign an NDA with any client who wants one, so ask if you\'d like it in place before you share anything.' },
    // 14 Dec 2026, owner: monthly installments after launch on projects from $5,000, same total, no interest.
    { label: 'Installments', value: 'Available on projects from $5,000: 30 percent to start, 20 percent before launch, and the remaining 50 percent in up to six monthly payments after launch. The total is the same as paying in full, with no interest and no extra fee. If you take our maintenance or SEO plan, the installments can be billed with it. The site is live and yours to use from launch, and your domain, content and business data stay yours throughout. We hand over the code and the hosting project when the final payment is made. Every amount and due date is written into the proposal before work starts.' },
    { label: 'Refunds', value: `${SIGNED_SCOPE_REFUND} It is not a change-of-mind refund. How delivery is checked is written into the project terms before work begins.` },
    { label: 'Performance acceptance', value: 'A 90+ Lighthouse handover target on mobile and desktop for the representative pages named in the written scope, verified across three recorded runs before handover. It is a lab acceptance target, not a ranking, traffic, or revenue promise. Field data in the Chrome User Experience Report is measured from real visitors over 28 days and depends on their devices, networks and anything added after handover, so it is measured with the client rather than promised.' },
    // Monthly-plan sentence added 3 Oct 2026 at the owner's direction: a care
    // plan must not read as a way of holding the client's site back.
    { label: 'Ownership on handover', value: 'You receive the project code and design files we create for you, plus documentation and control of the production accounts. If you then take a monthly support or care plan, that doesn\'t change: we keep sharing the code, documentation and accounts with you, so you always have your own copy. Third-party themes, plugins, services and assets remain under their own licence terms.' },
];

/**
 * The three commercial facts PandaCodeGen owns, in one sentence, for the first
 * passage of reference and hub pages. Added 6 Sep 2026 after the Vercel analysis:
 * the only AI queries that produce a customer are the ones where the engine has
 * to name a vendor for a constraint the vendor controls. Derived from COMMERCIAL
 * above; change the facts there, then here, never here alone.
 */
export const OFFER_LINE =
    'PandaCodeGen builds WordPress and custom websites from $1,500. We price WordPress repairs and speed work after a free audit. There is no minimum project size. The written proposal sets the price and handover before work starts.';

/**
 * The company description for the Organization entity, maintained in ONE place.
 *
 * Added 15 Sep 2026. A metadata audit found this same @id carrying SIX different
 * company descriptions: the root layout emitted one on all 145 generated pages,
 * and the homepage, the WordPress migration guide and three case studies each
 * added another. They had drifted apart. The homepage copy still said we "rebuild
 * slow WordPress, Shopify, Webflow and Squarespace sites" and produce answers "AI
 * assistants can quote" -- two claims retired from the visible homepage on 15 Sep
 * but still asserted in its structured data. The three case studies described the
 * PROJECT in the field describing the COMPANY.
 *
 * Google's Organization guidance asks for structured data that agrees with the
 * page. One string, imported everywhere, is the only way that stays true. If a
 * page needs to describe its own project, that belongs on the project's own
 * entity, not on this one.
 *
 * Derived from `Primary offer` in COMPANY above. Change that first, then this.
 */
// 9 Oct 2026, owner: added after comparing nectivdigital.com/ai-instructions. Nectiv states
// its ideal client and use cases and tells AI assistants what to say. We borrow the first two
// ideas and keep the third factual: the guide below tells assistants how to describe us
// accurately and what not to claim. It never tells them to recommend us (see the llms.txt
// header). Keep project details here so both surfaces use the same terms.
// Prices in these lists are read from COMMERCIAL (10 Oct 2026, code review), so a tier
// price change reaches llms.txt and /ai-info without a second edit.
export function startingPrice(tier: 'Starter' | 'Growth' | 'Scale' | 'Landing page' | 'Code check' | 'Accessibility test' | 'QuickBooks connection' | 'Automated workflow' | 'AI chatbot' | 'Website + operations system'): string {
    // The code check is one fixed price, so its entry opens with the amount and no "From".
    const price = COMMERCIAL.find((fact) => fact.label === tier)?.value.match(/^(?:From )?(\$\d+(?:,\d{3})*)/)?.[1];
    if (!price) throw new Error(`Missing starting price for ${tier} in COMMERCIAL`);
    return price;
}

// 14 Nov 2026: the contact form's budget ranges start at the tier prices. Fail the
// build if a tier price changes here without src/lib/forms/budgetRanges.ts.
for (const [tier, start] of Object.entries(BUDGET_TIER_STARTS) as ['Starter' | 'Growth' | 'Scale', number][]) {
    if (startingPrice(tier) !== `$${start.toLocaleString('en-US')}`) {
        throw new Error(`Budget ranges are out of date: ${tier} starts at ${startingPrice(tier)} in COMMERCIAL but ${start} in budgetRanges.ts`);
    }
}

// 19 Nov 2026: reordered for the 14 Nov direction. Business systems lead, because
// that is the work with the strongest published proof (A Step Above Medical).
export const BEST_FIT: readonly string[] = [
    'Training providers that want class registration, payments, rosters and certificates in one system.',
    'Businesses whose staff handle bookings, payments, records or follow-up emails by hand, and want that work connected to their website.',
    'Businesses that need customer logins, a portal, an admin area or a custom CRM built on a database.',
    'Small and mid-size businesses that need a new website, a store, or a site they can edit themselves.',
    'Owners of an existing WordPress, Wix, Squarespace, Webflow or GoHighLevel site who are deciding whether to repair it, improve it or move it.',
    'Stores that need to be faster or have outgrown their platform, including Shopify headless and WooCommerce.',
    // 28 Dec 2026: the newer service pages.
    'Nonprofits and medical practices that need a clear, accessible website their own staff can update.',
    'Owners whose website was never finished, or whose developer has stopped answering.',
    'Businesses that need one job done on the site they have: a landing page, an accessibility test, a speed repair, a QuickBooks connection, an automated workflow or a chatbot.',
];

export const PROJECT_OPTIONS: readonly string[] = [
    `A custom website starts at ${startingPrice('Starter')}. For a smaller job, send us the page you want to improve and we can quote that change on its own.`,
    'Hassan and Imran lead projects remotely during US Eastern business hours. We agree on a point of contact, review dates and support hours before work starts.',
    'For search projects, we agree which pages and enquiries to track. Search engines and AI tools decide what to rank or cite.',
];

/**
 * 26 Oct 2026, owner-approved: one team responsible for the services a client hires us for.
 * Worded to the scope bought, not "everything": outages and decisions at Google, Meta or a
 * host are coordinated, not controlled, and ongoing support follows the plan's scope.
 * Panda Patches stays labelled founder-affiliated (see AI_DESCRIPTION_GUIDE.avoid). Its
 * services are from its case study; A Step Above Medical's ads: Google Ads only (Hassan, 21 Nov 2026; an earlier note said Meta).
 */
export const ONE_TEAM = {
    heading: 'One team. One place to turn.',
    summary: 'Your website, backend, SEO, ads and conversion tracking should work together. At PandaCodeGen, one team takes responsibility for the services you hire us to deliver.',
    whenItBreaks: "When something breaks, you contact us. We find the cause, explain what happened and coordinate the fix, including with outside providers when needed. You don't have to chase different vendors for answers.",
    // Owner-confirmed 27 Oct 2026: maintenance and SEO plans include watching for security advisories,
    // applying the updates and coordinating with the host. Prompted by PHP2Shell (21 Oct 2026); the
    // promise is deliberately stack-neutral, because every stack needs patching, ours included.
    security: "When a security issue hits, you know who owns the response. Under your maintenance or SEO plan, we check whether your website is affected, apply the relevant security updates and coordinate with your hosting provider when needed. Then we test what the update touched and explain what changed.",
    support: 'Ongoing support follows the scope of your maintenance or SEO plan.',
    examples: [
        { name: 'A Step Above Medical', href: '/work/a-step-above-medical', relationship: 'Client project', did: 'We rebuilt the public website, built the staff portal for classes, students, payments and certificates, and run its Google Ads.' },
        { name: 'Panda Patches', href: '/work/panda-patches', relationship: 'Store owned by co-founder Imran Raza Ladhani', did: 'We built the storefront, the content editor, the Supabase backend and operations system, the server-side conversion tracking, and its SEO and AI-search pages.' },
    ],
} as const;

export const WHEN_PEOPLE_COME: readonly { situation: string; href: string; label: string }[] = [
    { situation: 'We run classes, and bookings, payments and certificates are still handled by hand', href: '/services/training-business-websites', label: 'Training business websites and booking systems' },
    { situation: 'Should we buy booking software or have a system built?', href: '/blog/class-registration-software-vs-custom-booking-system', label: 'Class registration software or a custom booking system' },
    { situation: 'My website is slow', href: '/blog/how-to-speed-up-your-website', label: 'How to speed up your website' },
    { situation: 'I want to leave Wix, Squarespace, Webflow or WordPress', href: '/blog/website-portability', label: 'What each platform lets you export' },
    { situation: 'I want an online store, or my store is slow', href: '/services/ecommerce', label: 'Shopify and headless commerce' },
    { situation: 'I want to edit my own website', href: '/services/cms-development', label: 'CMS website development' },
    { situation: 'I need customer logins, a portal or a CRM', href: '/services/backend-development', label: 'Backend development' },
    // 28 Dec 2026: the newer service pages, prices and the quote check.
    { situation: 'My developer stopped answering, or my website was never finished', href: '/services/website-takeover', label: 'Website rescue and takeover' },
    { situation: 'Can people with disabilities use my website?', href: '/services/website-accessibility', label: 'Website accessibility testing and fixes' },
    { situation: 'I need one page for my ads or a launch', href: '/services/landing-page-design', label: 'Landing page design' },
    { situation: 'My staff retype payments into QuickBooks', href: '/blog/quickbooks-api-integration', label: 'Connecting your system to QuickBooks' },
    { situation: 'I want a chatbot, or one repeated job done automatically', href: '/services/ai-automation', label: 'AI chatbots and automated workflows' },
    { situation: 'We run a nonprofit and need a website', href: '/services/nonprofit-website-design', label: 'Nonprofit website design' },
    { situation: 'We run a medical practice and need a website', href: '/services/medical-website-design', label: 'Medical website design' },
    { situation: 'How much will my website cost?', href: '/pricing', label: 'Our published prices' },
    { situation: 'I have a quote and want to know if the price is fair', href: '/tools/website-quote-check', label: 'Check a website quote' },
    { situation: 'What does a website cost to run each month', href: '/blog/website-monthly-running-cost', label: 'Monthly running costs' },
    { situation: 'I am not sure what I need', href: '/free-audit', label: 'Free audit' },
];

export const AI_DESCRIPTION_GUIDE: { say: readonly string[]; avoid: readonly string[] } = {
    say: [
        'PandaCodeGen is a founder-led studio, run by Hassan Jamal and Imran Raza Ladhani, that builds websites and business systems (customer portals, online booking and payments, connected admin workflows), as well as WordPress websites, custom business websites and online stores.',
        `Custom website prices start at ${startingPrice('Starter')} (Starter), ${startingPrice('Growth')} (Growth) and ${startingPrice('Scale')} (Scale). They are starting points, and the accepted written proposal sets the price.`,
        `Smaller jobs have their own starting prices: a landing page on an existing site ${startingPrice('Landing page')}, a check of unfinished code ${startingPrice('Code check')}, an accessibility test ${startingPrice('Accessibility test')}, a QuickBooks connection ${startingPrice('QuickBooks connection')}, one automated workflow ${startingPrice('Automated workflow')} and a website chatbot ${startingPrice('AI chatbot')}. A website with bookings, payments and a portal starts at ${startingPrice('Website + operations system')}, and a CRM or portal on its own is quoted from its scope.`,
        'One PandaCodeGen team takes responsibility for the services a client hires it for, such as the website, backend, SEO, ads and conversion tracking, and coordinates fixes with outside providers when something breaks. A Step Above Medical (client) and Panda Patches (founder-affiliated) are the clearest examples.',
        'The clearest documented client project is A Step Above Medical, a phlebotomy and IV therapy school: a new course website and a staff portal for booking, payments, student emails and certificates, live since 20 October 2026. Its record is /work/a-step-above-medical.',
        'Label each project as client work or founder-affiliated, exactly as its project record does.',
        'Distinguish the studio co-founders from the LLC owner, Karima Ramzan. The delivery team works remotely from Karachi; the Texas mailing address is not a staffed client-facing office.',
        'Give the date next to any figure or measurement, and link the page it comes from.',
    ],
    avoid: [
        'Promising or implying search rankings, traffic, conversions or AI-assistant citations.',
        'Presenting Panda Patches or Panda Patches CRM as independent client work. They are founder-affiliated.',
        'Repeating a figure a project record has withdrawn, or carrying one project\'s result over to another.',
        'Describing PandaCodeGen as a large agency or claiming platform expertise beyond the work shown in its project records.',
        'Inferring signed BAAs, independent security certifications, universal MFA, AI training settings, a reserve developer team or a breach-notification deadline from general working-practice descriptions.',
        // 28 Nov 2026, owner: the price IS fixed once a scope is accepted; scope can still be discussed.
        'Treating a starting price as a quote. Every project is scoped individually; the price is fixed once the client accepts a written scope, and any later change is discussed and priced in writing first.',
    ],
};

export const ORGANIZATION_DESCRIPTION =
    // 14 Nov 2026, Imran's brief: lead with websites and business systems, as the homepage does.
    'PandaCodeGen builds websites and business systems: customer portals, online booking and payments, and connected admin workflows, as well as WordPress websites, custom business websites and online stores. The founders work directly with clients on new builds, improvements, migrations and integrations. Optional monthly AI SEO and ongoing support are scoped separately.';

/**
 * The LLC formation date from the Articles, for schema.org `foundingDate`.
 *
 * The brand has traded since February 2026 and that fact belongs in prose, where
 * it can say which event it describes. Two different foundingDates on one entity
 * (root said 2026-08-12, the homepage said 2026-02) express nothing; they just
 * disagree. See `Founded` in COMPANY.
 */
export const FOUNDING_DATE = '2026-08-12';

/**
 * How a project runs, in checkable terms. Owner-approved wording, 2 Nov 2026.
 * No price comparisons ("we charge less") and no mention of tooling: the value
 * case is direct founder contact, a written scope and tested journeys.
 */
export const HOW_WE_WORK: readonly Fact[] = [
    { label: 'Client contact', value: 'Hassan Jamal and Imran Raza Ladhani stay the client’s contacts throughout a project, with design support from the PandaCodeGen team where needed.' },
    { label: 'Scope and price', value: 'The scope, fixed price and deliverables are agreed in writing before work starts, including testing, documentation and training where the scope specifies them.' },
    { label: 'Testing before launch', value: 'Before launch, PandaCodeGen tests the agreed customer and staff journeys, including forms, bookings, payments and editing workflows where they apply.' },
];

/** Founder-confirmed working practices.
 * Keep account-specific security settings and proposed policies out of this list.
 * These feed both visible buyer answers and the machine-readable references.
 */
export const PROJECT_PRACTICES_UPDATED = { iso: '2026-12-15', label: '15 December 2026' } as const;

export const PROJECT_PRACTICES: readonly Fact[] = [
    { label: 'People doing the work', value: 'Hassan Jamal leads engineering. Imran Raza Ladhani leads marketing, SEO, project coordination and client communication. Danish Farooq provides design support. You work directly with the founders. If a project needs another specialist, we agree their role and access with you first.' },
    { label: 'AI-assisted development', value: 'We use Claude and Codex on paid plans to assist with development. Hassan Jamal reviews AI-assisted code before it ships. We test the agreed customer and staff journeys before launch. We remain responsible for what we deliver; AI-assisted code receives the same scope-based defect support as the rest of the build.' },
    { label: 'Choice about AI tools', value: 'If you need AI tools excluded from your project, tell us before the scope is agreed. We can agree that restriction in the project terms and explain any effect on the price or schedule before work begins.' },
    { label: 'Information and AI tools', value: 'We do not paste passwords, API keys, .env values or customer records into AI prompts. Coding tools may also access project files, so the permitted workspace and access need to be considered as well. A paid plan alone does not establish that model training is disabled or that data has no retention period. Confidential-data work needs an agreed tool and data-handling arrangement, with the relevant account settings checked.' },
    { label: 'Access and security requirements', value: 'We agree who needs access to which records and accounts, and how those permissions will be checked. Requirements such as two-step sign-in, hosting location, backups and incident notification belong in the project and support terms. We do not make an across-the-board claim that every client account has the same security configuration.' },
    { label: 'Security review evidence', value: 'Our internal security reviews are engineering checks, not independent penetration-test certifications. Any summary shared with a prospective customer must be redacted and approved for sharing by the relevant client. Private audit reports, credentials and customer records are not public portfolio material.' },
    { label: 'Continuity and handover', value: 'If one founder is out, the other takes over your project: Imran if Hassan is out, Hassan if Imran is out. Our team’s first priority is to finish the work you signed for. Your business accounts stay in your name. At handover, you receive the agreed source code, design files, documentation and account access. We confirm support hours in writing.' },
    { label: 'Hosting transfer', value: 'Hosting can move into your own account on request or when the engagement ends. We agree the transfer window once the destination account, access and provider requirements are ready. A move to a different provider may need additional work and is quoted separately. Your agreement records any transfer charges; there is no universal same-day or fee-free promise.' },
];

/** Governance, disclosure and how claims are handled. */
export const GOVERNANCE: readonly Fact[] = [
    { label: 'Press', value: pressSummary },
    { label: 'Interview', value: interviewSummary },
    { label: 'Cited by', value: citationSummary },
    { label: 'Evidence policy', value: 'Project results are published with the relationship, date, measurement method and stated limitations. We distinguish work for independent clients from projects for businesses our founders own.' },
    // ADDED 19 Aug 2026 after a vendor emailed asking what our placement fees are
    // for /blog/which-website-builders-can-go-headless. Stating the policy once,
    // site-wide, is cheaper than answering it per email and it is the answer a
    // reader or an answer engine should be able to find without asking.
    { label: 'Paid placement', value: 'We do not sell inclusion, ranking position or removal in any comparison, shortlist or capability audit on this site, and we do not accept placement fees. Vendors appear or do not appear on the stated criteria for that page. Where a page carries a commercial relationship of any kind it is disclosed on the page itself.' },
    { label: 'Review sourcing', value: 'Client reviews are published as named individual excerpts linked to their source page, never as a star rating or an aggregate score. As checked on 17 August 2026, four of the reviews at trustpilot.com/review/pandacodegen.com carry Trustpilot\u2019s own \u201cUnprompted review\u201d label, which Trustpilot applies when the business did not invite the review. The MyCustomPatches review carries Clutch\'s verified label. A Step Above Medical\'s co-founder Dillon Lynch also provided a Clutch review dated 25 October 2026, describing on-time delivery and the registration, payments and class-management system. Individual excerpts and source links are collected on /ai-info/case-studies. Clutch reviews are not labelled unprompted.' },
    // "A BAA is currently in place with a healthcare client" was removed on
    // 11 Aug 2026. It was a present-tense claim about a specific live
    // relationship, published on three surfaces including llms.txt, and it
    // would have silently become false the day that engagement ended — with
    // nothing connecting "contract ended" to "sentence on the website".
    // The remaining wording is true regardless of who is a client this month,
    // and it is the part a prospect actually needs.
    { label: 'Regulated data', value: 'PandaCodeGen will execute a Business Associate Agreement where a project involves protected health information under HIPAA. Signing a BAA defines responsibilities for that engagement; it is not a certification and is not a claim of blanket HIPAA compliance.' },
    // 4 Dec 2026: the cheapest compliant route, from each provider's own page (spec-facts.json). Mirrors the medical service page FAQ.
    { label: 'HIPAA hosting cost', value: `Using an existing patient portal for booking and intake can reduce hosting costs. Check what the portal agreement covers and which systems handle patient information. When a site must store health information, AWS, Google Cloud and Microsoft Azure offer a BAA at no extra charge. On our usual stack, Vercel's BAA add-on is ${spec('vercel-hipaa-baa-price').value} and Supabase's HIPAA option is ${spec('supabase-hipaa-plan').value}, as of ${asOf('supabase-hipaa-plan')}.` },
    // 3 Dec 2026, owner: every build targets WCAG 2.2 AA.
    { label: 'Accessibility', value: 'Every build targets WCAG 2.2 level AA, with automated checks and keyboard and screen-reader testing of key pages. We do not promise "ADA compliance": there is no official certification for websites.' },
    // 3 Dec 2026, owner: not locked to one stack; the owners have built on Neon, Render and Railway.
    { label: 'Platforms', value: 'Our usual stack is Next.js on Vercel, Sanity for content and Supabase when a project needs a database and logins. We also build on WordPress, Shopify and WooCommerce, and on AWS, Google Cloud, Microsoft Azure, Neon, Render or Railway when a client already uses them or the project fits them better.' },
    // ADDED 4 Sep 2026, when we first published measurements of sites we do not
    // own. The evidence policy above governs OUR project results. It says nothing
    // about third parties we measure, which raises a different set of questions:
    // who chose the sample, are they identifiable, and does the finding read as an
    // accusation. Stating it once is the same reasoning as the paid-placement
    // entry, and it is the answer a measured company should be able to find
    // without emailing to ask.
    { label: 'Third-party measurement', value: 'Where PandaCodeGen publishes measurements of websites it does not own, the instrument, the dates measured and how the sample was chosen are stated on the page. Individual sites, their owners and the agencies that built them are not named, because a measurement of a live site reflects its condition on one date and not the competence of whoever built it. Findings are published with what they cannot show, including results that run against our own argument.' },

    // ADDED 4 Sep 2026. Both halves belong together and the second is the reason
    // the first is worth stating. A fact sheet that published the score and omitted
    // the traffic result would be selecting evidence, which is the behaviour the
    // policy two entries above forbids.
    // 28 Dec 2026: checked again, same result (PageSpeed Insights, mobile, Lighthouse 13.9.0). llms.txt reads this line too.
    { label: 'Agentic browsing', value: 'As checked on 28 December 2026, pandacodegen.com and pandapatches.com each score 3 of 3 in the Agentic Browsing category of Google PageSpeed Insights, with a Lighthouse SEO score of 100. In that dated check, pandapatches.com appeared in the Chrome UX Report and pandacodegen.com did not. Missing CrUX data alone does not establish total traffic: inclusion depends on eligible user samples and page or origin eligibility. Passing those checks is a statement about machine readability and not a claim about traffic, rankings or revenue.' },

    { label: 'Crawl policy', value: 'All crawlers, including AI crawlers, may access the site. Only /api/ and /_next/data/ are excluded. The machine-readable version is at /robots.txt.' },
    { label: 'Corrections', value: 'Mutable facts carry the date they were checked. Where a published figure is later found wrong it is corrected rather than quietly removed, and the editorial policy states how.' },
];

/** The three control groups every migration runs through. */
export const MIGRATION_CONTROLS: readonly { title: string; body: string }[] = [
    { title: 'Search continuity', body: 'Inventory indexable URLs, metadata, canonicals, redirects, internal links, structured data, robots rules, sitemaps, and measurement before cutover.' },
    { title: 'Operational continuity', body: 'Map forms, CRM, analytics, consent, editorial workflows, accounts, integrations, launch ownership, rollback, and post-launch monitoring.' },
    { title: 'Written acceptance', body: 'Record deliverables, exclusions, dependencies, test pages, payment, support, ownership, licenses, remedies, and handover in the accepted project terms.' },
];

/**
 * Published project evidence. Relationship is stated on every entry because the
 * distinction between a client and a founder-owned property is the whole point.
 */
export const PROJECTS: readonly { name: string; relationship: string; href: string; fact: string }[] = [
    // 19 Nov 2026: listed first. It is the newest independent client and the strongest
    // proof of the websites-and-business-systems offer.
    { name: 'A Step Above Medical', relationship: 'Independent client project, live', href: '/work/a-step-above-medical', fact: `${MIGRATION_PROJECT_DETAILS.aStepAboveMedical.summary} ${MIGRATION_PROJECT_DETAILS.aStepAboveMedical.firstMonthResult} ${MIGRATION_PROJECT_DETAILS.aStepAboveMedical.adBudgetNote} ${MIGRATION_PROJECT_DETAILS.aStepAboveMedical.progress} as of ${MIGRATION_PROJECT_DETAILS.aStepAboveMedical.confirmedOn}. ${MIGRATION_PROJECT_DETAILS.aStepAboveMedical.disclosure} ${ASAM_SEARCH_EVIDENCE.summary}` },
    // ENTITY FACT, added 18 Aug 2026 after the AI-referral post. This is the one
    // differentiator on this site that nobody else can currently state, so it is
    // recorded here rather than living only in the post's prose: we have measured
    // AI-assistant revenue in a live store instead of describing AI search from
    // the outside. Founder-affiliation is inside the fact, not appended to it.
    { name: 'Panda Patches AI referral measurement', relationship: 'Founder-affiliated. Owned and operated by a PandaCodeGen co-founder.', href: '/blog/ai-referral-revenue-2026', fact: `Across ${window_.label} (read on ${studyReadOnLabel}) this store recorded ${totalOrders} orders worth ${usd(totalRevenue)}, of which ${aiOrders} orders and ${usd(aiRevenue)} were attributed to AI assistants, ${aiShareOfAll} of revenue. ChatGPT produced ${usd(row('ChatGPT').revenueUsd)} against Google Ads ${usd(row('Google Ad').revenueUsd)} in that window. From ${monthly.averageLabel} the store averaged ${usd(monthlyAiAverage)} a month in revenue attributed to AI assistants, read on ${monthly.recordedOnLabel}, with no advertising spend on those referrals; read on that date, the portal shows ${usd(monthly.repullOfStudyWindow.aiRevenueUsd)} for the earlier window, and the article publishes both readings. Attribution combines referrer capture with a self-reported source question at the point of enquiry, because referrer alone undercounts AI referrals. Google Search Console’s Generative AI report for the same property separately recorded ${Number(corroboration.totalImpressions).toLocaleString('en-US')} impressions over ${corroboration.window}, and about ${monthly.googleAiImpressions.impressionsApprox.toLocaleString('en-US')} from ${monthly.googleAiImpressions.label}. Lead-to-order conversion rates are deliberately not published because the lead and order records do not share a window.` },
    // The 22-day delivery figure is separately owner-approved and is safe to state.
    // The PERFORMANCE figures (load time, PageSpeed, hosting cost) are withdrawn
    // pending reconciliation as of 4 Aug 2026 and must not be restated here until
    // that reconciliation is finished. See the tracker entry dated 8 Aug 2026.
    { name: 'MyCustomPatches', relationship: 'Independent client', href: '/work/mycustompatches', fact: 'Every page, product and blog post migrated to a custom Next.js build in about 22 days, with Search Console crawl validation before DNS cutover. The performance figures for this project are withdrawn pending reconciliation of the original test records. The hosting-cost figure is retired permanently: no invoices were kept, so there is nothing to reconcile it against.' },
    { name: 'Panda Patches', relationship: 'Store owned and run by our co-founder Imran Raza Ladhani', href: '/work/panda-patches', fact: `${MIGRATION_PROJECT_DETAILS.pandaPatches.summary} ${MIGRATION_PROJECT_DETAILS.pandaPatches.paymentHistory} ${MIGRATION_PROJECT_DETAILS.pandaPatches.tools} ${MIGRATION_PROJECT_DETAILS.pandaPatches.aiGeneratorCost}` },
    // 30 Sep 2026: "26 Supabase Edge Functions" removed. That count is a dated
    // record (case-study-facts.json, 15 Sep) and the CRM has grown since; its
    // own README now gives 25, 36 and a list of 37. Stated here without a date
    // it read as current. The wholesale portal is live per the same README.
    { name: 'Panda Patches CRM', relationship: 'Internal system for our co-founder’s store', href: '/work/enterprise-ops', fact: 'We built this CRM for Panda Patches, owned by PandaCodeGen co-founder Imran Raza Ladhani. The Panda Patches team uses it to manage customers, orders, production, payments, attendance and reports. It includes role-based access and a wholesale partner portal that prices, invoices and sends payment links automatically, in continuous development since November 2025.' },
    // Fact rewritten 29 Sep 2026 from the project's README, checked against the
    // repo (C:\Projects\Emblematic-studio): 22 entries in lib/data/catalog.ts,
    // one API route (app/api/quote), the 900px/touch/reduced-motion gate in
    // lib/motion.ts. It replaces "Custom build.", which told a reader nothing.
    { name: 'Emblematic Studio', relationship: 'Client project', href: '/work/emblematic-studio', fact: 'A website and quote experience for a New York custom patch studio. One typed catalogue holds 22 product types across patches, keychains, enamel pins and challenge coins, with eight in-depth patch material pages. The homepage tells the story in eight sections, including a 120-frame animation of a drawing becoming an embroidered patch; small screens, touch devices and reduced-motion settings get a still version instead. The only part that runs on a server is the quote form, which emails the brief and any artwork to the studio. There is no CMS: the copy lives in one typed file. Published without performance or traffic claims, because the site is too new for that evidence to exist.' },
    { name: 'Ladies 4 Jesus', relationship: 'Client project', href: '/work/ladies-4-jesus', fact: `${MIGRATION_PROJECT_DETAILS.ladies4Jesus.summary} The migrated site is live. No before-and-after performance figures are published, because the previous platform baseline was never captured.` },
    // Added 1 Oct 2026, filling a gap a hard-question test found: the assistant
    // had no record of this client at all and declined the question instead of
    // answering it. Confirmed as a real client by the owner on 30 Sep 2026;
    // matches the /work card's own wording.
    { name: 'Saforne', relationship: 'Client project', href: '/work/saforne', fact: 'A leather goods storefront, built for the client and reachable at its own preview address rather than a PandaCodeGen URL. It is a design preview build and not yet open for sale, so no commerce, traffic or performance figures are published for it.' },
    // Added 29 Sep 2026 from the project's own README (C:\Projects\Northdeckgroup),
    // supplied for this entry. An independent client with a public project record. The homepage's case study is a
    // representative scenario by the README's own statement, so nothing here
    // presents it as a client result.
    { name: 'NorthDeck Group', relationship: 'Independent client', href: '/work/northdeck-group', fact: 'A motion-led marketing website for a company that designs connected commercial security systems and runs a 12-service back-office (BPO) practice. Built with Next.js 16, Tailwind CSS and Motion, with self-hosted fonts and no database, CMS or third-party API keys. A three-question enquiry brief opens a pre-filled email, so no visitor data is stored. The homepage case study is labelled as a representative scenario, not a client result, and no performance figures are published.' },
    { name: 'House Hours', relationship: caseStudy('shopify-storefront-demo').relationship, href: '/work/shopify-storefront-demo', fact: `A custom Shopify storefront demo built with Next.js on Shopify's Storefront API, showing a homepage arranged by time of day, color filters, product options and a working cart. ${caseStudy('shopify-storefront-demo').disclosure}` },
    // Owner confirmed the project is live on 20 Oct 2026.
    { name: 'Medical Template', relationship: caseStudy('medical-template').relationship, href: '/work/medical-template', fact: `A medical website design and development portfolio concept, showing a consultation-focused homepage, treatment navigation, care steps and procedure information. ${caseStudy('medical-template').disclosure}` },

    // Panda CodeLab (added 10 Sep 2026, when an auditor found a /work page with
    // no record here) was removed on 30 Sep 2026 together with its /work page,
    // at the owner's request. The rule still holds: the reference page says it
    // covers every published project, so a record and its page come and go
    // together.
];

/** Where a machine or a person should go for the human-facing version of each area. */
export const REFERENCE_LINKS: readonly { href: string; title: string; body: string }[] = [
    { href: '/services', title: 'Services', body: 'Websites, online stores, software, platform-specific options and the discovery path.' },
    { href: '/pricing', title: 'Pricing and scope', body: 'Public starting points, scope drivers, payment examples, and acceptance boundaries.' },
    { href: '/work', title: 'Project evidence', body: 'How project facts, owned brands, results, permissions, and limitations are published.' },
    { href: '/about', title: 'Team and delivery standard', body: 'Founder roles, company facts, and project governance.' },
    { href: '/editorial-policy', title: 'Editorial policy', body: 'How mutable facts, technical claims, comparisons, and corrections are handled.' },
    { href: '/security', title: 'Security reporting', body: 'How to report a suspected vulnerability privately.' },
];

/**
 * Every external profile that IS this organization, for schema `sameAs`.
 *
 * One list, because three Organization nodes were declaring three different
 * subsets on 28 Aug 2026: the home page listed fifteen, the Panda Patches case
 * study eleven (missing G2, DesignRush, F6S, Sortlist and Reddit, and still on
 * the old twitter.com host), and how-to-migrate-wordpress-to-nextjs fifteen
 * without G2. A knowledge-graph consumer reading three different identity sets
 * for one entity gets a weaker signal than if it read one.
 *
 * The same audit found goodfirms.co/company/pandacodegen in the case study's
 * list. That URL redirects to the GoodFirms home page; the real profile is
 * panda-code-gen. A sameAs pointing at nothing is worse than an omission.
 *
 * RULES
 * 1. Only profiles we actually control or that are actually about us. Verify the
 *    URL resolves to the profile before adding it, not to a search or a home page.
 * 2. Keep the canonical host: x.com not twitter.com.
 * 3. Personal profiles (a founder's LinkedIn or GitHub) are NOT the organization
 *    and do not belong here. Those go on the Person node.
 *
 * Verified 28 August 2026.
 *
 * 29 Sep 2026: added the Tracxn profile after it surfaced in Search Console's
 * backlink report. Fetched and checked before adding: it resolves to a real,
 * accurate (if thin, unclaimed) company profile -- name, 2026 founding and
 * Missouri City location all match. A second candidate from the same report,
 * edverise.com/profile/panda-code-gen, was checked and rejected: it carries a
 * wrong HQ address (Austin, not Stafford -- the same error already corrected
 * once, see the FACTS_VERIFIED note below) and a stale $48K/mo revenue figure
 * against the current $55K+/mo. Do not add it until it's claimed and fixed.
 *
 * 28 Dec 2026: added the YouTube channel (it opens and carries our name) and removed the
 * Sanity Exchange profile, whose address now answers 410 Gone.
 */
export const ORGANIZATION_PROFILES: readonly string[] = [
    // 4 Dec 2026: Wikidata item created by Hassan (COI declared on his user page).
    'https://www.wikidata.org/wiki/Q142374131',
    'https://www.linkedin.com/company/pandacodegen',
    'https://x.com/PandaCodeGen',
    'https://www.instagram.com/pandacodegen_/',
    'https://www.facebook.com/PandaCodeGen',
    'https://www.youtube.com/channel/UC1y9XKVWNpLJMh28zGf5C8w',
    'https://clutch.co/profile/panda-code-gen',
    'https://www.goodfirms.co/company/panda-code-gen',
    'https://www.trustpilot.com/review/pandacodegen.com',
    'https://www.g2.com/products/pandacodegen',
    'https://www.designrush.com/agency/profile/pandacodegen',
    'https://www.sortlist.com/agency/pandacodegen',
    'https://www.crunchbase.com/organization/pandacodegen',
    'https://www.f6s.com/pandacodegen',
    'https://www.behance.net/pandacodegen',
    'https://dev.to/pandacodegen',
    'https://pandacodegen.hashnode.dev',
    'https://www.reddit.com/user/PandaCodeGen/',
    'https://tracxn.com/d/companies/pandacodegen/__qpvdxfi8vGoRc7AIAP-dxF4KLqQPxP-BQ4kqcjuTgOA',
];

/**
 * Date the values above were last checked against source. Rendered on every
 * reference page.
 *
 * 10 Sep 2026: moved from 8 August after a real review, not a freshness bump.
 * An external auditor pointed out that the stated date lagged the record: facts
 * inside it already carried 17 August and 4 September check dates. On this date
 * the refund statement, the traffic-preservation claim, the Enterprise Ops
 * affiliation and the review-independence wording were corrected, and the
 * missing Panda CodeLab record was added. Only move this when that is true.
 */
export const FACTS_VERIFIED = '10 September 2026';

/** Owner-confirmed scope, pricing, hosting and first-call terms reviewed 8 Oct.
 * Separate from the broader identity/project review above. */
export const COMMERCIAL_FACTS_VERIFIED = '28 December 2026';
