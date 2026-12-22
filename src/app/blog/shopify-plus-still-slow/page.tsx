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
import { BlogAuthor, BlogHeader, BlogText, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import { spec } from "@/data/spec-facts";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const QuoteModalButton = dynamicImport(() => import("@/components/ui/QuoteModalButton"));

const postId = "shopify-plus-still-slow";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "Shopify Plus Speed Problems: An Enterprise Diagnostic";
const description =
    "Diagnose Shopify Plus speed by page, device, apps, third parties, media, theme code and release before you optimize, re-theme or go headless.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "Shopify Plus speed",
        "Shopify Plus performance",
        "Shopify Plus Core Web Vitals",
        "Shopify Plus headless",
        "enterprise Shopify performance",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-02-06",
        modifiedTime: "2026-12-22",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/shopify-plus-still-slow")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "Shopify Plus pricing and features", url: "https://www.shopify.com/pricing" },
    {
        name: "Shopify: web performance reports",
        url: "https://help.shopify.com/en/manual/online-store/web-performance/web-performance-reports",
    },
    {
        name: "Shopify: improving web performance",
        url: "https://help.shopify.com/en/manual/online-store/web-performance/improving-web-performance",
    },
    {
        name: "Shopify theme performance best practices",
        url: "https://shopify.dev/docs/storefronts/themes/best-practices/performance",
    },
    {
        name: "Shopify: Shopify Scripts deprecation (changelog)",
        url: "https://shopify.dev/changelog/posts/shopify-scripts-will-be-deprecated-on-june-30-2026",
    },
    {
        name: "Shopify: checkout.liquid support status",
        url: "https://shopify.dev/docs/storefronts/themes/architecture/layouts/checkout-liquid",
    },
    {
        name: "Shopify: checkout UI extensions",
        url: "https://shopify.dev/docs/api/checkout-ui-extensions/latest",
    },
    {
        name: "Chrome UX Report API (28-day field data)",
        url: "https://developer.chrome.com/docs/crux/api",
    },
    {
        name: "Shopify Storefront API reference",
        url: "https://shopify.dev/docs/api/storefront/latest",
    },
    {
        name: "Shopify: headless benefits and tradeoffs",
        url: "https://www.shopify.com/enterprise/blog/what-is-headless-commerce",
    },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            image: ogImageUrlForPath("/blog/shopify-plus-still-slow"),
            description,
            datePublished: "2026-02-06",
            dateModified: "2026-12-22",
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
            articleSection: "Enterprise Shopify",
            inLanguage: "en-US",
            about: [
                { "@type": "Thing", name: "Shopify", sameAs: ["https://en.wikipedia.org/wiki/Shopify"] },
                { "@type": "Thing", name: "Ecommerce", sameAs: ["https://en.wikipedia.org/wiki/E-commerce"] },
                { "@type": "Thing", name: "Web performance", sameAs: ["https://en.wikipedia.org/wiki/Web_performance"] },
            ],
            wordCount: 1250,
            timeRequired: "PT6M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: sources.map((source) => ({ "@type": "CreativeWork", ...source })),
        },
        {
            "@type": "WebPage",
            name: title,
            "@id": "https://www.pandacodegen.com/blog/shopify-plus-still-slow#webpage",
            url: "https://www.pandacodegen.com/blog/shopify-plus-still-slow",
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            breadcrumb: { "@id": "https://www.pandacodegen.com/blog/shopify-plus-still-slow#breadcrumb" },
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

export default function ShopifyPlusStillSlowPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/shopify-plus-still-slow#breadcrumb"} items={postCrumbs(postId, "Shopify Plus performance")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Enterprise Shopify</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Shopify Plus Speed Problems: <span className="italic text-cognac">An Enterprise Diagnostic</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            Shopify Plus stores are slow for the same reasons as any other Shopify store: app scripts, tracking tags, heavy images and theme code. The Plus plan adds features, but it doesn&apos;t take any of that weight off your pages. Find the slow page type in Shopify&apos;s own reports, then switch off one app at a time in a copy of your theme until you know the cause.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Checked December 22, 2026 against current Shopify documentation.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="shopify-plus-still-slow" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="shopify-plus-still-slow" published="2026-02-06" readTime="6 min read" />


                    <BlogHeader>Start here</BlogHeader>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Open the web performance reports in Shopify (Analytics, then Reports) and look at loading, response and layout shift by page type.</li>
                        <li>Pick the worst page type that also gets a lot of visitors. For many stores that&apos;s the product page.</li>
                        <li>Run that page through PageSpeed Insights three times and note which scripts are largest.</li>
                        <li>Duplicate your theme, switch off one app embed in the copy, and test again.</li>
                    </ol>
                    <BlogText>
                        That usually tells you whether you have an app problem, an image problem or a theme problem. Only then does it make sense to talk about a new theme or a rebuild.
                    </BlogText>

                    <BlogHeader id="apps">Is it my apps?</BlogHeader>
                    <BlogText>
                        Check them first, because outside scripts (code loaded from another company) are often the largest group of code on the page. In December 2026 we tested the product pages of 42 live Shopify stores on the Dawn and Horizon themes, found through theme showcases and niche searches. On 23 of them, outside scripts such as apps, reviews, chat and tracking weighed more than all of the store&apos;s own JavaScript plus Shopify&apos;s. We didn&apos;t pick them as Plus stores, so use the figure as a reason to check, not as a benchmark. The method is in <Link href="/blog/shopify-dawn-theme-slow" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">our Dawn theme test</Link>.
                    </BlogText>
                    <BlogText>
                        To find the app responsible without touching your live store:
                    </BlogText>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Duplicate the published theme and open App embeds in the copy. Most apps add their site-wide script there, and the switch affects only that copy.</li>
                        <li>Test the copy through its preview link three times on the same page. One run on its own can mislead you.</li>
                        <li>Switch off one embed, run the same three tests, write down the result and switch it back on. Change only one thing at a time.</li>
                        <li>In Chrome DevTools, open the Coverage panel, which shows how much of each script the page really uses. A script that loads everywhere but only works in the cart shouldn&apos;t be on your product pages.</li>
                    </ol>
                    <InsightBox variant="warning">
                        Don&apos;t uninstall an app to test it. An app embed switch affects one theme, but uninstalling
                        affects your live store straight away. Some apps also leave code in the theme that the switch
                        doesn&apos;t turn off, so search the copy for the app&apos;s name before you clear it of blame.
                    </InsightBox>
                    <BlogText>
                        If the app company blames your theme, send them both sets of test results, with the app on and off, on the same page. That shows what the app adds. If they still won&apos;t help, ask your theme developer to load it only on the pages that need it, or replace it.
                    </BlogText>
                    <BlogText>
                        If the app list itself has grown out of hand, <Link href="/blog/shopify-app-costs-real-monthly-bill" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">our Shopify app cost breakdown</Link> helps you decide what to keep.
                    </BlogText>

                    <BlogHeader>What to check after apps</BlogHeader>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Area</th><th scope="col" className="p-4">What to look for</th><th scope="col" className="p-4">Usual fix</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Images and video</th><td className="p-4 align-top">A large banner image that loads late, or a video at the top of the page</td><td className="p-4 align-top">Resize and compress it, and make sure the main image isn&apos;t lazy-loaded (told to wait until the visitor scrolls)</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Tracking tags</th><td className="p-4 align-top">Old campaign pixels, or two tools doing the same job</td><td className="p-4 align-top">Remove what nobody reads</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Theme code</th><td className="p-4 align-top">Sections and scripts that load on pages where they do nothing</td><td className="p-4 align-top">Load them only where they&apos;re used</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Collection pages</th><td className="p-4 align-top">Large grids, many variants and filters</td><td className="p-4 align-top">Show fewer products per page and simplify the filters</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Markets and currencies</th><td className="p-4 align-top">One language or region much slower than the rest</td><td className="p-4 align-top">Compare the apps and content used in that market</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        <Link href="/blog/shopify-store-speed-optimization" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Our Shopify speed checklist</Link> goes through these fixes in order.
                    </BlogText>

                    <BlogHeader id="plus-specific">What&apos;s different about a Plus store</BlogHeader>
                    <BlogText>
                        A Plus store may connect more systems: stock or ERP (back-office) sync, loyalty, subscriptions, personalisation, tax. Each one can add a script, and often a different team asked for each. So the question &quot;who still needs this?&quot; can be harder to answer than the technical one. Give every app and tag a named owner, and remove the ones nobody claims.
                    </BlogText>
                    <BlogText>
                        Checkout has changed too. Shopify Scripts stopped running on June 30, 2026, so custom discounts, shipping and payment rules now live in Shopify Functions (small rules that run on Shopify&apos;s servers) or an app. Checkout extensions run in their own space, apart from your product pages. If checkout is slow, look at those functions and apps. Slow product pages are a separate problem, with a separate fix.
                    </BlogText>

                    <BlogHeader>How to read Shopify&apos;s reports</BlogHeader>
                    <BlogText>
                        Shopify shows three measures from real visitors: Largest Contentful Paint (how fast the main content appears), Interaction to Next Paint (how fast the page responds) and Cumulative Layout Shift (how much it jumps around). Each can be viewed over time, by page address and by page type.
                    </BlogText>
                    <BlogText>
                        Two details catch people out. The data can be {spec("shopify-speed-report-lag").value} late, so don&apos;t judge a fix the same afternoon. And Shopify keeps only the last {spec("shopify-speed-report-retention").value}, so save a copy before a big change. If the names are new to you, start with <Link href="/blog/core-web-vitals-explained" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Core Web Vitals explained</Link>.
                    </BlogText>

                    <BlogHeader>Should you go headless?</BlogHeader>
                    <BlogText>
                        Not as a first step. A headless storefront replaces the theme, but the same tracking tags, reviews and chat scripts usually come back with it. Shopify itself says headless adds engineering work, maintenance and complexity.
                    </BlogText>
                    <BlogText>
                        It&apos;s worth considering when you need something a theme can&apos;t do, such as an unusual product builder or one catalogue across several sites, and you have developers to look after it. Shopify&apos;s checkout and admin stay in place. <Link href="/blog/shopify-headless" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Our headless Shopify guide</Link> covers the cost, and <Link href="/blog/shopify-vs-custom-website" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Shopify compared with a custom storefront</Link> covers the wider choice.
                    </BlogText>

                    <BlogHeader>How to agree what &quot;fixed&quot; means</BlogHeader>
                    <BlogText>
                        Write the target down before work starts. Name the pages, test each on mobile and desktop, and ask for three runs that all reach the target, not an average. Check that the cart, tracking, cookie consent and discounts still work.
                    </BlogText>
                    <BlogText>
                        A Lighthouse score comes from a test machine, so treat a score of 90 as the target for the pages you named. Your customers&apos; real experience shows in Shopify&apos;s report over the following weeks. We explain our own approach in <Link href="/blog/how-to-achieve-100-pagespeed" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">how we reach high PageSpeed scores</Link>.
                    </BlogText>
                    <BlogText>
                        Be careful with anyone who tells you exactly how much revenue the slowness costs. Compare your own conversion rate before and after the fix, as described in <Link href="/blog/shopify-slow-losing-sales" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Shopify speed and lost sales</Link>.
                    </BlogText>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <Gauge className="mb-4 h-11 w-11 text-amber-300" />
                        <h2 className="mb-3 text-3xl font-bold">Want a second pair of eyes?</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            Send us the slow page. We&apos;ll look at what loads on it and tell you whether it needs an app
                            removed, theme work or something bigger. See our{" "}
                            <Link href="/services/ecommerce" className="font-semibold text-orange-300 underline underline-offset-4">e-commerce work</Link>{" "}
                            and{" "}
                            <Link href="/pricing" className="font-semibold text-orange-300 underline underline-offset-4">published prices</Link>.
                        </p>
                        <QuoteModalButton cta="shopify_plus_migration_plan" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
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
