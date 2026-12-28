import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Boxes, Calculator, ShoppingBag, Wrench } from "@/components/ui/EditorialIcons";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogList, BlogQuote, BlogText, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import { finding } from "@/data/research-facts";
import { spec, asOf } from "@/data/spec-facts";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const QuoteModalButton = dynamicImport(() => import("@/components/ui/QuoteModalButton"));

const postId = "shopify-vs-custom-website";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "Shopify vs Custom Website (2026): Which Fits Your Store?";
const description =
    "Shopify or your own custom website? Plan prices, the third-party payment fee, checkout and variant limits, who runs hosting and security, and who should switch.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "Shopify vs custom website",
        "custom Shopify storefront",
        "Shopify headless",
        "Shopify migration",
        "custom ecommerce website",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-03-30",
        modifiedTime: "2026-12-17",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/shopify-vs-custom-website")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "Shopify pricing", url: "https://www.shopify.com/pricing" },
    { name: "Shopify Plus pricing and features", url: "https://www.shopify.com/pricing" },
    {
        name: "Shopify web performance reports",
        url: "https://help.shopify.com/en/manual/online-store/web-performance/web-performance-reports",
    },
    {
        name: "Shopify app billing",
        url: "https://help.shopify.com/en/manual/your-account/manage-billing/your-invoice/apps",
    },
    {
        name: "Shopify headless benefits and tradeoffs",
        url: "https://www.shopify.com/enterprise/blog/what-is-headless-commerce",
    },
    { name: "Shopify Storefront API", url: "https://shopify.dev/docs/api/storefront/latest" },
    { name: "Shopify URL redirects (fixed /products and /collections paths)", url: "https://help.shopify.com/en/manual/online-store/menus-and-links/url-redirect" },
    { name: "Shopify product variants (2,048 variants, 3 options)", url: "https://help.shopify.com/en/manual/products/variants/add-variants" },
    { name: "Shopify Q3 2026 results (November 3, 2026)", url: "https://www.shopify.com/investors/press-releases/shopify-sustains-rapid-growth-revenue-32-and-free-cash-flow" },
    { name: "Shopify checkout extensibility by plan", url: "https://help.shopify.com/en/manual/checkout-settings/customize-checkout-configurations/checkout-extensibility" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            image: ogImageUrlForPath("/blog/shopify-vs-custom-website"),
            description,
            datePublished: "2026-03-30",
            dateModified: "2026-12-17",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["Shopify", "Shopify themes", "Ecommerce performance", "Core Web Vitals", "Next.js"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Commerce architecture",
            inLanguage: "en-US",
            about: [
                { "@type": "Thing", name: "Shopify", sameAs: ["https://en.wikipedia.org/wiki/Shopify"] },
                { "@type": "Thing", name: "Ecommerce", sameAs: ["https://en.wikipedia.org/wiki/E-commerce"] },
                { "@type": "Thing", name: "Web performance", sameAs: ["https://en.wikipedia.org/wiki/Web_performance"] },
            ],
            wordCount: 2499,
            timeRequired: "PT12M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: sources.map((source) => ({ "@type": "CreativeWork", ...source })),
        },
        {
            "@type": "WebPage",
            name: title,
            "@id": "https://www.pandacodegen.com/blog/shopify-vs-custom-website#webpage",
            url: "https://www.pandacodegen.com/blog/shopify-vs-custom-website",
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            breadcrumb: { "@id": "https://www.pandacodegen.com/blog/shopify-vs-custom-website#breadcrumb" },
            inLanguage: "en-US",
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
const inlineLinkClass = "font-medium text-cognac hover:underline";

export default function ShopifyVsCustomWebsitePage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/shopify-vs-custom-website#breadcrumb"} items={postCrumbs(postId, "Shopify vs custom")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Commerce architecture</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Shopify vs Custom Website: <span className="italic text-cognac">Which Fits Your Store in 2026?</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            The main difference between Shopify and your own custom website is who runs the commerce
                            engine. Shopify hosts the checkout, admin and updates for a monthly plan. A custom build
                            gives you control of the storefront and what it connects to, and you take on its hosting,
                            security and releases. Is it better to have your own website? Stay on Shopify unless a
                            documented requirement it can&apos;t meet is blocking you.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Shopify plan prices, fees, checkout and variant limits checked December 17, 2026.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="shopify-vs-custom-website" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="shopify-vs-custom-website" published="2026-03-30" readTime="12 min read" />

                    <BlogHeader>Shopify vs a custom website: the dealbreakers</BlogHeader>
                    <BlogText>
                        These six points decide most switches. Shopify facts come from Shopify&apos;s own pages: plan
                        prices, the payment provider fee, and checkout and variant limits. The custom column describes a store we build for you.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Shopify vs a custom website: the dealbreakers">
                        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Dealbreaker</th><th className="p-4">Shopify</th><th className="p-4">Custom website</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">Monthly platform cost</th><td className="p-4">Basic {spec("shopify-plan-basic").value}, Grow {spec("shopify-plan-grow").value}, Advanced {spec("shopify-plan-advanced").value} (billed monthly); Plus from {spec("shopify-plan-plus").value} on a 3-year term</td><td className="p-4">No platform plan; hosting and services itemized in your proposal</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Payment provider</th><td className="p-4">Limited: a gateway other than Shopify Payments adds a fee of {spec("shopify-third-party-payment-fee").value}</td><td className="p-4">Any processor, with no platform fee on top of its rates</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Checkout changes</th><td className="p-4">Limited: {spec("shopify-checkout-customization-plans").value}</td><td className="p-4">Built to your flow on your payment provider&apos;s checkout or API</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Variants and options</th><td className="p-4">Limited: {spec("shopify-variant-limits").value}; more needs an app or line item properties</td><td className="p-4">No platform cap; limits are set by the data model built for your catalogue</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Apps</th><td className="p-4">Each app can add scripts to your pages and its own charge</td><td className="p-4">Features are built or bought one at a time, with no app layer</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Hosting, security and updates</th><td className="p-4">Shopify runs them</td><td className="p-4">You or your developer run them; get the code, accounts and handover notes in your name in case the builder leaves</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Before counting apps as a reason to leave, read{" "}
                        <Link href="/blog/shopify-app-costs-real-monthly-bill" className={inlineLinkClass}>what Shopify apps really cost each month</Link>, and if
                        only the storefront is the problem, our{" "}
                        <Link href="/blog/shopify-headless" className={inlineLinkClass}>headless Shopify guide</Link> shows how to keep Shopify behind a custom front end.
                    </BlogText>

                    <BlogHeader>How much does Shopify cost?</BlogHeader>
                    <BlogText>
                        Shopify&apos;s US plans cost {spec("shopify-plan-basic").value} for Basic ({spec("shopify-plan-basic").qualifier?.split(".")[0]}), {spec("shopify-plan-grow").value} for Grow ({spec("shopify-plan-grow").qualifier?.split(".")[0]}) and {spec("shopify-plan-advanced").value} for Advanced ({spec("shopify-plan-advanced").qualifier?.split(".")[0]}), as of {asOf("shopify-plan-basic")}.
                        Shopify Plus starts at {spec("shopify-plan-plus").value} on a 3-year term, as of {asOf("shopify-plan-plus")}. Apps, themes and payment
                        fees come on top, so your invoices are the real figure.
                    </BlogText>

                    <BlogHeader>How much does Shopify take from a $100 sale?</BlogHeader>
                    <BlogText>
                        If you take payment through a gateway other than Shopify Payments, Shopify adds its own fee on top
                        of the processor&apos;s: $2 of a $100 sale on Basic, $1 on Grow, 60 cents on Advanced and 20 cents
                        on Plus, as of {asOf("shopify-third-party-payment-fee")}. Your processor&apos;s card rate is
                        separate. On Shopify Payments this extra fee doesn&apos;t apply, and the card rate depends on your plan.
                    </BlogText>

                    <section data-speakable="true" className="my-10 rounded-2xl border border-stone-200 bg-stone-50 p-7">
                        <h2 className="mb-3 text-xl font-bold text-charcoal">First: which &ldquo;custom website&rdquo; do you mean?</h2>
                        <p className="mb-4 leading-relaxed text-stone-700">
                            The phrase covers two completely different projects, and most comparisons quietly pick one
                            without telling you which.
                        </p>
                        <ul className="mb-4 space-y-3 text-stone-700">
                            <li>
                                <strong>Self-hosted open-source, usually WooCommerce on WordPress.</strong> You rent
                                hosting, install free software, and assemble the store from plugins. Cheap to start,
                                and you own the updates, the security patching and the plugin conflicts. If this is
                                what you meant, our{" "}
                                <Link href="/blog/woocommerce-vs-custom-website" className="text-cognac hover:underline font-medium">WooCommerce comparison</Link>{" "}
                                is the closer read, and{" "}
                                <Link href="/blog/wordpress-vs-custom-code-real-cost-3-years" className="text-cognac hover:underline font-medium">the three-year cost model</Link>{" "}
                                puts numbers on the maintenance side.
                            </li>
                            <li>
                                <strong>A commerce experience built for you in code</strong>, either a headless
                                storefront in front of Shopify&apos;s checkout or a separate custom stack. Higher to
                                build, no plugin marketplace holding it together. <strong>This page is about that
                                one.</strong>
                            </li>
                        </ul>
                        <p className="leading-relaxed text-stone-700">
                            The distinction matters because the two options fail differently. Self-hosted breaks through
                            plugin conflicts and deferred updates. Custom code breaks through dependency drift and
                            whoever built it becoming unavailable. Comparing either one to Shopify without naming which
                            you mean produces an argument that cannot be checked. Where custom code is the answer, a store is scoped individually: Scale starts at $5,000 for a complex store, and a build with bookings, payments and a portal from $10,000. The price is fixed in writing and you own the code.
                        </p>
                    </section>

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">The four real options</h2>
                        <p className="mb-4 leading-relaxed text-stone-700">
                            Stay on a Shopify theme when the theme and its supported extensions already deliver the
                            customer experience you have agreed to, and the performance problems you can measure are
                            fixable without changing the architecture. Move to a headless storefront when a
                            differentiated experience is impractical inside those theme constraints and you have a team
                            that can own a release process. Replace the commerce back end only when a documented
                            business, regulatory or data requirement makes Shopify unworkable, because that is the
                            largest of the four moves.
                        </p>
                        <BlogList
                            items={[
                                "Shopify theme: platform-native storefront, checkout and merchant workflow.",
                                "Headless Shopify: custom storefront with Shopify's commerce back end and checkout.",
                                "Separate custom commerce: custom storefront plus additional ownership of commerce services and operations.",
                                "Optimization or re-theme: improve the current system without changing its architecture.",
                            ]}
                        />
                    </section>

                    <div className="my-8 grid gap-4 sm:grid-cols-4">
                        {[
                            { icon: ShoppingBag, title: "Native", body: "Fastest operational path when theme capabilities fit." },
                            { icon: Boxes, title: "Headless", body: "More experience control with Shopify still in the core." },
                            { icon: Wrench, title: "Custom", body: "Maximum control plus maximum lifecycle responsibility." },
                            { icon: Calculator, title: "Evidence", body: "Requirements, total cost, risk and measured outcomes." },
                        ].map(({ icon: Icon, title: cardTitle, body }) => (
                            <div key={cardTitle} className="rounded-xl border border-stone-200 bg-stone-50 p-5">
                                <Icon className="mb-3 h-11 w-11 text-cognac" />
                                <h3 className="mb-2 font-bold text-charcoal">{cardTitle}</h3>
                                <p className="text-sm leading-relaxed text-stone-600">{body}</p>
                            </div>
                        ))}
                    </div>

                    <BlogText>
                        Merchant opinions, not verified: two r/shopify posts on why their authors looked at leaving the platform. They describe their own experience, not Shopify&apos;s measured uptime or support. Each quote links to the original post.
                    </BlogText>
                    <BlogQuote>
                        I have been using Shopify for 7 years now … They used to have commendable customer service and stability. The customer service has fallen off dramatically, the platform has almost weekly outages, and I am constantly finding issues that they cannot fix, such as issues with shipping labels.
                    </BlogQuote>
                    <p className="text-xs text-stone-500 mt-1 mb-4"><strong className="text-stone-600">u/Carey251</strong> · r/shopify · Apr 30, 2026 · 9 upvotes · <a href="https://www.reddit.com/r/shopify/comments/1t028ic/why_are_devs_on_a_tear_making_shopify_admin_less/oj6imhi/" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Verify source</a></p>
                    <BlogQuote>
                        Feels like they&apos;re optimizing for “new user simplicity” at the expense of power users. Every update adds guardrails and abstraction, but kills speed for people who actually live in the admin all day. The extra clicks for inventory is especially brutal, that used to be muscle memory fast. Wouldn&apos;t be surprised if it&apos;s driven by internal metrics (fewer mistakes, more onboarding success), but yeah… death by a thousand clicks is real.
                    </BlogQuote>
                    <p className="text-xs text-stone-500 mt-1 mb-4"><strong className="text-stone-600">u/HusainKaizar</strong> · r/shopify · Apr 30, 2026 · 18 upvotes · <a href="https://www.reddit.com/r/shopify/comments/1t028ic/why_are_devs_on_a_tear_making_shopify_admin_less/oj61swh/" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Verify source</a></p>

                    <BlogHeader>What we run ourselves</BlogHeader>
                    <BlogText>
                        Panda Patches, a store owned by our founder and not an independent client, runs on a custom
                        Next.js storefront instead of Shopify. Its configurator takes five choices, backing, shape,
                        border, size and quantity, and sends them as a quote request; on Shopify a product with more
                        than 3 options needs an app or line item properties. Checkout runs through Square, after a move
                        from Stripe, with no platform fee on top. Content is edited in Sanity on the Free plan, with the
                        usage shown in our <Link href="/blog/sanity-pricing" className={inlineLinkClass}>Sanity pricing post</Link>, and
                        the site is hosted on Vercel. What we take on in return: hosting, updates, security and every
                        feature a Shopify app would otherwise supply. See the{" "}
                        <Link href="/work/panda-patches" className={inlineLinkClass}>Panda Patches case study</Link>.
                    </BlogText>

                    <BlogHeader>Compare commerce requirements first</BlogHeader>
                    <BlogText>
                        Write down what the store has to do before you compare any platform against any other. Six
                        domains cover most of it: what you sell and how it is priced and taxed, how money is taken,
                        how orders are fulfilled and returned, what the customer sees and searches, how the store is
                        measured and fed to ad platforms, and what has to integrate with everything else. A platform
                        comparison run without that inventory compares marketing pages instead of requirements.
                    </BlogText>
                    <BlogList
                        items={[
                            "What you sell, its variants, stock levels, the markets you sell into, prices, discounts and tax.",
                            "The cart, checkout, taking payment, fraud checks, customer accounts, subscriptions and selling to businesses.",
                            "Orders, fulfillment, returns, customer service and retail operations.",
                            "The content, search, recommendations, anything personalized, and whether people with disabilities can use it.",
                            "Analytics, the consent banner, ad platforms, product feeds, structured data, and protecting your search traffic.",
                            "Integrations, data ownership, security, recovery and support.",
                        ]}
                    />
                    <BlogText>
                        A platform that satisfies these requirements with supported native capability can be lower risk
                        than custom code. A requirement that repeatedly fights the platform may justify a different
                        frontend or stack. If the vocabulary here is unfamiliar, start with{" "}
                        <Link href="/blog/what-is-headless-commerce" className={inlineLinkClass}>what headless commerce means in practice</Link>{" "}
                        before scoring your own requirements.
                    </BlogText>
                    <BlogHeader>What is the downside of using Shopify?</BlogHeader>
                    <BlogText>
                        The downside of Shopify is a set of platform limits that configuration doesn&apos;t move: the
                        checkout steps, fixed URL paths, variant caps, the gateway fee and app scripts. Check these early,
                        because they change the shape of the answer, not the size of the work:
                    </BlogText>
                    <BlogList
                        items={[
                            "Checkout is Shopify-controlled. Apps that change the information, shipping and payment steps need Shopify Plus; the Thank you and Order status pages can be customized from Basic up.",
                            "Shopify's /products and /collections paths are fixed: its URL redirect help page says you can't redirect URLs that use them. Plan your URL map around that.",
                            "Each product allows up to 2,048 variants and 3 options. Check that against a configurator, made-to-order range or B2B price list before designing around it.",
                            "Taking payment through a gateway other than Shopify Payments adds a platform fee per transaction on top of the processor's own rate: 2% on Basic down to 0.2% on Plus.",
                            "Each installed app can add its own scripts to the pages it touches, so the app list is a performance decision and a cost decision at the same time.",
                        ]}
                    />

                    <BlogHeader>Is Shopify still relevant in 2026?</BlogHeader>
                    <BlogText>
                        Yes. Shopify&apos;s{" "}
                        <a href={spec("shopify-q3-2026-results").source} target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>November 3, 2026 results</a>{" "}
                        report {spec("shopify-q3-2026-results").value}, for the quarter that ended September 30, 2026.
                        Shopify is growing, so the question is fit, not survival.
                    </BlogText>

                    <BlogHeader>Use current commercial terms</BlogHeader>
                    <BlogText>
                        Shopify prices, card rates, transaction fees and feature entitlements vary by plan, term and
                        region. App charges can be recurring or usage-based and some apps bill outside Shopify. Use the
                        merchant&apos;s contract, invoices and current official pages rather than a generic monthly total.
                        For a method of auditing the app side of that bill line by line, see{" "}
                        <Link href="/blog/shopify-app-costs-real-monthly-bill" className={inlineLinkClass}>how to read your real monthly Shopify app bill</Link>.
                    </BlogText>
                    <InsightBox variant="info" label="Why there is no spend threshold that says leave">
                        This article gives you no app-spend, revenue or conversion figure that triggers a move off the
                        platform. A threshold like that ignores what your apps actually do, what your team can operate
                        and what the replacement costs to run once it is live. Commercial hosting is not free either,
                        and payback follows your own scope, traffic and internal effort. Build the cost model below from
                        your contract, your invoices and your own delivery plan, then compare it against the work the
                        platform is doing for you today.
                    </InsightBox>

                    <BlogQuote>
                        Shopify, headless Shopify and a custom stack solve different problems. Compare them against what you need, not against each other.
                    </BlogQuote>

                    <BlogHeader>Build a comparable total-cost model</BlogHeader>
                    <BlogText>
                        Five cost lines have to appear on both sides of the comparison for it to mean anything: what
                        you pay providers, what implementation costs, what it costs to operate once it is live, what
                        it costs to change or leave, and what you are carrying in risk. A comparison that prices the
                        build on one side and the monthly plan on the other is not a comparison. Fill the table below
                        from your own contract and invoices rather than from published list prices.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Build a comparable total-cost model">
                        <table className="w-full min-w-[820px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Cost</th><th className="p-4">Shopify theme</th><th className="p-4">Headless or custom</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">Platform and providers</th><td className="p-4">Plan, apps, payment and optional services</td><td className="p-4">Commerce back end, hosting, CMS, search, email, monitoring and other services</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Implementation</th><td className="p-4">Theme, configuration, content and integrations</td><td className="p-4">Discovery, product design, frontend, APIs, migration and acceptance</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Operation</th><td className="p-4">Merchandising, app administration and theme releases</td><td className="p-4">Engineering, releases, security, monitoring and incident response</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Change and exit</th><td className="p-4">App, theme and platform transition limits</td><td className="p-4">Code, data, provider, license and team dependencies</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Risk</th><td className="p-4">Platform and app constraints</td><td className="p-4">Implementation, integration and maintenance complexity</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        The right-hand column is where most estimates go wrong, because the build is only part of it.
                        Our <Link href="/services/ecommerce" className={inlineLinkClass}>ecommerce development service</Link>{" "}
                        page sets out what a custom storefront engagement actually contains, which is the figure that
                        belongs in this table rather than a build price alone.
                    </BlogText>

                    {/* 17 Dec 2026: cut to one paragraph and renamed after the tothbot review (heading overclaimed). Numbers from research-facts.json. */}
                    <BlogHeader>Accessibility on Shopify: what the data shows</BlogHeader>
                    <BlogText>
                        {finding("ecommerce-errors-2026").statement}. Prestashop averaged 143.2, so Shopify had the lowest
                        average of the three ecommerce platforms WebAIM listed (figures as of our October 8, 2026 check). Ecommerce home pages
                        carry product grids, filters and cart widgets, so the number describes the category as much as
                        the platform. {finding("top-failure-types-2026").statement}. Contrast and alt text are theme
                        decisions, so they&apos;re fixable without leaving Shopify. Source:{" "}
                        <a href={finding("ecommerce-errors-2026").source} target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>The WebAIM Million 2026</a>.
                    </BlogText>

                    <BlogHeader>Measure performance instead of assigning platform scores</BlogHeader>
                    <BlogText>
                        Shopify&apos;s <Link href="/blog/aeo-web-performance-glossary" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Web Performance</Link> reports show real-user LCP, INP and CLS by URL, page type, device
                        and time. Use them with repeated lab traces to identify the responsible work. A theme does not
                        have one permanent score ceiling, and a custom storefront is not automatically fast. That
                        applies at every plan level, including Plus, where the entitlements change but the storefront
                        still runs the theme, the apps and the scripts you installed. Our{" "}
                        <Link href="/blog/shopify-plus-still-slow" className={inlineLinkClass}>diagnostic for a slow Shopify Plus store</Link>{" "}
                        works through that case.
                    </BlogText>
                    <BlogList
                        items={[
                            "Test a real example of each page type: home, a collection, a product, search, the cart and a campaign page.",
                            "Note the device, the connection, where you tested from, whether the cache was warm, whether you were logged in, and what you had consented to.",
                            "Then trace where the time went: images and video, JavaScript, apps, analytics, data requests, and the theme or frontend code itself.",
                            "Preserve functional, accessibility, SEO, analytics and error guardrails.",
                        ]}
                    />
                    <BlogText>
                        <Link href="/blog/core-web-vitals-explained" className={inlineLinkClass}>Core Web Vitals explained</Link>{" "}
                        covers the metric definitions and thresholds those reports use. For theme-level diagnosis, see{" "}
                        <Link href="/blog/shopify-dawn-theme-slow" className={inlineLinkClass}>diagnosing a slow Dawn theme</Link>{" "}
                        and the wider{" "}
                        <Link href="/blog/shopify-store-speed-optimization" className={inlineLinkClass}>Shopify store speed optimization guide</Link>.
                        To connect those measurements to the funnel rather than to a score, see{" "}
                        <Link href="/blog/shopify-slow-losing-sales" className={inlineLinkClass}>how to measure speed inside the conversion funnel</Link>{" "}
                        and{" "}
                        <Link href="/blog/shopify-slow-losing-sales" className={inlineLinkClass}>how to build a revenue-side evidence model</Link>.
                    </BlogText>

                    <BlogHeader>Compare ownership precisely</BlogHeader>
                    <BlogText>
                        “Own the website” is too vague for a contract. Identify control of domain, DNS, Shopify
                        organization, payment accounts, repositories, hosting, CMS, analytics and vendor accounts.
                        Separate client content and data, paid custom deliverables, PandaCodeGen&apos;s reusable or
                        pre-existing tools and third-party components under their original licenses. We break the same
                        question down further in{" "}
                        <Link href="/blog/do-you-own-your-website" className={inlineLinkClass}>what it means to own your website</Link>.
                    </BlogText>

                    <BlogHeader>Who should stay on Shopify</BlogHeader>
                    <BlogText>
                        Stay on Shopify when the theme and its supported extensions already meet the customer
                        experience you signed off, and when the merchant team would rather keep editing the store
                        natively than operate a separate frontend. The performance test matters here: if the slow
                        pages can be traced to images, apps and theme code, the fix is work inside the platform, not a
                        replatform. Five conditions, all of which usually hold together:
                    </BlogText>
                    <BlogList
                        items={[
                            "The theme and supported extensions meet the accepted customer experience.",
                            "The merchant team values platform-native editing and operation.",
                            "Measured performance issues can be fixed without architectural change.",
                            "Required apps and workflows are well supported and economically acceptable.",
                            "The organization does not want to operate a separate frontend and release system.",
                        ]}
                    />

                    <BlogHeader>Who should try headless Shopify</BlogHeader>
                    <BlogText>
                        Headless earns evaluation when the experience you need cannot be built inside the theme
                        constraints you have accepted, or when several content and commerce systems have to appear in
                        one interface you control. The second test is organizational rather than technical: a
                        headless storefront needs a team that can own a release process and a deployment target. If
                        either half is missing, the extra integration work will not pay back.
                    </BlogText>
                    <BlogList
                        items={[
                            "A differentiated experience is impractical in the accepted theme constraints.",
                            "Multiple content, commerce or product systems must appear in one controlled interface.",
                            "The business needs a consistent experience across supported channels.",
                            "An established product and engineering operation needs frontend release independence.",
                            "The benefit you agreed on is worth the extra integration work and the maintenance that follows it.",
                        ]}
                    />
                    <BlogText>
                        Headless keeps Shopify as the system of record. Admin, product data, inventory, orders,
                        customers and checkout stay where they are, so the storefront changes without a product or
                        order-data migration and the merchant team keeps the interface it already knows. What moves to
                        your side is the storefront code, its hosting and its release process, plus any customer-facing
                        feature that a theme or an app used to provide. The storefront reads commerce data through
                        Shopify&apos;s Storefront API, so the integration surface you take on is that API plus whatever
                        else the page needs. Price that transfer before deciding, because it is the part that keeps
                        costing after launch.
                    </BlogText>
                    <BlogText>
                        Our{" "}
                        <Link href="/blog/shopify-headless" className={inlineLinkClass}>headless Shopify architecture and migration guide</Link>{" "}
                        goes through the storefront paths, the integration surface and the operating responsibility each
                        one transfers to your team.
                    </BlogText>

                    <BlogHeader>Who should go fully custom</BlogHeader>
                    <BlogText>
                        Replacing the commerce back end is a larger decision than replacing the storefront. Require a
                        documented reason such as unsupported business logic, regulatory or data constraints, or
                        materially different operating requirements. Include payments, tax, fraud, inventory, order
                        management, customer service, security and recovery in scope. Our{" "}
                        <Link href="/services/custom-engineering" className={inlineLinkClass}>custom engineering service</Link>{" "}
                        describes how work at that scope is specified and delivered.
                    </BlogText>

                    <BlogHeader>Can Shopify handle high traffic and complex back-end integrations?</BlogHeader>
                    <BlogText>
                        Shopify hosts the store on every plan (its pricing page lists web hosting as included on all
                        four plans), and back-end integrations run through apps or Shopify&apos;s APIs. In a headless or custom build, the
                        storefront hosting, caching, monitoring and each integration move to your side, so ask who load
                        tests them and who fixes them at 2 AM. We don&apos;t quote capacity figures we haven&apos;t measured.
                    </BlogText>

                    <BlogHeader>How to compare Shopify website proposals</BlogHeader>
                    <BlogText>
                        Compare proposals on scope, total cost, ownership, SEO handling and aftercare.
                    </BlogText>
                    <BlogList
                        items={[
                            "Scope: the pages, features and integrations listed, and the test that decides the work is accepted.",
                            "Total cost: build, platform plan, apps, payment fees, hosting and monthly support, on both sides.",
                            "Ownership: the store, domain, payment, code repository and analytics accounts in your name.",
                            "SEO: a URL inventory, redirect map and post-launch monitoring if any address changes.",
                            "After launch: who maintains it, how fast they respond, and what it costs.",
                        ]}
                    />

                    <BlogHeader>Make migration SEO-safe</BlogHeader>
                    <BlogText>
                        Search visibility survives a replatform when the URL inventory is captured before anything
                        moves, every changed address is mapped to a permanent redirect, and the new storefront renders
                        navigation and product information in a form a crawler can read. Product structured data and
                        merchant feeds have to keep matching the offers a shopper sees. Everything else in the list
                        below is verification.
                    </BlogText>
                    <BlogList
                        items={[
                            "Inventory current URLs, status codes, canonicals, metadata, content, internal links and structured data.",
                            "Preserve URLs where practical and map changed URLs to relevant permanent redirects.",
                            "Render crawlable navigation and product information with accurate index controls.",
                            "Keep product structured data and merchant feeds consistent with visible offers.",
                            "Validate robots, sitemaps and Search Console before and after release.",
                            "Expect possible fluctuations; do not promise ranking retention or a fixed recovery date.",
                        ]}
                    />
                    <BlogText>
                        <Link href="/blog/will-migrating-hurt-my-seo" className={inlineLinkClass}>What a migration does to search visibility</Link>{" "}
                        covers the same controls from the search side, including what to monitor after release.
                    </BlogText>

                    <BlogHeader>What it costs the business, and how we help</BlogHeader>
                    <BlogText>
                        The wrong choice shows up as a monthly app bill that keeps growing, a store that slows with each app, or staff running orders through workarounds. When slow pages or the app bill are the problem, cleaning up apps inside Shopify is the first fix, and we do that work too.
                    </BlogText>
                    <BlogText>
                        When the store needs something the theme and apps can&apos;t do, such as a product configurator or one storefront across several markets, we scope a headless or custom build with a written acceptance test. See <Link href="/services/ecommerce" className="text-cognac hover:underline font-medium">e-commerce development</Link>.
                    </BlogText>
                    <BlogHeader>Use project-specific commercial terms</BlogHeader>
                    <BlogText>
                        PandaCodeGen&apos;s website tiers are $1,500 Starter, $3,500 Growth and Scale from $5,000. An
                        online store sits in those website tiers: Starter with up to 50 products, Growth with 51 to 500, and Scale
                        with more than 500 or custom commerce logic. It is paid 30 percent at onboarding and 70 percent at launch. Builds with bookings, payments and a
                        portal start at $10,000 and are paid 30/40/30, with the last 30 percent after a live booking test. Refund, ownership,
                        performance, support and change-control rights follow the accepted contract, not a generic
                        platform comparison. The{" "}
                        <Link href="/pricing" className={inlineLinkClass}>pricing page</Link> lists what each tier covers.
                    </BlogText>

                    <section className="my-10">
                        <h2 className="mb-3 text-xl font-bold text-charcoal">Related reading</h2>
                        <p className="leading-relaxed text-stone-700">
                            The same decision framework applied to other platforms:{" "}
                            <Link href="/blog/webflow-vs-custom-website" className={inlineLinkClass}>Webflow compared with a custom website</Link>,{" "}
                            <Link href="/blog/wix-vs-custom-website" className={inlineLinkClass}>Wix compared with a custom website</Link> and{" "}
                            <Link href="/blog/squarespace-vs-custom-website" className={inlineLinkClass}>Squarespace compared with a custom website</Link>.
                        </p>
                    </section>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <Boxes className="mb-4 h-11 w-11 text-amber-300" />
                        <h2 className="mb-3 text-3xl font-bold">Tell us what you have</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            We will compare the current Shopify stack, requirements, costs, dependencies and SEO
                            controls before recommending optimization, headless Shopify or a separate custom build.
                        </p>
                        <QuoteModalButton cta="shopify_vs_custom_migration_plan" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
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
