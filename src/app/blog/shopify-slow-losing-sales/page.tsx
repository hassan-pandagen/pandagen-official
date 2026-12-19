import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight, Download } from "lucide-react";
import { Calculator } from "@/components/ui/EditorialIcons";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogList, BlogText } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const QuoteModalButton = dynamicImport(() => import("@/components/ui/QuoteModalButton"));
const CalModalButton = dynamicImport(() => import("@/components/ui/CalModalButton"));

const postId = "shopify-slow-losing-sales";
const post = blogPosts.find((post) => post.id === postId);
const postFAQs = post?.faqs ?? [];
const modifiedDate = post?.lastModified;
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "Shopify Sales Declining? Find Where Orders Drop Off";
const description =
    "Shopify sales dropped? Check tracking, prices, traffic, stock and app changes in order, find the funnel step that fell, then test one fix.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "Shopify sales declining",
        "Shopify sales drop",
        "Shopify traffic but no sales",
        "Shopify no sales",
        "Shopify conversion rate",
        "low Shopify conversion rate",
        "Shopify conversion funnel",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-02-10",
        modifiedTime: modifiedDate,
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/shopify-slow-losing-sales")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    {
        name: "Shopify: conversion rate breakdown",
        url: "https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/behaviour-reports",
    },
    {
        name: "Shopify: measuring marketing performance",
        url: "https://help.shopify.com/en/manual/promoting-marketing/analyze-marketing/marketing-performance",
    },
    {
        name: "Shopify: web performance reports",
        url: "https://help.shopify.com/en/manual/online-store/web-performance/web-performance-reports",
    },
    {
        name: "Shopify: overview of web performance",
        url: "https://help.shopify.com/en/manual/online-store/web-performance/overview",
    },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            image: ogImageUrlForPath("/blog/shopify-slow-losing-sales"),
            description,
            datePublished: "2026-02-10",
            dateModified: modifiedDate,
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
            articleSection: "Shopify economics",
            inLanguage: "en-US",
            about: [
                { "@type": "Thing", name: "Shopify", sameAs: ["https://en.wikipedia.org/wiki/Shopify"] },
                { "@type": "Thing", name: "Ecommerce", sameAs: ["https://en.wikipedia.org/wiki/E-commerce"] },
                { "@type": "Thing", name: "Web performance", sameAs: ["https://en.wikipedia.org/wiki/Web_performance"] },
            ],
            wordCount: 1460,
            timeRequired: "PT8M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: sources.map((source) => ({ "@type": "CreativeWork", ...source })),
        },
        {
            "@type": "WebPage",
            name: title,
            "@id": "https://www.pandacodegen.com/blog/shopify-slow-losing-sales#webpage",
            url: "https://www.pandacodegen.com/blog/shopify-slow-losing-sales",
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            breadcrumb: { "@id": "https://www.pandacodegen.com/blog/shopify-slow-losing-sales#breadcrumb" },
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

export default function ShopifySlowLosingSalesPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/shopify-slow-losing-sales#breadcrumb"} items={postCrumbs(postId, "Shopify sales declining")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Shopify economics</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Shopify Sales Declining? <span className="italic text-cognac">Find Where Orders Drop Off</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            When Shopify sales decline, work through six checks in order: tracking, prices and
                            shipping, traffic mix, stock, app or theme releases, then speed. After that, open
                            Shopify&apos;s Conversion rate breakdown report and compare the weeks before and after the
                            drop. It shows which step lost orders: cart additions, reaching checkout or completing it.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Shopify documentation reviewed December 15, 2026.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="shopify-slow-losing-sales" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="shopify-slow-losing-sales" published="2026-02-10" readTime="8 min read" />

                    <BlogHeader id="sales-drop-checklist">What to check first when Shopify sales drop</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Start with what changed around the date the drop began, because most of these checks
                            take minutes and need no developer. Go in this order. The early ones are the quickest to
                            confirm or rule out, and speed comes last because it&apos;s the slowest to prove.
                        </BlogText>
                        <BlogText>
                            Do one thing today before any of them: place a test order on a phone, and confirm
                            that your payment and shipping settings still work.
                        </BlogText>
                    </div>
                    <ol className="mb-8 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>Tracking and consent.</strong> Compare paid orders on the Orders page in Shopify admin with the purchases your analytics and ad platforms report for the same dates. A new cookie banner, a removed pixel or a changed attribution setting can make sales look lower when the orders are still there.</li>
                        <li><strong>Price, shipping and discounts.</strong> Look for a price rise, a new shipping rate, a free-shipping threshold that moved, a discount that ended, or a change to returns or payment methods.</li>
                        <li><strong>Traffic mix.</strong> Check sessions by source. A paused campaign, a new ad audience or less email traffic changes who arrives, and the store average moves even when every group buys at the same rate as before.</li>
                        <li><strong>Stock and products.</strong> A best seller that sold out, a variant that was hidden or a collection that was reordered can remove the orders on its own.</li>
                        <li><strong>App and theme releases.</strong> List what was installed, updated or edited that week: apps, theme versions, checkout settings, fraud rules. Then place a test order on a phone.</li>
                        <li><strong>Speed.</strong> If the first five are clean, check whether the pages that sell got slower for real visitors. The section on speed below shows where to look.</li>
                    </ol>
                    <BlogText>
                        The{" "}
                        <Link href="/blog/shopify-store-speed-optimization#before-you-blame-speed" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Shopify conversion drop checklist</Link>{" "}
                        has the longer version of this list.
                    </BlogText>

                    <h3 className="mb-4 mt-8 text-xl font-bold text-charcoal">Compare with the same weeks last year</h3>
                    <BlogText>
                        Sales move with the season on their own. Put this period next to the same weeks last
                        year, and check whether a holiday, a sale or a big promotion fell on different dates. A
                        month that looks bad against last month can be normal against last year.
                    </BlogText>

                    <h3 id="slow-decline" className="mb-4 mt-8 text-xl font-bold text-charcoal">If sales are declining slowly</h3>
                    <BlogText>
                        A slow decline or a plateau rarely has a single date to investigate, so look at trends
                        over six to twelve months. Three are worth charting: the share of orders that come from
                        returning customers, how long customers wait between orders, and how much of your traffic
                        comes from one source. A store that leans on one ad channel or one best seller slows down
                        when that one thing does.
                    </BlogText>

                    <BlogHeader id="check-tracking-first">Check your measurement first: a drop can be a tracking change</BlogHeader>
                    <BlogText>
                        Treat the paid orders on the Orders page in Shopify admin as the true count. Analytics
                        and ad platforms record only the visits and purchases they&apos;re allowed to track. If
                        paid orders held steady and reported purchases fell, you have a tracking problem to fix
                        and no sales were lost. On Shopify the usual causes are a new consent banner, a blocked
                        or removed pixel, an uninstalled app that used to send the events, or a changed
                        attribution setting.
                    </BlogText>
                    <BlogText>
                        Here&apos;s what that comparison looks like. Panda Patches is owned by PandaCodeGen
                        co-founder Imran Raza Ladhani, so this is founder-affiliated and isn&apos;t independent
                        client proof. It isn&apos;t a Shopify store either, but the method is the same: count
                        paid orders in the store&apos;s own records, then count what the ad platform received.
                        From November 10 to December 9, 2026 (UTC, paid orders only) the store had 149 paid
                        orders, and its server sent a Purchase event to Meta for all 149. The counts and method
                        are in{" "}
                        <Link href="/blog/meta-conversions-api-setup-cost#example" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">the 149-order example</Link>,
                        and <Link href="/blog/fix-meta-ad-tracking-2026" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">checking ad tracking against actual orders</Link>{" "}
                        explains how to run it on your store.
                    </BlogText>

                    <BlogHeader id="find-the-funnel-step">Find the funnel step that lost orders</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Shopify&apos;s Conversion rate breakdown report splits visits into four steps: all
                            sessions, sessions with cart additions, sessions that reached checkout and sessions that
                            completed checkout. Set it to the weeks before the drop, then the weeks after, and see
                            which step shrank. Each one points to a different part of the store.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Fewer sessions: this is a traffic problem. Look at ads, email, search and social before you touch the store.",
                            "Fewer cart additions: look at product pages, prices, stock, photos, reviews and the add-to-cart button.",
                            "Fewer sessions reaching checkout: look at the cart drawer, the cart page, shipping estimates and discount codes.",
                            "Fewer completed checkouts: look at shipping costs, payment methods, declined cards and errors.",
                        ]}
                    />

                    <h3 className="mb-4 mt-8 text-xl font-bold text-charcoal">Split the numbers before you trust the average</h3>
                    <BlogText>
                        A store average can fall while every group of shoppers buys at the same rate as before,
                        because the mix of groups changed. Cut the report these six ways and see whether the drop
                        sits in one of them. Note which attribution model you&apos;re reading too. Shopify&apos;s
                        help page on measuring marketing performance lists five and names last non-direct click
                        as the default, and each gives credit to channels differently.
                    </BlogText>
                    <BlogList
                        items={[
                            "Device type and browser.",
                            "Country, market, language and currency.",
                            "New and returning customers.",
                            "Traffic source, campaign and landing page.",
                            "Product, collection, stock state and discount.",
                            "Consent state and the apps or tags that load.",
                        ]}
                    />

                    <h3 className="mb-4 mt-8 text-xl font-bold text-charcoal">Separate the cart page from Shopify&apos;s checkout</h3>
                    <BlogText>
                        Shopify&apos;s checkout runs on Shopify&apos;s own servers, and on most plans you can change
                        very little of it. What you control is everything a shopper passes through just before it:
                        the cart drawer, the shipping and tax estimator, upsell and bundle widgets, and any script
                        that runs on the way to checkout.
                    </BlogText>
                    <BlogList
                        items={[
                            "Work out how much of the drop happens on your cart page and how much happens after the shopper reaches checkout.",
                            "Test the cart drawer and the cart page separately. Many themes ship both, and often only one gets checked.",
                            "Time the shipping or tax estimator. It calls a server, and shoppers read a stalled total as a broken price.",
                            "Record checkout errors, declined cards and failed address checks. In a funnel report they look the same as shoppers who changed their mind.",
                        ]}
                    />

                    <BlogHeader id="traffic-but-no-sales">Shopify traffic but no sales: what it usually points to</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Traffic with no sales means sessions held and one of the later steps fell, so the
                            Conversion rate breakdown tells you where to look. If cart additions dropped, the product
                            page, price or stock changed, or the visitors are a different crowd. If carts held and
                            checkouts fell, look at shipping costs, the cart page and payment.
                        </BlogText>
                    </div>
                    <BlogText>
                        Check the traffic itself before the store. Visits from a new ad audience, a viral post or a
                        country you don&apos;t ship to count as sessions, and many of those visitors were never going to buy. Split by source and by
                        country, and judge the store on the visitors who could have bought.
                    </BlogText>

                    <BlogHeader>Fix funnel friction that has nothing to do with speed</BlogHeader>
                    <BlogText>
                        Some of the drop you&apos;re looking at is layout and flow, not load time. These changes are
                        cheap, easy to undo and worth doing while you&apos;re still gathering evidence.
                    </BlogText>
                    <BlogList
                        items={[
                            "Keep the add-to-cart button in reach on long mobile product pages, so a shopper who scrolls to read doesn't have to scroll back to buy.",
                            "Show progress through a cart or account flow with several steps, so the shopper can see how much is left.",
                            "Hold space for anything that arrives late, such as badges, banners, review stars and currency switchers, so the page doesn't move under a thumb.",
                            "Make errors specific. A rejected discount code or a country you don't ship to should say so at the field, before the shopper submits.",
                            "Show shipping cost and delivery time before checkout, so the total isn't a surprise at the last step.",
                        ]}
                    />

                    <BlogHeader id="when-speed-is-the-cause">When speed is the cause</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Speed is the likely cause when the other checks are clean and Shopify&apos;s Web
                            Performance reports show the pages that sell got slower for real visitors. The reports
                            give LCP, INP and CLS at the 75th percentile, by page URL and by page type, with a filter
                            for device type. Match the dates of the slowdown to the dates of the drop.
                        </BlogText>
                    </div>
                    <BlogText>
                        You&apos;ll see figures online that turn each second of load time into a percentage of lost
                        sales. They were measured on other stores, with other products and prices, and they
                        can&apos;t tell you what yours is losing. Your own reports can. For the fixes, see our{" "}
                        <Link href="/blog/shopify-store-speed-optimization" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Shopify store speed optimization guide</Link>.
                        If you&apos;re weighing a rebuild, <Link href="/blog/shopify-headless" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">headless Shopify costs and trade-offs</Link>{" "}
                        covers when a separate storefront is worth it and when it isn&apos;t.
                    </BlogText>

                    <BlogHeader id="shopify-speed-payback">Will the fix pay for itself?</BlogHeader>
                    <BlogText>
                        Before you pay for a fix, work out how much extra profit it has to earn, and run a bad
                        case next to the good one. A made-up example: 18,400 monthly visits to the pages you
                        plan to change, a 1.42% order rate, a $38 average order, 41% left after variable costs,
                        and a fix that costs $2,400 upfront and $180 a month. A lift of 0.15 percentage points
                        clears about $250 a month and pays back in about 9.6 months. If the lift is 0.08 points,
                        the upfront cost runs 40% over and running costs double, the store loses about $131 a
                        month and never earns the spend back. The worksheet runs both cases with your numbers.
                    </BlogText>
                    <p className="mb-8">
                        <a
                            href="/resources/shopify-speed-payback.xlsx"
                            download
                            className="inline-flex min-h-11 items-center gap-2 font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cognac"
                        >
                            <Download size={18} aria-hidden="true" />
                            Download the editable payback worksheet (.xlsx)
                        </a>
                    </p>

                    <BlogHeader id="test-one-change">A/B test one change before you roll it out</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            To fix a low conversion rate on Shopify with A/B testing, change one thing, decide what
                            counts as a win before you start, and report the result even when nothing moved. If the
                            store doesn&apos;t get enough traffic for a split test, release the change to everyone
                            and compare matching periods before and after.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Name the page, the group of shoppers and the funnel step you expect to move.",
                            "Pick the main number and the numbers that mustn't get worse, such as refunds or average order value, before release.",
                            "Don't change prices, promotions, ads or tracking during the test if you can avoid it.",
                            "Write down the result, how long the test ran and how sure you are, including when it made no difference.",
                        ]}
                    />

                    <BlogHeader>How we help</BlogHeader>
                    <BlogText>
                        We look at a store the way this guide describes: orders against tracking, the funnel step
                        that dropped, and the apps and scripts on the pages that sell. Most stores need a cleanup,
                        and we say so. See what a{" "}
                        <Link href="/services/shopify" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Shopify developer</Link>{" "}
                        from our team covers, and the fixed prices on our{" "}
                        <Link href="/pricing" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">pricing page</Link>.
                    </BlogText>
                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <Calculator className="mb-4 h-11 w-11 text-amber-300" />
                        <h2 className="mb-3 text-3xl font-bold">Tell us what you have</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            Send us the store and the date sales started to fall. We&apos;ll look at where orders
                            drop and what changed before we recommend a cleanup, theme work or a rebuild.
                        </p>
                        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                            <QuoteModalButton cta="shopify_sales_migration_plan" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
                                Ask us about your site <ArrowRight className="h-4 w-4" />
                            </QuoteModalButton>
                            <Link href="/free-audit" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 font-bold text-white hover:border-white">
                                Start with the free site audit
                            </Link>
                            <CalModalButton className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 font-bold text-white hover:border-white">
                                Or book a call
                            </CalModalButton>
                        </div>
                        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-stone-300">
                            The audit form captures your pages and sends them to us. It doesn&apos;t score your store
                            or diagnose anything on its own. A person reads the results and replies with a written
                            view of what&apos;s wrong and what it would take to fix.
                        </p>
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
