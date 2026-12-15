import type { ServicePreview } from "./service-data";
import { COMMERCIAL, POST_LAUNCH_SUPPORT_SUMMARY, startingPrice } from "@/data/company-facts";
import { MIGRATION_PROJECT_DETAILS } from "@/data/migration-projects";
import { asOf, spec } from "@/data/spec-facts";

// 12 Oct 2026, owner: two hiring pages the Search Console check found missing.
// "small business website design" (about 3,600 US searches a month, owner-supplied seodata
// estimate) and "medical website design" (about 1,300) had no page aimed at them. Both show
// the Next.js + Sanity + Supabase stack, with A Step Above Medical as the medical example.
// ASAM is a medical TRAINING provider, confirmed live on 20 Oct 2026: never describe it as
// patient-care software or a source of measured results. Its website does not handle patient
// health information and was not built as a HIPAA project. Owner, 12 Oct 2026: we take on HIPAA
// projects and sign a BAA when a client needs it; provider BAA facts are in spec-facts.json.
// Prices, delivery times and support come from company-facts, not typed copy.

const fact = (label: string) => {
  const found = COMMERCIAL.find((item) => item.label === label)?.value;
  if (!found) throw new Error(`Missing COMMERCIAL fact: ${label}`);
  return found;
};
const tier = (label: "Starter" | "Growth" | "Scale") => fact(label).replace(/^From \$[\d,]+\.\s*/, "");
const asam = MIGRATION_PROJECT_DETAILS.aStepAboveMedical;
const vercelPro = spec("vercel-pro-price");
const sanityFree = spec("sanity-free-plan");
const supabasePro = spec("supabase-pro-price");
const vercelBaa = spec("vercel-hipaa-baa");
const supabaseBaa = spec("supabase-hipaa-baa");
const vercelBaaPrice = spec("vercel-hipaa-baa-price");
const supabaseHipaaPlan = spec("supabase-hipaa-plan");
const awsBaa = spec("aws-hipaa-baa");

const stackCosts: ServicePreview["costs"] = {
  title: "What the stack costs to run.",
  lines: [
    ["Hosting", `Vercel Pro, ${vercelPro.value}`],
    ["Content editor", `Sanity Free, ${sanityFree.value} for most small teams`],
    ["Database and logins, only if you need them", `Supabase Pro, ${supabasePro.value}`],
    ["Domain", "Paid yearly to your registrar, in your name"],
  ],
  note: `Published prices as of ${asOf("vercel-pro-price")}. On our maintenance or SEO package, hosting is included if you want it.`,
  links: [{ label: "Every monthly bill, line by line", href: "/blog/website-monthly-running-cost" }],
};

export const audienceServices: ServicePreview[] = [
  {
    slug: "small-business-website-design", name: "Small business websites", category: "Small business website design",
    title: "Small business website design.", accent: "Built with the founders.",
    lead: `Web design services for small businesses that need more calls, bookings and enquiries, at a price fixed in writing before work starts. Websites start at ${startingPrice("Starter")}. A website with booking, payments and automatic emails starts at $10,000. Moving off Wix, Squarespace or WordPress? Addresses that change get a redirect, so your links and search listings keep working. You work directly with Hassan and Imran. Every build includes the AI-search setup: answer-first pages, structured data and an llms.txt file for AI tools.`,
    image: "/work/ladies-4-jesus-hero.png", imageAlt: "Ladies 4 Jesus website homepage, a client site built by PandaCodeGen", imageCaption: "Client website / Ladies 4 Jesus / Moved from WordPress",
    problemTitle: "What does your website need to do?", problemIntro: "Most small business websites have a few jobs: explain what you do, show proof and make it easy to call, book or enquire. We plan those first, then the pages. If you already have a site, we start with what it does well and what has to move.",
    checks: [
      ["Pages", "Home, services, about, contact and any page people need before they buy. We agree the list and who writes the words."],
      ["Enquiries", "Forms, calls, bookings or quote requests, tested from the website to your inbox before launch."],
      ["Editing", "The text, images and business details you will change yourself, shown in a live walkthrough at handover."],
      ["Running costs", "Hosting, domain and any paid tools listed before you sign, so you know the monthly bill."],
      ["Your current site", "Every page, post and image on your Wix, Squarespace or WordPress site is listed before we start. Wix lets you export your data but not the site, and Squarespace's export leaves out some page types (their help centres, read October 2026), so we plan which pages to rebuild and which to copy."],
    ],
    detailsTitle: "What a small business website includes.", detailsIntro: "The written quote lists the pages, features and handover for your site. These are the published starting points for custom builds.",
    details: [
      [`Starter, from ${startingPrice("Starter")}`, tier("Starter")],
      [`Growth, from ${startingPrice("Growth")}`, tier("Growth")],
      [`Scale, from ${startingPrice("Scale")}`, tier("Scale")],
      ["Website and business system, from $10,000", "Your website plus online booking, payments, automatic emails and a staff or customer portal. We include QuickBooks sync when needed and can include small features or automations in your written scope."],
      ["Moving from Wix, Squarespace or WordPress", "We list every URL, keep the addresses that already work, and redirect each one that changes to its new page, and carry over page titles, descriptions and canonical tags. Posts and internal links move with them. At launch we change only the records the website needs, so your domain and business email keep working, and we check the redirects in Search Console afterwards."],
      ["Redesigning the website you have", "If your current platform still fits, we redesign the site where it is: new layouts, clearer service pages and working forms on WordPress, Wix or Squarespace. That starts from the same prices as a new site. If the platform doesn't fit, we rebuild it as a custom site and redirect the addresses that change. The written quote says which one we recommend and why."],
      ["WordPress", "A WordPress website starts from the same prices as a custom one, with the theme, plugins, hosting and who handles updates named in the quote. Repairs are quoted to scope."],
      ["Support after launch", POST_LAUNCH_SUPPORT_SUMMARY],
    ],
    workTitle: "Websites for real businesses.", workIntro: `Two client sites we built, each around the way the business actually works. For a training school we rebuilt, A Step Above Medical: ${asam.firstMonthResult} ${asam.adBudgetNote} The website wasn't the only thing that changed.`,
    workName: "Ladies 4 Jesus", workImage: "/work/ladies-4-jesus.png", workAlt: "Ladies 4 Jesus publishing website", workHref: "/work/ladies-4-jesus",
    workDescription: "A community publishing site moved from WordPress to a custom website, with a Sanity editor the owner uses for devotionals and stories.", workCaveat: "Independent client.",
    secondWork: { name: "Emblematic Studio", image: "/work/emblematic-studio.png", alt: "Emblematic Studio product catalogue website", href: "/work/emblematic-studio", description: "A product catalogue website where customers browse and request quotes instead of checking out.", caveat: "Independent client." },
    pathTitle: "Choose the build that fits.", pathIntro: "WordPress suits some small business sites and a custom build suits others. We say which we'd pick for yours and why.", process: { label: "04 / From first call to launch", title: "You see the site before it's live.", intro: "You talk to Hassan or Imran, agree the pages and price in writing, review the site on a private link and launch with a walkthrough." }, faqTitle: "Small business website questions: cost, time and ownership.", faqIntro: "The details for your own site go in the written quote.",
    paths: [
      ["WordPress", "A familiar way to publish", "Choose WordPress when its themes, plugins and editor fit the site you need and the upkeep you can manage."],
      ["Custom build", "A site built around your business", `A Next.js website with a Sanity editor, from ${startingPrice("Starter")}. We explain the difference and the running costs before you choose.`],
    ],
    steps: [
      ["Talk to the founders", "Tell Hassan or Imran about the business, the pages you need and what you want to edit. You do not need a technical brief."],
      ["Agree the site and price", "Confirm pages, content, editing, forms and running costs in a written quote. The price is fixed once the scope is agreed."],
      ["Review a private preview", "See the pages on a private link, try the editing tasks and give feedback before launch."],
      ["Launch with a walkthrough", "Check the agreed pages and forms, then get access, written instructions and a live demo of your editing tasks."],
    ],
    priceTitle: "Small business website cost.", price: `From ${startingPrice("Starter")}`,
    priceCopy: `Websites start at ${startingPrice("Starter")} (up to 7 pages), ${startingPrice("Growth")} (8 to 20 pages, with a full move and redirects for your old addresses) and ${startingPrice("Scale")}. A website with a business system (booking, payments, automatic emails and a staff portal) starts at $10,000. WordPress sites start from the same prices; repairs are quoted to scope. The price is fixed in writing. Websites are paid 30 / 70 and business systems 30 / 40 / 30. If we don't deliver the signed scope, you get 100% back.`,
    scopeNotes: [["Included work", "Pages, design, content responsibilities and forms listed in the quote."], ["Your accounts", "Domain in your name; hosting arranged as agreed."], ["Your confidence", "Written instructions and a live demo of the editing tasks agreed for your site."]],
    relatedService: { name: "WordPress websites", href: "/services/wordpress" },
    costs: stackCosts,
  },
  {
    slug: "medical-website-design", name: "Medical websites", category: "Medical website design & development",
    title: "Medical website design.", accent: "For practices and clinics.",
    lead: `Help patients find the right treatment, meet your team and book or enquire. Your staff can update services, profiles and opening hours without waiting for a developer. Work directly with Hassan and Imran, with a fixed price in writing. Custom websites start at ${startingPrice("Starter")}.`,
    image: "/work/medical-template-hero.png", imageAlt: "Medical practice website demo homepage with treatment navigation", imageCaption: "Concept design / Medical practice website / Not a client project",
    problemTitle: "What should your website do for patients and staff?", problemIntro: "Start with the decisions a visitor makes: which treatment fits, how to book or enquire, and who they'll see. Then decide what your staff update themselves, and which tracking tags belong on which pages.",
    checks: [
      ["Services and treatments", "Plan a page for each treatment or service, with the questions patients ask before they book, plus provider bios and the insurance plans you accept."],
      ["Enquiries and booking", "Decide how patients book or enquire: a form, a phone call, a patient intake form, or the booking page of your practice management or EHR/EMR system, telehealth visits included if it offers them. We test the agreed route from the website to your inbox or system."],
      ["Staff editing", "Choose the text, staff profiles, locations and opening hours your team needs to edit. We demonstrate those tasks before handover."],
      ["Patient information", "Tell us what the site may collect. Forms ask only for what the agreed workflow needs. If the site must collect or store protected health information, we scope it as a HIPAA project: providers that sign a Business Associate Agreement (BAA), health information kept out of the content editor, and a BAA between you and us."],
      ["Ad and analytics tags", "Google and Meta tags help measure ads, but on a booking or patient login page they can send health details to the ad company. We review the tags and booking journey with you, keep advertising tags away from private health information, and agree what can be measured before adding tracking. Server-side tracking still needs the same privacy review."],
      ["Accessibility", "Every build targets WCAG 2.2 level AA. We run automated checks, then test the key pages, such as booking and contact, with a keyboard and a screen reader."],
      ["Local search", "Each location gets its own page with MedicalClinic structured data (schema.org markup that tells search engines your address, hours and phone), matching the Google Business Profile for that location."],
    ],
    detailsTitle: "Your editor, accounts and existing pages.", detailsIntro: "Our usual stack is Next.js on Vercel, Sanity for content, and Supabase when the site needs a database and logins. We also build on AWS, Google Cloud, Microsoft Azure, Neon, Render and Railway, or the editor your practice prefers. The proposal names each account and what it costs to run.",
    details: [
      ["Website on Next.js and Vercel", "Pages for treatments, locations and provider bios, hosted on Vercel Pro. We test mobile speed against Google's Core Web Vitals before launch."],
      ["Editor on Sanity", "Your team updates services, staff, locations, opening hours and announcements in Sanity Studio."],
      ["Database and logins on Supabase", "We add a database or portal only when the agreed workflow needs it. Patient information needs its own security and compliance scope, and it stays out of the public website editor."],
      ["Moving from WordPress, Wix or Squarespace", "We map your existing pages, keep useful addresses where possible, and redirect changed addresses to their relevant replacements. We carry over agreed content and search metadata, test links and check Search Console after launch."],
    ],
    workTitle: "A live medical training project and a practice demo.", workIntro: "A medical training school's live course website and staff portal, and a practice website demo with invented names where you can try the treatment pages and consultation journey.",
    workName: "A Step Above Medical", workImage: "/work/a-step-above-medical-preview-homepage.png", workAlt: "A Step Above Medical live course website", workHref: "/work/a-step-above-medical",
    workDescription: asam.summary, workCaveat: asam.disclosure,
    secondWork: { name: "Medical practice demo", image: "/work/medical-template-hero.png", alt: "Medical practice website demo homepage with treatment navigation", href: "/work/medical-template", description: "A practice website demo with treatment pages, care steps and a consultation journey.", caveat: "Portfolio demo. Every name, treatment and detail is invented; it is not a real practice." },
    pathTitle: "Improve your site or build a new one.", pathIntro: "If your current site can be improved, we start there. A new build is for when the pages, booking or editing can't be fixed in place.", faqIntro: "Your practice's booking system, locations and compliance needs go in the written quote.",
    paths: [
      ["Improve", "Keep your current website", "If your WordPress or builder site mostly works, we fix the pages, forms or editing problems first."],
      ["Build", "A custom medical website", "Next.js and Sanity, plus Supabase when you need logins or records, scoped around your services, staff and booking route."],
    ],
    process: { label: "04 / From call to handover", title: "From your first conversation to a website you can use.", intro: "You see the pages and try the editor before launch. We agree what your team reviews at each step." },
    steps: [
      ["Talk to the founders", "Tell Hassan or Imran about your practice, the pages you need and how people book today."],
      ["Agree pages, editing and price", "Confirm treatments, staff editing, forms, any portal and running costs in a written quote."],
      ["Review a private preview", "Check the pages and editing tasks on a private link, with your team, before anything goes live."],
      ["Launch with a walkthrough", "Check the agreed pages, forms and redirects, including HTTP and www versions to one secure address, plus canonical tags and internal links. Then get access, written instructions and a live demo."],
    ],
    faqTitle: "Medical website questions: cost, booking, HIPAA and accessibility.",
    priceTitle: "What a medical website costs, by size.", price: `From ${startingPrice("Starter")}`,
    priceCopy: `Custom medical websites start at ${startingPrice("Starter")} for up to 7 pages, ${startingPrice("Growth")} for 8 to 20 pages and ${startingPrice("Scale")} for larger sites. Your proposal lists any booking connection, content migration or private portal. Health-information workflows may need additional provider agreements and security work. We explain those costs before you decide. The price is fixed in writing. ${fact("Refunds").split(" It is not")[0]}`,
    scopeNotes: [["Included work", "Pages, editor, forms and connections listed in the quote."], ["Your accounts", "Domain and database in your name; hosting as agreed in the proposal."], ["Your team", "Written instructions and a live walkthrough of the editing tasks."]],
    // 14 Nov 2026: linked both ways with the training-business page (Imran's brief).
    relatedService: { name: "Training business websites and booking systems", href: "/services/training-business-websites" },
    costs: stackCosts,
  },
  // 14 Nov 2026, Imran's brief: a page for training providers, with A Step Above Medical as
  // the example. The medical page targets practices and clinics; this one targets class-based
  // training businesses. ASAM facts stay exactly as the case study states them: certificates
  // are emailed after the class, payments sync to QuickBooks every 30 minutes. Everything else
  // here is described as scope we can agree, not as something ASAM has.
  {
    slug: "training-business-websites", bookCall: true, name: "Training business websites", category: "Training business websites & booking systems",
    title: "Class booking systems and websites for training schools.", accent: "Students book online. Less admin for you.",
    lead: "Connect bookings and payments with automatic reminders and certificates. Students choose a class and pay online; your team manages schedules, attendance and certificate approvals in one place.",
    image: "/work/a-step-above-medical-portal-classes.png", imageAlt: "A Step Above Medical staff portal showing the class schedule", imageCaption: "Client build / A Step Above Medical / Pre-launch capture",
    problemTitle: "Is your website costing you students?", problemIntro: "Count how many of these happen at your school. Two or more is time and students your website could be saving you. Our free written check goes through each one for your school and what it would cost to fix.",
    checks: [
      ["Are bookings scattered across calls, emails and spreadsheets?", "Show us how a student signs up today and where the handoffs slow your team down."],
      ["Does the same admin come back after every class?", "We review reminders, attendance, certificates and payment records together."],
      ["Which part would you change first?", "Start with the work that matters most. The written proposal sets the features and cost before we build."],
    ],
    detailsTitle: "What a training management system includes.", detailsIntro: "Each project starts with the parts your business uses. The proposal names every feature, account and running cost.",
    details: [
      ["Course and location pages", "Course pages, locations and upcoming classes your team edits in Sanity, built to be found in search."],
      ["Booking and payments", "Students choose a class, register and pay by Stripe, in full or with a deposit. We can set seat limits, waitlists and group registration rules around your classes."],
      ["Automated emails", "Students get booking confirmations, reminders, class details and follow-ups. Staff can get new booking alerts, and instructors can receive their class rosters automatically."],
      ["Staff portal", "Manage schedules, enrolment, rosters, attendance, instructor assignments and student records in one workspace. Your team can export its records, and the Supabase account is in your name."],
      ["Certificates and accounting", "Staff approve completion in the portal, and the system generates and emails certificates from your template. If you need QuickBooks Online, we can sync payments and refunds as part of the build."],
      ["Moving off your old site and booking tool", "We list every page and course URL on your current site and redirect each old address to its new page, so search listings and links keep working. Upcoming classes and student records come across from your current booking tool, and both run side by side until a live booking test passes."],
    ],
    workTitle: "Class registration and certificates for a medical school.", workIntro: `A Step Above Medical teaches phlebotomy and IV therapy courses, and it is our one training-school build so far. We rebuilt its WordPress website. Before, staff replied to each enquiry, confirmed the place and sent a payment link by hand. Students now book and pay online with Stripe. The staff portal runs classes, rosters and certificates. Its payments sync to QuickBooks every 30 minutes. ${asam.firstMonthResult} Founder Dillon Lynch, in a message to us on 21 November 2026, his words rather than our count: "We did 6x technically since the business launched the new website." ${asam.adBudgetNote} So the website isn't the only cause.`,
    workName: "A Step Above Medical", workImage: "/work/a-step-above-medical-preview-homepage.png", workAlt: "A Step Above Medical course website, captured before launch", workHref: "/work/a-step-above-medical",
    workDescription: asam.summary, workCaveat: asam.disclosure,
    pathTitle: "Connect what you have, or build it new.", pathIntro: "You don't have to replace a website that works. We can add booking, payments or a staff portal next to it, or build the whole system.", process: { label: "04 / From call to first class", title: "Start with a 15-minute call.", intro: "Show us how a student books today. We agree the first release and price in writing, you test it on a private link, and your team is trained at launch." }, faqTitle: "Class booking system questions: cost, payments and certificates.", faqIntro: "Your courses, booking rules and integrations go in the written proposal.",
    paths: [
      ["Connect", "Keep your current website", "If your website works for you, we can start with booking, payments or a staff portal alongside it."],
      ["Build", "A custom training system", "A course website and staff portal scoped around your classes, payments and certificates."],
    ],
    steps: [
      ["Book a 15-minute call", "Show Hassan or Imran how a student books today and which steps your team does by hand."],
      ["Agree the first release and price", "Confirm courses, booking rules, payments, portal roles, integrations and running costs in a written proposal."],
      ["Review a private preview", "Test booking, payment and portal tasks on a private link with your team before launch."],
      ["Launch with training", "Get access, written instructions and a live walkthrough of the booking, roster and certificate tasks."],
    ],
    // 21 Nov 2026, Imran's decisions: systems published from $10,000, paid 30 / 40 / 30.
    priceTitle: "How much does a class booking system cost?", price: "From $10,000",
    priceCopy: `The booking system starts at $10,000: a course website and staff portal with online registration, payments, automated student emails, attendance, certificates and AI-search setup. We include QuickBooks sync if you need it. A course website on its own, without online booking, starts at ${startingPrice("Starter")} and is paid 30 / 70. We fix the price in writing. For the booking system you pay 30 / 40 / 30, with the last 30% after a live booking test. If we don't deliver the signed scope, you get 100% back.`,
    scopeNotes: [["Included work", "Your proposal lists the pages, booking rules, portal screens and integrations. Tell us about the manual steps you want to remove. We can include a small feature or automation that fits the build."], ["Your accounts", "Domain, database, payment and accounting accounts in your name."], ["Your team", "Written instructions and a live walkthrough of the staff tasks."]],
    relatedService: { name: "Medical websites for practices and clinics", href: "/services/medical-website-design" },
    costs: stackCosts,
  },
  {
    // 14 Dec 2026: new page for "website maintenance services" and "website maintenance plans"
    // (seodata.dev, US: about 2,900 and 720 a month). "Website maintenance cost" stays with the
    // guide /blog/website-monthly-running-cost; the two link to each other. Plan facts are the
    // "Ongoing services" and "Hosting" entries in company-facts.ts. Owner confirmed 14 Dec: the
    // plan takes sites built by someone else, and hosting is included only when we host.
    slug: "website-maintenance", name: "Website maintenance", category: "Website maintenance services",
    title: "Website maintenance services.", accent: "Updates, fixes and someone to ask.",
    lead: "Monthly website maintenance from $500, for sites we built and sites someone else built. The Website Care & SEO Plan covers updates, security patches, fixes, support, 2 developer hours, 4 blog posts a month and on-page SEO. If you only want the upkeep, without the blog posts and SEO, we offer that for less. Every client gets a written report each month. You work directly with Hassan and Imran, and your domain, logins and code stay yours.",
    image: "/work/ladies-4-jesus-sections.png", imageAlt: "Ladies 4 Jesus community page with stories, devotionals and questions sections, a client website", imageCaption: "Client website / Ladies 4 Jesus / Moved from WordPress",
    problemTitle: "Who looks after your website right now?", problemIntro: "Many small business websites have nobody watching them after launch. These are the four things we check first on a site we're asked to take over. The first review is free and in writing.",
    checks: [
      ["Updates", "Which plugins, libraries or framework versions are behind, and which of them have published security fixes."],
      ["Backups and access", "Where backups are kept, who can restore one, and who holds the domain, hosting and admin logins."],
      ["Forms and bookings", "Whether an enquiry sent today reaches the right inbox. We test it instead of assuming."],
      ["Search health", "What Search Console reports: pages Google hasn't indexed, one page living at two addresses, and searches sitting just off page one."],
    ],
    detailsTitle: "What the Website Care & SEO Plan covers.", detailsIntro: "One plan, from $500 a month. Your written scope lists what's included for your site.",
    details: [
      ["Updates and security", "We watch for security advisories that affect your site, apply the relevant updates, test what the update touched and tell you what changed. We coordinate with your hosting provider when needed."],
      // 14 Dec 2026, owner: response times are our standard support terms; month to month with 30 days' notice;
      // weekly backups, daily backups with automatic restore at extra charge; a broken update is rolled back and fixed free.
      ["Fixes and support", "Bugs and small problems are fixed as they come up, and you can ask the founders questions directly. Support runs 9 to 5 US Eastern time. Urgent problems are acknowledged within 1 hour in those hours and within 4 hours outside them. The plan includes 2 developer hours a month for small changes. New pages and features are quoted separately."],
      // Sources read 14 Dec 2026: supabase.com/docs/guides/platform/backups ("Pro Plan projects can access the last 7 days of daily backups",
      // "Database backups do not include objects you store via the Storage API"); developers.cloudflare.com/d1/reference/time-travel/
      // ("up to 30 days in the past (Workers Paid plan)").
      ["Backups", "We back the site up every week. Daily backups with automatic restore can be set up for an extra charge. The database services add their own: on Supabase's Pro plan, Supabase keeps daily database backups for 7 days (files in storage aren't part of them), and Cloudflare's D1 database can be restored to any minute in the last 30 days on the Workers Paid plan. We read both providers' documentation on 14 December 2026."],
      ["Maintenance only", "If you only want updates, security patches, fixes and support, without the blog posts and SEO, we offer that for less. Ask us for the price for your site."],
      ["Content and on-page SEO", "4 blog posts a month, each approved by you before it goes live, plus on-page SEO and upkeep of the AI-search setup."],
      ["A report every month", "Every client gets a written report each month: what we updated and fixed, and how the site is doing in Google search. If you want something else tracked and it's simple to add, we add it."],
      ["Hosting", "Hosting is included when we host the site. If it stays on your own host, we agree in writing what takes hosting's place in the plan, or lower the price. Hosting moves to an account in your name on request or when the engagement ends."],
      ["Sites we didn't build", "We take them, on WordPress or another platform. We review the site first and list what we're taking on: the platform, theme or code, plugins, backups and logins. You see that list before you commit."],
      ["No lock-in", "Plans run month to month, and you can cancel with 30 days' notice. No build requires a plan, and your site keeps working without one. While you're on a plan you still have your own copy of the code, documentation and accounts."],
      ["Adding Google Ads", "The SEO + Google Ads Plan, from $1,300 a month, adds Google Ads management. Ad spend is paid to Google directly, and you approve every ad change."],
    ],
    workTitle: "One month of care for a training school.", workIntro: "On 30 November 2026 we sent A Step Above Medical a 10-page report under its maintenance plan. It covered four things: the 10 business listings we set up, how the site was doing in Google search, a review of the Google Business Profile with a fix for each problem, and that month's security work, which was a Next.js security patch on the website and the booking portal, library updates and 15 new automated tests. Their Search Console showed 153 unpaid Google clicks in September (30 days) and 685 in 1 to 28 November (28 days). The site was rebuilt and relaunched on 20 October, between the two, so the rise isn't the plan's doing alone.",
    workName: "A Step Above Medical", workImage: "/work/a-step-above-medical-preview-homepage.png", workAlt: "A Step Above Medical course website, captured before launch", workHref: "/work/a-step-above-medical",
    workDescription: asam.summary, workCaveat: "Independent client, on our maintenance plan. The search figures come from the client's Search Console, as given in the 30 November report we sent them.",
    // 14 Dec 2026: a shortened copy of the 30 Nov report with private details removed (contact names,
    // account notes, the profile findings, the search-by-search tables and the security specifics).
    workExtraLink: { label: "See a sample monthly report", href: "/resources/sample-monthly-website-report.html" },
    pathTitle: "Care on its own, or care with ads.", pathIntro: "Two monthly plans. Start with care, and add ads when you want more enquiries than search alone brings.",
    process: { label: "04 / Taking over a site", title: "How we take over a website.", intro: "Nothing changes on your site until we've agreed in writing what the plan covers." },
    faqTitle: "Website maintenance questions, answered.", faqIntro: "Short answers first. Anything specific to your site goes in the written scope.",
    paths: [
      ["Care", "Website Care & SEO Plan", "Updates, fixes, support, 4 blog posts a month and on-page SEO, from $500 a month."],
      ["Care and ads", "SEO + Google Ads Plan", "Everything in the care plan plus Google Ads management, from $1,300 a month. Ad spend goes to Google directly."],
    ],
    steps: [
      ["Send us your site", "Share the address and who looks after it today. We review it free and reply in writing."],
      ["Agree what the plan covers", "We list the updates, backups, hosting and content we're taking on, and what stays with you. The monthly price is fixed in writing."],
      ["We take over the upkeep", "You give us the access we need. The domain, hosting and logins stay in your name."],
      ["Get a report each month", "The report says what we updated and fixed and how the site is doing in Google search. You approve every blog post, and you can ask Hassan or Imran about anything we changed."],
    ],
    priceTitle: "How much does website maintenance cost?", price: "From $500 / month",
    priceCopy: "The Website Care & SEO Plan starts at $500 a month and covers updates, security patches, fixes, support, 2 developer hours, 4 blog posts and on-page SEO. The SEO + Google Ads Plan starts at $1,300 a month. Both are optional: no build requires a plan.",
    scopeNotes: [["Included work", "The updates, fixes, content and hosting listed in your written scope."], ["Your accounts", "Domain, hosting and admin logins stay in your name."], ["Your approval", "You approve every blog post and every ad change first."]],
    relatedService: { name: "WordPress speed repair, care and redesign", href: "/services/wordpress" },
  },
  {
    // 14 Dec 2026: new page for "landing page design services" (Keyword Planner, US, 480 a month).
    slug: "landing-page-design", name: "Landing pages", category: "Landing page design services",
    title: "Landing page design services.", accent: "For ads, launches and single offers.",
    lead: "Landing page design for ads, launches and single offers. On a website you already have, one page starts at $500, using your design and your words. A standalone page, new copy or ad tracking is quoted separately. We plan and build one page around one action: a call, a booking or a form. It's built mobile first and tested for speed, and the form is tested before your ads go live. The price is fixed in writing before work starts.",
    image: "/work/emblematic-studio-quote-start.png", imageAlt: "Emblematic Studio start a project page asking for the product, a short note and contact details", imageCaption: "Client project / Emblematic Studio / Quote request page",
    problemTitle: "What should the page get a visitor to do?", problemIntro: "A landing page has one job. Before design starts we agree these four things, so the page isn't trying to do everything at once.",
    checks: [
      ["One offer", "What the page sells and who it's for, said in the first screen."],
      ["One action", "Call, book or fill in a form. Anything that pulls the visitor away comes off the page."],
      ["Proof", "Reviews, results or credentials you can back up, placed beside the action."],
      ["Tracking", "Which form fills, calls and bookings count as a lead, agreed before launch."],
    ],
    detailsTitle: "What landing page design includes.", detailsIntro: "The written quote lists the sections, form and tracking for your page.",
    details: [
      ["Words and layout", "We agree who writes the words. If we draft them, we work from your notes and you approve every line before launch."],
      ["Forms and booking", "A short form, a click-to-call button or a booking step. We've built online booking with Stripe payments, and we link your existing scheduler if you have one."],
      ["Speed and mobile", "The page is built mobile first and tested for speed on agreed devices before launch."],
      ["Conversion tracking", "As a quoted add-on, we set up the events your Google Ads or Meta account needs and send a test lead through the form to check it's counted once."],
      ["On your site or on its own", "The page can sit on the website you already have, or we build it as a small site of its own. Your quote says which."],
      ["Support after launch", POST_LAUNCH_SUPPORT_SUMMARY],
    ],
    workTitle: "From product choice to quote request.", workIntro: "On Emblematic Studio’s website, visitors choose a product and use one form to ask for a quote. The enquiry includes the product choices the visitor already made.",
    workName: "Emblematic Studio", workImage: "/work/emblematic-studio-quote-form.png", workAlt: "Emblematic Studio quote request form with product choices and contact fields", workHref: "/work/emblematic-studio",
    workDescription: "The quote form keeps the chosen product with the enquiry, so the team can respond with the details in hand.", workCaveat: "Independent client. The enquiry flow is part of the full product site.", reviewId: "emblematic-studio",
    pathTitle: "Fix the page you have, or build a new one.", pathIntro: "If your current page gets clicks but few enquiries, a fix can cost less than a new page. We say which one we'd do and why.",
    paths: [
      ["Improve", "Fix a page that isn't converting", "Review the offer, the form and the speed of the page you have before rebuilding it."],
      ["Build", "A new landing page", "One page planned and designed around one action, with the form and tracking tested."],
    ],
    process: { label: "04 / From offer to live page", title: "A test lead goes through before launch.", intro: "Tell us the offer, agree the page and price in writing, review it on a private link, and launch once a test enquiry has come through." },
    steps: [
      ["Tell us the offer", "What you're selling, who it's for and where the visitors will come from."],
      ["Agree the page and price", "Sections, form, tracking and the price, in a written quote."],
      ["Review a private preview", "See the page on a private link, on your phone and on a desktop."],
      ["Launch after a test lead", "We send a test enquiry through the form and check that it reaches you."],
    ],
    // 14 Dec 2026, owner: $500 for one page on an existing site; tracking and copywriting are add-ons.
    priceTitle: "How much does a landing page cost?", price: "From $500",
    priceCopy: `A single landing page on a website you already have starts at $500: one page in your existing design, your words, one form or booking link, tested on phone and desktop with a test enquiry before launch. Ad tracking for Google Ads or Meta and copywriting from scratch are quoted as add-ons. A landing page built as its own small site falls under our Starter price, from ${startingPrice("Starter")}. The price is fixed in writing before work starts.`,
    faqTitle: "Landing page questions: cost, tracking and timing.", faqIntro: "Your offer, form and tracking go in the written quote.",
    scopeNotes: [["Included work", "Sections, form, tracking and handover listed in the quote."], ["Your accounts", "Domain, hosting and ad accounts stay in your name."], ["After launch", "Written instructions for changing the text and images."]],
    relatedService: { name: "Small business website design", href: "/services/small-business-website-design" },
  },
  {
    // 14 Dec 2026: new page for "website redesign services" (seodata.dev, US, about 8,100 a month).
    // "Website redesign cost" stays with /blog/website-redesign-cost and "small business website
    // redesign" with the small business page; all three link to each other.
    slug: "website-redesign", name: "Website redesign", category: "Website redesign services",
    title: "Website redesign services.", accent: "With a redirect plan for old URLs.",
    lead: `Website redesign services for businesses whose site looks dated, loads slowly or has stopped bringing enquiries. Before any design work, we list every page and address on the current site, so the pages Google already knows keep working. A redesign starts at ${startingPrice("Starter")}, whether we redesign the site where it is or rebuild it, with the price fixed in writing.`,
    image: "/work/mycustompatches-process.png", imageAlt: "MyCustomPatches process section with four production stages, a client site moved from WordPress", imageCaption: "Independent client / MyCustomPatches / Moved from WordPress",
    problemTitle: "What should the redesign fix?", problemIntro: "A redesign that only changes how the site looks can lose the traffic the old one earned. We check these four things first, and our free written check tells you what we found.",
    checks: [
      ["What already works", "The pages that bring calls and enquiries, and the addresses that rank. These are kept or redirected, never dropped."],
      ["What visitors struggle with", "Slow pages, a confusing menu, forms that fail on a phone. We test the main journeys on phone and desktop."],
      ["What you can't edit", "The text, images and pages you have to ask a developer to change today."],
      ["What the platform limits", "Whether the problem is the design or the platform under it. That decides between a redesign in place and a rebuild."],
    ],
    detailsTitle: "What a website redesign includes.", detailsIntro: "The written quote lists the pages, features and handover for your site. These are our starting prices for a redesign, in place or rebuilt. Which one applies depends on how many page layouts change, how much content moves and how many addresses need redirects.",
    details: [
      [`Starter, from ${startingPrice("Starter")}`, tier("Starter")],
      [`Growth, from ${startingPrice("Growth")}`, tier("Growth")],
      [`Scale, from ${startingPrice("Scale")}`, tier("Scale")],
      ["Redesign on your current platform", "If WordPress, Wix, Squarespace or Webflow still fits, we redesign the site there: new layouts, clearer service pages and working forms. It starts from the same three prices, and the free written check says which one fits."],
      ["Redirects and search listings", "We list every URL, keep the addresses that already work, and redirect each one that changes to its new page, and carry over page titles and descriptions. We test the redirects, internal links and canonical tags before launch, and watch Search Console afterwards. We don't promise rankings."],
      ["Content", "We agree who writes the words and supplies the photos. Existing pages and posts move across. New copy and photography are quoted if you need them."],
      ["If we don't deliver", "If we fail to deliver the signed scope, we refund 100% of the fees paid for it and start the refund within 4 to 5 business days."],
      ["Support after launch", POST_LAUNCH_SUPPORT_SUMMARY],
    ],
    workTitle: "A WordPress site rebuilt, and the month after.", workIntro: `A Step Above Medical's website was rebuilt from WordPress with Next.js and Sanity, with online booking added. ${asam.firstMonthResult} ${asam.adBudgetNote} The website wasn't the only thing that changed.`,
    workName: "A Step Above Medical", workImage: "/work/a-step-above-medical-preview-homepage.png", workAlt: "A Step Above Medical course website, captured before launch", workHref: "/work/a-step-above-medical",
    workDescription: asam.summary, workCaveat: asam.disclosure,
    secondWork: { name: "Ladies 4 Jesus", image: "/work/ladies-4-jesus.png", alt: "Ladies 4 Jesus publishing website", href: "/work/ladies-4-jesus", description: "A WordPress community website rebuilt with Next.js and Sanity, so the owner can publish content and moderate visitor submissions without a developer.", caveat: "Independent client." },
    // 14 Dec 2026: the look barely changed on this project (owner), so the comparison is what did change.
    // Old-site scores: our baseline report to the client, 17 Oct 2026. Live scores: docs/research/datasets/asam-pagespeed-2026-12-13.json.
    changes: { title: "What changed on A Step Above Medical, and what didn't.", note: "Scores are Google PageSpeed Insights lab tests, phone view, out of 100: the old site on 17 October 2026, the live site in one run on 13 December 2026. They're lab tests, not data from real visitors, and the platform and code changed as well as the design. The old site is gone, so its score can't be run again. Clicks are from Google Search Console, which counts unpaid search results only. One client; your results will differ.", rows: [["The look", "The school's existing design", "Kept on purpose, because students knew it. Here the redesign was the platform and how booking works, plus clearer sections and new city pages."], ["Platform and editing", "WordPress", "Next.js with a Sanity editor the owner uses for courses and locations"], ["Registration and running classes", "Done by hand: staff replied to each enquiry, confirmed the place, then sent a payment link", "Students register and pay online. A team portal keeps the classes, students, payments and certificates, and each payment goes into QuickBooks automatically."], ["Phone speed score, home page (lab test)", "62", "99"], ["Accessibility score, home page (lab test)", "82", "100"], ["Clicks from Google Search, unpaid results", "153 in September 2026 (30 days, before launch)", "685 in 1 to 28 November 2026 (28 days)"]] },
    pathTitle: "Redesign in place, or rebuild.", pathIntro: "The platform decides it. We look at yours before recommending either.",
    paths: [
      ["Redesign", "Keep your platform", "New layouts, pages and forms on the platform you already pay for and know how to edit."],
      ["Rebuild", "A new site, old addresses kept", "A custom site with an editor you can use, and a redirect from every address that changes."],
    ],
    process: { label: "04 / From review to launch", title: "The old site is listed before the new one is designed.", intro: "We review the current site free, agree the pages and price in writing, show you the new site on a private link, then launch and check the redirects." },
    steps: [
      ["Free written check", "Send us the address. We reply in writing with what works, what doesn't and which route we'd take."],
      ["Agree the pages and price", "The quote lists the pages, redirects, content responsibilities and running costs."],
      ["Review a private preview", "See the new site on a private link, on phone and desktop, and try the editing tasks."],
      ["Launch and check", "We switch the site over, test the forms and check the redirects in Search Console."],
    ],
    priceTitle: "How much does a website redesign cost?", price: `From ${startingPrice("Starter")}`,
    // 14 Dec 2026: one definition with /blog/website-redesign-cost. The three starting prices apply to a redesign in place or a rebuild; scope sets the tier.
    priceCopy: `A website redesign starts at ${startingPrice("Starter")} for a small site with a few page layouts, ${startingPrice("Growth")} for more layouts, more content and redirects for your old addresses, and ${startingPrice("Scale")} for larger sites with integrations or a staged launch. The same starting prices apply whether we redesign the site where it is or rebuild it. A website with a client portal, bookings or payments is a business system, from $10,000. Websites are paid 30 percent at onboarding and 70 percent at launch.`,
    faqTitle: "Website redesign questions: cost, rankings and timing.", faqIntro: "Your pages, platform and content go in the written quote.",
    scopeNotes: [["Included work", "Pages, redirects, content responsibilities and forms listed in the quote."], ["Your accounts", "Domain, hosting and editor accounts in your name."], ["Your team", "Written instructions and a live walkthrough of the editing tasks."]],
    relatedService: { name: "Small business website design", href: "/services/small-business-website-design" },
  },
  {
    // 14 Dec 2026: new page for "next.js development company" and "next.js development agency"
    // (seodata.dev, US, about 390 and 140 a month). The shortlist post /blog/top-nextjs-agencies-2026
    // keeps the "best next.js agency" searches it already ranks for; the two link to each other.
    slug: "nextjs-development", name: "Next.js development", category: "Next.js development services",
    title: "Next.js development company.", accent: "Websites, stores and portals.",
    lead: `We build websites, online stores and customer portals with Next.js. Custom websites start at ${startingPrice("Starter")}, and websites with bookings, payments and a staff or customer portal start at $10,000. Our usual stack is Next.js on Vercel, with Sanity for content and Supabase for logins and records, and this website is built with Next.js too. The price is fixed in writing, and you work directly with Hassan and Imran.`,
    image: "/work/a-step-above-medical-portal-classes.png", imageAlt: "A Step Above Medical staff portal showing the class schedule", imageCaption: "Client build / A Step Above Medical / Next.js website and portal",
    problemTitle: "Is Next.js the right choice for your project?", problemIntro: "Next.js isn't the answer to every website. These are the questions we go through before recommending it.",
    checks: [
      ["Who edits the site", "Next.js needs a content editor added for people who don't code. We set up Sanity for the pages and fields your team will change."],
      ["What it connects to", "Payments, bookings, a CRM or accounting. We list each connection and who pays for it."],
      ["Where it's hosted", "Vercel, or the cloud you already use. Without a monthly plan, hosting sits in an account in your name."],
      ["Whether something simpler would do", "If WordPress or a site builder covers the job, we say so before you pay for a custom build."],
    ],
    detailsTitle: "What we build with Next.js.", detailsIntro: "The written proposal lists the pages, features and accounts for your project.",
    details: [
      [`Starter, from ${startingPrice("Starter")}`, tier("Starter")],
      [`Growth, from ${startingPrice("Growth")}`, tier("Growth")],
      [`Scale, from ${startingPrice("Scale")}`, tier("Scale")],
      ["A website with a business system, from $10,000", "A custom website and a staff or customer portal with online bookings, payments and automated emails. We include QuickBooks sync when your workflow needs it."],
      ["Moving to Next.js", "From WordPress, Wix, Squarespace or Webflow. We list every old URL, redirect each one to its new page and carry over titles and descriptions."],
      ["Search and AI-search setup", "Every build includes answer-first pages, structured data and an llms.txt file for AI tools."],
      ["Security updates", "Under a maintenance or SEO plan, we watch for Next.js security advisories, apply the patched release, test what it touched and tell you what changed."],
      ["Support after launch", POST_LAUNCH_SUPPORT_SUMMARY],
    ],
    workTitle: "Next.js builds that are live.", workIntro: `${asam.summary} ${asam.firstMonthResult} ${asam.adBudgetNote} The website wasn't the only thing that changed.`,
    workName: "A Step Above Medical", workImage: "/work/a-step-above-medical-preview-homepage.png", workAlt: "A Step Above Medical course website, captured before launch", workHref: "/work/a-step-above-medical",
    workDescription: "A course website, a content editor and a staff portal for classes, students, payments and certificates.", workCaveat: asam.disclosure,
    secondWork: { name: "Ladies 4 Jesus", image: "/work/ladies-4-jesus.png", alt: "Ladies 4 Jesus publishing website", href: "/work/ladies-4-jesus", description: "A WordPress community website rebuilt with Next.js and Sanity, so the owner can publish content and moderate visitor submissions without a developer.", caveat: "Independent client." },
    pathTitle: "A new build, or a move to Next.js.", pathIntro: "Both end in the same place: a Next.js site your team can edit.",
    paths: [
      ["Build", "A new Next.js site", "Designed and built for your pages, content and editing needs."],
      ["Move", "Your current site, rebuilt", "Your content and addresses carried across from WordPress or a site builder, with a redirect from every old URL."],
    ],
    process: { label: "04 / From call to launch", title: "You review a working site on a private link.", intro: "Talk to Hassan or Imran, agree the scope and price in writing, review the site before it's public, and launch with a walkthrough." },
    steps: [
      ["Talk to the founders", "Tell Hassan or Imran what the site has to do and what it connects to. You don't need a technical brief."],
      ["Agree the scope and price", "Pages, editor, integrations, hosting and running costs in a written proposal."],
      ["Review a private preview", "Try the pages, forms and editing tasks on a private link before launch."],
      ["Launch with a walkthrough", "We hand over access and written instructions, and show your team the editor live."],
    ],
    priceTitle: "How much does Next.js development cost?", price: `From ${startingPrice("Starter")}`,
    priceCopy: `A Next.js website starts at ${startingPrice("Starter")} for up to 7 pages, ${startingPrice("Growth")} for 8 to 20 pages, and ${startingPrice("Scale")} for larger sites and stores. A website with a business system starts at $10,000. Websites are paid 30 percent at onboarding and 70 percent at launch. The price is fixed in writing before work starts.`,
    faqTitle: "Next.js development questions: cost, editing and ownership.", faqIntro: "Your pages, integrations and hosting go in the written proposal.",
    scopeNotes: [["Included work", "Pages, editor, integrations and handover listed in the proposal."], ["Your accounts", "Domain, hosting, database and editor accounts in your name."], ["Your team", "Written instructions and a live walkthrough of the editing tasks."]],
    relatedService: { name: "Custom software and CRM development", href: "/services/custom-engineering" },
  },
  {
    // 14 Dec 2026: new page for "nonprofit website design" and "web design for nonprofits"
    // (seodata.dev, US, about 1,600 and 1,000 a month). Owner's answers the same day: Ladies 4 Jesus
    // is the only nonprofit client we can name; no donation build yet, so the page says we can add
    // one; payments with Stripe, Square and PayPal are built (Panda Patches, owner 14 Dec), donations are not yet;
    // the reduced rate is given on the organization's word, no proof asked (owner, 14 Dec). No fee or
    // free-hosting detail about a named client goes on the page.
    slug: "nonprofit-website-design", name: "Nonprofit websites", category: "Nonprofit website design",
    title: "Nonprofit website design.", accent: "A site your team runs without a developer.",
    lead: "Nonprofit website design for charities, ministries and community groups that need a clear site and an editor staff and volunteers can use. Nonprofits get a reduced rate on our published prices, shown as its own line in the written quote. If the site you have can be fixed for less than a rebuild, we'll say so. Every build targets WCAG 2.2 AA accessibility, and you work directly with Hassan and Imran.",
    image: "/work/ladies-4-jesus-hero.png", imageAlt: "Ladies 4 Jesus website homepage, a nonprofit client site built by PandaCodeGen", imageCaption: "Client website / Ladies 4 Jesus / Moved from WordPress",
    problemTitle: "What does your nonprofit's website need to do?", problemIntro: "Most nonprofit sites have a few jobs: say what you do, show the work, and make it easy to give, join or get help. We plan those first, then the pages.",
    checks: [
      ["Who updates it", "Staff, volunteers or a board member. We set up the editor for the tasks they'll do, and show them live."],
      ["What visitors come for", "Programs, events, stories, ways to give or ways to get help. Each one gets a clear path from the home page."],
      ["Accessibility", "We build to WCAG 2.2 AA and check with automated tools, a keyboard and a screen reader."],
      ["Running costs", "Hosting, domain and any paid tools listed before you sign, so the board sees the yearly cost."],
    ],
    detailsTitle: "What a nonprofit website includes.", detailsIntro: "The written quote lists the pages, features and handover for your organization.",
    details: [
      ["Pages and stories", "Home, about, programs, events, news and contact, plus stories or resources your team publishes itself."],
      ["An editor volunteers can use", "Your team edits text, images and posts in an editor we set up for the tasks they do. If the person who learned it moves on, we run the walkthrough again for whoever takes over."],
      ["Online donations", "We add online giving through a provider such as Stripe, Square, PayPal or Donorbox. We've built Stripe, Square and PayPal payments before, and a donation form uses the same setup. Card details stay with the provider and never touch your website. Your quote names the provider and the fees it charges, which are paid to that provider."],
      ["Moving your current site", "We list every URL, keep the addresses that already work, and redirect each one that changes to its new page, and carry over page titles and descriptions. Posts and images move with them."],
      ["A reduced rate, and extra help", "Nonprofits get a reduced rate on our published prices; the quote shows it. Tell us you're a nonprofit and we take your word for it, with no paperwork. We also give extra training, and add small features at no charge when it's practical."],
      ["Answering an RFP", "If you're running an RFP, send it. We reply with a table that answers each requirement, a fixed price and the names of the people who'd do the work."],
      ["Support after launch", POST_LAUNCH_SUPPORT_SUMMARY],
    ],
    workTitle: "A community site its owner runs herself.", workIntro: "Ladies 4 Jesus is a community publishing site. We moved it from WordPress to a custom website. The owner now publishes devotionals and stories, and reviews what visitors submit, in a Sanity editor.",
    workName: "Ladies 4 Jesus", workImage: "/work/ladies-4-jesus.png", workAlt: "Ladies 4 Jesus publishing website", workHref: "/work/ladies-4-jesus",
    workDescription: "A WordPress community website rebuilt with Next.js and Sanity, so the owner can publish content and moderate visitor submissions without a developer.", workCaveat: "Independent client. It's the one nonprofit client we can name.",
    pathTitle: "Improve the site you have, or build a new one.", pathIntro: "A smaller budget often goes further on the site you already have. We say which route we'd take and why.",
    paths: [
      ["Improve", "Keep your current site", "Clearer pages, working forms and an editor your team can use, on the platform you already have."],
      ["Build", "A new website", "A custom site with a redirect from every old address, built around your programs and stories."],
    ],
    process: { label: "04 / From first call to launch", title: "Your team is trained before the site goes live.", intro: "Talk to Hassan or Imran, agree the pages and price in writing, review the site on a private link, and launch with a walkthrough for staff and volunteers." },
    steps: [
      ["Talk to the founders", "Tell us about the organization, who updates the site and what your budget is. You don't need a technical brief."],
      ["Agree the pages and price", "Pages, editor, donations, running costs and the reduced rate, in a written quote your board can read."],
      ["Review a private preview", "See the site on a private link and try the editing tasks before launch."],
      ["Launch with a walkthrough", "We hand over access and written instructions, and show your team the editor live."],
    ],
    priceTitle: "How much does a nonprofit website cost?", price: `From ${startingPrice("Starter")}`,
    priceCopy: `Our published prices start at ${startingPrice("Starter")} for up to 7 pages, ${startingPrice("Growth")} for 8 to 20 pages and ${startingPrice("Scale")} for larger sites. Those are the prices before the nonprofit rate. The reduction shows as its own line in your written quote, so the board sees both figures. Websites are paid 30 percent at onboarding and 70 percent at launch.`,
    faqTitle: "Nonprofit website questions: cost, donations and editing.", faqIntro: "Your programs, pages and budget go in the written quote.",
    scopeNotes: [["Included work", "Pages, editor, forms and handover listed in the quote."], ["Your accounts", "Domain, hosting and editor accounts in the organization's name."], ["Your team", "Written instructions and a live walkthrough for staff and volunteers."]],
    relatedService: { name: "Small business website design", href: "/services/small-business-website-design" },
  },
];

const delivery = (label: string) => fact(label).replace(/\.$/, "");

export const audienceServiceFaqs: Record<string, [string, string][]> = {
  "nonprofit-website-design": [
    ["How much does a nonprofit website cost?", `Our published prices start at ${startingPrice("Starter")} for up to 7 pages, ${startingPrice("Growth")} for 8 to 20 pages and ${startingPrice("Scale")} for larger sites. Those are the prices before the nonprofit rate. Nonprofits get a reduced rate, and it shows as its own line in the written quote, fixed before work starts. We take your word that you're a nonprofit and don't ask for paperwork.`],
    ["What happens when the volunteer who runs the site leaves?", "You keep the written instructions, and we run the editor walkthrough again for whoever takes over. Nonprofits get that extra training at no charge when it's practical."],
    ["Can the website take online donations?", "Yes. We add online giving through a provider such as Stripe, Square, PayPal or Donorbox. We've built Stripe, Square and PayPal payments before, and a donation form uses the same setup. The provider's processing fees are paid to the provider, and your quote names them."],
    ["Can staff and volunteers update the site themselves?", "Yes. We set up the editor for the tasks your team will do, such as posting news, events and stories, show them in a live walkthrough and leave written instructions."],
    ["Will the site be accessible?", "Every build targets WCAG 2.2 AA. We check with automated tools, a keyboard and a screen reader before launch."],
    ["Do you respond to RFPs?", "Yes. Send the RFP and we reply with a table that answers each requirement, a fixed price and the names of the people who'd do the work."],
    ["Which nonprofits have you worked with?", "Ladies 4 Jesus, a community publishing site we moved from WordPress to a custom website. It's the one nonprofit client we can name."],
  ],
  "landing-page-design": [
    ["How much does a landing page cost?", `A single landing page on a website you already have starts at $500: one page in your existing design, your words, one form or booking link, tested on phone and desktop with a test enquiry before launch. Ad tracking for Google Ads or Meta and copywriting from scratch are quoted as add-ons. A landing page built as its own small site falls under our Starter price, from ${startingPrice("Starter")}. The price is fixed in writing before work starts.`],
    ["What is the difference between a landing page and a website?", "A website has many pages and many jobs. A landing page has one: take a visitor from an ad, an email or a search to one action, such as a call, a booking or a form. It usually has no menu, so nothing pulls the visitor away."],
    ["Can you build a landing page on my existing website?", "Yes. If your site runs on WordPress, Webflow, Wix, Squarespace or Shopify, we build the page there so it keeps your domain and design. If that doesn't suit, we build it as a small site of its own."],
    ["Do you set up tracking for Google Ads and Meta?", "Yes, as a quoted add-on. We set up the events your ad account needs and send a test lead through the form to check it's counted once."],
    ["Who writes the words on the landing page?", "We agree that before work starts. If we draft them, we work from your notes and you approve every line before launch."],
    ["How long does a landing page take?", `A Starter build typically takes ${delivery("Delivery, Starter").toLowerCase()}. The accepted written terms give the dates for your project.`],
    ["What if you don't deliver?", "If we fail to deliver the signed scope, we refund 100% of the fees paid for it and start the refund within 4 to 5 business days."],
  ],
  "website-redesign": [
    ["How much does a website redesign cost?", `A website redesign starts at ${startingPrice("Starter")} for a small site with a few page layouts, ${startingPrice("Growth")} for more layouts, more content and redirects for your old addresses, and ${startingPrice("Scale")} for larger sites with integrations or a staged launch. The same starting prices apply whether we redesign the site where it is or rebuild it. The price is fixed in writing before work starts.`],
    ["Will a website redesign hurt my Google rankings?", "It can if addresses, titles or internal links change without a plan. We list every URL before the redesign and redirect any that change. Google asks for those redirects to stay live for at least a year (Google's site move guide, read 21 November 2026). We don't promise rankings; we check that nothing indexed is left broken."],
    ["Should I redesign my website or rebuild it?", "Redesign in place when the platform still does what you need and the problem is layout, content or forms. Rebuild when the platform is the limit: you can't edit it, it's slow in ways a redesign won't fix, or it can't connect to the tools you use. Our free written check says which we'd choose."],
    ["Can you redesign my site on WordPress, Wix, Squarespace or Webflow?", "Yes. If the platform still fits, we redesign the site where it is, from the same starting prices. You keep your editor, your plan and your addresses."],
    ["How long does a website redesign take?", `A Starter redesign typically takes ${delivery("Delivery, Starter").toLowerCase()}, Growth ${delivery("Delivery, Growth").toLowerCase()} and Scale ${delivery("Delivery, Scale").split(".")[0].toLowerCase()}. The accepted written terms give the dates for your project.`],
    ["Do I have to rewrite all my content?", "No. Existing pages and posts move across, and we agree which ones need new words. If you want new copy or photography, we quote it."],
    // 14 Dec 2026 (ChatGPT review): four questions a redesign buyer asks before enquiring.
    ["How many revisions are included in a website redesign?", "Your written terms say how many review rounds are included and what each one covers. We correct anything that falls short of the agreed scope. New features, extra pages or a change of direction after approval are quoted separately before work continues."],
    // 14 Dec 2026, Keyword Planner (US): "website redesign agency" 390.
    ["What should I ask a website redesign agency before I hire one?", "Ask for four things in writing: the list of every page and address on your current site, which addresses will change and where each one redirects, the fixed price, and what you'll be able to edit yourself afterwards. That's how we scope every redesign."],
    ["Can you redesign a website another agency built?", "Yes. We start with a free written check of the site as it is, then say whether to redesign it where it is or rebuild it."],
    ["Will my website go offline, and do I keep my domain and email?", "No, and yes. We build the new site on a private link while your current site stays live, and switch over at launch once you've approved the preview. The domain stays in your name, and we change only the records that point to the website, so your email keeps working."],
    ["What if you don't deliver?", "If we fail to deliver the signed scope, we refund 100% of the fees paid for it and start the refund within 4 to 5 business days."],
  ],
  "nextjs-development": [
    ["How much does a Next.js website cost?", `Our Next.js builds start at ${startingPrice("Starter")} for up to 7 pages, ${startingPrice("Growth")} for 8 to 20 pages and ${startingPrice("Scale")} for larger sites and stores. A website with bookings, payments and a staff or customer portal starts at $10,000. The price is fixed in writing before work starts.`],
    ["Should I use Next.js or WordPress?", "Next.js suits sites that need a custom design, fast pages or connections to other systems. WordPress is often quicker and cheaper when its themes and plugins cover the job. We build on both and say which we'd pick for your site."],
    ["Can my team edit a Next.js website?", "Yes. We add a Sanity editor for the pages, images and fields you'll change, show you the tasks in a live walkthrough and give you written instructions."],
    ["Do you only work with Next.js, Sanity and Supabase?", "No. That's our usual stack. We also build on Payload CMS, an open-source editor that runs inside the Next.js app and keeps your content in your own database. We'd choose it over Sanity when you want the editor and the data on your own hosting, with no separate editor service. And we build on the platform or cloud you already use when it fits better."],
    ["Who owns the code?", "You do. You receive the project code and design files we create for you, plus documentation and control of the production accounts."],
    ["How long does a Next.js build take?", `Starter builds typically take ${delivery("Delivery, Starter").toLowerCase()}, Growth ${delivery("Delivery, Growth").toLowerCase()} and Scale ${delivery("Delivery, Scale").split(".")[0].toLowerCase()}. The accepted written terms give the dates for your project.`],
    ["Who keeps Next.js updated after launch?", "On a maintenance or SEO plan, we do: we watch for security advisories, apply the patched release and test what it touched. Without a plan, the site keeps working and updates are your team's job or quoted work."],
  ],
  "website-maintenance": [
    ["How much does website maintenance cost?", "Our Website Care & SEO Plan starts at $500 a month. It covers updates, security patches, fixes, support, 2 developer hours, 4 blog posts a month and on-page SEO. The SEO + Google Ads Plan, from $1,300 a month, adds Google Ads management, with ad spend paid to Google directly."],
    ["Do you maintain websites you didn't build?", "Yes. The plan takes sites built by someone else as well as ours, on WordPress or another platform. We review the site first and list the platform, plugins, backups and logins we're taking on, so you see what the plan covers before you commit."],
    ["What does website maintenance include?", "Updates and security patches, fixes for bugs and small problems, direct support from the founders, 2 developer hours a month, 4 blog posts you approve, on-page SEO and upkeep of the AI-search setup. You get a written report every month, and we can track something extra if it's simple to add. New pages and features are quoted separately."],
    ["Is hosting included in the maintenance plan?", "Yes, when we host the site. If it stays on your own host, we agree in writing what takes hosting's place in the plan, or we lower the monthly price."],
    ["Do I need a maintenance plan after you build my website?", "No. No build requires a plan, and the site keeps working without one. Bugs in the work we delivered stay covered. The plan is for owners who want updates, content and SEO handled every month."],
    ["Do you maintain WordPress websites?", "Yes. We update the core, theme and plugins, check backups and fix what breaks. If the site is slow, we audit it free and tell you what we'd change before you pay anything; that repair is quoted to scope."],
    ["Is there a contract, and how do I cancel?", "Plans run month to month. You can cancel with 30 days' notice, and the site stays yours."],
    ["What do the 2 developer hours cover?", "Small fixes and changes, such as a new section on a page or a change to a form. If a request needs more than 2 hours, we quote the extra before doing it. Upkeep of the AI-search setup doesn't use those hours."],
    ["What happens if an update breaks my site?", "We roll the update back and fix the problem at no charge. We test what each update touches before and after applying it, and the monthly report lists every update we made."],
    ["What happens if I stop the plan?", "The site stays yours and keeps working. You already hold your own copy of the code, documentation and accounts. If we host the site, hosting moves to an account in your name."],
  ],
  "small-business-website-design": [
    ["How much does a small business website cost?", `Our websites start at ${startingPrice("Starter")} for up to 7 pages, ${startingPrice("Growth")} for 8 to 20 pages with a full move and redirects for your old addresses, and ${startingPrice("Scale")} for larger sites. A website with booking, payments and automatic emails starts at $10,000. WordPress sites start from the same prices; repairs are quoted to scope. The price is fixed in writing before work starts.`],
    // 14 Dec 2026, Keyword Planner (US): "website developers for small business" 1,900, "website designers
    // for small business" 1,000, "average cost of website design for small business" 390, packages about 230.
    ["Are you website designers or website developers for small businesses?", "Both. We do the web design and the development: page layouts, the build, the editor you'll use and the launch. You work directly with Hassan and Imran."],
    ["Do you offer small business web design packages?", `Yes, three. Starter, from ${startingPrice("Starter")}, covers up to 7 pages. Growth, from ${startingPrice("Growth")}, covers 8 to 20 pages with a full move and redirects for your old addresses. Scale, from ${startingPrice("Scale")}, is for larger sites. Your written quote lists the pages and features in your package.`],
    ["What is the average cost of website design for a small business?", `It depends on who you hire and how many pages you need, so one average hides a wide range. Our own prices start at ${startingPrice("Starter")} for up to 7 pages. To compare a quote you've been given with what freelancers and agencies list publicly, use the free website cost calculator on our Tools page.`],
    // 14 Dec 2026, owner: say the same system works for these business types. Keyword Planner (US): law firm
    // website design 1,600, contractor 1,000, real estate 720, dental 480, restaurant 480. No page each until there is work to show.
    ["Do you do website design for law firms, contractors, dentists, restaurants and real estate agents?", `Yes. Each of them needs the same parts: clear service pages, proof, and an easy way to call, book or enquire. When you need more, the system we built for a medical training school adds online booking, payments, reminders and a staff portal, set up around how your business works. Websites start at ${startingPrice("Starter")}, and a website with that system starts at $10,000.`],
    // 14 Dec 2026: for "small business website redesign" (seodata.dev, US).
    ["Can you redesign my existing small business website?", `Yes. We first list what your current site does well: the pages that bring calls, the addresses that rank and the forms that work. If WordPress, Wix or Squarespace still fits, we redesign the site there, from the same starting prices as a new site. If it doesn't, we rebuild it from ${startingPrice("Starter")} for up to 7 pages, and redirect each address that changes.`],
    ["Can I move my website off Wix without losing Google rankings?", "Wix lets you export your data but not the site, so the pages are rebuilt and only the domain moves (Wix help centre, read October 2026). What protects your listings is the redirect map: every old Wix address points to its new page, with titles and descriptions carried over. We check Search Console after launch. Wix doesn't allow a domain transfer within 60 days of purchase. We don't promise rankings."],
    ["What moves over from Squarespace?", "As of October 2026, Squarespace exports basic pages, one blog and its posts as a WordPress-format file. It leaves out album, cover, index, portfolio and store pages, and images stay on Squarespace's servers. We download every image and PDF, rebuild the pages the export misses, and redirect each old address to its new page before you close the account."],
    ["Do I need a website or a website with a business system?", "If people mostly call or fill in a form, a website is enough, from $1,500. If you take bookings, deposits or class sign-ups and handle them by hand, a business system adds online booking, payments, automatic emails and a staff portal, from $10,000. Our free written check tells you which one fits."],
    ["How long does a small business website take?", `Starter builds typically take ${delivery("Delivery, Starter").toLowerCase()}, Growth ${delivery("Delivery, Growth").toLowerCase()} and Scale ${delivery("Delivery, Scale").split(".")[0].toLowerCase()}. The accepted written terms give the dates for your project.`],
    ["Can I edit the website myself?", "Yes. We agree which text, images and business details you will change, set up the editor for those tasks and show you in a live walkthrough. You also get written instructions."],
    ["Do I own my website?", "You buy your domain in your own name. At handover you receive the files we create, written instructions and control of the production accounts, as set out in your proposal."],
    // 20 Oct 2026: for "i need a new website built properly, not just a template" (Search Console).
    ["Is it a template, or built for my business?", `Our custom builds are designed and built for your pages, content and editing needs, starting at ${startingPrice("Starter")}. We also build on WordPress when its themes and plugins fit the site you need, from the same starting prices. A template-based approach may cost less when it meets your requirements. We'll explain where it fits before recommending a custom build.`],
  ],
  "medical-website-design": [
    ["How much does a medical website cost?", `Custom medical websites start at ${startingPrice("Starter")} for up to 7 pages, ${startingPrice("Growth")} for 8 to 20 pages and ${startingPrice("Scale")} for larger sites. We price a portal with logins, classes or payments after we review the workflow. We haven't built a medical practice website at these prices yet; our medical work so far is a training school. The written proposal sets the price before work starts.`],
    ["Have you built a medical website before?", "Yes, for a medical training school. For A Step Above Medical we rebuilt the website from WordPress with Next.js and Sanity, and built a team portal on Supabase for classes, students, payments and certificates. For practices, we've built a labelled demo with treatment pages and a consultation journey; every name in it is invented."],
    ["Can we use Google or Meta ad tags on a medical website?", "Yes, after a review. We list every tag, keep advertising tags off pages that hold private health information, and agree any measurement with your compliance adviser before adding it. Server-side tracking needs the same review."],
    ["Can patients book appointments on the website?", "Yes. If you already use a scheduling, practice management or EHR/EMR system, we link or embed its booking page, including telehealth visits if it offers them, and test it end to end. Booking built into the site, as we did for a medical training school, is a business system from $10,000. We scope anything that stores health information as a HIPAA project."],
    ["Will moving my practice website hurt our Google rankings?", "They can change after a move. We map existing pages, keep useful addresses where possible, redirect changed addresses to relevant replacements, and carry over agreed titles and descriptions. We check links before launch and Search Console afterwards; rankings are not guaranteed."],
    ["Can my staff update the website?", "Yes. Staff update services, provider bios, locations, opening hours and announcements in Sanity Studio. Every build that uses Sanity includes training on Sanity Studio and written documentation."],
    // 3 Dec 2026, owner: this is how treatment pages are written now (A Step Above Medical works the same way).
    ["Who writes the treatment pages, and does a clinician review them?", "We draft each page from your notes and leave it unpublished in Sanity. Your clinician reads and corrects it, and we flag the passages that need their expert judgement. This is our standard process, and it's written into your scope. Your clinician is responsible for the clinical accuracy of each page; we're responsible for publishing only what they approved. Nothing goes live until they approve it: they can publish it themselves, or send corrections by email, WhatsApp, Slack or whatever channel suits them, and we publish."],
    ["Can you build a HIPAA-compliant website?", `We can scope one, but we haven't delivered a HIPAA project yet. Most practice websites don't collect health information, so HIPAA doesn't apply to the pages themselves. If yours must collect or store protected health information, such as patient intake forms or records, we scope it as a HIPAA project and sign a Business Associate Agreement (BAA) with you. Compliance is shared between you, us and the providers, so no vendor can promise it alone. A Step Above Medical's website doesn't handle patient health information, so it wasn't built as a HIPAA project.`],
    // 3 Dec 2026: provider pages checked that day (spec-facts.json); owner has built on Neon, Render and Railway.
    ["What's the cheapest way to run a HIPAA website?", `Keep health information off the website: patients book and fill in intake forms in your EHR's patient portal, which that vendor's BAA already covers, so the website needs none. If the site must store health information, AWS, Google Cloud and Microsoft Azure all offer a BAA at no extra charge (AWS's is ${awsBaa.value}), so you pay only for usage. On our usual stack, Vercel signs a BAA with eligible Pro and Enterprise customers, as an add-on at ${vercelBaaPrice.value} on Pro, and Supabase's HIPAA option is ${supabaseHipaaPlan.value}. These prices are from each provider's own pages, read ${asOf("supabase-hipaa-plan")}, and your proposal lists the extra costs.`],
    ["What does a medical website cost to run each month?", `On our usual stack, Vercel Pro hosting is ${vercelPro.value} and Sanity's Free plan is ${sanityFree.value} for most small teams. We add Supabase Pro, ${supabasePro.value}, only when you need logins or records. Prices as of ${asOf("vercel-pro-price")}. On our maintenance or SEO package, hosting is included if you want it.`],
    ["How long does a medical website take?", `Starter builds take ${delivery("Delivery, Starter").toLowerCase()}, Growth ${delivery("Delivery, Growth").toLowerCase()} and Scale ${delivery("Delivery, Scale").split(".")[0].toLowerCase()}. Your accepted written terms give the dates for your project.`],
    // 3 Dec 2026, owner: every build targets WCAG 2.2 AA (automated plus keyboard and screen-reader checks).
    ["Is the website accessible (WCAG and ADA)?", "We build to WCAG 2.2 level AA, the current W3C standard. We run automated checks, then test the key pages with a keyboard and a screen reader. There's no official ADA certification for websites, so we don't promise one."],
    ["Can you set up Google Business Profile and local pages for each location?", "Yes, when it's in your scope; the proposal lists and prices the profile work. We set up or improve the Google Business Profile for each location, with the right categories, hours, address and phone, and build a matching location page with MedicalClinic structured data. Your proposal lists the locations. Nobody can guarantee a ranking."],
  ],
  "training-business-websites": [
    ["How much does a training business booking system cost?", `A course website with online registration, payments, automated student emails, a staff portal, attendance and certificates starts at $10,000. We include QuickBooks sync when you need it and can include small features or automations that fit the build. A course website on its own starts at ${startingPrice("Starter")} and is paid 30 / 70. We confirm the fixed price and scope in writing before work starts. For the booking system you pay 30 / 40 / 30, with the last 30% after a live booking test.`],
    ["Should I use class registration software or a custom booking system?", "Registration software is quicker to start and charges every month, either a flat fee or a share of each booking. Its booking pages usually sit on the vendor's system, outside your website. A custom system costs more up front, runs on your own site and accounts, and fits your own rules for deposits, reminders and certificates. If your current tool works, keep it."],
    ["Did the new booking system bring A Step Above Medical more bookings?", `Online bookings rose after launch, but the website wasn't the only change. New Google Ads campaigns started in the same period, replacing old ones that had counted homepage views as conversions. ${asam.adBudgetNote} We can't separate the website's share from the ads'. The booking counts, dates and what was counted are in the case study above.`],
    ["Can you move our classes and students from our current booking tool?", "Yes. Where your current tool allows it, we export upcoming classes, students and their payment status, import them into the new system and check the counts match. Your old website pages are redirected to their new addresses, so links and search listings keep working. Both systems run side by side until a live booking test passes."],
    ["Have you built a booking system for a training business?", `Yes. For A Step Above Medical, a medical training provider, we connected the course website to online booking, Stripe payments, student emails and a staff portal for classes, students and certificates. It is our one training-school build so far.`],
    ["Can students pay a deposit to hold a seat?", "Yes, when your booking rules need it. Stripe takes either the full fee or a deposit at registration, and the portal records what each student has paid. We agree the deposit, balance and refund rules with you before the build."],
    ["Can certificates be issued from the system?", "Yes. Certificates are issued from the staff portal using your template. For A Step Above Medical, certificates are emailed after the class."],
    ["Can it connect to QuickBooks?", "Yes, when the project needs it. Payments can be sent to your accounting software. A Step Above Medical's payments sync to QuickBooks every 30 minutes."],
  ],
};
