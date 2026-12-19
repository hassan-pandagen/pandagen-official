import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CheckCircle2 } from "@/components/ui/EditorialIcons";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogList, BlogQuote, BlogText, ComparisonGrid, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { asOf, spec } from "@/data/spec-facts";
import { blogPosts } from "@/data/blog";
import { MIGRATION_PROJECT_DETAILS } from "@/data/migration-projects";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = dynamicImport(() => import("@/components/ui/CalModalButton"));
const SignalLeakAnimation = dynamicImport(() => import("@/components/blog/SignalLeakAnimation"));

const postId = "fix-meta-ad-tracking-2026";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = "https://www.pandacodegen.com/blog/fix-meta-ad-tracking-2026";
const title = "Meta Ad Tracking Not Working? Stop Paying for Sales You Can't See";
const description =
    "When ad tracking breaks, budget goes to the wrong campaigns. Check real orders first, then the browser and server path. Includes one school's fix.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: "/blog/fix-meta-ad-tracking-2026" },
    keywords: [
        "Meta ad tracking not working",
        "Meta Pixel not firing",
        "Conversions API debugging",
        "Meta event deduplication",
        "Meta Event Match Quality",
        "Shopify Meta tracking",
        "Facebook ad tracking not working",
        "Meta under reporting conversions",
        "checkout.liquid deprecation tracking",
        "iOS 14 Facebook ads tracking",
        "pixel vs conversions API",
        "spending more on ads but fewer orders",
        "ad spend up orders down",
        "Google Ads conversion tracking wrong",
    ],
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-07-06",
        modifiedTime: "2026-11-30",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/fix-meta-ad-tracking-2026")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            description,
            image: ogImageUrlForPath("/blog/fix-meta-ad-tracking-2026"),
            datePublished: "2026-07-06",
            dateModified: "2026-11-30",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                knowsAbout: ["Meta Conversions API", "Conversion tracking", "Consent and privacy", "Analytics"],
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Measurement",
            inLanguage: "en-US",
            wordCount: 2862,
            timeRequired: "PT14M",
            about: [
                { "@type": "Thing", "name": "Meta Pixel", "sameAs": ["https://www.facebook.com/business/tools/meta-pixel"] },
                { "@type": "Thing", "name": "Conversions API", "sameAs": ["https://developers.facebook.com/docs/marketing-api/conversions-api/"] },
                { "@type": "Thing", name: "Conversion Tracking" },
                { "@type": "Thing", "name": "Web Analytics", "sameAs": ["https://en.wikipedia.org/wiki/Web_analytics"] },
            ],
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: [
                {
                    "@type": "CreativeWork",
                    name: "Meta Business Tools Terms",
                    url: "https://www.facebook.com/legal/terms/businesstools",
                },
                {
                    "@type": "CreativeWork",
                    name: "Meta Data Processing Terms",
                    url: "https://www.facebook.com/legal/terms/dataprocessing",
                },
                {
                    "@type": "CreativeWork",
                    name: "Meta Conversions API documentation",
                    url: "https://developers.facebook.com/docs/marketing-api/conversions-api/",
                },
                {
                    "@type": "CreativeWork",
                    name: "Meta Pixel and Conversions API deduplication",
                    url: "https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events/",
                },
                {
                    "@type": "CreativeWork",
                    name: "Shopify: checkout.liquid deprecation",
                    url: "https://shopify.dev/docs/storefronts/themes/architecture/layouts/checkout-liquid",
                },
                {
                    "@type": "CreativeWork",
                    name: "WebKit: full third-party cookie blocking and more",
                    url: "https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/",
                },
                {
                    "@type": "CreativeWork",
                    name: "Google Ads: conversion columns, attribution and conversion-time reporting",
                    url: "https://support.google.com/google-ads/answer/6270625",
                },
                {
                    "@type": "CreativeWork",
                    name: "Google Ads: enhanced conversions for web",
                    url: "https://support.google.com/google-ads/answer/15712870",
                },
                {
                    "@type": "CreativeWork",
                    name: "Meta announcement: Pixel and Conversions API updates (April 15, 2026)",
                    url: "https://www.facebook.com/business/news/pixel-conversionsapi-updates",
                },
            ],
        },
        {
            "@type": "WebPage",
            "@id": `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            datePublished: "2026-07-06",
            dateModified: "2026-11-30",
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

const sourceLinkClass = "font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac";

export default function MetaAdTrackingGuide() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
                />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "Meta ad tracking diagnostic")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Measurement and privacy</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Meta Ad Tracking Not Working? <span className="italic text-cognac">Find Where Your Sales Go Missing</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            If Meta shows fewer sales than your store, the campaign is often fine and the tracking is
                            leaking. Some sales are missing because customers declined tracking, and no tool should
                            recover those. Others are lost for technical reasons, such as an ad blocker, an expired
                            cookie or a checkout page that stopped running your script. Those you can fix. Until you
                            do, Meta spends your budget on the wrong people.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Shopify, Meta, Google and WebKit details checked November 30, 2026;
                            Apple&apos;s App Tracking Transparency guidance checked {asOf("apple-app-tracking-transparency")}.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="fix-meta-ad-tracking-2026" />
                      </div>
                    </header>

                    <BlogAuthor
                        name="Hassan Jamal"
                        role="Co-founder and Lead Engineer"
                        postId="fix-meta-ad-tracking-2026" published="2026-07-06"
                        readTime="10 min read"
                        bio="Hassan works on consent-aware measurement integrations and custom commerce systems."
                        linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/"
                    />

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">The short answer</h2>
                        <BlogList
                            items={[
                                "Start with the order or lead record in your own system, and write down what counts as a sale.",
                                "Compare like with like: the same dates, time zone, order states, refunds and attribution window.",
                                "Use Meta's diagnostics, your browser's developer tools and your server logs to find where events are lost or duplicated.",
                                "When the browser and the server both send one purchase, give both the same event name and event ID so Meta counts it once.",
                                "Before you price any Conversions API work, check whether Meta's one-click option covers your setup. Confirm the events it creates in Events Manager.",
                                "The Conversions API is another data path. It isn't a consent bypass, and it doesn't guarantee recovered attribution.",
                            ]}
                        />
                    </section>

                    <div className="my-10">
                        <SignalLeakAnimation />
                    </div>

                    <BlogHeader>First: fewer orders, or fewer recorded orders?</BlogHeader>
                    <BlogText>
                        These are different problems with different fixes. Your store or payment system shows what
                        customers actually bought. The ad platform shows which of those sales it can link to an ad.
                        If real orders are flat and only the ad dashboard dropped, the problem is measurement. If real
                        orders dropped too, look at the campaign, the offer and the checkout before you touch the
                        tracking.
                    </BlogText>
                    <BlogText>
                        Open your store report beside the ad dashboard. Pick two equal, finished periods, line up the
                        time zones, and compare paid orders and revenue after refunds. In the ad report, check which
                        date conversions are counted on and the attribution window.{" "}
                        <a href="https://support.google.com/google-ads/answer/6270625" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Google Ads, for example, can credit a sale to the date of the ad click</a>,
                        while your store records the purchase date.
                    </BlogText>
                    <BlogText>
                        Two causes of rising ad cost have nothing to do with tracking. The first is the auction: what
                        you pay depends on how many other advertisers want the same people this month. The second is
                        creative fatigue: people who have seen the same ad many times respond less. Rule both out
                        before paying for tracking work, because better measurement fixes neither.
                    </BlogText>

                    <BlogHeader>Why the browser pixel loses events</BlogHeader>
                    <BlogText>
                        The Meta Pixel is JavaScript running in someone else&apos;s browser, and browsers have been
                        removing the things it relied on. It still loads, so a quick test looks fine, while a growing
                        share of real customers never reach Meta.
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>
                            <strong>App Tracking Transparency.</strong> Since iOS 14.5,{" "}
                            <a href="https://developer.apple.com/app-store/user-privacy-and-data-use/" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>{spec("apple-app-tracking-transparency").value}</a>{" "}
                            across other companies&apos; apps and websites. When someone declines, the tracking you&apos;re
                            allowed to do is restricted. That&apos;s a consent outcome, not a bug.
                        </li>
                        <li>
                            <strong>Third-party cookies are blocked.</strong>{" "}
                            <a href="https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Safari has blocked cross-site cookies by default since version 13.1</a>,
                            and Firefox does the same. Matching that relied on those cookies stops working.
                        </li>
                        <li>
                            <strong>Safari&apos;s seven-day limit.</strong> In the same WebKit update, WebKit began deleting
                            script-written storage for a site after seven days of Safari use without the visitor
                            interacting with that site. Someone who clicks an ad, returns two weeks later and buys may
                            have lost the link back to the click.
                        </li>
                        <li>
                            <strong>Ad blockers and consent banners.</strong> An ad blocker stops the request before it
                            leaves the browser. A consent banner holds it until someone accepts. That&apos;s why a pixel
                            can work in your own test and still miss real buyers.
                        </li>
                        <li>
                            <strong>Shopify switched off script tags on its order pages.</strong>{" "}
                            <a href="https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation/order-status" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Shopify&apos;s documentation gives the dates</a>:
                            script tags stopped running on the Thank you and Order status pages on August 28, 2025 for
                            Plus stores and on August 26, 2026 for all other stores. If any conversion tracking lived
                            there, it has already stopped. For Meta, the native sales-channel integration is the
                            supported path.
                        </li>
                    </ul>
                    <BlogText>
                        The pixel is a guest in someone else&apos;s browser. A server event is a message your own server
                        sends. That makes it more reliable. Here&apos;s what it can and can&apos;t do.
                    </BlogText>

                    <BlogHeader>Sort your losses into two piles</BlogHeader>
                    <ComparisonGrid
                        left={{
                            label: "Consent loss: leave it alone",
                            items: [
                                "The customer declined tracking",
                                "No server integration recovers these, by design",
                                "Expect reported conversions to stay below your real order count, permanently",
                            ],
                        }}
                        right={{
                            label: "Technical loss: worth fixing",
                            items: [
                                "An ad blocker stopped the browser request",
                                "Safari cleared the browser state before the customer returned",
                                "A checkout page stopped running your script",
                                "A permitted event never arrived, and a server call would have carried it",
                            ],
                        }}
                    />
                    <BlogText>
                        Server-side delivery through the Conversions API addresses the second pile. It does nothing to
                        the first, and it shouldn&apos;t be sold as if it did. Everything below about server events
                        assumes this split.
                    </BlogText>
                    <BlogQuote>
                        If Meta reports fewer sales than your shop admin, the campaign is often fine. The data path is what is leaking.
                    </BlogQuote>

                    <BlogHeader>Make sure you compare like with like</BlogHeader>
                    <BlogText>
                        A storefront normally counts completed orders. A CRM may count qualified leads. Ads Manager
                        applies its own attribution rules to the events it can link to ads. A mismatch on its own
                        doesn&apos;t prove the Pixel is broken.
                    </BlogText>
                    <BlogList
                        items={[
                            "Write down the business event, for example a paid order, with test orders and cancellations excluded.",
                            "Write down which system is the source of truth, the currency, the time zone, the order states and the dates compared.",
                            "Where permitted, export event identifiers so individual records can be matched, not just totals.",
                            "Separate delivery from attribution. An event can reach Meta and still not be credited to an ad.",
                        ]}
                    />
                    <BlogText>
                        Keep the comparison in a simple sheet, one row per period. Compare equal, finished windows, in
                        the same time zone, or the difference column means nothing:
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-3">Date range</th><th className="p-3">Store orders</th><th className="p-3">Meta-reported purchases</th><th className="p-3">Difference</th><th className="p-3">Notes</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><td className="p-3">The same finished window in both systems</td><td className="p-3">Paid orders, test orders and cancellations removed</td><td className="p-3">Purchases in Ads Manager for the same window and attribution setting</td><td className="p-3">Store orders minus Meta purchases</td><td className="p-3">Consent changes, site releases, tracking edits, refunds</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader>A browser and server diagnostic sequence</BlogHeader>
                    <BlogText>
                        Confirm which pixel or dataset is firing before anything else, and remove stale or duplicate
                        integrations, because nothing downstream can be read until you know that. Then test the
                        browser event and the server event separately, and record the consent state for each test.
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Confirm the expected Pixel or dataset ID, and remove stale or duplicate integrations.</li>
                        <li>
                            Use the Meta Pixel Helper for the browser event, the Test Events tool in Events Manager for
                            the server event, and the browser&apos;s network panel alongside both.{" "}
                            <a href="https://developers.facebook.com/docs/marketing-api/conversions-api/" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Meta documents</a>{" "}
                            that test_event_code is for testing only and must be removed from live payloads.
                        </li>
                        <li>Check the event name, when it fired, its value, currency, source page and event ID.</li>
                        <li>
                            For server events, confirm the parameters Meta lists as required are present, including
                            action_source, event_source_url and client_user_agent. Log accepted and rejected
                            parameters without logging personal data.
                        </li>
                        <li>Repeat a controlled test for consent accepted, consent declined, a returning visitor, checkout, and a refund or cancellation.</li>
                        <li>Make sure live tags don&apos;t fire from preview, staging, bots or your own staff, unless you&apos;ve deliberately separated them.</li>
                    </ul>
                    <InsightBox variant="warning" label="An accepted request isn't proof">
                        An accepted request doesn&apos;t prove correct attribution, consent handling, deduplication or
                        value. Check the event in diagnostics, then reconcile it against your own records.
                    </InsightBox>

                    <div className="-mx-6 overflow-x-auto px-6 md:mx-0 md:px-0" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="responsive-stack-table w-full min-w-[560px] border-collapse text-sm">
                            <thead>
                                <tr className="bg-stone-100">
                                    <th className="border border-stone-300 px-4 py-3 text-left font-semibold text-charcoal">What happens</th>
                                    <th className="border border-stone-300 px-4 py-3 text-left font-semibold text-charcoal">Pixel only</th>
                                    <th className="border border-stone-300 px-4 py-3 text-left font-semibold text-charcoal">Pixel plus server events</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="border border-stone-300 px-4 py-3 font-medium text-charcoal">Customer declined tracking</td>
                                    <td data-label="Pixel only" className="border border-stone-300 px-4 py-3 text-stone-700">Restricted, correctly</td>
                                    <td data-label="Pixel plus server" className="border border-stone-300 px-4 py-3 text-stone-700">Still restricted (the first pile)</td>
                                </tr>
                                <tr className="bg-stone-50">
                                    <td className="border border-stone-300 px-4 py-3 font-medium text-charcoal">Ad blocker stops the browser request</td>
                                    <td data-label="Pixel only" className="border border-stone-300 px-4 py-3 text-stone-700">Event never leaves the browser</td>
                                    <td data-label="Pixel plus server" className="border border-stone-300 px-4 py-3 text-stone-700">The server copy still sends</td>
                                </tr>
                                <tr>
                                    <td className="border border-stone-300 px-4 py-3 font-medium text-charcoal">Purchase after Safari clears storage</td>
                                    <td data-label="Pixel only" className="border border-stone-300 px-4 py-3 text-stone-700">Link back to the click is gone</td>
                                    <td data-label="Pixel plus server" className="border border-stone-300 px-4 py-3 text-stone-700">Server events don&apos;t depend on browser storage</td>
                                </tr>
                                <tr className="bg-stone-50">
                                    <td className="border border-stone-300 px-4 py-3 font-medium text-charcoal">Checkout page stops running scripts</td>
                                    <td data-label="Pixel only" className="border border-stone-300 px-4 py-3 text-stone-700">Tracking silently stops</td>
                                    <td data-label="Pixel plus server" className="border border-stone-300 px-4 py-3 text-stone-700">The order still sends from your system</td>
                                </tr>
                                <tr>
                                    <td className="border border-stone-300 px-4 py-3 font-medium text-charcoal">Risk of counting one sale twice</td>
                                    <td data-label="Pixel only" className="border border-stone-300 px-4 py-3 text-stone-700">Low, one path only</td>
                                    <td data-label="Pixel plus server" className="border border-stone-300 px-4 py-3 text-stone-700">Real, so you need deduplication</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader>A 30-minute purchase test</BlogHeader>
                    <BlogText>
                        Test one real purchase from start to finish before you change anything. It takes about half an
                        hour and shows whether the event leaves the browser, reaches Meta, carries the right details and
                        is counted once. Run it on the live checkout, not a preview, and write down what you see at each
                        step.
                    </BlogText>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Open Test Events in Events Manager, and the Meta Pixel Helper in your browser.</li>
                        <li>Accept consent and place a real test order on the live checkout.</li>
                        <li>In Test Events, check the Purchase event&apos;s name, value, currency and event ID, for the browser copy and the server copy.</li>
                        <li>Check that both copies share the same event ID, so Meta counts the purchase once.</li>
                        <li>Repeat the order with consent declined, and check the events follow that choice.</li>
                        <li>Cancel or refund the test orders, and remove any test_event_code from live payloads.</li>
                    </ol>

                    <BlogHeader>How browser and server deduplication works</BlogHeader>
                    <BlogText>
                        Deduplication stops one purchase counting twice when both the browser and the server report
                        it.{" "}
                        <a href="https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events/" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Meta matches the two copies by event name and event ID</a>.
                        Generate one ID per purchase, send it through both paths, and never reuse it for a different
                        purchase. For what building and running both paths involves, see{" "}
                        <Link href="/blog/meta-conversions-api-setup-cost" className="text-cognac hover:underline font-medium">what a Conversions API setup costs</Link>.
                    </BlogText>

                    <BlogHeader>Event Match Quality is a diagnostic, not a target</BlogHeader>
                    <BlogText>
                        Event Match Quality shows how well the customer details you send can be matched to Meta users.
                        A higher score can help matching. It isn&apos;t a required minimum, and it doesn&apos;t promise
                        lower costs or more attributed sales. Send only fields that are accurate, permitted and in the
                        format Meta currently asks for.
                    </BlogText>

                    <BlogHeader>Conversions API doesn&apos;t remove privacy duties</BlogHeader>
                    <BlogText>
                        Sending events from your server doesn&apos;t remove your privacy obligations.{" "}
                        <a href="https://www.facebook.com/legal/terms/businesstools" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Meta&apos;s Business Tools Terms</a>{" "}
                        apply to the Pixel and the Conversions API alike. Hashing an email before sending it
                        doesn&apos;t make it anonymous, and it doesn&apos;t remove the need for consent.
                    </BlogText>
                    <BlogText>
                        Who is responsible for what depends on the product, the data flow, the country and the parties
                        involved. Map each field from collection through browser, server, Meta, storage, retention and
                        deletion. Align tag and server behaviour with the consent choices the site actually offers.
                        Avoid sending sensitive or unnecessary data in URLs, custom parameters, logs or event names.
                        This guide isn&apos;t legal advice; get qualified advice for the jurisdictions and data you
                        handle. Where the tracking code lives and who controls it is covered in{" "}
                        <Link href="/blog/do-you-own-your-website" className="text-cognac hover:underline font-medium">who owns your website and its code</Link>.
                    </BlogText>
                    <BlogText>
                        Custom conversions that suggest a health condition or financial status get flagged.{" "}
                        <a href="https://developers.facebook.com/docs/marketing-api/reference/custom-conversion/" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Meta&apos;s custom conversions reference</a>{" "}
                        says that since September 2, 2025, flagged conversions, such as ones named after
                        &ldquo;diabetes&rdquo; or &ldquo;credit score&rdquo;, can&apos;t be used to run campaigns. If you
                        advertise a clinic, a health service or a financial product, name conversions after the
                        action, such as &ldquo;Booking completed&rdquo;, not after a condition or a customer&apos;s finances.
                    </BlogText>

                    <BlogHeader>Shopify and other managed integrations</BlogHeader>
                    <BlogText>
                        Shopify&apos;s Meta sales channel handles much of the browser and server tracking for you, but
                        test it before you rely on it. Check its data-sharing setting, then confirm event names, IDs,
                        values and deduplication in Events Manager. Labels and supported events change, so use the
                        current Shopify and Meta screens, not an older tutorial. To compare a managed integration with
                        a storefront you control, see{" "}
                        <Link href="/blog/shopify-vs-custom-website" className="text-cognac hover:underline font-medium">Shopify compared with a custom website</Link>.
                    </BlogText>

                    <h3 className="mt-8 text-xl font-bold text-charcoal">Is there a free route first?</h3>
                    <div data-speakable="true">
                        <BlogText>
                            Often, yes, and it&apos;s worth checking before anyone quotes you.{" "}
                            <a href="https://www.facebook.com/business/news/pixel-conversionsapi-updates" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Meta announced a one-click Conversions API option on April 15, 2026</a>,
                            describing it as needing no technical expertise, no cost and no ongoing maintenance.
                            Eligibility and event coverage still need checking. Look at the resulting events,
                            parameters and deduplication in Events Manager, because the announcement doesn&apos;t prove
                            every event is covered. If you already use a partner integration or a custom Conversions API setup,
                            Meta says nothing changes.
                        </BlogText>
                    </div>
                    <BlogText>
                        In the same announcement, Meta reports an average 17.8% lower cost per result for advertisers
                        using a Conversions API setup for web events. That compares two groups of advertisers, not one
                        account before and after, so don&apos;t use it in a forecast.
                    </BlogText>

                    <h3 className="mt-8 text-xl font-bold text-charcoal">Why isn&apos;t my Shopify sale showing in Meta Ads Manager?</h3>
                    <BlogText>Check four things in order before reinstalling anything:</BlogText>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>The order exists in Shopify admin.</li>
                        <li>An event was sent for it, confirmed with Test Events on a real transaction, not a preview.</li>
                        <li>Meta accepted it, rather than dropping or deduplicating it.</li>
                        <li>How it was attributed. The sale may be recorded correctly but fall outside the reporting window, go to another channel, or be credited to a view the model doesn&apos;t count.</li>
                    </ol>
                    <BlogText>
                        A missing sale in Ads Manager is more often an attribution or consent outcome than a broken integration.
                    </BlogText>

                    <h3 className="mt-8 text-xl font-bold text-charcoal">What about tracking after the iOS privacy changes?</h3>
                    <BlogText>
                        Server events don&apos;t restore visibility into people who declined tracking. What server-side
                        delivery can improve is the completeness of events you&apos;re already permitted to send,
                        because a server call doesn&apos;t depend on the browser keeping state. Expect reported
                        conversions to stay below your order count.
                    </BlogText>

                    <BlogHeader>What to ask for when someone hands this over</BlogHeader>
                    <BlogList
                        items={[
                            "A dated event list and a map of where each event's data goes.",
                            "Consent test results for the regions and journeys you serve.",
                            "Browser and server request examples, with secrets and personal data removed.",
                            "Checks for deduplication, value, currency, timestamps, refunds and test traffic.",
                            "A report comparing what reached Meta, which sales Meta credited to ads, and the orders in your own records.",
                            "Named owners for monitoring, vendor changes, incidents, retention and deletion.",
                        ]}
                    />
                    <BlogText>
                        If the person who built the integration can&apos;t produce that list, you don&apos;t own the
                        integration. Be wary of any report that doesn&apos;t say when it was taken, what it covered and
                        what it can&apos;t show.
                    </BlogText>
                    <div className="my-6 rounded-xl border border-stone-200 bg-stone-50 p-5 text-sm leading-relaxed text-stone-700">
                        <p className="mb-2 font-bold text-charcoal">A brief you can send your developer</p>
                        <p>
                            Please hand over the following for our Meta tracking: a dated event list and a map of where each
                            event&apos;s data goes; consent test results for the regions and journeys we serve; browser and
                            server request examples, with secrets and personal data removed; checks for deduplication,
                            value, currency, timestamps, refunds and test traffic; a report comparing what reached Meta,
                            which sales Meta credited to ads, and our own orders; and named owners for monitoring, vendor
                            changes, incidents, retention and deletion.
                        </p>
                    </div>

                    <BlogHeader>What broken tracking looked like for one school</BlogHeader>
                    <BlogText>
                        A Step Above Medical teaches phlebotomy and IV therapy classes. When we rebuilt its website
                        and booking system, we also reviewed its Google Ads account. This was Google Ads, not Meta,
                        but it had the same fault: the ad platform was optimising for the
                        wrong event.
                    </BlogText>
                    <BlogText data-speakable="true">{MIGRATION_PROJECT_DETAILS.aStepAboveMedical.adsFix}</BlogText>
                    <BlogText>
                        The school also sends adjustments to Google Ads when a booking is refunded or cancelled.
                        To check your own setup, pick a refunded order and see whether the amount in your ad reports changed too.
                        These records show which sales were reported. They can&apos;t tell us how many bookings the ads caused. The full
                        project is in the{" "}
                        <Link href="/work/a-step-above-medical" className="text-cognac hover:underline font-medium">A Step Above Medical case study</Link>.
                    </BlogText>

                    <BlogHeader>If you run Google Ads too</BlogHeader>
                    <BlogText>
                        Check enhanced conversions and consent mode in your current account, not an older tutorial.{" "}
                        <a href="https://support.google.com/google-ads/answer/15712870" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Google describes enhanced conversions for web</a>{" "}
                        as adding hashed first-party customer data to your existing conversion tracking.{" "}
                        <a href="https://developers.google.com/tag-platform/security/guides/consent" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Google&apos;s consent mode</a>{" "}
                        needs its default consent state set before any measurement runs, then updated when a visitor
                        accepts, rejects or changes their choice. Test a first visit, acceptance, rejection, a return
                        visit and a withdrawn choice, and check the actual network requests, not only the banner.
                    </BlogText>

                    <BlogHeader>How we help</BlogHeader>
                    <BlogText>
                        Tracking breaks most often when the booking or payment happens somewhere you don&apos;t
                        control: a third-party checkout, a payment link sent by email, or a form that only sends an
                        enquiry. When booking and payment run on your own site, your server knows when a real sale
                        happens and can report it to Meta and Google directly, with refunds adjusted.
                    </BlogText>
                    <BlogText>
                        We build{" "}
                        <Link href="/services/training-business-websites" className="text-cognac hover:underline font-medium">websites and booking systems for training providers</Link>{" "}
                        and{" "}
                        <Link href="/services/ecommerce" className="text-cognac hover:underline font-medium">online stores</Link>{" "}
                        that work this way. We can include server-side tracking in your build. Your quote lists the events to send, which systems they come from, how consent works and how we’ll test them against your actual bookings or orders. See the{" "}
                        <Link href="/pricing" className="text-cognac hover:underline font-medium">pricing page</Link>.
                    </BlogText>

                    <BlogHeader>Primary sources</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 text-stone-700">
                        <li><a href="https://www.facebook.com/legal/terms/businesstools" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Meta Business Tools Terms</a></li>
                        <li><a href="https://www.facebook.com/legal/terms/dataprocessing" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Meta Data Processing Terms</a></li>
                        <li><a href="https://developers.facebook.com/docs/marketing-api/conversions-api/" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Meta Conversions API documentation</a></li>
                        <li><a href="https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events/" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Meta guidance for deduplicating Pixel and server events</a></li>
                        <li><a href="https://developers.facebook.com/docs/marketing-api/reference/custom-conversion/" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Meta custom conversions reference (health and financial flagging)</a></li>
                        <li><a href="https://www.facebook.com/business/news/pixel-conversionsapi-updates" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Meta announcement: Pixel and Conversions API updates (April 15, 2026)</a></li>
                        <li><a href="https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation/order-status" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Shopify: Order status script tag sunset dates</a></li>
                        <li><a href="https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>WebKit: full third-party cookie blocking and the seven-day storage limit</a></li>
                        <li><a href="https://developer.apple.com/app-store/user-privacy-and-data-use/" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Apple: user privacy and App Tracking Transparency</a></li>
                        <li><a href="https://support.google.com/google-ads/answer/6270625" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Google Ads: conversion columns, attribution and conversion-time reporting</a></li>
                        <li><a href="https://support.google.com/google-ads/answer/15712870" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Google Ads: enhanced conversions for web</a></li>
                        <li><a href="https://developers.google.com/tag-platform/security/guides/consent" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Google: default and updated consent states</a></li>
                    </ul>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <CheckCircle2 className="mb-5 h-11 w-11 text-cognac" />
                        <h2 className="mb-3 font-serif text-3xl">Get your measurement integration plan</h2>
                        <p className="mb-6 leading-relaxed text-stone-300">
                            We&apos;ll map the event path, check the current integration, and define a consent-aware,
                            testable scope. Any implementation and support commitment goes in the accepted scope.
                        </p>
                        <CalModalButton className="inline-flex items-center gap-2 rounded-full bg-cognac px-6 py-3 font-semibold text-white hover:bg-cognac/90">
                            Book a measurement plan call <ArrowRight className="h-4 w-4" />
                        </CalModalButton>
                    </section>

                    {postFAQs.length > 0 && <BlogFaq faqs={postFAQs} />}
                    <TopicUpLink postId={postId} />

                    <RelatedPosts currentPostId={postId} />
                </article>
            </main>
        </>
    );
}
