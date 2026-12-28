import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CheckCircle2, Gauge, Repeat2, TestTube2 } from "@/components/ui/EditorialIcons";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogList, BlogQuote, BlogText, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = dynamicImport(() => import("@/components/ui/CalModalButton"));

const postId = "how-to-achieve-100-pagespeed";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "Google PageSpeed Score: How to Check It and Reach 90+";
const description =
    "How to analyze a page in Google PageSpeed Insights, what the score means (90 to 100 is good), how to read the report, and eight steps to reach 90+.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "google pagespeed score",
        "analyze page speed",
        "how to check PageSpeed score",
        "90 PageSpeed score",
        "improve Lighthouse performance",
        "PageSpeed optimization",
        "Core Web Vitals optimization",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-02-17",
        modifiedTime: "2026-12-16",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/how-to-achieve-100-pagespeed")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "Chrome: Lighthouse performance scoring", url: "https://developer.chrome.com/docs/lighthouse/performance/performance-scoring" },
    { name: "Chrome: Lighthouse performance audits", url: "https://developer.chrome.com/docs/lighthouse/performance/" },
    { name: "Google: About PageSpeed Insights", url: "https://developers.google.com/speed/docs/insights/v5/about" },
    { name: "Google Search Central: Understanding page experience", url: "https://developers.google.com/search/docs/appearance/page-experience" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            description,
            datePublished: "2026-02-17",
            dateModified: "2026-12-16",
            image: ogImageUrlForPath(`/blog/${postId}`),
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["Web performance optimization", "Core Web Vitals", "Lighthouse", "PageSpeed Insights", "Next.js", "Technical SEO"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Performance",
            inLanguage: "en-US",
            wordCount: 2174,
            timeRequired: "PT11M",
            about: [
                { "@type": "Thing", name: "PageSpeed Insights" },
                { "@type": "Thing", name: "Lighthouse", sameAs: ["https://en.wikipedia.org/wiki/Lighthouse_(software)"] },
                { "@type": "Thing", name: "Core Web Vitals" },
                { "@type": "Thing", name: "Web performance", sameAs: "https://en.wikipedia.org/wiki/Web_performance" },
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
            datePublished: "2026-02-17",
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


export default function PageSpeedProcessGuide() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "Google PageSpeed score")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Performance engineering</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Google PageSpeed Score: How to Check It <span className="italic text-cognac">and Reach 90+</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            To check your Google PageSpeed score, open pagespeed.web.dev, enter the page&apos;s URL and
                            press Analyze. The 0 to 100 performance score comes from a Lighthouse lab test: 90 to 100 is
                            good, 50 to 89 needs improvement and under 50 is poor. If Chrome has enough visitor data, the
                            report also shows how real visitors loaded the page over the last 28 days, and that&apos;s the
                            number to act on.
                        </p>
                        <p className="mt-4 text-base leading-relaxed text-stone-600">
                            Reaching 90+ means fixing the page, not chasing one good screenshot. The eight steps below
                            show how.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Score bands, metric weights and field-data rules rechecked against Chrome&apos;s Lighthouse documentation and Google&apos;s PageSpeed Insights documentation on December 16, 2026.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="how-to-achieve-100-pagespeed" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="how-to-achieve-100-pagespeed" published="2026-02-17" readTime="11 min read" linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/" />

                    <BlogHeader id="run-the-test">How to check your PageSpeed score</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            PageSpeed Insights is free and needs no account. Open{" "}
                            <a href="https://pagespeed.web.dev" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">pagespeed.web.dev</a>,
                            enter the exact public URL of the page you care about, and press Analyze. Read the Mobile
                            tab first, then Desktop. Test the pages people actually land on, such as a service page or
                            a product page, not only the homepage.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Field data, at the top: how real Chrome visitors loaded the page over the previous 28 days, reported at the 75th percentile. It only appears when Chrome has enough visits to the page or the site.",
                            "The performance score, below it: one Lighthouse lab test on a simulated device and network, scored 0 to 100.",
                            "Diagnostics, at the bottom: the specific files, scripts and layout problems behind the score, which is where the fixes come from.",
                        ]}
                    />

                    <BlogHeader id="good-score">What is a good PageSpeed score?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            A good PageSpeed score is 90 to 100. Chrome&apos;s Lighthouse documentation labels 90 to 100
                            good, 50 to 89 needs improvement, and 0 to 49 poor. The score is a weighted average of five
                            lab metrics, so it tells you how one simulated test went. Google doesn&apos;t publish 70, 90 or
                            100 as a ranking requirement.
                        </BlogText>
                    </div>
                    <div className="my-6 overflow-x-auto" tabIndex={0} role="region" aria-label="Table: What is a good PageSpeed score?">
                        <table className="w-full border-collapse text-left text-sm">
                            <caption className="mb-2 text-left text-xs text-stone-500">How Lighthouse 10 and later weights the performance score. Source: <a href="https://developer.chrome.com/docs/lighthouse/performance/performance-scoring">Chrome Lighthouse performance scoring</a>.</caption>
                            <thead>
                                <tr className="border-b border-stone-300">
                                    <th className="py-2 pr-4 font-semibold text-charcoal">Lab metric</th>
                                    <th className="py-2 pr-4 font-semibold text-charcoal">Weight</th>
                                    <th className="py-2 font-semibold text-charcoal">What it measures</th>
                                </tr>
                            </thead>
                            <tbody className="text-stone-700">
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head py-2 pr-4 font-normal">Total Blocking Time</th><td className="py-2 pr-4">30%</td><td className="py-2">How long scripts block the page from responding</td></tr>
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head py-2 pr-4 font-normal">Largest Contentful Paint</th><td className="py-2 pr-4">25%</td><td className="py-2">When the biggest image or text block appears</td></tr>
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head py-2 pr-4 font-normal">Cumulative Layout Shift</th><td className="py-2 pr-4">25%</td><td className="py-2">How much the layout jumps while loading</td></tr>
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head py-2 pr-4 font-normal">First Contentful Paint</th><td className="py-2 pr-4">10%</td><td className="py-2">When the first text or image appears</td></tr>
                                <tr><th scope="row" className="row-head py-2 pr-4 font-normal">Speed Index</th><td className="py-2 pr-4">10%</td><td className="py-2">How quickly the visible page fills in</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Total Blocking Time and Largest Contentful Paint together make up 55% of the score, so heavy
                        JavaScript and a slow main image are usually the first things to fix. The field metrics behind
                        Google&apos;s pass or fail are set out in our{" "}
                        <Link href="/blog/core-web-vitals-explained" className="text-cognac hover:underline">
                            guide to Core Web Vitals
                        </Link>
                        .
                    </BlogText>

                    <BlogHeader id="is-70-good-enough">Is 70 good enough? And is the tool even reliable?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            A score of 70 can be good enough if your real visitors pass Core Web Vitals. There&apos;s no
                            score you&apos;re required to reach: the band is Lighthouse grading its own lab test. What
                            matters is the field data, which Google checks at the 75th percentile: Largest Contentful
                            Paint within 2.5 seconds, Interaction to Next Paint within 200 milliseconds and Cumulative
                            Layout Shift of 0.1 or less.
                        </BlogText>
                    </div>
                    <BlogText>
                        The two can disagree in both directions. Google&apos;s PageSpeed Insights documentation says
                        the lab test is a simulated load on one device and one fixed network, so its values may differ
                        from real visits. A page can sit at 70 in the lab and pass in the field because the test
                        device is slower than your visitors&apos; phones. A page can also score in the nineties and fail
                        in the field, because the lab run never met your cookie banner, your logged-in state, your chat
                        widget or your slowest market. Act on the field data and use the lab score to find out why.
                    </BlogText>
                    <BlogText>
                        The tool is reliable at what it does: one simulated test, reported honestly. Chrome lists the
                        usual reasons a score moves between runs on an unchanged page: A/B tests and changing ads,
                        internet routing, a different test device, browser extensions and antivirus software. That&apos;s
                        why the steps below ask for three runs per profile.
                    </BlogText>

                    <BlogHeader id="read-the-report">How to read a PageSpeed report: our own run</BlogHeader>
                    <BlogText>
                        We ran this page through the PageSpeed Insights API on December 16, 2026, three times on
                        mobile and three times on desktop. Each run used Lighthouse 13.8.0, and all three runs of a
                        profile returned the same numbers.
                    </BlogText>
                    <div className="my-6 overflow-x-auto" tabIndex={0} role="region" aria-label="Table: How to read a PageSpeed report: our own run">
                        <table className="w-full border-collapse text-left text-sm">
                            <caption className="mb-2 text-left text-xs text-stone-500">PageSpeed Insights API, this page, December 16, 2026. One page on one day: not a result other sites should expect.</caption>
                            <thead>
                                <tr className="border-b border-stone-300">
                                    <th className="py-2 pr-4 font-semibold text-charcoal">Profile</th>
                                    <th className="py-2 pr-4 font-semibold text-charcoal">Score</th>
                                    <th className="py-2 pr-4 font-semibold text-charcoal">LCP</th>
                                    <th className="py-2 pr-4 font-semibold text-charcoal">TBT</th>
                                    <th className="py-2 pr-4 font-semibold text-charcoal">CLS</th>
                                    <th className="py-2 font-semibold text-charcoal">Field data</th>
                                </tr>
                            </thead>
                            <tbody className="text-stone-700">
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head py-2 pr-4 font-normal">Mobile</th><td className="py-2 pr-4">99</td><td className="py-2 pr-4">1.7 s</td><td className="py-2 pr-4">0 ms</td><td className="py-2 pr-4">0.02</td><td className="py-2">None available</td></tr>
                                <tr><th scope="row" className="row-head py-2 pr-4 font-normal">Desktop</th><td className="py-2 pr-4">100</td><td className="py-2 pr-4">0.5 s</td><td className="py-2 pr-4">10 ms</td><td className="py-2 pr-4">0.005</td><td className="py-2">None available</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Two things to read from it. First, the field data column is empty: Chrome doesn&apos;t yet have
                        enough real visits to this page, or to the site as a whole, to report Core Web Vitals. That&apos;s
                        normal for smaller sites, and it means the lab score is the only number you have until traffic
                        builds. Second, the mobile score is lower than desktop because Lighthouse tests mobile on a
                        slower simulated device and network. Compare mobile with mobile and desktop with desktop, never
                        across the two.
                    </BlogText>
                    <BlogText>
                        For how speed connects to search, see{" "}
                        <Link href="/blog/how-website-speed-affects-seo" className="text-cognac hover:underline">
                            how website speed affects SEO
                        </Link>
                        . The rest of this page is the work itself.
                    </BlogText>

                    <div className="my-8 grid gap-4 sm:grid-cols-3">
                        {[
                            { icon: TestTube2, title: "Baseline", body: "Save field and lab results before changing the page." },
                            { icon: Gauge, title: "Diagnose", body: "Fix the measured file, script, layout or server problem." },
                            { icon: Repeat2, title: "Verify", body: "Repeat comparable runs, then watch real-visitor data." },
                        ].map(({ icon: Icon, title: cardTitle, body }) => (
                            <div key={cardTitle} className="rounded-xl border border-stone-200 bg-stone-50 p-5">
                                <Icon className="mb-3 h-11 w-11 text-cognac" />
                                <h3 className="mb-2 font-bold text-charcoal">{cardTitle}</h3>
                                <p className="text-sm leading-relaxed text-stone-600">{body}</p>
                            </div>
                        ))}
                    </div>

                    <BlogHeader>Step 1: define representative pages and journeys</BlogHeader>
                    <BlogText>
                        Group the site by template and behavior: homepage, long service page, article, location, product,
                        collection, cart, form, calendar and authenticated state. Pick pages that represent the accepted
                        scope and important visitor journeys. The homepage alone does not prove the rest of the site. If
                        you are still working out which routes hurt, our walkthrough of{" "}
                        <Link href="/blog/how-to-speed-up-your-website" className="text-cognac hover:underline">
                            why a website loads slowly
                        </Link>{" "}
                        narrows the list first.
                    </BlogText>

                    <BlogQuote>
                        A Lighthouse score is one lab test on one day. It is not a permanent property of your site.
                    </BlogQuote>

                    <BlogHeader>Step 2: record field and lab baselines</BlogHeader>
                    <BlogText>
                        Save the starting numbers before you change anything, or you won&apos;t be able to show what a fix did. Four things go in the baseline, and the run count is the one that makes a later comparison mean anything.
                    </BlogText>
                    <BlogList
                        items={[
                            "Save PageSpeed Insights field origin and URL data where available, including assessment date.",
                            "Record exact URL, release, device profile, network, CPU, location, cache, consent and login state.",
                            "Run each agreed lab profile at least three times and retain the raw reports.",
                            "Capture server timing, request waterfalls, performance traces, coverage and the rendered page.",
                        ]}
                    />
                    <InsightBox variant="warning" label="Do not average unlike tests">
                        A mobile cold-cache run with consent accepted is not comparable to a desktop warm-cache run
                        before tags load. Keep profiles separate and report variation instead of selecting the best run.
                    </InsightBox>

                    <BlogHeader>Step 3: reduce document and server delay</BlogHeader>
                    <BlogText>
                        Follow redirects, inspect DNS, connection, CDN, cache and origin timing, and profile the backend
                        when the document is slow. Cache only where content, identity and invalidation rules permit it.
                        A faster host can help an origin bottleneck; it cannot remove client-side media, script or layout
                        work. The wider sequence for that work is laid out in our guide to{" "}
                        <Link href="/blog/how-to-speed-up-your-website" className="text-cognac hover:underline">
                            speeding up a website
                        </Link>
                        .
                    </BlogText>

                    <BlogHeader>Step 4: make the LCP resource discoverable and efficient</BlogHeader>
                    <BlogText>
                        The Largest Contentful Paint element is the biggest image or text block in the first screen. Find the real one in the PageSpeed report&apos;s diagnostics or a devtools trace, then make the browser find it early and download it fast.
                    </BlogText>
                    <BlogList
                        items={[
                            "Identify the actual LCP element in the trace instead of assuming it is the hero image.",
                            "Serve an appropriately sized, compressed asset in a modern format such as AVIF or WebP, and preserve visual quality.",
                            "Avoid lazy-loading the above-the-fold LCP image and ensure the browser can discover it promptly.",
                            "Reduce render-blocking work that delays the element and verify responsive candidates.",
                        ]}
                    />
                    <BlogText>
                        Render-blocking is worth measuring rather than guessing at. Open the Coverage panel in
                        devtools, record a reload, and read the unused-bytes column for each stylesheet and script.
                        That gives you your own number for your own page, which is more useful than any published
                        average: it tells you whether the win is splitting a stylesheet, inlining what the first screen
                        actually needs, or deleting a file nobody has referenced in a year. Re-record after the change
                        and compare against the figure you wrote down.
                    </BlogText>
                    <BlogText>
                        On WordPress the LCP element is usually decided by the theme or the page builder, which is where{" "}
                        <Link href="/blog/how-to-fix-slow-wordpress" className="text-cognac hover:underline">
                            fixing a slow WordPress site
                        </Link>{" "}
                        and the{" "}
                        <Link href="/blog/divi-theme-slow" className="text-cognac hover:underline">
                            Divi theme performance diagnostic
                        </Link>{" "}
                        pick the work up.
                    </BlogText>

                    <BlogHeader>Step 5: reduce long tasks and interaction delay</BlogHeader>
                    <BlogText>
                        Profile JavaScript execution, event handlers, hydration, layout work and third-party tasks.
                        Remove unused code, split non-critical work, yield during long processing and keep interaction
                        handlers small. Test the real menu, form, filter, cart and modal, not only initial load.
                    </BlogText>
                    <BlogList
                        items={[
                            "Code splitting: ship the JavaScript this route needs, not the bundle every route needs.",
                            "Tree shaking: drop library exports the build can prove are never reached.",
                            "Dynamic imports: load a modal, editor, map or carousel when it is opened, not on first paint.",
                            "Server rendering: send HTML for anything that does not need to be interactive on the client.",
                        ]}
                    />
                    <BlogText>
                        Each of these is checkable in your own build output rather than on someone&apos;s word. Print
                        the per-route bundle sizes your framework reports at build time, note them, make one change,
                        and print them again. If the number did not move, the technique was not applied where you
                        thought it was.
                    </BlogText>

                    <BlogHeader>Step 6: stabilize layout</BlogHeader>
                    <BlogText>
                        Layout shifts come from space that was not reserved and content that arrived late. Reserve dimensions for images, video, embeds and dynamic components, never insert banners or consent UI above existing content without reserved space, and exercise the late states deliberately while recording CLS.
                    </BlogText>
                    <BlogList
                        items={[
                            "Reserve dimensions or aspect ratio for images, video, embeds and dynamic components.",
                            "Do not insert banners, consent UI or errors above existing content without reserved space.",
                            "Use stable font-loading behavior and verify fallback-to-final font changes.",
                            "Exercise late content, validation, loading, success and error states while recording CLS.",
                        ]}
                    />
                    <BlogText>
                        Fonts are worth checking yourself rather than taking on trust. Open the Network panel, filter
                        to Font, and reload. If the request goes to an origin you do not control, the browser has to
                        resolve and connect to that host before a single glyph arrives, and it cannot start until the
                        stylesheet referencing the font has parsed. Self-hosting the file removes that dependency
                        chain and lets you preload it. Then watch the text on a throttled reload: if it is invisible
                        until the font lands you have a flash of invisible text, and if it appears in a fallback and
                        then reflows you have a layout shift. Which of the two you get is decided by font-display, and
                        the second is usually the better trade, provided the fallback is metric-matched.
                    </BlogText>

                    <BlogHeader>Step 7: govern third parties and consent</BlogHeader>
                    <BlogText>
                        Inventory analytics, pixels, chat, heatmaps, video, maps, reviews, calendars, tag managers and
                        experiments. Record owner, purpose, consent category, load condition, transfer, performance cost
                        and failure behavior. Defer or remove only when business and compliance requirements permit it.
                        On a WordPress build the same inventory usually starts with the{" "}
                        <Link href="/blog/how-to-fix-slow-wordpress" className="text-cognac hover:underline">
                            plugin and script audit
                        </Link>
                        .
                    </BlogText>

                    <BlogHeader>Step 8: repeat, regress and release</BlogHeader>
                    <BlogText>
                        Re-run the unchanged acceptance profiles three times per named page before anything ships, then check that the score work did not break functionality, accessibility, analytics or consent. Record the release version, the tool version, the reports, the exclusions and the known variance, because a number without those is not reproducible.
                    </BlogText>
                    <BlogList
                        items={[
                            "Run the unchanged acceptance profiles three times for every named page and profile.",
                            "Test functionality, accessibility, analytics and consent so score work did not break the journey.",
                            "Record release SHA or version, tool version, reports, exclusions and known variance.",
                            "Add budget or regression checks appropriate to the project and monitor field data after release.",
                        ]}
                    />

                    <BlogHeader>Why 100 is not the right universal promise</BlogHeader>
                    <BlogText>
                        Lighthouse weights and implementations evolve. Third-party response, experiments, visitor state
                        and content change. A stable 96 can provide the same useful experience as a selected 100 run,
                        while a 100 tested page can still have accessibility, security, content or business defects.
                        Optimize the bottleneck until the accepted requirement is met, then spend effort where users and
                        the business need it most.
                    </BlogText>
                    <BlogText>
                        How automated browsing agents encounter a page is a separate question, covered in our note on{" "}
                        <Link href="/blog/agentic-browsing-pagespeed-score" className="text-cognac hover:underline">
                            agentic browsing and the PageSpeed score
                        </Link>
                        , alongside the{" "}
                        <Link href="/blog/aeo-playbook-built-into-every-website" className="text-cognac hover:underline">
                            answer-engine playbook we build into a site
                        </Link>
                        .
                    </BlogText>

                    <BlogHeader>PandaCodeGen&apos;s 90+ acceptance method</BlogHeader>
                    <BlogText>
                        When accepted project terms include the target, PandaCodeGen tests the named representative
                        pages under named mobile and desktop profiles and requires three passing runs per page and
                        profile. The terms record environment, exclusions and remedy. No target applies to unspecified
                        routes, changing third-party behavior or a different test profile unless the scope says so.
                    </BlogText>
                    <BlogText>
                        The target does not guarantee rankings, traffic, conversions or revenue. Those outcomes require
                        separate property-level measurement, and search engines and users control them.
                    </BlogText>
                    <BlogText>
                        Scope tiers are listed on the{" "}
                        <Link href="/pricing" className="text-cognac hover:underline">
                            pricing page
                        </Link>
                        , delivery sits under{" "}
                        <Link href="/services/custom-engineering" className="text-cognac hover:underline">
                            custom engineering
                        </Link>
                        , and finished builds are on the{" "}
                        <Link href="/work" className="text-cognac hover:underline">
                            work page
                        </Link>
                        .
                    </BlogText>
                    <BlogText>
                        Where the constraint is the platform rather than the page, a{" "}
                        <Link href="/services/wordpress-migration" className="text-cognac hover:underline">
                            WordPress migration
                        </Link>{" "}
                        is scoped separately, and{" "}
                        <Link href="/blog/will-migrating-hurt-my-seo" className="text-cognac hover:underline">
                            what migrating does to search visibility
                        </Link>{" "}
                        is covered on its own page.
                    </BlogText>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <CheckCircle2 className="mb-5 h-11 w-11 text-cognac" />
                        <h2 className="mb-3 font-serif text-3xl">Get your performance migration plan</h2>
                        <p className="mb-6 leading-relaxed text-stone-300">
                            We will baseline representative pages, identify controllable constraints and define a
                            written test and remedy before recommending optimization or migration.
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
