import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { datasetSchemas } from "@/data/datasets";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Activity, Gauge, Layers3, Wrench } from "@/components/ui/EditorialIcons";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogHighlight, BlogList, BlogQuote, BlogText, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const QuoteModalButton = dynamicImport(() => import("@/components/ui/QuoteModalButton"));

const postId = "wix-too-slow";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "Why Is Wix So Slow? Causes and Fixes (2026)";
const description =
    "A slow Wix site usually comes down to media, fonts, apps and third-party scripts. How to tell editor lag from a slow site, find the cause and fix it inside Wix.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "why is my Wix site slow",
        "Wix site speed",
        "speed up Wix website",
        "Wix Core Web Vitals",
        "Wix performance optimization",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-04-10",
        modifiedTime: "2026-12-07T00:00:00-05:00",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/wix-too-slow")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "Wix Core Web Vitals", url: "https://support.wix.com/en/article/site-performance-about-core-web-vitals" },
    { name: "Wix Site Speed dashboard", url: "https://support.wix.com/en/article/understanding-your-site-speed-dashboard" },
    { name: "Wix performance guidance", url: "https://support.wix.com/en/site-performance" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        ...datasetSchemas("wix-too-slow"),
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            image: ogImageUrlForPath("/blog/wix-too-slow"),
            description,
            datePublished: "2026-04-10",
            dateModified: "2026-12-07",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["Wix", "Website migration", "Content management systems", "Technical SEO", "Next.js"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Wix performance",
            inLanguage: "en-US",
            about: [
                { "@type": "Thing", name: "Wix", sameAs: ["https://en.wikipedia.org/wiki/Wix.com"] },
                { "@type": "Thing", name: "Website builder", sameAs: ["https://en.wikipedia.org/wiki/Website_builder"] },
                { "@type": "Thing", name: "Website migration", sameAs: ["https://en.wikipedia.org/wiki/Data_migration"] },
            ],
            wordCount: 2165,
            timeRequired: "PT11M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: sources.map((source) => ({ "@type": "CreativeWork", ...source })),
        },
        {
            "@type": "WebPage",
            name: title,
            "@id": "https://www.pandacodegen.com/blog/wix-too-slow#webpage",
            url: "https://www.pandacodegen.com/blog/wix-too-slow",
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            breadcrumb: { "@id": "https://www.pandacodegen.com/blog/wix-too-slow#breadcrumb" },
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

const inlineLinkClass =
    "font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac";

export default function WixTooSlowPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/wix-too-slow#breadcrumb"} items={postCrumbs(postId, "Slow Wix site")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Wix performance</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Why Is Wix So Slow? <span className="italic text-cognac">Causes and Fixes</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            A slow Wix site usually comes down to what&apos;s on the page: large images and video, extra fonts
                            and animations, and apps and third-party scripts that load on pages that don&apos;t use them. Wix&apos;s
                            Site Speed dashboard shows which pages are slow for real visitors, and your browser&apos;s Network
                            panel shows what loads there, so you can find the cause in a few minutes before paying for a fix or a move.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">Wix&apos;s Site Speed dashboard and Core Web Vitals guidance rechecked December 7, 2026.</p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="wix-too-slow" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="wix-too-slow" published="2026-04-10" readTime="11 min read" />

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">The short answer</h2>
                        <BlogList
                            items={[
                                <>{"Check Wix's Real Visitor Experience and page-level data before relying on one "}<Link href="/blog/how-to-achieve-100-pagespeed" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Lighthouse</Link>{" run."}</>,
                                "Test representative homepage, content, dynamic, product and conversion routes separately.",
                                "Look at the images and video, the fonts, animations, apps, third-party code, the layout, and anything loaded on the fly.",
                                "Migrate only when verified requirements remain blocked after realistic Wix fixes.",
                            ]}
                        />
                    </section>

                    <div className="my-8 grid gap-4 sm:grid-cols-4">
                        {[
                            { icon: Activity, title: "Field", body: "What eligible real visitors experienced over time." },
                            { icon: Gauge, title: "Lab", body: "Repeatable diagnosis under recorded conditions." },
                            { icon: Layers3, title: "Route", body: "Template, content, apps and page state." },
                            { icon: Wrench, title: "Remedy", body: "The smallest change that addresses the evidence." },
                        ].map(({ icon: Icon, title: cardTitle, body }) => (
                            <div key={cardTitle} className="rounded-xl border border-stone-200 bg-stone-50 p-5">
                                <Icon className="mb-3 h-11 w-11 text-cognac" />
                                <h3 className="mb-2 font-bold text-charcoal">{cardTitle}</h3>
                                <p className="text-sm leading-relaxed text-stone-600">{body}</p>
                            </div>
                        ))}
                    </div>

                    <BlogHeader id="editor-or-site">First: is the site slow, or is the editor slow?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Many &quot;why is Wix so slow&quot; searches are about the builder, not the website.{" "}
                            <BlogHighlight>Visitors never load the Wix Editor or Wix Studio; they load the published site.</BlogHighlight>{" "}
                            So a builder that drags while you edit tells you nothing about what a customer gets, and
                            the fixes for the two problems don&apos;t overlap.
                        </BlogText>
                    </div>
                    <BlogText>
                        Separate them in about two minutes before you change anything:
                    </BlogText>
                    <BlogList
                        items={[
                            "Open your published URL in a private or incognito window, signed out of Wix, on a different device or network. That is what a visitor gets, with no editor, no session and no cache of yours.",
                            "If the published page loads acceptably and only the editor drags, it is an editing-environment problem: browser memory, open tabs, extensions, or a large page open in the builder. Nothing your customers see is affected, and nothing on the rest of this page will fix it.",
                            "If the published page is slow too, it is a site problem, and the measurement section below is where to start.",
                            "Check both on mobile as well as desktop. Editor lag is desktop-only by definition, so a page that is slow on a phone is always a site problem.",
                        ]}
                    />
                    <BlogText>
                        Closing browser tabs or disabling extensions can help a laggy editor. They will not speed up
                        the published site your customers visit. The rest of this guide deals with that published site.
                    </BlogText>

                    <BlogHeader id="is-it-slow">How do you know whether the Wix site is slow?</BlogHeader>
                    <BlogText>
                        Wix&apos;s current Site Speed dashboard separates Real Visitor Experience from a Google
                        PageSpeed simulation. Its real-user section uses Wix Analytics data and can break metrics down
                        by page; the simulation is a Lighthouse estimate. PageSpeed Insights can also show eligible
                        CrUX field data and a Lighthouse lab result. These sources answer different questions.
                    </BlogText>
                    <BlogList
                        items={[
                            "Note the URL, the template, the device, the connection, where you tested from, whether the cache was warm, what you consented to, and what state the page was in.",
                            "Check mobile and desktop separately.",
                            "Use field Core Web Vitals where enough real-user data exists.",
                            "Run at least three comparable lab tests for diagnosis instead of choosing the best result.",
                            "Save the report date, tool version and release state.",
                        ]}
                    />
                    <BlogText>
                        If the difference between field and lab evidence is new to you,{" "}
                        <Link href="/blog/core-web-vitals-explained" className={inlineLinkClass}>Core Web Vitals explained</Link>{" "}
                        covers what each metric records, and{" "}
                        <Link href="/blog/how-to-speed-up-your-website" className={inlineLinkClass}>how to find the slow part of any website</Link>{" "}
                        walks the same diagnosis without assuming a platform.
                    </BlogText>

                    <BlogHeader id="metrics">What should you measure?</BlogHeader>
                    <BlogText>
                        Google&apos;s field Core Web Vitals are LCP, INP and CLS, assessed at the 75th percentile.
                        Lighthouse adds lab diagnostics and a performance score. Also inspect server and network timing,
                        request chains, JavaScript main-thread work, images, fonts, layout shifts and interaction traces.
                        No single score establishes the business cause or migration requirement.
                    </BlogText>

                    <BlogQuote>
                        Wix speed is not one number. It changes page by page, app by app.
                    </BlogQuote>

                    <BlogHeader id="causes">Eight common Wix performance contributors</BlogHeader>
                    <BlogText>
                        These are hypotheses until a trace or a controlled change supports them. A visible Wix script is not automatically waste, and an app count is not a performance diagnosis. Work down the list against your own worst route and let the waterfall decide which of the eight is actually costing you time.
                    </BlogText>
                    <BlogList
                        items={[
                            "Large hero images, galleries, video and media loaded before they are needed.",
                            "Custom fonts, font variants and animated text delaying the largest visible element.",
                            "Apps and widgets adding code, requests, rendering or third-party dependencies.",
                            "Marketing, chat, analytics and custom scripts competing for main-thread time.",
                            "Animations, effects and complex layouts increasing rendering and visual instability.",
                            "Dense pages and a large DOM created by repeated elements or unnecessary sections.",
                            "CMS queries, repeaters, filters and dynamic data loading more work than the route needs.",
                            "Platform-controlled behavior that the site owner cannot change directly.",
                        ]}
                    />

                    <BlogHeader id="sample">What loads on real Wix sites? We tested 59</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            On 59 live Wix sites we tested on December 7, 2026, most of the JavaScript on the home page was
                            Wix&apos;s own: a median of 1,145 KB, against 145 KB from third parties. The largest element on the
                            home page, the one Largest Contentful Paint (LCP) times, was an image on 52 of the 59.
                            Twenty-two home pages loaded no third-party JavaScript at all.
                        </BlogText>
                    </div>
                    <div className="overflow-x-auto my-6" tabIndex={0} role="region" aria-label="Wix sample results">
                        <table className="min-w-[560px] w-full border-collapse border border-stone-300 text-sm">
                            <caption className="caption-top pb-2 text-left text-sm font-semibold text-stone-700">59 live Wix sites, home page plus one inner page each, measured December 7, 2026</caption>
                            <thead>
                                <tr className="bg-stone-100">
                                    <th className="p-3 text-left font-bold border border-stone-300">What we measured</th>
                                    <th className="p-3 text-left font-bold border border-stone-300">Result</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    ["Wix's own JavaScript on the home page (median, bytes transferred)", "1,145 KB; over 1 MB on 35 of 59"],
                                    ["Third-party JavaScript on the home page (median, bytes transferred)", "145 KB; more than Wix's own on 3 of 59"],
                                    ["Home pages loading no third-party JavaScript", "22 of 59"],
                                    ["Sites loading a script from the same third-party domain on both pages tested", "27 of 59"],
                                    ["Most common of those domains", "Google Tag Manager (19 sites), Meta's facebook.net (6), Google's DoubleClick ad network (6)"],
                                    ["Largest element on the home page", "An image on 52, text on 7"],
                                    ["Home page weight (median, total bytes transferred)", "3.0 MB; 12 of 59 over 5 MB"],
                                ].map(([m, n]) => (
                                    <tr key={m}>
                                        <td className="p-3 border border-stone-300">{m}</td>
                                        <td className="p-3 border border-stone-300">{n}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        We found the sites the same way as our{" "}
                        <Link href="/blog/squarespace-too-slow#sample" className={inlineLinkClass}>Squarespace sample</Link>,
                        and that page explains the method in full. For Wix we tested two pages per site: the home page,
                        and one inner page taken from the home page&apos;s links. About and Contact pages were picked
                        first (33 About, 12 Contact, 14 other), so the inner page wasn&apos;t chosen at random. We
                        checked 168 candidates from search. 62 no longer loaded and 46 weren&apos;t built on Wix, which
                        left 60, and PageSpeed failed on one of those. A script counts as Wix&apos;s own when it comes
                        from a Wix domain. Wix&apos;s error-monitoring script from Sentry, found on 58 of the 59, is
                        counted as neither Wix&apos;s nor third-party.
                    </BlogText>
                    <BlogText>
                        On most of these sites, check images first, because an image was the LCP element on 52 of 59.
                        Third-party scripts are the second check. 27 sites loaded a script from the same third-party
                        domain on both pages we tested, most often analytics such as Google Tag Manager, which a site
                        may want on every page. We didn&apos;t judge whether each one was needed.
                    </BlogText>
                    <BlogText>
                        What this sample can&apos;t tell you: Wix serves its own apps, such as Wix Bookings, Wix Chat
                        and Wix Forms, from Wix&apos;s servers, so the 1,145 KB can&apos;t be split into Wix&apos;s core
                        code and installed Wix apps. Some of it may come from apps an owner could remove. Two pages
                        aren&apos;t a whole site, and each page got one run. Business types are uneven, so we make no
                        claims by type. PageSpeed&apos;s lab LCP had a median of 6.6 seconds, but that&apos;s on a
                        simulated slow phone, and only 2 of the 59 had real-visitor data from Google. The median mobile
                        score of 75 comes from the same runs: LCP is a quarter of Lighthouse&apos;s score, so a page
                        with a slow LCP and good results elsewhere can still score in the 70s. The{" "}
                        <a href="/resources/wix-third-party-scripts.csv" className={inlineLinkClass}>raw results (CSV)</a>{" "}
                        and{" "}
                        <a href="https://github.com/hassan-pandagen/pandagen-official/tree/main/docs/research/datasets/wix-third-party-scripts" target="_blank" rel="noopener noreferrer" className={inlineLinkClass}>the method and script</a>{" "}
                        are published; no site is named.
                    </BlogText>

                    <BlogHeader id="apps">Apps and scripts that load on more than one page</BlogHeader>
                    <BlogText>
                        After images, check for apps that load on every page, whether or not the feature is visible
                        there. In our sample, 27 of 59 sites loaded a script from the same third-party domain on both
                        pages we tested. A chat widget installed
                        site-wide can load its script on product pages where nobody opens it, and a booking app can load
                        scheduling code on your About page. Wix&apos;s own Core Web Vitals guidance says to limit the
                        number of apps and widgets on each page and to remove third-party code that doesn&apos;t provide
                        clear value.
                    </BlogText>
                    <BlogList
                        items={[
                            "Live chat widgets: check whether yours loads site-wide or only where it is used. A chat launcher that renders on every page ships its JavaScript to readers who never open it.",
                            "Pop-up and email-capture apps: these often need to load early to decide whether to display, which can put them on the critical path. Check when yours executes.",
                            "Social feed widgets: call an external API on pages that do not show a feed.",
                            "Third-party widget suites: each embedded widget is typically its own external script request, so count them rather than counting the suite as one item.",
                            "Bookings and Events: scheduling code often loads across the site rather than only on the booking route.",
                        ]}
                    />
                    <InsightBox variant="info" label="Measure it on your own site in five minutes">
                        Open a page that does <em>not</em> use the feature, such as a blog post or an About page. Open the
                        browser Network panel, filter to JS, and hard-reload. Sort by size and look for scripts belonging
                        to apps that page has no reason to load. That list, ranked by transfer size, is your removal
                        order. We deliberately do not publish per-app kilobyte figures or prices here: both change with
                        app versions and plans, and the number that matters is the one measured on your own site today.
                    </InsightBox>

                    <BlogHeader id="fixes">What can you fix inside Wix?</BlogHeader>
                    <BlogText>
                        Most of what slows a Wix page is repairable without leaving Wix: media sizing, font variants, unused apps and widgets, heavy sections and effects, and how much sits above the fold. The discipline that makes it work is one controlled change at a time, retested on the same route, with field data given its collection period before you judge the result. Escalate to Wix support only for the parts the platform controls.
                    </BlogText>
                    <BlogList
                        items={[
                            "Use appropriately sized image formats and remove unnecessary above-the-fold media.",
                            "Reduce font families and weights and avoid animating the LCP candidate.",
                            "Remove apps, widgets and custom scripts that do not provide measured value.",
                            "Simplify heavy sections, galleries, effects and repeated layout elements.",
                            "Place non-critical content lower in the journey when that still serves the user.",
                            "Review CMS query, collection, repeater and pagination behavior.",
                            "Retest one controlled change at a time and monitor field data over its collection period.",
                            "Ask Wix support to investigate when documented fixes do not address platform-controlled work.",
                        ]}
                    />
                    <BlogText>
                        The order in which to attempt those changes, and how to verify each one, is set out in{" "}
                        <Link href="/blog/how-to-speed-up-your-website" className={inlineLinkClass}>our method for speeding up a website</Link>.
                        The same pattern of platform-controlled work appears in{" "}
                        <Link href="/blog/squarespace-too-slow" className={inlineLinkClass}>the equivalent Squarespace diagnosis</Link>{" "}
                        if you are comparing builders.
                    </BlogText>

                    <BlogHeader id="seo">Does a slow Wix site lose rankings?</BlogHeader>
                    <BlogText>
                        Google uses Core Web Vitals in broader ranking systems but says good scores do not guarantee top
                        rankings and relevance remains fundamental. A Wix or Lighthouse score is not a ranking cutoff.
                        Compare Search Console queries and landing pages, content, links, technical health, demand and
                        releases before attributing a traffic change to speed.
                    </BlogText>
                    <BlogText>
                        We look at that relationship in more detail in{" "}
                        <Link href="/blog/how-website-speed-affects-seo" className={inlineLinkClass}>how site speed relates to search performance</Link>,
                        and at the other explanations worth ruling out in{" "}
                        <Link href="/blog/why-competitor-outranks-you" className={inlineLinkClass}>why a competitor outranks you</Link>.
                        For the rest of Wix&apos;s search controls, from redirects to structured data, see{" "}
                        <Link href="/blog/is-wix-bad-for-seo" className={inlineLinkClass}>what Wix lets you control for SEO</Link>.
                    </BlogText>

                    <BlogHeader id="business-impact">How do you measure revenue or lead impact?</BlogHeader>
                    <BlogText>
                        Join route-level performance with sessions, device, source, page state and funnel outcomes.
                        Define the intervention, primary metric, guardrails and observation window before release.
                        Public per-second loss statistics and a before-and-after Lighthouse score do not prove
                        incremental revenue for this property.
                    </BlogText>

                    <BlogHeader id="platform-limits">What if the slow work is platform-controlled?</BlogHeader>
                    <BlogText>
                        Wix notes that some third-party test recommendations may be outside the site owner&apos;s control.
                        Document the exact blocked requirement, affected route, evidence and support response. Then
                        compare accepting the limitation, changing the experience, using another Wix capability or
                        migrating. Platform control is a valid decision input, not proof that migration is the only fix.
                        How much of the stack you can change at all is the subject of{" "}
                        <Link href="/blog/do-you-own-your-website" className={inlineLinkClass}>do you actually own your website</Link>.
                    </BlogText>

                    <BlogHeader id="migrate">When should you consider migration?</BlogHeader>
                    <BlogText>
                        Migration becomes the right answer only after the realistic fixes are done and the route still fails a requirement you wrote down. Five gates have to clear together, and the third and fourth are commercial rather than technical: the operating-cost case has to support replacement, and someone has to own security, releases, monitoring and maintenance afterwards.
                    </BlogText>
                    <BlogList
                        items={[
                            "Representative routes still fail agreed performance requirements after realistic fixes.",
                            "Required rendering, integration, content or workflow control is unavailable.",
                            "The operating-cost and risk case supports replacing the current system.",
                            "The target team can own security, releases, monitoring and maintenance.",
                            "SEO, data, feature, cutover and rollback requirements can be written and tested.",
                        ]}
                    />
                    <BlogText>
                        Two companion pieces cover the rest of that decision:{" "}
                        <Link href="/blog/wix-vs-custom-website" className={inlineLinkClass}>Wix compared with a custom website</Link>{" "}
                        for the requirements side, and{" "}
                        <Link href="/blog/wix-migration-cost" className={inlineLinkClass}>how a Wix migration is scoped and priced</Link>{" "}
                        for what the move involves.
                    </BlogText>

                    <BlogHeader id="not-migrate">When should you stay on Wix?</BlogHeader>
                    <BlogText>
                        Stay when a measured media, font, app, script or layout fix already meets the requirement, and when the editor and business apps fit how the team works. Two cases in particular argue against moving: a case resting only on an unrepeatable lab score or a generic platform claim, and content, brand or ownership that is not ready for a rebuild.
                    </BlogText>
                    <BlogList
                        items={[
                            "A measured media, font, app, script or layout fix meets the requirement.",
                            "The current editor and business apps fit the team well.",
                            "The custom target would add more operating burden than value.",
                            "The business case depends only on an unrepeatable lab score or generic platform claim.",
                            "Content, brand, requirements or ownership decisions are not ready for migration.",
                        ]}
                    />

                    <BlogHeader id="migration-process">What does a controlled Wix migration include?</BlogHeader>
                    <BlogText>
                        Start by listing your pages, products, bookings and other records, then check which ones Wix can export. Agree what the new site will do, which page addresses stay the same and how to test it before building. The quote should also explain who watches the launch and when to restore the old site if something goes wrong.
                    </BlogText>
                    <BlogList
                        items={[
                            "Route, template, content, CMS, contact, product, order, app and integration inventory.",
                            "Check how to export or retrieve each type of content and business record from Wix.",
                            "Target architecture, editorial workflow and provider-account ownership.",
                            "Keep or redirect page addresses, check the visible content, and verify tracking and search settings.",
                            "Accessibility, privacy, security and performance acceptance.",
                            "Cutover monitoring, rollback triggers, handoff and support.",
                        ]}
                    />
                    <BlogText>
                        The search-continuity part of that list is covered in{" "}
                        <Link href="/blog/will-migrating-hurt-my-seo" className={inlineLinkClass}>what a migration does to search visibility</Link>,
                        and the delivery side is described on our{" "}
                        <Link href="/services/wix" className={inlineLinkClass}>Wix migration service page</Link>.
                    </BlogText>

                    <BlogHeader id="offer">PandaCodeGen offer and terms</BlogHeader>
                    <BlogText>
                        We start with a <Link href="/free-audit" className="text-cognac hover:underline">free fit audit</Link> (share your website URL and email) and recommend repair before migration when repair satisfies the
                        requirements. PandaCodeGen planning tiers start at $1,500 Starter, $3,500 Growth and Scale
                        from $5,000. A common payment option is 30 percent at onboarding and 70 percent at the delivery milestone, and another written schedule may be agreed. Refund
                        is tied to failure to deliver the signed scope. Where the accepted terms include it, Starter carries 15 calendar days of launch defect support and Growth and Scale carry 30. The full terms sit on our{" "}
                        <Link href="/pricing" className={inlineLinkClass}>pricing page</Link>, and{" "}
                        <Link href="/work" className={inlineLinkClass}>our project work</Link>{" "}
                        shows what those tiers produce.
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
                        <h2 className="mb-3 font-serif text-3xl">Find the slow layer before choosing the fix</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            We will compare Wix optimization and migration against the same routes, conditions,
                            acceptance evidence and operating requirements.
                        </p>
                        <QuoteModalButton cta="wix_speed_fit_audit" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
                            Ask us about your site <ArrowRight className="h-4 w-4" />
                        </QuoteModalButton>
                    </section>

                    <TopicUpLink postId={postId} />

                    <RelatedPosts currentPostId={postId} />
                </article>
            </main>
        </>
    );
}
