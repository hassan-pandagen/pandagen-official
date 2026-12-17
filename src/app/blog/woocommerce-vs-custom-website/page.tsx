import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight, Boxes, Database, GitBranch, Store } from "lucide-react";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogList, BlogQuote, BlogText, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import { spec, asOf } from "@/data/spec-facts";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const QuoteModalButton = dynamicImport(() => import("@/components/ui/QuoteModalButton"));

const postId = "woocommerce-vs-custom-website";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "WooCommerce vs Custom Website (2026): When a Rebuild Pays Off";
const description =
    "WooCommerce or a custom website? Who maintains what, WooCommerce defaults to check, when a custom build pays off compared with plugins, and what we moved off WordPress.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    keywords: [
        "WooCommerce vs custom website",
        "custom ecommerce website",
        "headless WooCommerce",
        "WooCommerce alternatives",
        "migrate WooCommerce",
        "WooCommerce architecture",
        "should I leave WooCommerce",
        "WooCommerce vs Next.js",
        "is headless WooCommerce worth it",
        "WooCommerce plugin maintenance cost",
    ],
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-05-20",
        modifiedTime: "2026-12-17",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/woocommerce-vs-custom-website")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "WooCommerce REST API", url: "https://developer.woocommerce.com/docs/apis/rest-api/" },
    { name: "WooCommerce Store API", url: "https://developer.woocommerce.com/docs/apis/store-api/" },
    { name: "WooCommerce product CSV", url: "https://woocommerce.com/document/product-csv-importer-exporter/" },
    { name: "WooCommerce HPOS", url: "https://developer.woocommerce.com/docs/features/orders/high-performance-order-storage/" },
    { name: "WooCommerce caching guidance", url: "https://developer.woocommerce.com/docs/best-practices/performance/configuring-caching-plugins" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            description,
            image: ogImageUrlForPath("/blog/woocommerce-vs-custom-website"),
            datePublished: "2026-05-20",
            dateModified: "2026-12-17",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                knowsAbout: ["WooCommerce", "WordPress", "Ecommerce architecture", "Website migration", "Next.js"],
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Commerce platform strategy",
            inLanguage: "en-US",
            wordCount: 3375,
            timeRequired: "PT16M",
            about: [
                { "@type": "Thing", "name": "WooCommerce", "sameAs": ["https://woocommerce.com/", "https://en.wikipedia.org/wiki/WooCommerce"] },
                { "@type": "Thing", name: "Custom Website" },
                { "@type": "Thing", "name": "E-Commerce", "sameAs": ["https://en.wikipedia.org/wiki/E-commerce"] },
                { "@type": "Thing", "name": "Next.js", "sameAs": ["https://nextjs.org/", "https://en.wikipedia.org/wiki/Next.js"] },
            ],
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
            datePublished: "2026-05-20",
            dateModified: "2026-12-17",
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

export default function WooCommerceVsCustomWebsitePage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "WooCommerce vs custom")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Commerce architecture</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            WooCommerce vs Custom Website: <span className="italic text-cognac">Choose by Requirements</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            The main difference between WooCommerce and a custom website is who maintains the store&apos;s
                            moving parts. WooCommerce gives you open-source software, plugins and WordPress editing, and you
                            maintain the updates, hosting and security. A custom build is designed around your workflows,
                            and you or your developer own its code and services. Stay on WooCommerce unless a measured
                            problem survives tuning.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            WooCommerce defaults, HPOS, caching and CSV docs checked December 17, 2026.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="woocommerce-vs-custom-website" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="woocommerce-vs-custom-website" published="2026-05-20" readTime="16 min read" linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/" />

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">The short answer</h2>
                        <BlogList
                            items={[
                                "Use WooCommerce when its catalog, content, extension and editing model fit the business and the team can operate it.",
                                "Consider headless WooCommerce when the back office still fits but the customer experience needs a separately engineered frontend.",
                                "Consider a custom platform when the core data model or workflows are the differentiator and packaged commerce creates repeated constraints.",
                                "Before choosing, test one complete order, refund, stock update and staff-editing journey on the proposed stack.",
                            ]}
                        />
                    </section>

                    <BlogHeader id="dealbreakers">WooCommerce vs a custom website: the dealbreakers</BlogHeader>
                    <BlogText>
                        These are WooCommerce defaults worth checking before you blame the platform. Each one is read
                        from WooCommerce&apos;s own code or docs, with the date we checked it.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">What to check</th><th className="p-4">WooCommerce default</th><th className="p-4">Custom website</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><td className="p-4 font-bold">Checkout</td><td className="p-4">Blocks checkout on {spec("woocommerce-blocks-checkout-default").value}; classic checkout fields: {spec("woocommerce-classic-checkout-fields").value}; guest checkout {spec("woocommerce-guest-checkout-default").value} (checked {asOf("woocommerce-blocks-checkout-default")})</td><td className="p-4">Built to your flow on your payment provider</td></tr>
                                <tr><td className="p-4 font-bold">Shipping estimate</td><td className="p-4">&quot;Hide shipping costs until an address is entered&quot; is {spec("woocommerce-shipping-cost-requires-address-default").value} (checked {asOf("woocommerce-shipping-cost-requires-address-default")})</td><td className="p-4">Whatever rule you specify</td></tr>
                                <tr><td className="p-4 font-bold">Cart fragments</td><td className="p-4">Loaded {spec("woocommerce-cart-fragments-default").value} (checked {asOf("woocommerce-cart-fragments-default")})</td><td className="p-4">No WordPress cart script</td></tr>
                                <tr><td className="p-4 font-bold">APIs</td><td className="p-4">REST API: {spec("woocommerce-rest-api-scope").value}; Store API: {spec("woocommerce-store-api-scope").value} (checked {asOf("woocommerce-rest-api-scope")})</td><td className="p-4">The API is whatever your build exposes</td></tr>
                                <tr><td className="p-4 font-bold">Order storage</td><td className="p-4">HPOS {spec("woocommerce-hpos-default").value} (checked {asOf("woocommerce-hpos-default")})</td><td className="p-4">Your own database schema</td></tr>
                                <tr><td className="p-4 font-bold">Plugins</td><td className="p-4">Each plugin&apos;s developer updates and supports it; you test the updates</td><td className="p-4">Features built or bought one at a time</td></tr>
                                <tr><td className="p-4 font-bold">Hosting, security and code</td><td className="p-4">You pick the host and keep WordPress, the theme and plugins patched</td><td className="p-4">You or your developer run them; get the code, accounts and handover notes in your name in case the builder leaves</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader id="pay-off">Does a custom WooCommerce build pay off compared with a theme and plugins?</BlogHeader>
                    <BlogText>
                        A custom build pays off when your plugin licenses plus a maintenance retainer cost more each
                        year than a defined one-off build plus its running costs, or when checkout keeps breaking after
                        updates and you keep paying a developer to repair it. If neither is true, tuning the store you
                        have costs less. Our{" "}
                        <Link href="/blog/woocommerce-migration-cost" className="text-cognac hover:underline font-medium">WooCommerce migration cost breakdown</Link>{" "}
                        lists what the move itself costs.
                    </BlogText>

                    <BlogHeader id="downsides">What are the downsides of WooCommerce?</BlogHeader>
                    <BlogText>
                        WooCommerce limitations are mostly upkeep: you maintain WordPress, the theme, every plugin and
                        the hosting, and a plugin update can break checkout. The defaults in the table above are things
                        to check and configure, not flaws. Is WooCommerce good? Yes, for a store whose catalog and
                        workflows fit maintained plugins, with someone who keeps them updated.
                    </BlogText>

                    <BlogHeader id="alternatives">What are the alternatives to WooCommerce?</BlogHeader>
                    <BlogText>
                        The two main alternatives are a hosted platform such as Shopify, where the platform runs hosting
                        and updates for a monthly plan, and a custom website built around your workflows. Our{" "}
                        <Link href="/blog/shopify-vs-custom-website" className="text-cognac hover:underline font-medium">Shopify vs custom website comparison</Link>{" "}
                        covers the hosted side, with Shopify&apos;s plan prices and limits.
                    </BlogText>

                    <div className="my-8 grid gap-4 sm:grid-cols-4">
                        {[
                            { icon: Store, title: "WooCommerce", body: "Integrated WordPress content, catalog and plugin ecosystem." },
                            { icon: GitBranch, title: "Headless Woo", body: "Woo operations with a separately deployed customer frontend." },
                            { icon: Boxes, title: "Custom", body: "Purpose-built workflows and interfaces with selected services." },
                            { icon: Database, title: "Decision", body: "Capabilities, data, operations, ownership and exit." },
                        ].map(({ icon: Icon, title: cardTitle, body }) => (
                            <div key={cardTitle} className="rounded-xl border border-stone-200 bg-stone-50 p-5">
                                <Icon className="mb-3 h-5 w-5 text-cognac" />
                                <h3 className="mb-2 font-bold text-charcoal">{cardTitle}</h3>
                                <p className="text-sm leading-relaxed text-stone-600">{body}</p>
                            </div>
                        ))}
                    </div>

                    <BlogHeader id="framework">Four questions that decide this</BlogHeader>
                    <BlogText>
                        Start with the workflows your store must support. A large catalog or a long plugin list alone does not justify a rebuild. Find the task that fails, measure its business cost, and compare fixing it with replacing it.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">What to look at</th><th className="p-4">Staying is probably right</th><th className="p-4">A custom build starts to earn its place</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr>
                                    <td className="p-4 font-bold">Catalog</td>
                                    <td className="p-4">Products, variants and bulk updates fit the existing tools</td>
                                    <td className="p-4">Pricing, configuration or fulfillment rules require repeated manual work that a defined custom workflow would remove</td>
                                </tr>
                                <tr>
                                    <td className="p-4 font-bold">Extension load</td>
                                    <td className="p-4">Maintained extensions cover the required workflows and updates pass staging checks</td>
                                    <td className="p-4">A long extension list, renewals adding up, and checkout has broken from an update before</td>
                                </tr>
                                <tr>
                                    <td className="p-4 font-bold">Budget</td>
                                    <td className="p-4">Pre-revenue or thin margins, where every dollar belongs in stock or ads</td>
                                    <td className="p-4">You can fund a defined build and the running costs it removes are real money to you</td>
                                </tr>
                                <tr>
                                    <td className="p-4 font-bold">Who fixes it</td>
                                    <td className="p-4">No developer on call, and you rely on plugin support and forums</td>
                                    <td className="p-4">You can fund ongoing engineering as well as a CMS your staff can use</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Mostly in the left column? Tune what you already own first. Mostly in the right column? The
                        sections below are where the money and the risk sit.
                    </BlogText>

                    <BlogHeader id="define">First define what custom means</BlogHeader>
                    <BlogText>
                        Custom can mean a bespoke theme, a headless frontend using WooCommerce APIs, or a different
                        commerce application with selected providers for content, payments, search and operations.
                        Those are not equivalent. A useful proposal names every system of record, third-party service,
                        integration, deployment and team responsibility. Our own definitions sit under{" "}
                        <Link href="/services/woocommerce" className="text-cognac hover:underline font-medium">WooCommerce development</Link>{" "}
                        and{" "}
                        <Link href="/services/custom-engineering" className="text-cognac hover:underline font-medium">custom engineering</Link>.
                    </BlogText>

                    <BlogHeader id="comparison">Requirements-led comparison</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Compare these three on what each one asks of your team, because on raw capability they converge and the table stops telling you anything. WooCommerce keeps editing, features and operations in one place. Headless splits the storefront off and leaves the back office where it is. Custom commerce moves every one of those decisions onto whoever builds and runs it.
                        </BlogText>
                    </div>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[1050px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Area</th><th className="p-4">WooCommerce</th><th className="p-4">Headless WooCommerce</th><th className="p-4">Custom commerce</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><td className="p-4 font-bold">Editing</td><td className="p-4">WordPress and Woo admin</td><td className="p-4">Woo admin plus preview integration</td><td className="p-4">Chosen CMS and operational interface</td></tr>
                                <tr><td className="p-4 font-bold">Features</td><td className="p-4">Core plus extensions and custom code</td><td className="p-4">Same backend with frontend API work</td><td className="p-4">Explicitly designed or integrated</td></tr>
                                <tr><td className="p-4 font-bold">Performance</td><td className="p-4">Depends on implementation and operations</td><td className="p-4">Frontend control with backend and API constraints</td><td className="p-4">Depends on architecture and implementation</td></tr>
                                <tr><td className="p-4 font-bold">Updates</td><td className="p-4">Core, WordPress, theme and extensions</td><td className="p-4">Woo stack plus frontend dependencies</td><td className="p-4">Updates to the website, its software and connected services</td></tr>
                                <tr><td className="p-4 font-bold">Ownership</td><td className="p-4">Code, data, licenses and accounts vary</td><td className="p-4">More repositories and deployment boundaries</td><td className="p-4">Defined by contract and provider terms</td></tr>
                                <tr><td className="p-4 font-bold">Exit</td><td className="p-4">Products export; other data needs inventory</td><td className="p-4">Backend plus frontend and integration handoff</td><td className="p-4">Data, code, documentation and service portability</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogQuote>
                        WooCommerce, a headless WooCommerce storefront and a custom platform solve different problems. The right one follows your requirements, not a universal ranking.
                    </BlogQuote>

                    <BlogHeader id="features">Capabilities and plugin fit</BlogHeader>
                    <BlogText>
                        WooCommerce can be a strong fit when mature plugins (WooCommerce calls them extensions) cover subscriptions, bookings,
                        memberships, taxes, shipping, feeds or payment methods. Evaluate the exact extension, its data
                        ownership, support, update record and compatibility. A custom build must recreate or integrate
                        each required capability, including edge cases that a feature checklist often misses.
                    </BlogText>
                    <InsightBox variant="tip" label="Build a capability matrix">
                        Write down every journey a customer or a staff member takes, every integration, every exception, every report, every role and every compliance control. Then mark each one keep, configure, replace, redesign or retire, with a test and
                        responsible owner.
                    </InsightBox>

                    <BlogHeader id="editing">Content and merchandising workflow</BlogHeader>
                    <BlogText>
                        Ask who creates products, landing pages, promotions, navigation and localized content. Test
                        preview, approvals, scheduling, reusable sections, product relationships and rollback.
                        WooCommerce&apos;s integrated WordPress editing may be more valuable than a custom frontend for
                        some teams. A separated storefront needs deliberate preview and publishing integration.
                    </BlogText>

                    <BlogHeader id="performance">Performance is implementation-specific</BlogHeader>
                    <BlogText>
                        Do not compare an unoptimized production store with an empty custom demo. Use the same catalog,
                        content, third-party scripts and customer journeys. Compare field and lab evidence across home,
                        category, product, search, cart and checkout. WooCommerce documents performance and caching
                        practices, including keeping customer-specific pages dynamic. A headless frontend can improve
                        rendering control. It does not make your backend, your APIs, search, payments or operations any faster.
                        Where a store is measurably slow, the diagnostic route is set out in{" "}
                        <Link href="/blog/woocommerce-too-slow" className="text-cognac hover:underline font-medium">why a WooCommerce store runs slowly</Link>. Where it
                        is converting badly and the cause has not been established,{" "}
                        <Link href="/blog/woocommerce-low-conversion-rate" className="text-cognac hover:underline font-medium">diagnose the conversion rate first</Link>,
                        because a rebuild that fixes the wrong stage changes the number without explaining it.
                    </BlogText>
                    <BlogText>
                        On an uncached WooCommerce request, PHP, database queries, theme code and relevant plugin hooks can contribute to response time. A cached public product or category page can avoid much of that work. Cart, checkout and account pages contain customer-specific state, so WooCommerce documents excluding them from full-page caches. Profile these routes separately. A pre-rendered storefront still needs live services for stock, pricing, payments and orders.
                    </BlogText>

                    <BlogHeader id="security">Security and dependency responsibility</BlogHeader>
                    <BlogText>
                        WooCommerce means somebody keeps WordPress itself, the themes, the extensions, the hosting and the privileged
                        access. A custom platform still depends on frameworks, packages, infrastructure and vendors.
                        Compare patch ownership, least privilege, secrets, logging, backups, recovery, testing and
                        incident response. Fewer plugins do not prove zero vulnerabilities, and more components do not
                        prove that a store is compromised.
                    </BlogText>

                    <BlogHeader id="seo">SEO and discoverability</BlogHeader>
                    <BlogText>
                        Either architecture can render crawlable content, metadata, canonicals, internal links,
                        structured data and sitemaps. During a migration, inventory URLs, preserve useful URLs where
                        practical, redirect changed URLs to relevant successors and monitor Search Console. A framework
                        does not automatically create rankings, and a migration cannot guarantee traffic retention or
                        recovery timing. What to expect from a platform move is covered in{" "}
                        <Link href="/blog/will-migrating-hurt-my-seo" className="text-cognac hover:underline font-medium">will migrating hurt your SEO</Link>.
                    </BlogText>

                    <BlogHeader id="data">Data model and portability</BlogHeader>
                    <BlogText>
                        Inventory products, variants, media, customers, consent, orders, refunds, subscriptions,
                        coupons, tax, shipping, payment references and extension-owned fields. WooCommerce includes a
                        built-in Product CSV Importer and Exporter and APIs, but not every extension&apos;s records share one universal export.
                        A custom system needs documented schemas, export procedures and reconciliation controls as well.
                    </BlogText>

                    <BlogHeader id="hpos">High-Performance Order Storage</BlogHeader>
                    <BlogText>
                        WooCommerce&apos;s HPOS uses dedicated order tables and is {spec("woocommerce-hpos-default").value}, released in October 2023. Existing stores may be on legacy storage, HPOS or compatibility
                        synchronization. Confirm the authoritative data store and extension compatibility before
                        estimating performance or migration work. HPOS is an operational input, not proof that either
                        architecture wins every comparison.
                    </BlogText>

                    <BlogHeader id="cost">Compare total operating cost, not a headline build price</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                        Compare three years of the same commerce capability across these six cost lines, priced from your own invoices.
                    </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Discovery, design, implementation, data migration and testing",
                            "Hosting, CDN, storage, search, email, monitoring and provider usage",
                            "Themes, extensions, software subscriptions and payment fees",
                            "Security maintenance, updates, incident response and backups",
                            "Content, merchandising, development and support time",
                            "Future changes, integration replacement and exit cost",
                        ]}
                    />
                    <BlogHeader id="what-we-moved">What we moved off WordPress, and what we run ourselves</BlogHeader>
                    <BlogText>
                        <Link href="/work/mycustompatches" className="text-cognac hover:underline font-medium">MyCustomPatches</Link>, an independent client, was a
                        decade-old WordPress store. We rebuilt it in custom Next.js in about 22 days, with 13 templates
                        and zero downtime at cutover. Two limits: it&apos;s a quote-request site with no checkout, so it
                        shows a WordPress migration, not a WooCommerce checkout replacement, and our record doesn&apos;t
                        say whether the 22 days were calendar or business days.
                    </BlogText>
                    <BlogText>
                        <Link href="/work/panda-patches" className="text-cognac hover:underline font-medium">Panda Patches</Link> is a store owned by our founder, not an
                        independent client. It runs on a custom Next.js storefront with a Sanity editor, Square
                        checkout and Vercel hosting, and connects orders, mockup approvals, payments and production
                        tasks in one place. Try following one order through your WooCommerce plugins: wherever someone
                        checks an inbox or copies a detail by hand, count that time alongside plugin fees.
                    </BlogText>
                    <BlogText>
                        Use the same period, capabilities, traffic assumptions, service levels and internal labor rates.
                        Do not present a fixed WooCommerce or custom cost as universal. PandaCodeGen&apos;s published
                        project tiers are starting points for defined scope, not an industry price benchmark.
                        Comparable inputs are collected in our{" "}
                        <Link href="/blog/woocommerce-migration-cost" className="text-cognac hover:underline font-medium">WooCommerce migration cost breakdown</Link>, the
                        wider{" "}
                        <Link href="/blog/website-migration-cost-2026" className="text-cognac hover:underline font-medium">website migration cost guide</Link>{" "}
                        and a{" "}
                        <Link href="/blog/wordpress-vs-custom-code-real-cost-3-years" className="text-cognac hover:underline font-medium">three-year platform running cost comparison</Link>.
                    </BlogText>

                    <BlogHeader id="when-woo">When WooCommerce is likely the better fit</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                        Our recommendation: keep WooCommerce when a scoped repair can meet the store's requirements. Use these five checks to decide whether there is a real constraint left for a rebuild to solve.
                    </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Required commerce workflows are well served by maintained WooCommerce capabilities.",
                            "The team values WordPress content and merchandising workflows.",
                            "The current store can meet measured performance and reliability requirements after repair.",
                            "The business has clear ownership for extension updates, security and operations.",
                            "A rebuild would cost more without solving an important customer or staff problem.",
                        ]}
                    />
                    <BlogText>
                        WooCommerce offers an open-source store, an established extension ecosystem and a choice of hosts. Before replacing it, document the remaining constraint. The following are reasons to investigate a custom option, rather than proof that WooCommerce itself cannot do the job:
                    </BlogText>
                    <BlogList
                        items={[
                            "Hosting, caching, database and plugin count have already been tuned and the measured problem remains.",
                            "Checkout or another critical path breaks after core, WooCommerce or extension updates, and a developer is repeatedly paid to repair it.",
                            "Required business logic such as unusual pricing, B2B tiers, bundle rules or a deep internal integration is being assembled from stacked extensions.",
                            "Extension licenses and a maintenance retainer add up to more per year than a defined one-off build plus its running costs.",
                            "A required capability depends on an extension that is unmaintained, unsupported or incompatible with the version you must run.",
                        ]}
                    />

                    <BlogHeader id="when-headless">When headless WooCommerce may fit</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Headless fits the narrow case where the back office genuinely works and the storefront genuinely does not, and it is the wrong answer to a store that is only slow. Five conditions have to hold together, and the fifth decides it: the measured benefit has to justify operating two deployments instead of one.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "WooCommerce remains a suitable catalog and order system.",
                            "The storefront needs a separately engineered experience or delivery model.",
                            "The team can operate frontend and backend deployments, APIs, preview and cache invalidation.",
                            "Cart, checkout, account, search and integration behavior have written acceptance tests.",
                            "The measured benefit justifies extra system boundaries and support responsibility.",
                        ]}
                    />
                    <BlogText>
                        Price the loss as well as the gain. Front-end extensions that render through WordPress hooks,
                        shortcodes or the theme stop working the moment the storefront is a separate application.
                        Reviews, wishlists, loyalty, upsell prompts and chat tied to store data all have to be rebuilt,
                        replaced with a service or dropped. You also end up operating two deployments, two dependency
                        sets and two update schedules rather than one. That can be the right trade when the back office
                        genuinely fits and the storefront genuinely does not. If speed is the only goal, compare this extra integration work with tuning the existing storefront first.
                    </BlogText>
                    <BlogText>
                        <Link href="/blog/what-is-headless-commerce" className="text-cognac hover:underline font-medium">What headless commerce means</Link>{" "}
                        sets out the shared vocabulary for that model before the comparison starts.
                    </BlogText>

                    <BlogHeader id="when-custom">When a custom commerce platform may fit</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            A custom platform earns its cost when the thing that makes the business work is the thing a packaged platform will not do, rather than when the packaged platform is merely irritating. Five conditions apply, and two of them are about money and ownership rather than technology: somebody has to fund the build and then own the product afterwards.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "The core product, pricing, workflow or integration model is genuinely differentiated.",
                            "Repeated packaged-platform constraints create measurable cost or operating risk.",
                            "The business can fund discovery, build, validation and long-term product ownership.",
                            "Every retained commerce capability has a replacement or integration plan.",
                            "Data portability, documentation, monitoring and incident ownership are contractual.",
                        ]}
                    />

                    <BlogHeader id="migration">Migration and cutover controls</BlogHeader>
                    <BlogText>
                        Create a URL map, data inventory, capability matrix and baseline before building. Run test
                        migrations, reconcile counts and financial totals, test every critical transaction, plan the
                        final data delta and define rollback triggers. Keep the old store available as the agreed plan
                        permits. No responsible provider should promise universal zero interruption or guaranteed SEO
                        outcomes. The technical route for a WordPress-based move is described in{" "}
                        <Link href="/blog/how-to-migrate-wordpress-to-nextjs" className="text-cognac hover:underline font-medium">migrating WordPress to Next.js</Link>, and
                        we scope that work under{" "}
                        <Link href="/services/wordpress-migration" className="text-cognac hover:underline font-medium">WordPress migration</Link>.
                    </BlogText>

                    <BlogHeader id="how-long">How long does a custom build actually take?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Published comparisons tend to say custom development runs to &ldquo;several months&rdquo;
                            against days or weeks for a plugin-based store. That is true of some custom projects and it
                            is not a property of custom code. Timeline follows scope, integration count and how fast
                            the client can make decisions, so the honest version is a range with the drivers named. Our{" "}
                            <Link href="/blog/how-long-does-a-custom-website-take" className="text-cognac hover:underline font-medium">custom website timeline guide</Link>{" "}
                            gives our published ranges by project size.
                        </BlogText>

                        {/* 8 Oct 2026: MyCustomPatches said "rankings stable within two weeks of launch"; the approved record (case-study-facts.json, rankings) is no ranking losses in the 30 days after launch. Enterprise Ops said "twenty-six Supabase Edge Functions" (the 15 Sep count; the owner's 30 Sep record is 36) and "ten months" (it started November 2025). */}
                        <BlogText>
                            Two of our own projects mark out that range, and both are published with their details so
                            you can check the claim rather than take it. <Link href="/work/mycustompatches" className="text-cognac hover:underline font-medium">MyCustomPatches</Link>{" "}
                            moved every page, product and blog post onto a custom Next.js build in <strong>about 22
                            days</strong>, with a full crawl validation before DNS cutover and no ranking losses recorded
                            in the 30 days after launch. At the other end,{" "}
                            <Link href="/work/enterprise-ops" className="text-cognac hover:underline font-medium">an operations platform</Link>{" "}
                            with 36 Supabase Edge Functions (the count on 30 September 2026), live profit calculations and real user roles has been in{" "}
                            <strong>continuous development since November 2025</strong> and is still being added to. Same team, same stack, a very different elapsed time,
                            driven entirely by what was being built.
                        </BlogText>

                        <BlogList
                            items={[
                                "A marketing site or catalogue migration with a settled design is usually weeks, not months. Content volume moves the number far less than people expect, because extraction is scripted rather than retyped.",
                                "Every live integration adds real time: payment providers, ERP or inventory sync, CRM, subscription logic and anything with its own sandbox and approval process.",
                                "Decision latency is the most underestimated input. A build waiting three days for each round of feedback is a slower project than a harder build with a decision-maker available.",
                                "A store migration also carries the URL inventory, redirect mapping and post-launch monitoring, which run alongside the build rather than after it.",
                            ]}
                        />

                        <InsightBox variant="info">
                            When a provider quotes you a timeline, ask what it assumes about your side: how quickly
                            feedback comes back, who signs off, and whether content and assets already exist. Most
                            overruns are not engineering overruns. If the answer to those three does not change the
                            estimate at all, the estimate was not built from your project.
                        </InsightBox>
                    </div>

                    <BlogHeader id="decision">A practical decision sequence</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Run these in order, because each step stays cheap enough to change your mind before the next one commits you. The sequence puts requirements before profiling and profiling before comparison, which reverses how most replatform conversations actually start. Six steps, and the prototype at step four is what catches the expensive surprise while it is still free.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Write measurable business, customer, staff and compliance requirements.",
                            "Profile the current store and identify actual constraints.",
                            "Compare repair, headless and replacement against the same capability matrix.",
                            "Prototype the riskiest data, payment, search or editing boundary.",
                            "Model implementation and operating cost with named assumptions.",
                            "Contract acceptance, ownership, support, remedy and exit before onboarding.",
                        ]}
                    />

                    <BlogHeader id="verdict">So which should you choose?</BlogHeader>
                    <BlogText>
                        Stay on WooCommerce if the store is small, if nobody has tuned it yet, or if it already runs
                        quickly and reliably and maintenance is not eating anyone&apos;s week. Move when you have
                        already tuned it and the measured problem is still there, when the extension and retainer bill
                        has quietly become a rebuild&apos;s worth of money every year, or when the business logic you
                        need is being assembled out of stacked plugins. Choose headless only when the back office
                        genuinely fits and the storefront genuinely does not, because it is the option that leaves you
                        running two systems.
                    </BlogText>
                    <BlogText>
                        The blunt version, and it is an opinion rather than a finding: WooCommerce is an excellent place
                        to start and an awkward place to scale. The day it stops being the cheapest way to sell and
                        starts being the thing you spend your week managing, you have outgrown it. Until then, a rebuild
                        may cost more than it solves.
                    </BlogText>

                    <BlogHeader id="terms">PandaCodeGen scope and ownership</BlogHeader>
                    <BlogText>
                        PandaCodeGen&apos;s website tiers are $1,500 Starter, $3,500 Growth and $5,000 Scale. An online
                        store sits in those tiers, usually Scale for a large catalogue or custom commerce logic, and is
                        paid 30 percent at onboarding and 70 percent at launch. Builds with bookings, payments and a
                        portal start at $10,000 and are paid 30/40/30, with the last 30 percent after a live booking
                        test. The code and design files we create for you are handed over with the production accounts.
                        PandaCodeGen retains reusable internal tools, templates and pre-existing code, while third-party
                        components keep their original licenses. Client domain, hosting, repository and business
                        accounts can remain client-controlled when agreed. Current tiers are listed on the{" "}
                        <Link href="/pricing" className="text-cognac hover:underline font-medium">pricing page</Link>, and what transfers at
                        handover is covered in{" "}
                        <Link href="/blog/do-you-own-your-website" className="text-cognac hover:underline font-medium">who owns your website</Link>.
                    </BlogText>
                    <BlogText>
                        Examples of the commerce systems we build are in our{" "}
                        <Link href="/work" className="text-cognac hover:underline font-medium">client work</Link>, including the{" "}
                        <Link href="/work/panda-patches" className="text-cognac hover:underline font-medium">Panda Patches store</Link>, and
                        ongoing storefront work sits under{" "}
                        <Link href="/services/ecommerce" className="text-cognac hover:underline font-medium">e-commerce development</Link>.
                    </BlogText>

                    {postFAQs.length > 0 && (
                        <>
                            <BlogFaq faqs={postFAQs} heading="Frequently asked questions" id="faq" />
                        </>
                    )}

                    <BlogHeader>Primary sources</BlogHeader>
                    <ul className="mb-12 space-y-3 text-sm text-stone-600">
                        {sources.map((source) => (
                            <li key={source.url}>
                                <a href={source.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">
                                    {source.name}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <h2 className="mb-3 font-serif text-3xl">Choose the smallest architecture that meets the brief</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            We will compare improving your store, replacing only the storefront and rebuilding the full system. The quote will explain what happens to products, customers, orders and payments, and how your staff will use the result.
                        </p>
                        <QuoteModalButton cta="woocommerce_vs_custom_plan" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
                            Ask us about your store <ArrowRight className="h-4 w-4" />
                        </QuoteModalButton>
                    </section>

                    <TopicUpLink postId={postId} />

                    <RelatedPosts currentPostId={postId} />
                </article>
            </main>
        </>
    );
}
