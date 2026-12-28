import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CheckCircle2, ChartNoAxesCombined, Gauge, SearchCheck } from "@/components/ui/EditorialIcons";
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

const postId = "how-website-speed-affects-seo";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "Does Page Speed Affect SEO? What Google Says and Our Data (2026)";
const description =
    "Yes, narrowly. What Google says about Core Web Vitals and rankings, four common page speed claims graded, and what our tests of live sites found.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "does page speed affect SEO",
        "website speed SEO",
        "page speed ranking factor",
        "Core Web Vitals SEO",
        "site speed and SEO",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-03-09",
        modifiedTime: "2026-12-18",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/how-website-speed-affects-seo")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "Google Search Central: page experience guidance (read 18 December 2026)", url: "https://developers.google.com/search/docs/appearance/page-experience" },
    { name: "Google Search Central: Core Web Vitals (read 18 December 2026)", url: "https://developers.google.com/search/docs/appearance/core-web-vitals" },
    { name: "web.dev: Web Vitals, thresholds and the 75th percentile (read 18 December 2026)", url: "https://web.dev/articles/vitals" },
    { name: "Chrome for Developers: Chrome UX Report (CrUX) overview (read 18 December 2026)", url: "https://developer.chrome.com/docs/crux" },
    { name: "PageSpeed Insights: about the field and lab data (read 18 December 2026)", url: "https://developers.google.com/speed/docs/insights/v5/about" },
    { name: "Chrome for Developers: Lighthouse performance scoring (read 18 December 2026)", url: "https://developer.chrome.com/docs/lighthouse/performance/performance-scoring" },
    { name: "Google Search Central: crawl budget guide (read 18 December 2026)", url: "https://developers.google.com/crawling/docs/crawl-budget" },
    { name: "Google Search Central: mobile-first indexing (read 18 December 2026)", url: "https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            image: ogImageUrlForPath("/blog/how-website-speed-affects-seo"),
            description,
            datePublished: "2026-03-09",
            dateModified: "2026-12-18",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["Web performance", "Core Web Vitals", "Lighthouse", "Rendering strategies", "Next.js"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "SEO and performance",
            inLanguage: "en-US",
            about: [
                { "@type": "Thing", name: "Web performance", sameAs: ["https://en.wikipedia.org/wiki/Web_performance"] },
                { "@type": "Thing", name: "Core Web Vitals", sameAs: ["https://en.wikipedia.org/wiki/Core_Web_Vitals"] },
                { "@type": "Thing", name: "Lighthouse", sameAs: ["https://en.wikipedia.org/wiki/Lighthouse_(software)"] },
                { "@type": "Thing", name: "Search engine optimization", sameAs: ["https://en.wikipedia.org/wiki/Search_engine_optimization"] },
            ],
            timeRequired: "PT9M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: sources.map((source) => ({ "@type": "CreativeWork", ...source })),
        },
        {
            "@type": "WebPage",
            name: title,
            "@id": "https://www.pandacodegen.com/blog/how-website-speed-affects-seo#webpage",
            url: "https://www.pandacodegen.com/blog/how-website-speed-affects-seo",
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            breadcrumb: { "@id": "https://www.pandacodegen.com/blog/how-website-speed-affects-seo#breadcrumb" },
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

const claims = [
    {
        claim: "Core Web Vitals are used by Google's ranking systems.",
        verdict: "True, with a limit.",
        detail: "Google's page experience guidance says \"Core Web Vitals are used by our ranking systems\", and that good results in reports or third-party tools don't guarantee top rankings.",
        check: "Search Console's Core Web Vitals report for your important pages.",
    },
    {
        claim: "Mobile-first indexing means your mobile speed score decides rank.",
        verdict: "Half true.",
        detail: <>Google <a href="https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">uses the mobile version of a site&apos;s content for indexing and ranking</a>. That&apos;s about the content being on the mobile page, not about a mobile Lighthouse score.</>,
        check: "That your mobile pages carry the same content, titles, structured data and images as desktop.",
    },
    {
        claim: "Faster pages get crawled more, so speed helps through crawl budget.",
        verdict: "Overstated for most sites.",
        detail: <>Google&apos;s <a href="https://developers.google.com/crawling/docs/crawl-budget" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">crawl budget guide</a> is written for sites with over a million pages, or over 10,000 pages that change daily, and says other sites don&apos;t need to read it.</>,
        check: "Search Console's Page indexing report. Many pages at \"Discovered - currently not indexed\" may point to crawl or quality issues.",
    },
    {
        claim: "Visitors leave after three seconds, and that bounce tells Google your page is poor.",
        verdict: "Not supported.",
        detail: "Google hasn't published a seconds threshold or a bounce-rate rule. Slow pages can still lose visitors, and that costs leads whether or not rankings move.",
        check: "Drop-off on your slowest pages in your own analytics, by device.",
    },
];

export default function SpeedAndSeoGuide() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/how-website-speed-affects-seo#breadcrumb"} items={postCrumbs(postId, "Website speed and SEO")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">SEO and performance</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Does Website Speed Affect SEO? <span className="italic text-cognac">Yes, Narrowly.</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            Yes, website speed affects SEO, but narrowly. Google says it uses Core Web Vitals in its
                            ranking systems, and also says good scores don&apos;t guarantee top rankings. Relevance still
                            comes first.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Updated December 18, 2026. The Google, web.dev and Lighthouse pages listed under Primary
                            sources were read that day.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="how-website-speed-affects-seo" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="how-website-speed-affects-seo" published="2026-03-09" readTime="9 min read" />

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">The defensible answer</h2>
                        <BlogList
                            items={[
                                "Core Web Vitals contribute to Google's broader ranking systems; they are not the whole ranking algorithm.",
                                "Google publishes no Lighthouse score that guarantees a position or triggers a fixed penalty.",
                                "Mobile-first indexing concerns the mobile version's content; a mobile lab score is not an indexing grade.",
                                "Page speed can affect whether a visitor can use a page, but what that's worth depends on the route, audience and funnel.",
                                "Use Search Console, field performance, analytics and a release log to test a property-specific hypothesis.",
                            ]}
                        />
                    </section>

                    <BlogHeader id="ranking-factor">Is page speed a ranking factor?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Yes, through Core Web Vitals. Google&apos;s{" "}
                            <a href="https://developers.google.com/search/docs/appearance/page-experience" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">page experience guidance</a>{" "}
                            says &ldquo;Core Web
                            Vitals are used by our ranking systems&rdquo;, that there&apos;s no single page experience
                            signal, and that good results in reports or third-party tools don&apos;t guarantee top
                            rankings. Four claims about page speed come up again and again; here they are, graded.
                        </BlogText>
                    </div>
                    <div className="my-8 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Is page speed a ranking factor?">
                        <table className="w-full min-w-[720px] text-left text-sm">
                            <caption className="sr-only">Four common claims about page speed and SEO, graded against Google&apos;s guidance, checked 18 December 2026</caption>
                            <thead className="bg-stone-100 text-charcoal">
                                <tr>
                                    <th scope="col" className="p-4">The claim</th>
                                    <th scope="col" className="p-4">Verdict</th>
                                    <th scope="col" className="p-4">What to check on your site</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                {claims.map((row) => (
                                    <tr key={row.claim}>
                                        <th scope="row" className="p-4 font-bold">{row.claim}</th>
                                        <td className="p-4"><strong>{row.verdict}</strong> <span>{row.detail}</span></td>
                                        <td className="p-4">{row.check}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader id="slow-site">Does a slow site hurt SEO?</BlogHeader>
                    <BlogText>
                        It can matter, most when the pages competing with yours are about equally helpful. Google&apos;s page
                        experience guidance says that when there&apos;s lots of helpful content for a query, a great page
                        experience can contribute to success, and that Google still shows the most relevant content even
                        when its page experience is sub-par. A slow page can also lose visitors before they read it,
                        which costs leads whatever happens to rankings. There&apos;s no fixed size to the loss; the
                        measurement steps further down show how to estimate it for your own pages.
                    </BlogText>

                    <BlogHeader id="core-web-vitals">Do Core Web Vitals affect SEO?</BlogHeader>
                    <BlogText>
                        Yes, as one input among many. Core Web Vitals measure loading (Largest Contentful Paint, LCP),
                        responsiveness (Interaction to Next Paint, INP) and visual stability (Cumulative Layout Shift,
                        CLS) for real Chrome users, collected in the{" "}
                        <a href="https://developer.chrome.com/docs/crux" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">Chrome UX Report (CrUX)</a>, which Google says informs
                        its page experience ranking.{" "}
                        <a href="https://web.dev/articles/vitals" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">web.dev</a> sets &ldquo;good&rdquo; at LCP within 2.5 seconds, INP of
                        200 milliseconds or less and CLS of 0.1 or less, measured at the 75th percentile of page loads.{" "}
                        <Link href="/blog/core-web-vitals-explained" className="text-cognac hover:underline">
                            Core Web Vitals explained
                        </Link>{" "}
                        explains each metric and how to fix it.
                    </BlogText>

                    <BlogHeader id="good-score">What is a good page speed score?</BlogHeader>
                    <BlogText>
                        <a href="https://developer.chrome.com/docs/lighthouse/performance/performance-scoring" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">Lighthouse&apos;s scoring guide</a> calls 90 to 100 good, but that&apos;s the tool&apos;s grade for one lab test, and
                        Google doesn&apos;t publish 70, 90 or 100 as a ranking requirement.{" "}
                        <a href="https://developers.google.com/speed/docs/insights/v5/about" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">PageSpeed Insights</a> shows
                        both: field data from real users over the previous 28 days, where a page has enough traffic,
                        and a Lighthouse lab run. Our{" "}
                        <Link href="/blog/how-to-achieve-100-pagespeed" className="text-cognac hover:underline">
                            guide to checking your PageSpeed score and reaching 90+
                        </Link>{" "}
                        explains how to record the test so the number means something.
                    </BlogText>
                    <InsightBox variant="warning" label="Common category error">
                        Search Console Core Web Vitals, CrUX field data and a mobile Lighthouse score are related
                        performance tools, not interchangeable values. Label the source, population, period and
                        conditions every time.
                    </InsightBox>

                    <BlogHeader id="live-sites">How many live sites meet Google&apos;s 2.5-second LCP?</BlogHeader>
                    <BlogText>
                        Few, in the two page-builder samples we tested. Of 30 live Elementor sites tested on 18 December
                        2026, 6 had a mobile lab LCP within 2.5 seconds, and the median was 4.9 seconds. Of 37 live Divi
                        sites tested on 15 December 2026, 5 did, with a median of about 5.0 seconds. These are lab runs on
                        WordPress page-builder sites, not field data and not all websites. They show how uncommon fast
                        loading is in those samples, not what it earns in rankings. The method and data are in{" "}
                        <Link href="/blog/elementor-kills-seo" className="text-cognac hover:underline">our Elementor test</Link>{" "}
                        and{" "}
                        <Link href="/blog/divi-theme-slow" className="text-cognac hover:underline">our Divi test</Link>.
                    </BlogText>

                    <BlogHeader id="one-rebuild">One rebuild we measured, and what it doesn&apos;t prove</BlogHeader>
                    <BlogText>
                        <Link href="/work/a-step-above-medical" className="text-cognac hover:underline">A Step Above Medical</Link>,
                        a phlebotomy and IV therapy school and an independent client, moved off a Divi WordPress site to
                        a Next.js site we built, live on 20 October 2026. Its home page scored 62 for mobile performance
                        in PageSpeed Insights on 17 October 2026, from our baseline report (the old site is gone, so that
                        run can&apos;t be repeated), and{" "}
                        <a href="https://github.com/hassan-pandagen/pandagen-official/blob/main/docs/research/datasets/asam-pagespeed-2026-12-13.json" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">99 on 13 December 2026</a>.
                    </BlogText>
                    <BlogText>
                        Website bookings went from 7 in the 30 days before launch to 37 in the 30 days after (20 September
                        to 19 October against 20 October to 18 November 2026). Google Ads spend rose about 27% over the
                        same period, and the platform, hosting and templates all changed in the same release, so speed
                        can&apos;t take the credit on its own. It&apos;s one site, not a benchmark, and we don&apos;t claim
                        a ranking change from it.
                    </BlogText>

                    <h2 className="mt-12 mb-3 text-2xl font-bold text-charcoal">Three evidence streams, and why you need all three</h2>
                    <p className="mb-2 leading-relaxed text-stone-700">
                        One kind of evidence can&apos;t settle the speed-and-search question on its own. Search data tells you what changed in rankings and impressions but not why.
                        Experience data tells you what real visitors met and what a lab trace blames it on. Business
                        data tells you whether any of it was worth money. Read one stream alone and you can credit speed
                        with a traffic change that a competitor&apos;s new page caused.
                    </p>
                    <div className="my-8 grid gap-4 sm:grid-cols-3">
                        {[
                            { icon: SearchCheck, title: "Search", body: "What Search Console shows, and what else was on the page." },
                            { icon: Gauge, title: "Experience", body: "Field LCP, INP and CLS plus repeated lab diagnostics." },
                            { icon: ChartNoAxesCombined, title: "Business", body: "What people did, what it was worth, and what else changed." },
                        ].map(({ icon: Icon, title: cardTitle, body }) => (
                            <div key={cardTitle} className="rounded-xl border border-stone-200 bg-stone-50 p-5">
                                <Icon className="mb-3 h-11 w-11 text-cognac" />
                                <h3 className="mb-2 font-bold text-charcoal">{cardTitle}</h3>
                                <p className="text-sm leading-relaxed text-stone-600">{body}</p>
                            </div>
                        ))}
                    </div>

                    <BlogHeader>Why speed and search results can move together</BlogHeader>
                    <BlogText>
                        Several things can produce that pattern, and they&apos;re worth separating before deciding what
                        to fix. The technical side is covered in{" "}
                        <Link href="/blog/how-to-speed-up-your-website" className="text-cognac hover:underline">
                            how to find what slows a website down
                        </Link>
                        , and the search side in our{" "}
                        <Link href="/blog/why-competitor-outranks-you" className="text-cognac hover:underline">
                            competitor ranking gap analysis
                        </Link>
                        .
                    </BlogText>
                    <BlogList
                        items={[
                            "Core Web Vitals are one part of Google's broader systems.",
                            "A failing server, slow server response (TTFB), blocked resources or broken rendering can change what Googlebot can crawl and index, not just how fast the page feels.",
                            "A redesign or migration usually changes the content, the internal links, the metadata, the layout, the tracking and the platform all at once.",
                            "Demand, competitors, how results are displayed, your links, the season and Google itself can all shift while you're changing speed.",
                        ]}
                    />
                    <BlogText>
                        A correlation doesn&apos;t show the mechanism. Claims that bounce rate lowers rank, that every 100
                        milliseconds changes revenue by the same amount, or that speed alone moves a page a set number
                        of positions go beyond anything Google has published.
                    </BlogText>

                    <BlogHeader>How to measure a search effect</BlogHeader>
                    <BlogText>
                        Proving that a search change came from speed means ruling out everything else that shipped with
                        it, which is why the release log comes first and the performance data comes fourth. The last
                        step is the one that gets skipped: report the explanations you couldn&apos;t rule out.
                    </BlogText>
                    <BlogList
                        items={[
                            "Note the exact release, and list every content, link, design, tracking, URL and technical change that went with it.",
                            "Compare Search Console pages and queries by country, device and search type across sensible periods.",
                            "Check that Google can find the page, that it loads without an error, that nothing is blocking it, and that the content is in the page, not loaded afterwards.",
                            "Compare URL or template field Core Web Vitals where there's enough data, and keep lab traces for diagnosis.",
                            "Use unaffected pages or staged rollouts as a comparison where the site and risk permit it.",
                            "Report uncertainty and competing explanations instead of assigning the full change to speed.",
                        ]}
                    />
                    <BlogText>
                        If the timing lines up with a Google rollout rather than one of your releases, check the dates
                        against the{" "}
                        <Link href="/blog/google-algorithm-updates" className="text-cognac hover:underline">
                            record of the March 2026 core update
                        </Link>{" "}
                        before acting. Where the site runs on WordPress and the change followed a speed regression, the{" "}
                        <Link href="/blog/wordpress-traffic-drop-speed" className="text-cognac hover:underline">
                            WordPress traffic drop walkthrough
                        </Link>{" "}
                        covers the same evidence in platform terms.
                    </BlogText>

                    <BlogHeader>How to measure business impact</BlogHeader>
                    <BlogText>
                        Value a speed change from your own funnel, not from somebody else&apos;s multiplier. A vendor
                        case study shows what one company measured in one period; use it for ideas and methods, not as
                        a number for your site. Define the journey, segment it, watch the failure signals as well as the
                        conversions, control for everything else that moved, and state the result as a range. The
                        standard behind this is in our{" "}
                        <Link href="/editorial-policy" className="text-cognac hover:underline">editorial policy</Link>, and{" "}
                        <Link href="/blog/aeo-web-performance-glossary" className="text-cognac hover:underline">the performance glossary</Link>{" "}
                        defines the terms.
                    </BlogText>
                    <BlogList
                        items={[
                            "Define the affected journey and event, including test, refund and attribution treatment.",
                            "Segment by route, device, traffic source, market, new or returning visitor and experiment state.",
                            "Track usability and failure signals such as interaction delay, form error, abandonment and support contacts.",
                            "Control or document offer, price, campaign, creative, inventory, seasonality and other releases.",
                        ]}
                    />

                    <BlogHeader id="platform">Is the platform the problem?</BlogHeader>
                    <BlogText>
                        Sometimes. WordPress, Shopify, Webflow, Wix, Squarespace and Next.js don&apos;t have universal
                        speed or ranking ceilings, so optimize the current platform first when it can do what you need,
                        and move when it can&apos;t. Start with the check for your stack:{" "}
                        <Link href="/blog/how-to-fix-slow-wordpress" className="text-cognac hover:underline">fixing a slow WordPress site</Link>,{" "}
                        <Link href="/blog/wix-too-slow" className="text-cognac hover:underline">testing a slow Wix site</Link>,{" "}
                        <Link href="/blog/squarespace-too-slow" className="text-cognac hover:underline">testing a slow Squarespace site</Link>,{" "}
                        <Link href="/blog/shopify-dawn-theme-slow" className="text-cognac hover:underline">diagnosing a Shopify Dawn theme</Link>{" "}
                        or{" "}
                        <Link href="/blog/gohighlevel-website-speed" className="text-cognac hover:underline">speeding up a GoHighLevel website</Link>.
                        If you do move,{" "}
                        <Link href="/blog/will-migrating-hurt-my-seo" className="text-cognac hover:underline">what a migration does to search visibility</Link>{" "}
                        lists the redirect and content checks to run. They reduce technical risk; they can&apos;t
                        guarantee rankings, which search engines control. Scoping sits under{" "}
                        <Link href="/services/wordpress-migration" className="text-cognac hover:underline">our WordPress migration service</Link>.
                    </BlogText>

                    <BlogHeader>Primary sources</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 text-stone-700">
                        {sources.map((source) => (
                            <li key={source.url}>
                                <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">
                                    {source.name}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <CheckCircle2 className="mb-5 h-11 w-11 text-cognac" />
                        <h2 className="mb-3 font-serif text-3xl">Get your SEO-safe performance plan</h2>
                        <p className="mb-4 leading-relaxed text-stone-300">
                            We connect page-level field and lab evidence to your search and funnel data, then scope
                            optimization or a rebuild without inventing a ranking or revenue result.
                        </p>
                        <p className="mb-6 leading-relaxed text-stone-300">
                            Websites start at $1,500, and sites with bookings, payments and a staff or customer portal
                            start at $10,000, paid 30/40/30. If we fail to deliver the signed scope, we refund 100% of the
                            fees paid for it and start the refund within 4 to 5 business days. See the{" "}
                            <Link href="/pricing" className="underline">pricing page</Link> for each tier.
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
