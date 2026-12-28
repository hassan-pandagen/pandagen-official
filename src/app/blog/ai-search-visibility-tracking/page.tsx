import BlogCoverFigure from "@/components/blog/BlogCoverFigure";

import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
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

const postId = "ai-search-visibility-tracking";
const postFAQs = blogPosts.find((p) => p.id === postId)?.faqs ?? [];
const canonicalUrl = "https://www.pandacodegen.com/blog/ai-search-visibility-tracking";
const title = "AI Visibility Tracking: What 77 Pages and 6,700 AI Impressions Showed";
const description =
    "Measure AI search visibility through citations, brand mentions, visits and enquiries, with a practical business checklist and our 77-page research example.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: "/blog/ai-search-visibility-tracking" },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "ai visibility tracking",
        "ai overview tracking",
        "ai search visibility",
        "how to measure ai search visibility",
        "search console generative ai report",
        "ai brand monitoring",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-08-28",
        modifiedTime: "2026-12-23",
        url: canonicalUrl,
        siteName: "PandaCodeGen",
        images: [ogImageForPath("/blog/ai-search-visibility-tracking")],
    },
    twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [ogImageUrlForPath("/blog/ai-search-visibility-tracking")],
    },
};

const schema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            description,
            datePublished: "2026-08-28",
            dateModified: "2026-12-23",
            author: { "@type": "Person", name: "Hassan Jamal", url: "https://www.pandacodegen.com/about/hassan" },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: canonicalUrl,
            image: ogImageUrlForPath("/blog/ai-search-visibility-tracking"),
            about: [
                { "@type": "Thing", name: "Answer engine optimization" },
                { "@type": "Thing", name: "Google Search Console" },
            ],
            citation: [
                {
                    "@type": "CreativeWork",
                    name: "Microsoft Bing: AI Performance definitions",
                    url: "https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/",
                },
                {
                    "@type": "CreativeWork",
                    name: "Microsoft Bing: Topics Portfolio and opportunity queries",
                    url: "https://blogs.bing.com/webmaster/2026/10/introducing-topics-portfolio-beta-in-ai-performance/",
                },
                {
                    "@type": "CreativeWork",
                    name: "Google: AI features and your website",
                    url: "https://developers.google.com/search/docs/appearance/ai-features",
                },
                {
                    "@type": "CreativeWork",
                    name: "Google: Search Console performance report, AI Overviews and AI Mode",
                    url: "https://support.google.com/webmasters/answer/7042828",
                },
                {
                    "@type": "CreativeWork",
                    name: "Google: FAQPage structured data",
                    url: "https://developers.google.com/search/docs/appearance/structured-data/faqpage",
                },
                {
                    "@type": "CreativeWork",
                    name: "Lily Ray: What We Can Learn from Evolving ChatGPT Fan-Out Queries",
                    url: "https://lilyraynyc.substack.com/p/what-we-can-learn-from-evolving-chatgpt",
                },
            ],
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
        {
            "@type": "WebPage",
            "@id": `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            inLanguage: "en-US",
        },
    ],
};

export default function AiSearchVisibilityTracking() {
    return (
        <main className="min-h-screen bg-cream">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            <article className="container mx-auto max-w-3xl px-6 pt-28 pb-20 md:pt-36">
                <Breadcrumb items={postCrumbs(postId, title)} />

                <div data-article-hero="split" data-article-hero-variant="nested">
                  <div data-article-hero-copy>
                <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-cognac">Research</p>
                <h1 className="mt-3 text-4xl font-bold leading-tight text-charcoal md:text-5xl">
                    AI visibility tracking: what 77 pages and 6,700 AI impressions showed
                </h1>

                <BlogAuthor name="Hassan Jamal" role="Lead Engineer" postId="ai-search-visibility-tracking" published="2026-08-28" readTime="7 min" />
                  </div>
                  <div data-article-hero-screen>
                <BlogCoverFigure id="ai-search-visibility-tracking" />
                  </div>
                </div>

                <p data-speakable="true" className="mt-6 text-lg leading-relaxed text-stone-700">AI visibility means whether assistants such as ChatGPT, Google AI Mode and Perplexity name, link to or recommend your business. To check it, ask them your customers&apos; questions yourself and write down what they say. That&apos;s free, and no free report will do it for you. Google and Microsoft can show when your pages were used as a source (a citation), but a link to your page doesn&apos;t mean the answer named or recommended you. This guide covers both, with figures from our own site.</p>

                <TopicUpLink postId={postId} />

                <div className="mt-10 space-y-6">

                    <BlogHeader id="check-this-week">Check it this week, free</BlogHeader>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Write down five questions a customer would ask before they&apos;ve heard of you. &quot;Who can move our WordPress site without breaking our class bookings?&quot; is better than &quot;best web agency&quot;.</li>
                        <li>Ask each one three times in ChatGPT, Google AI Mode and Perplexity, or the ones your customers use. Start a new chat each time, because answers change from one try to the next.</li>
                        <li>For every answer, note four things: were you named, was your site linked, was the description right (your service, location and price), and who else was named? If the assistant shows the searches it ran, copy those down too.</li>
                        <li>Save the date and the exact wording, and do the same again next month.</li>
                    </ol>
                    <BlogText>
                        With three assistants that gives you 45 answers and a simple count, such as &quot;named in 6 of 45&quot;. Call it your own test. If the three tries disagree, that&apos;s normal: treat a name that turns up once as a maybe and one that turns up every time as a yes. It isn&apos;t a market share, and it won&apos;t match what every customer sees.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Check it this week, free">
                        <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Date</th><th scope="col" className="p-4">Question</th><th scope="col" className="p-4">Assistant</th><th scope="col" className="p-4">Named?</th><th scope="col" className="p-4">Linked?</th><th scope="col" className="p-4">Correct?</th><th scope="col" className="p-4">Who else?</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">5 Jan</th><td className="p-4 align-top">Who can move our WordPress site...?</td><td className="p-4 align-top">ChatGPT, try 1</td><td className="p-4 align-top">No</td><td className="p-4 align-top">Yes</td><td className="p-4 align-top">n/a</td><td className="p-4 align-top">Two agencies</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        That one example row shows the result people miss: <strong>linked, but not named.</strong>
                    </BlogText>

                    <BlogHeader id="impression-vs-mention">What if AI links to you but doesn&apos;t name you?</BlogHeader>
                    <BlogText>
                        Your page helped to write the answer, and someone else may have got the recommendation. Three things to check:
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>Does the page say who you are and what you sell?</strong> A helpful guide with no mention of your service gives an assistant little reason to name you, in our view.</li>
                        <li><strong>Which sites does the answer rely on for names?</strong> They can be directories, review sites and &quot;best of&quot; lists. See whether you&apos;re on them, and ask the site to correct any wrong details.</li>
                        <li><strong>Is it the right question?</strong> Being a source for &quot;what is a redirect&quot; won&apos;t bring you customers. Look at the questions people ask when they&apos;re ready to buy, and add any useful wording from the searches you copied down.</li>
                    </ul>
                    <BlogText>
                        Change one thing, write down the date and test again after a few weeks. Nobody can promise that an assistant will mention you.
                    </BlogText>

                    <BlogHeader id="measure-ai-search-visibility">How can a business measure its AI search visibility?</BlogHeader>
                    <BlogText>
                        Track four things separately, once a month: links to your pages, mentions of your name, visits, and enquiries or sales. They answer different questions, so don&apos;t add them up.
                    </BlogText>
                    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Table: How can a business measure its AI search visibility?">
                        <table className="w-full border-collapse text-left text-sm">
                            <caption className="mb-3 text-left font-semibold">Four measures for a business AI visibility scorecard</caption>
                            <thead className="border-b-2 border-stone-300">
                                <tr><th scope="col" className="p-3">Measure</th><th scope="col" className="p-3">Where to check</th><th scope="col" className="p-3">What it answers</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200">
                                <tr><th scope="row" className="p-3">Citations and pages cited</th><td className="p-3">Bing Webmaster Tools: AI Performance</td><td className="p-3">Are supported AI experiences using our pages as sources?</td></tr>
                                <tr><th scope="row" className="p-3">Business mentions</th><td className="p-3">A saved set of buyer questions, tested in each assistant</td><td className="p-3">Does the answer name us, describe us correctly or recommend us?</td></tr>
                                <tr><th scope="row" className="p-3">Website visits</th><td className="p-3">Google Analytics: the Traffic acquisition report, which shows the site a visit came from</td><td className="p-3">Which identifiable AI referrals brought people to our website?</td></tr>
                                <tr><th scope="row" className="p-3">Enquiries, bookings and sales</th><td className="p-3">Actions you count, such as a form sent or a booking, checked against your own records</td><td className="p-3">Did those recorded visits lead to useful business results?</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Three terms are easy to mix up:
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>A <strong>mention</strong> is your business name in the answer.</li>
                        <li>A <strong>citation</strong> is a link to your page as a source.</li>
                        <li>An <strong>AI impression</strong> means Google showed your page in one of its AI features. It doesn&apos;t record what the answer said.</li>
                    </ul>

                    <BlogHeader id="free-tool">What do the free reports cover?</BlogHeader>
                    <BlogText>
                        Bing Webmaster Tools (Microsoft&apos;s free site report) shows citations in Copilot and Bing&apos;s AI summaries. Search Console (Google&apos;s free site report) counts AI Overviews and AI Mode, its chat-style search, inside your normal totals. Google Analytics shows visits from AI sites. None of them shows what the answer said about you.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: What do the free reports cover?">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Report</th><th scope="col" className="p-4">Covers</th><th scope="col" className="p-4">Doesn&apos;t tell you</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Bing Webmaster Tools, AI Performance</th><td className="p-4 align-top">Citations in Microsoft Copilot, Bing&apos;s AI summaries and some partners</td><td className="p-4 align-top">Whether you were named, or anything about ChatGPT or Google</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Google Search Console</th><td className="p-4 align-top">AI Overviews and AI Mode, counted inside your normal search totals. There&apos;s also a separate AI report, open to all websites since August 31, 2026</td><td className="p-4 align-top">What people asked, or what the answer said</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Google Analytics</th><td className="p-4 align-top">Visits that arrive from an AI site, when the visit says where it came from</td><td className="p-4 align-top">People who read the answer and didn&apos;t click</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        <a href="https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Microsoft</a> and <a href="https://developers.google.com/search/docs/appearance/ai-features" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Google</a> each describe what they count. Bing also shows &quot;Top Opportunity&quot; ranges, such as 51 to 100. That&apos;s an estimate for a search where other sites appear and yours doesn&apos;t, not your own count.
                    </BlogText>
                    <BlogText>
                        As we see it, a paid tracker mostly does the first section of this page for you: it asks the questions on a schedule, and asks more of them. Do it by hand for a month or two first. You&apos;ll know which questions matter before you pay.
                    </BlogText>

                    <BlogHeader id="our-research">What our own 77 pages showed</BlogHeader>
                    <BlogText>
                        One page held 54.1% of our site&apos;s AI impressions: 3,627 of 6,700. We exported Google&apos;s separate AI report on August 19, 2026, covering 77 pages from May 18 to August 13. This is one site in one line of work, so compare the pattern with yours, not the numbers.
                    </BlogText>
                    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Table: What our own 77 pages showed">
                        <table className="w-full border-collapse text-left text-sm">
                            <caption className="mb-3 text-left text-sm text-stone-500">
                                AI impressions by URL group. The top page alone produced more than half of the site&apos;s
                                AI impressions. Search Console Generative AI report for 18 May to 13 August 2026.
                            </caption>
                            <thead>
                                <tr className="border-b border-stone-300">
                                    <th scope="col" className="p-3 font-semibold text-charcoal">Group</th>
                                    <th scope="col" className="p-3 font-semibold text-charcoal">AI impressions</th>
                                    <th scope="col" className="p-3 font-semibold text-charcoal">Share</th>
                                </tr>
                            </thead>
                            <tbody className="text-stone-600">
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head p-3 font-normal">Top page</th><td className="p-3">3,627</td><td className="p-3">54.1%</td></tr>
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head p-3 font-normal">Pages 2 to 3</th><td className="p-3">774</td><td className="p-3">11.6%</td></tr>
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head p-3 font-normal">Pages 4 to 10</th><td className="p-3">1,411</td><td className="p-3">21.1%</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-normal">Remaining 67 pages</th><td className="p-3">888</td><td className="p-3">13.3%</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>One page had more than half of all AI impressions.</strong> Our <Link href="/blog/nextjs-hosting-zero-cost" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Next.js hosting guide</Link> took 3,627 of the 6,700.</li>
                        <li><strong>The 31 least-shown pages shared 1.2%.</strong> On this site, having more pages hadn&apos;t spread the visibility.</li>
                        <li><strong>It stayed that way.</strong> Ten days later, a second export over a slightly different period had 92 pages, and the top page&apos;s share was 57.8%.</li>
                    </ul>
                    <h3 className="mt-8 mb-3 text-xl font-bold text-charcoal">Some pages were seen by AI and almost never clicked</h3>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Some pages were seen by AI and almost never clicked">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Page</th><th scope="col" className="p-4">AI impressions</th><th scope="col" className="p-4">Ordinary clicks</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Webflow migration cost</th><td className="p-4 align-top">383</td><td className="p-4 align-top">1</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Top Next.js agencies</th><td className="p-4 align-top">207</td><td className="p-4 align-top">1</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Webflow true cost</th><td className="p-4 align-top">116</td><td className="p-4 align-top">0</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        In the normal report those pages look like failures. The AI report shows they were being used. Whether that&apos;s worth anything depends on what the answers said, which brings you back to asking the questions yourself.
                    </BlogText>
                    <BlogText>
                        Do this with your own site: export the AI report if you have it, sort by impressions and see how much your top page holds. If it&apos;s more than half, look after that page first.
                    </BlogText>

                    <BlogHeader id="citation-drop">Why would AI citations suddenly drop?</BlogHeader>
                    <BlogText>
                        Check the simple causes first: the wrong site selected, a filter, or a date range that isn&apos;t complete yet. Then check that the pages that used to be cited still load, are still in Google&apos;s and Bing&apos;s results and aren&apos;t blocking the search and AI programs that read them. If all of that is fine, wait for another full week before you change anything.
                    </BlogText>

                    <BlogHeader id="revenue">Did it bring any customers?</BlogHeader>
                    <BlogText>
                        These reports can&apos;t tell you. Citations and impressions don&apos;t show whether anyone became a customer. Compare visits from AI sites with your actual enquiries or orders, and ask new customers how they found you. We did that for one online store in <Link href="/blog/ai-referral-revenue-2026" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">AI referral revenue from March to August</Link>.
                    </BlogText>
                    <BlogText>
                        For a client example, A Step Above Medical&apos;s AI report showed 11 impressions on October 19, 2026 and 132 on November 4, after its new site went live. Those are two single days, so they don&apos;t show what caused the rise. The <Link href="/work/a-step-above-medical#search-visibility" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">project page</Link> has the screenshots.
                    </BlogText>
                    <BlogText>
                        If you&apos;d rather have it done for you, we test ten buyer questions, improve pages each month and report what changed, from $500 a month. No one can guarantee a mention. See our <Link href="/services/ai-seo" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">AI SEO service</Link>.
                    </BlogText>

                    <div className="mt-6 rounded-2xl border border-stone-300 bg-white p-7">
                        <h2 className="text-xl font-bold text-charcoal">Is AI search helping people find your business?</h2>
                        <p className="mt-3 text-stone-600">
                            Enter one page address and the free audit lists, on screen, how that page is set up for search and AI tools. You can also ask a founder to review up to three public pages by email.
                        </p>
                        <div className="mt-5">
                            <Link href="/free-audit" className="inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3 font-bold text-white hover:bg-stone-800">
                                Check a page free <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>

                    <BlogFaq faqs={postFAQs} />

                    <RelatedPosts currentPostId={postId} />

                    <div className="mt-12 flex items-center justify-between border-t border-stone-300 pt-6">
                        <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-cognac hover:underline">
                            <ArrowLeft className="h-4 w-4" /> All articles
                        </Link>
                        <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-cognac hover:underline">
                            Talk to the founders <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </article>

        </main>
    );
}
