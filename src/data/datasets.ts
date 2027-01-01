// Our own public datasets (docs/research/datasets/), described as schema.org Dataset items
// on the posts that use them, so Google can list them in the Data sets report and Dataset Search.
// Every number here comes from the dataset's README or files; update both together.

const REPO = "https://github.com/hassan-pandagen/pandagen-official";
const SITE = "https://www.pandacodegen.com";

type DatasetEntry = {
    folder: string;
    posts: string[];
    page?: string; // a page outside the blog, such as "/services/website-accessibility"
    name: string;
    description: string;
    collected: string; // YYYY-MM-DD
    temporalCoverage?: string;
    variableMeasured: string;
    measurementTechnique: string;
    file: string;
    format: string;
    keywords: string[];
};

export const datasets: DatasetEntry[] = [
    {
        folder: "migration-redirect-test-2026-12",
        posts: ["will-migrating-hurt-my-seo"],
        name: "Redirect test of a 123-URL website migration (December 2026)",
        description: "Every old URL Google had listed for a migrated client site, A Step Above Medical, requested on 10 December 2026 and followed to its final page. All 123 reached a live page, none returned a 404 or redirected to the home page, and no URL took more than one redirect. Includes the URL list and the test script.",
        collected: "2026-12-10",
        variableMeasured: "HTTP status, redirect count and final URL for each old URL",
        measurementTechnique: "curl requests following redirects, one per old URL",
        file: "old-urls.txt",
        format: "text/plain",
        keywords: ["website migration", "301 redirects", "SEO"],
    },
    {
        folder: "webflow-status-2026-12",
        posts: ["leaving-webflow-2026"],
        name: "Webflow published incidents, 12 months to 11 December 2026",
        description: "Webflow's public status-page incidents from 11 December 2025 to 11 December 2026: 41 incidents, 14 affecting hosted sites (5 rated major by Webflow), median 1.9 hours from open to resolved, and 5 form-notification email incidents. Includes the raw API response and the counting script.",
        collected: "2026-12-11",
        temporalCoverage: "2025-12-11/2026-12-11",
        variableMeasured: "Incident count, impact rating, affected components and time to resolve",
        measurementTechnique: "Webflow Statuspage API (status.webflow.com/api/v2/incidents.json), counted by script",
        file: "incidents.json",
        format: "application/json",
        keywords: ["Webflow", "uptime", "outages"],
    },
    {
        folder: "ai-engine-advisories-2026-12",
        posts: ["wordpress-ai-security-risk-2026"],
        name: "AI Engine WordPress plugin security advisories, 9 October to 10 December 2026",
        description: "Security advisories published for the AI Engine WordPress plugin between 9 October and 10 December 2026: 16 in total (7 missing authorization, 5 cross-site scripting, 1 cross-site request forgery, 1 path traversal, 1 file upload, 1 information exposure), all fixed in version 3.9.9 or earlier. Includes the plugin directory record, the advisory feed and the counting script.",
        collected: "2026-12-23",
        temporalCoverage: "2026-10-09/2026-12-10",
        variableMeasured: "Advisory date, weakness type, CVSS score and fixed version",
        measurementTechnique: "WordPress.org plugin API and the wpvulnerability.net advisory feed, classified by CWE label",
        file: "advisories.json",
        format: "application/json",
        keywords: ["WordPress security", "AI Engine", "CVE"],
    },
    {
        folder: "emdash-wordpress-import",
        posts: ["cloudflare-emdash-wordpress-replacement"],
        name: "What survives a WordPress import into EmDash 1.7.1 (8 December 2026)",
        description: "WordPress's public theme test data (79 posts and pages, 37 media files, 33 comments and 70 menu items) converted with EmDash 1.7.1's command-line importer on a fresh install with default settings, then counted to see what came across. Includes the scripts and results.",
        collected: "2026-12-08",
        variableMeasured: "Posts, pages, media, comments, menus and block types before and after import",
        measurementTechnique: "emdash import wordpress with --prepare and --execute, compared against the source WXR file",
        file: "results.json",
        format: "application/json",
        keywords: ["EmDash", "WordPress migration", "Cloudflare"],
    },
    {
        folder: "wordpress-version-share-2026-12",
        posts: ["wordpress-plugin-security-2026"],
        name: "WordPress core and PHP versions in use (22 December 2026)",
        description: "Share of WordPress sites by core version and PHP version, taken from WordPress.org's public statistics API two weeks after WordPress 7.2, with the share running a PHP branch that no longer gets security support. Includes the collection script.",
        collected: "2026-12-22",
        variableMeasured: "Percentage of reporting sites on each WordPress and PHP version",
        measurementTechnique: "WordPress.org stats API, grouped by php.net support status",
        file: "dataset.json",
        format: "application/json",
        keywords: ["WordPress versions", "PHP versions", "WordPress security"],
    },
    {
        folder: "headless-vs-theme-stores",
        posts: ["what-is-headless-commerce"],
        name: "Headless storefronts vs Shopify theme stores: 44 live stores (8 December 2026)",
        description: "Home and product pages of 44 live stores (20 headless on Hydrogen or Next.js, 24 Shopify theme stores), sorted by their own HTML and run through PageSpeed Insights on mobile. Candidates came from 676 domains found in 15 showcase searches. One theme store refused the test, so its lab figures are empty. Includes the collection script and results.",
        collected: "2026-12-08",
        variableMeasured: "Storefront type, lab and field speed metrics, and Product JSON-LD in the first HTML response",
        measurementTechnique: "HTML fingerprinting of each store, then PageSpeed Insights (mobile, Lighthouse 13.7.0)",
        file: "dataset.json",
        format: "application/json",
        keywords: ["headless commerce", "Shopify Hydrogen", "page speed"],
    },
    {
        folder: "highlevel-handoff",
        posts: ["gohighlevel-keep-crm-replace-website"],
        name: "HighLevel lead handoff tests from a custom website (8 December 2026)",
        description: "60 test leads sent from a custom website into our own HighLevel trial sub-account, timing workflow runs and checking duplicates, bad input, wait-step accuracy, webhook retries and double bookings. No other business was contacted and no email or SMS was sent. Includes the scripts and raw run logs.",
        collected: "2026-12-08",
        variableMeasured: "Workflow timing, duplicate handling, wait-step accuracy, webhook retries and booking conflicts",
        measurementTechnique: "HighLevel API calls from test scripts, polling each contact once a second",
        file: "runs.jsonl",
        format: "application/x-ndjson",
        keywords: ["GoHighLevel", "CRM", "webhooks"],
    },
    {
        folder: "nextjs-agencies-2026-12-05",
        posts: ["top-nextjs-agencies-2026"],
        name: "What 8 Next.js agencies publish on their own sites (5 December 2026)",
        description: "For 8 Next.js agencies, including PandaCodeGen, whether their own websites publish a price, name the CMS platforms they work with and describe redirect or URL-mapping practice in migration content. A signal only counts when the exact phrase appears in the fetched page HTML. Includes the collection script and evidence.",
        collected: "2026-12-05",
        variableMeasured: "Published price, named CMS platforms and redirect practice per agency",
        measurementTechnique: "Search to find candidate pages, then each page fetched and checked for the exact phrase",
        file: "dataset.json",
        format: "application/json",
        keywords: ["Next.js agencies", "web development agencies"],
    },
    {
        folder: "squarespace-page-budgets",
        posts: ["squarespace-too-slow"],
        name: "Live Squarespace home pages vs Squarespace's own page budgets (7 December 2026)",
        description: "26 live Squarespace home pages, confirmed from their own HTML, run once through PageSpeed Insights on mobile. Page weight, image and font requests and block counts are compared with Squarespace's published page budgets. Sites are listed by ID only. Includes the collection script.",
        collected: "2026-12-07",
        variableMeasured: "Page weight, image and font requests, block count and field LCP where available",
        measurementTechnique: "PageSpeed Insights API, mobile strategy, plus block counts from the home page HTML",
        file: "dataset.json",
        format: "application/json",
        keywords: ["Squarespace", "page speed", "Core Web Vitals"],
    },
    {
        folder: "webflow-partner-prices",
        posts: ["webflow-true-cost"],
        name: "Webflow Certified Partner starting prices (5 December 2026)",
        description: "Starting prices listed in Webflow's Certified Partner directory, read one page at a time on 5 December 2026. 2,104 of 2,105 listings show a starting price, with a median of $5,000 and a middle half of $2,500 to $8,000. Prices are self-reported minimum project prices in USD. Includes the collection script.",
        collected: "2026-12-05",
        variableMeasured: "Self-reported starting project price per partner listing, in USD",
        measurementTechnique: "Each directory page read by script from webflow.com/certified-partners",
        file: "partners-2026-12-05.json",
        format: "application/json",
        keywords: ["Webflow", "agency pricing", "website cost"],
    },
    {
        folder: "wix-third-party-scripts",
        posts: ["wix-too-slow"],
        name: "Wix's own JavaScript vs third-party scripts on 59 live Wix sites (7 December 2026)",
        description: "The home page and one inner page of 59 live Wix sites, confirmed from their own HTML, run through PageSpeed Insights on mobile (Lighthouse 13.6.0). Script requests are split between Wix's own domains and third parties. Includes the collection script and results.",
        collected: "2026-12-07",
        variableMeasured: "Script requests and bytes from Wix domains and from third parties, per page",
        measurementTechnique: "PageSpeed Insights API, mobile strategy, with requests grouped by host",
        file: "dataset.json",
        format: "application/json",
        keywords: ["Wix", "page speed", "JavaScript"],
    },
    {
        folder: "woocommerce-request-timing",
        posts: ["woocommerce-too-slow"],
        name: "WooCommerce add-to-cart and checkout request timing, local test store (7 December 2026)",
        description: "The requests a shopper's browser sends during add to cart and checkout on a local WooCommerce 11.3.1 store (WordPress 7.1.5) in Docker, timed while changing one setting at a time. Only the differences between scenarios are the finding; absolute times are faster than on a hosted store. Includes the setup and scripts.",
        collected: "2026-12-07",
        variableMeasured: "Request timing for add to cart and checkout under each scenario",
        measurementTechnique: "Scripted browser requests against a Docker test store, one setting changed per scenario",
        file: "results.jsonl",
        format: "application/x-ndjson",
        keywords: ["WooCommerce", "checkout speed", "performance"],
    },
    {
        folder: "fiverr-gigs-2026-12-01",
        posts: ["cheap-web-developer"],
        name: "What cheap website gigs promise: 12 Fiverr listings (1 December 2026)",
        description: "12 public Fiverr website development listings (7 regular and 5 Fiverr Pro), read by hand on 1 December 2026, recording only what each listing states about packages, support and terms. Nothing was scraped and no seller is named.",
        collected: "2026-12-01",
        variableMeasured: "Package prices, page counts, support periods and stated terms per listing",
        measurementTechnique: "Public listing pages read by hand in a normal browser",
        file: "gigs.csv",
        format: "text/csv",
        keywords: ["cheap web developer", "Fiverr", "website cost"],
    },
    {
        folder: "upwork-projects-2026-12-01",
        posts: ["cheap-web-developer"],
        name: "What cheap website packages promise: 16 Upwork Project Catalog listings (1 December 2026)",
        description: "16 public Upwork Project Catalog listings (12 website builds and 4 for context), read by hand while logged out on 1 December 2026, recording only what each listing states. Nothing was scraped.",
        collected: "2026-12-01",
        variableMeasured: "Package prices, page counts, support periods and stated terms per listing",
        measurementTechnique: "Public listing pages read by hand, logged out, in a normal browser",
        file: "projects.csv",
        format: "text/csv",
        keywords: ["cheap web developer", "Upwork", "website cost"],
    },
    {
        folder: "agentic-30-sites",
        posts: ["agentic-browsing-pagespeed-score"],
        name: "Agentic Browsing audits across 30 live sites (30 November 2026)",
        description: "PageSpeed Insights Agentic Browsing audits (Lighthouse 13.6.0, mobile) on 30 live sites, 10 per group: WordPress, site builders (Wix, Squarespace, Webflow) and frameworks (Next.js, Astro, Nuxt). Sites are numbered, not named. Includes the run script and per-site results.",
        collected: "2026-11-30",
        variableMeasured: "Agentic Browsing audit results per site",
        measurementTechnique: "PageSpeed Insights API v5, category agentic-browsing, mobile strategy",
        file: "summary.csv",
        format: "text/csv",
        keywords: ["agentic browsing", "PageSpeed Insights", "AI agents"],
    },
    {
        folder: "agentic-30-sites-2026-12",
        posts: ["agentic-browsing-pagespeed-score"],
        name: "Agentic Browsing audits across 30 live sites (22 December 2026)",
        description: "PageSpeed Insights Agentic Browsing audits (Lighthouse 13.9.0, mobile) on 30 live sites, 10 per group: WordPress, site builders (Wix, Squarespace, Webflow) and frameworks (Next.js, Astro, Nuxt). Sites are numbered, not named. Same sites as the 30 November run, with per-site results.",
        collected: "2026-12-22",
        variableMeasured: "Agentic Browsing audit results per site",
        measurementTechnique: "PageSpeed Insights API v5, category agentic-browsing, mobile strategy",
        file: "summary.csv",
        format: "text/csv",
        keywords: ["agentic browsing", "PageSpeed Insights", "AI agents"],
    },
    {
        folder: "elementor-live-sites-2026-12",
        posts: ["elementor-kills-seo"],
        name: "Heading structure and PageSpeed results on 30 live Elementor sites (18 December 2026)",
        description: "Home pages of 30 live sites linked from Elementor's showcase blog posts (2018 to 2022) that still load Elementor and show at least 100 words, read on 18 December 2026. From the server HTML: Elementor version, H1 count, skipped heading levels (9 of 30 had one H1 and no skipped levels), word and link counts. From PageSpeed Insights (Lighthouse 13.8.0, mobile, one run): performance score (median 69 of the 29 that returned one), LCP, TBT, CLS, DOM elements, JavaScript and total page weight. Sites are numbered, not named. Includes the run script.",
        collected: "2026-12-18",
        variableMeasured: "Elementor version, H1 count, skipped heading levels, words and links in the server HTML, mobile performance score, LCP, TBT, CLS, DOM elements, JavaScript and page weight per home page",
        measurementTechnique: "Server HTML read by script; PageSpeed Insights API v5, performance category, mobile strategy, one run per page",
        file: "results.csv",
        format: "text/csv",
        keywords: ["Elementor", "SEO", "heading structure", "PageSpeed Insights"],
    },
    {
        folder: "health-center-homepage-axe-2026-12",
        posts: [],
        page: "/services/website-accessibility",
        name: "Automatic accessibility check of 126 US health center home pages (27 December 2026)",
        description: "Home pages of US health centers that hold a federal Health Center Program grant, drawn at random from HRSA's public list and checked once with axe-core 4.14.1 against its WCAG 2.0 and 2.1 A and AA rules. 106 of the 126 pages read (84%) failed at least one check: text contrast on 77 pages, links with no name on 65, pictures with no description on 21. 32 of the 39 pages that loaded an accessibility plug-in failed, and 74 of the 87 without one. No health center is named. Includes the sampling, scanning and counting scripts.",
        collected: "2026-12-27",
        variableMeasured: "Failed axe-core rules and failing elements per home page, and whether an accessibility plug-in loaded",
        measurementTechnique: "axe-core 4.14.1 in headless Chrome at 1280 x 900, one load per page, random sample of 150 from HRSA's Health Center Service Delivery Sites list, 126 readable",
        file: "dataset.json",
        format: "application/json",
        keywords: ["website accessibility", "WCAG 2.1", "health centers", "Section 504"],
    },
    {
        folder: "quickbooks-integration-prices-2026-12",
        posts: ["quickbooks-api-integration"],
        name: "Published starting prices for QuickBooks integrations, 21 sellers (27 December 2026)",
        description: "What companies that connect other systems to QuickBooks publish as a starting price, read on their own pages on 27 December 2026. 21 of 96 publish one, from $350 to $50,000, with a median of $3,000. Six price one-way and two-way connections separately, and 13 give a build time. Company names are removed. Includes the 32 searches and the collection script.",
        collected: "2026-12-27",
        variableMeasured: "Starting price in US dollars, what it covers, direction of the sync and published build time per seller",
        measurementTechnique: "32 US Google searches, two result pages each; prices collected by script from each seller's own pages, then read in context",
        file: "dataset.json",
        format: "application/json",
        keywords: ["QuickBooks integration", "integration cost", "QuickBooks API"],
    },
    {
        folder: "nonprofit-website-prices-2026-12",
        posts: [],
        page: "/services/nonprofit-website-design",
        name: "Published starting prices for nonprofit websites, 45 companies (27 December 2026)",
        description: "What companies that build nonprofit websites publish as a price, read on their own pages on 27 December 2026. 45 of 114 publish one: 42 give a starting price for the build, from $49 to $50,000 with a median of about $2,600, and three charge by the month only. Eight of the 42 also need a monthly plan. Company names are removed. Includes the 20 searches and the collection script.",
        collected: "2026-12-27",
        variableMeasured: "Lowest published price in US dollars for a nonprofit website with more than one page, what it covers and any monthly plan it needs, per company",
        measurementTechnique: "20 US Google searches, two result pages each; prices collected by script from each company's own pages, then read in context",
        file: "dataset.json",
        format: "application/json",
        keywords: ["nonprofit website design", "nonprofit website cost", "website prices"],
    },
    {
        folder: "website-account-recovery-rules-2026-12",
        posts: [],
        page: "/services/website-takeover",
        name: "Getting back into a website account when its holder can't be reached: the published rules of 16 services (28 December 2026)",
        description: "What 16 services behind small business websites say about giving a business control of an account when the developer who holds it can't be reached, read on their own help pages on 28 December 2026. 5 publish a route the business can use with proof, 7 look at proof case by case or can help only in limited ways, and 4 describe no way in without the current holder. Includes the proof each one asks for, the ICANN rule for domain names and a source for every row.",
        collected: "2026-12-28",
        variableMeasured: "Whether a published recovery route exists, what the page says and the proof it asks for, per service",
        measurementTechnique: "Read on each service's own help pages, including its pages on ownership disputes and account recovery where it has them",
        file: "dataset.json",
        format: "application/json",
        keywords: ["website ownership", "account recovery", "domain transfer", "website takeover"],
    },
    {
        folder: "wordpress-move-prices-2026-12",
        posts: [],
        page: "/services/wordpress-migration",
        name: "Published prices for moving a WordPress site to custom code, 37 companies (28 December 2026)",
        description: "What companies charge to move a WordPress site to Next.js, Astro or another custom front end, read on their own pages on 28 December 2026. 37 publish their own price, from $350 to about $64,000 with a median of about $3,100. 15 say how many pages it covers, and five keep WordPress as the editor. Company names are removed. Includes the 20 searches and the collection script.",
        collected: "2026-12-28",
        variableMeasured: "Lowest published price in US dollars for moving a WordPress site to a custom front end, the pages it covers and whether WordPress stays as the editor, per company",
        measurementTechnique: "20 US Google searches, two result pages each; prices collected by script from each company's own pages, then read in context; other currencies converted at European Central Bank rates",
        file: "dataset.json",
        format: "application/json",
        keywords: ["WordPress migration cost", "WordPress to Next.js", "website prices"],
    },
    {
        folder: "landing-page-prices-2026-12",
        posts: [],
        page: "/services/landing-page-design",
        name: "Published prices for one landing page, 39 companies (28 December 2026)",
        description: "What companies charge to design and build one landing page, read on their own pages on 28 December 2026. 39 publish their own price, from $30 to $6,000 with a median of about $700. 13 include writing the words, eight expect the client to supply them and 18 don't say. Company names are removed. Includes the 20 searches.",
        collected: "2026-12-28",
        variableMeasured: "Lowest published price in US dollars for one landing page, designed and built, and who writes the words, per company",
        measurementTechnique: "20 US Google searches, two result pages each; prices collected by script from each company's own pages, then read in context; other currencies converted at European Central Bank rates",
        file: "dataset.json",
        format: "application/json",
        keywords: ["landing page cost", "landing page pricing", "landing page design"],
    },
    {
        folder: "training-school-signups-2027-01",
        posts: ["how-training-schools-take-signups-and-payments"],
        name: "How 424 US training schools take sign-ups and payments (1 January 2027)",
        description: "What the websites of 424 US training schools offer a student who wants to join a class, read on 1 January 2027. 98 have a booking or scheduling system, 129 have a cart, payment link or pay button, 158 have a form with no way to pay found, and 39 give only a phone number, email or address. One row per website with what the school teaches, the booking tool and the website builder. School names are removed. Includes the searches and the list of signals.",
        collected: "2027-01-01",
        variableMeasured: "Sign-up method, booking tool, online payment found, dollar amount shown and website builder per school website",
        measurementTechnique: "157 US Google Maps and local searches; up to nine pages per website read by script, then every website with no payment found opened in a headless browser",
        file: "schools.csv",
        format: "text/csv",
        keywords: ["training schools", "online enrollment", "class booking system", "online payment"],
    },
];

/** Counts from website-account-recovery-rules-2026-12, shown on /services/website-takeover. */
export const accountRecoveryRules = { read: 16, setRoute: 5, caseByCase: 7, none: 4 };

/** Counts from health-center-homepage-axe-2026-12, shown on several pages. Never name a health center or a plug-in maker. */
export const healthCenterCheck = { drawn: 150, read: 126, failed: 106, contrast: 77, links: 65, pictures: 21, zoom: 17, plugin: 39, pluginFailed: 32, noPlugin: 87, noPluginFailed: 74 };

/** Counts from nonprofit-website-prices-2026-12. Never name a company behind them. */
export const nonprofitPriceCheck = {
    read: 114, publish: 45, build: 42, middle: 2600, monthlyOnly: 3, monthlyOnlyFrom: 65, monthlyToo: 8, monthlyTooFrom: 49, monthlyTooTo: 299, sayPages: 19, fiveOrFewer: 12,
    bands: [["Under $1,000", 9], ["$1,000 to $2,499", 6], ["$2,500 to $4,999", 13], ["$5,000 to $9,999", 3], ["$10,000 to $15,000", 10], ["$50,000", 1]] as [string, number][],
};

/** Counts from wordpress-move-prices-2026-12. Never name a company behind them. */
export const wordpressMovePrices = {
    read: 154, publish: 37, middle: 3100, lowest: 350, sayPages: 15, eightOrFewer: 8, eightOrFewerMiddle: 2000, keepWordPress: 5,
    bands: [["Under $1,000", 5], ["$1,000 to $2,499", 7], ["$2,500 to $4,999", 13], ["$5,000 to $9,999", 7], ["$10,000 to $25,000", 4], ["About $64,000", 1]] as [string, number][],
};

/** Counts from landing-page-prices-2026-12. Never name a company behind them. */
export const landingPagePrices = {
    read: 129, publish: 39, middle: 700, lowest: 30, highest: 6000, wordsIncluded: 13, youSupplyWords: 8, wordsNotStated: 18,
    bands: [["Under $300", 7], ["$300 to $599", 9], ["$600 to $999", 8], ["$1,000 to $2,499", 10], ["$2,500 to $6,000", 5]] as [string, number][],
};

/** Counts from training-school-signups-2027-01. Never name a school behind them. Kinds: name, schools, no payment found, booking system. */
export const trainingSchoolSignups = {
    schools: 424, booking: 98, paysOnline: 129, form: 158, contactOnly: 39, states: 38, searches: 157, searchKinds: 35,
    tools: [["Wix Bookings", 17], ["Enrollware", 10], ["Acuity Scheduling", 10], ["Flight Schedule Pro or Flight Circle", 9]] as [string, number][],
    kinds: [
        ["CDL, welding, HVAC and other trades", 72, 50, 9],
        ["Barber, cosmetology, esthetician and nails", 42, 26, 8],
        ["Flight schools", 32, 19, 11],
        ["CNA, home health, phlebotomy and other healthcare jobs", 72, 36, 9],
        ["Driving schools", 34, 16, 8],
        ["Dog grooming, cooking, bartending and tax", 21, 9, 5],
        ["Security guard and firearms", 20, 8, 3],
        ["IV therapy and injectables", 25, 9, 9],
        ["Massage", 15, 5, 6],
        ["Real estate, insurance and home inspection", 30, 7, 2],
        ["CPR, first aid and EMT", 32, 7, 14],
        ["Lash extensions and permanent makeup", 29, 5, 14],
    ] as [string, number, number, number][],
};

export const datasetFolderUrl = (folder: string) => `${REPO}/tree/main/docs/research/datasets/${folder}`;

export function datasetSchemas(postId: string) {
    return schemas(`/blog/${postId}`, d => d.posts.includes(postId));
}

export function pageDatasetSchemas(path: string) {
    return schemas(path, d => d.page === path);
}

function schemas(path: string, used: (d: DatasetEntry) => boolean) {
    return datasets
        .filter(used)
        .map(d => ({
            "@type": "Dataset",
            "@id": `${SITE}${path}#dataset-${d.folder}`,
            name: d.name,
            description: d.description,
            url: `${SITE}${path}`,
            sameAs: datasetFolderUrl(d.folder),
            license: "https://creativecommons.org/licenses/by/4.0/",
            isAccessibleForFree: true,
            creator: { "@type": "Organization", name: "PandaCodeGen", url: SITE },
            datePublished: d.collected,
            ...(d.temporalCoverage ? { temporalCoverage: d.temporalCoverage } : {}),
            variableMeasured: d.variableMeasured,
            measurementTechnique: d.measurementTechnique,
            keywords: d.keywords,
            distribution: {
                "@type": "DataDownload",
                encodingFormat: d.format,
                contentUrl: `${REPO}/blob/main/docs/research/datasets/${d.folder}/${d.file}`,
            },
        }));
}
