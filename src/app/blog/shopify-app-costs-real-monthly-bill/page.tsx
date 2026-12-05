import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight, CircleDollarSign, FileSearch, Gauge, ShieldCheck } from "lucide-react";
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
        modifiedTime: "2026-12-05T00:00:00-06:00",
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
            dateModified: "2026-12-05T00:00:00-06:00",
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
            wordCount: 4264,
            timeRequired: "PT20M",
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
            dateModified: "2026-12-05T00:00:00-06:00",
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
            dateModified: "2026-12-05",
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
                            Published entry prices for the apps Shopify stores most often run go from $0 to about
                            $150 a month each: Gorgias Starter $10, Judge.me Awesome $15, Smile Essential $15, PageFly
                            Builder $24, Vitals Starter $29.99, Loox Convert $49.99, and Recharge Starter $149 plus
                            1.5% and 20&cent; per transaction. Every figure comes from the vendor&apos;s own Shopify App
                            Store listing or pricing page, last checked December 5, 2026, and each is linked in the table below.
                            To total your own stack, use the{" "}
                            <a href="#app-bill-calculator" className={sourceLinkClass}>app bill calculator</a>.
                            Your actual bill isn&apos;t the sum of those numbers. It&apos;s Shopify-billed subscriptions,
                            usage charges, externally billed services and the operational dependencies each app creates.
                        </p>
                        <p className="mt-3 leading-relaxed text-stone-600">
                            Building your own app is a different bill: Shopify mobile app builders publish{" "}
                            {money(SHOPNEY_ENTRY)} to {money(APPMAKER_ENTRY)} a month on their entry plans. See{" "}
                            <a href="#build-an-app" className={sourceLinkClass}>what it costs to build a Shopify app</a>.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Reviewed August 2, 2026 against current Shopify documentation. App prices rechecked October 4 and December 5, 2026; Shopify&apos;s billing pages October 4, 2026. Mobile app builder prices and Shopify&apos;s developer fees read December 5, 2026.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="shopify-app-costs-real-monthly-bill" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="shopify-app-costs-real-monthly-bill" published="2026-03-19" readTime="9 min read" />

                    <BlogText>
                        Three r/shopify voices on the app bill, in their own words: a six-year merchant whose apps are a third of the bill, a reply on what replacing an app with custom work costs, and a one-line test for keeping any app. Each is linked so you can read the full thread.
                    </BlogText>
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

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">How to work out your real monthly app bill</h2>
                        <p className="mb-4 leading-relaxed text-stone-700">
                            Your real app bill is four separate charge streams plus whatever vendors bill you outside
                            Shopify, so adding up the App Store list prices won&apos;t give you the number. Recurring
                            charges, usage-based charges, per-transaction percentages and one-off charges each behave
                            differently as the store grows, and the externally billed ones don&apos;t appear on your
                            Shopify invoice at all. Build the register from real bills before you touch anything. Our own terms, so you can check them against any quote: from $1,500 at a fixed price agreed before we start, no minimum project size, and the code, design files and accounts are yours at the end.
                        </p>
                        <BlogList
                            items={[
                                "Export actual Shopify bills and vendor invoices before comparing public list prices.",
                                "Separate the charges out: what recurs, what's usage-based, what's per transaction, what's one-off, plus tax and currency conversion.",
                                "Map the workflows, data and theme code attached to each app before uninstalling it.",
                                "Measure app value and performance impact by route, device and reporting period.",
                                "Replace or rebuild only when the accepted requirements and total cost support the decision.",
                            ]}
                        />
                    </section>

                    <h2 className="mt-12 mb-3 text-2xl font-bold text-charcoal">Three questions to ask of every app on the list</h2>
                    <p className="mb-2 leading-relaxed text-stone-700">
                        Price alone doesn&apos;t decide whether an app stays. A $15 app loading a script on every route
                        can cost more than a $99 one that loads on two, and an app that holds data you can&apos;t
                        export costs the most of all when you try to leave. Ask all three questions of each app before you rank them
                        by invoice line.
                    </p>
                    <div className="my-8 grid gap-4 sm:grid-cols-3">
                        {[
                            { icon: CircleDollarSign, title: "Money", body: "What you paid, what it's billed on, and what renews." },
                            { icon: Gauge, title: "Experience", body: "Field Core Web Vitals, script work, route coverage and feature use." },
                            { icon: ShieldCheck, title: "Dependency", body: "What breaks if you remove it, and whether you get your data back." },
                        ].map(({ icon: Icon, title: cardTitle, body }) => (
                            <div key={cardTitle} className="rounded-xl border border-stone-200 bg-stone-50 p-5">
                                <Icon className="mb-3 h-5 w-5 text-cognac" />
                                <h3 className="mb-2 font-bold text-charcoal">{cardTitle}</h3>
                                <p className="text-sm leading-relaxed text-stone-600">{body}</p>
                            </div>
                        ))}
                    </div>

                    <BlogHeader>1. Build the invoice register</BlogHeader>
                    <BlogText>
                        Start with twelve months of Shopify bills, card statements and vendor invoices. Record the app,
                        account owner, billing channel, currency, tax, interval, base fee, metered unit, overage and
                        renewal date. A public App Store price isn&apos;t evidence of what your store paid. The same register
                        method works across the rest of the stack, and{" "}
                        <Link href="/blog/saas-software-pricing-audit-2026" className={sourceLinkClass}>our software pricing audit walkthrough</Link>{" "}
                        sets out the columns in more detail.
                    </BlogText>
                    <BlogList
                        items={[
                            "Separate subscription, usage, transaction and one-time charges.",
                            "Match each charge to the installed app, sales channel or external vendor account.",
                            "Record promotional, legacy, annual and negotiated terms without converting them into a false list-price comparison.",
                            "Reconcile refunds, credits and pending charges to the period in which they apply.",
                            "Assign a business owner and a technical owner to every active service.",
                        ]}
                    />

                    <BlogHeader id="charge-types">2. Know which of the four charge types you&apos;re looking at</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Shopify groups app charges on your bill into four types: subscription charges for recurring
                            use of an app, app usage charges that vary with how much you use it, one-time app purchases
                            for a specific service or feature, and application credits issued on downgrades and certain
                            other conditions. On the developer side, Shopify App Pricing supports recurring charges (for
                            example $10 a month or $100 a year), usage-based pricing using fixed, graduated or volume
                            structures, and combined plans that pair the two.
                        </BlogText>
                    </div>
                    <BlogText>
                        One line confuses more merchants than the rest of the invoice combined, and it isn&apos;t an app
                        at all. Your Shopify bill carries the <strong>platform subscription for the store itself</strong>
                        {" "}alongside the four app charge types above. If a charge appears that you can&apos;t match to
                        anything in the register, check the plan line before hunting for a rogue app subscription. That
                        amount also moves when you switch between monthly and annual billing, or when a trial or an
                        introductory discount ends, which is usually what&apos;s happened when a familiar bill changes size
                        without anyone installing anything. Match every line to either the platform plan or a named app
                        before drawing conclusions, because an audit that files the plan fee under app spend will go
                        looking for savings that were never there.
                    </BlogText>
                    <BlogText>
                        Usage meters are limited to five active meters per plan and six pricing tiers per meter, they
                        bill monthly, and on Shopify App Pricing usage caps are not currently supported, which is why a
                        usage-metered app can produce a bill nobody budgeted for. Apps that still bill through
                        Shopify&apos;s older Billing API can include a spending limit, and Shopify shows it under{" "}
                        <strong>Settings &rarr; Apps</strong>, in each app&apos;s Billing and usage charges section.
                        You can raise that limit in your admin but not lower it; to lower it, Shopify says to contact
                        the app developer. Checked August 2 and October 4, 2026 against{" "}
                        <a href="https://help.shopify.com/en/manual/your-account/manage-billing/your-invoice/apps" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>Shopify&apos;s guide to app charges on your bills</a>,{" "}
                        <a href="https://shopify.dev/docs/apps/launch/billing/shopify-app-pricing" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>Shopify App Pricing</a>{" "}
                        and{" "}
                        <a href="https://help.shopify.com/en/manual/apps/managing-apps#increase-app-spending-limits" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>Shopify&apos;s guide to managing apps</a>.
                    </BlogText>

                    <h3 id="how-app-pricing-works" className="mt-10 mb-4 text-2xl font-bold text-charcoal">How Shopify app pricing works</h3>
                    <div data-speakable="true">
                        <BlogText>
                            Shopify apps charge in one of six ways: a free plan, a flat monthly or yearly fee, usage-based
                            pricing, a flat fee plus usage, a fee plus a share of each transaction, or a one-time purchase.
                            Shopify requires App Store apps to use its billing, so app charges normally land on your
                            Shopify invoice, although some vendors also bill for their own services outside Shopify. Each
                            app runs its own 30-day billing cycle, and Shopify adds what it owes to your next 30-day
                            Shopify bill, so a usage charge from one app cycle can be split across two Shopify bills.
                            Browsing the App Store is free and many apps are free to install. What you pay depends on the
                            plan you approve in each app.
                        </BlogText>
                    </div>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Pricing model</th><th className="p-4">How it&apos;s billed</th><th className="p-4">Example, checked October 4, 2026</th><th className="p-4">What to check</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><td className="p-4 font-bold">Free plan</td><td className="p-4">Nothing, up to a limit</td><td className="p-4">Judge.me Forever Free; Klaviyo free to 250 email contacts</td><td className="p-4">The limit that moves you onto a paid tier</td></tr>
                                <tr><td className="p-4 font-bold">Flat recurring fee</td><td className="p-4">Fixed charge every 30 days, or yearly at a discount</td><td className="p-4">Shogun Build $39/mo, or $31/mo billed yearly</td><td className="p-4">Whether you&apos;re on monthly or annual billing</td></tr>
                                <tr><td className="p-4 font-bold">Usage-based</td><td className="p-4">Varies with use over the app&apos;s 30-day cycle</td><td className="p-4">Postscript Starter: $49/mo minimum spend, then $0.009 per SMS</td><td className="p-4">The spending limit and current usage in Settings &rarr; Apps</td></tr>
                                <tr><td className="p-4 font-bold">Flat fee plus usage</td><td className="p-4">Both, on the same bill</td><td className="p-4">Loox Convert $49.99/mo with 300 orders, then $50 per extra 300</td><td className="p-4">How close your volume runs to the next band</td></tr>
                                <tr><td className="p-4 font-bold">Fee plus a share of transactions</td><td className="p-4">Platform fee plus a percentage of what the app processes</td><td className="p-4">Recharge Starter $149/mo plus 1.5% and 20&cent;; Bold Launch $24.99/mo plus 2%</td><td className="p-4">The percentage against your own subscription revenue</td></tr>
                                <tr><td className="p-4 font-bold">One-time purchase</td><td className="p-4">A single charge on its own invoice, not your regular bill</td><td className="p-4">A one-off service such as moving data between platforms</td><td className="p-4">The separate invoice</td></tr>
                                <tr><td className="p-4 font-bold">Billed outside Shopify</td><td className="p-4">Charged by the vendor directly, never on the Shopify bill</td><td className="p-4">Attentive, Klaviyo, Yotpo and Recharge listings say charges may be billed separately</td><td className="p-4">Card statements and the vendor&apos;s own account</td></tr>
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

                    <BlogHeader>3. Find charges outside Shopify</BlogHeader>
                    <BlogText>
                        Shopify states that some third-party apps bill outside Shopify and those charges don&apos;t
                        appear on the Shopify bill. Check card and bank records, team email, password management and
                        procurement systems. Confirm which workspace and subscription it is before anyone cancels it. Once you have the
                        full list,{" "}
                        <Link href="/blog/saas-software-pricing-audit-2026" className={sourceLinkClass}>our method for auditing a software bill</Link>{" "}
                        is the next step.
                    </BlogText>
                    <InsightBox variant="info" label="What uninstalling does and doesn't cancel">
                        Shopify&apos;s own documentation states: &ldquo;Uninstalling a paid app cancels future recurring
                        charges, but you might still be billed for the current billing cycle.&rdquo; On externally billed
                        apps it&apos;s explicit: &ldquo;Uninstalling the app from your Shopify admin doesn&apos;t cancel
                        external charges.&rdquo; Cancel those in the vendor&apos;s own account, confirm the cancellation
                        in writing, and if you want the current cycle refunded, Shopify says to contact the app developer
                        before uninstalling. Read from <a href="https://help.shopify.com/en/manual/apps/uninstalling-apps" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>Shopify&apos;s uninstalling-apps documentation</a> on August 2, 2026 and unchanged on October 4, 2026.
                    </InsightBox>

                    <BlogHeader id="published-prices">What the common apps publish, checked {asOf("shopify-app-price-klaviyo")}</BlogHeader>
                    <BlogText>
                        An expensive app bill is rarely one expensive app. It&apos;s a stack that grew one decision at a
                        time. Below is the published entry price for a common set of them, taken from
                        each vendor&apos;s own Shopify App Store listing or pricing page on August 2, 2026. We rechecked every
                        row on October 4, 2026. Fourteen prices were unchanged. Okendo&apos;s row changed: its pricing page
                        now shows a price for each order band, where our August row said it published none. A few other
                        rows gained detail. We read the listings again on October 19, 2026 and found no price
                        changes. On December 5, 2026 we read every row again, opening the pages that load their prices
                        by script in a browser. Recharge Starter rose from $99 plus 1.49% and 19&cent; to $149 plus 1.5%
                        and 20&cent; per transaction. Vitals replaced its single plan and usage fees with plans set by
                        order count. Tidio now sells its plans by conversation quota, with a separate Lyro AI
                        track, and Growth&apos;s lowest monthly price is $49, where on October 4 it was $59. Okendo&apos;s
                        own pricing page now shows only custom-priced bundles, so its row comes from its App Store
                        listing, which no longer shows the $499 plan for up to 10,000 orders. Prices move, so recheck before you budget, and record what your
                        store paid, not the list price.
                        We log vendor price movements in our{" "}
                        <Link href="/blog/saas-price-increases-2026-tracker" className={sourceLinkClass}>running log of software price changes</Link>.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Category</th><th className="p-4">App</th><th className="p-4">Published price and the month we last checked it</th><th className="p-4">Source</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><td className="p-4 font-bold">Email and SMS</td><td className="p-4">Klaviyo</td><td className="p-4">{spec("shopify-app-price-klaviyo").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-klaviyo")}</span></td><td className="p-4"><a href="https://apps.shopify.com/klaviyo-email-marketing" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>App Store listing</a></td></tr>
                                <tr><td className="p-4 font-bold">SMS</td><td className="p-4">Postscript</td><td className="p-4">{spec("shopify-app-price-postscript").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-postscript")}</span></td><td className="p-4"><a href="https://apps.shopify.com/postscript-sms-marketing" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>App Store listing</a></td></tr>
                                <tr><td className="p-4 font-bold">Email and SMS</td><td className="p-4">Attentive</td><td className="p-4">{spec("shopify-app-price-attentive").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-attentive")}</span></td><td className="p-4"><a href="https://apps.shopify.com/attentive" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>App Store listing</a></td></tr>
                                <tr><td className="p-4 font-bold">Reviews</td><td className="p-4">Judge.me</td><td className="p-4">{spec("shopify-app-price-judgeme").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-judgeme")}</span></td><td className="p-4"><a href="https://apps.shopify.com/judgeme" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>App Store listing</a></td></tr>
                                <tr><td className="p-4 font-bold">Reviews</td><td className="p-4">Loox</td><td className="p-4">{spec("shopify-app-price-loox").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-loox")}</span></td><td className="p-4"><a href="https://apps.shopify.com/loox" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>App Store listing</a></td></tr>
                                <tr><td className="p-4 font-bold">Reviews</td><td className="p-4">Yotpo</td><td className="p-4">{spec("shopify-app-price-yotpo").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-yotpo")}</span></td><td className="p-4"><a href="https://apps.shopify.com/yotpo-social-reviews" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>App Store listing</a></td></tr>
                                <tr><td className="p-4 font-bold">Reviews</td><td className="p-4">Okendo</td><td className="p-4">{spec("shopify-app-price-okendo").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-okendo")}</span></td><td className="p-4"><a href="https://okendo.io/pricing/" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>Okendo pricing</a> and <a href="https://apps.shopify.com/okendo-reviews" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>App Store listing</a></td></tr>
                                <tr><td className="p-4 font-bold">Subscriptions</td><td className="p-4">Recharge</td><td className="p-4">{spec("shopify-app-price-recharge").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-recharge")}</span></td><td className="p-4"><a href="https://getrecharge.com/pricing/" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>Recharge pricing</a></td></tr>
                                <tr><td className="p-4 font-bold">Subscriptions</td><td className="p-4">Bold Subscriptions</td><td className="p-4">{spec("shopify-app-price-bold-subscriptions").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-bold-subscriptions")}</span></td><td className="p-4"><a href="https://apps.shopify.com/bold-subscriptions" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>App Store listing</a></td></tr>
                                <tr><td className="p-4 font-bold">Helpdesk</td><td className="p-4">Gorgias</td><td className="p-4">{spec("shopify-app-price-gorgias").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-gorgias")}</span></td><td className="p-4"><a href="https://apps.shopify.com/helpdesk" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>App Store listing</a></td></tr>
                                <tr><td className="p-4 font-bold">Helpdesk</td><td className="p-4">Tidio</td><td className="p-4">{spec("shopify-app-price-tidio").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-tidio")}</span></td><td className="p-4"><a href="https://www.tidio.com/pricing/" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>Tidio pricing</a></td></tr>
                                <tr><td className="p-4 font-bold">Loyalty</td><td className="p-4">Smile</td><td className="p-4">{spec("shopify-app-price-smile").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-smile")}</span></td><td className="p-4"><a href="https://smile.io/pricing" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>Smile pricing</a></td></tr>
                                <tr><td className="p-4 font-bold">Page building</td><td className="p-4">PageFly</td><td className="p-4">{spec("shopify-app-price-pagefly").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-pagefly")}</span></td><td className="p-4"><a href="https://pagefly.io/pages/pricing" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>PageFly pricing</a></td></tr>
                                <tr><td className="p-4 font-bold">Page building</td><td className="p-4">Shogun</td><td className="p-4">{spec("shopify-app-price-shogun").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-shogun")}</span></td><td className="p-4"><a href="https://getshogun.com/pricing" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>Shogun pricing</a></td></tr>
                                <tr><td className="p-4 font-bold">Theme extensions</td><td className="p-4">Vitals</td><td className="p-4">{spec("shopify-app-price-vitals").value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-price-vitals")}</span></td><td className="p-4"><a href="https://apps.shopify.com/vitals" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>App Store listing</a></td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Two patterns count for more than any one figure. Volume-metered pricing means the bill moves
                        with your list size, order count or message volume instead of staying flat, so a tier that fits
                        in January can be the wrong tier by November. And a platform fee plus a percentage of subscription
                        revenue is two charges, not one: Recharge Starter publishes $149 a month plus 1.5% and 20&cent;
                        per transaction, Bold Launch publishes $24.99 a month plus 2%. Model the percentage against your
                        own subscription revenue before comparing it with a flat monthly fee.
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
                        ones in the table above, checked{" "}
                        {asOf("shopify-app-price-recharge")}.
                    </InsightBox>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">App and plan</th><th className="p-4">How the charge is worked out</th><th className="p-4">Monthly cost</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                {APP_BILL_EXAMPLE.map((row) => (
                                    <tr key={row.app}><td className="p-4 font-bold">{row.app}</td><td className="p-4">{row.how}</td><td className="p-4">{usd(row.monthly)}</td></tr>
                                ))}
                                <tr className="bg-stone-50 font-bold text-charcoal"><td className="p-4">Total</td><td className="p-4">{usd(APP_BILL_MONTHLY)} a month is {usd(APP_BILL_MONTHLY * 12)} a year</td><td className="p-4">{usd(APP_BILL_MONTHLY)}</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Three things stand out. First, the subscription app is the largest line, and much of it is
                        the percentage: {usd(RECHARGE_VARIABLE)} of Recharge&apos;s {usd(RECHARGE_TOTAL)} comes from the{" "}
                        {amount(RECHARGE, "starterPercent")}% and {Math.round(amount(RECHARGE, "starterPerTransaction") * 100)}&cent; per renewal, so that line grows every time subscription sales do while the others
                        stay flat. Second, because this store uses Shopify Payments, Shopify charges it no additional
                        third-party transaction fee. Card processing fees still apply either way. Run the same store on a
                        third-party gateway on the Basic plan and Shopify adds {THIRD_PARTY_FEE_BASIC}% of{" "}
                        {money(STORE.sales)}, another {usd(STORE.sales * THIRD_PARTY_FEE_BASIC / 100)} a month, before the gateway&apos;s own fee. Third, check
                        for overlap: if a theme feature or another app already does a job one of these apps is paid
                        for, you are paying for it twice.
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
                        Builder, is marked, because the vendor doesn&apos;t publish the steps. Attentive and the largest
                        Klaviyo, Okendo and Vitals tiers have no published price, so they stay out of the total until you
                        type in what you pay. Copy the breakdown into the invoice register from step 1 and compare it with
                        your real Shopify bill.
                    </BlogText>

                    <BlogText>
                        When you weigh replacing an app with something you own, compare like with like: the yearly
                        cost of the app against the one-time cost of building the replacement plus what it takes to
                        maintain it over the time you plan to keep it, and only after confirming the replacement keeps
                        every workflow your team relies on. A cheaper line on the invoice that drops a workflow is not
                        a saving.
                    </BlogText>
                    <InsightBox variant="info" label="Two costs, not one">
                        A page builder or theme extension has a monthly price and, depending on how it&apos;s built and
                        which routes it loads on, a page-weight cost. The invoice is easy to find; the second cost only
                        shows up when you measure your own storefront before and after. The performance section below
                        covers how to test that on your store instead of assuming it, and{" "}
                        <Link href="/blog/shopify-store-speed-optimization" className={sourceLinkClass}>our Shopify store speed guide</Link>{" "}
                        works through the fixes once you know which app is responsible.
                    </InsightBox>

                    <BlogHeader id="what-shopify-takes">How much does Shopify take from a $100 sale?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            It depends on one thing far more than your plan: whether you use Shopify Payments. If you do,
                            Shopify takes the published card rate for your country and plan and <strong>no additional
                            transaction fee</strong>. If you use any other gateway, Shopify charges a third-party payment
                            provider fee <em>on top of</em> whatever that gateway takes. Read from{" "}
                            <a href="https://www.shopify.com/pricing" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>Shopify&apos;s pricing page</a>{" "}
                            in {asOf("shopify-third-party-payment-fee")}, that fee is {spec("shopify-third-party-payment-fee").value}. On a $100 sale that is $2.00, $1.00, $0.60 or $0.20 to Shopify before your gateway
                            has taken anything at all. That page geo-redirects, so read the box below before you use
                            these numbers.
                        </BlogText>
                    </div>
                    <BlogText>
                        The two get blended into one percentage, which is why a quoted figure rarely matches your
                        payout. The card rate mostly leaves Shopify and goes to the card
                        networks and the acquirer. The third-party fee is Shopify charging you for not using its own
                        processor. Only the second one is a lever you control by switching, and on Basic it is worth 2% of
                        every order.
                    </BlogText>
                    <InsightBox variant="warning" label="Don't trust a card rate you read in an article, including this one">
                        Shopify quotes card processing rates per country, and shopify.com/pricing geo-redirects. Checked on
                        August 2, 2026 from outside the US, the request landed on a regional pricing page where the card-rate
                        rows are <strong>absent entirely</strong>, because Shopify Payments isn&apos;t offered in that
                        market. A US rate copied into a blog post can describe a product you can&apos;t buy. Open your own
                        country&apos;s Shopify pricing page, or the Payments section of your admin, and read the rate that
                        applies to your store and plan.
                    </InsightBox>
                    <BlogText>
                        This belongs in the audit above. A gateway you kept for one legacy reason may be costing you a
                        percentage of revenue that dwarfs every app on your invoice, and it&apos;ll never show up in the
                        app charges you&apos;ve been reconciling. Put the payment line in the same register as the apps.
                    </BlogText>


                    {/* 5 Dec 2026: what building an app costs. Search Console, 6 Sep to 5 Dec 2026: 523 of the
                        page's 1,021 query impressions asked about building an app or a mobile app ("shopify
                        mobile app pricing" alone 263), which the page didn't answer. Every price is in
                        spec-facts.json, read from the company's own page. PandaCodeGen doesn't sell custom
                        Shopify apps or store mobile apps, so this section quotes no price of ours. */}
                    <BlogHeader id="build-an-app">What does it cost to build a Shopify app?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            It depends on which kind of app you mean. A mobile app for your store, made with a builder
                            such as Shopney, Tapcart or Appmaker, costs {money(SHOPNEY_ENTRY)} to {money(APPMAKER_ENTRY)} a month on each
                            builder&apos;s entry plan, plus {money(APPLE_YEAR)} a year to Apple and {money(GOOGLE_ONCE)} once to Google Play. A
                            custom app for your own store doesn&apos;t need Shopify&apos;s App Store registration, so what you
                            pay is the development. An app you sell to other stores costs {money(APP_STORE_REGISTRATION)} once to register,
                            and you keep all of your first $1,000,000 in app revenue.
                        </BlogText>
                    </div>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Route</th><th className="p-4">Published price or fee, and when we read it</th><th className="p-4">Source</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                {BUILD_ROUTES.map((row) => (
                                    <tr key={row.route}><td className="p-4 font-bold">{row.route}</td><td className="p-4">{spec(row.id).value}<span className="mt-1 block text-xs text-stone-500">Checked {asOf(row.id)}</span></td><td className="p-4"><a href={row.url} target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>{row.link}</a></td></tr>
                                ))}
                                <tr><td className="p-4 font-bold">Custom app for one store</td><td className="p-4">No App Store registration needed. The app can&apos;t charge you through Shopify&apos;s app billing, so you pay the developer directly.<span className="mt-1 block text-xs text-stone-500">Checked {asOf("shopify-app-store-developer-fees")}</span></td><td className="p-4"><a href="https://shopify.dev/docs/apps/launch/distribution" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>Shopify distribution docs</a></td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Turn the builder prices into yearly figures before you compare them with anything else.
                        Shopney&apos;s entry plan is {money(SHOPNEY_ENTRY * 12)} a year billed monthly, and Appmaker&apos;s is{" "}
                        {money(APPMAKER_ENTRY * 12)} a year before its {amount("shopify-mobile-app-price-appmaker", "growthPercent")}% of in-app sales. Either one sits on top of your
                        Shopify plan and the apps in the table further up, so put it in the same register.
                    </BlogText>
                    <BlogText>
                        A custom app for one store is what Shopify calls custom distribution: it installs on a single
                        store, on several stores in the same Shopify Plus organization, or on development stores.
                        Shopify&apos;s{" "}
                        <a href="https://shopify.dev/docs/apps/launch/distribution/revenue-share" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>revenue share page</a>{" "}
                        says registration isn&apos;t required for it, and{" "}
                        <a href="https://shopify.dev/docs/apps/launch/distribution" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>the distribution page</a>{" "}
                        says it can&apos;t charge merchants through Shopify&apos;s app billing, so the whole cost is the
                        developer&apos;s quote and the upkeep after launch. Check the App Store first: inventory, ERP and
                        CRM connectors are already listed there, and the Reddit reply near the top of this page puts the
                        trade-off in numbers, a $5,000-plus quote against a $15-a-month app.
                    </BlogText>

                    <BlogQuote>
                        A cheaper app may not do the same job. Compare what each one does, not what it costs.
                    </BlogQuote>

                    <BlogHeader>4. Measure value before comparing prices</BlogHeader>
                    <BlogText>
                        A cheaper product may not cover the same ground. Document the requirement each app
                        satisfies, the people and routes that use it, the data it owns, its integrations and the failure
                        mode if it disappears. Then compare candidates against the same acceptance criteria.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Area</th><th className="p-4">Evidence</th><th className="p-4">Decision question</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><td className="p-4 font-bold">Commercial</td><td className="p-4">Invoice, contract and measured usage</td><td className="p-4">Is the tier correctly sized?</td></tr>
                                <tr><td className="p-4 font-bold">Functional</td><td className="p-4">Requirements and workflow tests</td><td className="p-4">Can another tool meet the same accepted scope?</td></tr>
                                <tr><td className="p-4 font-bold">Technical</td><td className="p-4">Scripts, APIs, theme changes and incidents</td><td className="p-4">What must be migrated or removed?</td></tr>
                                <tr><td className="p-4 font-bold">Data</td><td className="p-4">Fields, exports, retention and permissions</td><td className="p-4">Can the store leave without losing required records?</td></tr>
                                <tr><td className="p-4 font-bold">Outcome</td><td className="p-4">First-party funnel and operating data</td><td className="p-4">Does observed value justify total cost?</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader>5. Test performance as a change, not a slogan</BlogHeader>
                    <BlogText>
                        <a href="https://help.shopify.com/en/manual/online-store/web-performance/overview" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>Shopify&apos;s web-performance overview</a>{" "}
                        identifies apps, third-party libraries, analytics, theme code and media as factors that
                        can affect performance, and its{" "}
                        <a href="https://help.shopify.com/en/manual/online-store/web-performance/web-performance-reports" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>Web Performance reports</a>{" "}
                        give real-user LCP, INP and CLS by time, URL and page type. Both read August 2, 2026. Pair that
                        field view with repeatable lab tests and a script inventory. If those metric names are unfamiliar,{" "}
                        <Link href="/blog/core-web-vitals-explained" className={sourceLinkClass}>Core Web Vitals explained</Link>{" "}
                        defines each one, and{" "}
                        <Link href="/blog/shopify-dawn-theme-slow" className={sourceLinkClass}>our analysis of a slow Dawn theme</Link>{" "}
                        shows how theme code and apps compound. For the revenue side of the same question, see{" "}
                        <Link href="/blog/shopify-slow-losing-sales" className={sourceLinkClass}>how to measure speed inside the conversion funnel</Link>{" "}
                        and{" "}
                        <Link href="/blog/shopify-slow-losing-sales" className={sourceLinkClass}>how to build a revenue-side evidence model</Link>;
                        on Plus, <Link href="/blog/shopify-plus-still-slow" className={sourceLinkClass}>the plan tier doesn&apos;t change the app arithmetic</Link>.
                    </BlogText>
                    <BlogList
                        items={[
                            "Record the affected route, device mix, consent state, geography and test date.",
                            "Compare a controlled preview or release window, not unrelated before-and-after screenshots.",
                            "Check whether the app loads globally when the feature appears on only a few routes.",
                            "Verify that deferred loading preserves accessibility, analytics and purchase behavior.",
                            "Don't turn a speed association into a guaranteed revenue or conversion claim.",
                        ]}
                    />

                    <BlogHeader>6. Remove an app safely</BlogHeader>
                    <BlogText>
                        Uninstalling in the Shopify admin is the last step of a removal, not the first, and on its own
                        it doesn&apos;t cancel a charge the vendor bills you directly. Export the data first, find the
                        theme code and embeds the app left behind, cancel any external billing in the vendor&apos;s own
                        account, and only then uninstall. Six steps in that order.
                    </BlogText>
                    <BlogList
                        items={[
                            "Read the current app listing and vendor instructions for extra uninstall steps.",
                            "Export required data and document recovery or retention limitations.",
                            "Identify theme code, app embeds, pixels, webhooks, flows and inventory locations.",
                            "Cancel external billing directly with the vendor where applicable.",
                            "Uninstall in Shopify, retain confirmation and monitor the next billing cycle.",
                            "Regression-test storefront, checkout, email, analytics, fulfillment and support workflows.",
                        ]}
                    />

                    <BlogHeader>7. Decide whether custom code belongs in the comparison</BlogHeader>
                    <BlogText>
                        <Link href="/blog/wordpress-vs-custom-code-real-cost-3-years" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Custom code</Link> can remove a vendor dependency when the requirement is stable and the business is
                        prepared to own it. It doesn&apos;t make the function free. Include design, engineering, migration,
                        hosting, monitoring, security, maintenance, provider changes, support and recovery in the total.
                        Our{" "}
                        <Link href="/services/ecommerce" className={sourceLinkClass}>ecommerce development service</Link>{" "}
                        sets out how we scope that work,{" "}
                        <Link href="/blog/shopify-vs-custom-website" className={sourceLinkClass}>Shopify versus a custom build</Link>{" "}
                        compares the two operating models, and{" "}
                        <Link href="/blog/what-is-headless-commerce" className={sourceLinkClass}>what headless commerce means</Link>{" "}
                        covers the middle option of keeping Shopify as a backend.
                    </BlogText>
                    <InsightBox variant="info" label="First-party context">
                        Panda Patches is owned by a PandaCodeGen co-founder and informs our operational experience. We&apos;re not
                        publishing unreconciled revenue, app-cost or performance figures as proof that another merchant
                        will achieve the same result. A client comparison must use that client&apos;s invoices and data.
                        The store itself is written up in our{" "}
                        <Link href="/work/panda-patches" className={sourceLinkClass}>Panda Patches case study</Link>, and a
                        client store on a similar stack is covered in{" "}
                        <Link href="/work/mycustompatches" className={sourceLinkClass}>the MyCustomPatches build</Link>.
                    </InsightBox>

                    <BlogHeader>8. Produce an auditable decision</BlogHeader>
                    <BlogText>
                        Every app ends the audit with one of six recorded verdicts, and each verdict has a condition that justifies it. Retain, right-size, consolidate, replace, rebuild, or investigate. Don&apos;t skip the last one: no decision is a legitimate outcome when the owner, the contract, the usage or a dependency is still unresolved, and recording it stops the same app being re-argued next quarter.
                    </BlogText>
                    <BlogList
                        items={[
                            "Retain when the capability is used, required and acceptably priced.",
                            "Right-size when measured use fits a lower tier without unacceptable peak or entitlement risk.",
                            "Consolidate when one tested product covers the accepted workflows and migration cost is justified.",
                            "Replace when a tested alternative offers better total value, not just a lower sticker price.",
                            "Rebuild when ownership and flexibility justify the full lifecycle cost.",
                            "Investigate when the owner, contract, usage, data or dependency is unresolved.",
                        ]}
                    />
                    <BlogText>
                        If the decision lands on rebuild, our{" "}
                        <Link href="/pricing" className={sourceLinkClass}>pricing page</Link> sets out the planning tiers,
                        and{" "}
                        <Link href="/blog/shopify-headless" className={sourceLinkClass}>going headless on Shopify</Link>{" "}
                        covers the architecture most stores land on when they keep checkout where it is.
                    </BlogText>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <FileSearch className="mb-4 h-7 w-7 text-amber-300" />
                        <h2 className="mb-3 text-3xl font-bold">Tell us what you have</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            We&apos;ll map your current stack, required workflows, migration risks and test conditions
                            before we recommend theme optimization, app consolidation or a headless build.
                        </p>
                        <QuoteModalButton cta="shopify_app_costs_migration_plan" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
                            Ask us about your site <ArrowRight className="h-4 w-4" />
                        </QuoteModalButton>
                    </section>

                    {/* 5 Dec 2026: matches the Stocky guide; Shopify's 90-day read-only minimum passed on 29 Nov, no end date given. */}
                    <InsightBox variant="warning" label="Stocky stopped managing inventory on August 31, 2026">
                        Its APIs stopped the same day, so anything that called them is failing now, and Shopify delisted
                        Stocky from the App Store in February 2026. Shopify promised read-only access to export your
                        data for at least 90 days after August 31. That minimum passed on November 29, 2026, and Shopify
                        hasn&apos;t given an end date. If your Stocky still opens, export purchase orders and stocktakes
                        today; supplier details can&apos;t be exported, so recreate them by hand. This was never a cost
                        decision.
                    </InsightBox>
                    <BlogText>
                        The{" "}
                        <Link href="/blog/shopify-stocky-sunset-date-2026" className="text-cognac hover:underline font-medium">Stocky sunset guide</Link>{" "}
                        covers what you can still export and what to use instead.
                    </BlogText>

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
