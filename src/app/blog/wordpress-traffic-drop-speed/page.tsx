import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Activity, BarChart3, Gauge, SearchCheck, Wrench } from "@/components/ui/EditorialIcons";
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
const QuoteModalButton = dynamicImport(() => import("@/components/ui/QuoteModalButton"));

const postId = "wordpress-traffic-drop-speed";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "WordPress Traffic Drop Diagnosis: Find the Cause in 2026";
const description =
    "Traffic fell? Check tracking first, then indexing, releases, demand and Google updates. A WordPress checklist and a free diagnosis worksheet.";
const worksheetHref = "/resources/traffic-drop-diagnosis-worksheet.csv";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "WordPress traffic drop",
        "website traffic dropped",
        "sudden drop in website traffic",
        "organic traffic dropped",
        "Google Search Console traffic drop",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-01-28",
        modifiedTime: "2026-12-19",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/wordpress-traffic-drop-speed")],
    },
    twitter: { card: "summary_large_image", title, description },
};

// Read 19 Dec 2026. Each Google and WordPress claim on the page is linked inline to one of these.
const sources = [
    { name: "Google Search Central: Debugging drops in Google Search traffic (read 19 December 2026)", url: "https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops" },
    { name: "Google Search Central: Understanding page experience in Google Search results (read 19 December 2026)", url: "https://developers.google.com/search/docs/appearance/page-experience" },
    { name: "Google Search Central: Google Search's core updates (read 19 December 2026)", url: "https://developers.google.com/search/updates/core-updates" },
    { name: "Google Search Status Dashboard (read 19 December 2026)", url: "https://status.search.google.com/" },
    { name: "WordPress.org documentation: Settings Reading Screen (read 19 December 2026)", url: "https://wordpress.org/documentation/article/settings-reading-screen/" },
    { name: "WordPress.org documentation: Plugins and themes auto-updates (read 19 December 2026)", url: "https://wordpress.org/documentation/article/plugins-themes-auto-updates/" },
];

const extLink = "text-cognac hover:underline";

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            image: ogImageUrlForPath("/blog/wordpress-traffic-drop-speed"),
            description,
            datePublished: "2026-01-28",
            dateModified: "2026-12-19",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["WordPress", "Website migration", "Technical SEO", "Web performance", "Next.js"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "SEO diagnostics",
            inLanguage: "en-US",
            about: [
                { "@type": "Thing", name: "WordPress", sameAs: ["https://en.wikipedia.org/wiki/WordPress"] },
                { "@type": "Thing", name: "Google Search Console", sameAs: ["https://en.wikipedia.org/wiki/Google_Search_Console"] },
                { "@type": "Thing", name: "Search engine optimization", sameAs: ["https://en.wikipedia.org/wiki/Search_engine_optimization"] },
            ],
            wordCount: 2100,
            timeRequired: "PT9M",
            citation: sources.map((source) => ({ "@type": "CreativeWork", ...source })),
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
        },
        {
            "@type": "WebPage",
            name: title,
            "@id": "https://www.pandacodegen.com/blog/wordpress-traffic-drop-speed#webpage",
            url: "https://www.pandacodegen.com/blog/wordpress-traffic-drop-speed",
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            breadcrumb: { "@id": "https://www.pandacodegen.com/blog/wordpress-traffic-drop-speed#breadcrumb" },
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

export default function WordPressTrafficDropPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/wordpress-traffic-drop-speed#breadcrumb"} items={postCrumbs(postId, "WordPress traffic drop")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Search diagnostics</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            WordPress Traffic Drop Diagnosis: <span className="italic text-cognac">Find the Cause Before the Fix</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            If your website traffic dropped, Google&apos;s{" "}
                            <a href={sources[0].url} target="_blank" rel="noopener noreferrer" className={extLink}>guide to traffic drops</a>{" "}
                            names the usual suspects: a reporting glitch, a technical issue, a security or spam problem,
                            an algorithmic update, and seasonality or a change in what people search for. Check them in
                            the order that&apos;s cheapest to rule out: what fell, tracking, indexing and recent releases,
                            demand, then Google updates and content. Speed is rarely the first thing to check.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Google&apos;s guidance and the WordPress documentation rechecked December 19, 2026. Sources are listed at the end.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="wordpress-traffic-drop-speed" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="wordpress-traffic-drop-speed" published="2026-01-28" readTime="9 min read" />

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 id="first-response" className="mb-4 text-2xl font-bold text-charcoal">Why did my website traffic drop suddenly?</h2>
                        <p className="mb-4 leading-relaxed text-stone-700">
                            A drop with a sharp edge on one date points to something that changed that day: a tracking
                            tag, a noindex setting, a plugin or theme update, a server or security problem, or a Google
                            update. A slow slide over weeks points more to demand, competitors or content. Run these five
                            checks first.
                        </p>
                        <BlogList
                            items={[
                                "Work out what fell. Search clicks, impressions, sessions in Google Analytics 4 (GA4), conversions or revenue?",
                                "Narrow it down by date, page, query, country, device and channel.",
                                "Check what changed: tracking, Search Console messages, indexing, the server, and anything that shipped or updated.",
                                "Check the Google Search Status Dashboard for an update or incident, and Google Trends for a fall in searches.",
                                "Don't migrate, restore a backup or blame speed until the evidence points there.",
                            ]}
                        />
                    </section>

                    <BlogHeader id="patterns">What does the shape of the drop tell you?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            The shape of the graph narrows the cause before you open a single report. Find the row that
                            matches what your traffic did, then run the check in the last column.
                        </BlogText>
                    </div>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: What does the shape of the drop tell you?">
                        <table className="w-full min-w-[1020px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Pattern</th><th className="p-4">Possible explanations</th><th className="p-4">Next check</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">Sharp sitewide drop on one date</th><td className="p-4">Google update, security or spam problem, manual action, or a sitewide release</td><td className="p-4">Search Status Dashboard, Security issues and Manual actions reports, release log</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Analytics down, Search clicks stable</th><td className="p-4">Collection, consent, filtering or channel change</td><td className="p-4">Tag and event checks by page and consent state</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Impressions down for one template</th><td className="p-4">Indexing, rendering, internal links, content or demand</td><td className="p-4">Template output, URL Inspection and query trend</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Impressions stable, clicks down</th><td className="p-4">Position, result layout, intent or competitors</td><td className="p-4">Compare the live results for the lost queries</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">All channels down</th><td className="p-4">Tracking, outage, brand demand, campaign or business change</td><td className="p-4">Server, business systems and channel source data</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Drop follows a release or update</th><td className="p-4">Technical, content, analytics or performance regression</td><td className="p-4">What changed, which pages it touched, and whether to roll back</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <div className="my-8 grid gap-4 sm:grid-cols-4">
                        {[
                            { icon: BarChart3, title: "Measure", body: "Search Console, GA4 and business events." },
                            { icon: Wrench, title: "Technical", body: "Releases, crawling, indexing, rendering and the server." },
                            { icon: SearchCheck, title: "Search", body: "Queries, demand, competitors, content and Google updates." },
                            { icon: Gauge, title: "Experience", body: "Field performance on the affected pages." },
                        ].map(({ icon: Icon, title: cardTitle, body }) => (
                            <div key={cardTitle} className="rounded-xl border border-stone-200 bg-stone-50 p-5">
                                <Icon className="mb-3 h-11 w-11 text-cognac" />
                                <h3 className="mb-2 font-bold text-charcoal">{cardTitle}</h3>
                                <p className="text-sm leading-relaxed text-stone-600">{body}</p>
                            </div>
                        ))}
                    </div>

                    <BlogHeader id="define">Define the drop precisely</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Before you diagnose anything, pin down what moved. A drop in clicks, a drop in impressions and
                            a drop in conversions have different causes, and lumping them into one number is how an
                            investigation goes wrong in the first hour.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Start and end date, comparison period and timezone",
                            "Absolute and percentage change, next to normal week-to-week variation",
                            "Search clicks and impressions next to GA4 sessions",
                            "Affected landing pages, templates, queries, devices and countries",
                            "Branded and non-branded searches, where the query data allows",
                            "Conversions, orders, errors and revenue for the same pages",
                        ]}
                    />
                    <BlogText>
                        A sitewide fall in GA4 with steady Search Console clicks may be tracking. Falling impressions
                        may mean demand, visibility or indexing. Steady impressions with fewer clicks may mean position,
                        result layout, competitors or intent.
                    </BlogText>

                    <BlogHeader id="measurement">Path one: did tracking or measurement change?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Start here, because it&apos;s the cheapest to rule out. If only the counting changed, the
                            traffic didn&apos;t really fall, and everything after this is wasted work.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "The GA4 tag, tag manager container, property, data stream or consent setup changed",
                            "A cookie banner now blocks analytics until the visitor accepts",
                            "A page, template, domain or payment step lost its tracking",
                            "Filters, attribution, timezone or channel rules changed",
                            "Browser or server events fire twice, fail, or use different event names",
                        ]}
                    />
                    <BlogText>
                        Compare GA4 with Search Console, server logs and your sales or booking system. Test with the
                        cookie banner accepted and declined, on several browsers and through the payment or booking
                        step. Fix collection before you treat the fall as lost visitors.
                    </BlogText>

                    <BlogHeader id="technical">Path two: did a technical change or release break something?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Technical breakage tends to be sudden and tied to particular pages or templates. If the fall
                            has a sharp edge and clusters on one template, look here before you look at content.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Noindex, robots.txt, login walls or firewall rules changed",
                            "Canonicals, redirects, status codes, hreflang or sitemaps changed",
                            "Templates lost rendered content, titles, links or structured data",
                            "Server errors, timeouts, DNS, certificate or cache failures went up",
                            "A plugin, theme, WordPress core, hosting or content change lines up with the drop",
                            "A hacked plugin added spam pages, links or redirects",
                            "Menus or internal links stopped pointing to important pages",
                        ]}
                    />
                    <BlogText>
                        Run URL Inspection on a few affected pages and compare the rendered output with a page that
                        held its traffic. Check release, hosting and plugin logs, and whether the affected pages share a
                        template. Pinning the problem on one plugin is covered in our{" "}
                        <Link href="/blog/how-to-fix-slow-wordpress" className="text-cognac hover:underline">WordPress plugin audit guide</Link>.
                        If the affected pages are built with Divi and they&apos;ve slowed down, start with{" "}
                        <Link href="/blog/divi-theme-slow" className="text-cognac hover:underline">what usually makes a Divi site slow</Link>.
                    </BlogText>

                    <BlogHeader id="wordpress-checks">WordPress settings to check against the drop date</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Several WordPress causes leave a trace you can match to the date traffic fell. Check these
                            in the dashboard and the admin inbox before you touch content.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Settings > Reading: if \"Discourage search engines from indexing this site\" is ticked, WordPress adds a noindex, nofollow robots meta tag to every page (WordPress 5.3 and later).",
                            "Plugin, theme and core updates: since WordPress 5.5 each plugin and theme can update itself, and WordPress emails the site admin about automatic updates. Search the admin inbox for the drop date.",
                            "SEO plugin settings: a post type set to noindex, the sitemap switched off, or canonicals changed after an update or a settings import.",
                            "Cache, CDN and security plugins: a new firewall or bot rule can block Googlebot, and a cache change can serve broken or stale pages.",
                            "Settings > Permalinks: a new structure changes every post URL. Check that the old URLs redirect to the new ones and don't return 404.",
                            "Security: open the Security issues and Manual actions reports in Search Console and look for pages you didn't publish.",
                        ]}
                    />
                    <BlogText>
                        The search-engine setting is described in WordPress&apos;s{" "}
                        <a href={sources[4].url} target="_blank" rel="noopener noreferrer" className={extLink}>Reading screen documentation</a>{" "}
                        and the update emails in its{" "}
                        <a href={sources[5].url} target="_blank" rel="noopener noreferrer" className={extLink}>auto-updates documentation</a>.
                        If a plugin may have been compromised, our guide to{" "}
                        <Link href="/blog/wordpress-april-2026-evidence" className="text-cognac hover:underline">checking a WordPress site after a plugin supply-chain attack</Link>{" "}
                        lists what to look for.
                    </BlogText>

                    <BlogHeader id="demand">Path three: did search demand change?</BlogHeader>
                    <BlogText>
                        Google&apos;s{" "}
                        <a href={sources[0].url} target="_blank" rel="noopener noreferrer" className={extLink}>traffic-drop guide</a>{" "}
                        suggests checking your top queries in Google Trends to see whether the drop hit only your site
                        or searches across the web. Compare the same season last year, campaign activity, brand searches
                        and market events. A healthy site gets fewer impressions when fewer people search for its topics.
                    </BlogText>

                    <BlogHeader id="search">Did a Google update cause my traffic drop?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Check your drop date against the{" "}
                            <a href={sources[3].url} target="_blank" rel="noopener noreferrer" className={extLink}>Google Search Status Dashboard</a>{" "}
                            first. If a core update was rolling out, Google&apos;s{" "}
                            <a href={sources[2].url} target="_blank" rel="noopener noreferrer" className={extLink}>core update guidance</a>{" "}
                            says to avoid quick fixes and to wait at least a full week after the update finishes before
                            you analyze the change. Then compare the pages and queries that fell with those that held.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Split the drop by page and query before you blame one sitewide cause.",
                            "Check whether the pages that fell still answer the searcher's question better than what now ranks above them.",
                            "Look at title changes, result features and the competing pages for the lost queries.",
                            "Check conversions by landing page before you chase lost visits. Some pages draw search traffic from people who were never going to buy, and losing it may cost you little.",
                        ]}
                    />
                    <BlogText>
                        Our{" "}
                        <Link href="/blog/google-algorithm-updates" className="text-cognac hover:underline">list of confirmed Google updates</Link>{" "}
                        has the rollout dates, and{" "}
                        <Link href="/blog/why-competitor-outranks-you" className="text-cognac hover:underline">finding the gap when a competitor outranks you</Link>{" "}
                        covers the page-by-page comparison.
                    </BlogText>

                    <BlogHeader id="speed">Where does speed fit?</BlogHeader>
                    <BlogText>
                        Google{" "}
                        <a href={sources[1].url} target="_blank" rel="noopener noreferrer" className={extLink}>says</a>{" "}
                        <Link href="/blog/core-web-vitals-explained" className="text-cognac hover:underline">Core Web Vitals</Link>{" "}
                        are used by its ranking systems, but page experience isn&apos;t one signal and good scores
                        don&apos;t guarantee top rankings, so no fixed share of traffic lost per second of delay can
                        explain a drop on your site. See if field data for the affected pages got worse before the
                        drop, treat a{" "}
                        <Link href="/blog/how-to-achieve-100-pagespeed" className="text-cognac hover:underline">Lighthouse</Link>{" "}
                        score taken afterwards as one clue and not proof, and read{" "}
                        <Link href="/blog/how-website-speed-affects-seo" className="text-cognac hover:underline">how page speed affects SEO</Link>{" "}
                        for the rest.
                    </BlogText>
                    <InsightBox variant="info" label="How to test performance">
                        Compare field data with release dates, then test affected and unaffected pages side by side.
                        Look for a shared slow template, a slower server, a heavy file, a third-party script or a slow
                        interaction. Treat the result as one piece of evidence.
                    </InsightBox>

                    <BlogHeader id="console">How do you handle a sudden drop in website traffic?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Work through Search Console in this order. It holds Google&apos;s own data on your clicks,
                            indexing, manual actions and security, so it answers most of these questions faster than a
                            third-party tool. Log each finding in the worksheet below as you go.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Open the Performance report and set the exact drop and comparison periods.",
                            "Look at clicks, impressions, average position and click-through rate separately.",
                            "Split by page, query, country, device and search appearance.",
                            "Export the affected and unaffected groups to compare them.",
                            "Review the Page indexing, Manual actions, Security issues and Core Web Vitals reports.",
                            "Run URL Inspection on sample pages and confirm the canonical Google picked and the rendered output.",
                            "Check robots.txt and the Sitemaps report for recent changes.",
                            "Mark releases, incidents, content changes and Google updates on the timeline.",
                        ]}
                    />

                    <BlogHeader id="timeline">How long does traffic take to recover?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            It depends on the cause, and nobody can promise a date. Fixed tracking counts correctly from
                            the day it&apos;s repaired, though the missed days stay missed. Technical fixes wait for Google to
                            recrawl and reprocess the pages. After a core update, Google says to wait at least a full week
                            after it finishes, and if a few months pass with no change, recovery may wait for the next core
                            update.
                        </BlogText>
                    </div>
                    <BlogText>
                        Record checkpoints and evidence in place of a promised number of days.
                    </BlogText>

                    <BlogHeader id="actions">Match the action to the cause</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Fix the cause you confirmed, not the one you suspected at the start. The most expensive
                            mistake here is a rebuild for a problem a broken tag had already explained.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Measurement: fix what's collected, how consent works and what each event means.",
                            "Technical: get crawling, indexing, rendering, links, status codes and the server working again.",
                            "Demand: adjust the forecast, content and marketing to what people now search for.",
                            "Content: fix what's thin, wrong or out of date on the affected pages.",
                            "Performance: fix the measured slow pages and interactions.",
                            "Platform: repair or migrate only when the platform is the proven constraint.",
                        ]}
                    />
                    <BlogText>
                        When the evidence points at performance, work through our{" "}
                        <Link href="/blog/how-to-fix-slow-wordpress" className="text-cognac hover:underline">methods for fixing a slow WordPress site</Link>{" "}
                        before you change platform.
                    </BlogText>

                    <BlogHeader id="migrate">Will migrating from WordPress recover traffic?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Only if the platform caused the drop. A migration can remove a proven technical or speed
                            limit, but it also brings URL, redirect, rendering and tracking risk. Our guide to{" "}
                            <Link href="/blog/will-migrating-hurt-my-seo" className="text-cognac hover:underline">what a migration does to existing rankings</Link>{" "}
                            covers that risk, the{" "}
                            <Link href="/blog/how-to-migrate-wordpress-to-nextjs" className="text-cognac hover:underline">step-by-step WordPress to Next.js migration guide</Link>{" "}
                            lists the controls in order, and delivery scope is on our{" "}
                            <Link href="/services/wordpress-migration" className="text-cognac hover:underline">WordPress migration service page</Link>.
                        </BlogText>
                    </div>

                    <BlogHeader id="ai">AI citations and search features</BlogHeader>
                    <BlogText>
                        We don&apos;t promise AI citations or a traffic recovery from any framework, schema type, llms.txt
                        file or performance score. Keep content crawlable, accurate and sourced, and don&apos;t treat a
                        handful of prompt tests as proof that traffic will come back.
                    </BlogText>

                    <BlogHeader id="worksheet">Traffic drop diagnosis worksheet</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Log each cause as you test it, so whoever picks this up next gets the evidence and not just a
                            conclusion. Our free worksheet has a row for each cause on this page, with columns for what
                            fell, the dates, the evidence you checked, the result and the owner. It opens in Excel or
                            Google Sheets.
                        </BlogText>
                    </div>
                    <div className="my-6">
                        <a href={worksheetHref} download className="inline-flex items-center gap-2 rounded-full bg-charcoal px-5 py-3 text-sm font-bold text-white hover:bg-black">
                            Download the worksheet (CSV)
                        </a>
                    </div>
                    <BlogText>Hand over these items with it:</BlogText>
                    <BlogList
                        items={[
                            "The metric that fell, the dates, the size of the drop and the affected pages",
                            "Search Console, GA4, server and sales data side by side",
                            "The release and incident timeline",
                            "Google update dates and search demand",
                            "Each cause marked supported, rejected or unclear, with its evidence",
                            "The chosen fix, its owner, how you'll know it worked, and when you'd roll it back",
                        ]}
                    />

                    <BlogHeader id="related">Related reading</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 text-stone-700">
                        <li><a href={worksheetHref} download className="text-cognac hover:underline">Traffic drop diagnosis worksheet (CSV)</a></li>
                        <li><Link href="/blog/google-algorithm-updates" className="text-cognac hover:underline">Google algorithm updates: every confirmed update since 2021</Link></li>
                        <li><Link href="/blog/why-competitor-outranks-you" className="text-cognac hover:underline">Why does my competitor outrank me?</Link></li>
                    </ul>

                    <BlogHeader id="sources">Primary sources</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 text-stone-700">
                        {sources.map((source) => (
                            <li key={source.url}>
                                <a href={source.url} target="_blank" rel="noopener noreferrer" className={extLink}>
                                    {source.name}
                                </a>
                            </li>
                        ))}
                    </ul>

                    {postFAQs.length > 0 && (
                        <>
                            <BlogFaq faqs={postFAQs} heading="Frequently asked questions" id="faq" />
                        </>
                    )}

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <Activity className="mb-4 h-11 w-11 text-cognac" />
                        <h2 className="mb-3 font-serif text-3xl">Diagnose the drop before you plan a migration</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            We can map your search, analytics, release and technical evidence, then scope the smallest
                            repair or migration plan the evidence supports.
                        </p>
                        <QuoteModalButton cta="wordpress_traffic_drop_plan" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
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
