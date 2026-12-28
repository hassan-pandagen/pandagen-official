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
import { BlogAuthor, BlogHeader, BlogList, BlogText, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = dynamicImport(() => import("@/components/ui/CalModalButton"));

const postId = "meta-conversions-api-setup-cost";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
// 13 Dec 2026: retitled for the top query, "meta conversions api consultant" (tothbot review).
const title = "Meta Conversions API Setup: Consultant, DIY and Cost";
const description =
    "What does a Meta Conversions API consultant do? Compare four setup options, from the free one-click setup to a custom build, and see what affects cost.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    keywords: [
        "Meta Conversions API setup cost",
        "Meta CAPI implementation",
        "server-side event tracking",
        "Meta event deduplication",
        "Event Match Quality",
        "Meta CAPI cost",
        "server side tracking cost",
        "conversions API vs pixel",
        "is conversions API worth it",
        "meta conversions api consultant",
        "conversions api gateway",
        "is meta conversions api free",
    ],
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-06-14",
        modifiedTime: "2026-12-13",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/meta-conversions-api-setup-cost")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    {
        name: "Meta developer documentation: Conversions API",
        url: "https://developers.facebook.com/docs/marketing-api/conversions-api/",
    },
    {
        name: "Meta developer documentation: deduplicate Pixel and server events",
        url: "https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events/",
    },
    {
        name: "Meta developer documentation: Conversions API Gateway",
        url: "https://developers.facebook.com/docs/marketing-api/gateway-products/conversions-api-gateway",
    },
    { name: "Stape: Meta CAPI Gateway pricing (read December 13, 2026)", url: "https://stape.io/fb-capi-gateway" },
    { name: "Meta Business Tools Terms", url: "https://www.facebook.com/legal/terms/businesstools" },
    { name: "Meta Data Processing Terms", url: "https://www.facebook.com/legal/terms/dataprocessing" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            image: ogImageUrlForPath("/blog/meta-conversions-api-setup-cost"),
            description,
            datePublished: "2026-06-14",
            dateModified: "2026-12-13",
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
            wordCount: 2620,
            timeRequired: "PT11M",
            about: [
                { "@type": "Thing", name: "Conversions API", sameAs: ["https://developers.facebook.com/docs/marketing-api/conversions-api/"] },
                { "@type": "Thing", name: "Meta Pixel", sameAs: ["https://www.facebook.com/business/tools/meta-pixel"] },
                { "@type": "Thing", name: "Conversion Tracking" },
                { "@type": "Thing", name: "Web Analytics", sameAs: ["https://en.wikipedia.org/wiki/Web_analytics"] },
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
            datePublished: "2026-06-14",
            dateModified: "2026-12-13",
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

export default function MetaCAPISetupCostPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "Meta CAPI cost")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Measurement architecture</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Meta Conversions API Setup: <span className="italic text-cognac">What a Consultant Does and What It Costs</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            A Conversions API consultant connects your store, booking tool or CRM to Meta, so sales and
                            leads are reported from the record that knows they happened. You should get an event map,
                            deduplication between pixel and server, tests in Meta&apos;s Test Events and a check against your
                            own orders. Many stores need none of that: Meta&apos;s one-click setup has no setup fees. When
                            you do need a custom build, the price depends on how many events and systems are involved, your
                            consent rules and who watches it afterwards.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            {/* 13 Dec 2026: the April 15, 2026 announcement quote was dropped; we couldn't find it on Meta's news page today. */}
                            Meta&apos;s Conversions API, Gateway and deduplication documentation and Stape&apos;s pricing were reread on December 13, 2026. The Panda Patches figures are counts from the founders&apos; own store for November 10 to December 9, 2026.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="meta-conversions-api-setup-cost" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="meta-conversions-api-setup-cost" published="2026-06-14" readTime="11 min read" linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/" />

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">What you should get from whoever sets it up</h2>
                        <BlogList
                            items={[
                                "An event map: each tracked action, what triggers it and which record proves it happened.",
                                "Deduplication between the pixel and the server, using the same event name and event ID on both.",
                                "Tests in Meta's Test Events, then a check of live events against your own orders or leads.",
                                "Consent rules written down: what you may send about a customer, and what happens when they opt out.",
                                "A handover: who owns the access token, who gets the alert when events stop, and what each route costs to run.",
                            ]}
                        />
                    </section>

                    <BlogHeader>What Meta Conversions API does</BlogHeader>
                    <BlogText>
                        Conversions API sends events from a server, store platform, CRM or other business system to
                        Meta. It runs alongside the Meta Pixel. The pixel runs in your customer&apos;s browser, so it only
                        reports what that browser manages to send; Conversions API reports the sale or lead from the
                        record that knows it happened. You normally run both and give Meta a shared event ID so one
                        sale isn&apos;t counted twice. How many events the browser loses has to be measured against your
                        own records, not assumed.
                    </BlogText>
                    <BlogText>
                        Sending events from your own server doesn&apos;t get you around consent rules. Before you build it,
                        write down why you collect each field, what gives you the right to, what you tell people, what
                        happens when someone opts out, how long you keep it and who processes it for you. Get privacy
                        counsel to look at it where that matters. Meta&apos;s Business Tools Terms and Data Processing
                        Terms apply on top of all of that.
                    </BlogText>

                    <BlogHeader id="routes">Is Meta Conversions API free? The four routes, cheapest first</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Many stores can switch it on without paying anyone. What costs money is the route you take,
                            and there are four. Start at the top and stop at the first one that covers your events.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Meta's one-click setup or your platform's partner integration. Meta's developer documentation says website events can be set up \u201cin one click from Meta Events Manager, with no code, configuration, or setup fees\u201d (read December 13, 2026). Shopify, WooCommerce, Wix and BigCommerce stores sending standard events usually stop here. Check in Events Manager that the events you care about are covered.",
                            "The Conversions API Gateway, run in your own cloud account or hosted by a partner. Worth it when you want server-side delivery without writing code and your events are still close to standard. Costs are covered in the next section.",
                            "Server-side Google Tag Manager on your own cloud instance. Worth it mainly when you already run server-side tagging for other tools, so Meta is one more tag rather than a new system.",
                            "A direct integration written against your own order database, payment webhook or CRM. The only route that fits when the conversion isn't a standard ecommerce event, when the value is worked out later, when refunds and cancellations must flow back, or when the sale happens by phone or in a CRM. This is the route with real engineering in it.",
                        ]}
                    />
                    <InsightBox variant="warning">
                        The most common expensive mistake is <strong>buying a custom integration for a store whose
                        events the free partner integration already supports.</strong> Before you commission any work,
                        check in Events Manager whether your platform is a Meta partner and whether the events you need
                        are in its standard set.
                    </InsightBox>
                    <BlogText>
                        This is also why published price ranges for &ldquo;setting up the Conversions API&rdquo;
                        disagree so much: they mix a free toggle and a custom build into one number. We don&apos;t
                        publish a market range for that reason. Find out which route you need before you accept any
                        figure, including ours.
                    </BlogText>

                    <BlogHeader id="gateway">What the Conversions API Gateway costs</BlogHeader>
                    <BlogText>
                        Meta describes the Conversions API Gateway as &ldquo;a self-serve configuration option in Events
                        Manager&rdquo; and says &ldquo;the only cost of the Conversions API Gateway is the associated
                        cloud resource or partner fees.&rdquo; You either run it in a cloud account your business owns
                        (Meta lists AWS EKS, AWS ECS Express and Google Cloud) or pay a partner to host it. Stape, one
                        such host, lists its Meta CAPI Gateway from $8 per pixel per month billed annually, with a
                        7-day free trial. Meta also notes that if you only need to send website events, its one-click
                        setup does the job without you hosting anything. We read both pages on December 13, 2026;
                        check them again before you buy, because the prices and options change.
                    </BlogText>

                    <BlogHeader id="price">What actually moves the price of a custom setup</BlogHeader>
                    <BlogText>
                        Scope moves the price, not the platform. These are the drivers to push any vendor on.
                    </BlogText>
                    <div className="responsive-stack-wrap my-8 overflow-x-auto" tabIndex={0} role="region" aria-label="Table: What actually moves the price of a custom setup">
                        <table className="responsive-stack-table w-full min-w-[560px] border-collapse text-sm">
                            <thead>
                                <tr className="border-b border-stone-300 bg-stone-50">
                                    <th className="p-3 text-left font-semibold text-stone-700">Cost driver</th>
                                    <th className="p-3 text-left font-semibold text-stone-700">Cheaper end</th>
                                    <th className="p-3 text-left font-semibold text-stone-700">Expensive end</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-100">
                                {[
                                    ["Event set", "One lead event and one confirmation", "Catalog, checkout, subscriptions, refunds, offline sales"],
                                    ["Source systems", "One platform that already holds the order", "CRM, ERP, payment processor and site all in the path"],
                                    ["Consent model", "One market, one banner, one lawful basis", "Multiple regions, per-purpose consent, suppression rules"],
                                    ["Identity data", "Clean, normalized email and phone already stored", "Sparse, unvalidated or duplicated customer records"],
                                    ["Deduplication", "Browser and server both built by the same team", "An existing pixel or tag manager setup nobody owns"],
                                    ["Accounts and domains", "One pixel, one domain, one business unit", "Several pixels, markets, brands or subdomains"],
                                    ["Backfill and offline", "None required", "Historical import plus ongoing offline event uploads"],
                                    ["Ongoing ownership", "Client takes the alerts after handover", "Monitored, reconciled and maintained under a retainer"],
                                ].map(([driver, low, high]) => (
                                    <tr key={driver} className="hover:bg-stone-50">
                                        <th scope="row" className="row-head p-3 font-medium text-stone-700">{driver}</th>
                                        <td data-label="Cheaper end" className="p-3 text-stone-600">{low}</td>
                                        <td data-label="Expensive end" className="p-3 text-stone-600">{high}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader id="full-setup">What does a full tracking setup include?</BlogHeader>
                    <BlogText>
                        A full setup covers seven steps, from catching the ad click to naming who owns the alert. Each
                        one is a decision that has to be written down before it can be priced. A product catalog feed
                        for catalog ads is a separate piece of work, so scope it as its own line if you need one.
                    </BlogText>
                    <BlogList
                        items={[
                            "Capture ad click identifiers on landing. Meta's fbclid arrives on the URL and becomes the _fbc cookie; _fbp is the browser cookie Meta's own script sets. Keep both against the visitor so a purchase three days later can still carry them.",
                            "Pick the system of record for each event. A paid order should be reported by whatever knows the payment succeeded, usually the order database or the payment webhook, not a thank-you page that may never load.",
                            "Fire the server event from that system, with the event ID, event time, action source and the customer details the consent state allows.",
                            "Normalize and hash the match keys before sending. Meta requires SHA-256 hashing for email, phone, name, city and similar fields, with trimming and lower-casing first. Get the normalization wrong and the hash never matches.",
                            "Handle hosted checkouts deliberately. Stripe, Square, Calendly and CRM-hosted forms move the buyer off your domain, which is where a browser-only pixel loses sight of the conversion. A server event from the payment record covers that hop.",
                            "Decide what happens to phone and manually created orders. They can be sent, but they arrive without _fbc, _fbp or UTM values, so expect weaker matching.",
                            "Set up retries, logging of failed sends and an alert when accepted events drop, then name the person who owns that alert.",
                        ]}
                    />

                    <BlogHeader>Deduplication must be tested, not promised</BlogHeader>
                    <BlogText>
                        Meta&apos;s developer page &ldquo;Deduplicate Pixel and Server Events&rdquo; (read December 13,
                        2026) says the pixel&apos;s eventID must match the server&apos;s event_id and the event names must
                        match. In Meta&apos;s words: &ldquo;If we find the same server key combination (event_id and
                        event_name) and browser key combination (eventID and event) sent to the same Pixel ID within
                        48 hours, we discard the subsequent events.&rdquo; So test it instead of trusting a promise that
                        nothing double-counts.
                    </BlogText>
                    <BlogList
                        items={[
                            "Create the event ID at the business action, not once in the browser and again on the server, so both channels carry the same value.",
                            "Send the same event name on both channels. A browser Purchase and a server purchase_completed won't deduplicate.",
                            "Store the event ID against the order or lead. A retry hours later must reuse the original ID, not make a new one.",
                            "Test the awkward paths: a refund, a canceled order, a duplicate form submission, a delayed webhook and a manually created order.",
                        ]}
                    />

                    <BlogHeader>Match keys are what move Event Match Quality</BlogHeader>
                    <BlogText>
                        Event Match Quality reflects how much usable customer information travels with an event. One
                        hashed email is thin. Email plus _fbp, IP and user agent is better. Email plus _fbc, _fbp, IP,
                        user agent and campaign parameters is better again. A good score tells you only that you sent
                        Meta enough detail to match. It doesn&apos;t prove consent, correct records, no double-counting
                        or better campaigns.
                    </BlogText>

                    <BlogHeader id="worth-it">Is it worth setting up? Reconcile first</BlogHeader>
                    <BlogText>
                        Run this check before you accept any quote. It usually takes an afternoon, and it either
                        justifies the project or saves you the money.
                    </BlogText>
                    <BlogList
                        items={[
                            "Count the real conversions in your own system of record for a fixed period. That number is the yardstick for everything else.",
                            "Compare it with what Events Manager reports for the same period and event, with the same attribution window and filters.",
                            "Open the Diagnostics tab and read the warnings. Missing parameters, unhashed data and invalid event times are usually setup faults, not a reason to buy anything.",
                            "Split the gap by path: orders on your own domain, orders on a hosted checkout, and orders your staff create by phone or in person.",
                            "Only then decide what to build, and write the numbers you saw into the scope so the work can be tested against them.",
                        ]}
                    />
                    <BlogText>
                        <strong>It&apos;s worth scoping if</strong> you spend on Meta ads every month, you take leads or
                        payments online, and your conversion finishes somewhere a browser script can&apos;t reliably
                        reach: a hosted checkout, a booking tool, a CRM form, a phone call or an order your staff key in
                        later. <strong>You don&apos;t need it yet if</strong> you aren&apos;t running Meta ads, your spend
                        is too small for better data to change a budget decision, or the plainer problems aren&apos;t
                        fixed: a broken pixel, an event on the wrong button, a missing consent banner or an untested
                        checkout. Each of those distorts your numbers more than browser loss and costs less to fix.
                    </BlogText>

                    <BlogHeader id="checklist">One checklist for scoping, hiring and sign-off</BlogHeader>
                    <BlogText>
                        Use the same list to brief a vendor, compare quotes and accept the work. A vendor who can&apos;t
                        answer these in writing is quoting a guess.
                    </BlogText>
                    <BlogList
                        items={[
                            "Which events will be sent, from which system, and what record proves each one? Include refunds, cancellations and test orders.",
                            "Which of the four routes (one-click or partner, Gateway, server-side tagging, or direct), and which processors and recurring charges come with it?",
                            "Who holds the access token and the pixel or dataset, and do they stay in your business account if you part ways?",
                            "How is each customer field sourced, normalized, permitted and sent, and what happens when someone withholds consent?",
                            "Which deduplication tests will be shown in Test Events: refunds, retries, delayed events and manual orders?",
                            "How closely must live events match your own records, over what period, before the work is accepted?",
                            "Who gets the alert when events stop arriving, what support is included, and how are later changes priced?",
                        ]}
                    />

                    <BlogHeader id="example">An example from the founders&apos; own store: 149 of 149 paid orders reached Meta</BlogHeader>
                    <BlogText>
                        {/* 13 Dec 2026: counts from read-only SELECT queries on the Panda Patches orders table, run by the owners; method kept so it can be rerun. Replaces two undated screenshots. */}
                        Panda Patches is owned by PandaCodeGen co-founder Imran Raza Ladhani, so this isn&apos;t
                        independent client proof. From November 10 to December 9, 2026 (30 days, UTC, by order date),
                        the store had 149 paid orders. Its server sent a Purchase event to Meta for every one, and Meta
                        accepted all 149: the stored API response showed no error and one event received for each.
                        &ldquo;Accepted&rdquo; means only that. It doesn&apos;t prove deduplication, attribution or that
                        Meta matched the order to an ad. We publish counts only, no customer details.
                    </BlogText>
                    <div className="responsive-stack-wrap my-8 overflow-x-auto" tabIndex={0} role="region" aria-label="Table: An example from the founders' own store: 149 of 149 paid orders reached Meta">
                        <table className="responsive-stack-table w-full min-w-[560px] border-collapse text-sm">
                            <thead>
                                <tr className="border-b border-stone-300 bg-stone-50">
                                    <th className="p-3 text-left font-semibold text-stone-700">How the order was paid</th>
                                    <th className="p-3 text-left font-semibold text-stone-700">Paid orders, all sent and accepted</th>
                                    <th className="p-3 text-left font-semibold text-stone-700">Carried _fbc, _fbp or UTM</th>
                                    <th className="p-3 text-left font-semibold text-stone-700">No _fbc, _fbp or UTM</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-100">
                                {[
                                    ["Website calculator, paid on Square's hosted page", "10", "10", "0"],
                                    ["Pay link sent by staff, paid on Square's or PayPal's hosted page", "67", "49", "18"],
                                    ["Order made by staff in the CRM (phone, email, quote)", "72", "61", "11"],
                                    ["Total", "149", "120", "29"],
                                ].map(([path, paid, tracked, untracked]) => (
                                    <tr key={path} className="hover:bg-stone-50">
                                        <th scope="row" className="row-head p-3 font-medium text-stone-700">{path}</th>
                                        <td data-label="Paid orders, all sent and accepted" className="p-3 text-stone-600">{paid}</td>
                                        <td data-label="Carried _fbc, _fbp or UTM" className="p-3 text-stone-600">{tracked}</td>
                                        <td data-label="No _fbc, _fbp or UTM" className="p-3 text-stone-600">{untracked}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <p className="mt-2 text-xs text-stone-500">
                            Founder-affiliated: Panda Patches, one account, November 10 to December 9, 2026, UTC. Paid
                            orders only. &ldquo;No _fbc, _fbp or UTM&rdquo; means none of those three identifiers; it
                            doesn&apos;t mean no customer data.
                        </p>
                    </div>
                    <BlogText>
                        No order was paid on the store&apos;s own domain: even the website checkout hands payment to a
                        Square-hosted page, which is exactly where a browser-only pixel loses sight of the sale. Sending
                        the Purchase from the payment record covered all of them. The weak spot was matching, not
                        delivery. All 10 website orders carried an identifier. 29 of the 149 events (19.5%) carried
                        no click, browser or UTM identifier, and every one of those was a pay link (18) or a staff-made
                        order (11). Only 38 of 149 orders carried _fbc, Meta&apos;s ad-click ID. That measures
                        identifier coverage, not match quality: we didn&apos;t check Event Match Quality for these
                        orders. This is one store over one month, and Meta&apos;s own
                        Events Manager count for the same dates isn&apos;t included yet, so we don&apos;t claim the two
                        match.
                    </BlogText>
                    <BlogText>
                        How we counted: orders by creation date in UTC; &ldquo;paid&rdquo; means an amount was paid;
                        &ldquo;sent&rdquo; and &ldquo;accepted&rdquo; come from the Meta response stored on each order;
                        an order counts as carrying an identifier if it had _fbc (or an fbclid), _fbp or a UTM source.
                        We left out 17 trade orders from a reseller portal, which aren&apos;t paid at checkout and send no
                        Purchase, and 5 staff-made orders that weren&apos;t paid, because a Purchase is only sent once an
                        order is paid.
                    </BlogText>

                    <BlogHeader>How PandaCodeGen scopes the work</BlogHeader>
                    <BlogText>
                        {/* 13 Dec 2026: tothbot asked for one tier sentence, repeated nowhere else on the page (the cost FAQ is the only other mention). */}
                        A Conversions API integration sits in our Scale tier, from $5,000; Starter and Growth don&apos;t
                        include one. A cheap setup ends when events start arriving. Ours ends when deduplication has
                        been tested on real traffic, match keys have been checked in Event Match Quality, consent
                        behavior is proven and the live events reconcile with your records. If the free route covers
                        you, we&apos;ll tell you so. Payment is 30% at the start and 70% on delivery; see the{" "}
                        <Link href="/pricing" className="text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">pricing page</Link>.
                    </BlogText>

                    <BlogFaq faqs={postFAQs} heading="Frequently asked questions" />

                    <BlogHeader>Primary sources</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 text-stone-700">
                        {sources.map((source) => (
                            <li key={source.url}>
                                <a href={source.url} target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>
                                    {source.name}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <CheckCircle2 className="mb-5 h-11 w-11 text-cognac" />
                        <h2 className="mb-3 text-3xl font-bold">Scope your tracking setup</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            Bring your event list, platform, CRM or order system and current Meta diagnostics. We&apos;ll
                            find the smallest setup that works and write the data path, acceptance tests and who runs it
                            into the scope.
                        </p>
                        <CalModalButton className="inline-flex items-center gap-2 rounded-full bg-cognac px-6 py-3 font-bold text-white transition hover:bg-cognac/90">
                            Book a 15-min call <ArrowRight className="h-5 w-5" />
                        </CalModalButton>
                    </section>

                    <section className="mt-12">
                        <h2 className="mb-3 text-xl font-bold text-charcoal">Related reading</h2>
                        <p className="leading-relaxed text-stone-700">
                            For how to check whether you have fewer orders or only fewer recorded orders, and
                            where conversion signal is being lost before you buy anything, read{" "}
                            <Link href="/blog/fix-meta-ad-tracking-2026" className={sourceLinkClass}>
                                fixing Meta ad tracking
                            </Link>
                            . For the recurring software bill that funds work like this, see the{" "}
                            <Link href="/blog/shopify-app-costs-real-monthly-bill" className={sourceLinkClass}>
                                real Shopify app cost breakdown
                            </Link>
                            .
                        </p>
                    </section>

                    <TopicUpLink postId={postId} />

                    <RelatedPosts currentPostId={postId} />
                </article>
            </main>
        </>
    );
}
