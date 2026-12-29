import type { ServicePreview } from "./service-data";
import { COMMERCIAL, POST_LAUNCH_SUPPORT_SUMMARY, SIGNED_SCOPE_REFUND, SUPPORT_CALENDAR_DAYS, startingPrice } from "@/data/company-facts";
import { MIGRATION_PROJECT_DETAILS } from "@/data/migration-projects";
import { amount, asOf, spec } from "@/data/spec-facts";
import { accountRecoveryRules as recovery, datasetFolderUrl, healthCenterCheck as homeCheck, landingPagePrices, nonprofitPriceCheck as priceCheck } from "@/data/datasets";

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
// 28 Dec 2026: the case study's long disclosure talks about Search Console figures these pages don't show.
const asamLive = "Independent client project, now live.";
const YOUR_ACCOUNTS = "The domain, database and editor are in your name. So is the hosting, unless you take it with our care plan.";
const vercelPro = spec("vercel-pro-price");
const sanityFree = spec("sanity-free-plan");
const supabasePro = spec("supabase-pro-price");
const vercelBaa = spec("vercel-hipaa-baa");
const supabaseBaa = spec("supabase-hipaa-baa");
const vercelBaaPrice = spec("vercel-hipaa-baa-price");
const supabaseHipaaPlan = spec("supabase-hipaa-plan");
const awsBaa = spec("aws-hipaa-baa");

// 27 Dec 2026, owner: use what the government has ordered. Every date and number below is read
// from spec-facts.json, which holds the official text it came from. Summary only, never legal advice.
const hhsLarge = spec("hhs-web-date-15-plus");
const hhsSmall = spec("hhs-web-date-under-15");
const hhsRule = { label: "HHS rule, 11 May 2026", href: hhsLarge.source };
const hhsExempt = { label: "45 CFR 84.85, what's exempt", href: spec("hhs-web-rule-exceptions").source };
const dojWeb = spec("doj-web-guidance");
const renovator = spec("epa-renovator-notice");
const [schoolYears, transcripts] = spec("california-school-records").value.split(", and ");

// 27 Dec 2026: our own automatic check of health center home pages.
const ofPages = (n: number) => `${n} of ${homeCheck.read} (${Math.round((n / homeCheck.read) * 100)}%)`;

const medicalRules: ServicePreview["rules"] = {
  title: "Does the 2027 accessibility deadline apply to your practice?",
  intro: `If you take Medicare or Medicaid, a federal accessibility date applies to your website and any mobile app. The US health department (HHS) counts both as federal money and estimates that ${spec("hhs-funded-doctors").value} receive it. Your site and app have to meet WCAG 2.1 AA, and so does a booking page or patient portal that another company runs for you.`,
  rows: [
    { title: "15 or more employees", body: `Your date is ${hhsLarge.value}. Start with the pages patients need to get care: booking, intake forms, the portal login and your contact details.`, sources: [hhsRule, { label: "HHS on Medicare Part B, May 2024", href: spec("hhs-medicare-part-b").source }, hhsExempt] },
    { title: "Fewer than 15 employees", body: `Your date is ${hhsSmall.value}, a year later than for larger practices. HHS says your other duties to patients with disabilities already apply, including when you serve them online.`, sources: [hhsRule, hhsExempt] },
    { title: "Public clinics and health departments", body: `If your clinic is part of a state, city or county government, a Justice Department rule applies as well: ${spec("doj-web-date-50k").value} where the population is 50,000 or more, and ${spec("doj-web-date-smaller").value} for smaller governments and special districts.`, sources: [{ label: "Justice Department rule, April 2026", href: spec("doj-web-date-50k").source }] },
    { title: "A booking page or portal another company runs", body: "The rule covers tools you provide through a contract or license, so a booking page or portal that another company runs counts as yours. Ask the company for its accessibility report, often called a VPAT, and a date for any fixes. We test the route from your website to that page and tell you what we find.", sources: [{ label: "45 CFR 84.84", href: "https://www.law.cornell.edu/cfr/text/45/84.84" }] },
    { title: "Patient forms and PDFs", body: "A PDF posted before your date is exempt, unless people still use it to apply for, get or take part in your services. A new-patient packet or consent form that patients fill in today is likely to count. We list the forms still in use and quote for turning them into forms on the page.", sources: [hhsExempt] },
    { title: "Practices with no federal money", body: "There's no set date. The ADA still applies to medical offices, and the Justice Department points to WCAG as helpful guidance.", sources: [{ label: "Justice Department web guidance", href: dojWeb.source }] },
  ],
  note: `We read these on the official texts in ${asOf("hhs-web-date-15-plus")}. Some content is exempt and HHS may still change its rule, so check your own case with a lawyer. We build to WCAG 2.2 AA, which covers 2.1 AA.`,
  link: { label: "How we test and fix a website for accessibility", href: "/services/website-accessibility" },
};

const trainingRules: ServicePreview["rules"] = {
  title: "Which rules apply to a training school's website and records?",
  intro: "The rules depend on what you teach, who pays you and which state you're in. Seven cases to check are below. Tell us which apply to you, and your quote lists the records, reminders and exports to match.",
  rows: [
    { title: "Courses for a license or certificate", body: "Under the ADA, a private school that runs courses for a license, certification or trade has to offer them in an accessible place and manner, or arrange an accessible alternative. That rule is about the course, but students have to book it first. So we build booking pages that work with a keyboard and a screen reader, and can add a line telling students how to ask for help.", sources: [{ label: "28 CFR 36.309", href: spec("ada-courses-rule").source }] },
    { title: "Schools that receive federal health money", body: `If your school gets money from the US health department (HHS), directly or through your state or another organization, your website and booking pages have to meet WCAG 2.1 AA by ${hhsLarge.value} with 15 or more employees, or by ${hhsSmall.value} with fewer. That includes booking tools you rent and any mobile app. We build to WCAG 2.2 AA, which covers 2.1 AA.`, sources: [hhsRule] },
    { title: "Schools that take workforce-funded students", body: `Some students' fees are paid with federal money under the Workforce Innovation and Opportunity Act (WIOA). To accept it, your programs have to be on your state's list of eligible training providers. You then send the state figures for those students ${spec("wioa-provider-report").value}, including tuition and fees, credentials earned and completion rate. We can have the portal export each funded student's program, dates, fees and result, so the report starts from your own records.`, sources: [{ label: "20 CFR 680.410, the state list", href: spec("wioa-provider-list").source }, { label: "20 CFR 680.490, what you report", href: spec("wioa-provider-report").source }] },
    { title: "Bloodborne pathogens classes", body: `OSHA has employers keep each class's date, its contents or a summary of them, the trainer's name and qualifications, and the name and job title of everyone who attended, for ${spec("osha-bloodborne-training-records").value}. Employers may ask you for it, so we can build the portal to export that list for each employer who books.`, sources: [{ label: "29 CFR 1910.1030(h)(2)", href: spec("osha-bloodborne-training-records").source }] },
    { title: "Truck and bus driver (CDL) schools", body: `When a driver finishes entry-level training, the school reports it to the federal Training Provider Registry ${spec("fmcsa-training-report").value}, and keeps its records for ${spec("fmcsa-training-records").value}. We can have the portal list each finished driver until someone marks the report as sent.`, sources: [{ label: "49 CFR 380.717", href: spec("fmcsa-training-report").source }, { label: "49 CFR 380.725", href: spec("fmcsa-training-records").source }] },
    { title: "Lead-safe renovation (RRP) courses", body: `The EPA has the training provider send notice ${renovator.value.replace("a class and no", "a class, then a student list with certificate numbers, test scores and photos no")}. Some states run this program themselves. We can add a reminder for both dates and prepare the list.`, sources: [{ label: "40 CFR 745.225", href: renovator.source }] },
    { title: "State-licensed schools", body: `Each state sets its own rules. In California, for example, approved schools keep student records for ${schoolYears} and ${transcripts}. Some programs that cost $2,500 or less, with no state or federal student aid, are exempt from California's private school law. Ask the state before you assume yours is. We can keep past students searchable and ready to export.`, sources: [{ label: "California records rule", href: spec("california-school-records").source }, { label: "California exemptions (PDF)", href: spec("california-school-exemption").source }] },
  ],
  note: `We read each rule on the official text in ${asOf("ada-courses-rule")}. This is a summary, not legal advice, so check your own case with the agency or a lawyer.`,
  link: { label: "How we test and fix a website for accessibility", href: "/services/website-accessibility" },
};

// The accessibility page keeps to short answers; the detail for practices stays on the medical page.
const accessibilityRules: ServicePreview["rules"] = {
  title: "What do the rules ask of your website?",
  intro: "It depends on who funds you. Federal health money brings a standard and a date. State and local governments have their own dates, and other businesses have none. Find the line that fits, then read the official page beside it.",
  rows: [
    { title: "You receive federal health money", body: `The US health department (HHS) counts Medicare, Medicaid and grants, including money that reaches you through your state or another organization. Under Section 504 of the Rehabilitation Act, your website and mobile apps have to meet WCAG 2.1 AA by ${hhsLarge.value} if you have 15 or more employees, or by ${hhsSmall.value} with fewer.`, sources: [hhsRule, { label: "45 CFR 84.84, the website rule", href: spec("hhs-web-rule-scope").source }, { label: "45 CFR 84.10, who counts as funded", href: spec("hhs-recipient-pass-through").source }] },
    { title: "Some content the HHS rule leaves out", body: "Old pages kept only for reference in a clearly marked archive, documents and social media posts from before your deadline, password-protected documents about one person, and posts by other people on your pages, unless they post for you. An old PDF still counts if people use it to apply for or take part in your services. The official text sets the conditions.", sources: [{ label: "45 CFR 84.85", href: spec("hhs-web-rule-exceptions").source }, { label: "45 CFR 84.10, what counts as archived", href: spec("hhs-recipient-pass-through").source }] },
    { title: "You're a state or local government", body: `The date is ${spec("doj-web-date-50k").value} where the population is 50,000 or more, and ${spec("doj-web-date-smaller").value} for smaller governments and special districts. The standard is WCAG 2.1 AA here too.`, sources: [{ label: "Justice Department rule, April 2026", href: spec("doj-web-date-50k").source }] },
    { title: "You're any other business open to the public", body: "There's no set date and no detailed technical standard. The Justice Department's position is that the ADA covers what you offer online too, and it points to WCAG as helpful guidance.", sources: [{ label: "Justice Department web guidance", href: dojWeb.source }] },
    { title: "Another company runs your booking page or portal", body: "The HHS rule covers those tools as well. Ask the company for its accessibility conformance report, often called a VPAT after the template it's written on. It explains how the product meets the federal accessibility standards. Get any promise to fix something in writing.", sources: [hhsRule, { label: "Section508.gov on these reports", href: spec("accessibility-conformance-report").source }] },
    { title: "Someone offers a certificate or an overlay", body: `There are no ADA certification offices. In April 2025 the Federal Trade Commission approved a final ${spec("ftc-accessibility-order").value} order against a company that said its plug-in could make any website meet WCAG.`, sources: [{ label: "Northeast ADA Center", href: spec("ada-certification").source }, { label: "Federal Trade Commission, April 2025", href: spec("ftc-accessibility-order").source }] },
  ],
  note: `We read these on the official pages in ${asOf("hhs-web-date-15-plus")}. This is a summary, not legal advice. HHS may still change its rule, so check your own case with a lawyer.`,
  link: { label: "See the dates explained for medical practices", href: "/services/medical-website-design#rules" },
};

// 27 Dec 2026: what a giving provider keeps from one gift. The gift is an example; the rates are the providers' own.
const GIFT = 50;
const kept = (...rates: [percent: number, cents: number][]) => `$${(Math.round(rates.reduce((sum, [percent, cents]) => sum + GIFT * percent + cents, 0)) / 100).toFixed(2)}`;
const rate = (id: string): [number, number] => [amount(id, "percent"), amount(id, "cents")];
const donorboxFee: [number, number] = [amount("donorbox-standard-fee", "percent"), 0];
const paypalFees = { label: "PayPal's US fees", href: spec("paypal-donation-fee").source };
const stripeFees = { label: "Stripe's prices", href: spec("stripe-us-card-fee").source };

const givingRules: ServicePreview["rules"] = {
  id: "giving-fees",
  title: "What does online giving cost?",
  intro: `The provider that handles the card keeps a fee from every gift. At published US rates, the four options below take between about ${kept(rate("paypal-charity-fee"))} and ${kept(rate("stripe-us-card-fee"), donorboxFee)} out of a $${GIFT} gift. The fee goes to the provider, not to us.`,
  rows: [
    { title: "Stripe", body: `${spec("stripe-us-card-fee").value}, so about ${kept(rate("stripe-us-card-fee"))} of a $${GIFT} gift. A registered nonprofit can ask Stripe for a lower rate if ${spec("stripe-nonprofit-program").value} of what it takes there is tax-deductible donations. Tickets, memberships and auction payments don't count towards that.`, sources: [stripeFees, { label: "Stripe on nonprofit rates", href: spec("stripe-nonprofit-program").source }] },
    { title: "PayPal", body: `${spec("paypal-donation-fee").value} on a donation, about ${kept(rate("paypal-donation-fee"))} of $${GIFT}. Charities that PayPal has approved pay ${spec("paypal-charity-fee").value}, about ${kept(rate("paypal-charity-fee"))}.`, sources: [paypalFees] },
    { title: "Square", body: `${spec("square-api-fee").value} when donors pay on Square's form inside your website, about ${kept(rate("square-api-fee"))} of $${GIFT}. On Square's own payment pages, its Free plan charges ${spec("square-online-fee").value}, about ${kept(rate("square-online-fee"))}.`, sources: [{ label: "Square's prices", href: spec("square-online-fee").source }] },
    { title: "Donorbox", body: `Donorbox takes ${spec("donorbox-standard-fee").value} of each gift, and Stripe or PayPal takes its card fee as well. With Stripe's standard rate, that comes to about ${kept(rate("stripe-us-card-fee"), donorboxFee)} of $${GIFT}. It's a ready-made giving form with no monthly charge on its Standard plan.`, sources: [{ label: "Donorbox's prices", href: spec("donorbox-standard-fee").source }] },
    { title: "Who pays the fee?", body: "Your organization does, because the provider takes it out of each gift. Some providers, Donorbox among them, let you ask donors to add the fee to their gift. Your quote names the provider we'd set up and what it charges.", sources: [{ label: "Donorbox's prices", href: spec("donorbox-standard-fee").source }] },
  ],
  note: `US prices, read on the providers' own pages in ${asOf("paypal-donation-fee")}. Gifts from cards issued in other countries can cost more.`,
};

// 28 Dec 2026: what each service's own help pages say when the developer who holds the account can't be reached.
const numberWord = ["none", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
const source = (label: string, id: string) => ({ label, href: spec(id).source });
const accountRules: ServicePreview["rules"] = {
  id: "accounts",
  title: "Can you get your accounts back without your old developer?",
  intro: `Often, yes, if you can prove that the domain, the business or the payments are yours. We read the help pages of ${recovery.read} services on 28 December 2026. ${numberWord[recovery.setRoute][0].toUpperCase()}${numberWord[recovery.setRoute].slice(1)} give you a set way back in, ${numberWord[recovery.caseByCase]} look at proof case by case or can help only a little, and ${numberWord[recovery.none]} describe no way in without the person who holds the account.`,
  rows: [
    { title: "Domain name: yes, if it's in your name", body: `Under ICANN's rules for .com and other endings that aren't country codes, the registrar has to give the registered holder a transfer code within ${spec("icann-transfer-code").value} of being asked. GoDaddy also has a recovery request for anyone listed as the registrant, and asks for a photo ID. If the domain is in your developer's name, ask them to release it before anything else.`, sources: [source("ICANN's questions for domain holders", "icann-transfer-code"), source("GoDaddy on getting back in", "godaddy-registrant-recovery")] },
    { title: "Google: usually yes, except for Tag Manager", body: `You can ask for a Business Profile that someone else holds. They have ${spec("google-business-ownership-request").value} to respond, and after that you may be able to claim it. For Analytics, you prove the site is yours by adding a small file to it. For Search Console, you verify the site yourself and then remove the old owner. A Tag Manager account with no admin is deleted, and anyone who can still view it has ${spec("google-tag-manager-no-admin").value} to export it.`, sources: [source("Business Profile", "google-business-ownership-request"), source("Analytics", "google-analytics-no-admin"), source("Search Console", "google-search-console-lost-owner"), source("Tag Manager", "google-tag-manager-no-admin")] },
    { title: "WordPress: yes, if you can get into the hosting", body: "On your own hosting, the admin password can be reset through the site's database, so you don't need the old login. WordPress.com is a separate service. There, only the site's owner can transfer it, and a payment you made can help prove the account is yours.", sources: [source("WordPress.org on passwords", "wordpress-password-database"), source("WordPress.com on transfers", "wordpress-com-transfer"), source("WordPress.com on proof", "wordpress-com-proof")] },
    { title: "Squarespace and Wix: with proof, case by case", body: "Squarespace looks at each request on its own when the owner can't be reached. Wix usually goes by whose billing details paid for the plan, and it may turn down someone who didn't create the site.", sources: [source("Squarespace on proving ownership", "squarespace-owner-unavailable"), source("Wix on site ownership", "wix-site-ownership"), source("Wix on disputes", "wix-ownership-dispute")] },
    { title: "Webflow: the domain perhaps, the site no", body: "A site belongs to the Workspace it sits in. If that's your agency's and they can't be reached, Webflow says it can't transfer or export the site for you, though it may release the domain. Plan to rebuild the pages in a Workspace of your own.", sources: [source("Webflow on site ownership", "webflow-agency-workspace")] },
    { title: "Hosting and code: ask while they still answer", body: "WP Engine says it can do very little if the only owner can't be reached. GitHub needs administrator access to move the code. Vercel needs an owner of the team the site is leaving, though it has a recovery form for business accounts. Ask to be made an owner, or at least for a full copy of the code and the database.", sources: [source("WP Engine", "wpengine-owner-unavailable"), source("GitHub", "github-repository-transfer"), source("Vercel on transfers", "vercel-project-transfer"), source("Vercel's recovery form", "vercel-account-recovery")] },
    { title: "Shopify, Square and Lovable: through the current owner", body: "A Shopify store has one owner, and that person or an organization administrator makes the change. On Square, only the owner can transfer the account. A Lovable project passes to a member of its workspace, though on any plan the code can be kept in a repository of your own.", sources: [source("Shopify", "shopify-store-owner"), source("Square", "square-account-owner"), source("Lovable", "lovable-code-any-plan")] },
    { title: "What to have ready", body: "A photo ID, your company's papers, and a statement or receipt that shows whose card paid. GoDaddy, Squarespace, Wix and Webflow each ask for some of these. Webflow says it can't accept a contract as proof.", sources: [source("GoDaddy", "godaddy-registrant-recovery"), source("Squarespace", "squarespace-owner-unavailable"), source("Wix", "wix-site-ownership"), source("Webflow", "webflow-agency-workspace")] },
  ],
  note: "These are the companies' own published pages, and they change, so open the link before you act. This isn't legal advice. If someone refuses to hand over something you've paid for, speak to a lawyer.",
  data: { label: `See all ${recovery.read} services, with the proof each one asks for`, href: datasetFolderUrl("website-account-recovery-rules-2026-12") },
  link: { label: "Check what you own and what your contract should say", href: "/blog/do-you-own-your-website" },
};

const stackCosts: ServicePreview["costs"] = {
  title: "What the stack costs to run.",
  intro: `Expect $${amount("vercel-pro-price", "monthly")} a month for hosting and $0 for the content editor. A database and logins add from $${supabasePro.value.match(/\$(\d+)/)![1]} a month, only if you need them. The build itself is a one-off.`,
  lines: [
    ["Hosting", `Vercel Pro, ${vercelPro.value}`],
    ["Content editor", `Sanity Free, ${sanityFree.value} for most small teams`],
    ["Database and logins, only if you need them", `Supabase Pro, ${supabasePro.value}`],
    ["Domain", "Paid yearly to your registrar, in your name"],
  ],
  note: `Published prices as of ${asOf("vercel-pro-price")}. On our maintenance or SEO package, hosting is included if you want it.`,
  links: [{ label: "Every monthly bill, line by line", href: "/blog/website-monthly-running-cost" }],
};

// 27 Dec 2026: a booking system needs the database, and takes card payments, so its bills are listed in full.
const bookingCosts: ServicePreview["costs"] = {
  title: "What the system costs to run.",
  intro: `Expect from $${amount("vercel-pro-price", "monthly") + Number(supabasePro.value.match(/\$(\d+)/)![1])} a month for hosting and the database, plus your yearly domain and your card processor's fee on each payment. The build itself is a one-off.`,
  lines: [
    ["Hosting", `Vercel Pro, ${vercelPro.value}`],
    ["Database and staff logins", `Supabase Pro, ${supabasePro.value}`],
    ["Content editor", `Sanity Free, ${sanityFree.value} for most small teams`],
    ["Card payments", `Stripe, ${spec("stripe-us-card-fee").value} on US cards`],
    ["Domain", "Paid yearly to your registrar, in your name"],
  ],
  note: `Published prices as of ${asOf("vercel-pro-price")}. On our maintenance or SEO package, hosting is included if you want it.`,
  links: [{ label: "Every monthly bill, line by line", href: "/blog/website-monthly-running-cost" }],
};

export const audienceServices: ServicePreview[] = [
  {
    slug: "small-business-website-design", name: "Small business websites", category: "Small business website design",
    title: "Small business website design.", accent: "Built with the founders.",
    lead: `Make it easy for someone on a phone to see what you charge, call you or book a visit. Websites start at ${startingPrice("Starter")}. A site with bookings, payments and automatic emails starts at $10,000. Hassan and Imran agree the price with you in writing. If you’re moving an existing site, we redirect changed links and set up the new pages for Google and AI search.`,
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
      ["WordPress", "A WordPress website starts from the same prices as a custom one, with the theme, plugins, hosting and who handles updates named in the quote. We price repairs after a free audit."],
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
    priceCopy: `Websites start at ${startingPrice("Starter")} (up to 7 pages), ${startingPrice("Growth")} (8 to 20 pages) and ${startingPrice("Scale")} (larger sites). If you already have a site, moving it and redirecting its old addresses is included. A website with a business system (booking, payments, automatic emails and a staff portal) starts at $10,000. The same starting prices apply to WordPress. We price repairs after a free audit. The price is fixed in writing. Websites are paid 30 / 70 and business systems 30 / 40 / 30. If we don't deliver the signed scope, you get 100% back.`,
    scopeNotes: [["Included work", "Pages, design, content responsibilities and forms listed in the quote."], ["Your accounts", "Domain in your name; hosting arranged as agreed."], ["Your confidence", "Written instructions and a live demo of the editing tasks agreed for your site."]],
    relatedService: { name: "WordPress websites", href: "/services/wordpress" },
    costs: stackCosts,
  },
  {
    slug: "medical-website-design", name: "Medical websites", category: "Medical website design & development",
    title: "Medical website design.", accent: "For practices and clinics.",
    lead: `We design and develop websites for doctors, practices and clinics. Patients can find the right treatment, meet your team and book or enquire, and your staff can update services, profiles and opening hours without waiting for a developer. You work directly with Hassan and Imran, with a fixed price in writing. Custom websites start at ${startingPrice("Starter")}.`,
    image: "/work/medical-template-hero.png", imageAlt: "Medical practice website demo homepage with treatment navigation", imageCaption: "Medical practice website / Design concept",
    problemTitle: "What should your website do for patients and staff?", problemIntro: "A medical website should help a visitor decide which treatment fits, how to book or enquire and who they'll see. After that, decide what your staff update themselves and which tracking tags belong on which pages.",
    checks: [
      ["Services and treatments", "Plan a page for each treatment or service, with the questions patients ask before they book, plus provider bios and the insurance plans you accept."],
      ["Enquiries and booking", "Decide how patients book or enquire: a form, a phone call, a patient intake form, or the booking page of your practice management or EHR/EMR system, telehealth visits included if it offers them. If your patient portal already handles booking and intake, we link to it instead of building it twice. We test the agreed route from the website to your inbox or system."],
      ["Staff editing", "Choose the text, staff profiles, locations and opening hours your team needs to edit. We demonstrate those tasks before handover."],
      ["Patient information", "HIPAA-compliant website design starts with what patients type in, where it goes and who can see it. Forms ask only for what the agreed workflow needs. If the site must collect or store protected health information, we scope it as a HIPAA project: providers that sign a Business Associate Agreement (BAA), health information kept out of the content editor, and a BAA between you and us."],
      ["Ad and analytics tags", "Google and Meta tags help measure ads, but on a booking or patient login page they can send health details to the ad company. We review the tags and booking journey with you, keep advertising tags away from private health information, and agree what can be measured before adding tracking. Server-side tracking still needs the same privacy review."],
      ["Accessibility", "Every build targets WCAG 2.2 level AA. We run automated checks, then test the key pages, such as booking and contact, with a keyboard and a screen reader. On A Step Above Medical's site, testing by hand found two problems that Lighthouse accessibility scores of 99 and 100 had missed. We fixed both in December 2026."],
      ["Local search", "Each location gets its own page with MedicalClinic structured data (schema.org markup that tells search engines your address, hours and phone), matching the Google Business Profile for that location."],
    ],
    // 27 Dec 2026, owner: use the health center data on this page as well. The full table stays on the accessibility page.
    finding: {
      id: "health-center-check", title: `We checked ${homeCheck.read} US health center home pages. ${homeCheck.failed} failed a test.`,
      intro: `In December 2026 we drew ${homeCheck.drawn} US health centers at random from the government's public list and ran an automatic accessibility check on their home pages. We could read ${homeCheck.read}, and ${homeCheck.failed} of those failed at least one WCAG test. Here are four of the results.`,
      head: ["What we found", "Home pages"],
      rows: [
        ["Text too faint against its background to read easily", ofPages(homeCheck.contrast)],
        ["Links with no name for a screen reader to read out", ofPages(homeCheck.links)],
        ["A setting that tells phones not to zoom in", ofPages(homeCheck.zoom)],
        ["An accessibility plug-in had loaded, and the page still failed before anyone opened its menu", `${homeCheck.pluginFailed} of the ${homeCheck.plugin} that had one (${Math.round((homeCheck.pluginFailed / homeCheck.plugin) * 100)}%)`],
      ],
      note: `Health centers aren't private practices, so your own result may differ. Only ${homeCheck.plugin} pages had a plug-in, so treat that row as a small group. We checked home pages only, an automatic check finds only part of what stops people, and this isn't a legal finding about anyone.`,
      link: { label: "See the full results and how we tested", href: "/services/website-accessibility#health-center-check" },
    },
    detailsTitle: "Your editor, accounts and existing pages.", detailsIntro: "Our usual stack is Next.js on Vercel, Sanity for content, and Supabase when the site needs a database and logins. We also build on AWS, Google Cloud, Microsoft Azure, Neon, Render and Railway, or the editor your practice prefers. The proposal names each account and what it costs to run.",
    details: [
      ["Website on Next.js and Vercel", "Pages for treatments, locations and provider bios, hosted on Vercel Pro. We test mobile speed against Google's Core Web Vitals before launch. After we rebuilt A Step Above Medical's site, its home page scored 99 out of 100 on Google's phone speed test, on 13 December 2026. The old site scored 62 on 17 October."],
      ["Editor on Sanity", "Your team updates services, staff, locations, opening hours and announcements in Sanity Studio."],
      ["Database and logins on Supabase", "We add a database or portal only when the agreed workflow needs it. Patient information needs its own security and compliance scope, and it stays out of the public website editor."],
      ["Moving from WordPress, Wix or Squarespace", "We map your existing pages, keep useful addresses where possible, and redirect changed addresses to their relevant replacements. We carry over agreed content and search metadata, test links and check Search Console after launch."],
    ],
    workTitle: "Booking, payments and a staff portal, live at a medical training school.", workIntro: "At A Step Above Medical, people book a place and pay online, and staff manage bookings, payments and records in a separate team portal. A practice often needs the same parts. Our practice demo, a design concept for a fictional practice, shows how a patient could choose a treatment and request a consultation.",
    workName: "A Step Above Medical", workImage: "/work/a-step-above-medical-preview-homepage.png", workAlt: "A Step Above Medical live course website", workHref: "/work/a-step-above-medical",
    workDescription: asam.summary, workCaveat: asamLive,
    secondWork: { name: "Medical practice demo", image: "/work/medical-template-hero.png", alt: "Medical practice website demo homepage with treatment navigation", href: "/work/medical-template", description: "Follow a patient from a treatment page to a consultation request.", caveat: "Design concept for a fictional practice." },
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
    scopeNotes: [["Included work", "Pages, editor, forms and connections listed in the quote."], ["Your accounts", "Domain and database in your name; hosting as agreed in the proposal. The code is yours once you've paid in full."], ["Your team", "Written instructions and a live walkthrough of the editing tasks."]],
    // 14 Nov 2026: linked both ways with the training-business page (Imran's brief).
    relatedService: { name: "Training business websites and booking systems", href: "/services/training-business-websites" },
    costs: stackCosts,
    rules: medicalRules,
  },
  // 14 Nov 2026, Imran's brief: a page for training providers, with A Step Above Medical as
  // the example. The medical page targets practices and clinics; this one targets class-based
  // training businesses. ASAM facts stay exactly as the case study states them: certificates
  // are emailed after the class, payments sync to QuickBooks every 30 minutes. Everything else
  // here is described as scope we can agree, not as something ASAM has.
  {
    slug: "training-business-websites", bookCall: true, name: "Training business websites", category: "Training business websites & booking systems",
    title: "Class booking systems and websites for training schools.", accent: "Students book online. Less admin for you.",
    lead: "We build class booking systems for training schools. Students choose a class and pay online, reminders and certificates go out by email, and your team manages schedules, attendance and approvals in one place.",
    image: "/work/a-step-above-medical-portal-classes.png", imageAlt: "A Step Above Medical staff portal showing the class schedule", imageCaption: "Client build / A Step Above Medical / Pre-launch capture",
    problemTitle: "Is your website costing you students?", problemIntro: "Our free written check finds where your team loses time between a student signing up and receiving a certificate. Tell us which steps slow you down, and we'll explain what can be automated and what it would cost.",
    checks: [
      ["Are bookings scattered across calls, emails and spreadsheets?", "Show us how a student signs up today and where the handoffs slow your team down."],
      ["Does the same admin come back after every class?", "We review reminders, attendance, certificates and payment records together."],
      ["Which part would you change first?", "Start with the work that matters most. The written proposal sets the features and cost before we build."],
    ],
    detailsTitle: "What a training management system includes.", detailsIntro: "A training management system is a course website joined to a staff portal. Students book and pay on the website, and your team runs the classes, payments and certificates in the portal. It's for classes on a schedule, not for hosting recorded lessons. We start with the parts you use, and the proposal names every feature, account and running cost.",
    details: [
      ["Course and location pages", "Each course and each location can have its own page with its upcoming classes. Your team edits them in Sanity, and we set them up so search engines can read them."],
      ["Booking and payments", "This is the course booking platform your students use: they choose a class, register and pay by Stripe, in full or with a deposit. An employer can pay for several seats at once, and each person gets a link to add their own details. We set the seat limits, the waitlist and the rules for moving or cancelling a seat around your classes. If you take payments through Square or PayPal, we can connect those."],
      ["Automated emails", "Students get booking confirmations, reminders, class details and follow-ups. Staff can get new booking alerts, and instructors can receive their class rosters automatically. If your certificates expire, we can add a renewal reminder."],
      ["Staff portal", "Manage schedules, enrolment, rosters, attendance, instructor assignments and student records in one workspace, for every location. An administrator can see every class, and an instructor only their own. Your team can export its records, and the Supabase account is in your name."],
      ["Certificates and accounting", "Staff approve completion in the portal, and the system generates and emails certificates from your template. If you need QuickBooks Online, we can sync payments and refunds as part of the build."],
      ["Moving off your old site and booking tool", "We list every page and course URL on your current site and redirect each old address to its new page, so old links and bookmarks still work. Search listings can take a few weeks to update. Upcoming classes and student records come across from your current booking tool, and both run side by side until a live booking test passes. A Step Above Medical moved from The Events Calendar, Event Tickets and Ninja Forms on WordPress."],
    ],
    workTitle: "Class registration and certificates for a medical school.", workIntro: `A Step Above Medical teaches phlebotomy and IV therapy. ${asam.firstMonthResult} ${asam.adBudgetNote} So the website isn't the only cause.\n\nBefore the move, the site ran on WordPress, and staff confirmed each student's place and sent a payment link by hand. Now students choose a class and pay online with Stripe, staff manage class lists and certificates in one portal, and payments sync to QuickBooks every 30 minutes. The school's co-founder, Dillon Lynch, told us on 21 November 2026, in his words and not our count: "We did 6x technically since the business launched the new website."`,
    workName: "A Step Above Medical", workImage: "/work/a-step-above-medical-preview-homepage.png", workAlt: "A Step Above Medical course website, captured before launch", workHref: "/work/a-step-above-medical",
    workDescription: "A course website, a content editor and a staff portal for classes, students, payments and certificates. Rebuilt from WordPress with Next.js, Sanity and Supabase.", workCaveat: "Independent client project, live since 20 October 2026. The picture was captured before launch.",
    // 21 Dec 2026, owner: show Dillon's own Clutch review (and what it reports) beside the project, not a separate client's.
    reviewId: "a-step-above-medical",
    pathTitle: "Connect what you have, or build it new.", pathIntro: "You don't have to replace a website that works. We can add booking, payments or a staff portal next to it, or build the whole system. We usually build with Next.js, Sanity and Supabase: the accounts are in your name, and your team can export its records. If you already use another platform or cloud, we can build on that when it fits better.", process: { label: "04 / From call to first class", title: "Start with a 15-minute call.", intro: "Show us how a student books today. We agree the first release and price in writing, you test it on a private link, and your team is trained at launch." }, faqTitle: "Class booking system questions: cost, payments and certificates.", faqIntro: "Your courses, booking rules and integrations go in the written proposal.",
    paths: [
      ["Connect", "Keep your current website", "If your website works for you, we can start with booking, payments or a staff portal alongside it. We price that once we've seen your site."],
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
    priceCopy: `The booking system starts at $10,000: a course website and staff portal with online registration, payments, automated student emails, attendance and certificates, set up so search engines and AI assistants can read your course pages. We include QuickBooks sync if you need it. A course website on its own, without online booking, starts at ${startingPrice("Starter")} and is paid 30 / 70. We fix the price in writing. For the booking system you pay 30 / 40 / 30, with the last 30% after a live booking test. ${SIGNED_SCOPE_REFUND}`,
    scopeNotes: [["Included work", "Your proposal lists the pages, booking rules, portal screens and integrations. Tell us about the manual steps you want to remove. We can include a small feature or automation that fits the build."], ["Your accounts", "Domain, database, payment and accounting accounts in your name. The code is yours once you've paid in full."], ["Your team", "Written instructions and a live walkthrough of the staff tasks."]],
    relatedService: { name: "Medical websites for practices and clinics", href: "/services/medical-website-design" },
    costs: bookingCosts,
    rules: trainingRules,
  },
  {
    // 14 Dec 2026: new page for "website maintenance services" and "website maintenance plans"
    // (seodata.dev, US: about 2,900 and 720 a month). "Website maintenance cost" stays with the
    // guide /blog/website-monthly-running-cost; the two link to each other. Plan facts are the
    // "Ongoing services" and "Hosting" entries in company-facts.ts. Owner confirmed 14 Dec: the
    // plan takes sites built by someone else, and hosting is included only when we host.
    slug: "website-maintenance", name: "Website maintenance", category: "Website maintenance services",
    title: "Website maintenance services.", accent: "Updates, fixes and someone to ask.",
    lead: "We look after your website from $500 a month, whether we built it or someone else did. The Website Care & SEO Plan covers updates, security patches, fixes, support, 4 blog posts and on-page SEO, with a written report every month. If you only want the upkeep, it costs less. You talk to Hassan and Imran directly, and your domain, logins and code stay yours.",
    image: "/work/ladies-4-jesus-sections.png", imageAlt: "Ladies 4 Jesus community page with stories, devotionals and questions sections, a client website", imageCaption: "Client website / Ladies 4 Jesus / Moved from WordPress",
    problemTitle: "Who looks after your website right now?", problemIntro: "If the answer is nobody, four things need a check: updates, backups and access, forms and bookings, and how the site is doing in search. We look at those first on any site we're asked to take over. The review is free and in writing.",
    checks: [
      ["Updates", "Which plugins, libraries or framework versions are behind, and which of them have published security fixes."],
      ["Backups and access", "Where backups are kept, who can restore one, and who holds the domain, hosting and admin logins."],
      ["Forms and bookings", "Whether an enquiry sent today reaches the right inbox. We test it instead of assuming."],
      ["Search health", "What Search Console reports: pages Google hasn't indexed, one page living at two addresses, and searches sitting just off page one."],
    ],
    detailsTitle: "What the Website Care & SEO Plan covers.", detailsIntro: "From $500 a month you get updates and security patches, fixes and support, weekly backups, 4 blog posts, on-page SEO and a monthly report. Hosting is included when we host the site. Your written scope lists what applies to yours.",
    details: [
      ["Updates and security", "On WordPress we update the core, the theme and the plugins. On a custom site it's the framework and its libraries. We watch for security advisories that affect your site, test what each update touched and tell you what changed."],
      // 14 Dec 2026, owner: response times are our standard support terms; month to month with 30 days' notice;
      // weekly backups, daily backups with automatic restore at extra charge; a broken update is rolled back and fixed free.
      ["Fixes and support", "Bugs and small problems are fixed as they come up, and you can ask the founders questions directly. Support runs 9 to 5 US Eastern time. Urgent problems are acknowledged within 1 hour in those hours and within 4 hours outside them. That's how soon we start, and the fix takes as long as the problem needs. The plan includes 2 developer hours a month for small changes. New pages and features are quoted separately."],
      // Sources read 14 Dec 2026: supabase.com/docs/guides/platform/backups ("Pro Plan projects can access the last 7 days of daily backups",
      // "Database backups do not include objects you store via the Storage API"); developers.cloudflare.com/d1/reference/time-travel/
      // ("up to 30 days in the past (Workers Paid plan)").
      ["Backups", "We back the site up every week. Daily backups with automatic restore can be set up for an extra charge. The database services add their own: on Supabase's Pro plan, Supabase keeps daily database backups for 7 days (files in storage aren't part of them), and Cloudflare's D1 database can be restored to any minute in the last 30 days on the Workers Paid plan. We read both providers' documentation on 14 December 2026."],
      ["Maintenance only", "If you only want updates, security patches, fixes and support, without the blog posts and SEO, we offer that for less. Ask us for the price for your site."],
      ["Content and on-page SEO", "4 blog posts a month, each approved by you before it goes live, plus on-page SEO and upkeep of the AI-search setup. If we build your website, we usually write its first two posts at no extra cost, so you can judge our writing before you choose a plan."],
      ["A report every month", "Every client gets a written report each month: what we updated and fixed, and how the site is doing in Google search. If you want something else tracked and it's simple to add, we add it."],
      ["Hosting", "Hosting is included when we host the site. If it stays on your own host, we agree in writing what takes hosting's place in the plan, or lower the price. Hosting moves to an account in your name on request or when the engagement ends."],
      ["Sites we didn't build", "We take them, on WordPress or another platform. We review the site first and list what we're taking on: the platform, theme or code, plugins, backups and logins. You see that list before you commit."],
      ["No lock-in", "Plans run month to month, and you can cancel with 30 days' notice. No build requires a plan, and your site keeps working without one. While you're on a plan you still have your own copy of the code, documentation and accounts."],
      ["Adding Google Ads", "The SEO + Google Ads Plan, from $1,300 a month, adds Google Ads management. Ad spend is paid to Google directly, and you approve every ad change."],
    ],
    workTitle: "One month of care for a training school.", workIntro: "On 30 November 2026 we sent A Step Above Medical a 10-page report under its maintenance plan. It covered four things: the 10 business listings we set up, how the site was doing in Google search, a review of the Google Business Profile with a fix for each problem, and that month's security work, which was a Next.js security patch on the website and the booking portal, library updates and 15 new automated tests. Their Search Console showed 153 unpaid Google clicks in September (30 days) and 685 in 1 to 28 November (28 days). The site was rebuilt and relaunched on 20 October, between the two, so the rise isn't the plan's doing alone.",
    workName: "A Step Above Medical", workImage: "/work/a-step-above-medical-preview-homepage.png", workAlt: "A Step Above Medical course website, captured before launch", workHref: "/work/a-step-above-medical",
    workDescription: asam.summary, workCaveat: "An independent client. We built the site and look after it on this plan. The search figures come from the client's Search Console, as given in the 30 November report we sent them.",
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
      ["We take over the upkeep", "You give us the access we need. The domain and logins stay in your name. If we host the site, it moves to your account when you ask or when the plan ends."],
      ["Get a report each month", "The report says what we updated and fixed and how the site is doing in Google search. You approve every blog post, and you can ask Hassan or Imran about anything we changed."],
    ],
    priceTitle: "How much does website maintenance cost?", price: "From $500 / month",
    priceCopy: "The Website Care & SEO Plan starts at $500 a month and covers updates, security patches, fixes, support, 2 developer hours, 4 blog posts and on-page SEO. The SEO + Google Ads Plan starts at $1,300 a month. Both are optional: no build requires a plan.",
    scopeNotes: [["Included work", "The updates, fixes, content and hosting listed in your written scope."], ["Your accounts", "The domain and admin logins stay in your name. So does the hosting, unless we host the site for you."], ["Your approval", "You approve every blog post and every ad change first."]],
    relatedService: { name: "WordPress speed repair, care and redesign", href: "/services/wordpress" },
  },
  {
    // 14 Dec 2026: new page for "landing page design services" (Keyword Planner, US, 480 a month).
    slug: "landing-page-design", name: "Landing pages", category: "Landing page design services",
    title: "Landing page design services.", accent: "For ads, launches and single offers.",
    lead: "We design and build landing pages for ads, launches and single offers. If you bring the design and copy, a page on your existing site starts at $500 and takes 5 business days, including one conversion set up and tested on Google Ads or Meta. Send us your ad and the action you want people to take, and we'll build the page around it.",
    image: "/work/emblematic-studio-quote-start.png", imageAlt: "Emblematic Studio start a project page asking for the product, a short note and contact details", imageCaption: "Client project / Emblematic Studio / Quote request page",
    problemTitle: "What should the page get a visitor to do?", problemIntro: "One thing: call, book or fill in a form. We agree these four points before design starts, so the page isn't trying to do everything at once.",
    checks: [["One offer", "What the page sells and who it's for, said on the first screen in the same words as your ad."], ["One action", "One call to action: call, book or fill in a form. Anything that pulls the visitor away comes off the page."], ["Proof", "Reviews, results or credentials you can back up, placed beside the action."], ["Tracking", "Which form fills, calls and bookings count as a lead, agreed before launch."]],
    finding: {
      id: "landing-page-prices", title: "What do other companies charge for a landing page?",
      intro: `About $${landingPagePrices.middle} is the middle price for one landing page, designed and built. On 28 December 2026 we ran 20 US Google searches, read the websites of ${landingPagePrices.read} companies and found ${landingPagePrices.publish} that publish their own price, from $${landingPagePrices.lowest} to $${landingPagePrices.highest.toLocaleString("en-US")}.`,
      head: ["Price for one landing page", "Companies"],
      rows: landingPagePrices.bands.map(([band, n]): [string, string] => [band, `${n} of ${landingPagePrices.publish}`]),
      note: `Ask who writes the words. ${landingPagePrices.wordsIncluded} of the ${landingPagePrices.publish} include them, ${landingPagePrices.youSupplyWords} expect you to supply them and ${landingPagePrices.wordsNotStated} don't say. Our $500 is for building the page from your design and copy, so add the design or the words before you compare it with these. The companies aren't an average of the whole market, and we don't name them.`,
      link: { label: "See the prices and how we collected them", href: datasetFolderUrl("landing-page-prices-2026-12") },
    },
    detailsTitle: "What landing page design includes.", detailsIntro: "You get the page itself, one form or booking link, testing on phone and desktop, and tracking for one action. Your written quote lists every section.",
    details: [
      ["Words and layout", "We agree who writes the words. If we draft them, we work from your notes and you approve every line before launch."],
      ["Forms and booking", "A short form, a click-to-call button or a booking step. If you already have a scheduler, we link it. Booking with card payments is a larger build, from $10,000, like the one we built for A Step Above Medical."],
      ["Speed and mobile", "We design the phone version first, and test the page's speed on agreed devices before launch."],
      ["Conversion tracking", "Choose one action to track, such as a form submission. We set it up in Google Ads or Meta and test that it counts once. That’s included in the $500."],
      ["On your site or on its own", "The page can sit on the website you already have, or we build it as a small site of its own. Your quote says which."],
      ["Support after launch", `Every landing page comes with ${SUPPORT_CALENDAR_DAYS.starter} calendar days of free support from the day it goes live. After that, we still fix bugs in the work we delivered at no charge. New features are quoted separately.`],
    ],
    workTitle: "From product choice to quote request.", workIntro: "On Emblematic Studio’s website, visitors choose a product and use one form to ask for a quote. The enquiry includes the product choices the visitor already made.",
    workName: "Emblematic Studio", workImage: "/work/emblematic-studio-quote-form.png", workAlt: "Emblematic Studio quote request form with product choices and contact fields", workHref: "/work/emblematic-studio",
    workDescription: "The quote form keeps the chosen product with the enquiry, so the team can respond with the details in hand.", workCaveat: "Independent client. The enquiry flow is part of the full product site.", reviewId: "emblematic-studio",
    pathTitle: "Fix the page you have, or build a new one.", pathIntro: "If you already get clicks but few enquiries, a fix can cost less than a new page. We look at the page you have first, then quote the fix, the new page or both.",
    paths: [["Improve", "Fix a page that isn't converting", "We review the offer, the form and the speed of the page you have before suggesting a new one."], ["Build", "A new landing page", "One page planned and designed around one action, with the form and tracking tested."]],
    process: { label: "04 / From offer to live page", title: "A test lead goes through before launch.", intro: "Tell us the offer, agree the page and price in writing, review it on a private link, and launch once a test enquiry has come through." },
    steps: [
      ["Tell us the offer", "What you're selling, who it's for and where the visitors will come from."],
      ["Agree the page and price", "Sections, form, tracking and the price, in a written quote."],
      ["Review a private preview", "See the page on a private link, on your phone and on a desktop."],
      ["Launch after a test lead", "We send a test enquiry through the form and check that it reaches you."],
    ],
    priceTitle: "How much does a landing page cost?", price: "From $500",
    priceCopy: `The $500 covers one page on your existing site, with your design and copy and one form or booking link. We test it on mobile and desktop and check that Google Ads or Meta records your chosen conversion. If you need the design or the words as well, we quote those separately. A standalone site starts at ${startingPrice("Starter")}.`,
    faqTitle: "Landing page questions: cost, tracking and timing.", faqIntro: "Your offer, form and tracking go in the written quote.",
    scopeNotes: [["Included work", "Sections, form, tracking and handover listed in the quote."], ["Your accounts", "Your domain and ad accounts stay in your name. On your existing site, the hosting doesn't change."], ["After launch", "Written instructions for changing the text and images."]],
    relatedService: { name: "Small business website design", href: "/services/small-business-website-design" },
  },
  {
    // 14 Dec 2026: new page for "website redesign services" (seodata.dev, US, about 8,100 a month).
    // "Website redesign cost" stays with /blog/website-redesign-cost and "small business website
    // redesign" with the small business page; all three link to each other.
    slug: "website-redesign", name: "Website redesign", category: "Website redesign services",
    title: "Website redesign services.", accent: "With a redirect plan for old URLs.",
    lead: `We redesign your website from ${startingPrice("Starter")}, on the platform you have or as a new build. First we list every page and address, so the ones that bring visitors are kept or redirected. Then we plan the new pages around how people reach your contact form or checkout. You see the site on a private link before launch, and the price is fixed in writing first.`,
    image: "/work/mycustompatches-process.png", imageAlt: "MyCustomPatches process section with four production stages, a client site moved from WordPress", imageCaption: "Independent client / MyCustomPatches / Moved from WordPress",
    problemTitle: "What should the redesign fix?", problemIntro: "Fix what stops people getting in touch, and keep what already brings them. A redesign that only changes how the site looks can lose the traffic the old one earned, so we check four things first and send you what we found, free.",
    checks: [
      ["What already works", "The pages that bring calls and enquiries, and the addresses that rank. We keep the ones that work and redirect each one that changes."],
      ["What visitors struggle with", "Slow pages, a confusing menu, forms that fail on a phone. We test the main journeys on phone and desktop."],
      ["What you can't edit", "The text, images and pages you have to ask a developer to change today."],
      ["What the platform limits", "Whether the problem is the design or the platform under it. That decides between a redesign in place and a rebuild."],
    ],
    detailsTitle: "What a website redesign includes.", detailsIntro: "A redesign includes new page layouts, your content moved across, redirects for every address that changes, testing and a walkthrough. The starting prices are the same in place or rebuilt. What moves yours is how many layouts change, how much content moves and how many addresses need redirects.",
    details: [
      [`Starter, from ${startingPrice("Starter")}`, tier("Starter")],
      [`Growth, from ${startingPrice("Growth")}`, tier("Growth")],
      [`Scale, from ${startingPrice("Scale")}`, tier("Scale")],
      ["Redesign on your current platform", "If WordPress, Wix, Squarespace or Webflow still fits, we redesign the site there: new layouts, clearer service pages and working forms. It starts from the same three prices, and the free written check says which one fits."],
      ["Redirects and search listings", "We list every URL and keep the addresses that already work. Each one that changes gets a permanent redirect to the closest new page, not to the home page, and page titles and descriptions carry over. On A Step Above Medical's move, all 123 addresses Google had listed still reached a live page when we tested them on 10 December 2026. After launch we watch Search Console and flag any page Google has trouble finding."],
      ["Accessibility", "Every build targets WCAG 2.2 AA. We run automated checks, then test the key pages with a keyboard and a screen reader."],
      ["Content", "We agree who writes the words and supplies the photos. Existing pages and posts move across. New copy and photography are quoted if you need them."],
      ["If we don't deliver", "If we fail to deliver the signed scope, we refund 100% of the fees paid for it and start the refund within 4 to 5 business days."],
      ["Support after launch", POST_LAUNCH_SUPPORT_SUMMARY],
    ],
    workTitle: "A WordPress site rebuilt, and the month after.", workIntro: `A Step Above Medical's website was rebuilt from WordPress with Next.js and Sanity, with online booking added. ${asam.firstMonthResult} ${asam.adBudgetNote} The website wasn't the only thing that changed.`,
    workName: "A Step Above Medical", workImage: "/work/a-step-above-medical-preview-homepage.png", workAlt: "A Step Above Medical course website, captured before launch", workHref: "/work/a-step-above-medical",
    workDescription: asam.summary, workCaveat: asamLive,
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
    // 28 Dec 2026, owner: a redesign follows the same page counts as our other websites.
    priceCopy: `A website redesign starts at ${startingPrice("Starter")} for up to 7 pages, ${startingPrice("Growth")} for 8 to 20 pages, and ${startingPrice("Scale")} for larger sites. Many different page layouts, a lot of new content or a staged launch can move it up. Each one includes redirects for the addresses that change. You pay 30% to start and 70% at launch.\n\nThe same starting prices apply whether we redesign the site where it is or rebuild it. A store on Shopify's or WooCommerce's own checkout follows the same three prices: up to 50 products, 51 to 500, and more than 500.\n\nA website with bookings, payments and a client portal is a business system, from $10,000.`,
    faqTitle: "Website redesign questions: cost, rankings and timing.", faqIntro: "Your pages, platform and content go in the written quote.",
    scopeNotes: [["Included work", "Pages, redirects, content responsibilities and forms listed in the quote."], ["Your accounts", "The domain and editor are in your name. So is the hosting, unless you take it with our care plan."], ["Your team", "Written instructions and a live walkthrough of the editing tasks."]],
    relatedService: { name: "Small business website design", href: "/services/small-business-website-design" },
  },
  {
    // 14 Dec 2026: new page for "next.js development company" and "next.js development agency"
    // (seodata.dev, US, about 390 and 140 a month). The shortlist post /blog/top-nextjs-agencies-2026
    // keeps the "best next.js agency" searches it already ranks for; the two link to each other.
    slug: "nextjs-development", name: "Next.js development", category: "Next.js development services",
    title: "Next.js development company.", accent: "Websites, stores and portals.",
    lead: `We build websites, online stores and customer portals in Next.js. Websites start at ${startingPrice("Starter")}, and a site with bookings, payments and a staff or customer portal starts at $10,000. You edit the pages yourself, usually in Sanity, and Supabase holds the logins and records. Hassan and Imran give you a fixed price in writing.`,
    image: "/work/a-step-above-medical-portal-classes.png", imageAlt: "A Step Above Medical staff portal showing the class schedule", imageCaption: "Client build / A Step Above Medical / Next.js website and portal",
    problemTitle: "Is Next.js the right choice for your project?", problemIntro: "Next.js suits sites that need a custom design, fast pages or connections to other systems. Before we recommend it, we check four things: who edits the site, what it connects to, where it's hosted and whether something simpler would do.",
    checks: [
      ["Who edits the site", "Next.js needs a content editor added for people who don't code. We set up Sanity for the pages and fields your team will change."],
      ["What it connects to", "Payments, bookings, a CRM or accounting. We list each connection and who pays for it."],
      ["Where it's hosted", "Vercel, or the cloud you already use. Without a monthly plan, hosting sits in an account in your name."],
      ["Whether something simpler would do", "If WordPress or a site builder covers the job, we say so before you pay for a custom build."],
    ],
    detailsTitle: "What we build with Next.js.", detailsIntro: "The written proposal lists the pages, features and accounts for your project.",
    details: [
      ["Websites", `From ${startingPrice("Starter")} for up to 7 pages, with an editor for your words, photos, business details and blog posts. ${startingPrice("Growth")} covers 8 to 20 pages. A store with more than 500 products, subscriptions or a second language starts at ${startingPrice("Scale")}. Moving your old site, with redirects for its old addresses, is included.`],
      ["A website with a business system, from $10,000", "Customers book and pay online, and your staff or customers log in to a portal. Emails go out on their own. We include QuickBooks sync when your workflow needs it."],
      ["Moving to Next.js", "From WordPress, Wix, Squarespace or Webflow. We list every old URL, give each one a permanent redirect to its new page and carry over titles and descriptions."],
      ["Speed at handover", "We aim for 90 or more in Google's Lighthouse test, on mobile and desktop, for the pages named in your quote. We run it three times before handover. It's a lab test, so it doesn't promise rankings or sales."],
      ["Search and AI-search setup", "Your text is in the page's HTML from the start, so Google and AI tools can read it without running JavaScript. Every build also includes clear answers to customer questions, structured data and an llms.txt file."],
      ["Accessibility", "We build to WCAG 2.2 AA. Before launch, the key pages go through automated checks, then a person tests them with a keyboard and a screen reader."],
      ["Security updates", "On our care plan, we watch for Next.js security advisories, apply the patched release, test what it touched and tell you what changed. In November 2026 that was a security patch on A Step Above Medical's website and booking portal."],
      ["Support after launch", POST_LAUNCH_SUPPORT_SUMMARY],
    ],
    workTitle: "Next.js builds that are live.", workIntro: `A Step Above Medical's website moved from WordPress to Next.js and Sanity, and its staff portal runs on Supabase. ${asam.bookingResult} ${asam.adBudgetNote} The website wasn't the only thing that changed.`,
    workName: "A Step Above Medical", workImage: "/work/a-step-above-medical-preview-homepage.png", workAlt: "A Step Above Medical course website, captured before launch", workHref: "/work/a-step-above-medical",
    workDescription: "A course website, a content editor and a staff portal for classes, students, payments and certificates.", workCaveat: asamLive,
    secondWork: { name: "Ladies 4 Jesus", image: "/work/ladies-4-jesus.png", alt: "Ladies 4 Jesus publishing website", href: "/work/ladies-4-jesus", description: "Moved from WordPress to Next.js. The owner writes the devotionals, and nothing visitors send in goes public until the owner approves it.", caveat: "Independent client." },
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
    priceCopy: `A Next.js website starts at ${startingPrice("Starter")} for up to 7 pages, ${startingPrice("Growth")} for 8 to 20 pages, and ${startingPrice("Scale")} for larger sites. A store on Shopify's own checkout follows the same three prices: up to 50 products, 51 to 500, and more than 500. A custom checkout, a portal or a booking system starts at $10,000. Websites are paid 30 percent at onboarding and 70 percent at launch. The price is fixed in writing before work starts.`,
    faqTitle: "Next.js development questions: cost, editing and ownership.", faqIntro: "Your pages, integrations and hosting go in the written proposal.",
    scopeNotes: [["Included work", "Pages, editor, integrations and handover listed in the proposal."], ["Your accounts", YOUR_ACCOUNTS], ["Your team", "Written instructions and a live walkthrough of the editing tasks."]],
    costs: stackCosts,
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
    lead: "We design and develop nonprofit websites that your staff and volunteers can run without a developer. They publish events, update programs and read enquiries themselves. We can improve your current website or build a new one. You work directly with Hassan and Imran, and your quote shows the nonprofit discount. Every build targets WCAG 2.2 AA accessibility.",
    image: "/work/ladies-4-jesus-hero.png", imageAlt: "Ladies 4 Jesus website homepage, a nonprofit client site built by PandaCodeGen", imageCaption: "Client website / Ladies 4 Jesus / Moved from WordPress",
    problemTitle: "What does your nonprofit's website need to do?", problemIntro: "A nonprofit site has a few main jobs: say what you do, show the work, and make it easy to give, join or get help. We plan those first, then the pages.",
    checks: [
      ["Who updates it", "Staff, volunteers or a board member. We set up the editor for the tasks they'll do, and show them live."],
      ["What visitors come for", "Programs, events, stories, ways to give or ways to get help. Each one gets a clear path from the home page."],
      ["Accessibility", `We build to WCAG 2.2 AA and check with automated tools, a keyboard and a screen reader. In December 2026 we ran an automatic check on the home pages of ${homeCheck.read} US health centers, which are run by nonprofits or public bodies. ${homeCheck.failed} failed at least one test, and a check like that finds only part of the problems.`],
      ["Running costs", "Hosting, domain and any paid tools listed before you sign, so the board sees the yearly cost."],
    ],
    // 27 Dec 2026: our own reading of what companies publish. No company is named, on the page or in the data.
    finding: {
      id: "nonprofit-website-prices", title: "What do other companies charge for a nonprofit website?",
      intro: `About $${priceCheck.middle.toLocaleString("en-US")} is the middle starting price for a new site. On 27 December 2026 we read the websites of ${priceCheck.read} companies that build nonprofit websites. Of those, ${priceCheck.build} publish a starting price, ${["", "one", "two", "three"][priceCheck.monthlyOnly]} charge by the month (from $${priceCheck.monthlyOnlyFrom}, with nothing up front) and the other ${priceCheck.read - priceCheck.publish} don't give a price of their own.`,
      head: ["Lowest price for a new website", "Companies"],
      rows: priceCheck.bands.map(([band, n]): [string, string] => [band, `${n} of ${priceCheck.build}`]),
      note: `A starting price can leave a lot out. Only ${priceCheck.sayPages} of the ${priceCheck.build} say how many pages it covers, and for ${priceCheck.fiveOrFewer} of those it's five or fewer. And ${priceCheck.monthlyToo} of the ${priceCheck.build} need a monthly plan on top, from $${priceCheck.monthlyTooFrom} to $${priceCheck.monthlyTooTo}. So ask every company for the page count and the first-year total. Ours starts at ${startingPrice("Starter")} for up to 7 pages, before the nonprofit rate. We found these companies through 20 US Google searches, so they aren't an average of the whole market, and we don't name them.`,
      link: { label: "See the prices and how we collected them", href: datasetFolderUrl("nonprofit-website-prices-2026-12") },
    },
    detailsTitle: "What a nonprofit website includes.", detailsIntro: "You get the pages, an editor your team can use, a way to take donations if you want one, and the move from your current site. The written quote lists each part.",
    details: [
      ["Pages and stories", "Home, about, programs, events, news and contact, plus stories or resources your team publishes itself."],
      ["An editor volunteers can use", "Your team edits text, images and posts in Sanity Studio, which opens in a web browser. If you stay on WordPress, they keep the WordPress editor. We set it up for the tasks they do, and if the person who learned it moves on, we run the walkthrough again for whoever takes over."],
      ["Online donations", "We add online giving through a provider such as Stripe, Square, PayPal or Donorbox: one-off gifts, and monthly ones if the provider offers them. Donors type their card on the provider's payment form, which sends it straight to the provider, so card details aren't stored on your website. We've built Stripe, Square and PayPal payments for Panda Patches, a store our co-founder owns, and a donation form uses a similar setup."],
      ["Moving your current site", "We list every URL first. Addresses that already work stay the same, and each one that changes gets a redirect to its new page. Posts, images, page titles and descriptions move too."],
      ["A reduced rate, and extra help", "Nonprofits get a reduced rate on our published prices; the quote shows it. Tell us you're a nonprofit and we take your word for it, with no paperwork. We also give extra training, and add small features at no charge when it's practical."],
      ["Answering an RFP", "If you're running an RFP, send it. We reply with a table that answers each requirement, a fixed price and the names of the people who'd do the work."],
      ["Support after launch", `A site of up to 7 pages comes with ${SUPPORT_CALENDAR_DAYS.starter} calendar days of free support from launch, and a larger one with ${SUPPORT_CALENDAR_DAYS.upgraded}. After that, we still fix bugs in the work we delivered at no charge. New features are quoted separately, and monthly care is optional, from $500.`],
    ],
    workTitle: "A community site its owner runs herself.", workIntro: "Ladies 4 Jesus is a community publishing site. We moved it from WordPress to a custom website. The owner now publishes devotionals and stories, and reviews what visitors submit, in a Sanity editor.",
    workName: "Ladies 4 Jesus", workImage: "/work/ladies-4-jesus.png", workAlt: "Ladies 4 Jesus publishing website", workHref: "/work/ladies-4-jesus",
    workDescription: "A WordPress community website rebuilt with Next.js and Sanity, so the owner can publish content and moderate visitor submissions without a developer.", workCaveat: "Independent client / WordPress migration",
    pathTitle: "Improve the site you have, or build a new one.", pathIntro: "A smaller budget can go further on the site you already have. We say which route we'd take and why.",
    paths: [
      ["Improve", "Keep your current site", "Clearer pages, working forms and an editor your team can use, on WordPress or whichever platform you have now."],
      ["Build", "A new website", "A full redesign built around your programs and stories, with a redirect from every old address that changes."],
    ],
    process: { label: "04 / From first call to launch", title: "Your team is trained before the site goes live.", intro: "Talk to Hassan or Imran, agree the pages and price in writing, review the site on a private link, and launch with a walkthrough for staff and volunteers. It all happens online, so it doesn't matter which state you're in." },
    steps: [
      ["Talk to the founders", "Tell us about the organization, who updates the site and what your budget is. You don't need a technical brief."],
      ["Agree the pages and price", "Pages, editor, donations, running costs and the reduced rate, in a written quote your board can read."],
      ["Review a private preview", "See the site on a private link and try the editing tasks before launch."],
      ["Launch with a walkthrough", "We hand over access and written instructions, and show your team the editor live."],
    ],
    priceTitle: "How much does a nonprofit website cost?", price: `From ${startingPrice("Starter")}`,
    priceCopy: `Our published prices start at ${startingPrice("Starter")} for up to 7 pages, ${startingPrice("Growth")} for 8 to 20 pages and ${startingPrice("Scale")} for larger sites. Those are the prices before the nonprofit rate. The reduction shows as its own line in your written quote, so the board sees both figures. Websites are paid 30 percent at onboarding and 70 percent at launch.`,
    faqTitle: "Nonprofit website questions: cost, donations and editing.", faqIntro: "Your programs, pages and budget go in the written quote.",
    scopeNotes: [["Included work", "Pages, editor, forms and handover listed in the quote."], ["Your accounts", "Domain and editor accounts in the organization's name, and hosting too unless you choose hosting on our care plan. The code is yours once you've paid in full."], ["Your team", "Written instructions and a live walkthrough for staff and volunteers."]],
    rules: givingRules,
    relatedService: { name: "Small business website design", href: "/services/small-business-website-design" },
  },
  {
    // 27 Dec 2026, owner: accessibility testing and fixes, aimed first at clinics and health nonprofits.
    // Proof is the 15 Dec 2026 test logs of A Step Above Medical and Ladies 4 Jesus, run again on the live
    // sites on 27 Dec (Lighthouse 13.8.0, phone view, visitor tracking blocked): 14 and 6 pages, all 100.
    // Never write "audited", "WCAG conformant" or "ADA compliant": this is our own testing.
    slug: "website-accessibility", name: "Website accessibility", category: "Website accessibility services",
    title: "Website accessibility services.", accent: "We test your site, then fix it.",
    lead: `We test your website for people who use a keyboard, a screen reader or larger text, then fix what stops them. The test starts at ${startingPrice("Accessibility test")} for up to five pages or forms, such as booking, contact and intake. You get a written list of what we find, and we make the changes on the site you already have. We work to the Web Content Accessibility Guidelines (WCAG) 2.2 AA, which covers the 2.1 AA level in the federal rules.`,
    image: "/work/a-step-above-medical-contact-keyboard.webp", imageAlt: "A Step Above Medical contact form with a blue outline around the Your name field, reached with the keyboard", imageCaption: "Client project / A Step Above Medical / Contact form used by keyboard",
    problemTitle: "What stops people using your website?", problemIntro: "Look for four things: a keyboard that gets lost, text that's hard to read, parts a screen reader can't name, and a form that won't say what's wrong. An automated scan catches some of this. We check the rest by hand.",
    checks: [
      ["The keyboard gets lost", "A menu, date picker or upload button that only works with a mouse, or an outline that disappears behind the header."],
      ["The text is hard to read", "Pale grey words, white text on a light brand color, or a page that breaks when someone zooms in."],
      ["The screen reader can't explain it", "Form fields with no name, pictures with no description, and links that only say “click here”."],
      ["The form won't say what's wrong", "A box turns red, with nothing to say which answer needs fixing or how."],
    ],
    finding: {
      id: "health-center-check", title: `What we found on ${homeCheck.read} health center home pages.`,
      intro: `${homeCheck.failed} of the ${homeCheck.read} home pages we could read (${Math.round((homeCheck.failed / homeCheck.read) * 100)}%) failed at least one WCAG 2.1 check. On 27 December 2026 we drew ${homeCheck.drawn} US health centers at random from the public list kept by HRSA, the agency of the US health department (HHS) that funds them, and ran the axe checker on their home pages. They receive HHS grants, so its website rule covers them.`,
      head: ["What failed", "Home pages"],
      rows: [
        ["Text without enough contrast to read easily", ofPages(homeCheck.contrast)],
        ["Links with no name for a screen reader to read out", ofPages(homeCheck.links)],
        ["Pictures with no description", ofPages(homeCheck.pictures)],
        ["A setting that tells phones not to zoom in", ofPages(homeCheck.zoom)],
      ],
      note: "The other 24 returned an error, wouldn't open or asked for a login. We checked home pages only, not booking forms, and a checker sees only part of WCAG. A page that passed can still have problems, and this isn't a legal finding about anyone. The centers aren't named.",
      link: { label: "Get the data and the method", href: datasetFolderUrl("health-center-homepage-axe-2026-12") },
    },
    detailsTitle: "What the accessibility work includes.", detailsIntro: "You can buy the test on its own. If another tester has already sent you a report, we can start with the fixes.",
    details: [
      ["Pages chosen with you", "We start with contact, booking, intake and donation forms, and the pages that lead to them. Your quote lists every page we'll test."],
      ["Testing by machine and by hand", "We run two automated checkers, Lighthouse and axe. Then we do the same tasks with only a keyboard, with the page zoomed to 200% and 400%, and with a screen reader reading it out."],
      ["A written list of problems", "Each one names the page, what happens, the WCAG rule and the fix. Anything that blocks a booking or a form goes first. The list is yours, so another developer can work from it."],
      ["Fixes on the site you have", "We change the code, colors, headings, labels and forms. You approve a new brand color before it goes live. If your platform won't let us change something, the list says so. If a rebuild would cost less than the fixes, we show you both prices."],
      ["Pictures and PDFs", "We write the missing picture descriptions (alt text) on the pages we agreed. We also list the PDF forms people still have to fill in, and quote for turning them into web forms."],
      ["A second test", "We repeat the same tests after the fixes and give you both sets of results. If you want an accessibility statement on the site, we draft it from those results. It says what's still open and how to ask for help."],
    ],
    workTitle: "What a score of 99 didn't show.", workIntro: "We built A Step Above Medical's website, and its pages scored 99 or 100 out of 100 on the automated check. Then we used the forms by hand. Moving back up with the keyboard hid the name and email fields behind the menu bar, and Windows Narrator, a screen reader, said “asterisk” where it should have said “required”. We fixed both.",
    workName: "A Step Above Medical", workImage: "/work/a-step-above-medical-booking-keyboard.webp", workAlt: "A Step Above Medical class booking form with a blue outline around the Email address field, reached with the keyboard", workHref: "/work/a-step-above-medical",
    workDescription: "A medical training school that takes bookings and payments online. We tested its contact and booking forms with a keyboard, zoom and a screen reader.", workCaveat: "Our own testing, not an outside audit.",
    secondWork: { name: "Ladies 4 Jesus", image: "/work/ladies-4-jesus-upload-keyboard.webp", alt: "Ladies 4 Jesus story form with a pink outline around the video upload, reached with the keyboard", href: "/work/ladies-4-jesus", description: "A community site where visitors send in stories, photos and videos. We darkened its buttons and grey text, and made the upload buttons work with a keyboard.", caveat: "Our own testing, not an outside audit." },
    changes: { title: "What we found on two client sites, and what changed.", note: "We built both sites, so this is us checking our own work. Automated scores are Google Lighthouse 13.8.0 accessibility checks in phone view, out of 100, on the live sites: before on 15 December 2026, after on 27 December 2026. A later test can still find something new.", rows: [
      ["Contact form, A Step Above Medical", "Moving back up with the keyboard hid the name and email fields behind the menu bar", "Both stay in view on the way back up"],
      ["Required fields, A Step Above Medical", "Read out as “asterisk” by the screen reader", "The star is hidden from screen readers, and the field itself is marked as required"],
      ["Buttons, Ladies 4 Jesus", "White on pink at 2.86 to 1; WCAG AA asks for 4.5 to 1 for normal-size text", "5.57 to 1"],
      ["Photo and video uploads, Ladies 4 Jesus", "A keyboard couldn't reach them", "Reached with the Tab key, with a clear outline"],
      ["Automated score, A Step Above Medical", "99 or 100 on 12 pages", "100 on 14 pages, including the booking form"],
      ["Automated score, Ladies 4 Jesus", "93 to 96 on six pages", "100 on the same six pages"],
    ] },
    rules: accessibilityRules,
    pathTitle: "", paths: [],
    process: { label: "04 / From first look to second test", title: "You see the list before we change anything.", intro: "Hassan or Imran reads what you send and replies in writing, usually within one business day. You approve the pages, the list and the price before each part starts." },
    steps: [
      ["Send us your website", "Tell us which pages people rely on, who runs your booking page, and whether you receive federal health money or work under a public contract. Add any accessibility report you already have."],
      ["Read the free written check", "We look at your main pages and tell you what we'd test first, and whether you need us at all."],
      ["Approve the test, then the fixes", "You get a fixed price for the test. For up to five pages or forms, the written list reaches you 5 business days after we agree the pages. Once you've read it, you get a fixed price and dates for the fixes."],
      ["Compare the two results", "We make the changes, repeat the same tests and give you the before and after."],
    ],
    priceTitle: "How much does accessibility testing cost?", price: `From ${startingPrice("Accessibility test")}`,
    priceCopy: "That covers the test and the written list for up to five pages or forms. More pages, more forms or a set of PDFs cost more, and you get the exact price in writing after the free check. The fixes get their own fixed price once you've read the list, and that includes a second test. The test of up to five pages or forms takes 5 business days. A larger test and the fixes get their dates in the quote, so you can check them against your deadline.",
    faqTitle: "Website accessibility questions: cost, deadlines and proof.", faqIntro: "Your pages, forms and dates go in the written quote.",
    scopeNotes: [["Included work", "The test, the written list, the fixes you approve and a second test."], ["Quoted separately", "PDF repairs, video captions, new design work and tools another company runs."], ["Your accounts", "The site, hosting and domain stay in your name."]],
    relatedService: { name: "Medical website design", href: "/services/medical-website-design" },
  },
  {
    // 28 Dec 2026, owner: a page for taking over a website someone else built, with A Step Above Medical as the
    // example. The school came to us with a live WordPress site to move to Next.js, so say that, and never call
    // its old site unfinished or rescued. Code check: $500 fixed, off the bill if they hire us within 30 days.
    // seodata.dev, US, a month: "website rescue" 70, "website code audit" 70, "website transfer service" 30.
    slug: "website-takeover", name: "Website takeover", category: "Website rescue & takeover services",
    title: "Website rescue and takeover.", accent: "We take over a site someone else built.",
    lead: `We take over websites whose developer has stopped answering, sites that were never finished, and ones an AI tool built most of before it got stuck. We find out what you have, help you get the accounts into your name, then finish the site, fix it or look after it. The first written check is free. If the code needs a full read, that's ${startingPrice("Code check")}, fixed, and it comes off the bill if you hire us for the work within 30 days.`,
    image: "/images/website-takeover-account-list.webp", imageAlt: "Example account list with five rows: the domain name is yours, the hosting, website editor, code and database are in the old developer's name, and nobody knows who holds the Google listing. Each row has a next step.", imageCaption: "Example of the account list you get / Not a real client",
    problemTitle: "Which of these is your website?", problemIntro: "A website usually needs someone new for one of four reasons: the developer has gone quiet, it was never finished, an AI tool got you most of the way, or you inherited it. Tell us which is yours, because each one starts in a different place.",
    checks: [
      ["Your developer has gone quiet", "Emails and calls go unanswered, and you're not sure who holds the domain, the hosting or the logins."],
      ["It was never finished", "You've paid for part of it. Some pages work, the booking or payment step doesn't, and nobody can tell you what's left to do."],
      ["An AI tool got you most of the way", "The screens look right, but the login, the payments or the database needs a developer, and you don't know if it's safe to open to customers."],
      ["You inherited it", "You bought the business or took over the job. The site came with no notes, and the accounts still use someone else's email address."],
    ],
    finding: {
      id: "code-check", title: `The code check: what you get for ${startingPrice("Code check")}.`,
      intro: `The code check costs ${startingPrice("Code check")}, fixed. It's for one website or web app that someone else started, or an AI tool built, and nobody finished. We read the code and use the site the way your customers would. You get a written list, so you can decide before you pay for more work, from us or from anyone else.`,
      head: ["What we check", "You find out"],
      rows: [
        ["What works today", "Each page, form, login and payment, tried the way a customer would, and which of them fail."],
        ["What's missing", "What still has to be built to reach the site you asked for, in the order we'd do it."],
        ["What isn't safe", "Passwords or keys left in the code, private records a stranger could open, and parts with known security holes."],
        ["Whether others can run it", "If the site starts from the code you hold, and what you still need if it doesn't, such as settings, the database or your uploaded pictures."],
        ["Whose accounts it uses", "The hosting, database, email and payment accounts the code is connected to, and whose name each one is in."],
        ["What finishing would cost", "A fixed price to finish it, and the price to start again if that would cost less."],
      ],
      note: "You get the list within 3 business days of giving us the code and logins. The price comes off the bill if you hire us for that work within 30 days. If the project is too big for it, we tell you before you pay.",
      link: { label: "Eight things you can check yourself first", href: "/blog/ai-built-website-checklist" },
    },
    detailsTitle: "What a website takeover includes.", detailsIntro: "You may not need all of it. Your written quote lists the parts we'll do and the price.",
    details: [
      ["A list of every account", "Domain and DNS (the settings that point your web address and your email), hosting, website editor, code, database, email, Google and payments. For each one we write down whose name it's in, who pays for it and what to do next. The domain comes first, because whoever controls it can send your web address and your email somewhere else."],
      ["The accounts in your name", "You make each request, because these companies deal with the account holder or someone who can prove they own it. We help you word it, tell you what proof to have ready and do the technical part once you're in. We don't open accounts that aren't yours."],
      ["A full copy first", "Before we change a live site, we copy its files and database and list its page addresses, so it can be put back."],
      ["The unfinished parts", "Pages, bookings, payments, logins or a link to another system. We build on what's there if the code is worth keeping. You see it on a private link and approve it before customers do."],
      ["Clean-up", "We remove old users and keys, change the passwords, apply the updates and take out what the site doesn't use. Then we test the forms and payments again."],
      ["Notes for whoever comes next", "Where everything is, how to publish a change, what each service costs and when it renews. They're written for another developer too, so you're not tied to us."],
    ],
    workTitle: "A live WordPress site we took over and moved.", workIntro: "A Step Above Medical, a medical training school, came to us with a WordPress site that was already live. Students sent an enquiry, and the team replied by email with a payment link. We moved the pages to Next.js, kept the look students knew, and added online booking, payment and a staff portal. The new site went live on 20 October 2026.\n\nWe've also helped a medical practice move its website into its own hosting account.",
    workName: "A Step Above Medical", workImage: "/work/a-step-above-medical-preview-homepage.png", workAlt: "A Step Above Medical course website, captured before launch", workHref: "/work/a-step-above-medical",
    workDescription: "The website and booking system that replaced the school's WordPress site. Staff run classes, students, payments and certificates from their own portal.", workCaveat: "Independent client. We still look after the site.",
    reviewId: "a-step-above-medical-trustpilot",
    changes: { title: "What the old site was made of, and what does each job now.", note: "The school's owner confirmed each row on 21 October 2026.", rows: [
      ["Booking and payment", "An enquiry form, then a payment link sent by email", "Students book a class and pay on the website"],
      ["Class schedule", "Three WordPress plugins: The Events Calendar, Events Calendar Pro and Event Tickets", "The staff portal holds the schedule, enrolment and payments"],
      ["Forms", "Ninja Forms", "Booking and contact forms built into the website"],
      ["Email records", "WP Mail Logging", "Email and activity logs in the portal"],
      ["Certificates", "Made by hand", "Issued from the portal once an administrator approves them"],
      ["Accounting", "Not connected to the website", "Payments and refunds go to QuickBooks automatically"],
      ["Page design and custom code", "The Divi page builder and the Code Snippets plugin", "A Next.js website, with every code change recorded"],
    ] },
    rules: accountRules,
    pathTitle: "Keep it, finish it or move it.", pathIntro: "The free check says which one we'd choose for your site, and why.",
    paths: [
      ["Keep", "We look after it", "For a site that works and has nobody to run it. Our Website Care & SEO Plan covers updates, fixes, support, blog posts, on-page SEO and a monthly report, from $500 a month, whoever built the site. Upkeep on its own costs less."],
      ["Finish", "We complete the build", `For a site that's worth finishing. The ${startingPrice("Code check")} code check comes first, then a fixed price for what's left.`],
      ["Move", "We rebuild it in your own accounts", `For a site nobody can export, or code that would cost more to finish than to replace. From ${startingPrice("Starter")} for up to 7 pages, with your old page addresses redirected.`],
    ],
    process: { label: "04 / From first message to handover", title: "What happens after you get in touch.", intro: "You approve each price before that part starts, and nothing on a live site changes until you say so." },
    steps: [
      ["Tell us what you have", "The site's address, who built it, which logins you hold and what's broken or missing. Don't send passwords yet."],
      ["Read the free written check", "We look at the site from the outside and tell you which accounts to ask for first, and whether it looks worth keeping."],
      ["Get control of the accounts", "The domain first, then the hosting, then the rest. You make the requests and we help with each one."],
      ["Approve the price", "Small fixes are quoted straight away. An unfinished site gets the code check first, then a fixed price to finish it."],
      ["Test it, launch it, keep the notes", "We try the forms, payments and logins with you, check that Google can read the pages, put the site live and hand over the notes. Your quote says how long free support lasts. Bugs in our own work stay covered after that."],
    ],
    priceTitle: "How much does it cost to take over a website?", price: `From ${startingPrice("Code check")}`,
    priceCopy: `The first written check is free, and the code check is ${startingPrice("Code check")}, fixed. Our care plan starts at $500 a month, and a rebuild starts at ${startingPrice("Starter")} for up to 7 pages. We price the finishing work after the code check, because any figure we gave before reading the code would be a guess. Three things move it: how much is left to build, whether the code runs without the old developer's accounts, and which logins, payments or private records it handles. You get every price in writing before you pay.`,
    faqTitle: "Website takeover questions: missing developers, logins and cost.", faqIntro: "General answers. Your own accounts, code and price go in the written check.",
    scopeNotes: [["Included in the code check", "Reading the code, using the site and the written list, for one website or web app."], ["Quoted separately", "Finishing the work, repairs, new features and a move to another platform."], ["Your accounts", "The domain and logins are in your business name, and you receive the code we write. If we host the site, it moves to your account when you ask."]],
    relatedService: { name: "Website maintenance", href: "/services/website-maintenance" },
  },
];

const delivery = (label: string) => fact(label).replace(/\.$/, "");

export const audienceServiceFaqs: Record<string, [string, string][]> = {
  "website-accessibility": [
    ["How much do website accessibility services cost?", `Our test starts at ${startingPrice("Accessibility test")} for up to five pages or forms. That covers the automated checkers, the checks by keyboard, zoom and screen reader, and the written list of problems. More pages cost more, and you get the exact price in writing after a free check. Once you've read the list, the fixes get their own fixed price, which includes a second test.`],
    ["Do you test every page?", "No. We test the pages people need most: contact, booking, intake and donation forms, and the pages that lead to them. We choose them with you and list them in the quote. Pages built on the same layout often share its problems, so fixing the layout helps all of them. The other pages stay untested, so tell us if your lawyer or funder needs the whole site covered."],
    ["How long does an accessibility test take?", "An accessibility test takes 5 business days for up to five pages or forms, counted from the day we agree the pages. A larger test gets its dates in the quote. How long the fixes take depends on what we find, so you get those dates with their fixed price. If you're working to a deadline, tell us at the start."],
    ["Can you make our website ADA compliant?", "We can test it and fix what gets in people's way, but nobody can certify it, because there are no ADA certification offices. We work to WCAG 2.2 AA, and the Justice Department says WCAG gives businesses helpful guidance. You get the results in writing, so your lawyer can say where you stand."],
    ["Is there a deadline for our website?", `There is if the US health department (HHS) funds you, including through Medicare or Medicaid: ${hhsLarge.value} with 15 or more employees, and ${hhsSmall.value} with fewer. State and local governments have dates of their own. Other businesses have no set date, but the ADA still applies to them.`],
    ["Isn't a good automated score enough?", "No. The Justice Department says a clean report from a checker doesn't necessarily mean everything is accessible. On A Step Above Medical, a site we built ourselves, every page we tested scored 99 or 100. We still found two problems by using the forms with a keyboard and a screen reader."],
    ["Will an accessibility plug-in or overlay fix our site?", `No, don't rely on one. In our check of ${homeCheck.read} health center home pages, ${homeCheck.plugin} loaded a plug-in, and ${homeCheck.pluginFailed} of those still failed before anyone opened its menu. Pages without one failed about as often: ${homeCheck.noPluginFailed} of ${homeCheck.noPlugin}. It's a small group, and a checker can't show how a plug-in feels to use. A plug-in changes the page in the visitor's browser and leaves your own code as it was. We fix the code, colors, labels and headings themselves.`],
    ["Should we ask for WCAG 2.1 or 2.2?", "Ask for 2.2 AA. The federal rules name 2.1 AA, and a page that meets 2.2 also meets 2.1, according to W3C, which writes the standard."],
    ["Another company built our site. Can you still fix it?", "Yes. We work on WordPress, Shopify, Wix, Squarespace, Webflow and custom sites, and we fix what each platform lets us change. A booking page or patient portal that another company runs is theirs to fix, so we write up what we find and you send it to them."],
    ["What access do you need, and will you see patient information?", "For the test, we need your website address, your OK to fill in the forms with made-up details, and the name of whoever receives the form messages. For the fixes, we need a login to the site, which you can switch off when we're done. We don't need patient records. If the site stores what people send through its forms, tell us first, because a login could show it. If a page sits behind a login, give us a test account with no real patient in it."],
    ["Is this an official audit?", "No. The people who fix your site do the testing. If a funder, an insurer or a court wants an independent audit, hire an outside tester for that part and send us the report. We'll quote the fixes from it."],
    ["Will the site stay accessible after you finish?", "Not automatically. A new picture without a description or a new pop-up can bring a problem back. Some of it can be prevented: on A Step Above Medical's site, the editor won't publish a course or article picture without a description. Your team gets a short checklist for new pages, and we can test the site again when something big changes."],
    ["What if you don't deliver?", "If we fail to deliver the signed scope, we refund 100% of the fees paid for it and start the refund within 4 to 5 business days."],
  ],
  "website-takeover": [
    ["What does a website takeover cost?", `It starts with a free written check. A full read of the code is ${startingPrice("Code check")}, fixed, and it comes off the bill if you hire us for that work within 30 days. Finishing the site you have gets a fixed price, based on what the code check found. Our care plan starts at $500 a month, and a rebuild at ${startingPrice("Starter")} for up to 7 pages.`],
    ["How long does it take to take over a website?", `The code check takes up to 3 business days, counted from the day we have the code and logins. After that, it depends on how much is left to do. A rebuild of up to 7 pages typically takes ${delivery("Delivery, Starter").toLowerCase()}, and one of 8 to 20 pages ${delivery("Delivery, Growth").toLowerCase()}. Getting an account back can be the slow part. A registrar has up to ${spec("icann-transfer-code").value} to send a transfer code, and a website builder's support team decides in its own time.`],
    ["My web developer disappeared. What should I do first?", "Find out whose name your domain is registered in, because the domain controls your web address and your email. If it's yours, ask the registrar for access yourself. Then save a copy of every page, and put your invoices, card statements and company papers in one folder, because support teams ask for them."],
    ["My website is down or hacked right now. Can you help?", "Yes. Send us the address and say it's urgent, and tell us whether you can still get into the hosting, because that's where a repair starts. We look at what happened, then send you a price to clean it up, update it and close the way in. A founder reads each message and usually replies within one business day."],
    ["What if the old developer won't hand over the logins?", "Some accounts you can get back yourself. A registrar has to deal with you if the domain is registered in your name, and Google has its own routes for business listings and reports. A website builder account usually needs the current owner. We help with each request, but we can't open an account that isn't yours, and an argument about money or ownership is one for a lawyer."],
    ["Can you finish a website another developer started?", "Yes, once you have the code and the accounts it runs on. We work with WordPress, Shopify, Next.js and React, and with sites on Wix, Squarespace, Webflow and GoHighLevel. The code check tells you what's missing and what finishing would cost. If the site uses something we don't work with, the free check says so."],
    ["Can you fix an app built with Lovable, Bolt or another AI tool?", "Yes. We read the code first, then test the parts your customers depend on: logins, payments, private records and emails. Lovable lets you keep the code in your own repository on any plan, so set that up if you haven't, and export the database too. From there we can finish the app where it is or move it to hosting you control."],
    ["Will you have to start again from scratch?", "No, unless that costs less than finishing what's there, or the site is in an account nobody can export. You see both prices and choose. Your text and photos carry over, and so does the domain once it's in your name."],
    ["Will my website go offline while you take over?", "We plan the work so it stays up. The live site keeps running while we work on a private copy, and we switch over after you approve it. If a step needs a short break, we agree the time with you first."],
    ["Will I lose my place on Google?", "Not because someone new looks after the site, since its addresses stay the same. A rebuild can change them, so we list each old address first, keep the ones that work and redirect the others to the closest new page. After we moved A Step Above Medical, we tested the 123 old addresses Google had listed, on 10 December 2026, and all of them ended on a live page. Rankings can still move after a rebuild, and nobody can promise where they'll settle."],
    ["How do I give you access safely?", "Add us as a user in each account, with our own login, so you can remove us whenever you like. Don't email passwords. If an account allows only one login, we agree a safe way to share it, and you change the password when we finish."],
    ["Do I own the code my last developer wrote?", "Not always. In the US, paying for a website doesn't by itself give you the copyright in the code. That generally takes a signed, written transfer, so look for the word “assignment” in your contract. If you can't find it, ask a lawyer before we build on that code."],
    ["How do I know you won't disappear as well?", "If we did, you'd still have the whole site. The domain and logins are in your name, you receive the code we write, and the notes are clear enough for another developer to work from. You also pay in stages: a rebuild is 30% at the start and 70% at launch. If we fail to deliver the signed scope, we refund 100% of the fees paid for it and start the refund within 4 to 5 business days."],
    ["Do I have to take your care plan afterwards?", "No. You can run the site yourself from the notes, or hire anyone you like. If you'd rather we looked after it, the plan starts at $500 a month, runs month to month and can be cancelled with 30 days' notice."],
  ],
  "nonprofit-website-design": [
    ["How much does a nonprofit website cost?", `A new site or a redesign starts at ${startingPrice("Starter")} for up to 7 pages, ${startingPrice("Growth")} for 8 to 20 pages and ${startingPrice("Scale")} for larger sites. Those are the prices before the nonprofit rate. Nonprofits get a reduced rate, and it shows as its own line in the written quote, fixed before work starts. We take your word that you're a nonprofit and don't ask for paperwork.`],
    ["What will the website cost us each year after launch?", `Plan on about $${12 * amount("vercel-pro-price", "monthly")} a year for hosting on Vercel Pro (${asOf("vercel-pro-price")} price), plus your domain. The Sanity editor is free for most small teams. A database, if you need one, adds from $${supabasePro.value.match(/\$(\d+)/)![1]} a month. If you take donations, the provider keeps a fee from each gift. Our care plan is optional, from $500 a month, and hosting is included with it if you want that.`],
    ["Can you work on our current WordPress site?", "Yes. If WordPress still suits you, we keep it and fix what holds your team back, such as slow pages, broken forms or an editor nobody wants to touch. We look at the site for free, then quote the work before you decide."],
    ["How long does a nonprofit website take?", `A site of up to 7 pages takes ${delivery("Delivery, Starter").toLowerCase()}, one of 8 to 20 pages ${delivery("Delivery, Growth").toLowerCase()}, and a larger one ${delivery("Delivery, Scale").split(".")[0].toLowerCase()}. Your accepted written terms give the dates for your project.`],
    ["What happens when the volunteer who runs the site leaves?", "You keep the written instructions, and we run the editor walkthrough again for whoever takes over. Nonprofits get that extra training at no charge when it's practical."],
    ["Can the website take online donations?", "Yes, through a provider such as Stripe, Square, PayPal or Donorbox. Donors can give once, or every month if the provider offers it. We've built Stripe, Square and PayPal payments before, and a donation form uses a similar setup. The provider keeps a fee from each gift, and your quote says how much."],
    ["Where do donor and volunteer details go?", "Card details and donor records stay with the giving provider, in an account that belongs to your organization. Volunteer sign-ups and messages go to the inbox or list you choose. If you use a donor database, tell us which one. We can connect it if it has an API, a Zapier link or a form of its own, and we check that before we quote."],
    ["Can staff and volunteers update the site themselves?", "Yes. We set up the editor for the tasks your team will do, such as posting news, events and stories, show them in a live walkthrough and leave written instructions."],
    ["Will the site be accessible?", "Every build targets WCAG 2.2 AA. We check with automated tools, a keyboard and a screen reader before launch."],
    ["Does the 2027 accessibility deadline apply to our nonprofit?", `It can. If you receive money from the US Department of Health and Human Services (HHS), ${spec("hhs-recipient-pass-through").value}, including Medicaid payments, your website and any mobile app have to meet WCAG 2.1 AA. The date is ${hhsLarge.value} if you have 15 or more employees. With fewer than 15, it's ${hhsSmall.value}. The rule includes tools another company runs for you, and some content is exempt. Check your grant agreements, or ask your funder, whether any of your money comes from HHS. If none does, this date may not apply to you, but the ADA or another funder's terms might, so ask a lawyer. We build to WCAG 2.2 AA, which covers 2.1 AA. Rule checked in ${asOf("hhs-web-date-15-plus")}.`],
    ["Do you respond to RFPs?", "Yes. Send the RFP and we reply with a table that answers each requirement, a fixed price and the names of the people who'd do the work."],
    ["Which nonprofits have you worked with?", "We rebuilt the Ladies 4 Jesus website. Its owner can now publish devotionals and stories, review submissions and decide what goes live without waiting for a developer."],
  ],
  "landing-page-design": [
    ["How much does a landing page cost?", `From $500 for one page on your existing website, when you bring the design and copy. That covers a form or booking link, testing on mobile and desktop, and tracking for one conversion on Google Ads or Meta. If you need the design or the words as well, we quote those separately. A standalone site starts at ${startingPrice("Starter")}.`],
    ["What is the difference between a landing page and a website?", "A landing page has one job, and a website has many. A landing page takes a visitor from an ad, an email or a search to one action, such as a call, a booking or a form. It usually has no menu, so nothing pulls the visitor away."],
    ["Can you build a landing page on my existing website?", "Yes. If your site runs on WordPress, Webflow, Wix, Squarespace or Shopify, we build the page there so it keeps your domain and design. If that doesn't suit, we build it as a small site of its own."],
    ["Do you set up tracking for Google Ads and Meta?", "Yes. The $500 price includes one conversion on your choice of Google Ads or Meta. For example, if you want to track enquiries, we send a test lead and check that your ad account records it once."],
    ["Who writes the words on the landing page?", "You do, or we do. We agree which before work starts. If we draft them, we work from your notes, you approve every line before launch, and the writing is quoted separately."],
    ["How long does a landing page take?", `A landing page on your existing site takes 5 business days, counted from the day we have your design and words. If we do the design or the writing, your quote gives the date. A landing page on its own small site typically takes ${delivery("Delivery, Starter").toLowerCase()}. Tell us when your campaign starts, so the page is live before you pay for clicks.`],
    ["What if my landing page gets clicks but few enquiries?", "Send it to us, whoever built it. We review the offer, the form and the speed, and check that a test lead gets counted. Then we tell you whether a fix or a new page would cost less. Nobody can promise a conversion rate."],
    ["Who owns the landing page?", "You do. The design files and code we create for it are yours once you've paid in full, and your domain and ad accounts stay in your name."],
    ["What if you don't deliver?", "If we fail to deliver the signed scope, we refund 100% of the fees paid for it and start the refund within 4 to 5 business days."],
  ],
  "website-redesign": [
    ["How much does a website redesign cost?", `A website redesign starts at ${startingPrice("Starter")} for up to 7 pages, ${startingPrice("Growth")} for 8 to 20 pages, and ${startingPrice("Scale")} for larger sites. Many different page layouts, a lot of new content or a staged launch can move it up. Each one includes redirects for the addresses that change. The same starting prices apply whether we redesign the site where it is or rebuild it. The price is fixed in writing before work starts.`],
    ["Will a website redesign hurt my Google rankings?", `It can if addresses, titles or internal links change without a plan. We list every URL before the redesign and redirect any that change. Google asks for those redirects to stay live for ${spec("google-site-move-redirects").value} (its site move guide, read in ${asOf("google-site-move-redirects")}). It also says to expect rankings to move around for a while. Nobody can promise a position, so we check that Google can still reach your pages.`],
    ["Should I redesign my website or rebuild it?", "Redesign in place when the platform still does what you need and the problem is layout, content or forms. Rebuild when the platform is the limit: you can't edit it, it's slow in ways a redesign won't fix, or it can't connect to the tools you use. Our free written check says which we'd choose."],
    ["Can you redesign my site on WordPress, Wix, Squarespace or Webflow?", "Yes. If the platform still fits, we redesign the site where it is, from the same starting prices. You keep your editor, your plan and your addresses."],
    ["How long does a website redesign take?", `A Starter redesign typically takes ${delivery("Delivery, Starter").toLowerCase()}, Growth ${delivery("Delivery, Growth").toLowerCase()} and Scale ${delivery("Delivery, Scale").split(".")[0].toLowerCase()}. A redesign that adds a business system takes longer. ${asam.buildTime} Your written terms give the dates for your project.`],
    ["Do I have to rewrite all my content?", "No. Existing pages and posts move across, and we agree which ones need new words. If you want new copy or photography, we quote it."],
    // 14 Dec 2026 (ChatGPT review): four questions a redesign buyer asks before enquiring.
    ["How many revisions are included in a website redesign?", "Three rounds of design revisions. We also correct anything that falls short of the agreed scope, and small layout fixes after launch are covered during your free support period. New features, extra pages or a change of direction after approval are quoted before work continues."],
    // 14 Dec 2026, Keyword Planner (US): "website redesign agency" 390.
    ["What should I ask a website redesign agency before I hire one?", "Ask for four things in writing: the list of every page and address on your current site, which addresses will change and where each one redirects, the fixed price, and what you'll be able to edit yourself afterwards. That's how we scope every redesign."],
    ["Can you redesign a website another agency built?", "Yes. We start with a free written check of the site as it is, then say whether to redesign it where it is or rebuild it."],
    ["Will my website go offline, and do I keep my domain and email?", "Your website stays up, and you keep your domain and email. We build the new site on a private link while the current one is live, then switch over once you've approved the preview. We change only the domain records that point to the website, so your email keeps working."],
    ["What if you don't deliver?", "If we fail to deliver the signed scope, we refund 100% of the fees paid for it and start the refund within 4 to 5 business days."],
  ],
  "nextjs-development": [
    ["How much does a Next.js website cost?", `Our Next.js builds start at ${startingPrice("Starter")} for up to 7 pages, ${startingPrice("Growth")} for 8 to 20 pages and ${startingPrice("Scale")} for larger sites. A website with bookings, payments and a staff or customer portal starts at $10,000. The price is fixed in writing before work starts.`],
    ["What does a Next.js website cost to run each month?", `About $${amount("vercel-pro-price", "monthly")} a month for most small sites. That's Vercel Pro hosting, and the Sanity editor is ${sanityFree.value} on its free plan. Logins, bookings or records add a Supabase database, ${supabasePro.value}. The domain is a separate yearly bill. On our care plan, hosting is included if you want it. These are the vendors' prices as of ${asOf("vercel-pro-price")}.`],
    ["Should I use Next.js or WordPress?", "Choose Next.js for a custom design, fast pages or connections to other systems. WordPress is often quicker and cheaper when its themes and plugins cover the job. We build on both and say which we'd pick for your site."],
    ["Can my team edit a Next.js website?", "Yes. We add a Sanity editor for the pages, images and fields you'll change, show you the tasks in a live walkthrough and give you written instructions."],
    ["Do you only work with Next.js, Sanity and Supabase?", "No, that's our usual stack. We also build on Payload, an open-source editor that installs inside the Next.js app and keeps your content in your own database. We'd choose it when you want the editor and the data on your own hosting. If you already use another cloud, such as Azure, AWS or Google Cloud, we can build there."],
    ["Who owns the code, and can another developer take over?", "You own it once you've paid in full, and any Next.js developer can take over. We hand over the project code, the design files, written documentation and control of the production accounts. Third-party services keep their own terms."],
    ["How long does a Next.js build take?", `Starter builds typically take ${delivery("Delivery, Starter").toLowerCase()}, Growth ${delivery("Delivery, Growth").toLowerCase()} and Scale ${delivery("Delivery, Scale").split(".")[0].toLowerCase()}. A site with bookings and a portal takes longer. ${asam.buildTime} Your written terms give the dates for your project.`],
    ["Who keeps Next.js updated after launch?", "On our care plan, we do: we watch for security advisories, apply the patched release and test what it touched. Without a plan, the site keeps working and updates are your team's job or quoted work."],
  ],
  "website-maintenance": [
    ["How much does website maintenance cost?", "Our Website Care & SEO Plan starts at $500 a month. It covers updates, security patches, fixes, support, 2 developer hours, 4 blog posts a month and on-page SEO. The SEO + Google Ads Plan, from $1,300 a month, adds Google Ads management, with ad spend paid to Google directly."],
    ["Do you maintain websites you didn't build?", "Yes. The plan takes sites built by someone else as well as ours, on WordPress or another platform. We review the site first and list the platform, plugins, backups and logins we're taking on, so you see what the plan covers before you commit."],
    ["What does website maintenance include?", "Updates and security patches, fixes, weekly backups, support from the founders, 2 developer hours, 4 blog posts you approve, on-page SEO and a written report, every month. Hosting is included when we host the site. New pages and features are quoted separately."],
    ["Can I have the upkeep without the blog posts and SEO?", "Yes, and it costs less than $500 a month. You keep the updates, security patches, fixes, support and monthly report. We look at your site free first, then give you one fixed monthly price in writing."],
    ["My site is hacked or down. Can you fix it before we agree a plan?", "Yes. We review the site, clean it up, apply the security patches and updates, and harden it against the same problem. Every case is different, so we quote that work after the review. You don't have to take a monthly plan."],
    ["Is hosting included in the maintenance plan?", "Yes, when we host the site. If it stays on your own host, we agree in writing what takes hosting's place in the plan, or we lower the monthly price."],
    ["Do I need a maintenance plan after you build my website?", "No. No build requires a plan, and the site keeps working without one. We still fix bugs in the work we delivered at no charge. The plan is for owners who want updates, content and SEO handled every month."],
    ["Do you maintain WordPress websites?", "Yes. We update the core, theme and plugins, check backups and fix what breaks. If the site is slow, we audit it free and tell you what we'd change and what it would cost before you pay anything."],
    ["Is there a contract, and how do I cancel?", "Plans run month to month. You can cancel with 30 days' notice, and the site stays yours."],
    ["What do the 2 developer hours cover?", "The 2 developer hours a month cover small changes, such as a new section on a page or an extra field on a form. If a request needs more, we quote the extra before doing it. Upkeep of the AI-search setup doesn't use those hours."],
    ["What happens if an update breaks my site?", "We roll the update back and fix the problem at no charge. We test what each update touches before and after applying it, and the monthly report lists every update we made."],
    ["What happens if I stop the plan?", "The site stays yours and keeps working. You already hold your own copy of the code, documentation and accounts. If we host the site, hosting moves to an account in your name."],
  ],
  "small-business-website-design": [
    ["How much does a small business website cost?", `Our websites start at ${startingPrice("Starter")} for up to 7 pages, ${startingPrice("Growth")} for 8 to 20 pages and ${startingPrice("Scale")} for larger sites. If you're moving an old site, redirects for its old addresses are included. A website with booking, payments and automatic emails starts at $10,000. The same starting prices apply to WordPress. We price repairs after a free audit. The price is fixed in writing before work starts.`],
    // 14 Dec 2026, Keyword Planner (US): "website developers for small business" 1,900, "website designers
    // for small business" 1,000, "average cost of website design for small business" 390, packages about 230.
    ["Are you website designers or website developers for small businesses?", "Both. We do the web design and the development: page layouts, the build, the editor you'll use and the launch. You work directly with Hassan and Imran."],
    ["Do you offer small business web design packages?", `Yes, three. Starter, from ${startingPrice("Starter")}, covers up to 7 pages. Growth, from ${startingPrice("Growth")}, covers 8 to 20 pages. Scale, from ${startingPrice("Scale")}, is for larger sites. Your written quote lists the pages and features in your package.`],
    ["What is the average cost of website design for a small business?", `It depends on who you hire and how many pages you need, so one average hides a wide range. Our own prices start at ${startingPrice("Starter")} for up to 7 pages. To compare a quote you've been given with what freelancers and agencies list publicly, use the free website cost calculator on our Tools page.`],
    // 14 Dec 2026, owner: say the same system works for these business types. Keyword Planner (US): law firm
    // website design 1,600, contractor 1,000, real estate 720, dental 480, restaurant 480. No page each until there is work to show.
    ["Do you do website design for law firms, contractors, dentists, restaurants and real estate agents?", `Yes. Each of them needs the same parts: clear service pages, proof, and an easy way to call, book or enquire. When you need more, the system we built for a medical training school adds online booking, payments, reminders and a staff portal, set up around how your business works. Websites start at ${startingPrice("Starter")}, and a website with that system starts at $10,000.`],
    // 14 Dec 2026: for "small business website redesign" (seodata.dev, US).
    ["Can you redesign my existing small business website?", `Yes. We first list what your current site does well: the pages that bring calls, the addresses that rank and the forms that work. If WordPress, Wix or Squarespace still fits, we redesign the site there, from the same starting prices as a new site. If it doesn't, we rebuild it from ${startingPrice("Starter")} for up to 7 pages, and redirect each address that changes.`],
    ["Can I move my website off Wix without losing Google rankings?", "Wix lets you export your data but not the site, so the pages are rebuilt and only the domain moves (Wix help centre, read October 2026). What protects your listings is the redirect map: every old Wix address points to its new page, with titles and descriptions carried over. We check Search Console after launch. Wix doesn't allow a domain transfer within 60 days of purchase. Rankings can fluctuate while Google processes the move."],
    ["What moves over from Squarespace?", "As of October 2026, Squarespace exports basic pages, one blog and its posts as a WordPress-format file. It leaves out album, cover, index, portfolio and store pages, and images stay on Squarespace's servers. We download every image and PDF, rebuild the pages the export misses, and redirect each old address to its new page before you close the account."],
    ["Do I need a website or a website with a business system?", "If people mostly call or fill in a form, a website is enough, from $1,500. If you take bookings, deposits or class sign-ups and handle them by hand, a business system adds online booking, payments, automatic emails and a staff portal, from $10,000. Our free written check tells you which one fits."],
    ["How long does a small business website take?", `Starter builds typically take ${delivery("Delivery, Starter").toLowerCase()}, Growth ${delivery("Delivery, Growth").toLowerCase()} and Scale ${delivery("Delivery, Scale").split(".")[0].toLowerCase()}. The accepted written terms give the dates for your project.`],
    ["Can I edit the website myself?", "Yes. We agree which text, images and business details you will change, set up the editor for those tasks and show you in a live walkthrough. You also get written instructions."],
    ["Do I own my website?", "You buy your domain in your own name. At handover you receive the files we create, written instructions and control of the production accounts, as set out in your proposal."],
    // 20 Oct 2026: for "i need a new website built properly, not just a template" (Search Console).
    ["Is it a template, or built for my business?", `Our custom builds are designed and built for your pages, content and editing needs, starting at ${startingPrice("Starter")}. We also build on WordPress when its themes and plugins fit the site you need, from the same starting prices. A template-based approach may cost less when it meets your requirements. We'll explain where it fits before recommending a custom build.`],
  ],
  "medical-website-design": [
    ["How much does a medical website cost?", `Medical website design starts at ${startingPrice("Starter")} for up to 7 pages, ${startingPrice("Growth")} for 8 to 20 pages and ${startingPrice("Scale")} for larger sites. Hosting is a separate monthly bill. Tell us how many locations you have and how patients book today. We'll check what can connect to your existing system and give you a fixed price in writing, including any booking or portal work you need.`],
    ["Have you built a medical website before?", "Yes. We rebuilt the website for A Step Above Medical, a medical training school. Students book and pay online, and staff manage classes and certificates in one portal. We've also helped a medical practice move its website into its own hosting account. You can explore our practice demo to see how patients could find a treatment and request a consultation."],
    ["Can we use Google or Meta ad tags on a medical website?", "Yes, after a review. We list every tag, keep advertising tags off pages that hold private health information, and agree any measurement with your compliance adviser before adding it. Server-side tracking needs the same review."],
    ["Can patients book appointments on the website?", "Yes. If you already use a scheduling, practice management or EHR/EMR system, we link or embed its booking page, including telehealth visits if it offers them, and test it end to end. If you need a full booking system with payments, reminders and a staff portal, that starts at $10,000. We review any handling of patient information with you before we quote."],
    ["Will moving my practice website hurt our Google rankings?", "They can change after a move. We map existing pages, keep useful addresses where possible, redirect changed addresses to relevant replacements, and carry over agreed titles and descriptions. We check links before launch and Search Console afterwards; rankings are not guaranteed."],
    ["Can my staff update the website?", "Yes. Staff update services, provider bios, locations, opening hours and announcements in Sanity Studio. Every build that uses Sanity includes training on Sanity Studio and written documentation."],
    // 3 Dec 2026, owner: this is how treatment pages are written now (A Step Above Medical works the same way).
    ["Who writes the treatment pages, and does a clinician review them?", "We draft each page from your notes and leave it unpublished in Sanity. Your clinician reads and corrects it, and we flag the passages that need their expert judgement. This is our standard process, and it's written into your scope. Your clinician is responsible for the clinical accuracy of each page; we're responsible for publishing only what they approved. Nothing goes live until they approve it: they can publish it themselves, or send corrections by email, WhatsApp, Slack or whatever channel suits them, and we publish."],
    ["Can you build a HIPAA-compliant website?", `We can plan and build the site around your practice's HIPAA requirements, and the responsibility is shared between your practice, our team and the providers. First we review what patients enter, where it goes and who needs access. If your existing patient portal already handles intake, we can direct patients there. For projects that require us to handle protected health information, we sign a Business Associate Agreement (BAA) with you and agree in writing which safeguards and agreements each provider needs.`],
    // 3 Dec 2026: provider pages checked that day (spec-facts.json); owner has built on Neon, Render and Railway.
    ["What's the cheapest way to run a HIPAA website?", `Start with the patient portal you already pay for. Check whether your agreement covers booking and intake forms there. Linking to that portal can save you the cost of building those features twice. If the site must store health information, AWS, Google Cloud and Microsoft Azure all offer a BAA at no extra charge for the services each one lists as covered (AWS's is ${awsBaa.value}), so you pay only for usage. On our usual stack, Vercel signs a BAA with eligible Pro and Enterprise customers, as an add-on at ${vercelBaaPrice.value} on Pro, and Supabase's HIPAA option is ${supabaseHipaaPlan.value}. These prices are from each provider's own pages, read ${asOf("supabase-hipaa-plan")}, and your proposal lists the extra costs.`],
    ["Do you host medical websites, and what does it cost each month?", `Yes. On our maintenance or SEO package, hosting is included if you want it, and the site moves to your own account when you ask. Without a package, it runs in accounts in your name: Vercel Pro hosting is ${vercelPro.value} and Sanity's Free plan is ${sanityFree.value} for most small teams. We add Supabase Pro, ${supabasePro.value}, only when you need logins or records. A site that stores health information also needs a signed BAA from each provider, which costs extra on our usual stack. Prices as of ${asOf("vercel-pro-price")}.`],
    ["How long does a medical website take?", `A site of up to 7 pages takes ${delivery("Delivery, Starter").toLowerCase()}, one of 8 to 20 pages ${delivery("Delivery, Growth").toLowerCase()}, and a larger one ${delivery("Delivery, Scale").split(".")[0].toLowerCase()}. Your accepted written terms give the dates for your project. A site with its own booking system and staff portal is planned separately. ${asam.buildTime}`],
    // 3 Dec 2026, owner: every build targets WCAG 2.2 AA (automated plus keyboard and screen-reader checks).
    ["Is the website accessible (WCAG and ADA)?", `We build to WCAG 2.2 level AA, the current W3C standard. We run automated checks, then test the key pages with a keyboard and a screen reader. If you take Medicare or Medicaid, a federal date also applies to your website and any mobile app. The dates, and what's exempt, are in the section on the 2027 deadline above. There's no official ADA certification for websites, so we don't promise one.`],
    // Checked 27 Dec 2026 in the client's own editor set-up: course and article pictures need alt text before they can be published.
    ["Will the site stay accessible when our staff edit it?", "Mostly yes. Colors, text sizes and buttons are set in the design, so ordinary edits don't change them. Each picture has a field for the description that screen readers read out, and on A Step Above Medical's site the editor won't publish a course or article picture without one. Clear link text and headings still depend on whoever writes them."],
    ["Can you set up Google Business Profile and local pages for each location?", "Yes, when it's in your scope; the proposal lists and prices the profile work. We set up or improve the Google Business Profile for each location, with the right categories, hours, address and phone, and build a matching location page with MedicalClinic structured data. Your proposal lists the locations. Nobody can guarantee a ranking."],
    ["Can you build one website for several clinics?", "Yes. Each clinic gets its own page with its address, hours and providers, and your team edits them all in one place. A Step Above Medical's site works this way, with a page for each city where it teaches. The number of pages sets the price, so your quote lists every location."],
    ["What help do we get after launch?", `Written instructions and a live walkthrough of the editor, plus ${SUPPORT_CALENDAR_DAYS.starter} calendar days of support for a Starter site or ${SUPPORT_CALENDAR_DAYS.upgraded} for a larger one, from the day it goes live. After that we still fix bugs in the work we delivered at no extra charge. If you want ongoing care, the Website Care & SEO Plan starts at $500 a month. The site keeps working without it.`],
  ],
  "training-business-websites": [
    ["How much does a training business booking system cost?", `From $10,000 for a course website with online registration, payments, automated student emails, a staff portal, attendance and certificates. QuickBooks sync is included when you need it. A course website without online booking starts at ${startingPrice("Starter")}. We fix the price and scope in writing before work starts.`],
    ["How long does a class booking system take to build?", `${asam.buildTime} That's one project, so your written terms give your own dates, including when your classes and students move across. The old and new systems run side by side until a live booking test passes.`],
    ["Should I use class registration software or a custom booking system?", "Keep your registration software if it works. It's quicker to start and costs less up front. A custom system makes sense when you need your own rules for deposits, reminders and certificates, take group bookings from employers, or want everything on your own site and accounts. Our guide to class registration software compares the prices of eight tools."],
    ["Did the new booking system bring A Step Above Medical more bookings?", `Online bookings rose after launch, but the website wasn't the only change. New Google Ads campaigns started in the same period, replacing old ones that had counted homepage views as conversions. ${asam.adBudgetNote} We can't separate the website's share from the ads'. The booking counts, dates and what was counted are in the case study above.`],
    ["Have you built a booking system for a training business?", "Yes. We built the class booking system for A Step Above Medical, a phlebotomy and IV therapy school. Students choose a date, pay through Stripe and receive automatic emails. Staff can check who's coming, record attendance and approve certificates from the same portal."],
    ["Does it suit a CPR, truck-driving or other training school?", "Yes, with set-up that differs by school. Booking, payment, rosters and attendance are built around a class with a date and a seat limit. The certificate, the records and the rules change from school to school, so we set those up from your template and your list. If you run one course type at one location with standard American Heart Association or Red Cross cards, a monthly CPR tool costs less and starts sooner."],
    ["Can one system run classes at several locations?", "Yes. Each class has its own date, place, instructor, seat limit and roster, and each location can have its own page on your website. Your office sees every location in one portal. A Step Above Medical runs classes in several cities this way. If your branches are separate businesses with their own bank accounts, tell us on the call, because their payments and staff access need separating."],
    ["Can you move our classes and students from our current booking tool?", "Yes. Where your current tool allows it, we export upcoming classes, students and their payment status, import them into the new system and check the counts match. Your old website pages are redirected to their new addresses, so old links still work. Both systems run side by side until a live booking test passes."],
    ["Can students pay a deposit to hold a seat?", "Yes, when your booking rules need it. Stripe takes either the full fee or a deposit at registration, and the portal records what each student has paid. We agree the deposit, balance and refund rules with you before the build."],
    ["Can certificates be issued from the system?", "Yes. We use your certificate template and your rules for who qualifies. At A Step Above Medical, the portal checks attendance, payment and required paperwork. An administrator approves the certificate before the student receives it by email."],
    ["Can it connect to QuickBooks?", "Yes, when the project needs it. Payments can be sent to your accounting software. At A Step Above Medical, payments and refunds sync to QuickBooks every 30 minutes."],
    ["Who can see student records, and where are card details kept?", `You decide who sees what. An administrator can see every class, and an instructor only their own. Students type their card details on Stripe's own payment page, so card numbers go to Stripe and aren't stored on your website or in the portal. Student records sit in a Supabase database in your name, and on its Pro plan Supabase keeps daily backups for ${spec("supabase-backups").value.match(/the last \d+ days/)![0]}.`],
    ["What does it cost to add booking to the website we already have?", "We price that separately, once we've seen your website and how students book today. Our free written check looks at both, and we fix the price in writing before we start."],
    ["What help do we get after launch?", `Your team gets written instructions and a live walkthrough, plus ${SUPPORT_CALENDAR_DAYS.upgraded} calendar days of support from the day the site goes live. After that we still fix bugs in the work we delivered at no extra charge. If you want ongoing care, the Website Care & SEO Plan starts at $500 a month. The system keeps working without it.`],
  ],
};
