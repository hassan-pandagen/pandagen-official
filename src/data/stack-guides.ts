import type { BlogPost } from "./blog";
import { asOf, spec } from "./spec-facts";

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

export const stackGuidePosts: StackGuidePost[] = [
  {
    ...byline,
    id: "when-to-rebuild-an-aging-system",
    title: "When Should You Rebuild an Aging Business System?",
    excerpt: "Follow one order through your team. Use repeated handoffs, mistakes and support costs to decide what to repair, connect or rebuild.",
    category: "Architecture",
    illustrationType: "migration",
    faqs: [
      { question: "How do you tell when a business system needs replacing?", answer: "Follow a normal order or booking. If the same work repeatedly moves into spreadsheets, inboxes or chat to keep the process going, map those handoffs and assess whether a repair, integration or rebuild will remove them." },
      { question: "Do you need to replace the website and back office together?", answer: "They can move separately. Start with the part creating the most manual work, agree where the official records live, and keep the rest running until the new process has been tested." },
    ],
    date: "Nov 18",
    published: "2026-11-18",
    lastModified: "2026-11-18",
    eyebrow: "Founder notes",
    readTime: "4 min",
  },
  {
    ...byline,
    id: "how-to-budget-for-custom-software",
    title: "How to Budget for Custom Software and Monthly Running Costs",
    excerpt: "Ask for separate build and running-cost estimates, decide where custom work matters, and use three usage scenarios to size the monthly bill.",
    category: "Architecture",
    illustrationType: "cost",
    faqs: [
      { question: "What should a custom software budget include?", answer: "List the one-time build, cloud and software bills, payment or usage fees, and ongoing care. Ask who pays each bill, how pricing grows with use and who controls the account." },
      { question: "How do you estimate an AI app's monthly cost?", answer: "Estimate normal and busy-month activity, including model requests, document reads or audio, storage, and repeat requests. Apply the provider's current rates to each scenario and agree a review point when usage is higher than expected." },
    ],
    date: "Nov 18",
    published: "2026-11-18",
    lastModified: "2026-11-18",
    eyebrow: "Founder notes",
    readTime: "4 min",
  },
  {
    ...byline,
    id: "how-to-document-business-workflows",
    title: "How to Document Business Workflows Before You Automate Them",
    excerpt: "Walk through a real job with the people who do it. Capture handoffs and exceptions, then use those examples to test the new system.",
    category: "Architecture",
    illustrationType: "code",
    faqs: [
      { question: "Who should help document a workflow?", answer: "Invite everyone who performs or receives a handoff, including the people who handle exceptions. Have them walk through a real job using information they are allowed to share. Include whoever gets the call when something goes wrong, because they know the exceptions nobody else writes down." },
      { question: "How do you tell if a workflow is ready to automate?", answer: "Test whether staff can name the trigger, required information, owner, next action and exception path. Use a normal case and a failure case to check that the rules make sense. If they can't explain the failure case, it isn't ready yet." },
      { question: "What is the difference between a workflow and an SOP?", answer: "A workflow is the sequence of steps and handoffs that gets a job done. An SOP, a standard operating procedure, is the written instructions for doing those steps the same way every time. A good workflow note does both: it shows who hands what to whom, and how each step is done." },
      { question: "Do we need special software to document a workflow?", answer: "No. Start with a shared document or spreadsheet your team can open. The goal is to get the steps out of people's heads and written down so you can test them. Choose software later, once the process is clear. A spreadsheet is enough to start." },
      { question: "Is there a template for documenting a workflow?", answer: "Yes. Use the five-row template on this page: what starts the step, the information needed, the owner and next step, the exception, and the evidence it worked. Fill in one note per step in a shared document or spreadsheet, with the people who do the work, then test it with a normal case and a failure case." },
    ],
    date: "Nov 18",
    published: "2026-11-18",
    lastModified: "2026-11-30",
    eyebrow: "Founder notes",
    readTime: "4 min",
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
    date: "Oct 7", published: "2026-10-07", lastModified: "2026-10-29", eyebrow: "Architecture / Sanity vs Supabase",
    excerpt: "Sanity manages content; Supabase provides Postgres, sign-in, storage and functions. Compare costs, permissions, backups and when one or both fit.",
    category: "Architecture", readTime: "7 min", illustrationType: "saas", cardStat: "2 jobs", cardStatLabel: "Editing the website and running the business data",
    faqs: [
      { question: "Is Sanity an alternative to Supabase?", answer: "They serve different primary jobs. Sanity provides an editing workflow and hosted content storage; Supabase provides Postgres, sign-in, storage and functions. They can work together, but one backend with an appropriate editor can also cover both jobs. Choose around the workflow and permissions you need." },
      { question: "Do I need Supabase for a business website?", answer: "Usually not. A business website with pages, articles and a contact form needs a CMS and a form that emails you. You need a backend like Supabase when people sign in, or when you store records such as bookings, orders, students or payments." },
      { question: "How much does Supabase cost?", answer: `Supabase's Free plan is ${supabaseFree.value} and Pro is ${supabasePro.value}, as of ${asOf("supabase-pro-price")}. We build on the Free plan and move the project to Pro when it goes live, because free projects are paused after a week of inactivity and have no included automatic backups.` },
      // 20 Oct 2026: follow-up questions, as above.
      { question: "Is Supabase still free in 2026?", answer: `Yes. As of ${asOf("supabase-free-plan")}, Supabase's Free plan is ${supabaseFree.value}, with ${supabaseFree.qualifier}. That suits building, testing and simple sites. For client production apps we use Pro, ${supabasePro.value}, which isn't paused for inactivity and includes daily database backups.` },
      { question: "Is Supabase safe for customer data?", answer: `It can be, but the setup decides it. Supabase tells you who someone is; row-level security rules on each table decide which records they can see, and every table the browser can reach needs them. Admin keys stay on the server. Pro keeps daily database backups for 7 days; those backups don't include files uploaded to Supabase Storage, so plan for those separately. For health data, ${supabaseHipaa.value}; Supabase's pricing page lists HIPAA as a paid add-on on the Team plan, as of ${asOf("supabase-pro-price")}. Test permissions before launch by signing in as one customer and trying to open another customer's record.` },
      { question: "Can you build a Supabase backend or CRM for my business?", answer: "Yes. Our backend development service builds the database, the sign-in and permission rules, and a custom admin screen or CRM on top, in the same build. We build on Supabase's Free plan and move the project to Pro when it goes live, and the project can run on a Supabase account in your name." },
      { question: "Do you only build on Supabase?", answer: "No. Postgres helps with database portability, but moving a Supabase app also requires a plan for authentication, files, functions and configuration. We also build on MongoDB, other databases or an API your business already runs." },
      { question: "Does Vercel replace a backend?", answer: "Vercel can run backend code and offers storage and database integrations. In our example Supabase holds application records. You still need to design persistent storage, access permissions, backups and the data passing through functions and logs." },
    ],
  },
  {
    ...byline, id: "product-catalog-website-without-cart", title: "Product Catalog Website Without a Cart: Take Quote Requests",
    date: "Oct 7", published: "2026-10-07", lastModified: "2026-10-29", eyebrow: "Custom websites / Quotes instead of checkout",
    excerpt: "Selling custom products that need a quote before checkout? Build a catalog and enquiry form from one product list, with our free working example.",
    category: "Engineering", readTime: "6 min", illustrationType: "code", cardStat: "1 list", cardStatLabel: "Menus, quote form and sitemap from one product list",
    faqs: [
      { question: "Can I have a product catalog website without a shopping cart?", answer: "Yes. Each product page ends in a quote form instead of an add-to-cart button, and the enquiry reaches you by email with the product already filled in. It suits custom or made-to-order products where the price depends on the job." },
      { question: "Should every product catalog live in code?", answer: "No. A list in code suits a small catalog that a developer updates now and then. If staff change products often, keep the list in an editor like Sanity. If you need stock levels, online payment or shipping, use a store platform. Either way, keep one list that the whole site reads from." },
      { question: "Is the downloadable example client code?", answer: "No. We wrote it as a teaching example based on the approach in the Emblematic Studio case study. It contains no client data, code or results." },
    ],
  },
  {
    ...byline, id: "website-monthly-running-cost", title: "How Much Does a Website Cost per Month? Our Stack Runs Under $50",
    date: "Oct 8", published: "2026-10-08", lastModified: "2026-12-22", eyebrow: "Pricing / Monthly running costs",
    excerpt: `A custom website with a content editor costs about $20 a month to run on our stack, or about $45 with a database and sign-in. Prices as of ${asOf("vercel-pro-price")}.`,
    category: "Pricing", readTime: "8 min", illustrationType: "hosting", cardStat: "$45", cardStatLabel: "A month for hosting, editor, email and database",
    faqs: [
      // The $20 and $45 totals are sums of the spec-facts values below. Re-add them if a price changes.
      { question: "How much does it cost to run a website per month?", answer: `On our usual stack, about $20 a month for a custom website with a content editor: Vercel Pro hosting at ${vercelPro.value}, with Sanity and Resend on their free plans. Adding a Supabase database and sign-in, at ${supabasePro.value}, brings it to about $45. Prices as of ${asOf("vercel-pro-price")}. This baseline assumes one deploying seat, one Micro database project and free CMS/email allowances. Domains, taxes, maintenance, file backups and excess usage are extra.` },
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
    date: "Oct 24", published: "2026-10-24", lastModified: "2026-10-24", eyebrow: "Agencies / WordPress to Next.js",
    excerpt: "Who migrates WordPress sites to Next.js, what each says it costs and who each one fits, taken from their own pages. We're one of them, and we say so.",
    category: "Agency", readTime: "6 min", illustrationType: "cost", cardStat: "5 agencies", cardStatLabel: "Compared from their own pages",
    faqs: [
      { question: "Which agencies migrate WordPress sites to Next.js?", answer: `Webvello, eSEOspace, Lucky Media, INSYNC and Social Animal each describe a WordPress to Next.js or headless migration on their own sites, and so does PandaCodeGen. As of ${asOf("competitor-socialanimal-migration")}, three publish a starting price: eSEOspace from $3,000, INSYNC from €8,000 net and Social Animal from $15,000. Ours starts at $1,500.` },
      { question: "How much does a WordPress to Next.js migration cost?", answer: "It depends on pages, templates, redirects, integrations and what follows launch. Published starting prices among the agencies we checked run from $3,000 to $15,000, and PandaCodeGen's start at $1,500 for up to 7 pages, $3,500 for 8 to 20 pages and $5,000 for larger sites. Compare what each price includes, not just the total." },
      { question: "Can a small business afford a WordPress to Next.js migration?", answer: "Yes, if the site is small. A site of up to 7 pages starts at $1,500 with PandaCodeGen, fixed once the written scope is agreed. A large store or a site with hundreds of pages costs more with any agency." },
      { question: "How long does a WordPress to Next.js migration take?", answer: "The agencies we checked state a few weeks for a small site and up to ten or twelve for a large one. PandaCodeGen plans 1 to 2 weeks for Starter, 2 to 4 for Growth and 3 to 6 for Scale, and your written proposal gives the dates for your project." },
      { question: "Do I need Next.js to leave WordPress?", answer: "Not always. If a site is mostly content with few interactive features, a simpler framework can be enough, and one agency we checked defaults to Astro for that reason. Next.js suits sites that need logins, dashboards or per-request data. Ask any agency why it recommends the tool it does." },
    ],
  },
  {
    ...byline, id: "online-booking-small-business-website", title: "Adding Online Booking to a Small Business Website: Plugin, Builder or Custom",
    date: "Oct 25", published: "2026-10-25", lastModified: "2026-10-25", eyebrow: "Booking / Small business websites",
    excerpt: "When a scheduling tool is enough, when your builder's booking app is, and when booking must be custom. With the before and after from a training business.",
    category: "Guide", readTime: "6 min", illustrationType: "cost", cardStat: "3 routes", cardStatLabel: "Tool, builder or custom",
    faqs: [
      { question: "What is the easiest way to add online booking to a website?", answer: "Use a scheduling tool such as Cal.com or Calendly and embed or link it from your site. It works for one-to-one appointments and calls, and it takes an afternoon rather than a project." },
      { question: "Can I take payment when someone books?", answer: `Yes, on most routes, but the plan matters. As of ${asOf("booking-calendly-payments")}, Calendly ${spec("booking-calendly-payments").value}, and Wix ${spec("booking-wix-payments").value}. Cal.com ${spec("booking-calcom-free").value}.` },
      { question: "When do I need a custom booking system?", answer: "When booking is only the first step: class seats, fees that depend on the course or location, confirmation emails with dates and venue, certificates, or staff records that must match what was booked. A scheduling tool books a time slot and does not know about any of that." },
      { question: "Is a booking plugin or app safe for a business that takes card payments?", answer: "Payments should go through a processor such as Stripe, so card numbers never touch your website. Whichever route you choose, check that the booking tool hands payment to the processor and does not store card details itself." },
    ],
  },
  {
    // 18 Nov 2026: Imran's draft, edited from the review notes. The title tag is the short
    // metaTitle; the long version stays as the on-page heading.
    // 19 Nov 2026, Imran: a technical piece, so Hassan is the author and Imran the reviewer.
    ...byline, reviewer: "Imran", id: "supabase-vercel-cost", title: "Supabase and Vercel: What They Cost as You Grow, and When to Choose Something Else",
    metaTitle: "Supabase and Vercel Pricing 2026: What You Pay as You Grow",
    date: "Nov 18", published: "2026-11-18", lastModified: "2026-12-22", eyebrow: "Pricing / Supabase and Vercel costs",
    excerpt: "Supabase Pro is $25 a month and Vercel Pro $20. Compare Free, Pro and Team limits, work out your bill in the calculator and see what to move first.",
    category: "Pricing", readTime: "10 min", illustrationType: "hosting", cardStat: "$45", cardStatLabel: "A month for a small live app on Supabase and Vercel",
    faqs: [
      { question: "How much does Supabase cost?", answer: "Supabase Free is $0, Pro starts at $25 a month, Team starts at $599 a month and Enterprise is quoted. Pro includes 100,000 monthly users, an 8 GB database, 100 GB of files and 250 GB of data transfer, and you pay for use above that unless the spend cap is on." },
      { question: "What are the limits of Supabase's free plan?", answer: "500 MB of database, 1 GB of file storage, 50,000 monthly users, 5 GB of data transfer plus 5 GB cached, 500,000 Edge Function calls and two active projects. A project pauses after a week without activity, and there are no automatic backups." },
      { question: "Is Supabase free for a real business?", answer: `The Free plan pauses a project after one week without activity and stops at a 500 MB database. A live business app should budget ${supabasePro.value.replace("from ", "")} for Pro.` },
      { question: "Can I run a business site on Vercel's free plan?", answer: `No. Vercel limits Hobby to personal, non-commercial use, so a business site needs Pro at ${vercelPro.value}. Our guide "Is Vercel free?" explains what Hobby allows.` },
      { question: "What's the cheapest way to host a Next.js app?", answer: "A server you rent and manage yourself, from $4 a month at DigitalOcean or €5.49 before VAT at Hetzner, or Cloudflare Workers from $5 a month. The saving is real only if someone on the team can maintain it." },
      { question: "Will I be locked in to Supabase?", answer: "The database is standard Postgres and the software is open source, so you can export your data or host it yourself. Logins, file storage and security rules take the most work to move." },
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
    date: "Nov 18", published: "2026-11-18", lastModified: "2026-12-22", eyebrow: "Booking / Training schools",
    excerpt: "Compare eight class registration tools with a custom booking system. See vendor prices, how fees work and which features training schools should test.",
    category: "Guide", readTime: "19 min", illustrationType: "cost", cardStat: "9 options", cardStatLabel: "Eight tools and a custom build, prices checked on each vendor's site",
    faqs: [
      { question: "Which class registration software issues AHA eCards?", answer: "Enrollware lists AHA, Red Cross and HSI eCard integration on its pricing page, and ClassByte says it issues student cards and eCards. JoinCPR and CPR Enroll keep card numbers and expiry dates, but say the certifying body issues the card itself. Checked 2 and 3 December 2026." },
      { question: "Do class registration tools charge per registration?", answer: "Some do. CourseStorm adds $2.49 per registration to every plan, and CPR Enroll's Standard plan adds $2 for each enrollment a student pays online. JoinCPR and Regpack say they charge no per-registration fees. Card processing from Stripe, Square or PayPal is charged separately by every tool we checked on 2 December 2026." },
      { question: "What is the cheapest class registration software for a CPR instructor?", answer: "Of the CPR tools we checked in December 2026, CPR Enroll has the lowest base price, at $30 a month plus $2 per student-paid online enrollment. JoinCPR is $59 a month flat with no per-student fee. Enrollware starts at $119 a month and ClassByte is $199 a month. Bookwhen has a free plan, but only for free events." },
      { question: "Is there free class registration software?", answer: "Yes, with limits. Bookwhen is free for free events, up to 50 bookings a month. Eventbrite has no monthly fee and charges 3.7% + $1.79 on each paid ticket, plus 2.9% processing. Calendly's free plan only covers one-to-one meetings. None of the CPR tools we checked has a free plan." },
      { question: "Can class registration software sync to QuickBooks?", answer: "Regpack lists native QuickBooks, Xero and Sage sync, and Acuity Scheduling keeps the QuickBooks customer list up to date and syncs payments. ClassByte lists integrations as coming soon. JoinCPR has no integrations and exports reports to CSV or PDF." },
      { question: "Can students book on my own website?", answer: "Yes, with most tools. JoinCPR and CourseStorm offer embeddable widgets, Bookwhen offers website integration by iframe or API on every plan, Acuity can be embedded on an existing site, and ClassByte provides HTML snippets." },
      { question: "Is Enrollware a good fit for a phlebotomy school?", answer: "Enrollware describes itself as class management software for CPR and first aid training. Whether it suits a phlebotomy program depends on your certificates and how your courses are structured. Ask for a demo using one of your own courses before you commit." },
    ],
  },
];
