import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Gauge } from "@/components/ui/EditorialIcons";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogList, BlogQuote, BlogText, InsightBox, StatCard } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const QuoteModalButton = dynamicImport(() => import("@/components/ui/QuoteModalButton"));
const CalModalButton = dynamicImport(() => import("@/components/ui/CalModalButton"));
const PageSpeedAnimation = dynamicImport(() => import("@/components/blog/PageSpeedAnimation"));

const postId = "shopify-dawn-theme-slow";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "Shopify Dawn Theme Slow? Find the Cause";
const description =
    "A slow Dawn store is usually slowed by what was added to it: images, apps, sections and custom code. How to find the cause, and where Horizon fits.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "Shopify Dawn theme slow",
        "Shopify Dawn performance",
        "speed up Dawn theme",
        "Shopify Core Web Vitals",
        "Shopify theme performance",
        "why is my Dawn theme slow",
        "is Dawn fast",
        "Dawn vs Horizon",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-03-07",
        modifiedTime: "2026-12-16",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/shopify-dawn-theme-slow")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "Shopify Dawn source repository", url: "https://github.com/Shopify/dawn" },
    { name: "Shopify Dawn releases", url: "https://github.com/Shopify/dawn/releases" },
    { name: "Shopify Horizon source repository", url: "https://github.com/Shopify/horizon" },
    { name: "Shopify platform performance (CDN, compression, HTTP/3, Early Hints)", url: "https://shopify.dev/docs/storefronts/themes/best-practices/performance/platform" },
    { name: "Shopify Theme Check checks", url: "https://shopify.dev/docs/storefronts/themes/tools/theme-check/checks" },
    {
        name: "Shopify theme performance best practices",
        url: "https://shopify.dev/docs/storefronts/themes/best-practices/performance",
    },
    {
        name: "Shopify theme architecture",
        url: "https://shopify.dev/docs/storefronts/themes/architecture",
    },
    {
        name: "Shopify storefront app performance",
        url: "https://shopify.dev/docs/apps/build/performance/storefront",
    },
    {
        name: "Shopify web performance reports",
        url: "https://help.shopify.com/en/manual/online-store/web-performance/web-performance-reports",
    },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            description,
            datePublished: "2026-03-07",
            dateModified: "2026-12-16",
            image: ogImageUrlForPath(`/blog/${postId}`),
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["Shopify", "Shopify themes", "Liquid", "Core Web Vitals", "Web performance optimization", "Next.js", "Headless commerce"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Shopify performance",
            inLanguage: "en-US",
            wordCount: 3427,
            timeRequired: "PT17M",
            about: [
                { "@type": "Thing", name: "Shopify Dawn", sameAs: ["https://github.com/Shopify/dawn"] },
                { "@type": "Organization", name: "Shopify", sameAs: ["https://www.shopify.com"] },
                { "@type": "Thing", name: "Shopify Online Store 2.0" },
                { "@type": "Thing", name: "Core Web Vitals" },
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
            primaryImageOfPage: { "@type": "ImageObject", url: ogImageUrlForPath(`/blog/${postId}`) },
            datePublished: "2026-03-07",
            dateModified: "2026-12-16",
            breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` },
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

export default function ShopifyDawnThemeSlowPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "Dawn performance")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Shopify performance</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Shopify Dawn Theme Slow? <span className="italic text-cognac">Diagnose the Store</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            A slow Dawn store is usually slowed by what was added to it: oversized images and video,
                            installed apps and third-party scripts, too many sections, and custom theme code. Check your
                            Shopify Web Performance report first to see which pages and devices are slow. Shopify now
                            calls Horizon the flagship of its newer themes, but Dawn is still maintained, and the
                            diagnosis below applies to either theme.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Reviewed December 16, 2026 against current Shopify documentation and the Dawn and Horizon repositories.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="shopify-dawn-theme-slow" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="shopify-dawn-theme-slow" published="2026-03-07" readTime="9 min read" linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/" />

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">The short answer</h2>
                        <BlogText>
                            Dawn is slow on a specific store for one of four reasons, and all four are things you added
                            rather than things the theme shipped with: oversized images and video, too many sections on
                            a template, the apps and third-party code you installed, and custom code someone put in the
                            theme. Shopify&apos;s{" "}
                            <a href="https://shopify.dev/docs/storefronts/themes/best-practices/performance" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>theme performance best practices</a>{" "}
                            cover the same ground under images, Liquid, JavaScript and apps, and CSS and fonts. They
                            separately list what the platform already handles for you, including a Cloudflare-backed
                            CDN, Brotli and gzip compression, HTTP/3 and Early Hints. Read December 16, 2026. None of
                            those is the thing you are about to fix.
                        </BlogText>
                        <BlogText>
                            Find your own cause in two moves. Open Shopify&apos;s{" "}
                            <a href="https://help.shopify.com/en/manual/online-store/web-performance/web-performance-reports" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>Web Performance report</a>{" "}
                            and read the 75th percentile by page type and device to see which routes and which real
                            visitors have a problem. Then reproduce the worst route in a repeated lab test and take the
                            median. Shopify&apos;s linter, Theme Check, flags oversized JavaScript bundles, so run it before
                            you start removing things.
                        </BlogText>
                    </section>

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">Start with four evidence layers</h2>
                        <p className="mb-4 leading-relaxed text-stone-700">
                            Gather all four before changing anything, because each one answers a question the others
                            cannot. Field data says which real visitors are affected but not why. A lab trace says why
                            but not how common it is. The per-route inventory names the specific asset or script. And a
                            clean Dawn preview is the only thing that separates what the theme does from what your
                            configuration does to it.
                        </p>
                        <BlogList
                            items={[
                                "Shopify real-user LCP, INP and CLS by URL, page type, device and time.",
                                "Repeatable lab tests for representative home, collection, product and cart states.",
                                "A network, main-thread, media and third-party inventory for each affected route.",
                                "A controlled preview that separates base Dawn from the production configuration.",
                            ]}
                        />
                    </section>

                    <div className="my-10">
                        <PageSpeedAnimation />
                    </div>

                    <BlogHeader id="symptoms">Why is my Dawn theme slow? Common symptoms</BlogHeader>
                    <BlogText>
                        These are the complaints Dawn store owners post most often in the Shopify Community, and where
                        each one usually leads.
                    </BlogText>
                    <BlogList
                        items={[
                            "A mobile PageSpeed score around 50 to 55. Usually the hero image, app scripts and fonts loading before the first paint. Read our guide to the Google PageSpeed score before you chase the number.",
                            "The store got slower after a Dawn update or a new app. Compare the update or install date with your Web Performance report, then test the old theme copy against the new one.",
                            "Product or collection pages are slow while the homepage is fine. Look at image counts, variant and product loops, and apps that only load on those pages, like reviews or upsells.",
                            "Mobile is much slower than desktop. Phones have slower processors, so heavy JavaScript hurts most there. Start with the scripts list in step 3.",
                        ]}
                    />
                    <BlogText>
                        For speed work across any Shopify theme, not only Dawn, use our{" "}
                        <Link href="/blog/shopify-store-speed-optimization" className="text-cognac hover:underline">
                            Shopify speed optimization guide
                        </Link>{" "}
                        and our{" "}
                        <Link href="/blog/how-to-achieve-100-pagespeed" className="text-cognac hover:underline">
                            PageSpeed score guide
                        </Link>
                        .
                    </BlogText>

                    <BlogHeader id="is-dawn-fast">Is Dawn fast?</BlogHeader>
                    <BlogText>
                        Out of the box, yes. Shopify describes Dawn as HTML-first, with JavaScript only as needed, and
                        serves it through its Cloudflare-backed CDN. Speed problems on a Dawn store almost always come
                        from what was added to it, which is why the steps below start with your apps and images, not
                        the theme.
                    </BlogText>

                    <BlogHeader>What Dawn is in 2026, and where Horizon fits</BlogHeader>
                    <BlogText>
                        Shopify describes Dawn as an HTML-first, JavaScript-only-as-needed reference theme with
                        performance and Online Store 2.0 features built in. It uses server-rendered Liquid HTML,
                        progressive enhancement, sections, blocks, snippets and supporting assets. A merchant&apos;s
                        production store can differ substantially after apps, sections, media, tracking and custom code
                        are added.
                    </BlogText>
                    <BlogText>
                        Dawn shipped in 2021 as the reference theme for Online Store 2.0. Shopify has since released{" "}
                        <a href="https://github.com/Shopify/horizon" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>Horizon</a>,
                        which its repository calls &ldquo;the flagship of a new generation of first party Shopify
                        themes&rdquo;, built on theme blocks. Dawn is still source-available and still updated: the{" "}
                        <a href="https://github.com/Shopify/dawn/releases" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>public repository</a>{" "}
                        shipped version 16.2.0 on November 16, 2026, read December 16, 2026. If you are on Dawn today,
                        you are on a maintained theme that has probably been customized for several years, and the
                        customization history is where the evidence usually is.
                    </BlogText>
                    <InsightBox variant="info" label="Why there is no Dawn score ceiling here">
                        You will not find a PageSpeed figure that Dawn supposedly cannot pass. Shopify publishes no such
                        universal ceiling, and scores move with the route, the content, the code layered on top of the
                        theme, the test environment and the individual run. Treating a headless rebuild as the only way
                        past an imagined ceiling skips the diagnosis entirely. Measure your own routes across repeated
                        runs, work out which layer owns the time, and decide from that.
                    </InsightBox>

                    <BlogHeader id="horizon-vs-dawn">Is Horizon faster than Dawn? What we measured on 42 live stores</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Not in a way that settles it. On December 16, 2026 we tested 29 live Dawn stores and 13 live
                            Horizon stores on mobile. Horizon stores scored a little higher on the homepage and lower on
                            product pages, but the middle half of stores on each theme overlap almost completely, so the
                            gaps don&apos;t separate the themes. Treat these results as directional, not a ranking.
                        </BlogText>
                    </div>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Is Horizon faster than Dawn? What we measured on 42 live stores">
                        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Our sample, December 2026: median across stores, mobile</th><th className="p-4">Dawn (29 stores)</th><th className="p-4">Horizon (13 stores)</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">Lighthouse score, home (middle half of stores)</th><td className="p-4">67 (60 to 88)</td><td className="p-4">72 (61 to 85)</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Lighthouse score, product (middle half of stores)</th><td className="p-4">73 (60 to 82)</td><td className="p-4">64 (56 to 91)</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Lab LCP, home / product</th><td className="p-4">5.2 s / 4.3 s</td><td className="p-4">3.3 s / 3.2 s</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Page weight, home / product</th><td className="p-4">3.6 MB / 3.1 MB</td><td className="p-4">4.5 MB / 3.9 MB</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Own JavaScript, home / product</th><td className="p-4">480 KB / 559 KB</td><td className="p-4">527 KB / 610 KB</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Third-party JavaScript, home / product</th><td className="p-4">435 KB / 677 KB</td><td className="p-4">1,061 KB / 1,079 KB</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Real-user LCP, home</th><td className="p-4">1.3 s (14 stores with data)</td><td className="p-4">1.6 s (12 stores with data)</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Two results pull in opposite directions. In the lab, Horizon stores painted their largest
                        element sooner (3.3 s against 5.2 s on the homepage). Real visitors, measured by Chrome, saw the
                        opposite: 1.6 s on Horizon homepages against 1.3 s on Dawn. Lab tests use one slow simulated
                        phone; real visitors bring their own devices and often have parts of the store cached already.
                        Lighter didn&apos;t mean faster either: Horizon pages were heavier (4.5 MB against 3.6 MB on the
                        homepage) yet painted sooner in the lab. Both real-user figures are well inside Google&apos;s 2.5 second &ldquo;good&rdquo; line, and they
                        cover only stores busy enough to have page-level Chrome data, so they lean toward larger stores.
                        Horizon stores also carried more third-party JavaScript: 2.4 times as much on the homepage and
                        1.6 times on product pages. That could be the theme, or the kind of store that picks a new
                        theme; this data can&apos;t tell which.
                    </BlogText>
                    <BlogText>
                        How we measured it. We searched for Shopify store showcases, theme examples and store examples
                        in 18 niches, opened every store those pages linked to, and read the theme each store was built
                        from in its own page code. Shopify writes it into every page as the theme&apos;s
                        <code className="rounded bg-stone-100 px-1.5 py-0.5 text-sm">schema_name</code>; we kept only
                        stores where it was exactly &ldquo;Dawn&rdquo; or &ldquo;Horizon&rdquo;, so other themes and
                        heavily rebuilt themes that changed that name are left out. We found 33 Dawn and 15 Horizon
                        stores; 4 and 2 of them were dropped when PageSpeed Insights timed out. For each store we tested
                        the homepage and the first product page linked from it, three times each in PageSpeed Insights
                        (mobile, Lighthouse 13.8.0, run from Google&apos;s servers), and took the median of the three. The
                        table shows the median across stores. &ldquo;Own JavaScript&rdquo; is anything served from the
                        store&apos;s own domain or Shopify; everything else counts as third-party.
                    </BlogText>
                    <BlogText>
                        The limits: these are different stores, not one store on both themes, and their product pages
                        differ. 13 Horizon stores is a small sample. Stores found through showcase lists lean toward
                        polished, established brands, and the Horizon ones may be newer and more design-led. If speed is
                        the reason you&apos;re thinking about Horizon, test it on a duplicate of your own store, with your
                        own apps, before you switch.
                    </BlogText>

                    <BlogHeader>What is actually in the page, and who owns it</BlogHeader>
                    <BlogText>
                        Before you change anything, split the payload by owner. The bytes and the main-thread time
                        belong to four different parties, and only one of them is the theme. In the 29 live Dawn stores
                        we measured in December 2026, third-party JavaScript was about as heavy as the store&apos;s own
                        JavaScript on the homepage (median 435 KB against 480 KB, and &ldquo;own&rdquo; includes
                        Shopify&apos;s scripts) and heavier on product pages (677 KB against 559 KB). Your apps, media and
                        content stay with the store when you change themes, which is why a theme switch can change less
                        than expected.
                    </BlogText>

                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: What is actually in the page, and who owns it">
                        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Layer</th><th className="p-4">Who controls it</th><th className="p-4">What to do about it</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">App scripts</th><td className="p-4">App vendors, via app embeds and injected storefront code</td><td className="p-4">Inventory, justify, restrict to the routes that need them, remove the rest</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Platform scripts</th><td className="p-4">Shopify</td><td className="p-4">Budget around them. They are not a theme-level lever</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Media</th><td className="p-4">You, through uploads and section settings</td><td className="p-4">Size, format and loading priority per rendered slot</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Theme and custom code</th><td className="p-4">You and whoever has edited the theme</td><td className="p-4">Compare against a clean preview to isolate what was added</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogQuote>
                        The theme name alone never identifies the cause. What you installed on top of it usually does.
                    </BlogQuote>

                    <BlogHeader>Audit the app layer by name</BlogHeader>
                    <BlogText>
                        Apps add storefront JavaScript through app embeds and theme app extensions. That code runs on
                        your customers&apos; devices. It is versioned by the vendor rather than by you, and it often loads
                        on routes where the app has no visible interface. Go through your installed apps by
                        category and write down what each one actually costs on the routes you care about. Do not take a
                        vendor&apos;s word for its weight. Measure it in your own trace.
                    </BlogText>
                    <BlogList
                        items={[
                            "Reviews and user-generated content: Judge.me, Okendo, Yotpo, Loox and similar.",
                            "Live chat and helpdesk: Gorgias, Tidio, Intercom and similar.",
                            "Email, SMS and popups: Klaviyo, Privy, Attentive and similar.",
                            "Loyalty, referrals and rewards: Smile.io, LoyaltyLion and similar.",
                            "Upsell, bundling, subscription, currency, wishlist and search apps.",
                            "Tag managers, pixels, heatmaps, A/B tools and anything a marketer installed directly.",
                        ]}
                    />
                    <BlogText>
                        For each one, record the owner inside your business, the routes it needs, the routes it actually
                        loads on, its measured transfer size and its main-thread cost in a trace. Apps that no longer have an owner are the easiest thing to remove. Uninstalling an app does not always remove
                        its code, so check the theme for leftover snippets and script tags after every removal.
                    </BlogText>
                    <InsightBox variant="info" label="Why a theme swap rarely fixes this">
                        Your app payload is attached to the store, not to the theme. Install the same apps on a
                        different Shopify theme and the same third-party scripts follow you across. Test that claim on
                        your own store with a duplicated theme before you pay anyone to re-theme for speed reasons.
                    </InsightBox>

                    <BlogHeader>What Shopify loads regardless of your theme</BlogHeader>
                    <BlogText>
                        Some storefront JavaScript belongs to the platform. Analytics and web pixels, cart behaviour,
                        payment and checkout-related code and Shopify&apos;s own performance instrumentation are managed
                        by Shopify rather than by your theme. You can influence how much of your own work competes with
                        them, but removing them is not a theme-level option on the standard storefront. Treat that as
                        fixed cost in your performance budget rather than something a developer failed to fix.
                    </BlogText>
                    <BlogText>
                        Liquid is server-rendered on request. Shopify generates the HTML for each page view and returns
                        it, so expensive loops, heavy section logic and large numbers of rendered products show up as
                        server time before the browser starts work. A pre-rendered or cached custom frontend moves that
                        work to build time instead. That is a real architectural difference, but it is not free: it
                        moves work rather than deleting it, and it adds a codebase you have to own.
                    </BlogText>

                    <BlogHeader>1. Read the field report first</BlogHeader>
                    <BlogText>
                        Shopify&apos;s{" "}
                        <a href="https://help.shopify.com/en/manual/online-store/web-performance/web-performance-reports" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>Web Performance reports</a>{" "}
                        use real-user data and show LCP, INP and CLS over time, by URL and by page type, with the
                        summary at the 75th percentile. The reporting delay and retention window in the list below come
                        from the same document, read August 2, 2026. Use the report to locate the affected population
                        instead of treating one homepage Lighthouse run as the whole store.
                    </BlogText>
                    <BlogList
                        items={[
                            "Compare mobile and desktop distributions.",
                            "Separate home, collection, product and other page types.",
                            "Annotate app installs, theme releases, campaigns and media changes.",
                            "Wait before judging a release. Shopify documents that the report may be delayed by up to 36 hours.",
                            "Remember the window. Shopify keeps only the last 90 days of web performance data, so export before you need it.",
                            "Expect gaps on a new store or one in private mode, and larger swings on a low-traffic store. Shopify says so directly.",
                        ]}
                    />

                    <BlogHeader>2. Create controlled comparisons</BlogHeader>
                    <BlogText>
                        This is the step that proves which layer owns the time, and it works by holding everything
                        constant except the one thing you are testing. Duplicate the production theme, stand up a clean
                        Dawn preview beside it, then keep the route, screen size, connection, cache state and consent
                        choice identical across both. Repeat each run and take the median. A single run of two
                        different pages proves nothing at all.
                    </BlogText>
                    <BlogList
                        items={[
                            "Duplicate the current production theme and preserve a rollback point.",
                            "Create a current clean-theme preview with representative content where practical.",
                            "Test the same pages and products, at the same screen size, on the same connection, with the same cache and consent state.",
                            "Repeat runs and use the median rather than selecting the best screenshot.",
                            "Compare one change at a time when isolating an app, section or custom feature.",
                        ]}
                    />
                    <BlogText>
                        Shopify&apos;s own theme guidance tests home, product and collection pages and recommends repeated
                        runs. Your store may need additional routes such as search, cart, account and high-traffic
                        landing pages.
                    </BlogText>

                    <BlogHeader>3. Inspect JavaScript and third parties</BlogHeader>
                    <BlogText>
                        Shopify advises theme developers to minimize JavaScript, avoid parser-blocking scripts and load
                        noncritical resources on interaction where appropriate. It also advises app developers to use
                        theme app extensions and limit resources to the pages where they are needed.
                    </BlogText>
                    <BlogList
                        items={[
                            "List every script by owner, purpose, route and consent category.",
                            "Run Theme Check to flag oversized bundles, then list what else loads on top of your theme's own JavaScript.",
                            "Check your fonts. Shopify notes that a system font avoids the client downloading another resource before text can render.",
                            "Find long tasks, duplicate libraries, synchronous work and global listeners.",
                            "Review layout-level includes, product and collection loops and repeated snippets, using the real product data that triggers the slowdown, because layout code runs on every page.",
                            "Check whether an app embed loads on routes where its interface is absent.",
                            "Remove abandoned tags and residual theme code only after dependency review.",
                            "Preserve accessibility, analytics and purchase behavior when deferring work.",
                        ]}
                    />

                    <BlogHeader>4. Fix media and loading priority</BlogHeader>
                    <BlogText>
                        Media is where most Dawn stores lose their largest paint, and the fix comes down to two rules,
                        not a compression setting. Size every image to the slot it actually renders into, and never
                        lazy-load the one image that is the largest element on screen, because deferring it defers the
                        metric you are trying to improve. Everything below follows from those two.
                    </BlogText>
                    <BlogList
                        items={[
                            "Serve responsive images sized for their rendered slot.",
                            "Do not lazy-load the likely above-the-fold LCP image.",
                            "Lazy-load below-the-fold media and reserve dimensions to prevent layout shift.",
                            "Question the hero itself, not just its priority. A banner repeated across every template is a cost paid on every route.",
                            "Embed video from an external host rather than uploading large video files into the theme.",
                            "Replace animated GIFs with a static image, or with video if the motion helps sell the product.",
                            "Avoid large autoplay video or carousel work unless measured business value justifies it.",
                            "Host theme assets through Shopify's supported delivery path where applicable.",
                        ]}
                    />

                    <BlogHeader>5. Validate the fix</BlogHeader>
                    <BlogText>
                        A change is validated across four layers, and each carries a guardrail that has to survive it.
                        Lab evidence shows the mechanism moved, field evidence shows real visitors felt it, functional
                        testing shows the store still takes orders, and the business layer shows whether it was worth
                        doing. That last guardrail is the strictest: measure what changed, and do not convert it into a
                        causal revenue claim you cannot support.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: how to check that a fix worked">
                        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Layer</th><th className="p-4">Before and after</th><th className="p-4">Guardrail</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">Lab</th><td className="p-4">Repeated representative route tests</td><td className="p-4">Same profile and page state</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Field</th><td className="p-4">P75 LCP, INP and CLS after enough traffic</td><td className="p-4">Device and route distribution</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Functional</th><td className="p-4">Browse, variant, cart and checkout flows</td><td className="p-4">No broken feature or event</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Business</th><td className="p-4">Defined funnel and operating metrics</td><td className="p-4">No unsupported causal claim</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader>What moves the number, and what only feels like it does</BlogHeader>
                    <BlogText>
                        The left column is the work. The right column is how you prove it on your own store rather than
                        taking anyone&apos;s word for the size of the effect. Measure before and after on the same route,
                        the same profile and the same page state.
                    </BlogText>

                    <p aria-hidden="true" className="mb-2 mt-4 text-xs font-bold text-cognac md:hidden">Swipe to see more</p>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: What moves the number, and what only feels like it does">
                        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Action</th><th className="p-4">Worth doing</th><th className="p-4">How to verify on your store</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-normal">Remove apps with no current business owner</th><td className="p-4 font-bold text-green-700">Yes</td><td className="p-4">Trace the route before and after, then check for leftover theme snippets</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-normal">Resize and compress hero and section images before upload</th><td className="p-4 font-bold text-green-700">Yes</td><td className="p-4">Compare delivered file size against the rendered slot size in DevTools</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-normal">Stop lazy-loading the above-the-fold LCP image</th><td className="p-4 font-bold text-green-700">Yes</td><td className="p-4">Confirm the LCP element and its request timing in a trace</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-normal">Restrict app embeds to the routes that use them</th><td className="p-4 font-bold text-green-700">Yes</td><td className="p-4">Load a product page and a policy page, then diff the script list</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-normal">Remove unused sections, snippets and legacy tracking</th><td className="p-4 font-bold text-green-700">Yes</td><td className="p-4">Diff against a clean theme preview, and regression-test the purchase flow</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-normal">Switch to another theme marketed as fast</th><td className="p-4 font-bold text-red-600">Rarely</td><td className="p-4">Duplicate the theme, keep the apps, and test before you buy anything</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-normal">Install a speed-optimizer app</th><td className="p-4 font-bold text-red-600">Rarely</td><td className="p-4">Check whether it added a script of its own, and test with it disabled</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-normal">Add a third-party CDN in front of the storefront</th><td className="p-4 font-bold text-red-600">No</td><td className="p-4">Shopify already serves the storefront through its own CDN</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-normal">Upgrade the plan to fix storefront rendering</th><td className="p-4 font-bold text-red-600">No</td><td className="p-4">A plan change does not remove app scripts or oversized media from your routes</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader>When to keep Dawn, change theme or go headless</BlogHeader>
                    <BlogText>
                        Keep Dawn when the measurement points at your own media, sections and apps, because those
                        travel with the store and a new theme inherits them. Change theme when the customization
                        history has made the current one unmaintainable, which is a code-quality reason, not a
                        speed one. Go headless only when you have done the first two and the remaining constraint is
                        how Shopify renders and delivers the page, and only if you are prepared to own a codebase.
                    </BlogText>
                    <BlogList
                        items={[
                            "Keep and optimize Dawn when the required experience fits the theme model and measured issues are removable.",
                            "Consider another theme when its tested capabilities better match the merchandising and editorial requirements.",
                            "Consider custom theme work when the business needs a controlled Shopify-native experience and can maintain it.",
                            "Consider headless when requirements, integrations and ownership justify a separate storefront, not as a default speed patch.",
                        ]}
                    />

                    <BlogHeader>Is a rebuild right for your store?</BlogHeader>
                    <BlogText>
                        A rebuild is not automatically the right answer for a store that asks about it. Use your own numbers, not a
                        theme name, to decide. These are the signals we look for before we will quote a headless or
                        custom storefront project at all.
                    </BlogText>
                    <p className="mb-2 mt-6 font-bold text-charcoal">A rebuild is worth costing out when:</p>
                    <BlogList
                        items={[
                            "Your Shopify field report shows a failing Core Web Vitals distribution on high-intent routes, not a single bad lab run.",
                            "You have already removed the removable apps and media problems and the constraint is still there.",
                            "The experience you need does not fit the section and block model without fighting it every release.",
                            "You have enough traffic that a small conversion or crawl change is measurable rather than noise.",
                            "You have someone, internal or contracted, who will own a codebase after handover.",
                        ]}
                    />
                    <p className="mb-2 mt-6 font-bold text-charcoal">Stay on Dawn and fix it in place when:</p>
                    <BlogList
                        items={[
                            "The store is new, traffic is low and you have no conversion baseline to improve against.",
                            "You have not yet run a controlled clean-theme comparison, so you do not know what is causing the problem.",
                            "Your catalogue and merchandising fit the theme model and the pain is a handful of specific routes.",
                            "You depend on apps whose functionality you are not prepared to rebuild or replace.",
                            "Nobody in the business wants to own a separate frontend, its releases and its incidents.",
                        ]}
                    />
                    <InsightBox variant="info" label="Honest answer">
                        If the second list describes you, keep Dawn. A focused repair on the routes that are failing is
                        cheaper, faster and lower risk than a rebuild, and it is the work we will recommend even when
                        you came in asking to go headless.
                    </InsightBox>

                    <BlogHeader>What our engagements cost</BlogHeader>
                    <BlogText>
                        Engagements start at $1,500, and integration-heavy commerce work starts at $5,000, in the three tiers below. Those are planning anchors, not a quote. The accepted written terms control the final
                        price, the page inventory and the acceptance protocol.
                    </BlogText>
                    <div className="my-6 grid gap-4 sm:grid-cols-3">
                        <StatCard stat="$1,500" label="Starter" context="Small, clearly bounded scope" />
                        <StatCard stat="$3,500" label="Growth" context="Larger migration, CMS or content-continuity scope" />
                        <StatCard stat="$5,000+" label="Scale" context="$5,000 for integration-heavy commerce work" />
                    </div>
                    <BlogText>
                        Where a 90-plus Lighthouse result is included, it is written as a handover target on mobile and
                        desktop for the representative pages named in the scope, verified across three recorded runs
                        under stated conditions before handover. It is a lab <Link href="/ai-info/pricing-and-guarantees" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">acceptance target</Link>. It is not a promise
                        about rankings, traffic or revenue, and no honest supplier can give you one of those.
                    </BlogText>

                    <div className="my-10 rounded-2xl border border-stone-200 bg-stone-50 p-6 text-center">
                        <p className="mb-2 font-bold text-charcoal">Not sure whether your Dawn store needs a repair or a rebuild?</p>
                        <p className="mb-5 text-sm text-stone-600">
                            Run the audit on your own URL first, or bring the store to a call and we will trace it with
                            you and tell you which of the two it is.
                        </p>
                        <div className="flex flex-col justify-center gap-3 sm:flex-row">
                            <Link href="/free-audit" className="inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-3 text-sm font-bold text-white hover:bg-stone-800">
                                Run the free audit <ArrowRight className="h-4 w-4" />
                            </Link>
                            <QuoteModalButton cta="shopify_dawn_mid_quote" className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-300 px-6 py-3 text-sm font-bold text-charcoal hover:border-charcoal">
                                Get a quote
                            </QuoteModalButton>
                            <CalModalButton className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-300 px-6 py-3 text-sm font-bold text-charcoal hover:border-charcoal">
                                Book a call
                            </CalModalButton>
                        </div>
                    </div>

                    <BlogHeader>Key takeaways</BlogHeader>
                    <ol className="mb-10 list-inside list-decimal space-y-3 leading-relaxed text-stone-700">
                        <li><strong className="text-charcoal">The theme name is not a diagnosis.</strong> Dawn is a performance-oriented theme that Shopify still maintains, and a slow Dawn store is a store-level question about apps, media, custom code and content.</li>
                        <li><strong className="text-charcoal">Start with field data.</strong> Shopify&apos;s Web Performance reports tell you which real users and which routes have a problem. One homepage Lighthouse run does not.</li>
                        <li><strong className="text-charcoal">Most of the payload is not the theme&apos;s.</strong> App scripts and platform scripts travel with the store, which is why re-theming for speed disappoints so often.</li>
                        <li><strong className="text-charcoal">Prove every change on your own store.</strong> Same route, same profile, same page state, repeated runs, median rather than best run.</li>
                        <li><strong className="text-charcoal">Headless is a requirements decision.</strong> Choose it when experience, integration and ownership requirements justify it, not as a default fix for a slow route.</li>
                    </ol>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <Gauge className="mb-4 h-11 w-11 text-amber-300" />
                        <h2 className="mb-3 text-3xl font-bold">Tell us what you have</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            We will audit representative routes, trace the production configuration and show whether a
                            focused Dawn repair, theme change or SEO-conscious headless migration fits the evidence. Our{" "}
                            <Link href="/services/ecommerce" className="font-semibold text-amber-300 underline underline-offset-4">
                                e-commerce development service
                            </Link>{" "}
                            covers the full transition, including analytics, redirect and structured-data continuity.
                        </p>
                        <QuoteModalButton cta="shopify_dawn_migration_plan" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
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

                    <BlogHeader>Related reading</BlogHeader>
                    <BlogText>
                        For the full diagnostic playbook across any Shopify theme, see our{" "}
                        <Link href="/blog/shopify-store-speed-optimization" className="font-medium text-cognac hover:underline">Shopify speed optimization guide</Link>.
                        For what a headless build actually involves, read{" "}
                        <Link href="/blog/shopify-headless" className="font-medium text-cognac hover:underline">headless Shopify on Next.js</Link>.
                        For the same question on the enterprise plan, see{" "}
                        <Link href="/blog/shopify-plus-still-slow" className="font-medium text-cognac hover:underline">why Shopify Plus can still be slow</Link>.
                        To reason about conversion impact with your own data rather than borrowed statistics, see{" "}
                        <Link href="/blog/shopify-slow-losing-sales" className="font-medium text-cognac hover:underline">is a slow Shopify store losing sales</Link>.
                        For the cost comparison over a multi-year horizon, see{" "}
                        <Link href="/blog/shopify-vs-custom-website" className="font-medium text-cognac hover:underline">Shopify versus a custom website</Link>{" "}
                        and{" "}
                        <Link href="/blog/shopify-app-costs-real-monthly-bill" className="font-medium text-cognac hover:underline">what your Shopify app stack really costs each month</Link>.
                    </BlogText>

                    {postFAQs.length > 0 && <BlogFaq faqs={postFAQs} />}
                    <TopicUpLink postId={postId} />

                    <RelatedPosts currentPostId={postId} />
                </article>
            </main>
        </>
    );
}
