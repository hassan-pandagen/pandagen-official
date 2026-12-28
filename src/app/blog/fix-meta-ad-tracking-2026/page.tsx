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
import { BlogAuthor, BlogHeader, BlogText } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";

import { blogPosts } from "@/data/blog";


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
        modifiedTime: "2026-12-23",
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
            dateModified: "2026-12-23",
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
            wordCount: 1500,
            timeRequired: "PT7M",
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
            dateModified: "2026-12-23",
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
                            Your ads may be fine. Meta can miss sales because a customer declined tracking, an ad blocker stopped the Pixel (Meta&apos;s tracking code on your site), or your checkout page no longer runs that code. You can&apos;t bring back the customers who declined, and you shouldn&apos;t try. You can fix most of the technical causes. Find yours in the list below, then run the 30-minute test.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Shopify, WebKit, Apple and Meta pages read on December 23, 2026.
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
                        readTime="7 min read"
                        bio="Hassan builds booking websites and online stores that report sales to ad platforms from the server."
                        linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/"
                    />

                    <BlogHeader id="causes">The most common causes</BlogHeader>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: The most common causes">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Cause</th><th scope="col" className="p-4">Can you fix it?</th><th scope="col" className="p-4">What to do</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">The customer declined tracking</th><td className="p-4 align-top">No, and you shouldn&apos;t try</td><td className="p-4 align-top">Expect Meta to show fewer sales than your store</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">An ad blocker stopped the Pixel</th><td className="p-4 align-top">Usually</td><td className="p-4 align-top"><a href="#server" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Send the sale from your server too</a></td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Safari cleared its stored data before the customer came back</th><td className="p-4 align-top">Partly</td><td className="p-4 align-top"><a href="#server" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Send the sale from your server too</a></td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">The page customers see after paying (the thank-you or order status page) no longer runs the tracking script</th><td className="p-4 align-top">Yes</td><td className="p-4 align-top"><a href="#shopify" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Use Shopify&apos;s own Facebook and Instagram connection</a></td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">The wrong Pixel, or two Pixels at once</th><td className="p-4 align-top">Yes</td><td className="p-4 align-top"><a href="#test" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Run the 30-minute test</a></td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">The same sale is sent twice</th><td className="p-4 align-top">Yes</td><td className="p-4 align-top"><a href="#double-counting" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Give both copies the same ID</a></td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Meta received the sale but credited it elsewhere</th><td className="p-4 align-top">It isn&apos;t a fault</td><td className="p-4 align-top"><a href="#compare" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Compare the same dates and rules</a></td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogText>
                        Not on Shopify? The Shopify row won&apos;t apply, but the rest will. Run the test below and check the Pixel ID first.
                    </BlogText>

                    <BlogHeader id="compare">First, are sales down or just the reports?</BlogHeader>
                    <BlogText>
                        Open your store report next to Ads Manager. Pick a finished week in the same time zone, and count paid orders after refunds.
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>Orders are steady and only Meta dropped:</strong> the tracking is the problem. Run the test below.</li>
                        <li><strong>Orders dropped too:</strong> look at the ads, the offer and the checkout first. Tracking won&apos;t fix those.</li>
                    </ul>
                    <BlogText>
                        The two numbers will never match exactly. Your store counts every order. Meta counts only the sales it can link to an ad, within your reporting window: the number of days your ad account allows between the click and the sale. Watch the gap from week to week instead. A sudden jump after a website change is the warning sign.
                    </BlogText>

                    <BlogHeader id="test">Test your Meta Pixel in 30 minutes</BlogHeader>
                    <BlogText>
                        The Meta Pixel is the tool many people still call the Facebook Pixel. You need Events Manager, which is in the menu of Meta Business Suite, and the free Meta Pixel Helper extension for Chrome. If an agency runs your ads, ask it for access. The Pixel and the ad account should belong to your business, not the agency.
                    </BlogText>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Open your site with Pixel Helper on. Check that it finds one Pixel, and that the ID matches the one in Events Manager.</li>
                        <li>In Events Manager, open Test Events.</li>
                        <li>Accept cookies and place a real order on your live checkout.</li>
                        <li>Check that a Purchase appears with the right amount and currency.</li>
                        <li>If it appears twice, once from the browser and once from the server, check that both carry the same event ID, a reference number that tells Meta they&apos;re one sale.</li>
                        <li>Place another order with cookies declined. Your tracking should respect that choice.</li>
                        <li>Refund every test order. Use a cheap product, because your payment provider may keep its card fee on a refund.</li>
                    </ol>
                    <BlogText>
                        <strong>If nothing appears,</strong> the usual causes are the wrong Pixel ID, a cookie choice, an ad blocker or an error in the page&apos;s code. Try again in another browser before you change anything.
                    </BlogText>
                    <BlogText>
                        <strong>If the purchase appears but the ad gets no credit,</strong> the Pixel works. The sale may fall outside your reporting window, or it may belong to another channel.
                    </BlogText>

                    <BlogText>
                        <strong>Stuck on a step?</strong> Send us a screenshot of Test Events and the list of conversions in your ad account through our <Link href="/contact" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">contact page</Link>. We&apos;ll tell you what looks wrong.
                    </BlogText>

                    <BlogHeader id="why">Why the Pixel misses sales</BlogHeader>
                    <BlogText>
                        The Pixel runs on your customer&apos;s device, so their settings affect what it can record.
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>iPhone privacy prompts.</strong> <a href="https://developer.apple.com/app-store/user-privacy-and-data-use/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Apple</a> requires apps to ask before they track people across other companies&apos; apps and websites.</li>
                        <li><strong>Safari&apos;s limits.</strong> Safari blocks tracking cookies from other sites. It also <a href="https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">deletes data that scripts saved</a> after seven days of use without a visit to your site. Someone who clicks an ad and buys two weeks later may look like a new visitor.</li>
                        <li><strong>Ad blockers.</strong> They can stop the Pixel before it sends anything.</li>
                        <li><strong>Cookie banners.</strong> If yours is set to hold the Pixel, nothing is sent until the visitor agrees. Ask a lawyer which rules apply where your customers live.</li>
                    </ul>

                    <BlogHeader id="shopify">Is your Shopify sale missing from Meta?</BlogHeader>
                    <BlogText>
                        Quite likely, if you or a developer pasted tracking code into the order status page (the page a customer sees after paying). Check that first. Shopify <a href="https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation/order-status" target="_blank" rel="noopener noreferrer" className="text-cognac underline">switched off that kind of script</a> on August 28, 2025 for Plus stores and on August 26, 2026 for everyone else.
                    </BlogText>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Use Shopify&apos;s own Facebook and Instagram connection instead of pasted code.</li>
                        <li>Open its settings and check that sales data is being shared with Meta.</li>
                        <li>Remove any old Pixel code from your theme, so sales aren&apos;t counted twice.</li>
                        <li>Run the test above.</li>
                    </ol>

                    <BlogHeader id="server">Does sending sales from your server help?</BlogHeader>
                    <BlogText>
                        Yes, for technical losses. Meta calls it the Conversions API: your store or website tells Meta about the sale directly, so an ad blocker on the customer&apos;s device can&apos;t block that copy. It doesn&apos;t bring back people who declined tracking, and it isn&apos;t a way around consent. <a href="https://www.facebook.com/legal/terms/businesstools" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Meta&apos;s rules</a> cover the Pixel and the Conversions API.
                    </BlogText>
                    <BlogText>
                        <strong>Try the free route first.</strong> Meta <a href="https://www.facebook.com/business/news/pixel-conversionsapi-updates" target="_blank" rel="noopener noreferrer" className="text-cognac underline">announced a one-click setup</a> in April 2026 that it says needs no technical skill and costs nothing. Run the 30-minute test afterward to see which events (actions such as a purchase or a booking) it covers. The free setup may not be enough if customers pay on a link or page you don&apos;t control. For that, see <Link href="/blog/meta-conversions-api-setup-cost" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">what a custom setup involves and costs</Link>.
                    </BlogText>
                    <h3 id="double-counting" className="mt-8 mb-3 text-xl font-bold text-charcoal">How to stop double counting</h3>
                    <BlogText>
                        When the browser and the server both report a sale, Meta needs to know it&apos;s one sale. Both copies must carry <a href="https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">the same event name and the same event ID</a>, which works like a reference number for the sale. Use a new ID for every purchase.
                    </BlogText>
                    <h3 id="restricted" className="mt-8 mb-3 text-xl font-bold text-charcoal">Health and finance advertisers</h3>
                    <BlogText>
                        Name each goal after what the customer did, not their health or money situation, such as &quot;Booking completed&quot;. Since September 2, 2025, Meta says it <a href="https://developers.facebook.com/docs/marketing-api/reference/custom-conversion/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">flags custom conversions</a> (goals you define yourself) that suggest a health condition or someone&apos;s finances, and that flagged ones can&apos;t be used in campaigns.
                    </BlogText>

                    <BlogHeader id="brief">What to ask your developer for</BlogHeader>
                    <BlogText>
                        Copy and send this:
                    </BlogText>
                    <div className="my-6 rounded-r-xl border-l-4 border-cognac bg-stone-50 p-6">
                        <p className="text-sm leading-relaxed text-stone-700">
                            &ldquo;Please send me: a list of every event we send to Meta and where it comes from; test
                            results with cookies accepted and declined; proof that a purchase is counted once; how
                            refunds are handled; one report comparing our orders with what Meta received and what it
                            credited to ads; and the name of the person who checks this each month.&rdquo;
                        </p>
                    </div>
                    <BlogText>
                        Ask for the date on every report. Tracking that worked in spring may not work now.
                    </BlogText>

                    <BlogHeader id="example">When the ads were counting the wrong thing</BlogHeader>
                    <BlogText>
                        A Step Above Medical teaches phlebotomy and IV therapy classes. We rebuilt its website and booking system, and checked its Google Ads account too. This was Google, not Meta, but any ad platform can have the same fault.
                    </BlogText>
                    <BlogText>
                        The old campaigns counted one conversion (the action an ad is meant to produce): a view of the homepage. There were 559 in the month before launch, and none was a booking. So Google went looking for cheap homepage visits. Now each paid registration is sent to Google Ads from the server, and refunds are adjusted automatically. The <Link href="/work/a-step-above-medical" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">case study</Link> has the full story.
                    </BlogText>
                    <BlogText>
                        Check your own account for this. Open the campaign settings and read what counts as a conversion. If it isn&apos;t a sale, a booking or a real enquiry, fix that before anything else.
                    </BlogText>

                    <BlogHeader id="help">How we can help</BlogHeader>
                    <BlogText>
                        Tracking is hardest to fix when the sale happens somewhere you don&apos;t control, such as a payment link in an email. When booking and payment run on your own site, your server knows about every sale and can report it. We build <Link href="/services/training-business-websites" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">booking websites for training businesses</Link> and <Link href="/services/ecommerce" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">online stores</Link> that work this way. Your quote lists which events are sent, how consent works and how we&apos;ll test them. See <Link href="/pricing" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">our prices</Link>.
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
                    </ul>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <CheckCircle2 className="mb-5 h-11 w-11 text-cognac" />
                        <h2 className="mb-3 font-serif text-3xl">Want a second pair of eyes?</h2>
                        <p className="mb-6 leading-relaxed text-stone-300">
                            Show us your store and your ad account&apos;s conversion list on a call. We&apos;ll tell you what&apos;s
                            likely broken and whether the free setup is enough.
                        </p>
                        <CalModalButton className="inline-flex items-center gap-2 rounded-full bg-cognac px-6 py-3 font-semibold text-white hover:bg-cognac/90">
                            Book a 15-min call <ArrowRight className="h-4 w-4" />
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
