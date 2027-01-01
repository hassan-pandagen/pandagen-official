/** Supporting guides for buyers who need more detail than the service page. */
// 4 Oct 2026: the earlier live service pages linked 30 more guides from their body
// (PageContent.tsx on origin/main). The redesign had dropped them, which cut the only
// service-page link into some of the site's busiest posts (GoHighLevel, WooCommerce
// and Shopify speed). Restored here, busiest guides first.
// 4 Oct 2026, later the same day: each list checked against its pillar's cluster in
// topical-map.ts and Search Console impressions (90 days to 3 Oct). The strongest
// missing cluster posts were added (ai-seo had 1 of its 11), lists kept to 3 to 7,
// ordered by impressions. /services/wordpress gets the WordPress speed and security
// guides, which fit a reader who wants to keep and improve a WordPress site.
// The six title-pilot pages (docs/research/seo-skill-pack-audit-2026-10-04/TITLE_PILOT.md)
// get no new links here until the pilot reads, so they are left out on purpose.
export const serviceGuides: Record<string, { title: string; href: string }[]> = {
  "website-takeover": [
    { title: "Do you own your website?", href: "/blog/do-you-own-your-website" },
    { title: "Eight checks for an AI-built website", href: "/blog/ai-built-website-checklist" },
    { title: "What each website builder lets you take with you", href: "/blog/website-portability" },
    { title: "Compare developer quotes before paying a deposit", href: "/blog/cheap-web-developer" },
  ],
  "website-accessibility": [
    { title: "Accessibility terms in plain words", href: "/blog/web-accessibility-glossary" },
    { title: "Web accessibility statistics", href: "/blog/web-accessibility-statistics-2026" },
    { title: "Does the 2027 deadline apply to your practice?", href: "/services/medical-website-design#rules" },
    { title: "Nonprofit website design", href: "/services/nonprofit-website-design" },
  ],
  "nonprofit-website-design": [
    { title: "Website accessibility testing and fixes", href: "/services/website-accessibility" },
    { title: "How much a website costs", href: "/blog/how-much-does-a-website-cost" },
    { title: "What a website costs to run each month", href: "/blog/website-monthly-running-cost" },
    { title: "Do you own your website?", href: "/blog/do-you-own-your-website" },
  ],
  "website-redesign": [
    { title: "Take over a website someone else built", href: "/services/website-takeover" },
    { title: "Website redesign cost and what moves it", href: "/blog/website-redesign-cost" },
    { title: "What a website rebuild costs", href: "/blog/website-rebuild-cost-2026" },
    { title: "What a website move means for SEO", href: "/blog/will-migrating-hurt-my-seo" },
  ],
  "nextjs-development": [
    { title: "A disclosed shortlist of Next.js agencies", href: "/blog/top-nextjs-agencies-2026" },
    { title: "Why we choose Next.js for some WordPress migrations", href: "/blog/why-we-chose-nextjs-over-wordpress-2026" },
    { title: "The Next.js and Sanity stack", href: "/blog/nextjs-sanity-stack" },
    { title: "What Payload CMS costs to run", href: "/blog/payload-cms-pricing" },
    { title: "The WordPress to Next.js migration steps", href: "/blog/how-to-migrate-wordpress-to-nextjs" },
  ],
  "website-maintenance": [
    { title: "Take over a website someone else built", href: "/services/website-takeover" },
    { title: "What a website costs to run each month", href: "/blog/website-monthly-running-cost" },
    { title: "How to fix a slow WordPress site", href: "/blog/how-to-fix-slow-wordpress" },
    { title: "WordPress plugin security", href: "/blog/wordpress-plugin-security-2026" },
    { title: "Do you own your website?", href: "/blog/do-you-own-your-website" },
  ],
  "small-business-website-design": [
    { title: "How much a website costs, line by line", href: "/blog/how-much-does-a-website-cost" },
    { title: "What a website costs to run each month", href: "/blog/website-monthly-running-cost" },
    { title: "How to check you own your website", href: "/blog/do-you-own-your-website" },
    { title: "Compare developer quotes before paying a deposit", href: "/blog/cheap-web-developer" },
  ],
  "training-business-websites": [
    { title: "Budget for the build and monthly costs", href: "/blog/how-to-budget-for-custom-software" },
    { title: "Online booking for a small business website", href: "/blog/online-booking-small-business-website" },
    { title: "Class registration software or a custom booking system", href: "/blog/class-registration-software-vs-custom-booking-system" },
    { title: "How US training schools take sign-ups and payments", href: "/blog/how-training-schools-take-signups-and-payments" },
    { title: "Connecting payments to QuickBooks: cost and limits", href: "/blog/quickbooks-api-integration" },
    { title: "Sanity vs Supabase: CMS, backend or both", href: "/blog/sanity-vs-supabase" },
    { title: "What a website and database cost each month", href: "/blog/website-monthly-running-cost" },
  ],
  "medical-website-design": [
    { title: "Website accessibility testing and fixes", href: "/services/website-accessibility" },
    { title: "Next.js and Sanity: fit, cost and tradeoffs", href: "/blog/nextjs-sanity-stack" },
    { title: "Sanity vs Supabase: CMS, backend or both", href: "/blog/sanity-vs-supabase" },
    { title: "What a website and database cost each month", href: "/blog/website-monthly-running-cost" },
  ],
  "cms-development": [
    { title: "Sanity or WordPress: test the editing tasks", href: "/blog/sanity-vs-wordpress" },
    { title: "Sanity pricing: Free, Growth and limits", href: "/blog/sanity-pricing" },
    { title: "What Payload CMS costs to run", href: "/blog/payload-cms-pricing" },
    { title: "Next.js and Sanity: fit, cost and tradeoffs", href: "/blog/nextjs-sanity-stack" },
    { title: "Sanity vs Supabase: CMS, backend or both?", href: "/blog/sanity-vs-supabase" },
    { title: "What a website costs to run each month", href: "/blog/website-monthly-running-cost" },
  ],
  "backend-development": [
    { title: "Sanity vs Supabase: CMS, backend or both?", href: "/blog/sanity-vs-supabase" },
    { title: "What a website and database cost each month", href: "/blog/website-monthly-running-cost" },
    { title: "Checks for an AI-built application", href: "/blog/ai-built-website-checklist" },
    { title: "Custom CRM or off-the-shelf: a cost test", href: "/blog/build-vs-buy-software-2026-cost-comparison" },
  ],
  wordpress: [
    { title: "Divi speed optimization: what to fix first", href: "/blog/divi-theme-slow" },
    { title: "Does Elementor hurt SEO?", href: "/blog/elementor-kills-seo" },
    { title: "WordPress plugin security in 2026", href: "/blog/wordpress-plugin-security-2026" },
    { title: "How to fix a slow WordPress site", href: "/blog/how-to-fix-slow-wordpress" },
    { title: "WordPress AI plugin security advisories", href: "/blog/wordpress-ai-security-risk-2026" },
    { title: "How website speed affects SEO", href: "/blog/how-website-speed-affects-seo" },
  ],
  "custom-engineering": [
    { title: "Custom CRM or off-the-shelf: a cost test", href: "/blog/build-vs-buy-software-2026-cost-comparison" },
    { title: "Document a workflow before automating it", href: "/blog/how-to-document-business-workflows" },
    { title: "What a QuickBooks integration costs", href: "/blog/quickbooks-api-integration" },
    { title: "Choose a content editor, backend or both", href: "/blog/sanity-vs-supabase" },
    { title: "A product catalog website with quote requests", href: "/blog/product-catalog-website-without-cart" },
    { title: "How long a custom website takes", href: "/blog/how-long-does-a-custom-website-take" },
    { title: "What a $5,000 custom website includes", href: "/blog/custom-website-5000-whats-included" },
    { title: "Checks for a website built with AI tools", href: "/blog/ai-built-website-checklist" },
    { title: "Check that you own your website", href: "/blog/do-you-own-your-website" },
  ],
  ecommerce: [
    { title: "Shopify store speed optimization that works", href: "/blog/shopify-store-speed-optimization" },
    { title: "How headless commerce works", href: "/blog/what-is-headless-commerce" },
    { title: "Shopify Stocky has shut down: what to move to", href: "/blog/shopify-stocky-sunset-date-2026" },
    { title: "Is the Dawn theme slowing your store?", href: "/blog/shopify-dawn-theme-slow" },
    { title: "Shopify or a custom website", href: "/blog/shopify-vs-custom-website" },
    { title: "Shopify sales declining? Find where orders drop off", href: "/blog/shopify-slow-losing-sales" },
    { title: "Check ad tracking against actual orders", href: "/blog/fix-meta-ad-tracking-2026" },
    { title: "What Google's Universal Commerce Protocol means for your store", href: "/blog/google-universal-commerce-protocol-what-it-means-for-your-store" },
  ],
  "landing-page-design": [
    { title: "Why Meta ad tracking misses sales", href: "/blog/fix-meta-ad-tracking-2026" },
    { title: "What the Meta Conversions API costs to set up", href: "/blog/meta-conversions-api-setup-cost" },
    { title: "Add online booking to your website", href: "/blog/online-booking-small-business-website" },
    { title: "What a website costs, by size", href: "/blog/how-much-does-a-website-cost" },
  ],
  shopify: [
    { title: "Shopify store speed optimization that works", href: "/blog/shopify-store-speed-optimization" },
    { title: "Is the Dawn theme slowing your store?", href: "/blog/shopify-dawn-theme-slow" },
    { title: "Shopify sales declining? Find where orders drop off", href: "/blog/shopify-slow-losing-sales" },
    { title: "Shopify or a custom website", href: "/blog/shopify-vs-custom-website" },
    { title: "What Google's Universal Commerce Protocol means for your store", href: "/blog/google-universal-commerce-protocol-what-it-means-for-your-store" },
  ],
  woocommerce: [
    { title: "Why WooCommerce is slow, and how to fix it", href: "/blog/woocommerce-too-slow" },
    { title: "Low WooCommerce conversion rate", href: "/blog/woocommerce-low-conversion-rate" },
    { title: "How to fix a slow WordPress site", href: "/blog/how-to-fix-slow-wordpress" },
    { title: "What affects a WooCommerce migration quote", href: "/blog/woocommerce-migration-cost" },
    { title: "WooCommerce or a custom website", href: "/blog/woocommerce-vs-custom-website" },
  ],
  wix: [
    { title: "A custom website with a Sanity editor", href: "/blog/nextjs-sanity-stack" },
    { title: "Why a Wix website is slow", href: "/blog/wix-too-slow" },
    { title: "What Wix lets you control for SEO", href: "/blog/is-wix-bad-for-seo" },
    { title: "What affects a Wix migration quote", href: "/blog/wix-migration-cost" },
    { title: "Wix or a custom website", href: "/blog/wix-vs-custom-website" },
  ],
  squarespace: [
    { title: "A custom website with a Sanity editor", href: "/blog/nextjs-sanity-stack" },
    { title: "Why a Squarespace site is slow", href: "/blog/squarespace-too-slow" },
    { title: "Is Squarespace bad for SEO?", href: "/blog/is-squarespace-bad-for-seo" },
    { title: "What affects a Squarespace migration quote", href: "/blog/squarespace-migration-cost" },
    { title: "Squarespace or a custom website", href: "/blog/squarespace-vs-custom-website" },
  ],
  webflow: [
    { title: "Webflow User Accounts ended: what to do now", href: "/blog/webflow-user-accounts-sunset-date-2026" },
    { title: "What Webflow costs each month and year", href: "/blog/webflow-true-cost" },
    { title: "What affects a Webflow migration quote", href: "/blog/webflow-migration-cost" },
    { title: "Leaving Webflow: stay, optimize or migrate", href: "/blog/leaving-webflow-2026" },
    { title: "Webflow or a custom website", href: "/blog/webflow-vs-custom-website" },
  ],
  gohighlevel: [
    { title: "Why a GoHighLevel site is slow, and how to fix it", href: "/blog/gohighlevel-website-speed" },
    { title: "The best website builder for GoHighLevel agencies", href: "/blog/best-website-builder-for-gohighlevel-agencies" },
    { title: "Keep GoHighLevel while replacing the website", href: "/blog/gohighlevel-keep-crm-replace-website" },
    { title: "GoHighLevel or WordPress for your website", href: "/blog/gohighlevel-vs-wordpress" },
    { title: "Core Web Vitals explained for business owners", href: "/blog/core-web-vitals-explained" },
  ],
  "ai-seo": [
    { title: "Every confirmed Google algorithm update", href: "/blog/google-algorithm-updates" },
    { title: "AI-built site not showing on Google?", href: "/blog/lovable-site-not-showing-on-google" },
    { title: "Search and AI terms explained", href: "/blog/aeo-web-performance-glossary" },
    { title: "Why a competitor outranks you", href: "/blog/why-competitor-outranks-you" },
    { title: "Lighthouse Agentic Browsing score: 0 of 3 explained", href: "/blog/agentic-browsing-pagespeed-score" },
    { title: "What tracking AI search visibility showed us", href: "/blog/ai-search-visibility-tracking" },
    { title: "What llms.txt is, and who reads it", href: "/blog/what-is-llms-txt" },
  ],
};
