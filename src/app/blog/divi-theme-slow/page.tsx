import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight, CheckCircle2, Gauge, Search, Wrench } from "lucide-react";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogList, BlogQuote, BlogText, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import ArticleJumpLinks from "@/components/blog/ArticleJumpLinks";
import MoveOffer from "@/components/blog/MoveOffer";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const PageSpeedAnimation = dynamicImport(() => import("@/components/blog/PageSpeedAnimation"));
const CalModalButton = dynamicImport(() => import("@/components/ui/CalModalButton"));

const postId = "divi-theme-slow";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = "https://www.pandacodegen.com/blog/divi-theme-slow";
// 30 Nov 2026: title and opening refreshed for click-through (position ~8.6, under 1% CTR).
// "Divi" and "slow" stay at the front and "Divi theme" stays in the H1 and opening; the URL stays.
const title = "Why Is Divi Slow? What to Check in Divi 4 and 5";
const description =
    "Find why your Divi site is slow: what to check in Divi 4 and Divi 5, where Divi 5 moved the performance settings, and how to measure before you spend money.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: "/blog/divi-theme-slow" },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "Divi theme slow",
        "Divi performance 2026",
        "why is Divi slow",
        "Divi Core Web Vitals",
        "Divi 5 performance",
        "Divi speed optimization",
        "migrate from Divi",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-04-08",
        modifiedTime: "2026-11-30T00:00:00-05:00",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/divi-theme-slow")],
    },
    twitter: {
        card: "summary_large_image",
        title,
        description,
    },
};

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            description,
            image: ogImageUrlForPath("/blog/divi-theme-slow"),
            datePublished: "2026-04-08",
            dateModified: "2026-11-30T00:00:00-05:00",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["Divi", "WordPress", "WordPress page builders", "Core Web Vitals", "Web performance optimization", "Next.js", "Website migration"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "WordPress",
            inLanguage: "en-US",
            wordCount: 2755,
            timeRequired: "PT14M",
            about: [
                { "@type": "Thing", name: "Divi", sameAs: ["https://www.elegantthemes.com/gallery/divi/"] },
                { "@type": "Organization", name: "Elegant Themes", sameAs: ["https://www.elegantthemes.com"] },
                { "@type": "Thing", name: "WordPress", sameAs: ["https://en.wikipedia.org/wiki/WordPress", "https://wordpress.org"] },
                { "@type": "Thing", name: "Core Web Vitals", sameAs: "https://web.dev/articles/vitals" },
            ],
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable=\'true\']"] },
            keywords: ["Divi", "Divi 5", "WordPress performance", "Core Web Vitals", "website migration"],
            citation: [
                {
                    "@type": "CreativeWork",
                    name: "Elegant Themes: Divi 5 official release",
                    url: "https://www.elegantthemes.com/blog/theme-releases/divi-5-official",
                },
                {
                    "@type": "CreativeWork",
                    name: "Elegant Themes: Divi 5 Update Status",
                    url: "https://help.elegantthemes.com/en/articles/9973580-divi-5-update-status",
                },
                {
                    "@type": "CreativeWork",
                    name: "Elegant Themes: Divi 5 Migrator System",
                    url: "https://help.elegantthemes.com/en/articles/9799364-what-is-the-divi-5-migrator-system",
                },
                {
                    "@type": "CreativeWork",
                    name: "Elegant Themes: Divi performance options",
                    url: "https://help.elegantthemes.com/en/articles/12958885-divi-5-theme-options",
                },
                {
                    "@type": "CreativeWork",
                    name: "Google Search Central: Core Web Vitals",
                    url: "https://developers.google.com/search/docs/appearance/core-web-vitals",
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
            primaryImageOfPage: { "@type": "ImageObject", url: ogImageUrlForPath("/blog/divi-theme-slow") },
            datePublished: "2026-04-08",
            dateModified: "2026-11-30T00:00:00-05:00",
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

const sourceLinkClass = "font-medium text-cognac underline underline-offset-4 hover:text-charcoal";

export default function DiviThemeSlowPage() {
    return (
        <>
            <main className="min-h-screen overflow-x-hidden bg-paper pb-10 pt-16 text-charcoal md:pb-20 md:pt-32">
                <article className="mx-auto max-w-3xl rounded-2xl border border-stone-200 bg-white px-8 py-10 shadow-xs md:px-14">
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
                    />

                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "Divi Theme Slow")} />

                    <Link
                        href="/blog"
                        className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 transition-colors hover:text-charcoal"
                    >
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">WordPress performance</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Divi Theme Slow? <span className="italic text-cognac">What to Check First</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            If your Divi theme feels slow, start by checking three common sources; more than one can affect the same page. Divi may be sending more
                            styling and scripts than a page needs, often because its Performance options were switched off.
                            The server may be building every uncached page from scratch. Or media, fonts, plugins and
                            third-party tags are adding weight the page doesn&apos;t need. Elegant Themes ships a Performance tab
                            for the first one. Check which of the three is hurting your site before you buy another plugin or
                            pay for a rebuild. If the evidence does point to a rebuild, ours is a fixed price from $1,500 with
                            no minimum project size, and you own the code at the end.             </p>
                        <p className="mt-4 text-xs text-stone-500">
                            First reviewed August 2, 2026 against Elegant Themes and Google primary documentation. Divi 5 release details rechecked October 8, 2026.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="divi-theme-slow" />
                      </div>
                    </header>

                    <BlogAuthor
                        name="Hassan Jamal"
                        role="Co-founder and Lead Engineer"
                        postId="divi-theme-slow" published="2026-04-08"
                        readTime="9 min read"
                        bio="Hassan works on measured WordPress migrations, performance diagnostics, and testable delivery criteria."
                    />

                    <div className="my-10">
                        <PageSpeedAnimation />
                    </div>

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">The answer in one minute</h2>
                        <BlogList
                            items={[
                                "Divi's side contributor worth checking first is styling and scripts sent to pages that don't need them, which its Performance options exist to control. Check their state before anything else.",
                                <>{"Don't diagnose Divi from one "}<Link href="/blog/how-to-achieve-100-pagespeed" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Lighthouse</Link>{" score or a generic theme benchmark."}</>,
                                "Check field Core Web Vitals where available, then repeat controlled lab tests on representative templates.",
                                "Keep theme and compatibility-mode work separate from the hosting, plugins, media, fonts, tags, database, caching and the application itself.",
                                "Divi 5 officially left beta on February 26, 2026, but legacy or unsupported modules can still load backward compatibility mode.",
                                "Optimize first when measured bottlenecks are removable. Migrate when required outcomes remain blocked or the continuing workaround cost is no longer sensible.",
                            ]}
                        />
                    </section>

                    <ArticleJumpLinks
                        label="Start with the speed checks"
                        links={[
                            { id: "how-to-measure-the-problem", text: "Measure a slow page" },
                            { id: "read-your-pagespeed-report", text: "Read your PageSpeed report" },
                            { id: "a-divi-optimization-order-that", text: "Choose what to fix first" },
                            { id: "should-you-keep-divi-rebuild", text: "Decide whether to keep Divi" },
                        ]}
                    />
                    <BlogHeader id="why-a-divi-site-can">Why a Divi site can be slow</BlogHeader>
                    <BlogText>
                        A Divi site is slow because of the whole WordPress system behind it, not the theme alone. PHP and
                        database work, Divi assets, child-theme and plugin code, media, fonts, analytics, chat and ad tags
                        all affect loading, responsiveness and layout shifts. Trace the work to one named component before
                        you fix anything. Our{" "}
                        <Link href="/blog/how-to-fix-slow-wordpress" className={sourceLinkClass}>WordPress plugin audit guide</Link>{" "}
                        shows how.
                    </BlogText>
                    <BlogText>
                        Divi&apos;s own contribution has a specific shape. Design choices are stored and turned into
                        CSS at request time, so a site that has used many modules across many templates can send
                        styling to pages where those modules never appear. Elegant Themes documents the controls for
                        exactly this: its Dynamic Module Framework is described as loading &ldquo;only the modules that
                        are used on the page,&rdquo; and Dynamic CSS as generating &ldquo;only the assets necessary for
                        the features and modules you use.&rdquo; Both are settings, so check their state on your
                        install; don&apos;t assume it. Animations, layered shadows and deeply nested
                        rows add rendering and interaction work on top, independently of file size.
                    </BlogText>

                    <div className="my-8 grid gap-4 sm:grid-cols-2">
                        {[
                            {
                                icon: Gauge,
                                title: "Loading path",
                                body: "Server response, cache misses, database work, render-blocking CSS, hero discovery, image size, fonts, and third-party connections can delay LCP.",
                            },
                            {
                                icon: Wrench,
                                title: "Interaction path",
                                body: "INP suffers from long JavaScript tasks, heavy event handlers, animations, plugin behavior, a complicated DOM, and your own application logic.",
                            },
                            {
                                icon: Search,
                                title: "Visual stability",
                                body: "CLS comes from images without dimensions, fonts arriving late, banners injected after load, embeds, ads and modules that appear as you scroll.",
                            },
                            {
                                icon: CheckCircle2,
                                title: "Operational state",
                                body: "Divi version, compatibility mode, plugin versions, cache state, consent choice, logged-in state, and page template all change the result.",
                            },
                        ].map(({ icon: Icon, title: cardTitle, body }) => (
                            <div key={cardTitle} className="rounded-xl border border-stone-200 bg-stone-50 p-5">
                                <Icon className="mb-3 h-5 w-5 text-cognac" />
                                <h3 className="mb-2 font-bold text-charcoal">{cardTitle}</h3>
                                <p className="text-sm leading-relaxed text-stone-700">{body}</p>
                            </div>
                        ))}
                    </div>

                    <BlogText>
                        This is why claims such as &quot;Divi always scores 64,&quot; &quot;caching adds 15 points,&quot;
                        or &quot;Divi cannot exceed 80&quot; aren&apos;t defensible without a named sample and method. A
                        theme demo, a client route, and a plugin-heavy store are different test subjects.
                    </BlogText>

                    <BlogHeader id="how-many-divi-sites">How many websites use Divi?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Elegant Themes publishes a customer count, not a website count. On{" "}
                            <a href="https://www.elegantthemes.com/" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>elegantthemes.com</a>{" "}
                            on August 2, 2026, that counter read 974,872 customers, and the same figure appears on its
                            membership page. Because a Divi license covers unlimited installs, the customer figure
                            isn&apos;t the number of live Divi websites. On its showcase page the company describes the site
                            total only in words, saying that &ldquo;hundreds of thousands of Divi users have built
                            millions of Divi websites,&rdquo; without giving a number.
                        </BlogText>
                    </div>
                    <BlogText>
                        So the install counts that circulate for Divi, whether 1.58 million or 4 million, don&apos;t
                        come from Elegant Themes. They come from third-party technology detectors that scan a sample of
                        the web and extrapolate, and each one uses a different sample, a different detection method and
                        a different refresh date. If you need a figure for a proposal or a slide, cite the detector by
                        name and date, and don&apos;t present it as the vendor&apos;s own. The counter above is live
                        and increases, so it&apos;s only accurate as of the date we checked it.
                    </BlogText>

                    <BlogHeader id="what-changed-with-divi-5">What changed with Divi 5</BlogHeader>
                    <BlogText>
                        Divi 5 loads only the modules a page uses, according to Elegant Themes. A Divi 5 site still runs
                        slow after a <em>partial</em> migration: the vendor states that pages left in backward compatibility
                        mode don&apos;t receive all Divi 5 performance improvements. A site can be &quot;on Divi 5&quot; and
                        still behave like Divi 4 on its most complex pages, which were usually the slowest ones already.
                    </BlogText>
                    <BlogText>
                        There&apos;s also a trap in most Divi speed advice published elsewhere, including Google&apos;s
                        own AI summary for this question: it tells you to enable{" "}
                        <strong>Static CSS File Generation</strong>. That setting belongs to <strong>Divi 4</strong>,
                        under Theme Options &gt; Builder &gt; Advanced. Elegant Themes&apos; Divi 5 Theme Options
                        documentation puts the performance controls at <strong>Divi &gt; Theme Options &gt; General &gt;
                        Performance</strong> and describes them as dynamic CSS, dynamic icons, critical CSS and deferring
                        scripts. It doesn&apos;t mention Static CSS File Generation. If you&apos;re on Divi 5 and
                        can&apos;t find the toggle every guide tells you to switch on, that&apos;s why, and nothing is
                        broken.
                    </BlogText>
                    <BlogText>
                        Elegant Themes officially ended the Divi 5 beta on February 26, 2026. As of October 8, 2026, its
                        official update log lists Divi 5.14, released September 28, 2026. Divi 5 uses a
                        newer framework and has continued to receive features, improvements, and bug fixes. Elegant
                        Themes also stated at release that it would continue supporting Divi 4 for at least twelve
                        months, so an upgrade is something to schedule, not an emergency.
                    </BlogText>
                    <BlogText>
                        Existing sites still need a careful upgrade. Elegant Themes instructs owners to back up the
                        site, test on staging, run the migrator, and inspect the result. Pages containing a legacy Divi
                        4 module or an unsupported third-party module can run in backward compatibility mode. The vendor
                        states that those pages don&apos;t receive all Divi 5 performance improvements.
                    </BlogText>
                    <BlogText>
                        So the question isn&apos;t just &quot;Are we on Divi 5?&quot; Record which pages
                        migrated, which modules remain in compatibility mode, which custom CSS changed, and which
                        third-party products support the new architecture. Test business-critical page states before
                        production.
                    </BlogText>

                    <BlogQuote>
                        A Divi page is usually slow for a reason you can name and locate, not a reason you have to guess at.
                    </BlogQuote>

                    <BlogHeader id="how-to-measure-the-problem">How to measure the problem correctly</BlogHeader>
                    <BlogText>
                        Start with the routes that represent both traffic and architecture: homepage, main landing
                        template, service or product template, article template, contact or lead form, and any
                        transaction-critical flow. A homepage-only test can miss the template that needs the work.
                    </BlogText>
                    <BlogList
                        items={[
                            "Capture PageSpeed Insights field data when URL-level or origin-level CrUX data is available.",
                            "Record whether the evidence is mobile or desktop and whether it describes a URL or the origin.",
                            "Run repeated Lighthouse tests with the same browser, version, device, network, geography, consent, cache, and authentication state.",
                            "Inspect the LCP element, long tasks and interaction traces, layout-shift sources, request waterfall, unused resources, and server timing.",
                            "Measure a logged-out visitor path; logged-in WordPress administration can bypass caches and create a different result.",
                            "Save the raw reports and a release timestamp so later tests are comparable.",
                        ]}
                    />
                    <BlogText>
                        Google&apos;s current good field thresholds are LCP within 2.5 seconds, INP under 200
                        milliseconds, and CLS under 0.1 at the 75th percentile. These are experience targets.
                        Passing them doesn&apos;t guarantee a ranking position, and failing them doesn&apos;t reveal a
                        fixed revenue loss. Each metric is defined in our{" "}
                        <Link href="/blog/core-web-vitals-explained" className={sourceLinkClass}>Core Web Vitals explainer</Link>.
                    </BlogText>

                    {/* 1 Dec 2026: added section (Divi experiment, additions only). Facts from this page's Divi 4/5 settings paths and measurement section. */}
                    <BlogHeader id="read-your-pagespeed-report">Read your PageSpeed report in this order</BlogHeader>
                    <BlogText>
                        Read the PageSpeed report from the server outward: server response first, then the largest
                        image, then scripts, then layout shift. Each one needs a different fix, and on a Divi site
                        most of them map to a specific setting or step. Fix the row that fails, retest, then move to the
                        next one.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[700px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr>
                                    <th className="p-4">What the report shows</th>
                                    <th className="p-4">Where to look</th>
                                    <th className="p-4">Divi setting or step</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><td className="p-4 font-bold">Slow server response</td><td className="p-4">Server and cache</td><td className="p-4">Measure server response, cache hit behavior and database queries on a logged-out page before changing anything in the theme.</td></tr>
                                <tr><td className="p-4 font-bold">LCP element is an image</td><td className="p-4">Media</td><td className="p-4">Resize and encode the image for the size it shows at, give it dimensions, and don&apos;t let it load late.</td></tr>
                                <tr><td className="p-4 font-bold">High Total Blocking Time, or slow INP in field data</td><td className="p-4">Scripts</td><td className="p-4">Check the script settings: in Divi 5, deferring scripts at Divi &gt; Theme Options &gt; General &gt; Performance; in Divi 4, Dynamic JavaScript Libraries under Theme Options &gt; Performance. Then delay or remove expensive third-party tags.</td></tr>
                                <tr><td className="p-4 font-bold">Render-blocking or unused CSS</td><td className="p-4">Divi styling</td><td className="p-4">Turn on dynamic CSS and critical CSS in the same Performance settings, then retest the page.</td></tr>
                                <tr><td className="p-4 font-bold">CLS above 0.1</td><td className="p-4">Dimensions</td><td className="p-4">Give images and embeds dimensions, reserve space for banners, and check fonts that arrive late. The report lists which elements shifted.</td></tr>
                                <tr><td className="p-4 font-bold">Slow pages after a Divi 5 upgrade</td><td className="p-4">Compatibility mode</td><td className="p-4">List the pages still in backward compatibility mode and the legacy or unsupported modules on them. Elegant Themes says those pages don&apos;t get all Divi 5 improvements.</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader id="a-divi-optimization-order-that">A Divi optimization order that produces evidence</BlogHeader>
                    <BlogText>
                        Change one group of related things at a time and re-test. If ten plugins and a CDN are added at
                        once, the team can&apos;t tell which change helped, which did nothing, or which created a new
                        defect.
                    </BlogText>
                    <BlogList
                        items={[
                            "Update WordPress, Divi, the child theme, and required extensions through a staged and recoverable process.",
                            "If moving to Divi 5, run its compatibility scan and inventory every legacy or unsupported module before migration.",
                            "Open Divi > Theme Options > Performance and record the state of every documented toggle: Dynamic Module Framework, Dynamic CSS, Dynamic Icons, Load Dynamic Stylesheet In-line, Critical CSS and its threshold height, Dynamic JavaScript Libraries, Disable WordPress Emojis, Defer Gutenberg Block CSS, the two Google Fonts options, Defer jQuery and Migrate with its compatibility script, and Defer Additional Third Party Scripts.",
                            "Measure server response, cache hit behavior, database queries, background work, and PHP resource constraints before blaming frontend code.",
                            "Resize and encode images for their rendered use, give media dimensions, and avoid loading the largest asset late.",
                            "Remove unused plugins and tags only after confirming ownership, business purpose, data flow, and rollback.",
                            "Delay or replace expensive embeds and third-party scripts when the business requirement allows it.",
                            "Retest representative routes and forms after every group of changes, including consent and error states.",
                        ]}
                    />
                    <BlogText>
                        A cache or CDN can reduce repeated delivery work, but it doesn&apos;t fix every cause. It
                        can&apos;t make a required third-party script smaller, correct a slow interaction handler,
                        reserve missing layout space, or remove a legacy module. And a migration is overkill when an
                        oversized hero image or one unnecessary tag is the measured problem. The same order applied to WordPress
                        more broadly is set out in our{" "}
                        <Link href="/blog/how-to-fix-slow-wordpress" className={sourceLinkClass}>evidence-led methods for fixing a slow WordPress site</Link>.
                    </BlogText>

                    <BlogHeader id="divi-agentic-browsing">Divi and the new agent-readability check</BlogHeader>
                    <BlogText>
                        Google added an <Link href="/blog/agentic-browsing-pagespeed-score" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Agentic Browsing</Link> category to PageSpeed Insights. Builder-heavy sites like Divi do
                        badly in it, and the reason isn&apos;t speed. One of its three checks tests the accessibility tree:
                        real buttons, headings in order, and controls with names a machine can read. Divi builds pages from
                        nested module wrappers, and a Divi button is often a div with a click handler, not a button
                        element. Screen readers and AI assistants both read the page through that structure.
                    </BlogText>
                    <BlogText>
                        Two Divi sites we measured on 29 August 2026 scored 0 of 3 and 0 of 2. Both failed the
                        accessibility-tree check and both failed on layout shift, one of them at 0.906 against a
                        threshold of 0.1. That&apos;s the same instability this article is about, showing up in a
                        second report under a different name. Run your own at pagespeed.web.dev and look at the Agentic
                        Browsing figure next to Performance; if the tree check fails, the fix is semantic markup, not
                        another caching plugin.
                    </BlogText>
                    <BlogText>
                        A wider check on 30 November 2026 points the same way. In a small sample of 30 live sites tested
                        through PageSpeed Insights on mobile (Lighthouse 13.6.0), 9 of the 10 WordPress sites failed the
                        accessibility-tree check, against 4 of 10 builder sites and 4 of 10 framework sites. Ten sites per
                        group is too few to generalise; the full table is in our{" "}
                        <Link href="/blog/agentic-browsing-pagespeed-score" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Agentic Browsing guide</Link>.
                    </BlogText>

                    <BlogHeader id="what-each-fix-addresses">What each common fix addresses</BlogHeader>
                    <BlogText>
                        Each common Divi fix targets one bottleneck, so buy fixes in the order your measurements point to.
                        A fix aimed at the wrong bottleneck returns close to nothing, which is why we don&apos;t publish a
                        &ldquo;points gained&rdquo; column. The costs below are published vendor ranges at the time of
                        writing; check current prices before buying.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[700px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr>
                                    <th className="p-4">Fix</th>
                                    <th className="p-4">Typical cost</th>
                                    <th className="p-4">What it addresses</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><td className="p-4 font-bold">Caching plugin (WP Rocket, LiteSpeed)</td><td className="p-4">~$49 to $199/year</td><td className="p-4">Repeated server assembly on cacheable pages. Check how yours is configured for logged-in views, cart and checkout, because caching doesn&apos;t reduce the size of what you ship in the first place.</td></tr>
                                <tr><td className="p-4 font-bold">CDN (Cloudflare, BunnyCDN)</td><td className="p-4">~$20 to $200/month</td><td className="p-4">Distance between user and server. Helps most for geographically distant traffic; doesn&apos;t reduce script execution on its own, and whether it changes transferred weight depends on which features you enable.</td></tr>
                                <tr><td className="p-4 font-bold">Image optimization plugin</td><td className="p-4">~$50 to $150/year</td><td className="p-4">Oversized media and missing modern formats. Worth checking early because the measurement is unambiguous: compare the transferred bytes of the LCP image with its rendered size.</td></tr>
                                <tr><td className="p-4 font-bold">Faster hosting plan</td><td className="p-4">~$50 to $300/month</td><td className="p-4">Server response time and database query speed. Only helps if your measurement shows a slow TTFB.</td></tr>
                                <tr><td className="p-4 font-bold">Developer optimization work</td><td className="p-4">~$500 to $2,000</td><td className="p-4">Module bloat, nesting depth, render-blocking assets and third-party sequencing: the causes a plugin can&apos;t reach.</td></tr>
                                <tr><td className="p-4 font-bold">Frontend rebuild</td><td className="p-4">Quoted per scope</td><td className="p-4">The rendering and delivery model itself. Justified only when the measurement shows the ceiling is architectural, not incidental.</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <InsightBox variant="warning" label="Buy in diagnosis order">
                        Run the measurement section above first, then buy the row that matches what it found. Stacking a
                        caching plugin, a CDN and a faster host against an image-weight problem is the most common way to
                        spend several hundred dollars and move almost nothing.
                    </InsightBox>

                    <BlogHeader id="should-you-keep-divi-rebuild">Should you keep Divi, rebuild in WordPress, or migrate?</BlogHeader>
                    <BlogText>
                        Keep Divi when the measurement points at removable causes and your editors are productive in
                        it. Upgrade to Divi 5 when you&apos;re still on Divi 4 and the compatibility scan comes back
                        clean enough to schedule. Rebuild inside WordPress when the builder or template is the
                        constraint but the plugins and workflows around it still pull their weight. Migrate only when a required
                        outcome stays blocked after that work and the cost of continuing to work around it is no
                        longer sensible. The table below is the evidence to demand for each.
                    </BlogText>
                    <div className="my-8 overflow-hidden rounded-xl border border-stone-200">
                        <div className="grid bg-stone-100 text-sm font-bold text-charcoal sm:grid-cols-3">
                            <div className="p-4">Option</div>
                            <div className="p-4">When it can fit</div>
                            <div className="p-4">Evidence to require</div>
                        </div>
                        {[
                            [
                                "Optimize the existing site",
                                "Editors are productive, required modules are supported, and measured issues are removable.",
                                "Before-and-after route tests, regression checks, costs, and a maintenance owner.",
                            ],
                            [
                                "Move to Divi 5",
                                "The current site is on Divi 4 and the compatibility report supports a controlled upgrade.",
                                "Staging backup, migrator report, legacy-module list, visual QA, forms, and rollback test.",
                            ],
                            [
                                "Rebuild within WordPress",
                                "WordPress workflows or plugins remain valuable, but the current builder or template is the constraint.",
                                "Feature parity, editor workflow, URL plan, measured performance, and extension governance.",
                            ],
                            [
                                "Migrate to another architecture",
                                "Required performance, security, integration, ownership, or operating outcomes remain blocked at unacceptable cost.",
                                "Total cost, dependency map, URL inventory, acceptance tests, cutover, rollback, and support plan.",
                            ],
                        ].map(([option, fit, evidence]) => (
                            <div key={option} className="grid border-t border-stone-200 text-sm sm:grid-cols-3">
                                <div className="p-4 font-semibold text-charcoal">{option}</div>
                                <div className="p-4 text-stone-700">{fit}</div>
                                <div className="p-4 text-stone-700">{evidence}</div>
                            </div>
                        ))}
                    </div>

                    <BlogText>
                        A custom Next.js build isn&apos;t faster, safer, or cheaper just because it&apos;s custom. You
                        get a different control surface and dependency model. The implementation, data, third
                        parties, hosting, and operating process still determine the outcome. Compare the two operating
                        models in{" "}
                        <Link href="/blog/wordpress-vs-nextjs" className={sourceLinkClass}>WordPress and Next.js compared</Link>, and
                        the ownership side in our{" "}
                        <Link href="/blog/wordpress-vs-custom-code-real-cost-3-years" className={sourceLinkClass}>three-year cost model for WordPress and custom code</Link>.
                    </BlogText>

                    <BlogHeader id="how-to-estimate-the-business">How to estimate the business cost</BlogHeader>
                    <BlogText>
                        Estimate it from your own analytics, not from a published average. A survey&apos;s mean annual
                        loss and another brand&apos;s conversion lift were measured on other businesses, other traffic
                        and other checkouts; neither tells you what a slow route is costing you.
                    </BlogText>
                    <BlogText>
                        Use first-party evidence instead. Define the affected journey, baseline sessions, conversion
                        event, value or margin, device mix, and current performance. Segment visitors exposed to the
                        slow route. Annotate design, price, offer, campaign, and checkout changes. After an optimization
                        or migration, compare the same definitions and report uncertainty. This can support a business
                        decision without pretending speed was the only cause. The evidence and the limits of the
                        speed-to-search relationship are covered in{" "}
                        <Link href="/blog/how-website-speed-affects-seo" className={sourceLinkClass}>how website speed affects SEO</Link>, and
                        a fall in traffic has its own{" "}
                        <Link href="/blog/wordpress-traffic-drop-speed" className={sourceLinkClass}>WordPress traffic drop diagnostic</Link>.
                    </BlogText>

                    <BlogHeader id="seo-controls-for-a-divi">SEO controls for a Divi migration</BlogHeader>
                    <BlogText>
                        Protect rankings in a Divi migration by keeping useful content, URLs and signals intact. A careful
                        migration reduces avoidable search risk, but no one can guarantee stable rankings or a recovery
                        date, because Google controls crawling, indexing and ranking. We look at that question directly in{" "}
                        <Link href="/blog/will-migrating-hurt-my-seo" className={sourceLinkClass}>will migrating my website hurt my SEO</Link>.
                    </BlogText>
                    <BlogList
                        items={[
                            "Export a dated inventory of indexable URLs, status codes, canonicals, titles, descriptions, headings, structured data, internal links, images, and sitemap membership.",
                            "Keep valuable URLs stable where practical and map every changed URL to the most relevant replacement, not automatically to the homepage.",
                            "Render and compare the new HTML, metadata, content, links, robots controls, and schema before cutover.",
                            "Crawl the staging and production outputs, test redirect chains, and preserve access to the old system for rollback.",
                            "Annotate launch, submit the correct sitemap, and monitor Search Console indexing, queries, pages, and crawl failures.",
                        ]}
                    />

                    <BlogText>
                        The full sequence for a controlled move is in our{" "}
                        <Link href="/blog/how-to-migrate-wordpress-to-nextjs" className={sourceLinkClass}>step-by-step WordPress to Next.js migration guide</Link>. What
                        we deliver is described on the{" "}
                        <Link href="/services/wordpress-migration" className={sourceLinkClass}>WordPress migration service page</Link>, with
                        the{" "}
                        <Link href="/blog/wordpress-migration-cost" className={sourceLinkClass}>scope and tiers behind a migration quote</Link>{" "}
                        and current planning tiers on the{" "}
                        <Link href="/pricing" className={sourceLinkClass}>pricing page</Link>.
                    </BlogText>

                    <BlogHeader id="related-reading">Related reading</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 text-stone-700">
                        <li><Link href="/blog/elementor-kills-seo" className={sourceLinkClass}>Testing Elementor pages for search and speed problems</Link></li>
                        <li><Link href="/work/mycustompatches" className={sourceLinkClass}>A dated WordPress migration we delivered</Link></li>
                    </ul>

                    <BlogHeader id="primary-sources-used-for-this">Primary sources used for this guide</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 text-stone-700">
                        <li><a href="https://www.elegantthemes.com/blog/theme-releases/divi-5-official" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Elegant Themes: Divi 5 official release and migration guidance</a></li>
                        <li><a href="https://help.elegantthemes.com/en/articles/9973580-divi-5-update-status" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Elegant Themes: current Divi 5 update log</a></li>
                        <li><a href="https://help.elegantthemes.com/en/articles/9799364-what-is-the-divi-5-migrator-system" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Elegant Themes: Divi 5 Migrator and compatibility behavior</a></li>
                        <li><a href="https://help.elegantthemes.com/en/articles/12958885-divi-5-theme-options" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Elegant Themes: documented Divi performance settings</a></li>
                        <li><a href="https://developers.google.com/search/docs/appearance/core-web-vitals" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Google Search Central: Core Web Vitals thresholds</a></li>
                        <li><a href="https://developers.google.com/search/docs/appearance/page-experience" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Google Search Central: page experience and ranking limits</a></li>
                    </ul>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <CheckCircle2 className="mb-5 h-8 w-8 text-cognac" />
                        <h2 className="mb-3 font-serif text-3xl">Need help with your Divi website?</h2>
                        <p className="mb-6 leading-relaxed text-stone-300">
                            We&apos;ll test representative routes, inventory modules and integrations, preserve
                            search-sensitive URLs, and compare in-place optimization with a lighter rebuild. You get
                            the evidence and the scope before you choose a platform.
                        </p>
                        <p className="mb-6 leading-relaxed text-stone-300">
                            If you want to keep WordPress, explore our{" "}
                            <Link href="/services/wordpress" className="font-semibold text-orange-300 underline underline-offset-4">WordPress website development and repairs</Link>{" "}
                            for a focused fix or redesign.
                        </p>
                        <CalModalButton className="inline-flex items-center gap-2 rounded-full bg-cognac px-6 py-3 font-semibold text-white transition-colors hover:bg-cognac/90">
                            Book a 15-min call <ArrowRight className="h-4 w-4" />
                        </CalModalButton>
                    </section>

                </article>

                <BlogFaq
                    faqs={postFAQs}
                    heading="Divi questions, answered"
                    guideLink={{ href: "#how-to-measure-the-problem", label: "See how to test a slow page" }}
                    standalone
                />

                <div className="mx-auto max-w-3xl px-8 md:px-14">
                    <MoveOffer platform="WordPress and Divi" />
                    <TopicUpLink postId={postId} />

                    <RelatedPosts currentPostId={postId} />
                </div>
            </main>
        </>
    );
}
