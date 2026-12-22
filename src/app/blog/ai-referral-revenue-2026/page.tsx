import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogHighlight, BlogText } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import { asOf } from "@/data/spec-facts";
import { rows, aiRows, aiOrders, aiRevenue, totalOrders, totalRevenue, aiShareOfAll, siteAov, aov, row, usd, pct, chatgptVsGoogleAds, trueZeroes, provenance, window_, corroboration, monthly, monthlyAiAverage, monthlyAiRange, monthShare, studyReadOnLabel } from "@/data/ai-referral-facts";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = dynamicImport(() => import("@/components/ui/CalModalButton"));

const postId = "ai-referral-revenue-2026";
const postFAQs = blogPosts.find((p) => p.id === postId)?.faqs ?? [];
const canonicalUrl = "https://www.pandacodegen.com/blog/ai-referral-revenue-2026";

// 27 Oct 2026: the period is in the headline itself, because the ratio is specific to that window
// (Google Ads barely ran before August). A date further down the page is easy to miss.
const title = `ChatGPT Out-Earned Our Google Ads by ${chatgptVsGoogleAds}x, March to August 2026`;
const description =
    // 27 Oct 2026: an earlier rewrite attributed every recorded order to AI assistants. The AI share
    // is aiRevenue; totalRevenue is every recorded channel. Keep the two distinct in this sentence.
    `${usd(aiRevenue)} of ${usd(totalRevenue)} in recorded revenue at a founder-affiliated store ` +
    `was attributed to AI assistants from ${window_.label}.`;

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: "/blog/ai-referral-revenue-2026" },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "does chatgpt drive sales",
        "ai referral traffic",
        "chatgpt referral revenue",
        "ai search revenue data",
        "answer engine optimization results",
        "google ai overview traffic",
    ],
    openGraph: {
        title, description, type: "article",
        publishedTime: "2026-08-18", modifiedTime: "2026-12-22",
        authors: ["Hassan Jamal"], url: canonicalUrl,
        images: [ogImageForPath("/blog/ai-referral-revenue-2026")],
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
            image: ogImageUrlForPath("/blog/ai-referral-revenue-2026"),
            datePublished: "2026-08-18T00:00:00-05:00",
            dateModified: "2026-12-22T00:00:00-05:00",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["Answer engine optimization", "Attribution", "Next.js", "E-commerce"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Research",
            inLanguage: "en-US",
            wordCount: 1550,
            timeRequired: "PT7M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            about: [
                { "@type": "Thing", name: "ChatGPT", sameAs: ["https://en.wikipedia.org/wiki/ChatGPT"] },
                { "@type": "Thing", name: "Attribution (marketing)", sameAs: ["https://en.wikipedia.org/wiki/Attribution_(marketing)"] },
            ],
        },
        {
            "@type": "Dataset",
            "@id": `${canonicalUrl}#dataset`,
            name: `Revenue by acquisition source, ${window_.label}`,
            description: provenance.method,
            license: "https://creativecommons.org/licenses/by/4.0/",
            creator: { "@type": "Organization", name: "PandaCodeGen", url: "https://www.pandacodegen.com" },
            temporalCoverage: `${window_.from}/${window_.to}`,
            variableMeasured: "Orders and revenue in USD, by attributed acquisition source",
            measurementTechnique: provenance.method,
        },
        {
            "@type": "FAQPage",
            "@id": `${canonicalUrl}#faq`,
            mainEntity: postFAQs.map((faq) => ({
                "@type": "Question", name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
        },
    ],
};

export default function AiReferralRevenuePage() {
    const chatgpt = row("ChatGPT");
    const googleAds = row("Google Ad");

    return (
        <>
            <main className="min-h-screen overflow-x-hidden bg-paper pb-10 pt-16 text-charcoal selection:bg-stone-200">
                <article className="mx-auto max-w-3xl rounded-2xl border border-stone-200 bg-white px-8 py-10 shadow-xs md:px-14">
                    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "AI referral revenue")} />

                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 transition-colors hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Research</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            ChatGPT out-earned our Google Ads by{" "}
                            <span className="italic text-cognac">{chatgptVsGoogleAds}x</span>, March to August 2026
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            Yes, AI assistants can bring in real orders. Over {window_.label}, a store we operate
                            recorded {usd(chatgpt.revenueUsd)} from ChatGPT and {usd(googleAds.revenueUsd)} from Google Ads. All
                            AI assistants together brought {aiOrders} orders worth {usd(aiRevenue)}, or {aiShareOfAll} of
                            revenue. Normal Google search still earned far more, at {usd(row("Google").revenueUsd)}, and Google
                            Ads had only {googleAds.orders} orders, so the comparison rests on very few ad orders.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            {provenance.business} is {provenance.relationship.charAt(0).toLowerCase()}
                            {provenance.relationship.slice(1)} We publish the relationship because it changes how you
                            should read the numbers. The headline and tables use the figures read on {window_.verifiedAt}. Read again on 19 November 2026,
                            after some orders had their source corrected, the gap was 6.3 times instead of {chatgptVsGoogleAds}.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="ai-referral-revenue-2026" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="ai-referral-revenue-2026" published="2026-08-18" readTime="7 min" />


                    <BlogHeader id="track">How to track AI sales in your own business</BlogHeader>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Add &quot;How did you find us?&quot; to your enquiry or checkout form, with ChatGPT and other AI assistants as choices.</li>
                        <li>Save the answer on the order, next to the referring site your analytics recorded. The two won&apos;t always agree, and it helps to see both.</li>
                        <li>Review it after a quarter. One large order can swing a small channel by several points in a single month.</li>
                    </ol>
                    <BlogText>
                        You need the question because analytics alone misses people. Someone can read about you in ChatGPT, then search your name the next day, and your report will say Google. {provenance.business} records both the referring site and the customer&apos;s own answer, and the figures here use that combined record.
                    </BlogText>

                    <BlogHeader>Revenue by source, {window_.label}</BlogHeader>
                    <BlogText>
                        The ten largest entries, sorted by revenue, with everything else added up in one row. AI assistants
                        are highlighted.
                    </BlogText>
                    <div className="my-8 overflow-x-auto rounded-2xl border border-stone-200">
                        <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
                            <caption className="sr-only">
                                Orders and revenue by acquisition source, {window_.label}
                            </caption>
                            <thead className="bg-stone-100 text-charcoal">
                                <tr>
                                    <th scope="col" className="px-4 py-3 font-bold">Source</th>
                                    <th scope="col" className="px-4 py-3 text-right font-bold">Orders</th>
                                    <th scope="col" className="px-4 py-3 text-right font-bold">Revenue</th>
                                    <th scope="col" className="px-4 py-3 text-right font-bold">Share</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rows.slice(0, 10).map((r) => {
                                    const isAi = r.kind === "ai-assistant";
                                    return (
                                        <tr key={r.source} className={`border-t border-stone-200 ${isAi ? "bg-cognac/5" : ""}`}>
                                            <th scope="row" className={`px-4 py-2.5 font-medium ${isAi ? "text-cognac" : "text-charcoal"}`}>
                                                {r.source}
                                                {isAi && <span className="sr-only"> (AI assistant)</span>}
                                            </th>
                                            <td className="px-4 py-2.5 text-right tabular-nums text-stone-600">{r.orders}</td>
                                            <td className="px-4 py-2.5 text-right tabular-nums text-stone-600">{usd(r.revenueUsd)}</td>
                                            <td className="px-4 py-2.5 text-right tabular-nums text-stone-500">{pct(r.revenueUsd, totalRevenue)}</td>
                                        </tr>
                                    );
                                })}
                                <tr className="border-t border-stone-200">
                                    <th scope="row" className="px-4 py-2.5 font-medium text-charcoal">{rows.length - 10} other sources</th>
                                    <td className="px-4 py-2.5 text-right tabular-nums text-stone-600">{rows.slice(10).reduce((n, r) => n + r.orders, 0)}</td>
                                    <td className="px-4 py-2.5 text-right tabular-nums text-stone-600">{usd(rows.slice(10).reduce((n, r) => n + r.revenueUsd, 0))}</td>
                                    <td className="px-4 py-2.5 text-right tabular-nums text-stone-600">{pct(rows.slice(10).reduce((n, r) => n + r.revenueUsd, 0), totalRevenue)}</td>
                                </tr>
                                <tr className="border-t-2 border-stone-300 bg-stone-50 font-bold">
                                    <th scope="row" className="px-4 py-3 text-charcoal">Total</th>
                                    <td className="px-4 py-3 text-right tabular-nums text-charcoal">{totalOrders}</td>
                                    <td className="px-4 py-3 text-right tabular-nums text-charcoal">{usd(totalRevenue)}</td>
                                    <td className="px-4 py-3 text-right tabular-nums text-charcoal">100%</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        AI assistants&apos; share is {usd(aiRevenue)} divided by {usd(totalRevenue)}, which is {aiShareOfAll}. &quot;Other&quot; is four orders whose source wasn&apos;t classified. Both totals leave out Web Checkout (48 orders, $10,295.11), because the store treats it as a way to complete an order and not as a source of customers.
                    </BlogText>
                    {/* 19 Nov 2026: dated re-read note; the headline keeps the 18 Aug reading. */}
                    <BlogText>
                        Re-read on 19 November 2026, after the store started taking payment-link orders&apos; source from
                        the customer&apos;s earlier quote, chat or order: one order in this window (9 August, $114) moved
                        from Direct to Google Ads. On that reading Google Ads is 6 orders and $1,847.35, and ChatGPT
                        out-earned it by 6.3&times;.
                    </BlogText>

                    <BlogHeader>Month by month since the study</BlogHeader>
                    <BlogText>
                        <BlogHighlight>
                            From {monthly.averageLabel}, {provenance.business} averaged {usd(monthlyAiAverage)} a month in
                            revenue attributed to AI assistants.
                        </BlogHighlight>{" "}
                        Individual months ranged from {usd(monthlyAiRange.low)} to {usd(monthlyAiRange.high)}. There was no
                        advertising spend on those AI referrals; the website, content and maintenance work behind them still
                        took investment. Each order&apos;s source comes from the same two inputs as above: the site the visitor came from, and
                        the customer&apos;s answer to &ldquo;How did you find us?&rdquo;.
                    </BlogText>
                    <div className="my-8 overflow-x-auto rounded-2xl border border-stone-200">
                        <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
                            <caption className="sr-only">
                                Revenue attributed to AI assistants by month, as recorded on {monthly.recordedOnLabel}
                            </caption>
                            <thead className="bg-stone-100 text-charcoal">
                                <tr>
                                    <th scope="col" className="px-4 py-3 font-bold">Month</th>
                                    <th scope="col" className="px-4 py-3 text-right font-bold">AI orders</th>
                                    <th scope="col" className="px-4 py-3 text-right font-bold">AI revenue</th>
                                    <th scope="col" className="px-4 py-3 text-right font-bold">Share of all revenue</th>
                                </tr>
                            </thead>
                            <tbody>
                                {monthly.months.map((m) => (
                                    <tr key={m.month} className="border-t border-stone-200">
                                        <th scope="row" className="px-4 py-2.5 font-medium text-charcoal">{m.label}</th>
                                        <td className="px-4 py-2.5 text-right tabular-nums text-stone-600">{m.aiOrders}</td>
                                        <td className="px-4 py-2.5 text-right tabular-nums text-stone-600">{usd(m.aiRevenueUsd)}</td>
                                        <td className="px-4 py-2.5 text-right tabular-nums text-stone-500">{monthShare(m)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        These rows were read from the store&apos;s portal on {monthly.recordedOnLabel}, one calendar month at a
                        time. An order counts under the source recorded on that order, so a returning customer who came
                        back through an AI assistant counts as AI for that order. Read on that date, the portal shows{" "}
                        {usd(monthly.repullOfStudyWindow.aiRevenueUsd)} in AI-attributed revenue for{" "}
                        {monthly.repullOfStudyWindow.window}, against the {usd(aiRevenue)} read on {studyReadOnLabel} and
                        used above. Between readings, some orders&apos; recorded source changed: on 19 November 2026 the
                        store began taking payment-link orders&apos; source from the customer&apos;s earlier quote, chat or
                        order, and staff corrected a few sources by hand. We show both readings with their dates. The
                        monthly average uses the calendar-month figures recorded on {monthly.recordedOnLabel}.
                        September&apos;s total is $2,950 lower than on 27 October: two order amounts were corrected (one
                        from $2,540 to $120) and one order was refunded.
                    </BlogText>
                    <BlogText>
                        Separately, {monthly.googleAiImpressions.instrument.split(",")[0]} recorded about{" "}
                        {monthly.googleAiImpressions.impressionsApprox.toLocaleString("en-US")} impressions in Google&apos;s
                        AI Overviews and AI Mode from {monthly.googleAiImpressions.label}. An impression is a link shown in
                        an AI answer, not a visit or an order, and this window is later than the one reported above.
                    </BlogText>

                    <BlogText>
                        Not everything worked. {new Intl.ListFormat("en").format(trueZeroes)} each recorded no orders in the study window.
                    </BlogText>

                    <BlogHeader>What each AI assistant produced</BlogHeader>
                    <BlogText>
                        <BlogHighlight>ChatGPT did the volume, but it is not the whole picture.</BlogHighlight> Six
                        assistants appear separately, including Google AI Overview, which most analytics setups cannot
                        distinguish from ordinary Google organic traffic at all.
                    </BlogText>
                    <div className="my-8 overflow-x-auto rounded-2xl border border-stone-200">
                        <table className="w-full min-w-[30rem] border-collapse text-left text-sm">
                            <caption className="sr-only">Orders, revenue and average order value by AI assistant</caption>
                            <thead className="bg-stone-100 text-charcoal">
                                <tr>
                                    <th scope="col" className="px-4 py-3 font-bold">Assistant</th>
                                    <th scope="col" className="px-4 py-3 text-right font-bold">Orders</th>
                                    <th scope="col" className="px-4 py-3 text-right font-bold">Revenue</th>
                                    <th scope="col" className="px-4 py-3 text-right font-bold">Avg order</th>
                                </tr>
                            </thead>
                            <tbody>
                                {aiRows.map((r) => (
                                    <tr key={r.source} className="border-t border-stone-200">
                                        <th scope="row" className="px-4 py-2.5 font-medium text-charcoal">{r.source}</th>
                                        <td className="px-4 py-2.5 text-right tabular-nums text-stone-600">{r.orders}</td>
                                        <td className="px-4 py-2.5 text-right tabular-nums text-stone-600">{usd(r.revenueUsd)}</td>
                                        <td className="px-4 py-2.5 text-right tabular-nums text-stone-600">{usd(aov(r.source))}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        The average order across the whole store is {usd(siteAov)}. ChatGPT sits below that at{" "}
                        {usd(aov("ChatGPT"))}, so its orders are smaller on average. Claude sits well above it at{" "}
                        {usd(aov("Claude"))}. <BlogHighlight>That Claude figure rests on {row("Claude").orders} orders and proves nothing.</BlogHighlight>{" "}
                        It is here because leaving it out would be selective, not because four orders support a
                        conclusion. Treat it as a thing to watch, not a finding.
                    </BlogText>


                    <BlogHeader>Why customers find a store through ChatGPT</BlogHeader>
                    <BlogText>
                        One customer told the store how she found it. She had asked ChatGPT for <strong>patch companies with no or low minimums</strong>, and its name came up. We quote her without her name because she hasn&apos;t given permission to use it.
                    </BlogText>
                    <BlogText>
                        She searched for a condition, not a category. If your site never states your minimum order, turnaround time, materials or service area, an assistant has nothing to match with a question like hers. Writing those down plainly is a sensible first step. Our <Link href="/blog/aeo-playbook-built-into-every-website" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">AEO playbook</Link> covers the rest, and <Link href="/blog/agentic-browsing-pagespeed-score" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">agentic browsing</Link> explains what an assistant must be able to load.
                    </BlogText>

                    <BlogHeader>Are AI orders smaller?</BlogHeader>
                    <BlogText>
                        They were here. ChatGPT&apos;s average order was {usd(aov("ChatGPT"))}, against {usd(siteAov)} across the store. A study of 94 ecommerce brands by Visibility Labs points the same way: <a href="https://searchengineland.com/chatgpt-vs-non-branded-organic-search-conversions-470321" target="_blank" rel="noopener noreferrer" className="text-cognac underline">$204 for ChatGPT visitors against $238</a> for ordinary Google search visitors in 2025. Those visitors bought slightly more often, at 1.81% against 1.39%. The two compare against different things, so read them as pointing in the same direction and nothing more.
                    </BlogText>

                    <BlogHeader>Do visitors from AI tools convert better?</BlogHeader>
                    <BlogText>
                        It depends on the kind of business. Orbit Media looked at 97 B2B lead-generation sites and found
                        that{" "}
                        <a href="https://www.orbitmedia.com/blog/conversion-rates-ai-search/" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">
                            visitors from AI were about 3x more likely to become leads
                        </a>{" "}
                        than other organic traffic (checked {asOf("orbit-media-ai-lead-rate")}). Google still sent those sites about 100 times
                        more traffic than ChatGPT. Microsoft Clarity studied more than 1,200 publisher and news sites
                        and found that{" "}
                        <a href="https://clarity.microsoft.com/blog/ai-traffic-converts-at-3x-the-rate-of-other-channels-study/" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">
                            AI visitors signed up and subscribed at higher rates
                        </a>{" "}
                        than visitors from search, direct or social, though AI sent less than 1% of their traffic
                        (checked {asOf("clarity-ai-conversion")}). The biggest ecommerce study we found points the other way. Across 973
                        online stores,{" "}
                        <a href="https://www.bwl.uni-hamburg.de/en/ueber-die-fakultaet/aktuelles/2025/1106-chatgpt-und-e-commerce.html" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">
                            ChatGPT referrals converted worse than Google search
                        </a>{" "}
                        (checked {asOf("hamburg-chatgpt-ecommerce")}). Results differ by business type, so check your own numbers before you
                        move budget.
                    </BlogText>


                    <BlogHeader>What these numbers can&apos;t tell you</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>Whether your business will see the same.</strong> This is one store, in one trade, over one period. People ordering small runs of custom patches often search by condition, which suits an AI assistant.</li>
                        <li><strong>That AI beat search.</strong> It didn&apos;t. Google search brought {usd(row("Google").revenueUsd)} from {row("Google").orders} orders in the same window. The headline compares ChatGPT with paid ads only.</li>
                        <li><strong>How many AI visitors became customers.</strong> The store&apos;s enquiry and order records cover different periods, so we don&apos;t publish a rate.</li>
                        <li><strong>The exact source of every order.</strong> Someone who used ChatGPT and then Google might name either.</li>
                    </ul>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <h2 className="mb-3 font-serif text-3xl">Can your site tell you this?</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            Open your last ten orders or enquiries. If you can&apos;t see how each person found you, you probably need one form field and a place to store the answer. Our{" "}
                            <Link href="/services/custom-engineering" className="font-semibold text-orange-300 underline underline-offset-4">
                                custom engineering work
                            </Link>{" "}
                            builds the reporting layer that makes this visible, on the same stack this store runs on.
                        </p>
                        <CalModalButton className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
                            Book a 15-minute review <ArrowRight className="h-4 w-4" />
                        </CalModalButton>
                    </section>

                    <BlogFaq faqs={postFAQs} heading="Frequently asked questions" />

                    <BlogHeader>Method</BlogHeader>
                    <BlogText>
                        Source: {provenance.system}. Attribution: {provenance.method} Window: {window_.label}, read on{" "}
                        {window_.verifiedAt}. Relationship: {provenance.relationship} Corroborating instrument:{" "}
                        {corroboration.instrument}, {corroboration.window}.
                    </BlogText>
                    <BlogText>
                        The underlying figures live in a single data file in this site&apos;s repository, and every
                        percentage in the source and monthly tables is calculated from it, so the rows and totals match.
                    </BlogText>

                    <TopicUpLink postId={postId} />
                    <RelatedPosts currentPostId={postId} />
                </article>
            </main>
        </>
    );
}
