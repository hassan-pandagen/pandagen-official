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
        modifiedTime: "2026-12-23",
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
        name: "Chrome UX Report API",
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
            dateModified: "2026-12-23",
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
                            Shopify Plus stores are slow for the same reasons as any other Shopify store: app scripts, tracking tags, heavy images and theme code. Plus is Shopify&apos;s higher plan, with extras such as B2B, checkout customisation and more stores, but it doesn&apos;t take any of that weight off your pages. Find the slow page type in Shopify&apos;s own reports, then switch off one app at a time in a copy of your theme until you know the cause.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Checked December 23, 2026 against current Shopify documentation.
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
                        <li>Run that page through PageSpeed Insights three times and note which scripts (pieces of code) are largest.</li>
                        <li>Duplicate your theme, switch off one app embed (an app&apos;s on and off switch in the theme) in the copy, and test again.</li>
                    </ol>
                    <BlogText>
                        You can do all four without code. They tell you whether an app is the cause. If it isn&apos;t, check images and theme code in the table further down, where a developer may need to help. Only then does it make sense to talk about a new theme or a rebuild.
                    </BlogText>

                    <BlogHeader id="apps">Is it my apps?</BlogHeader>
                    <BlogText>
                        In our test, often. In December 2026 we checked the product pages of 42 live stores on Dawn and Horizon, two of Shopify&apos;s free themes. On 23 of them, code loaded from other companies, such as apps, reviews, chat and tracking, weighed more than all of the store&apos;s own code plus Shopify&apos;s. That shows how heavy the code was, not how slow the page felt. We found the stores through theme showcases and niche searches and didn&apos;t pick them as Plus stores, so use the figure as a reason to check. The method is in <Link href="/blog/shopify-dawn-theme-slow" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">our Dawn theme test</Link>.
                    </BlogText>
                    <BlogText>
                        To find the app responsible without touching your live store:
                    </BlogText>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Duplicate the published theme and open App embeds in the copy. Most apps add their site-wide script there, and the switch affects only that copy.</li>
                        <li>Test the copy through its preview link three times on the same page. One run on its own can mislead you.</li>
                        <li>Switch off one embed, run the same three tests, write down the result and switch it back on. Change only one thing at a time.</li>
                    </ol>
                    <BlogText>
                        If you need the app you&apos;d have to switch off, you may not have to choose. Ask the app company or your theme developer to load it only on the pages that use it. A script that only works in the cart shouldn&apos;t be on your product pages. If nobody can do that, look for a lighter replacement.
                    </BlogText>
                    <InsightBox variant="warning">
                        Don&apos;t uninstall an app to test it. An app embed switch affects one theme, but uninstalling
                        affects your live store straight away. Some apps also leave code in the theme that the switch
                        doesn&apos;t turn off, so search the copy for the app&apos;s name before you clear it of blame.
                    </InsightBox>
                    <BlogText>
                        If the app company blames your theme, send them both sets of test results, with the app on and off, on the same page. That shows what the app adds.
                    </BlogText>
                    <BlogText>
                        If the app list itself has grown out of hand, <Link href="/blog/shopify-app-costs-real-monthly-bill" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">our Shopify app cost breakdown</Link> helps you decide what to keep.
                    </BlogText>

                    <BlogHeader>What to check after apps</BlogHeader>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: What to check after apps">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Area</th><th scope="col" className="p-4">What to look for</th><th scope="col" className="p-4">Usual fix</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Images and video</th><td className="p-4 align-top">A large banner image that loads late, or a video at the top of the page</td><td className="p-4 align-top">Resize and compress it, and make sure the main image isn&apos;t lazy-loaded (told to wait until the visitor scrolls)</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Tracking tags</th><td className="p-4 align-top">Old ad-tracking code, or two tools doing the same job</td><td className="p-4 align-top">Remove what nobody reads</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Theme code</th><td className="p-4 align-top">Sections and scripts that load on pages where they do nothing</td><td className="p-4 align-top">Load them only where they&apos;re used</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Collection pages</th><td className="p-4 align-top">Large grids, many variants and filters</td><td className="p-4 align-top">Show fewer products per page and simplify the filters</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        <Link href="/blog/shopify-store-speed-optimization" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Our Shopify speed checklist</Link> goes through these fixes in order.
                    </BlogText>

                    <BlogHeader id="plus-specific">What&apos;s different about a Plus store</BlogHeader>
                    <BlogText>
                        A Plus store may have more apps and tags, each asked for by a different team, so the hard part can be deciding who still needs each one. Stock sync, loyalty, subscriptions and personalisation can all add code. Give every app and tag a named owner, and remove the ones nobody claims.
                    </BlogText>
                    <BlogText>
                        A slow checkout is a separate problem from slow product pages. Shopify&apos;s old checkout scripts stopped working on June 30, 2026, so custom discount, shipping and payment rules now run in Shopify Functions or an app. Look at those first.
                    </BlogText>

                    <BlogHeader>How to read Shopify&apos;s reports</BlogHeader>
                    <BlogText>
                        Look at three measures, all from real visitors. Shopify calls your result good at or below these limits:
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Main content appears (Largest Contentful Paint, LCP): 2.5 seconds. Over 4 seconds is poor.</li>
                        <li>Page responds to a tap (Interaction to Next Paint, INP): 200 milliseconds. Over 500 is poor.</li>
                        <li>Page jumps around (Cumulative Layout Shift, CLS): a score of 0.1. A score of 0.25 or more is poor.</li>
                    </ul>
                    <BlogText>
                        You can view each one over time, by page address and by page type.
                    </BlogText>
                    <BlogText>
                        The data can be {spec("shopify-speed-report-lag").value} late, so don&apos;t judge a fix the same afternoon. And Shopify keeps only the last {spec("shopify-speed-report-retention").value}, so save a copy before a big change. If the names are new to you, start with <Link href="/blog/core-web-vitals-explained" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Core Web Vitals explained</Link>.
                    </BlogText>

                    <BlogHeader>Should you go headless?</BlogHeader>
                    <BlogText>
                        Not as a first step. Going headless means a developer builds a separate front for your store in place of the theme, but the same tracking tags, reviews and chat scripts can come back with it. Shopify itself says headless adds engineering work, maintenance and complexity.
                    </BlogText>
                    <BlogText>
                        It&apos;s worth considering when you need something a theme can&apos;t do, such as an unusual product builder or one catalogue across several sites, and you have developers to look after it. Shopify&apos;s checkout and admin stay in place. <Link href="/blog/shopify-headless" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Our headless Shopify guide</Link> covers the cost, and <Link href="/blog/shopify-vs-custom-website" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Shopify compared with a custom storefront</Link> covers the wider choice.
                    </BlogText>

                    <BlogHeader>How to agree what &quot;fixed&quot; means</BlogHeader>
                    <BlogText>
                        Write the target down before work starts. Name the pages, test each on mobile and desktop, and agree how many runs have to pass. We ask for three runs that all reach the target. Check that the cart, tracking, cookie consent and discounts still work.
                    </BlogText>
                    <BlogText>
                        A PageSpeed score is one test on one machine. We use 90 as the target for the named pages, then judge the result by Shopify&apos;s real-visitor report over the following weeks. We explain our own approach in <Link href="/blog/how-to-achieve-100-pagespeed" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">how we reach high PageSpeed scores</Link>.
                    </BlogText>
                    <BlogText>
                        Be careful with anyone who tells you exactly how much revenue the slowness costs. Compare your own conversion rate before and after the fix, as described in <Link href="/blog/shopify-slow-losing-sales" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Shopify speed and lost sales</Link>.
                    </BlogText>

                    <BlogHeader>Does speed matter for AI shopping?</BlogHeader>
                    <BlogText>
                        It can when the shopper lands on your site. Shopify says purchases that aren&apos;t finished inside ChatGPT are{" "}
                        <a href="https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>completed on your online store checkout</a>, in a browser inside the ChatGPT app. So your own pages still do part of the selling. After each fix, open one product on a phone and check that the price, stock and delivery text show and that &quot;Add to cart&quot; works.
                    </BlogText>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <Gauge className="mb-4 h-11 w-11 text-amber-300" />
                        <h2 className="mb-3 text-3xl font-bold">Want a second pair of eyes?</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            Send us the slow page. We&apos;ll look at what loads on it and tell you whether it needs an app
                            removed, theme work or something bigger. The cost and time depend on the cause, so you get
                            a written scope with a fixed price before any work starts. See our{" "}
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
