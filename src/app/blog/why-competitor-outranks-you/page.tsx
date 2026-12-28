import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BarChart3, Bot, Search, ShieldCheck } from "@/components/ui/EditorialIcons";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogList, BlogQuote, BlogText, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import { MIGRATION_PROJECT_DETAILS } from "@/data/migration-projects";
import { ASAM_SEARCH_EVIDENCE } from "@/data/asam-search-evidence";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const QuoteModalButton = dynamicImport(() => import("@/components/ui/QuoteModalButton"));

const postId = "why-competitor-outranks-you";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
// 30 Nov 2026: checkpoint pass. Google crawled this and chose not to index it. Answer-first
// openers, a local (map results) section from Google's own local ranking page, the booking
// figures now carry the ad-spend note, FAQs rebuilt from buyer questions.
const title = "Why Does My Competitor Outrank Me? Find the Gap and Fix It";
const description =
    "Every search a competitor wins is a customer who never sees you. Find which of seven gaps is costing you, and the fix for each, with one school's rebuild.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "why does my competitor outrank me",
        "SEO competitor analysis",
        "ranking gap analysis",
        "competitor organic traffic",
        "AI search visibility audit",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-02-15",
        modifiedTime: "2026-11-30",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/why-competitor-outranks-you")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "Google: how Search ranking works", url: "https://www.google.com/search/howsearchworks/how-search-works/ranking-results/" },
    { name: "Google: creating helpful, reliable, people-first content", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
    { name: "Google: Search Console performance report", url: "https://support.google.com/webmasters/answer/7576553" },
    { name: "Google: spam policies for web search", url: "https://developers.google.com/search/docs/essentials/spam-policies" },
    { name: "Google: AI features and your website", url: "https://developers.google.com/search/docs/appearance/ai-features" },
    // 30 Nov 2026: the AI optimization guide was published 15 May 2026 (Search Central blog); the page body cites it as May 2026.
    { name: "Google: optimizing for generative AI features", url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" },
    { name: "Bing AI Performance", url: "https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview" },
    { name: "Google Business Profile: how Google determines local ranking", url: "https://support.google.com/business/answer/7091" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            image: ogImageUrlForPath("/blog/why-competitor-outranks-you"),
            description,
            datePublished: "2026-02-15",
            dateModified: "2026-11-30",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["Next.js", "Website migration", "Web performance", "Technical SEO", "Content management systems"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "SEO",
            inLanguage: "en-US",
            about: [
                { "@type": "Thing", name: "Web development", sameAs: ["https://en.wikipedia.org/wiki/Web_development"] },
                { "@type": "Thing", name: "Website migration", sameAs: ["https://en.wikipedia.org/wiki/Data_migration"] },
                { "@type": "Thing", name: "Search engine optimization", sameAs: ["https://en.wikipedia.org/wiki/Search_engine_optimization"] },
            ],
            wordCount: 2158,
            timeRequired: "PT11M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: sources.map((source) => ({ "@type": "CreativeWork", ...source })),
        },
        {
            "@type": "WebPage",
            name: title,
            "@id": "https://www.pandacodegen.com/blog/why-competitor-outranks-you#webpage",
            url: "https://www.pandacodegen.com/blog/why-competitor-outranks-you",
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            breadcrumb: { "@id": "https://www.pandacodegen.com/blog/why-competitor-outranks-you#breadcrumb" },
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

export default function WhyCompetitorOutranksYouPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/why-competitor-outranks-you#breadcrumb"} items={postCrumbs(postId, "Competitor ranking gap")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">SEO analysis</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Why Does My Competitor Outrank Me? <span className="italic text-cognac">Find the Actual Gap</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            A competitor usually outranks you because of a gap in one of seven areas: how well the page
                            matches the search, the content, whether Google can crawl and index it, internal links,
                            reputation and reviews, page experience, or a change outside your site. Find which one by
                            comparing the same search, place, device and day, then fix the smallest thing the evidence
                            supports. Every search they win is a customer who may never see you.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">This article draws on our October 8, 2026 research. Google and Bing AI guidance last checked November 30, 2026.</p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="why-competitor-outranks-you" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="why-competitor-outranks-you" published="2026-02-15" readTime="11 min read" />

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">The short answer</h2>
                        <BlogList
                            items={[
                                "A competitor usually wins on one gap, not everything: find which of the seven it is before you change anything.",
                                "Your website platform isn't an automatic ranking advantage or penalty.",
                                "Trust your own Search Console data. Competitor traffic figures from SEO tools are estimates.",
                                "For Google Maps results, reviews, your Business Profile and distance matter as much as the website.",
                            ]}
                        />
                    </section>

                    <div className="my-8 grid gap-4 sm:grid-cols-4">
                        {[
                            { icon: Search, title: "Query", body: "Intent, result type, locale, device and date." },
                            { icon: BarChart3, title: "Evidence", body: "Your own numbers, kept apart from anyone else's guesses." },
                            { icon: ShieldCheck, title: "Quality", body: "Is it useful, can it be crawled, and is it trusted." },
                            { icon: Bot, title: "AI", body: "Can you be quoted, and can you tell when you were." },
                        ].map(({ icon: Icon, title: cardTitle, body }) => (
                            <div key={cardTitle} className="rounded-xl border border-stone-200 bg-stone-50 p-5">
                                <Icon className="mb-3 h-11 w-11 text-cognac" />
                                <h3 className="mb-2 font-bold text-charcoal">{cardTitle}</h3>
                                <p className="text-sm leading-relaxed text-stone-600">{body}</p>
                            </div>
                        ))}
                    </div>

                    <BlogHeader id="evidence-first">Start with evidence, not a platform verdict</BlogHeader>
                    <BlogText>
                        Start by recording exactly what you saw: the search, the country and language, the device, the
                        date and the kind of result. Then check your own Search Console data and your indexing. Treat any
                        competitor traffic or link number from an SEO tool as an estimate, because nobody outside their
                        analytics can see the real figure.
                    </BlogText>
                    <BlogList
                        items={[
                            "Write down the exact search you ran, in which language and country, on which device, on what date, and what kind of result came back.",
                            "Record the competing URLs, titles, snippets and search features.",
                            "Use Search Console for your queries, pages, clicks, impressions and average position.",
                            "Use analytics for on-site behavior and outcomes, while accounting for attribution differences.",
                            "Label competitor visibility, link and traffic-tool values as third-party estimates.",
                            "Check manual actions, security issues, indexing and recent site changes before rewriting pages.",
                        ]}
                    />
                    <InsightBox variant="info" label="Why we do not quote a competitor traffic multiple">
                        Nobody outside a competitor&apos;s own analytics can see their actual traffic. Third-party tools typically model it from sampled clickstream and estimated click-through rates, so treat any multiple you read as an estimate, not a measurement. It also can&apos;t tell you why they&apos;re ahead: a gap in a tool doesn&apos;t show which factor caused it. Work from your own Search Console data for
                        queries and positions you can verify, and use competitor estimates only to decide where to look
                        next.
                    </InsightBox>

                    <BlogHeader id="first-hour">What to check in Search Console in your first hour</BlogHeader>
                    <BlogText>
                        Spend your first hour in Search Console, in this order, before you change a page. These five
                        checks tell you whether the problem is a blocked page, a manual or security issue, or a real
                        ranking gap, and each needs a different fix. Anything keeping the page out of the index
                        comes first.
                    </BlogText>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Open Manual actions and Security issues. Anything listed there comes before every other fix.</li>
                        <li>Open Pages under Indexing and check that the losing page is indexed. If it isn&apos;t, note the reason Google gives.</li>
                        <li>Run URL Inspection on the losing page and check the canonical Google chose and the last crawl date.</li>
                        <li>In the Performance report, filter to that page and compare the last 28 days with the 28 days before. Note which searches lost clicks or position.</li>
                        <li>For those searches, compare impressions with clicks. If impressions held and clicks fell, look at your title and snippet before the page itself.</li>
                    </ol>

                    <BlogHeader id="seven-gaps">Seven evidence groups to compare</BlogHeader>

                    <h3 id="intent" className="mb-4 mt-8 text-2xl font-bold text-charcoal">1. Query intent and result format</h3>
                    <BlogText>
                        Your competitor&apos;s page may simply match the search better: the task behind it, or the
                        format Google shows for it, such as a local result, product result, guide, comparison or video. Compare the actual
                        page purpose, completeness and freshness needed for that query. Do not copy its word count or
                        headings by default.
                    </BlogText>

                    <h3 id="content" className="mb-4 mt-8 text-2xl font-bold text-charcoal">2. Content usefulness and evidence</h3>
                    <BlogText>
                        Google&apos;s people-first guidance asks whether content adds original information or analysis,
                        demonstrates expertise, is trustworthy and leaves the reader able to achieve the task.
                        Add what only you can add: your own examples, plain definitions, how you decide, where the
                        advice stops working, when you checked, and a link for anything you assert. Then delete the
                        inflated headlines and any number you cannot source.
                    </BlogText>

                    <h3 id="technical" className="mb-4 mt-8 text-2xl font-bold text-charcoal">3. Crawl, index and rendered-output health</h3>
                    <BlogText>
                        Work from the rendered output, not the editor view. Where the site is a JavaScript app, our guide to{" "}
                        <Link href="/blog/lovable-site-not-showing-on-google" className="text-cognac hover:underline">
                            why an AI-built site may not show on Google
                        </Link>{" "}
                        shows how to confirm what Google actually fetched.
                    </BlogText>
                    <BlogList
                        items={[
                            "Index eligibility, robots controls, status codes and canonical choice.",
                            "Rendered main content and crawlable internal links.",
                            "Sitemaps, duplicate URLs, pagination and parameter behavior.",
                            "Accurate titles, descriptions and structured data that matches the visible page.",
                            "Security warnings, manual penalties, and anything left behind from a staging site or an old migration.",
                        ]}
                    />

                    <h3 id="architecture" className="mb-4 mt-8 text-2xl font-bold text-charcoal">4. Information architecture and internal links</h3>
                    <BlogText>
                        A strong page stays hard to find when nothing links to it or it&apos;s buried in a confusing structure. Map topic relationships, navigation, breadcrumbs and contextual internal links.
                        Use descriptive anchor text where it helps people understand the destination. Consolidate true
                        duplication instead of publishing many thin pages for close variants.
                    </BlogText>

                    <h3 id="reputation" className="mb-4 mt-8 text-2xl font-bold text-charcoal">5. External reputation, links and local or entity evidence</h3>
                    <BlogText>
                        Two similar pages can separate on reputation: who writes about you, whether your business
                        listings are accurate, your reviews, recognition from people who know the field, and saying
                        the same things about yourself everywhere. Check whether each source is any good and whether
                        it is actually about your topic. Google identifies links created mainly to manipulate rankings as link spam, so a
                        gap analysis is not permission to buy or automate links.
                    </BlogText>
                    <BlogText>
                        If the competitor beats you in the map results, the website is only part of it.{" "}
                        <a href="https://support.google.com/business/answer/7091" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Google says</a> local
                        results are based mainly on three things: relevance, distance and prominence. Prominence includes
                        your reviews and how well known the business is. Check that your Google Business Profile has the
                        right categories, hours and address, and ask real customers for reviews. You can&apos;t change
                        the distance from the searcher.
                    </BlogText>

                    <h3 id="experience" className="mb-4 mt-8 text-2xl font-bold text-charcoal">6. Page experience and task completion</h3>
                    <BlogText>
                        Go through the page on a phone the way a customer would. Can they read it and tap things
                        without pinching? Does a popup get in the way? Is it served over HTTPS? Can someone using a
                        screen reader get around it? Does the layout jump while it loads? The same two questions are what Lighthouse&apos;s{" "}
                        <Link href="/blog/agentic-browsing-pagespeed-score" className="text-cognac hover:underline">Agentic Browsing checks</Link>{" "}
                        test for software agents. Then look at your real-user{" "}
                        <Link href="/blog/core-web-vitals-explained" className="text-cognac hover:underline">
                            Core Web Vitals
                        </Link>{" "}
                        where data exists. Google says Core Web Vitals
                        are used by ranking systems but also says good scores do not guarantee top rankings and
                        relevance remains fundamental. A Lighthouse score is not a ranking cutoff. The evidence and its
                        limits are set out in{" "}
                        <Link href="/blog/how-website-speed-affects-seo" className="text-cognac hover:underline">
                            how website speed affects SEO
                        </Link>
                        , and the testing method in our{" "}
                        <Link href="/blog/how-to-achieve-100-pagespeed" className="text-cognac hover:underline">
                            PageSpeed process
                        </Link>
                        .
                    </BlogText>
                    <BlogText>
                        In our small test of 30 live sites on 30 November 2026 (PageSpeed Insights, mobile, Lighthouse
                        13.6.0), 17 failed the accessibility-tree check. If your competitor&apos;s page passes and yours
                        fails, that is one concrete difference you can fix. Thirty sites is a small sample, not a picture
                        of the web; the full table is in our{" "}
                        <Link href="/blog/agentic-browsing-pagespeed-score" className="text-cognac hover:underline">Agentic Browsing guide</Link>.
                    </BlogText>
                    <BlogText>
                        Test the competing page the same way you test your own. Run both URLs through the same tool, on
                        the same device profile and network conditions, on the same day, and read the field section
                        separately from the lab section on each. A comparison assembled from your throttled mobile run
                        and their unthrottled desktop run is not evidence of anything. Where field data exists for both,
                        that is the more useful half of the comparison, because it reflects the devices and connections
                        real visitors bring.
                    </BlogText>

                    <h3 id="market" className="mb-4 mt-8 text-2xl font-bold text-charcoal">7. Demand, competition and measurement changes</h3>
                    <BlogText>
                        Traffic moves for reasons that have nothing to do with your page. The season changed. Something
                        was in the news. A competitor launched. People started phrasing the search differently. Google
                        updated. Your tracking broke. Or the results page itself changed shape. Compare query and
                        page trends, annotate releases and updates, and avoid assigning causation from one before-and-
                        after chart. Our write-up of the{" "}
                        <Link href="/blog/google-algorithm-updates" className="text-cognac hover:underline">
                            March 2026 core update
                        </Link>{" "}
                        shows how to check a rollout window against your own release dates.
                    </BlogText>

                    <BlogQuote>
                        A competitor rarely wins on everything. Usually it is one gap in one of seven comparable areas.
                    </BlogQuote>

                    <BlogHeader id="gap-fixes">Each gap, its sign and its fix</BlogHeader>
                    <BlogText>
                        Once you know which gap it is, you can usually fix it without a rebuild. Here are the seven in one
                        place:
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Each gap, its sign and its fix">
                        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-3">Gap</th><th className="p-3">The sign</th><th className="p-3">The fix</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-3 font-bold">Intent</th><td className="p-3">You rank with an article where the results show prices, comparisons or booking pages</td><td className="p-3">Build the kind of page the search is asking for</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-bold">Content</th><td className="p-3">Your page says what everyone says</td><td className="p-3">Add what only you know: prices, process, results, examples</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-bold">Crawl and indexing</th><td className="p-3">The page is missing from Google or keeps dropping out</td><td className="p-3">Fix status codes, canonicals, rendering and duplicates first</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-bold">Internal links</th><td className="p-3">Few of your own pages link to it</td><td className="p-3">Link it from service pages and related posts with clear anchor text</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-bold">Reputation</th><td className="p-3">Fewer reviews, mentions and accurate listings</td><td className="p-3">Ask real customers for reviews and fix listings; never buy links</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-bold">Page experience</th><td className="p-3">Slow, jumpy or hard to use on a phone</td><td className="p-3">Fix the pages that lose visitors, starting with bookings or orders</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-bold">Market change</th><td className="p-3">Everyone in the search moved, or tracking changed</td><td className="p-3">Check demand, Google updates and your tracking before editing</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogHeader id="links">Links: compare page-level evidence, not a vendor score</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Compare links page by page, not by a vendor score. If your content and technical health
                            match the competitor&apos;s, look at the links pointing at the specific page that outranks you.
                            That still doesn&apos;t prove links are the cause, because Google doesn&apos;t publish a
                            weight for them.
                        </BlogText>
                        <BlogText>
                            What won&apos;t explain it is the number most tools show you: <strong>&quot;Domain Authority&quot; is a third-party estimate, not a Google metric.</strong> Google has said repeatedly that it does not use domain authority. Its ranking systems guide
                            says they are designed to work at the level of individual pages, though site-wide signals
                            and classifiers also contribute.
                        </BlogText>
                    </div>
                    {/* 8 Oct 2026: the old text said Google ranks pages "rather than assigning a site-wide authority score". Google's ranking systems guide (developers.google.com/search/docs/appearance/ranking-systems-guide) says ranking works at page level but "Site-wide signals and classifiers are also used". */}
                    <BlogText>
                        So check the page as well as the site. Comparing DA 43 against DA 51
                        tells you how two vendors guess Google works. Comparing link profiles page by page tells you
                        something you can act on:
                    </BlogText>
                    <BlogList
                        items={[
                            "Compare the RANKING PAGE, not the domain. Pull the referring domains pointing at the specific competitor URL that outranks you, not at their homepage. A site-wide total says nothing about why one page wins.",
                            "Count distinct referring domains, not total links. Fifty links from one directory are one relationship; five links from five industry publications are five.",
                            "Read what the linking pages are about. A link from a page on the same topic carries context a footer link on an unrelated site does not.",
                            "Check whether the links were earned by something specific (original data, a tool, a case study with numbers), because that tells you what you would have to build rather than who you would have to email.",
                            "Note the ones you cannot replicate. A competitor with a decade of press coverage or a parent company's link equity is not a gap you close this quarter, and knowing that early saves you from a plan that assumes you can.",
                        ]}
                    />
                    <BlogText>
                        Two honest cautions. <strong>Buying links is a link-spam policy violation</strong>, and the
                        pitch usually arrives quoting exactly the third-party score described above, which tells you a lot about the seller. And a link gap is the slowest of the seven groups to close,
                        so diagnose it early, not after six months
                        of rewriting content that was never the problem.
                    </BlogText>

                    <BlogHeader id="cms">Does framework choice create an automatic Google advantage?</BlogHeader>
                    <BlogText>
                        No. Google doesn&apos;t give any platform a ranking bonus. WordPress, Webflow, Shopify and custom
                        sites can all publish crawlable, useful, fast pages, or fail to. Check what your real pages
                        deliver, and move platforms only when the current one blocks something the business needs.
                    </BlogText>
                    <BlogText>
                        Platform-level diagnostics for the common cases are here:{" "}
                        <Link href="/blog/how-to-fix-slow-wordpress" className="text-cognac hover:underline">
                            fixing a slow WordPress site
                        </Link>
                        ,{" "}
                        <Link href="/blog/is-squarespace-bad-for-seo" className="text-cognac hover:underline">
                            auditing Squarespace for SEO
                        </Link>{" "}
                        and{" "}
                        <Link href="/blog/wix-too-slow" className="text-cognac hover:underline">
                            testing a slow Wix site
                        </Link>
                        .
                    </BlogText>
                    <BlogText>
                        On WordPress, keep plugin security in the same check:{" "}
                        <Link href="/blog/wordpress-april-2026-evidence" className="text-cognac hover:underline">
                            how to check your site for a plugin supply-chain attack
                        </Link>
                        .
                    </BlogText>

                    <BlogHeader id="ai-discovery">What changes for AEO, GEO and AI search?</BlogHeader>
                    <BlogText>
                        Very little changes.{" "}
                        <a href="https://developers.google.com/search/docs/appearance/ai-features" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Google says</a>{" "}
                        there are &ldquo;no additional requirements to appear in AI Overviews or AI Mode, nor other special
                        optimizations necessary.&rdquo; A page must be indexed and able to show with a snippet, and even
                        then inclusion isn&apos;t guaranteed.
                    </BlogText>
                    <BlogText>
                        Google's advice is ordinary: let crawlers reach the page, link to it from your own site, make it
                        decent to use, put the important things in text, not an image, support them with media,
                        and keep your structured data matching what a visitor can actually see.
                    </BlogText>
                    <BlogText>
                        Bing added an{" "}
                        <a href="https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">AI Performance report</a>{" "}
                        to Webmaster Tools as a public preview in February 2026. It counts how often your pages are cited
                        in Copilot and Bing&apos;s AI answers, from a sample of activity. Its citation counts don&apos;t tell you where you appeared, how much
                        authority you have, or how important the page is. Use that
                        product for supported Microsoft surfaces and keep ordinary search, AI citation and business
                        outcome metrics separate. How we structure those signals is set out in our{" "}
                        <Link href="/blog/aeo-playbook-built-into-every-website" className="text-cognac hover:underline">
                            answer-engine playbook
                        </Link>{" "}
                        and on our{" "}
                        <Link href="/ai-info" className="text-cognac hover:underline">
                            AI information page
                        </Link>
                        .
                    </BlogText>
                    <InsightBox variant="info" label="No AEO or GEO guarantee">
                        Clear entities, primary evidence and machine-readable facts can improve understanding, but no
                        schema, file, framework or copy pattern guarantees an AI citation or recommendation.
                    </InsightBox>

                    <BlogHeader id="ai-overviews-gap">If a competitor shows up in AI Overviews and you don&apos;t</BlogHeader>
                    <BlogText>
                        Treat a competitor in Google&apos;s AI Overviews or AI Mode as the same gap as ordinary search.{" "}
                        <a href="https://developers.google.com/search/docs/appearance/ai-features" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Google says</a>{" "}
                        there are no additional requirements and no special optimization for these features: a page must
                        be indexed and eligible to show with a snippet. Its{" "}
                        <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">AI optimization guide</a>,
                        published in May 2026, adds that you don&apos;t need to break content into tiny pieces or create AI
                        text files such as llms.txt to appear in Google Search.
                    </BlogText>
                    <BlogText>
                        To see where you stand, open the Generative AI performance report in Search Console. AI Mode traffic
                        is also counted in the Performance report under the &ldquo;Web&rdquo; search type. Then work through
                        the same gaps above: intent, content, crawling and indexing, internal links, reputation and page experience.
                    </BlogText>

                    <BlogHeader id="check-ai-tools">How to check what AI tools say about your competitors</BlogHeader>
                    <BlogText>
                        Check AI tools by asking them the same buyer questions on several days and logging the answers. Write
                        10 to 15 questions a customer would ask, including one with your brand name and one comparison. Run
                        them in ChatGPT, Perplexity, Gemini, Claude and Google&apos;s AI Mode, logged out, with the same
                        wording each time. <Link href="/blog/ai-search-visibility-tracking" className="text-cognac hover:underline">How to track AI search visibility</Link> covers the method in full.
                    </BlogText>
                    <BlogList
                        items={[
                            "Repeat the run on three different days, because AI answers change from one run to the next.",
                            "Log the date, the tool, the question, the brands named, the sources cited and whether you're mentioned.",
                            "Open every competitor page an answer cites and note what it has that yours doesn't: a clear answer near the top, a comparison table, a dated price, a named author or a primary source.",
                            "Fix those gaps on your own page, then run the same questions again a few weeks later.",
                        ]}
                    />
                    <BlogText>
                        Treat the results as a sample, not a measurement: they shift with the tool version, location,
                        account history and wording. Search Console&apos;s Generative AI report covers Google&apos;s AI
                        features and Bing&apos;s report covers Microsoft&apos;s, but neither covers ChatGPT or Perplexity.
                    </BlogText>
                    <BlogText>Keep the log as a simple sheet with one row per question, per tool, per day:</BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: How to check what AI tools say about your competitors">
                        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-3">Date</th><th className="p-3">Tool</th><th className="p-3">Question</th><th className="p-3">Brands named</th><th className="p-3">Sources cited</th><th className="p-3">You mentioned?</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-3 font-normal">The day of the run</th><td className="p-3">The tool and whether you were logged out</td><td className="p-3">The exact wording, unchanged between runs</td><td className="p-3">Every brand in the answer, in order</td><td className="p-3">Every page the answer links or names</td><td className="p-3">Yes or no</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader id="audit-workflow">A practical competitor-gap workflow</BlogHeader>
                    <BlogText>
                        Work on one search and one page at a time. Save a dated snapshot of the results, check your page in
                        Search Console, decide which of the seven gaps applies, then make one change and measure one
                        number. Give the change time to show up before you judge it.
                    </BlogText>
                    <BlogList
                        items={[
                            "Choose the highest-value query-page pair and save a dated result snapshot.",
                            "Validate your page in Search Console and inspect the rendered URL.",
                            "Classify the likely gap across the seven evidence groups.",
                            "List what is observed, estimated, inferred and still unknown.",
                            "Choose one bounded intervention with a primary metric and guardrails.",
                            "Record the release and allow an evidence-appropriate observation window.",
                            "Keep, refine or reverse the change based on results and confounders.",
                        ]}
                    />

                    <BlogHeader id="worked-example">A worked example: high impressions, low clicks</BlogHeader>
                    <BlogText>
                        Our own Divi guide is a high-impressions, low-clicks case. In the 90 days to 27 November 2026,
                        Search Console showed 2,366 impressions, 23 clicks, a 0.97% click-through rate and an average
                        position of 8.6. The page was indexed and ranking, so we treated it as a problem with the search
                        result, not with indexing or links.
                    </BlogText>
                    <BlogText>
                        So we changed what the result and the first screen say, and left the ranking signals alone: a new
                        title, an answer-first opening and shorter answer paragraphs on{" "}
                        <Link href="/blog/divi-theme-slow" className="text-cognac hover:underline">
                            why a Divi site is slow
                        </Link>
                        , with the body, tables and address unchanged. We&apos;ll compare clicks and click-through rate
                        against that baseline after 14 and 28 days. The results aren&apos;t in yet, so this shows the
                        method, not a result.
                    </BlogText>

                    <BlogHeader id="prioritize">How to prioritize the work</BlogHeader>
                    <BlogText>
                        For each thing on your list, ask five questions. What is it worth to the business? How good is
                        the evidence? How much work is it? Can you undo it if it goes wrong? What could it break? Fix
                        anything keeping pages out of the index first, then the serious technical faults. After that,
                        work on whether the page really answers the search, and on the content itself.
                    </BlogText>
                    <BlogText>
                        If the losing page is a paid landing page and the ad numbers look wrong too, rule out broken
                        tracking before you rewrite anything. Our guide to{" "}
                        <Link href="/blog/fix-meta-ad-tracking-2026" className="text-cognac hover:underline">
                            Meta ad tracking that isn&apos;t working
                        </Link>{" "}
                        covers how to check it.
                    </BlogText>
                    <BlogText>
                        Treat migrations as higher-risk interventions that require URL inventories, redirects,
                        rendered-output parity, monitoring and rollback. The controls behind that are described in{" "}
                        <Link href="/blog/will-migrating-hurt-my-seo" className="text-cognac hover:underline">
                            what a migration does to search visibility
                        </Link>
                        .
                    </BlogText>

                    <BlogHeader id="one-school">What a rebuild changed for one school</BlogHeader>
                    <BlogText>
                        A Step Above Medical teaches phlebotomy and IV therapy classes. Its old WordPress website
                        took enquiries, and the team replied by email with a payment link. Several of the gaps above
                        applied at once: pages that didn&apos;t match what students were searching for, and no way to
                        book online. We rebuilt the website with a booking system and a staff portal behind it. It
                        went live on 20 October 2026.
                    </BlogText>
                    <BlogText data-speakable="true">{ASAM_SEARCH_EVIDENCE.summary}</BlogText>
                    <BlogText>
                        The bookings are a separate measurement from the search screenshots, and we keep them apart. {`${MIGRATION_PROJECT_DETAILS.aStepAboveMedical.firstMonthResult} ${MIGRATION_PROJECT_DETAILS.aStepAboveMedical.adBudgetNote}`} So the website isn&apos;t the only
                        cause. The full project, including
                        how its ads were fixed, is in the{" "}
                        <Link href="/work/a-step-above-medical" className="text-cognac hover:underline">
                            A Step Above Medical case study
                        </Link>
                        .
                    </BlogText>
                    <BlogHeader id="our-offer">How we help</BlogHeader>
                    <BlogText>
                        We start with the gap analysis above and fix the smallest thing the evidence supports:
                        crawl and indexing faults, pages that don&apos;t answer the search, internal links, and the
                        pages that take bookings or orders. When the website itself is what holds the business
                        back, such as no online booking, slow pages or staff doing by hand what the site should do,
                        we rebuild it.
                    </BlogText>
                    <BlogText>
                        For training providers that means{" "}
                        <Link href="/services/training-business-websites" className="text-cognac hover:underline">
                            a website and booking system in one project
                        </Link>
                        . We can track which pages bring in enquiries and use that evidence to plan what to improve next. For ongoing support, see our{" "}
                        <Link href="/services/ai-seo" className="text-cognac hover:underline">
                            AI SEO services
                        </Link>
                        , and more examples are on the{" "}
                        <Link href="/work" className="text-cognac hover:underline">
                            work page
                        </Link>
                        .
                    </BlogText>
                    <BlogText>
                        <Link href="/services/ai-seo" className="text-cognac hover:underline">
                            Our Website Care &amp; SEO Plan
                        </Link>{" "}
                        starts from $500 a month and keeps your pages, blog posts and AI-search setup current. For a site we
                        didn&apos;t build, AI SEO work also starts from $500 a month, agreed before we begin.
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
                        <h2 className="mb-3 font-serif text-3xl">Send us the page that&apos;s losing</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            Tell us the search and the competitor that beats you. We&apos;ll tell you which of the seven
                            gaps it looks like and the smallest fix the evidence supports, whether or not you hire us.
                        </p>
                        <QuoteModalButton cta="competitor_seo_gap_audit" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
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
