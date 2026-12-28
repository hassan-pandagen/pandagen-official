import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { FileSearch } from "@/components/ui/EditorialIcons";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogList, BlogQuote, BlogText, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import { spec, asOf, amount } from "@/data/spec-facts";
import AppBillCalculator from "@/components/blog/AppBillCalculator";
import pricing from "@/data/shopify-app-pricing.json";
import { EXAMPLE_INPUTS, EXAMPLE_SELECTION, priceApp, type App } from "@/lib/app-bill/appBill";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const QuoteModalButton = dynamicImport(() => import("@/components/ui/QuoteModalButton"));

const postId = "shopify-app-costs-real-monthly-bill";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "Shopify App Costs 2026: Prices and App Bill Calculator";
const description =
    "Prices for 15 common Shopify apps, checked December 5, 2026, a calculator that totals your app bill, mobile app builder costs and what uninstalling cancels.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "Shopify app costs 2026",
        "Shopify app bill audit",
        "Shopify app subscriptions",
        "reduce Shopify app costs",
        "Shopify app performance",
        "Shopify mobile app pricing",
        "Shopify app cost calculator",
        "Shopify app development cost",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-03-19",
        modifiedTime: "2026-12-23T00:00:00-06:00",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/shopify-app-costs-real-monthly-bill")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    {
        name: "Shopify pricing and plans",
        url: "https://www.shopify.com/pricing",
    },
    {
        name: "Shopify: uninstalling apps",
        url: "https://help.shopify.com/en/manual/apps/uninstalling-apps",
    },
    {
        name: "Shopify: app charges on bills",
        url: "https://help.shopify.com/en/manual/your-account/manage-billing/your-invoice/apps",
    },
    {
        name: "Shopify App Pricing (developer docs)",
        url: "https://shopify.dev/docs/apps/launch/billing/shopify-app-pricing",
    },
    {
        name: "Shopify: about billing for your app (developer docs)",
        url: "https://shopify.dev/docs/apps/launch/billing",
    },
    {
        name: "Shopify: managing apps and app spending limits",
        url: "https://help.shopify.com/en/manual/apps/managing-apps",
    },
    {
        name: "Shopify: overview of web performance",
        url: "https://help.shopify.com/en/manual/online-store/web-performance/overview",
    },
    {
        name: "Shopify: web performance reports",
        url: "https://help.shopify.com/en/manual/online-store/web-performance/web-performance-reports",
    },
    { name: "Shopify: app distribution methods (developer docs)", url: "https://shopify.dev/docs/apps/launch/distribution" },
    { name: "Shopify: revenue share for app developers (developer docs)", url: "https://shopify.dev/docs/apps/launch/distribution/revenue-share" },
    { name: "Shopney pricing", url: "https://shopney.co/pricing" },
    { name: "Tapcart pricing", url: "https://www.tapcart.com/pricing" },
    { name: "Appmaker pricing", url: "https://appmaker.xyz/pricing" },
    { name: "Apple Developer Program", url: "https://developer.apple.com/programs/" },
    { name: "Google Play Console: register a developer account", url: "https://support.google.com/googleplay/android-developer/answer/6112435" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            description,
            datePublished: "2026-03-19",
            dateModified: "2026-12-23T00:00:00-06:00",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["Shopify app billing", "Ecommerce cost auditing", "SaaS subscription reconciliation", "Core Web Vitals", "Shopify to Next.js migration"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            image: ogImageUrlForPath(`/blog/${postId}`),
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Shopify",
            wordCount: 3000,
            timeRequired: "PT11M",
            about: [
                { "@type": "Thing", name: "Shopify app costs" },
                { "@type": "Thing", name: "Software subscription auditing" },
                { "@type": "Thing", name: "Shopify", sameAs: ["https://en.wikipedia.org/wiki/Shopify", "https://www.shopify.com"] },
                { "@type": "Thing", name: "Core Web Vitals" },
            ],
            inLanguage: "en-US",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: sources.map((source) => ({ "@type": "CreativeWork", ...source })),
        },
        {
            "@type": "WebPage",
            "@id": `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            primaryImageOfPage: { "@type": "ImageObject", url: ogImageUrlForPath(`/blog/${postId}`) },
            breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` },
            datePublished: "2026-03-19",
            dateModified: "2026-12-23T00:00:00-06:00",
            inLanguage: "en-US",
        },
        {
            // 5 Dec 2026 (tothbot, Steve Toth's schema SOP): the calculator as a free web tool. No rating
            // markup: we have none, and Google's Software App rich result needs one, so expect no rich result.
            "@type": "WebApplication",
            "@id": `${canonicalUrl}#app-bill-calculator`,
            name: "Shopify app bill calculator",
            description:
                "A free calculator that totals a Shopify store's monthly app bill from each app's published plan prices, including usage charges such as subscription transaction fees, extra support tickets, order blocks and per-message rates. Prices checked December 5, 2026.",
            url: `${canonicalUrl}#app-bill-calculator`,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web browser",
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            featureList:
                "Plan prices for 15 Shopify apps, usage and overage charges, Shopify's third-party gateway fee, yearly billing where published, warnings when a plan is outgrown or a price is a starting price",
            provider: { "@id": "https://www.pandacodegen.com/#organization" },
            isPartOf: { "@id": `${canonicalUrl}#webpage` },
        },
        {
            "@type": "FAQPage",
            "@id": `${canonicalUrl}#faq`,
            mainEntity: postFAQs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
        },
    ],
};

const sourceLinkClass =
    "font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac";

// Worked example (illustrative store, not a customer). The store's numbers are invented and
// live here; every price comes from the "amounts" of its spec-facts.json entry, so a price
// change there moves the totals too.
// 5 Dec 2026: the example is priced by the calculator's engine (src/lib/app-bill), so the
// table below and the calculator's opening total can't disagree.
const PRICING_APPS = pricing.apps as unknown as App[];
const exampleRow = (id: string) => {
    const app = PRICING_APPS.find((a) => a.id === id);
    if (!app) throw new Error(`No calculator app "${id}"`);
    const r = priceApp(app, EXAMPLE_SELECTION[id]?.plan, EXAMPLE_INPUTS);
    if (r.monthly === null) throw new Error(`Example app "${id}" has no price`);
    return { ...r, monthly: r.monthly };
};
const STORE = { sales: EXAMPLE_INPUTS.sales, renewals: EXAMPLE_INPUTS.renewalRevenue, renewalOrders: EXAMPLE_INPUTS.renewalOrders };
const RECHARGE = "shopify-app-price-recharge";
const RECHARGE_EXAMPLE = exampleRow("recharge");
const RECHARGE_VARIABLE = RECHARGE_EXAMPLE.variable;
const RECHARGE_TOTAL = RECHARGE_EXAMPLE.monthly;
const GORGIAS_TICKETS = amount("shopify-app-price-gorgias", "starterTickets");
const THIRD_PARTY_FEE_BASIC = amount("shopify-third-party-payment-fee", "basicPercent");
const money = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
const APP_BILL_EXAMPLE = [
    { app: "Klaviyo Email", how: `Email plan for 251 to 500 profiles; the store has ${EXAMPLE_INPUTS.profiles}`, monthly: exampleRow("klaviyo-email").monthly },
    { app: "Judge.me Awesome", how: "Flat monthly plan", monthly: exampleRow("judgeme").monthly },
    { app: "Smile Essential", how: `Loyalty plan for up to 500 monthly orders; the store has ${EXAMPLE_INPUTS.orders}`, monthly: exampleRow("smile").monthly },
    { app: "Gorgias Starter", how: `Flat fee with ${GORGIAS_TICKETS} tickets a month included; the store has ${EXAMPLE_INPUTS.tickets}`, monthly: exampleRow("gorgias").monthly },
    { app: `Vitals ${exampleRow("vitals").plan.name}`, how: `Vitals sets the plan from your orders: Growth covers 201 to 1,000 a month; the store has ${EXAMPLE_INPUTS.orders}`, monthly: exampleRow("vitals").monthly },
    { app: "Recharge Starter", how: RECHARGE_EXAMPLE.lines.join("; "), monthly: RECHARGE_TOTAL },
];
const APP_BILL_MONTHLY = APP_BILL_EXAMPLE.reduce((sum, row) => sum + row.monthly, 0);
// 5 Dec 2026: building an app. Prices live in spec-facts.json, read from each company's page.
const SHOPNEY_ENTRY = amount("shopify-mobile-app-price-shopney", "silver");
const APPMAKER_ENTRY = amount("shopify-mobile-app-price-appmaker", "growth");
const APPLE_YEAR = amount("apple-developer-program-fee", "annual");
const GOOGLE_ONCE = amount("google-play-developer-fee", "registration");
const APP_STORE_REGISTRATION = amount("shopify-app-store-developer-fees", "registration");
const BUILD_ROUTES = [
    { route: "Mobile app: Shopney", id: "shopify-mobile-app-price-shopney", link: "Shopney pricing", url: "https://shopney.co/pricing" },
    { route: "Mobile app: Tapcart", id: "shopify-mobile-app-price-tapcart", link: "Tapcart pricing", url: "https://www.tapcart.com/pricing" },
    { route: "Mobile app: Appmaker", id: "shopify-mobile-app-price-appmaker", link: "Appmaker pricing", url: "https://appmaker.xyz/pricing" },
    { route: "Any iOS app", id: "apple-developer-program-fee", link: "Apple Developer Program", url: "https://developer.apple.com/programs/" },
    { route: "Any Android app", id: "google-play-developer-fee", link: "Google Play Console help", url: "https://support.google.com/googleplay/android-developer/answer/6112435" },
    { route: "Public app on the Shopify App Store", id: "shopify-app-store-developer-fees", link: "Shopify revenue share docs", url: "https://shopify.dev/docs/apps/launch/distribution/revenue-share" },
];
const usd = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function ShopifyAppCostsPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "Shopify app costs")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Shopify operations</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Shopify App Costs in 2026: <span className="italic text-cognac">Audit the Real Bill</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            Most Shopify apps we checked start between $0 and about $150 a month each. Your real bill is usually higher than those prices added up, because many apps also charge for usage and some bill you outside Shopify. Published entry prices include Gorgias Starter $10, Judge.me Awesome $15, Smile Essential $15, Okendo Essential $19, PageFly
                            Builder $24, Vitals Starter $29.99, Loox Convert $49.99, and Recharge Starter $149 plus
                            1.5% and 20&cent; per transaction.
                        </p>
                        <p className="text-lg leading-relaxed text-stone-600">
                            Every figure comes from the vendor&apos;s own Shopify App
                            Store listing or pricing page, last checked December 5, 2026, and each is linked in the table below.
                            To total your own stack, use the{" "}
                            <a href="#app-bill-calculator" className={sourceLinkClass}>app bill calculator</a>.
                        </p>
                        <p className="mt-3 leading-relaxed text-stone-600">
                            A mobile app for your store costs more: the builders we checked start at {money(SHOPNEY_ENTRY)} to {money(APPMAKER_ENTRY)} a month. See{" "}
                            <a href="#build-an-app" className={sourceLinkClass}>mobile app and development costs</a>.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            App prices rechecked October 4 and December 5, 2026; Shopify&apos;s billing pages October 4, 2026. Mobile app builder prices and Shopify&apos;s developer fees read December 5, 2026.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="shopify-app-costs-real-monthly-bill" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="shopify-app-costs-real-monthly-bill" published="2026-03-19" readTime="11 min read" />

                    <BlogHeader id="quick-answers">Quick answers</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>How does Shopify app billing work?</strong> Most app charges are added to your Shopify bill. Each app has its own 30-day cycle, and some vendors bill you separately. <a href="#how-app-pricing-works" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">See how app pricing works</a>.</li>
                        <li><strong>What does a subscription app cost?</strong> Recharge Starter is $149 a month plus 1.5% and 20&cent; per transaction. Bold Launch is $24.99 a month plus 2%.</li>
                        <li><strong>What does a mobile app for my store cost?</strong> Builders&apos; entry plans run from $149 to $999 a month, plus $99 a year to Apple and $25 once to Google. <a href="#build-an-app" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">See mobile app and development costs</a>.</li>
                        <li><strong>Does uninstalling an app stop the charges?</strong> For apps billed through Shopify, yes, though you may still pay for the current cycle. If an app bills you directly, cancel it with the vendor. <a href="#cut-your-app-bill" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">See how to cut the bill</a>.</li>
                    </ul>

                    <BlogHeader id="published-prices">Shopify app prices, checked {asOf("shopify-app-price-klaviyo")}</BlogHeader>
                    <BlogText>
                        An expensive bill is rarely one expensive app. It usually comes from several apps added one at a time. These are the published prices of 15 apps many stores run, taken from each vendor&apos;s own App Store listing or pricing page. If an app bills you outside Shopify, you also have to cancel it with that vendor.
                    </BlogText>
                    <BlogText>
                        Prices move. Between October 4 and December 5, 2026, Recharge Starter rose from $99 plus 1.49% and 19&cent; to $149 plus 1.5% and 20&cent; per transaction, and Vitals replaced its single plan with plans set by order count. We log changes like these in our <Link href="/blog/saas-price-increases-2026-tracker" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">list of software price changes</Link>.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Shopify app prices">
                        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Category</th><th className="p-4">App</th><th className="p-4">Published price and the month we last checked it</th><th className="p-4">Source</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">Email and SMS</th><td className="p-4">Klaviyo</td><td className="p-4">{spec("shopify-app-price-klaviyo").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-klaviyo")}</span></td><td className="p-4"><a href="https://apps.shopify.com/klaviyo-email-marketing" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>App Store listing</a></td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">SMS</th><td className="p-4">Postscript</td><td className="p-4">{spec("shopify-app-price-postscript").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-postscript")}</span></td><td className="p-4"><a href="https://apps.shopify.com/postscript-sms-marketing" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>App Store listing</a></td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Email and SMS</th><td className="p-4">Attentive</td><td className="p-4">{spec("shopify-app-price-attentive").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-attentive")}</span></td><td className="p-4"><a href="https://apps.shopify.com/attentive" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>App Store listing</a></td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Reviews</th><td className="p-4">Judge.me</td><td className="p-4">{spec("shopify-app-price-judgeme").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-judgeme")}</span></td><td className="p-4"><a href="https://apps.shopify.com/judgeme" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>App Store listing</a></td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Reviews</th><td className="p-4">Loox</td><td className="p-4">{spec("shopify-app-price-loox").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-loox")}</span></td><td className="p-4"><a href="https://apps.shopify.com/loox" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>App Store listing</a></td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Reviews</th><td className="p-4">Yotpo</td><td className="p-4">{spec("shopify-app-price-yotpo").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-yotpo")}</span></td><td className="p-4"><a href="https://apps.shopify.com/yotpo-social-reviews" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>App Store listing</a></td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Reviews</th><td className="p-4">Okendo</td><td className="p-4">{spec("shopify-app-price-okendo").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-okendo")}</span></td><td className="p-4"><a href="https://okendo.io/pricing/" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>Okendo pricing</a> and <a href="https://apps.shopify.com/okendo-reviews" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>App Store listing</a></td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Subscriptions</th><td className="p-4">Recharge</td><td className="p-4">{spec("shopify-app-price-recharge").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-recharge")}</span></td><td className="p-4"><a href="https://getrecharge.com/pricing/" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>Recharge pricing</a></td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Subscriptions</th><td className="p-4">Bold Subscriptions</td><td className="p-4">{spec("shopify-app-price-bold-subscriptions").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-bold-subscriptions")}</span></td><td className="p-4"><a href="https://apps.shopify.com/bold-subscriptions" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>App Store listing</a></td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Helpdesk</th><td className="p-4">Gorgias</td><td className="p-4">{spec("shopify-app-price-gorgias").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-gorgias")}</span></td><td className="p-4"><a href="https://apps.shopify.com/helpdesk" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>App Store listing</a></td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Helpdesk</th><td className="p-4">Tidio</td><td className="p-4">{spec("shopify-app-price-tidio").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-tidio")}</span></td><td className="p-4"><a href="https://www.tidio.com/pricing/" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>Tidio pricing</a></td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Loyalty</th><td className="p-4">Smile</td><td className="p-4">{spec("shopify-app-price-smile").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-smile")}</span></td><td className="p-4"><a href="https://smile.io/pricing" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>Smile pricing</a></td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Page building</th><td className="p-4">PageFly</td><td className="p-4">{spec("shopify-app-price-pagefly").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-pagefly")}</span></td><td className="p-4"><a href="https://pagefly.io/pages/pricing" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>PageFly pricing</a></td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Page building</th><td className="p-4">Shogun</td><td className="p-4">{spec("shopify-app-price-shogun").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-shogun")}</span></td><td className="p-4"><a href="https://getshogun.com/pricing" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>Shogun pricing</a></td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Theme extensions</th><td className="p-4">Vitals</td><td className="p-4">{spec("shopify-app-price-vitals").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-vitals")}</span></td><td className="p-4"><a href="https://apps.shopify.com/vitals" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>App Store listing</a></td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        <strong>Some apps charge more as you grow.</strong> A plan that fits in January can be the wrong one by November if the price follows your email list, orders or messages.
                    </BlogText>
                    <BlogText>
                        <strong>Subscription apps usually charge twice.</strong> Recharge Starter is $149 a month plus 1.5% and 20&cent; per transaction, and Bold Launch is $24.99 a month plus 2%. Work out the percentage on your own subscription sales before you compare either with a flat fee.
                    </BlogText>
                    {/* 19 Oct 2026: an illustrative bill built from the published prices above, so a
                        reader can see how fixed fees, percentages and per-transaction charges add up.
                        The inputs are invented and labelled as such; the prices are the table's. If a
                        price changes, update its value and its "amounts" together; spec_freshness fails
                        if they disagree. */}
                    <BlogHeader id="worked-example">A worked example: one small store&apos;s monthly app bill</BlogHeader>
                    <InsightBox variant="info" label="Illustrative, not a real store">
                        An invented store doing {money(STORE.sales)} a month in sales across 300 orders, with 450 email
                        subscribers and {money(STORE.renewals)} of that in subscription renewals across {STORE.renewalOrders} orders. It uses
                        Shopify Payments and stays inside each plan&apos;s included allowance. Prices are the published
                        ones in the table above, checked {asOf("shopify-app-price-recharge")}.
                    </InsightBox>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: A worked example: one small store's monthly app bill">
                        <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">App and plan</th><th className="p-4">How the charge is worked out</th><th className="p-4">Monthly cost</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                {APP_BILL_EXAMPLE.map((row) => (
                                    <tr key={row.app}><th scope="row" className="row-head p-4 font-bold">{row.app}</th><td className="p-4">{row.how}</td><td className="p-4">{usd(row.monthly)}</td></tr>
                                ))}
                                <tr className="bg-stone-50 font-bold text-charcoal"><th scope="row" className="row-head p-4 font-bold">Total</th><td className="p-4">{usd(APP_BILL_MONTHLY)} a month is {usd(APP_BILL_MONTHLY * 12)} a year</td><td className="p-4">{usd(APP_BILL_MONTHLY)}</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        The subscription app is the largest line, and much of it is
                        the percentage: {usd(RECHARGE_VARIABLE)} of Recharge&apos;s {usd(RECHARGE_TOTAL)} comes from the {amount(RECHARGE, "starterPercent")}% and {Math.round(amount(RECHARGE, "starterPerTransaction") * 100)}&cent; per renewal, so that line grows every time subscription sales do while the others
                        stay flat.
                    </BlogText>
                    <BlogText>
                        The table leaves out the Shopify plan itself, so add that too. Basic is <strong>{spec("shopify-plan-basic").value}</strong> at the US price. Want a second pair of eyes on yours? <Link href="/contact" className={sourceLinkClass}>Send us your app list</Link> and we&apos;ll tell you what to cut.
                    </BlogText>
                    <BlogText>
                        Because this store uses Shopify Payments, Shopify charges it no additional
                        third-party transaction fee. Card processing fees still apply either way. Run the same store on a
                        third-party gateway on the Basic plan and Shopify adds {THIRD_PARTY_FEE_BASIC}% of {money(STORE.sales)}, another {usd(STORE.sales * THIRD_PARTY_FEE_BASIC / 100)} a month, before the gateway&apos;s own fee.
                    </BlogText>
                    {/* 5 Dec 2026: the linkable asset tothbot suggested. Same engine and prices as the worked example. */}
                    <BlogHeader id="app-bill-calculator">Shopify app bill calculator</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Pick the apps you run, enter your monthly orders, email list, support tickets, text messages and
                            subscription revenue, and the calculator adds up each plan&apos;s published price, including the
                            usage charges: Recharge&apos;s percentage and per-transaction fee, Gorgias&apos;s extra tickets,
                            Smile&apos;s and Loox&apos;s order blocks, and Postscript&apos;s per-message rates. It opens on the
                            example store above, so it starts at the same {usd(APP_BILL_MONTHLY)} a month.
                        </BlogText>
                    </div>
                    <AppBillCalculator />
                    <BlogText>
                        It flags three things instead of guessing. A plan your volume has outgrown shows the next
                        published plan that fits. A plan sold at a starting price, such as Yotpo&apos;s or PageFly
                        Builder, is marked, because the vendor doesn&apos;t publish the price for each size. Attentive and the largest
                        Klaviyo, Okendo and Vitals tiers have no published price, so they stay out of the total until you
                        type in what you pay.
                    </BlogText>
                    <BlogText>
                        Then compare the result with your real Shopify bill.
                    </BlogText>


                    <BlogHeader id="what-shopify-takes">How much does Shopify take from a $100 sale?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            With Shopify Payments, you pay the published card rate for your country and plan and <strong>no additional transaction fee</strong>. With another gateway, Shopify adds $2.00, $1.00, $0.60 or $0.20 on a $100 sale, depending on your plan. Shopify calls this the third-party payment provider fee, and it comes <em>on top of</em> whatever the gateway takes. Read from{" "}
                            <a href="https://www.shopify.com/pricing" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>Shopify&apos;s pricing page</a>{" "}
                            in {asOf("shopify-third-party-payment-fee")}, that fee is {spec("shopify-third-party-payment-fee").value}. That page geo-redirects, so read the box below before you use
                            these numbers.
                        </BlogText>
                    </div>
                    <BlogText>
                        These are two separate fees. The card rate pays for processing the card. The third-party fee
                        is what Shopify charges when you don&apos;t use its own processor, and you can avoid it by
                        switching to Shopify Payments where it&apos;s offered. On Basic that is 2% of every order, which
                        can be a large cost next to your apps, so check it when you check the app bill.
                    </BlogText>
                    <InsightBox variant="warning" label="Don't trust a card rate you read in an article, including this one">
                        Shopify quotes card processing rates per country, and shopify.com/pricing geo-redirects. In our August 2, 2026 test from outside the US, the request landed on a regional pricing page where the card-rate
                        rows are <strong>absent entirely</strong>, because Shopify Payments isn&apos;t offered in that
                        market. A US rate copied into a blog post can describe a product you can&apos;t buy. Open your own
                        country&apos;s Shopify pricing page, or the Payments section of your admin, and read the rate that
                        applies to your store and plan.
                    </InsightBox>

                    {/* 5 Dec 2026: what building an app costs. Search Console, 6 Sep to 5 Dec 2026: 523 of the
                        page's 1,021 query impressions asked about building an app or a mobile app ("shopify
                        mobile app pricing" alone 263), which the page didn't answer. Every price is in
                        spec-facts.json, read from the company's own page. PandaCodeGen doesn't sell custom
                        Shopify apps or store mobile apps, so this section quotes no price of ours. */}
                    <BlogHeader id="build-an-app">Shopify mobile app pricing and development cost</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            This section covers a branded app for your own shoppers and custom apps for your store, not Shopify&apos;s own admin app. A mobile app for your store, made with a builder
                            such as Shopney, Tapcart or Appmaker, costs {money(SHOPNEY_ENTRY)} to {money(APPMAKER_ENTRY)} a month on each
                            builder&apos;s entry plan, plus {money(APPLE_YEAR)} a year to Apple and {money(GOOGLE_ONCE)} once to Google Play.
                        </BlogText>
                        <BlogText>
                            A
                            custom app for your own store doesn&apos;t need Shopify&apos;s App Store registration, so what you
                            pay is the development. An app you sell to other stores costs {money(APP_STORE_REGISTRATION)} once to register,
                            and you keep all of your first $1,000,000 in app revenue.
                        </BlogText>
                    </div>
                    <h3 className="mt-8 mb-3 text-xl font-bold text-charcoal">Shopify mobile app builder pricing and store fees</h3>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Shopify mobile app builder pricing and store fees">
                        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Route</th><th className="p-4">Published price or fee, and when we read it</th><th className="p-4">Source</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                {BUILD_ROUTES.map((row) => (
                                    <tr key={row.route}><th scope="row" className="row-head p-4 font-bold">{row.route}</th><td className="p-4">{spec(row.id).value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf(row.id)}</span></td><td className="p-4"><a href={row.url} target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>{row.link}</a></td></tr>
                                ))}
                                <tr><th scope="row" className="row-head p-4 font-bold">Custom app for one store</th><td className="p-4">No App Store registration needed. The app can&apos;t charge you through Shopify&apos;s app billing, so you pay the developer directly.<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-store-developer-fees")}</span></td><td className="p-4"><a href="https://shopify.dev/docs/apps/launch/distribution" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>Shopify distribution docs</a></td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Turn the builder prices into yearly figures before you compare them with anything else.
                        Shopney&apos;s entry plan is {money(SHOPNEY_ENTRY * 12)} a year billed monthly, and Appmaker&apos;s is {money(APPMAKER_ENTRY * 12)} a year before its {amount("shopify-mobile-app-price-appmaker", "growthPercent")}% of in-app sales. Either one is on top of your
                        Shopify plan and your other apps.
                    </BlogText>
                    <h3 className="mt-8 mb-3 text-xl font-bold text-charcoal">What a custom Shopify app costs</h3>
                    <BlogText>
                        A custom app is built for one store, or for several stores in the same Shopify Plus organization. It needs no App Store registration, and <a href="https://shopify.dev/docs/apps/launch/distribution" target="_blank" rel="noopener noreferrer" className="text-cognac underline">it can&apos;t charge you through Shopify</a>, so you pay the developer directly. There&apos;s no published price to compare, because the quote depends on:
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>What the app has to do.</strong> One automatic task is a much smaller job than an app with its own screens, users and reports.</li>
                        <li><strong>What it connects to.</strong> Each outside system, such as stock, accounting or shipping software, adds work and testing.</li>
                        <li><strong>Where it runs.</strong> The app may need its own hosting and database, which is a monthly bill.</li>
                        <li><strong>Who looks after it.</strong> Shopify <a href="https://shopify.dev/docs/api/usage/versioning" target="_blank" rel="noopener noreferrer" className="text-cognac underline">releases a new API version every three months</a> and supports each one for at least 12 months, so the app needs updating after launch.</li>
                    </ul>
                    <BlogText>
                        Check the App Store before you ask for a quote. Stock, accounting and CRM connections are already listed there. <a href="https://www.reddit.com/r/shopify/comments/1r857c6/app_fatigue_im_tired/o62wfef/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">One merchant on Reddit</a> put it this way: developers sometimes quoted $5,000 or more for a job an app did for $15 a month, which takes about 28 years to pay back.
                    </BlogText>


                    <BlogHeader id="charge-types">The four types of app charge on your bill</BlogHeader>
                    <BlogText>
                        Shopify <a href="https://help.shopify.com/en/manual/your-account/manage-billing/your-invoice/apps" target="_blank" rel="noopener noreferrer" className="text-cognac underline">lists app charges in four groups</a>:
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>Subscription charges:</strong> the regular fee for an app.</li>
                        <li><strong>Usage charges:</strong> they change with how much you use the app, such as texts sent or orders handled.</li>
                        <li><strong>One-time purchases:</strong> a single payment for a service or feature.</li>
                        <li><strong>Application credits:</strong> credit you can spend on future app charges, usually given after you move to a cheaper plan.</li>
                    </ul>
                    <BlogText>
                        Your Shopify plan is on the same bill, and it isn&apos;t an app. If a familiar bill changes and you haven&apos;t installed anything, check whether you switched between monthly and yearly billing, or whether a trial or discount ended.
                    </BlogText>
                    <BlogText>
                        Some apps with usage charges let you set a spending limit. If yours does, you&apos;ll see it under <strong>Settings, then Apps</strong>, in the app&apos;s billing section. You can raise the limit yourself, but <a href="https://help.shopify.com/en/manual/apps/managing-apps#increase-app-spending-limits" target="_blank" rel="noopener noreferrer" className="text-cognac underline">you have to ask the app&apos;s developer to lower it</a>. Some newer apps <a href="https://shopify.dev/docs/apps/launch/billing/shopify-app-pricing" target="_blank" rel="noopener noreferrer" className="text-cognac underline">can&apos;t set a cap</a> at the moment, so check their usage during the month.
                    </BlogText>

                    <h3 id="how-app-pricing-works" className="mt-10 mb-4 text-2xl font-bold text-charcoal">How Shopify app pricing works</h3>
                    <div data-speakable="true">
                        <BlogText>
                            Shopify apps charge in one of six ways: a free plan, a flat monthly or yearly fee, usage-based
                            pricing, a flat fee plus usage, a fee plus a share of each transaction, or a one-time purchase.
                            Shopify requires App Store apps to use its billing, so app charges normally land on your Shopify invoice. Some vendors also bill you directly for services of their own, such as text messages.
                        </BlogText>
                        <BlogText>
                            Each
                            app bills on its own 30-day cycle, so one app&apos;s charges can land on two of your Shopify bills.
                            Browsing the App Store is free and many apps are free to install. What you pay depends on the
                            plan you approve in each app.
                        </BlogText>
                    </div>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: How Shopify app pricing works">
                        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Pricing model</th><th className="p-4">How it&apos;s billed</th><th className="p-4">Example, checked October 4 or December 5, 2026</th><th className="p-4">What to check</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">Free plan</th><td className="p-4">Nothing, up to a limit</td><td className="p-4">Judge.me Forever Free; Klaviyo free to 250 email contacts</td><td className="p-4">The limit that moves you onto a paid tier</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Flat recurring fee</th><td className="p-4">Fixed charge every 30 days, or yearly at a discount</td><td className="p-4">Shogun Build $39/mo, or $31/mo billed yearly</td><td className="p-4">Whether you&apos;re on monthly or annual billing</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Usage-based</th><td className="p-4">Rises with how much you use the app</td><td className="p-4">Postscript Starter: $49/mo minimum spend, then $0.009 per SMS</td><td className="p-4">The spending limit and current usage in Settings, then Apps</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Flat fee plus usage</th><td className="p-4">Both, on the same bill</td><td className="p-4">Loox Convert $49.99/mo with 300 orders, then $50 per extra 300</td><td className="p-4">How close your volume runs to the next band</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Monthly fee plus a cut of each sale</th><td className="p-4">Platform fee plus a percentage of what the app processes</td><td className="p-4">Recharge Starter $149/mo plus 1.5% and 20&cent;; Bold Launch $24.99/mo plus 2%</td><td className="p-4">The percentage against your own subscription revenue</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">One-time purchase</th><td className="p-4">A single charge on its own invoice, not your regular bill</td><td className="p-4">A one-off service such as moving data between platforms</td><td className="p-4">The separate invoice</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Billed outside Shopify</th><td className="p-4">Charged by the vendor directly, never on the Shopify bill</td><td className="p-4">Attentive, Klaviyo, Yotpo and Recharge listings say charges may be billed separately</td><td className="p-4">Card statements and the vendor&apos;s own account</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        A few billing rules from{" "}
                        <a href="https://help.shopify.com/en/manual/your-account/manage-billing/your-invoice/apps" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>Shopify&apos;s app charges guide</a>{" "}
                        explain most of the surprises, read October 4, 2026:
                    </BlogText>
                    <BlogList
                        items={[
                            "An app can have only one active recurring charge, so changing plans means approving a new charge that replaces the old one.",
                            "Upgrading mid-cycle is prorated. Shopify's own example: on a $5 plan, upgrading to a $15 plan on day 15 of 30 costs $5 + ($15 - $5) x 15/30 = $10 for that cycle.",
                            "Downgrading mid-cycle earns an application credit for the difference, which you can spend on future app charges.",
                            "Charges start when you approve the plan, so uninstalling a few days after installing can still leave a charge on your next bill.",
                            "Refunds for app charges are the app developer's decision, even when the charge appears on your Shopify bill. Shopify says it can't guarantee them.",
                            "Free trials are set per plan. On October 4, 2026 the listings in our table showed trials from 7 days (Gorgias, Vitals, Tidio) to 60 days (Recharge Starter), and every App Store listing we checked said its charges are billed in USD.",
                        ]}
                    />



                    <BlogHeader id="cut-your-app-bill">How to reduce your Shopify app bill</BlogHeader>
                    <BlogText>
                        Work from what you were charged, because older, yearly or discounted plans often differ from the prices listed today.
                    </BlogText>
                    <BlogText>
                        <strong>1. List every charge.</strong> Go through 12 months of Shopify bills and card statements. For each app, write down the plan, the monthly cost, anything charged on usage, the renewal date, who uses it and who approved it.
                    </BlogText>
                    <BlogText>
                        <strong>2. Look for charges outside Shopify.</strong> Some vendors bill your card directly, so those charges <a href="https://help.shopify.com/en/manual/your-account/manage-billing/your-invoice/apps" target="_blank" rel="noopener noreferrer" className="text-cognac underline">never appear on your Shopify bill</a>. Search your email for receipts too.
                    </BlogText>
                    <BlogText>
                        <strong>3. Look for overlap.</strong> Check whether your theme, your Shopify plan or another app already does the same job. If it does, you&apos;re paying twice.
                    </BlogText>
                    <BlogText>
                        <strong>4. Check the plan size.</strong> If you use far less than the plan allows, look at the next plan down and at what it leaves out.
                    </BlogText>
                    <BlogText>
                        <strong>5. Check what the app does to your speed.</strong> An app can load its code on every page, even when customers see it on only one. Compare a page with the app on and off in a copy of your theme, and watch the real-visitor numbers in Shopify&apos;s <a href="https://help.shopify.com/en/manual/online-store/web-performance/web-performance-reports" target="_blank" rel="noopener noreferrer" className="text-cognac underline">web performance reports</a>. Our <Link href="/blog/shopify-store-speed-optimization" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Shopify speed guide</Link> covers the fixes.
                    </BlogText>
                    <BlogText>
                        <strong>6. Check what it changes on your product pages.</strong> Shopify says AI shopping channels get your product data <a href="https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/products" target="_blank" rel="noopener noreferrer" className="text-cognac underline">mainly from Shopify Catalog</a>, and AI crawlers may also read your pages (read December 23, 2026). If an app shows a price, bundle or size that isn&apos;t in Shopify, the two can disagree.
                    </BlogText>
                    <BlogText>
                        Then decide what to do with each app:
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: How to reduce your Shopify app bill">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Decision</th><th scope="col" className="p-4">When it fits</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Keep</th><td className="p-4 align-top">You use it, you need it and the price is fair</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Move to a smaller plan</th><td className="p-4 align-top">Your real use fits the smaller plan, including your busy months</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Merge</th><td className="p-4 align-top">One app you already pay for can do both jobs</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Replace</th><td className="p-4 align-top">You&apos;ve tested a cheaper app and it does everything you need</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Build your own</th><td className="p-4 align-top">The need is steady, and building plus upkeep costs less over the years you&apos;ll use it</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        A cheaper app that drops something your team relies on isn&apos;t a saving. For any tool you&apos;re thinking of building yourself, use our <Link href="/blog/build-vs-buy-software-2026-cost-comparison" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">build or buy cost comparison</Link>.
                    </BlogText>
                    <h3 className="mt-8 mb-3 text-xl font-bold text-charcoal">How to remove an app without breaking your store</h3>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Read the vendor&apos;s uninstall instructions.</li>
                        <li>Export the data you need, such as reviews, subscribers or loyalty points.</li>
                        <li>Note any code the app added to your theme.</li>
                        <li>Cancel with the vendor directly if it bills you outside Shopify.</li>
                        <li>Ask the developer about a refund, if you want one, before you uninstall.</li>
                        <li>Uninstall it, then test your product pages, cart, checkout and emails.</li>
                        <li>Check the next bill.</li>
                    </ol>
                    <BlogText>
                        Shopify says uninstalling <a href="https://help.shopify.com/en/manual/apps/uninstalling-apps" target="_blank" rel="noopener noreferrer" className="text-cognac underline">cancels future charges but you might still be billed for the current cycle</a>, and that it doesn&apos;t cancel charges billed outside Shopify.
                    </BlogText>
                    <BlogText>
                        If you use Stocky, it stopped managing stock on August 31, 2026. Our <Link href="/blog/shopify-stocky-sunset-date-2026" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Stocky guide</Link> covers what to use instead.
                    </BlogText>

                    <BlogHeader>When a new storefront is worth pricing</BlogHeader>
                    <BlogText>
                        A high app bill alone isn&apos;t a reason to rebuild. It&apos;s worth pricing when you&apos;ve already removed the apps you don&apos;t need and the theme still blocks something important, such as speed, design or a connection to another system. A new storefront, the part of the store customers see, doesn&apos;t make those functions free either: you pay for the build, the hosting and the upkeep.
                    </BlogText>
                    <BlogText>
                        You can keep Shopify&apos;s admin and checkout and change only the front of the store. <Link href="/blog/shopify-headless" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Headless Shopify</Link> covers that option and its costs, and <Link href="/blog/shopify-vs-custom-website" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Shopify or a custom website</Link> compares it with leaving Shopify. Our websites start from $1,500 at a fixed price agreed before we start, and the <Link href="/pricing" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">pricing page</Link> lists what each tier covers. For ecommerce work, see <Link href="/services/ecommerce" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">our ecommerce service</Link>.
                    </BlogText>

                    <BlogHeader>What merchants say about app costs</BlogHeader>

                    <BlogQuote>
                        I have been on Shopify for 6 years and my store does very well. Every month when I look at my bill over 1/3 of it is app charges. I want to do this, oh I need an app, I want to do that I need an app. The recurring monthly costs suck. Anyone feel this way?
                    </BlogQuote>
                    <p className="text-xs text-stone-500 mt-1 mb-4"><strong className="text-stone-600">u/merchantMedic</strong> · r/shopify · Feb 18, 2026 · 85 upvotes, 199 comments · <a href="https://www.reddit.com/r/shopify/comments/1r857c6/app_fatigue_im_tired/" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Verify source</a></p>
                    <BlogQuote>
                        How long is the question. Sometimes our devs quote $5000+ and the app does the same job for $15 a month that&apos;s 28 years to break even lol
                    </BlogQuote>
                    <p className="text-xs text-stone-500 mt-1 mb-4"><strong className="text-stone-600">u/EpicRageGuy</strong> · r/shopify · Feb 18, 2026 · 32 upvotes · replying to “why not work with a dev and get the custom work done to get rid of the apps?” · <a href="https://www.reddit.com/r/shopify/comments/1r857c6/app_fatigue_im_tired/o62wfef/" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Verify source</a></p>
                    <BlogQuote>
                        If you can&apos;t directly measure ROI with them (conversions or time saving)you probably don&apos;t need them.
                    </BlogQuote>
                    <p className="text-xs text-stone-500 mt-1 mb-4"><strong className="text-stone-600">u/ThePracticalDad</strong> · r/shopify · Apr 16, 2026 · 11 upvotes · <a href="https://www.reddit.com/r/shopify/comments/1snbsz9/how_do_you_decide_which_paid_shopify_apps_are/ogkqa8s/" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Verify source</a></p>


                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <FileSearch className="mb-4 h-11 w-11 text-amber-300" />
                        <h2 className="mb-3 text-3xl font-bold">Not sure which apps you still need?</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            Send us your store link and your app list. We&apos;ll look at what each app does and what it
                            loads, and tell you whether to fix the theme, drop apps or price a new storefront.
                        </p>
                        <QuoteModalButton cta="shopify_app_costs_migration_plan" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
                            Ask us about your site <ArrowRight className="h-4 w-4" />
                        </QuoteModalButton>
                    </section>


                    <BlogHeader>Primary sources</BlogHeader>
                    <ul className="mb-12 space-y-3 text-sm text-stone-600">
                        {sources.map((source) => (
                            <li key={source.url}>
                                <a href={source.url} target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>
                                    {source.name}
                                </a>
                            </li>
                        ))}
                    </ul>

                    {postFAQs.length > 0 && <BlogFaq faqs={postFAQs} />}
                    <TopicUpLink postId={postId} />

                    <RelatedPosts currentPostId={postId} />
                </article>
            </main>
        </>
    );
}
