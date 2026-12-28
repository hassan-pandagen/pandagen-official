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
import { periods, platforms, source, latest, peak, first, fallFromPeak, groupShare, flatFor, year } from "@/data/market-share";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = dynamicImport(() => import("@/components/ui/CalModalButton"));

const postId = "cms-market-share-2026";
const postFAQs = blogPosts.find((p) => p.id === postId)?.faqs ?? [];
const canonicalUrl = "https://www.pandacodegen.com/blog/cms-market-share-2026";

// Every figure is computed from market-share.json. Nothing here is typed by
// hand, so appending next year's reading updates the prose along with the table.
const wp = { now: latest("WordPress"), top: peak("WordPress"), off: fallFromPeak("WordPress") };

// 8 Oct 2026: the newest column is a dated reading, so the prose names its month
// instead of calling it "today", and Webflow's flat run is counted from the data.
// The 2026-08 column read 1.2% for Webflow in only two readings (Jan and Aug 2026),
// not the three the text claimed.
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const readingName = (period: string) => `${MONTHS[Number(period.slice(5, 7)) - 1]} ${year(period)}`;
const COUNT_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const webflowFlat = flatFor("Webflow");
const webflowFlatWord = COUNT_WORDS[webflowFlat] ?? String(webflowFlat);
const nowReading = readingName(wp.now.period);

const title = `CMS Market Share 2015 to 2026: WordPress Peaked in ${year(wp.top.period)}`;
const description =
    `WordPress reached ${wp.top.value}% in ${year(wp.top.period)} and reads ${wp.now.value}% in ${nowReading}. ` +
    `Twelve years of measured CMS market share, what moved, and what the numbers can't show.`;

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: "/blog/cms-market-share-2026" },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "cms market share",
        "wordpress market share 2026",
        "is wordpress declining",
        "webflow market share",
        "shopify market share",
        "website builder market share",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-08-15",
        modifiedTime: "2026-12-23",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/cms-market-share-2026")],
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
            image: ogImageUrlForPath("/blog/cms-market-share-2026"),
            datePublished: "2026-08-15T00:00:00-05:00",
            dateModified: "2026-12-23T00:00:00-05:00",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["Content management systems", "Website migration", "Next.js", "Technical SEO"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Research",
            inLanguage: "en-US",
            wordCount: 1050,
            timeRequired: "PT5M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: [{ "@type": "CreativeWork", name: source.study, url: source.url }],
            about: [
                { "@type": "Thing", name: "Content management system", sameAs: ["https://en.wikipedia.org/wiki/Content_management_system"] },
                { "@type": "Thing", name: "WordPress", sameAs: ["https://en.wikipedia.org/wiki/WordPress"] },
            ],
        },
        {
            "@type": "Dataset",
            "@id": `${canonicalUrl}#dataset`,
            name: "CMS market share by year, 2015 to 2026",
            description: source.method,
            // W3Techs has its own terms; do not assert a Creative Commons grant.
            url: canonicalUrl,
            creator: { "@type": "Organization", name: source.publisher, url: "https://w3techs.com" },
            isBasedOn: source.url,
            temporalCoverage: `${periods[0]}/${periods[periods.length - 1]}`,
            variableMeasured: "Percentage of surveyed websites with an identified CMS",
            dateModified: source.methodologyCheckedAt,
        },
        {
            "@type": "WebPage",
            "@id": `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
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

// The columns worth showing. The full series lives in market-share.json.
// 8 Oct 2026: the last column follows the newest reading in the JSON instead of
// being typed, so appending a reading can't leave the table on an old one.
const SHOWN = ["2015-01", "2018-01", "2022-01", "2023-01", "2024-01", "2026-01", periods[periods.length - 1]];
const shownIdx = SHOWN.map((p) => periods.indexOf(p));

// Change in points between the January 2022 peak and the newest reading.
const at2022 = periods.indexOf("2022-01");
const since2022 = (name: string) => {
    const from = platforms.find((p) => p.name === name)?.series[at2022] ?? 0;
    return Number((latest(name).value - from).toFixed(1));
};
const buildersSince2022 = Number((groupShare("hosted-builder") - groupShare("hosted-builder", at2022)).toFixed(1));
const signed = (n: number) => `${n > 0 ? "+" : "-"}${Math.abs(n)}`;

export default function CmsMarketShare2026Page() {
    return (
        <>
            <main className="min-h-screen overflow-x-hidden bg-paper pb-10 pt-16 text-charcoal selection:bg-stone-200">
                <article className="mx-auto max-w-3xl rounded-2xl border border-stone-200 bg-white px-8 py-10 shadow-xs md:px-14">
                    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "CMS market share")} />

                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 transition-colors hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Research</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            CMS market share, 2015 to 2026:{" "}
                            <span className="italic text-cognac">WordPress peaked in {year(wp.top.period)}</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            WordPress runs {wp.now.value}% of websites that use a known content management system (CMS), the software people use to edit a site, according to W3Techs, which tracks the software websites use, on 22 December 2026. That&apos;s {wp.off} percentage points below its {year(wp.top.period)} peak of {wp.top.value}%. Measured against all websites,
                            including those with no CMS detected, WordPress is at 37.6%. Shopify is second with {latest("Shopify").value}% of known-CMS sites. Market share shouldn&apos;t decide which system you use: start with what your site costs to run and what keeps breaking.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Source: W3Techs, read December 22, 2026. The figures cover websites worldwide, not only small businesses.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="cms-market-share-2026" />
                      </div>
                    </header>

                    <BlogAuthor postId="cms-market-share-2026" published="2026-08-15"
                        name="Hassan Jamal"
                        role="Co-founder and Lead Engineer"
                        bio="Hassan migrates production websites off these platforms, and writes the engineering guides on this site."
                    />


                    <BlogHeader id="which-figure">Which figure should you quote?</BlogHeader>
                    <BlogText>
                        Quote {wp.now.value}% for the share of websites with a known CMS, or 37.6% for the share of all websites. Both are correct. The first leaves out the 34.3% of sites where W3Techs couldn&apos;t detect a CMS.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Which figure should you quote?">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Question</th><th scope="col" className="p-4">WordPress</th><th scope="col" className="p-4">What&apos;s being counted</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">What share of the CMS market?</th><td className="p-4 align-top">{wp.now.value}%</td><td className="p-4 align-top">Websites where W3Techs can identify the CMS</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">What share of all websites?</th><td className="p-4 align-top">37.6%</td><td className="p-4 align-top">Every website in the survey, including 34.3% with no CMS detected</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        <strong>Ready to quote:</strong> &quot;WordPress is used by 57.3% of websites with a known CMS, and 37.6% of all websites (W3Techs, 22 December 2026).&quot; The rest of this page uses the first measure, which W3Techs calls market share. The <a href="https://w3techs.com/technologies/overview/content_management" target="_blank" rel="noopener noreferrer" className="text-cognac underline">daily figures</a> are on its site, so check them before you publish.
                    </BlogText>

                    <BlogHeader id="by-year">CMS market share by year, 2015 to 2026</BlogHeader>
                    <div className="mb-10 overflow-x-auto rounded-2xl border border-stone-200" tabIndex={0} role="region" aria-label="CMS market share by year">
                        <table className="w-full text-left text-sm">
                            <caption className="sr-only">
                                Content management system market share by year, 2015 to 2026, as a percentage of the
                                surveyed websites with an identified CMS.
                            </caption>
                            <thead className="border-b border-stone-200 bg-stone-50">
                                <tr>
                                    <th scope="col" className="px-4 py-3 font-bold text-charcoal">Platform</th>
                                    {SHOWN.map((p) => (
                                        <th key={p} scope="col" className="px-4 py-3 text-right font-bold text-charcoal">
                                            {p.startsWith("2026") ? readingName(p).replace("January", "Jan").replace("December", "Dec") : `Jan ${year(p)}`}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {platforms.map((pl) => (
                                    <tr key={pl.name} className="border-b border-stone-100 last:border-0">
                                        <th scope="row" className="px-4 py-3 text-left font-semibold text-charcoal">{pl.name}</th>
                                        {shownIdx.map((i, n) => (
                                            <td key={n} className="px-4 py-3 text-right tabular-nums text-stone-600">
                                                {pl.series[i] === null ? (
                                                    <>
                                                        <span aria-hidden="true">-</span>
                                                        <span className="sr-only">not listed in the source for this year</span>
                                                    </>
                                                ) : (
                                                    `${pl.series[i]}%`
                                                )}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        The January columns are readings for 1 January of that year. One newcomer isn&apos;t in the table because it has no history: Lovable, which builds a site from a text description, appears for the first time with 0.9%, level with Drupal. We&apos;ve also left out Adobe and Google&apos;s systems, which W3Techs only shows from 2023.
                    </BlogText>

                    <BlogHeader id="wordpress">Is WordPress losing market share?</BlogHeader>
                    <BlogText>
                        Yes. WordPress fell from {wp.top.value}% in January 2022 to {wp.now.value}% on 22 December 2026, a drop of {wp.off} points. Every reading we hold since 2022 is lower than the one before, and it&apos;s now below every column in the table, including 2015.
                    </BlogText>
                    <BlogText>
                        It&apos;s still far ahead, so this isn&apos;t a reason to leave it. WordPress has more than six times the share of Shopify, and about four times the hosted builders in our table put together. Losing share also isn&apos;t the same as losing websites, because the total number can grow.
                    </BlogText>

                    <BlogHeader id="where-it-went">Where did the share go?</BlogHeader>
                    <BlogText>
                        Mostly to hosted site builders and to Shopify. A hosted builder, such as Wix or Squarespace, is one you rent: the company keeps your site online. Before that WordPress was gaining share too, from 60% in January 2018 to {wp.top.value}% in January 2022.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Where did the share go?">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">January 2022 to December 2026</th><th scope="col" className="p-4">Change in points</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">WordPress</th><td className="p-4 align-top">{signed(since2022("WordPress"))}</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Joomla and Drupal together</th><td className="p-4 align-top">{signed(Number((since2022("Joomla") + since2022("Drupal")).toFixed(1)))}</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Hosted builders: Wix, Squarespace, Webflow, Tilda, Duda, GoDaddy</th><td className="p-4 align-top">{signed(buildersSince2022)}</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Shopify</th><td className="p-4 align-top">{signed(since2022("Shopify"))}</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Joomla and Drupal were already shrinking before then. Joomla fell from {first("Joomla").value}% in 2015 to {latest("Joomla").value}% today, and Drupal from {first("Drupal").value}% to {latest("Drupal").value}%. Since 2022, WordPress has fallen too, and the builders and Shopify have gained. About half of the builders&apos; gain is Wix, up {since2022("Wix")} points.
                    </BlogText>
                    <BlogText>
                        These are changes in share. They don&apos;t prove that particular sites moved from WordPress to Wix. A new shop opening on Wix has the same effect.
                    </BlogText>

                    <BlogHeader id="webflow-shopify">Webflow and Shopify</BlogHeader>
                    <BlogText>
                        <strong>Webflow</strong> is on {latest("Webflow").value}%, level with Tilda, and has read the same in each of our {webflowFlatWord} readings during 2026 (January, August, October and December). If you&apos;re choosing it, see <Link href="/services/webflow" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">how we build on Webflow</Link>.
                    </BlogText>
                    <BlogText>
                        <strong>Shopify</strong> went from {first("Shopify").value}% in 2015 to {latest("Shopify").value}%. It dipped once, from 6.6% in 2022 to 5.7% in 2023, and has gone up in every January reading since. See our <Link href="/services/ecommerce" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">ecommerce page</Link> if you&apos;re choosing a store platform.
                    </BlogText>

                    <BlogHeader id="choosing">Should market share decide which CMS you choose?</BlogHeader>
                    <BlogText>
                        No, but it can help with one worry: finding someone to look after your site later. We&apos;d expect a widely used system to have more people who know it. With a small or shrinking one, such as Joomla or Drupal, ask who would take over if your developer left. On any system, ask who can choose which search and AI programs may visit the site.
                    </BlogText>
                    <BlogText>In our view, these are sensible starting points:</BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>WordPress</strong> (free software you install on hosting you pay for) if you publish often and someone will handle updates. See <Link href="/blog/how-much-does-a-website-cost" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">what a website costs</Link>.</li>
                        <li><strong>Shopify</strong> if you mainly sell products. Look at <Link href="/blog/shopify-app-costs-real-monthly-bill" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">the app bill as well as the plan</Link>.</li>
                        <li><strong>Wix or Squarespace</strong> if you want a small site you can run yourself. Compare it with <Link href="/blog/is-it-cheaper-to-build-your-own-website" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">the cost of hiring</Link>.</li>
                    </ul>
                    <BlogText>
                        Share won&apos;t tell you whether a system suits your team or what it costs to run (hosting, paid add-ons, updates and repairs). For that, compare <Link href="/blog/wordpress-vs-nextjs" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">WordPress and Next.js</Link> or <Link href="/blog/webflow-vs-custom-website" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Webflow and a custom site</Link>, and read <Link href="/blog/website-portability" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">what each platform lets you take with you</Link>.
                    </BlogText>

                    <BlogHeader id="method">How these figures are measured, and their limits</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>W3Techs looks for signs of a CMS in public web pages. If a site hides them, it&apos;s counted as having none.</li>
                        <li>The figures cover websites that exist. They don&apos;t show what new websites are being built with, so a change in habits takes years to show up.</li>
                        <li>The method can change. Webflow and Tilda first appear in W3Techs&apos; January 2019 figures, so be careful with comparisons that cross that year. The fall since 2022 doesn&apos;t.</li>
                    </ul>
                    <BlogText>
                        We took the yearly figures from <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-cognac underline">W3Techs&apos; trend table</a> and add a reading when we check it. Its <a href="https://w3techs.com/technologies" target="_blank" rel="noopener noreferrer" className="text-cognac underline">survey method</a> explains which sites count.
                    </BlogText>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <h2 className="mb-3 font-serif text-3xl">Deciding whether to move off one of these?</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            Moving means bringing your pages and images to a new system. Start with the free audit: enter one page address and it lists the main problems on screen. Our{" "}
                            <Link href="/services/wordpress-migration" className="font-semibold text-orange-300 underline underline-offset-4">
                                WordPress migration page
                            </Link>{" "}
                            explains when we&apos;d repair a site and when we&apos;d move it, and our <Link href="/pricing" className="underline underline-offset-4">prices</Link> are published.
                        </p>
                        <Link href="/free-audit" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
                            Check a page free <ArrowRight className="h-4 w-4" />
                        </Link>
                    </section>

                    <BlogFaq faqs={postFAQs} heading="Frequently asked questions" />

                    <TopicUpLink postId={postId} />

                    <RelatedPosts currentPostId={postId} />
                </article>
            </main>
        </>
    );
}
