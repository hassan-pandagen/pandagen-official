import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import lazyLoad from "next/dynamic";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogText } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import { GOOGLE_UPDATES, UPDATE_STATS, REGISTER_START, REGISTER_UPDATED, inProgressUpdate, longDate } from "@/data/google-updates";
import type { Metadata } from "next";

const updateFAQs = blogPosts.find(p => p.id === "google-algorithm-updates")?.faqs ?? [];

const RelatedPosts = lazyLoad(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = lazyLoad(() => import("@/components/ui/CalModalButton"));

export const dynamic = "force-static";

const DASHBOARD_URL = "https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history";

const KIND_LABEL: Record<string, string> = {
    core: "Core",
    spam: "Spam",
    reviews: "Reviews",
    "helpful-content": "Helpful content",
    discover: "Discover",
    "page-experience": "Page experience",
    issue: "Ranking issue",
};

const KIND_CLASS: Record<string, string> = {
    core: "bg-white text-cognac ring-1 ring-cognac/40",
    spam: "bg-stone-200 text-stone-700",
    issue: "bg-amber-100 text-amber-800",
};

function formatStart(iso: string): string {
    const [y, m, d] = iso.split("-").map(Number);
    const month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1];
    return `${month} ${d}, ${y}`;
}

const updatesByYear = GOOGLE_UPDATES.reduce<Record<string, typeof GOOGLE_UPDATES[number][]>>((acc, u) => {
    const year = u.start.slice(0, 4);
    (acc[year] ||= []).push(u);
    return acc;
}, {});
// The twelve months before the register's last check. Every one of these has an end date unless it is still rolling out.
const recentUpdates = GOOGLE_UPDATES.filter(u => u.start >= "2025-12-11");
const years = Object.keys(updatesByYear).sort((a, b) => Number(b) - Number(a));

export const metadata: Metadata = {
    title: "Google Algorithm Updates: Every Confirmed Update Since 2021",
    description: `Google has confirmed ${UPDATE_STATS.total} ranking updates since ${REGISTER_START}, ${UPDATE_STATS.coreCount} of them core updates. A dated register from Google's dashboard, and how to tell if one hit you.`,
    alternates: {
        canonical: "/blog/google-algorithm-updates",
    },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "Google algorithm updates",
        "Google core update history",
        "Google update list",
        "latest Google algorithm update",
        "Google core update 2026",
        "Google spam update",
        "core update recovery",
        "Google traffic drop",
        "Search Console traffic drop",
        "core update rollout time",
    ],
    openGraph: {
        title: "Google Algorithm Updates: Every Confirmed Update Since 2021",
        description: `Every ranking update on Google's Search Status Dashboard, with start dates and rollout lengths. The median core update takes ${UPDATE_STATS.medianCoreDays} days to finish rolling out.`,
        type: "article",
        publishedTime: "2026-04-09T00:00:00-05:00",
        modifiedTime: "2026-12-23",
        authors: ["Hassan Jamal"],
        url: "https://www.pandacodegen.com/blog/google-algorithm-updates",
        images: [ogImageForPath("/blog/google-algorithm-updates")],
    },
    twitter: {
        card: "summary_large_image",
        title: "Google Algorithm Updates: Every Confirmed Update Since 2021",
        description: `${UPDATE_STATS.coreCount} core updates, ${UPDATE_STATS.spamCount} spam updates, all dated from Google's own record. Plus how to separate an update from your own release.`,
    },
};

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": "https://www.pandacodegen.com/blog/google-algorithm-updates#article",
            "headline": "Google Algorithm Updates: Every Confirmed Update Since 2021",
            "description": `A dated register of all ${UPDATE_STATS.total} ranking updates Google has confirmed since ${REGISTER_START}, transcribed from the Search Status Dashboard, with an evidence-led method for diagnosing whether an update affected your site.`,
            "image": ogImageUrlForPath("/blog/google-algorithm-updates"),
            "datePublished": "2026-04-09T00:00:00-05:00",
            "dateModified": "2026-12-23T00:00:00-05:00",
            "author": {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                "name": "Hassan Jamal",
                "jobTitle": "Co-founder and Lead Engineer",
                "url": "https://www.pandacodegen.com/about/hassan",
                "image": { "@type": "ImageObject", "url": "https://www.pandacodegen.com/team/hassan.png", "width": 400, "height": 400 },
                "knowsAbout": ["Next.js", "Website migration", "Web performance", "Technical SEO", "Content management systems"],
                "sameAs": ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            "publisher": { "@id": "https://www.pandacodegen.com/#organization" },
            "mainEntityOfPage": { "@type": "WebPage", "@id": "https://www.pandacodegen.com/blog/google-algorithm-updates#webpage" },
            "articleSection": "SEO",
            "keywords": ["Google algorithm updates", "Google core update history", "Google spam update", "core update rollout", "Google traffic drop", "Search Console"],
            "about": [
                { "@type": "Thing", "name": "Google Search core update", "description": "A broad change to Google's ranking systems, announced and dated on the Search Status Dashboard" },
                { "@type": "Thing", "name": "Google Search Status Dashboard", "description": "Google's official record of confirmed ranking updates, with start dates and rollout durations" },
                { "@type": "Thing", "name": "Search Console", "description": "Google's service for monitoring and troubleshooting a site's presence in Google Search" },
            ],
            "inLanguage": "en-US",
            "wordCount": 3425,
            "timeRequired": "PT15M",
            "speakable": {
                "@type": "SpeakableSpecification",
                "cssSelector": ["h1", "h2", "[data-speakable='true']"],
            },
            "citation": [
                { "@type": "CreativeWork", "name": "Google Search Status Dashboard: ranking update history", "url": DASHBOARD_URL },
                { "@type": "CreativeWork", "name": "Google Search's core updates and your website", "url": "https://developers.google.com/search/docs/appearance/core-updates" },
                { "@type": "CreativeWork", "name": "Debugging drops in Google Search traffic", "url": "https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops" },
            ],
        },
        {
            "@type": "Dataset",
            "@id": "https://www.pandacodegen.com/blog/google-algorithm-updates#dataset",
            "name": "Confirmed Google Search ranking updates, 2021 to 2026",
            "description": `Every ranking update listed on Google's Search Status Dashboard from ${REGISTER_START} onward, with the update name, rollout start date and Google's stated rollout duration. ${GOOGLE_UPDATES.length} entries.`,
            "creator": { "@id": "https://www.pandacodegen.com/#organization" },
            "isBasedOn": DASHBOARD_URL,
            "dateModified": "2026-12-23",
            "temporalCoverage": "2021-11-03/2026-12-23",
            "variableMeasured": ["Update name", "Rollout start date", "Rollout duration"],
            "license": "https://creativecommons.org/licenses/by/4.0/",
        },
        {
            "@type": "WebPage",
            "@id": "https://www.pandacodegen.com/blog/google-algorithm-updates#webpage",
            "url": "https://www.pandacodegen.com/blog/google-algorithm-updates",
            "name": "Google Algorithm Updates: Every Confirmed Update Since 2021",
            "description": "A dated register of Google's confirmed ranking updates, kept current from the Search Status Dashboard, with a diagnostic method for traffic changes.",
            "isPartOf": { "@id": "https://www.pandacodegen.com/#website" },
            "primaryImageOfPage": { "@type": "ImageObject", "url": ogImageUrlForPath("/blog/google-algorithm-updates") },
            "datePublished": "2026-04-09T00:00:00-05:00",
            "dateModified": "2026-12-23T00:00:00-05:00",
            "breadcrumb": { "@id": "https://www.pandacodegen.com/blog/google-algorithm-updates#breadcrumb" },
            "inLanguage": "en-US",
        },
        {
            "@type": "FAQPage",
            "@id": "https://www.pandacodegen.com/blog/google-algorithm-updates#faq",
            "mainEntity": updateFAQs.map(faq => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } })),
        },
    ],
};

export default function GoogleAlgorithmUpdatesPage() {
    return (
        <>
            <main className="bg-paper min-h-screen selection:bg-stone-200 selection:text-stone-900 overflow-x-hidden relative text-charcoal pt-16 md:pt-32 pb-10 md:pb-20">
                <div className="fixed inset-0 bg-noise pointer-events-none z-50 opacity-[0.03]"></div>

                <article className="max-w-3xl mx-auto bg-white rounded-2xl border border-stone-200 shadow-xs px-8 py-10 md:px-14">
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
                    />

                    <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/google-algorithm-updates#breadcrumb"} items={postCrumbs("google-algorithm-updates", "Google Algorithm Updates")} />

                    <div className="mb-10">
                        <div data-article-hero="split" data-article-hero-variant="nested">
                          <div data-article-hero-copy>
                        <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">
                            Google Algorithm Updates: <span className="font-serif italic font-normal text-cognac">Every Confirmed Update Since 2021</span>
                        </h1>

                        <p className="text-xl text-stone-600 mb-6 leading-relaxed">
                            {inProgressUpdate && (
                                <>The latest Google update is the {inProgressUpdate.name}. It started on {longDate(inProgressUpdate.start)} and was still rolling out (being applied) when we checked on {REGISTER_UPDATED}. </>
                            )}
                            Google has confirmed {UPDATE_STATS.total} ranking updates since {REGISTER_START}, {UPDATE_STATS.coreCount} of them core updates. An update is a change to how Google decides which pages to show and in what order. Find the date your traffic changed in the table below, then check whether Google or your own site was the cause. While an update is still rolling out, wait before you compare.
                        </p>

                        <BlogAuthor
                            postId="google-algorithm-updates" published="2026-04-09"
                            readTime="7 min read"
                            bio="Hassan is PandaCodeGen's co-founder and Lead Engineer. He does the speed testing and the technical SEO."
                            linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/"
                        />
                          </div>
                          <div data-article-hero-screen>
                        <BlogCoverFigure id="google-algorithm-updates" />
                          </div>
                        </div>
                    </div>


                    <BlogHeader id="find-your-date">Which update matches your drop?</BlogHeader>
                    <BlogText>
                        Find the week your clicks from Google fell. An update that was running then is a possible cause. These are the updates since December 2025, with dates in US Pacific time from Google&apos;s own <a href={DASHBOARD_URL} target="_blank" rel="noopener noreferrer" className="text-cognac underline">Search Status Dashboard</a>.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Updates since December 2025">
                        <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Update</th><th scope="col" className="p-4">Type</th><th scope="col" className="p-4">Started</th><th scope="col" className="p-4">Finished</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                {recentUpdates.map(u => (
                                    <tr key={u.name}>
                                        <th scope="row" className="p-4 font-bold">{u.name}</th>
                                        <td className="p-4">{KIND_LABEL[u.kind]}</td>
                                        <td className="p-4">{longDate(u.start)}</td>
                                        <td className="p-4">{u.end ? longDate(u.end) : "Still rolling out"}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Late 2026 is crowded. The November core update finished on November 24, the day the December one started. A spam update ran inside the December rollout, and the January 2027 core update began two days before December&apos;s ended. If your traffic moved in that stretch, you can&apos;t honestly pin it on one of them.
                    </BlogText>

                    <BlogHeader>Core update or spam update?</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>Core update:</strong> Google changes how it judges all pages, so some rise and others fall. A drop doesn&apos;t mean you broke a rule, and recovery can take months. Compare your page with the ones now above it and ask which answers the search better.</li>
                        <li><strong>Spam update:</strong> Google gets better at catching sites that break its <a href="https://developers.google.com/search/docs/essentials/spam-policies" target="_blank" rel="noopener noreferrer" className="text-cognac underline">spam policies</a>. Check those policies against anything you did in bulk, such as bought links or hundreds of near-identical pages.</li>
                    </ul>
                    <BlogText>
                        The full list also has older types. Google used to run separate &quot;helpful content&quot; updates. It folded those checks into its main ranking systems in{" "}
                        <a href="https://developers.google.com/search/docs/appearance/ranking-systems-guide" target="_blank" rel="noopener noreferrer" className="text-cognac underline">March 2024</a>, so there are none now. A Discover update changes the suggested stories in Google&apos;s app, not ordinary search results.
                    </BlogText>
                    <BlogText>
                        No update in the list below is about a website builder such as WordPress, Shopify or Wix, so don&apos;t switch platform because of one.
                    </BlogText>

                    <BlogHeader>What to do this week</BlogHeader>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Write down the date the drop started and anything you changed around then: a new theme, a plugin, a redesign, a tracking change.</li>
                        <li>In Search Console (Google&apos;s free tool that shows how your site appears in search), open the Page indexing report (which pages Google has stored), Manual actions (penalties from Google staff) and Security issues (hacks or malware). A block or a penalty there explains more than any update.</li>
                        <li>Check that the drop is real. If Search Console clicks held steady and only your analytics fell, look at your tracking first.</li>
                        <li>If an update is still rolling out, don&apos;t make big changes to chase it. Do fix real faults, such as a hack or a broken page. <a href="https://developers.google.com/search/docs/appearance/core-updates" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Google advises</a> waiting at least a full week after it finishes before you compare.</li>
                    </ol>

                    <BlogHeader id="diagnose">How to tell whether an update hit you</BlogHeader>
                    <BlogText>
                        Compare one week before the update started with one week after it finished, in Search Console&apos;s Performance report. <a href="https://developers.google.com/search/docs/appearance/core-updates" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Google&apos;s core update guidance</a> recommends the same method. If your business is seasonal, compare with the same weeks last year too.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: How to tell whether an update hit you">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">What you see</th><th scope="col" className="p-4">What it suggests</th><th scope="col" className="p-4">Look at next</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Many pages lose position in the same week as an update</th><td className="p-4 align-top">The update is a fair suspect</td><td className="p-4 align-top">The pages now ranking above yours</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">One group of pages drops, such as all product pages</th><td className="p-4 align-top">A problem with that content or page layout</td><td className="p-4 align-top">What changed on those pages</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Only mobile drops</th><td className="p-4 align-top">A layout, speed or mobile problem</td><td className="p-4 align-top">One of those pages on a phone</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">You still appear as often (impressions) but fewer people click</th><td className="p-4 align-top">Your result looks less attractive, or Google shows more above it</td><td className="p-4 align-top">Titles, and whether AI answers now appear for those searches</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Pages disappear from Google</th><td className="p-4 align-top">More likely Google hasn&apos;t stored the page than an update</td><td className="p-4 align-top"><a href="https://support.google.com/webmasters/answer/9012289" target="_blank" rel="noopener noreferrer" className="text-cognac underline">URL Inspection</a>, which shows whether Google has a page, on those addresses</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Impressions fall but position holds</th><td className="p-4 align-top">Fewer people may be searching</td><td className="p-4 align-top">Google Trends, and last year&apos;s numbers</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Matching dates make an update a suspect. They don&apos;t prove it, because a release of your own or a stronger competitor can land in the same week. Our guide to <Link href="/blog/why-competitor-outranks-you" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">why a competitor outranks you</Link> helps with the last one.
                    </BlogText>
                    <h3 className="mb-3 mt-8 font-serif text-2xl text-charcoal">Could it be AI answers instead?</h3>
                    <BlogText>
                        It could. Open the{" "}
                        <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Generative AI performance report</a> in Search Console for the pages that dropped. If they&apos;re shown more often in Google&apos;s AI answers while their clicks fell, AI answers may be taking some of the visits. If both fell, an update could be the reason, because Google says its AI answers depend on the same core and spam systems. Rule out the other causes on this page too.
                    </BlogText>

                    <BlogHeader>How to respond without making it worse</BlogHeader>
                    <BlogText>
                        Fix what the evidence points to, and change one group of pages at a time so you can see what helped. <a href="https://developers.google.com/search/docs/appearance/core-updates" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Google warns</a> against quick fixes such as removing a page element because someone said it was bad for SEO.
                    </BlogText>
                    <BlogText>
                        Some improvements show up within days, but Google says it can take several months for its systems to notice a site has got better, and that no change guarantees a result. So plan a review date instead of a recovery date.
                    </BlogText>
                    <BlogText>
                        Don&apos;t rebuild the whole site because of an update alone. Moving can cause its own losses if redirects are missed, as we explain in <Link href="/blog/will-migrating-hurt-my-seo" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">will migrating hurt my SEO</Link>.
                    </BlogText>

                    <BlogHeader>Is site speed part of these updates?</BlogHeader>
                    <BlogText>
                        Not directly. The February 2022 page experience update is in this list, but no update came with a published speed score to reach. Google&apos;s <a href="https://developers.google.com/search/docs/appearance/core-web-vitals" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Core Web Vitals</a> (its speed and stability measures) are part of how it judges page experience, and it says good scores don&apos;t guarantee a high position. Fix a slow site for your visitors, and don&apos;t expect it to undo a core update. <Link href="/blog/how-website-speed-affects-seo" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">How website speed affects SEO</Link> covers the evidence. If your WordPress site slowed down at the same time as the drop, use <Link href="/blog/wordpress-traffic-drop-speed" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">this WordPress traffic drop guide</Link>.
                    </BlogText>

                    <BlogHeader>How long do core updates take?</BlogHeader>
                    <BlogText>
                        About two weeks. Across the finished core updates in the list, the middle value is <strong>{UPDATE_STATS.medianCoreDays} days</strong>. The shortest was the {UPDATE_STATS.shortestCore.name} at {UPDATE_STATS.shortestCore.duration}, and the longest was the {UPDATE_STATS.longestCore.name} at {UPDATE_STATS.longestCore.duration}. None has finished in under six days, so articles naming winners and losers in the first few days are describing an unfinished change. Spam updates vary more, from under a day to 29 days.
                    </BlogText>

                    <BlogHeader id="dataset">Every confirmed Google update since 2021</BlogHeader>
                    <BlogText>
                        Google has confirmed {UPDATE_STATS.total} ranking updates since {REGISTER_START}, not counting two ranking issues, which are faults it later fixed. The names, dates and rollout times are Google&apos;s. Its dashboard history starts in {REGISTER_START}, so earlier updates aren&apos;t here. We last checked the list on {REGISTER_UPDATED}.
                    </BlogText>
                    <div className="my-8 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: every confirmed Google update since 2021">
                            <table className="w-full min-w-[34rem] border-collapse text-sm">
                                <caption className="sr-only">
                                    Confirmed Google Search ranking updates from {REGISTER_START} onward, with rollout start dates and durations, as recorded on the Google Search Status Dashboard.
                                </caption>
                                <thead>
                                    <tr className="bg-stone-100 text-left">
                                        <th scope="col" className="px-4 py-3 font-bold text-charcoal">Update</th>
                                        <th scope="col" className="px-4 py-3 font-bold text-charcoal">Type</th>
                                        <th scope="col" className="px-4 py-3 font-bold text-charcoal whitespace-nowrap">Started</th>
                                        <th scope="col" className="px-4 py-3 font-bold text-charcoal whitespace-nowrap">Rollout</th>
                                    </tr>
                                </thead>
                                {years.map(year => (
                                    <tbody key={year}>
                                        <tr>
                                            <th scope="rowgroup" colSpan={4} className="bg-stone-50 px-4 py-2 text-left font-bold text-charcoal">
                                                {year}
                                            </th>
                                        </tr>
                                        {updatesByYear[year].map(u => (
                                            <tr key={`${u.name}-${u.start}`} className="border-t border-stone-200 align-top">
                                                <th scope="row" className="row-head px-4 py-3 text-stone-800 font-normal">{u.name}</th>
                                                <td className="px-4 py-3">
                                                    <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${KIND_CLASS[u.kind] ?? "bg-stone-100 text-stone-600"}`}>
                                                        {KIND_LABEL[u.kind]}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 text-stone-600 whitespace-nowrap">{formatStart(u.start)}</td>
                                                <td className="px-4 py-3 text-stone-600 whitespace-nowrap">{u.duration}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                ))}
                            </table>
                        </div>

                    <BlogHeader>How to keep track from now on</BlogHeader>
                    <BlogText>
                        Check the dashboard once a week, or when traffic moves. Add a note to your Search Console chart each time you release something big; <a href="https://support.google.com/webmasters/answer/16530728" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Google explains how</a>. A year later, that note is often what tells you whether the update or your own change came first.
                    </BlogText>
                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <h2 className="mb-3 font-serif text-3xl">Not sure if it was Google or your site?</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            Bring the date of the drop, a list of recent changes to your site and your Search Console to a 15-minute call. We&apos;ll look at the dates, the pages that dropped and
                            what changed on your site, and tell you what the evidence can and can&apos;t show.
                        </p>
                        <CalModalButton className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
                            Book a 15-minute review <ArrowRight className="h-4 w-4" />
                        </CalModalButton>
                    </section>

                    {updateFAQs.length > 0 && <BlogFaq faqs={updateFAQs} />}

                    <TopicUpLink postId="google-algorithm-updates" />

                    <RelatedPosts currentPostId="google-algorithm-updates" />
                </article>
            </main>
        </>
    );
}
