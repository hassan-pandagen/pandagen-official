// Our own public datasets (docs/research/datasets/), described as schema.org Dataset items
// on the posts that use them, so Google can list them in the Data sets report and Dataset Search.
// Every number here comes from the dataset's README or files; update both together.

const REPO = "https://github.com/hassan-pandagen/pandagen-official";
const SITE = "https://www.pandacodegen.com";

type DatasetEntry = {
    folder: string;
    posts: string[];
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
        name: "AI Engine WordPress plugin security advisories, 9 October to 5 December 2026",
        description: "Security advisories published for the AI Engine WordPress plugin between 9 October and 5 December 2026: 15 in total (7 missing authorization, 5 cross-site scripting, 1 cross-site request forgery, 1 path traversal, 1 file upload), all fixed in version 3.9.8 or earlier. Includes the plugin directory record, the advisory feed and the counting script.",
        collected: "2026-12-11",
        temporalCoverage: "2026-10-09/2026-12-05",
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
        folder: "headless-vs-theme-stores",
        posts: ["what-is-headless-commerce"],
        name: "Headless storefronts vs Shopify theme stores: 44 live stores (8 December 2026)",
        description: "Home and product pages of 44 live stores (20 headless on Hydrogen or Next.js, 24 Shopify theme stores), sorted by their own HTML and run through PageSpeed Insights on mobile. Candidates came from 676 domains found in 15 showcase searches. Includes the collection script and results.",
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
];

export function datasetSchemas(postId: string) {
    return datasets
        .filter(d => d.posts.includes(postId))
        .map(d => ({
            "@type": "Dataset",
            "@id": `${SITE}/blog/${postId}#dataset-${d.folder}`,
            name: d.name,
            description: d.description,
            url: `${SITE}/blog/${postId}`,
            sameAs: `${REPO}/tree/main/docs/research/datasets/${d.folder}`,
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
