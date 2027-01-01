import type { BlogPost } from "./blog";
import { COMMERCIAL, startingPrice } from "./company-facts";
import { trainingSchoolSignups as schoolCheck } from "./datasets";
import { amount, asOf, spec } from "./spec-facts";

// 8 Oct 2026: rewritten before launch from the skill-pack audit and the owner's own answers
// (Ladies 4 Jesus on Sanity's Free plan with three training sessions; most clients come to
// migrate and get the Sanity editor in the same build price; Supabase on its Free plan during
// the build and Pro at launch; client-owned domains). Vendor prices come from spec-facts.json,
// never typed here. The catalog post moved from /blog/single-source-product-catalog to a
// buyer title before it was ever published, so no redirect was needed.
export type StackGuidePost = BlogPost & {
  /** datePublished, YYYY-MM-DD. */
  published: string;
  /** The line above the title. */
  eyebrow: string;
  /** A shorter title tag, when the on-page heading is long. */
  metaTitle?: string;
  /** The Open Graph and X title for link previews, when it should differ from the heading. */
  socialTitle?: string;
  /** A technical reviewer named under the byline, when the author is someone else. */
  reviewer?: "Hassan" | "Imran";
};

const byline = { author: "Hassan", role: "Co-founder, Lead Engineer", featured: false };
const sanityFree = spec("sanity-free-plan");
const sanityGrowth = spec("sanity-growth-price");
const supabaseFree = spec("supabase-free-plan");
const supabasePro = spec("supabase-pro-price");
const supabaseHipaa = spec("supabase-hipaa-baa");
const vercelPro = spec("vercel-pro-price");
const vercelHobby = spec("vercel-hobby-price");
const sgIntro = spec("siteground-startup-intro");
const sgRenewal = spec("siteground-startup-renewal");
const bhIntro = spec("bluehost-starter-intro");
const bhRenewal = spec("bluehost-starter-renewal");
const schoolNoPayment = schoolCheck.form + schoolCheck.contactOnly;
const schoolSystemPrice = COMMERCIAL.find(f => f.label === "Website + operations system")!.value.match(/From (\$[\d,]+)/)![1];
const quickbooksFree = amount("intuit-api-builder", "credits").toLocaleString("en-US");

export const stackGuidePosts: StackGuidePost[] = [
  {
    ...byline,
    id: "when-to-rebuild-an-aging-system",
    title: "When Should You Rebuild an Aging Business System?",
    excerpt: "Repair, connect or rebuild? Six signs an old business system needs replacing, how to work out what it costs you, and how to switch safely.",
    category: "Architecture",
    illustrationType: "migration",
    faqs: [
      { question: "How do you know when a business system needs replacing?", answer: "Follow a normal order from start to finish. If your team keeps moving the work into spreadsheets, email or chat to get it done, the system no longer fits. If it no longer gets security updates, replace it soon." },
      { question: "What is legacy system modernization?", answer: "It means updating or replacing old business software. That can be as small as connecting it to a newer tool, or as big as rebuilding it. Start with the smallest change that fixes the problem." },
      { question: "How much does it cost to rebuild an old business system?", answer: "It depends on what the system does, so we quote it from your scope. A website with bookings, payments and a portal starts at $10,000 with us. A repair, a connection between two tools, or a CRM or portal on its own can cost less. You get a fixed price in writing before work starts." },
      { question: "Do we have to replace everything at once?", answer: "No. Start with the part that causes the most manual work and keep the rest running until the new part has been tested." },
      { question: "Do you need to replace the website and the back office together?", answer: "No. They can move separately. Decide first which system holds the correct customer and order records." },
    ],
    date: "Nov 18",
    published: "2026-11-18",
    lastModified: "2026-12-28",
    eyebrow: "Founder notes",
    readTime: "5 min",
  },
  {
    ...byline,
    id: "how-to-budget-for-custom-software",
    title: "How to Budget for Custom Software and Monthly Running Costs",
    excerpt: "What to put in a custom software budget, what the first year can cost, and how to plan for monthly bills that grow with use.",
    category: "Architecture",
    illustrationType: "cost",
    faqs: [
      { question: "How much does custom software cost for a small business?", answer: "It depends on the job, so we quote a CRM, a portal or another system from your scope. Our websites with bookings, payments and a portal start at $10,000 to build, which comes to $16,000 in the first year with our $500 care plan. More screens, connections and old records cost more. You get a fixed price in writing before we start." },
      { question: "What should a custom software budget include?", answer: "The build, moving your old data, hosting and services, charges that grow with use, updates and fixes, and some money kept back for changes." },
      { question: "What does custom software cost each month?", answer: "On our usual setup, hosting, database, email and the editor start at about $45 a month if you run it yourself. Our care plan starts at $500 a month and includes hosting, updates and fixes." },
      { question: "Can I pay for custom software in stages?", answer: "Yes. On our systems from $10,000 it's 30% to start, 40% when the system is ready to review and 30% after it passes a live test and launches." },
      { question: "How do you estimate the monthly cost of an AI feature?", answer: "Work out a quiet, a normal and a busy month. Multiply the number of requests or documents by the provider's current price. Then set a spending limit and test with a small group first." },
    ],
    date: "Nov 18",
    published: "2026-11-18",
    lastModified: "2026-12-28",
    eyebrow: "Founder notes",
    readTime: "5 min",
  },
  {
    ...byline,
    id: "how-to-document-business-workflows",
    title: "How to Document Business Workflows Before You Automate Them",
    excerpt: "Write down how a job really gets done, step by step, before you automate it. Includes a free Excel template with a filled-in example.",
    category: "Architecture",
    illustrationType: "code",
    faqs: [
      { question: "What is workflow documentation?", answer: "It's a written record of how a job gets done: what starts each step, what the person needs, who does it, who gets it next and what happens when it goes wrong. It lets someone new do the job without asking." },
      { question: "Is there a free template for documenting a workflow?", answer: "Yes. Download the Excel file on this page, with no email or sign-up. It has a blank workflow note, a filled-in example, a log for problems and a test sheet." },
      { question: "What is the difference between a workflow and an SOP?", answer: "A workflow is the order of the steps and who hands work to whom. An SOP, or standard operating procedure, is a short how-to for one step, so everyone does it the same way. Start with the workflow, then write an SOP for the steps people get wrong." },
      { question: "Who should help document a workflow?", answer: "The people who do the job, the people who receive their work, and whoever gets the call when something goes wrong. That last person usually knows the problems nobody has written down." },
      { question: "Do we need special software to document a workflow?", answer: "Usually not. A shared spreadsheet is enough for most small teams. Choose software after the steps are clear, because then you know what it has to do." },
      { question: "How do you know a workflow is ready to automate?", answer: "Try one normal case and two that go wrong. It's ready when your staff can answer yes to all seven questions in the checklist, including what starts each step, who owns it and what to do when it goes wrong." },
    ],
    date: "Nov 18",
    published: "2026-11-18",
    lastModified: "2026-12-23",
    eyebrow: "Founder notes",
    readTime: "5 min",
  },
  {
    ...byline, id: "sanity-vs-wordpress", title: "Sanity vs WordPress: Which Editor Fits Your Website?",
    metaTitle: "Sanity vs WordPress (2026): Which Editor Fits Your Site?",
    date: "Oct 7", published: "2026-10-07", lastModified: "2026-12-16", eyebrow: "CMS / Sanity vs WordPress",
    excerpt: "WordPress is free software you host and update. Sanity combines a content editor with hosted storage. How to choose, with a real client editor and five tasks.",
    category: "CMS", readTime: "7 min", illustrationType: "code", cardStat: "5 tasks", cardStatLabel: "Try the editor before choosing the CMS",
    faqs: [
      { question: "Is Sanity better than WordPress?", answer: "Neither is better for every site. WordPress suits a team whose current theme, blocks and plugins already do the job. Sanity suits a rebuild where you want an editor with exactly your content's fields, paired with a custom website. Test the same five editing tasks in both before you decide." },
      { question: "Is Sanity free in 2026?", answer: `Yes. As of ${asOf("sanity-free-plan")}, Sanity's pricing page lists the Free plan at ${sanityFree.value}, marked "forever", not a trial. Teams that need more editors, private datasets, more roles or longer change history move to Growth at ${sanityGrowth.value}. The cost section above lists what each plan includes.` },
      // 20 Oct 2026: answers for conversational queries seen in Search Console ("is it free",
      // "how do they make money", "can you get this for me"). Which page they reached is unconfirmed.
      { question: "How does Sanity make money if the Free plan costs nothing?", answer: `From paid plans and add-ons. As of ${asOf("sanity-growth-price")}, Growth is ${sanityGrowth.value}, Enterprise is priced on request, and extra usage, datasets and support are sold as monthly add-ons.` },
      { question: "Can you set up Sanity for my website?", answer: "Yes. Our Sanity development service builds the website and its editor together, with the content types and fields set up for your team. Every build that uses Sanity includes training on Sanity Studio and written documentation. Your site may fit on Sanity's Free plan, depending on its usage and permission needs, in which case the editor adds nothing to the monthly bill." },
      { question: "Can I edit a Next.js website without coding?", answer: "Yes, once a CMS such as Sanity is connected. Your team edits the text, images and other fields that were set up for them, then publishes. A new page layout, content type or integration is still a developer job." },
      { question: "Will moving to Sanity improve my rankings?", answer: "Not on its own. Rankings follow your content, page speed, links and whether the move kept your URLs. Keep useful URLs, redirect the ones that change, and compare the new pages with the old ones before launch." },
    ],
  },
  {
    ...byline, id: "sanity-vs-supabase", title: "Sanity vs Supabase: CMS, Backend or Both?",
    date: "Oct 7", published: "2026-10-07", lastModified: "2026-12-23", eyebrow: "Architecture / Sanity vs Supabase",
    excerpt: "Sanity manages content; Supabase provides Postgres, sign-in, storage and functions. Compare costs, permissions, backups and when one or both fit.",
    category: "Architecture", readTime: "7 min", illustrationType: "saas", cardStat: "2 jobs", cardStatLabel: "Editing the website and running the business data",
    faqs: [
      { question: "Is Sanity an alternative to Supabase?", answer: "No. Sanity is where your team edits website content. Supabase holds sign-ins, customer records and files. They can work together, or one database with its own editing screen can cover both jobs." },
      { question: "Can I use Supabase as a CMS?", answer: "You can store website content in Supabase, but it isn't a content editor. Its Table Editor shows rows and columns, and its documentation doesn't mention drafts or page previews. Staff who publish pages will need a custom admin screen, a CMS such as Payload on the same Postgres database, or a separate CMS such as Sanity." },
      { question: "Do I need Supabase for a business website?", answer: "Usually not. A business website with pages, articles and a contact form needs a CMS and a form that emails you. You need a backend like Supabase when people sign in, or when you store records such as bookings, orders, students or payments." },
      { question: "How much does Supabase cost?", answer: `Supabase's Free plan is ${supabaseFree.value} and Pro is ${supabasePro.value}, as of ${asOf("supabase-pro-price")}. We build on the Free plan and move the project to Pro when it goes live, because free projects are paused after a week of inactivity and have no included automatic backups.` },
      // 20 Oct 2026: follow-up questions, as above.
      { question: "Is Supabase still free in 2026?", answer: `Yes. Supabase's Free plan is ${supabaseFree.value} as of ${asOf("supabase-free-plan")}, but free projects pause after a week of inactivity. It includes a 500 MB database and 1 GB of file storage. That suits building, testing and simple sites. For client production apps we use Pro, ${supabasePro.value}, which isn't paused for inactivity and includes daily database backups.` },
      { question: "Is Supabase safe for customer data?", answer: `Yes, if it's set up correctly. Rules on each table, called row-level security, make sure a customer sees only their own records. Every table the browser can reach needs them, and admin keys stay on the server. Pro keeps daily database backups for 7 days; those backups don't include files uploaded to Supabase Storage, so plan for those separately. Health records need a higher plan than the Pro plan we normally use: ${supabaseHipaa.value}, and Supabase's pricing page lists HIPAA as a paid add-on on the Team plan, as of ${asOf("supabase-pro-price")}. Test permissions before launch by signing in as one customer and trying to open another customer's record.` },
      { question: "Can you build a Supabase backend or CRM for my business?", answer: "Yes. Our backend development service builds the database, the sign-in and permission rules, and a custom admin screen or CRM on top, in the same build. We build on Supabase's Free plan and move the project to Pro when it goes live, and the project can run on a Supabase account in your name." },
      { question: "Do you only build on Supabase?", answer: "No. Postgres helps with database portability, but moving a Supabase app also requires a plan for authentication, files, functions and configuration. We also build on MongoDB, other databases or an API your business already runs." },
      { question: "Does Vercel replace a backend?", answer: "Vercel can run backend code and offers storage and database integrations. In our example Supabase holds application records. You still need to design persistent storage, access permissions, backups and the information that passes through your server code and its records." },
    ],
  },
  {
    ...byline, id: "product-catalog-website-without-cart", title: "Product Catalog Website Without a Cart: Take Quote Requests",
    date: "Oct 7", published: "2026-10-07", lastModified: "2026-12-23", eyebrow: "Custom websites / Quotes instead of checkout",
    excerpt: "Show your products without a checkout and let customers ask for a quote. Four ways to build it, what the form should ask, and a free working example.",
    category: "Engineering", readTime: "6 min", illustrationType: "code", cardStat: "1 list", cardStatLabel: "Menus, quote form and sitemap from one product list",
    faqs: [
      { question: "Can I have a product catalog website without a shopping cart?", answer: "Yes. Each product page has a quote form where the buy button would be, and the request reaches you by email with the product already filled in. It suits custom or made-to-order products." },
      { question: "Can WooCommerce work without a cart?", answer: "Yes. The free version of YITH Request a Quote can hide prices and the Add to cart button on all products (read December 2026), and customers send a list of products for you to price." },
      { question: "How much does a product catalog website cost?", answer: "Ours start at $1,500 for a simple catalog of up to 50 products. Sites of 8 to 20 pages, or 51 to 500 products, start at $3,500, and more than 500 products start at $5,000. The price is fixed in writing before we start." },
      { question: "Can customers buy some products and ask for a quote on others?", answer: "Yes. Sell the standard items through a normal checkout and show a quote form on the custom ones. You'll need an online store for the checkout part." },
      { question: "Is the downloadable example client code?", answer: "No. We wrote it as a teaching example, based on the way Emblematic Studio's site is built. It has made-up products and no client data." },
    ],
  },
  {
    ...byline, id: "website-monthly-running-cost", title: "How Much Does a Website Cost per Month? Our Stack Runs Under $50",
    date: "Oct 8", published: "2026-10-08", lastModified: "2026-12-23", eyebrow: "Pricing / Monthly running costs",
    excerpt: `A custom website with a content editor costs about $20 a month to run on our stack, or about $45 with a database and sign-in. Prices as of ${asOf("vercel-pro-price")}.`,
    category: "Pricing", readTime: "8 min", illustrationType: "hosting", cardStat: "$45", cardStatLabel: "A month for hosting, editor, email and database",
    faqs: [
      // The $20 and $45 totals are sums of the spec-facts values below. Re-add them if a price changes.
      { question: "How much does it cost to run a website per month?", answer: `Most small business websites cost $12 to $45 a month, plus the domain. On our usual stack it's about $20 a month for a custom website with a content editor: Vercel Pro hosting at ${vercelPro.value}, with Sanity and Resend on their free plans. Adding a Supabase database and sign-in, at ${supabasePro.value}, brings it to about $45. Prices as of ${asOf("vercel-pro-price")}. This baseline assumes one deploying seat, one Micro database project and free CMS/email allowances. Domains, taxes, maintenance, file backups and excess usage are extra.` },
      { question: "Can I pay for a website monthly?", answer: "For the running costs, yes: hosting and builder plans are sold by the month or year. For the build, we take 30 percent to start and 70 percent at launch. Projects from $5,000 can pay 30 percent to start, 20 percent before launch and the rest in up to six monthly payments, with no interest." },
      { question: "Can I host a business website on Vercel for free?", answer: `No. Vercel's Hobby plan is ${vercelHobby.value}, but only ${vercelHobby.qualifier}. A business website is commercial, so it needs the Pro plan at ${vercelPro.value}.` },
      { question: "Do I have to pay for Supabase during the build?", answer: `No. We build on Supabase's Free plan and move the project to Pro, ${supabasePro.value}, when it goes live. Free projects are paused after a week of inactivity and have no included automatic backups, so we don't run client production apps on them.` },
      { question: "Why did my hosting bill go up after the first year?", answer: `Shared hosts advertise first-term prices and renew at a higher rate. The SiteGround StartUp snapshot from ${asOf("siteground-startup-renewal")} shows ${sgIntro.value} ${sgIntro.qualifier}, renewing at ${sgRenewal.value}. The Bluehost Starter snapshot from ${asOf("bluehost-starter-intro")} shows ${bhIntro.value} ${bhIntro.qualifier}, renewing at ${bhRenewal.value}. These are dated offers; confirm current regional and checkout prices. Compare hosts by their renewal price and the length of the commitment.` },
      { question: "Who owns the domain?", answer: "You do. Register the domain in your own name and keep the login so you can renew it or change hosts yourself." },
      { question: "What happens to the hosting if I stop working with you?", answer: "On a maintenance or SEO package, hosting on our Vercel account is included if you want it. If you stop working with us, we move the site to a Vercel account in your name. We've done this for a client whose contract ended." },
    ],
  },
  {
    ...byline, id: "wordpress-to-nextjs-migration-agencies", title: "WordPress to Next.js Migration Agencies Compared (2026)",
    date: "Oct 24", published: "2026-10-24", lastModified: "2026-12-28", eyebrow: "Agencies / WordPress to Next.js",
    excerpt: "Who migrates WordPress sites to Next.js, what each says it costs and who each one fits, taken from their own pages. We're one of them, and we say so.",
    category: "Agency", readTime: "6 min", illustrationType: "cost", cardStat: "5 agencies", cardStatLabel: "Compared from their own pages",
    faqs: [
      { question: "Which agencies migrate WordPress sites to Next.js?", answer: `Webvello, eSEOspace, Lucky Media, INSYNC and Social Animal each describe this move on their own sites, meaning a rebuild with a separate editing screen, and so does PandaCodeGen. As of ${asOf("competitor-socialanimal-migration")}, four publish a starting price: eSEOspace from $3,000, INSYNC at €4,900 before tax, Social Animal from $8,000 and Lucky Media from $25,000. Ours starts at $1,500.` },
      { question: "How much does a WordPress to Next.js migration cost?", answer: "Published starting prices among the agencies we checked run from $3,000 to $25,000. PandaCodeGen's start at $1,500 for up to 7 pages, $3,500 for 8 to 20 pages and $5,000 for larger sites. Page layouts, redirects, plugins and care after launch decide where a quote lands." },
      { question: "Can a small business afford a WordPress to Next.js migration?", answer: "Yes, if the site is small. A site of up to 7 pages starts at $1,500 with PandaCodeGen, fixed once the written scope is agreed. A large store or a site with hundreds of pages costs more with any agency." },
      { question: "How long does a WordPress to Next.js migration take?", answer: "From a couple of weeks for a small brochure site to 10 to 12 weeks for a store or 1,000+ pages, going by the agencies' own pages. PandaCodeGen plans 1 to 2 weeks for Starter, 2 to 4 for Growth and 3 to 6 for Scale, and your written proposal gives the dates for your project." },
      { question: "Will I lose my Google rankings if I move from WordPress to Next.js?", answer: "You can, if old addresses stop working or pages lose their content. Keep the addresses you can, redirect the ones that change, move your titles and descriptions, and watch Search Console after launch. No agency can guarantee rankings, but it can show you the redirect list before the switch." },
      { question: "Can I keep editing in WordPress after the move?", answer: "Yes. WordPress can stay as the editor behind a Next.js website, and two of the agencies we checked offer that. You'd still have to update and secure it. Most of the moves described on these pages switch to an editor such as Sanity, Payload or Contentful." },
      { question: "Do I need Next.js to leave WordPress?", answer: "Not always. If a site is mostly content with few interactive features, a simpler framework can be enough, and INSYNC, one of the agencies we checked, builds with Astro by default for that reason. It uses Next.js when a site needs a login or changes for each visitor. Ask any agency why it recommends the tool it does." },
    ],
  },
  {
    ...byline, id: "online-booking-small-business-website", title: "Adding Online Booking to a Small Business Website: Plugin, Builder or Custom",
    date: "Oct 25", published: "2026-10-25", lastModified: "2026-12-23", eyebrow: "Booking / Small business websites",
    excerpt: "Compare free booking tools, Square, Wix Bookings and a custom system: December 2026 prices, how to set one up, and when you need more.",
    category: "Guide", readTime: "6 min", illustrationType: "cost", cardStat: "3 routes", cardStatLabel: "Tool, builder or custom",
    faqs: [
      { question: "What is the easiest way to add online booking to a website?", answer: "Use a booking tool such as Cal.com, Calendly or Square Appointments, and embed its calendar in a page or link your Book button to it. All three have a free plan. Calendly's covers one type of event." },
      { question: "Can I add booking to my website for free?", answer: "Yes. Cal.com is free for one user, Calendly has a free plan with one event type, and Square Appointments has a free plan for each location, with a higher online card fee than its paid plans. You still pay card fees when customers pay online." },
      { question: "Can I take payment when someone books?", answer: "Yes. Cal.com's free plan accepts Stripe and PayPal. Calendly includes payments from its Standard plan, $10 a person a month billed yearly. Square takes the payment itself. Prices as of December 2026." },
      { question: "When do I need a custom booking system?", answer: "When a booking starts other work, such as class seats, deposits, venue rules, certificates or staff records. If a tool made for your trade already does that, use the tool." },
      { question: "How much does a custom booking system cost?", answer: "Ours start at $10,000 for a website with booking, payments, automatic emails and a staff or customer portal. A website that uses an existing booking tool costs less, from $1,500." },
      { question: "Is it safe to take card payments through a booking tool?", answer: "Yes, if a payment company such as Stripe, Square or PayPal handles the card. Your own website should never store card numbers." },
    ],
  },
  {
    // 18 Nov 2026: Imran's draft, edited from the review notes. The title tag is the short
    // metaTitle; the long version stays as the on-page heading.
    // 19 Nov 2026, Imran: a technical piece, so Hassan is the author and Imran the reviewer.
    ...byline, reviewer: "Imran", id: "supabase-vercel-cost", title: "Supabase and Vercel: What They Cost as You Grow, and When to Choose Something Else",
    metaTitle: "Supabase and Vercel Pricing 2026: What You Pay as You Grow",
    date: "Nov 18", published: "2026-11-18", lastModified: "2026-12-23", eyebrow: "Pricing / Supabase and Vercel costs",
    excerpt: "Supabase Pro is $25 a month and Vercel Pro $20. Compare Free, Pro and Team limits, work out your bill in the calculator and see what to move first.",
    category: "Pricing", readTime: "10 min", illustrationType: "hosting", cardStat: "$45", cardStatLabel: "A month for a small live app on Supabase and Vercel",
    faqs: [
      { question: "How much does Supabase cost?", answer: "Supabase Free is $0, Pro starts at $25 a month, Team starts at $599 a month and Enterprise is quoted. Pro includes 100,000 monthly users, an 8 GB database, 100 GB of files and 250 GB of data transfer, and you pay for use above that unless the spend cap is on." },
      { question: "What are the limits of Supabase's free plan?", answer: "500 MB of database, 1 GB of file storage, 50,000 monthly users, 5 GB of data transfer plus 5 GB cached, 500,000 Edge Function calls and two active projects. A project pauses after a week without activity, and there are no automatic backups." },
      { question: "Is Supabase free for a real business?", answer: `No, treat the Free plan as a place to build. It pauses a project after one week without activity and stops at a 500 MB database. A live business app should budget ${supabasePro.value.replace("from ", "")} for Pro.` },
      { question: "Can I run a business site on Vercel's free plan?", answer: `No. Vercel limits Hobby to personal, non-commercial use, so a business site needs Pro at ${vercelPro.value}. Our guide "Is Vercel free?" explains what Hobby allows.` },
      { question: "What's the cheapest way to host a Next.js app?", answer: "Cloudflare Workers from $5 a month, or a server you rent and manage yourself from $4 a month at DigitalOcean. The saving is real only if someone on the team can maintain it." },
      { question: "Will I be locked in to Supabase?", answer: "The database is Postgres, which many other companies also host, and Supabase's code is public, so you can export your data or host it yourself. Logins, file storage and security rules take the most work to move." },
      { question: "When does it stop making sense?", answer: "When a year of savings would pay for the move and for whoever looks after the new setup. Get a quote for the move, then compare it with twelve months of the difference. At about $45 a month there is little to save." },
    ],
  },
  {
    // 18 Nov 2026: dev handoff Part B. Title tag and on-page heading from the build notes.
    // 2 Dec 2026: rebuilt as a buyer's guide (owner's go). Slug kept. FAQs never point to our own
    // offer; vendor facts are the ones checked on 2 Dec 2026 in spec-facts.json.
    ...byline, id: "class-registration-software-vs-custom-booking-system", title: "Class Registration Software for Training Schools: A Buyer's Guide",
    metaTitle: "Class Registration Software: 8 Tools Compared",
    // 3 Dec 2026, owner: Discover-graded title used for link previews only; H1 and title tag unchanged.
    socialTitle: "Which Class Registration Software Issues CPR Cards? 8 Tools Checked",
    date: "Nov 18", published: "2026-11-18", lastModified: "2026-12-27", eyebrow: "Booking / Training schools",
    excerpt: "Compare eight class registration tools with a custom booking system. See vendor prices, how fees work and which features training schools should test.",
    category: "Guide", readTime: "19 min", illustrationType: "cost", cardStat: "9 options", cardStatLabel: "Eight tools and a custom build, prices checked on each vendor's site",
    faqs: [
      { question: "Which class registration software works with AHA eCards?", answer: "Enrollware lists AHA, Red Cross and HSI eCard integration on its pricing page, and ClassByte says it issues student cards and eCards. JoinCPR and CPR Enroll keep card numbers and expiry dates, but say the certifying body issues the card itself. Checked 2 and 3 December 2026." },
      { question: "Do class registration tools charge per registration?", answer: "Some do. CourseStorm adds $2.49 per registration to every plan, and CPR Enroll's Standard plan adds $2 for each enrollment a student pays online. JoinCPR and Regpack say they charge no per-registration fees. Card processing, from a company such as Stripe or Square, is charged separately by every tool we checked on 2 December 2026." },
      { question: "What is the cheapest class registration software for a CPR instructor?", answer: "CPR Enroll if your students pay its $2 fee, or JoinCPR if the school pays it and takes 15 or more enrollments a month. CPR Enroll is $30 a month plus $2 for each enrollment a student pays online, and JoinCPR is a flat $59. Enrollware starts at $119 a month and ClassByte is $199. Prices checked in December 2026." },
      { question: "Is there free class registration software?", answer: "Yes, with limits. Bookwhen is free for free events, up to 50 bookings a month. Eventbrite has no monthly fee and charges 3.7% + $1.79 on each paid ticket, plus 2.9% processing. Calendly's free plan only covers one-to-one meetings. None of the CPR tools we checked has a free plan." },
      { question: "Which class registration tools offer a free trial?", answer: "JoinCPR (15 days) and Acuity Scheduling (7 days) offer a free trial without a card. CPR Enroll's lasts 14 days and asks for one. Bookwhen also has a free trial on its paid plans. The Enrollware, ClassByte, CourseStorm and Regpack pages we read offer a demo instead. Checked 27 December 2026." },
      { question: "Can class registration software sync to QuickBooks?", answer: "Some can. Regpack lists native QuickBooks, Xero and Sage sync, and Acuity Scheduling keeps the QuickBooks customer list up to date and syncs payments. ClassByte lists integrations as coming soon. JoinCPR has no accounting integration and exports reports to CSV or PDF. The other four don't list accounting sync on the pages we read." },
      { question: "Can students book on my own website?", answer: "Yes, with most tools. JoinCPR and CourseStorm offer embeddable widgets, Bookwhen offers website integration by iframe or API on every plan, Acuity can be embedded on an existing site, and ClassByte provides HTML snippets." },
      { question: "Which class registration tools handle employer group bookings?", answer: "Five of the eight list something for groups. ClassByte has a corporate customer portal. JoinCPR takes corporate training requests and has a client portal. CPR Enroll charges no fee on corporate or invoiced enrollments, Regpack has group registration and Bookwhen sells group tickets. In a demo, book three people at once and check that each one gets their own record and signs their own terms." },
      { question: "Is Enrollware a good fit for a phlebotomy school?", answer: "Not clearly. Enrollware describes itself as class management software for CPR and first aid training, so ask for a demo using one of your own phlebotomy courses and certificates before you commit." },
    ],
  },
  {
    // 27 Dec 2026: QuickBooks guide from the 2027 priorities plan. Facts read that day, spec-facts.json (intuit-*).
    ...byline, id: "quickbooks-api-integration", title: "QuickBooks API Integration: Cost, Limits and the Free Option",
    metaTitle: "QuickBooks API Integration: Cost and the Free Option",
    date: "Dec 27", published: "2026-12-27", lastModified: "2026-12-28", eyebrow: "Accounting / QuickBooks Online",
    excerpt: "The QuickBooks API is free up to 500,000 read calls a month. See Intuit's limits, 21 sellers' starting prices and when the free Stripe Connector is enough.",
    category: "Guide", readTime: "10 min", illustrationType: "cost", cardStat: quickbooksFree, cardStatLabel: "Free API calls a month on Intuit's Builder level",
    faqs: [
      { question: "How much does a QuickBooks integration cost?", answer: `Most published prices start between $1,000 and $5,000. On 27 December 2026 we read 96 sellers: 21 give a starting price, and the middle one is $3,000, or $2,250 without five that are estimates. Setting up a ready-made connector starts at $350. Syncing both ways costs two to three times as much, going by the six sellers that price it. Ours starts at ${startingPrice("QuickBooks connection")}, to send one system's payments and refunds into QuickBooks Online.` },
      { question: "How long does a QuickBooks integration take?", answer: "Sellers who publish a time say four working days to 12 weeks. That's 13 of the 21 with a starting price, and nine of them say four weeks or less. Our first working version for A Step Above Medical took about two days, including the wait for Intuit to approve it, but we'd built that booking system ourselves. Allow longer for a system the developer hasn't seen, and agree the rules with your bookkeeper first, because each change to them changes the build." },
      { question: "Is the QuickBooks API free?", answer: `Yes, for most small businesses. Intuit's Builder level has no monthly fee and includes up to ${quickbooksFree} calls a month that read data. Paid levels start at $${amount("intuit-api-paid-levels", "silver")} a month. Checked in ${asOf("intuit-api-builder")}.` },
      { question: "How do I get a QuickBooks API key?", answer: "Create an app in an Intuit developer account. You get a client ID and a client secret, which together do the job of an API key. One pair is for testing. The live pair appears once Intuit approves a questionnaire about your app." },
      { question: "Do I need a developer to connect Stripe to QuickBooks?", answer: "No. Intuit's Stripe Connector brings in Stripe sales, refunds and payouts, and records Stripe's fees as an expense. It's free to QuickBooks customers at the moment. You need a developer when your books need details that Stripe doesn't hold." },
      { question: "Can I run the Stripe Connector and a custom sync together?", answer: "Not for the same payments. Each one can book the sale, so your income could be counted twice. Use one connection for each source of sales." },
      { question: "Can a QuickBooks integration sync both ways?", answer: "Yes. The API can read records as well as create them, and Intuit's webhooks tell your system when something changes in QuickBooks. Decide first which system is right when they disagree. The sync we built for A Step Above Medical goes one way, from the booking system to QuickBooks." },
      { question: "What happens if the connection stops?", answer: "It should wait and tell you. The sync we built for A Step Above Medical keeps track of what it has sent. If the login lapses, the staff portal shows a notice, unsent payments wait, and they go across once someone signs in to QuickBooks again. Other builds differ, so ask whoever builds yours." },
      { question: "Who owns a custom QuickBooks sync?", answer: "You do, if we build it. The code, design files and accounts are yours once you've paid in full, and the Intuit developer account is in your business's name from the start. Hosting is the exception if you take it with our care plan. With any other seller, check the contract before you pay." },
      { question: "Can AI tools such as ChatGPT connect to QuickBooks?", answer: `Yes, if you use QuickBooks Online in the US. You can connect ChatGPT or Claude, then ask about your finances, run reports and prepare invoices. By default, Claude asks for your approval before it changes anything. Intuit also has a beta tool, called an MCP server, for other AI tools you choose. Checked in ${asOf("intuit-chatgpt-connection")}.` },
    ],
  },
  {
    // 1 Jan 2027: our count of how US training schools take sign-ups (training-school-signups-2027-01).
    // State rules and Stripe's limit read the same day, spec-facts.json. Never name a school.
    ...byline, id: "how-training-schools-take-signups-and-payments", title: `We Found No Way to Pay Online at ${schoolNoPayment} of ${schoolCheck.schools} Training Schools`,
    date: "Jan 1", published: "2027-01-01", lastModified: "2027-01-01", eyebrow: "Training schools / Our data",
    excerpt: `We checked ${schoolCheck.schools} US training school websites. See which kinds of school take payment online, when a form makes sense, and what to fix first.`,
    category: "Guide", readTime: "8 min", illustrationType: "cost", cardStat: `${schoolNoPayment} of ${schoolCheck.schools}`, cardStatLabel: "Training schools with no online payment found",
    faqs: [
      { question: "How many US training schools let students pay or book online?", answer: `On 1 January 2027, ${schoolCheck.schools - schoolNoPayment} of the ${schoolCheck.schools} US training school websites we checked (${Math.round(((schoolCheck.schools - schoolNoPayment) / schoolCheck.schools) * 100)}%) had a way to pay or book online. That counts ${schoolCheck.paysOnline} with a cart, payment link or pay button and ${schoolCheck.booking} with a booking system, although some of those only sell a book or reserve a campus tour. On the other ${schoolNoPayment} we found no way to pay. These are schools Google showed us, and not a random sample.` },
      { question: "Can I take payment for a class without a booking system?", answer: "Yes, you can take payment for a class without a booking system. Make a payment link for one class date and put it on the course page you have now. Students pay on the payment company's own page, so you don't need a new website. In Stripe you can limit how many people can pay, so the link stops after that many payments. You still have to keep the class list, send reminders and move people to another date yourself." },
      { question: "Should a training school ask for a deposit or the full fee?", answer: "Ask for a deposit on a longer or more expensive course, because it holds the seat and asks less of someone who found you today. For a short, low-priced class, take the full fee. State your refund rule beside the button, and make sure it fits your state's refund rules." },
      { question: "Can students pay for a course in installments online?", answer: "Yes. The simplest way is a deposit online and the rest before class. That's how the system we built for A Step Above Medical works: students pay in full or leave a deposit, and staff can see what each one still owes, even if the balance is paid in cash. Without a system, note the balance in your class list and send a second payment link for it. For a program that lasts months, agree the payment plan in writing first." },
      { question: "Does a student have to sign an enrollment agreement before paying?", answer: `Sometimes, depending on your state and your program. In California, a student at a regulated private school enrolls by signing an enrollment agreement, and has to get the catalog and fact sheet before signing. In Texas, a career school student who cancels within 72 hours of signing gets a full refund. California's rule doesn't cover some low-cost programs, and Texas's doesn't cover some short ones. We read both laws in ${asOf("ca-enrollment-agreement")}.` },
      { question: "Is a contact form bad for a training school?", answer: "No. Keep it for people with questions, a grant or an employer paying. It can cost you students when it's the only way in, because someone who's ready to book tonight has to wait for your reply." },
      { question: "How much does a custom class booking system cost?", answer: `Our custom class booking system starts at ${schoolSystemPrice}, including the website, online bookings and payments, automatic emails and a staff portal. The one we built for A Step Above Medical took ten weeks, from the first version of the home page to launch. Most small schools should try a payment link or a ready-made tool first.` },
      { question: "Can I see which schools you checked?", answer: "No, we don't name them. The data on GitHub shows what each school teaches, how it takes sign-ups, which booking tool it uses and what its website is built with. You can use it with a credit to PandaCodeGen." },
    ],
  },
];
