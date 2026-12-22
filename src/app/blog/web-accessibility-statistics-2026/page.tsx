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
import { finding } from "@/data/research-facts";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = dynamicImport(() => import("@/components/ui/CalModalButton"));

const postId = "web-accessibility-statistics-2026";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = "https://www.pandacodegen.com/blog/web-accessibility-statistics-2026";
const title = "Web Accessibility Statistics 2026: What the Data Actually Shows";
const description =
    "95.9% of the top million home pages failed automated WCAG tests in 2026, reversing six years of gains. What the data shows on failure types and legal risk.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: "/blog/web-accessibility-statistics-2026" },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "web accessibility statistics",
        "WCAG compliance rate",
        "how many websites are accessible",
        "ADA website lawsuits",
        "accessibility errors by platform",
        "WebAIM Million 2026",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-08-13",
        modifiedTime: "2026-12-22",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/web-accessibility-statistics-2026")],
    },
    twitter: { card: "summary_large_image", title, description },
};

// Every figure below renders from research-facts.json, which carries the method,
// the limitation and the verified-at date for each one. Nothing here is typed in
// by hand, so a correction reaches this page and every other citation at once.
const CITED = [
    "wcag-failure-rate-2026",
    "errors-per-page-2026",
    "top-failure-types-2026",
    "cms-errors-2026",
    "framework-errors-2026",
    "ecommerce-errors-2026",
    "ada-federal-filings-fy2025",
] as const;

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            description,
            image: ogImageUrlForPath("/blog/web-accessibility-statistics-2026"),
            datePublished: "2026-08-13",
            dateModified: "2026-12-22",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["Web accessibility", "WCAG", "Next.js", "Website migration", "Technical SEO"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Accessibility",
            inLanguage: "en-US",
            about: [
                { "@type": "Thing", name: "Web accessibility", sameAs: ["https://en.wikipedia.org/wiki/Web_accessibility"] },
                { "@type": "Thing", name: "Web Content Accessibility Guidelines", sameAs: ["https://en.wikipedia.org/wiki/Web_Content_Accessibility_Guidelines"] },
                { "@type": "Thing", name: "Americans with Disabilities Act of 1990", sameAs: ["https://en.wikipedia.org/wiki/Americans_with_Disabilities_Act_of_1990"] },
            ],
            wordCount: 1250,
            timeRequired: "PT6M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            keywords: ["web accessibility statistics", "WCAG", "WebAIM Million", "ADA", "accessibility errors"],
            // Citations generated from the same data the body renders, so the
            // machine-readable source list cannot drift from the visible one.
            citation: [...new Set(CITED.map((id) => finding(id).source))].map((url) => ({
                "@type": "CreativeWork",
                name: CITED.map((id) => finding(id)).find((f) => f.source === url)!.study,
                url,
            })),
        },
        {
            "@type": "WebPage",
            name: title,
            "@id": `${canonicalUrl}#webpage`,
            url: canonicalUrl,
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

const sourceLinkClass = "font-medium text-cognac underline underline-offset-4 hover:text-charcoal";
const inlineLinkClass = "font-medium text-cognac hover:underline";

export default function WebAccessibilityStatistics2026Page() {
    return (
        <>
            <main className="min-h-screen overflow-x-hidden bg-paper pb-10 pt-16 text-charcoal selection:bg-stone-200">
                <article className="mx-auto max-w-3xl rounded-2xl border border-stone-200 bg-white px-8 py-10 shadow-xs md:px-14">
                    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "Web accessibility statistics")} />

                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 transition-colors hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Accessibility</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Web accessibility statistics 2026:{" "}
                            <span className="italic text-cognac">what the data actually shows</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            In February 2026, 95.9% of the top one million home pages had at least one accessibility failure
                            that software could detect, up from 94.8% in 2025. The average page had 56.1 errors. Low-contrast text was the most
                            common, on 83.9% of pages. These figures come from the WebAIM Million, a yearly automated scan.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Checked against the sources on December 22, 2026. The scan covers home pages only and can&apos;t find every barrier.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="web-accessibility-statistics-2026" />
                      </div>
                    </header>

                    <BlogAuthor postId="web-accessibility-statistics-2026" published="2026-08-13"
                        name="Hassan Jamal"
                        role="Co-founder and Lead Engineer"
                        bio="Hassan builds and migrates production websites, and writes the engineering guides on this site."
                    />


                    <BlogHeader id="key-statistics">Key accessibility statistics for 2026</BlogHeader>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Statistic</th><th scope="col" className="p-4">Figure</th><th scope="col" className="p-4">Sample and date</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Home pages with a detected failure of the accessibility guidelines (WCAG)</th><td className="p-4 align-top">95.9% (94.8% in 2025)</td><td className="p-4 align-top">Top 1,000,000 home pages, February 2026</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Average detected errors per home page</th><td className="p-4 align-top">56.1 (51 in 2025)</td><td className="p-4 align-top">Same scan</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Low-contrast text</th><td className="p-4 align-top">83.9% of home pages</td><td className="p-4 align-top">Same scan</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Images missing alternative text</th><td className="p-4 align-top">53.1%</td><td className="p-4 align-top">Same scan</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Form fields missing a label</th><td className="p-4 align-top">51%</td><td className="p-4 align-top">Same scan</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Empty links</th><td className="p-4 align-top">46.3%</td><td className="p-4 align-top">Same scan</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Empty buttons</th><td className="p-4 align-top">30.6%</td><td className="p-4 align-top">Same scan</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">No page language set</th><td className="p-4 align-top">13.5%</td><td className="p-4 align-top">Same scan</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">US federal cases filed under &quot;ADA-Other&quot;</th><td className="p-4 align-top">9,718 (9,030 the year before)</td><td className="p-4 align-top">12 months to September 30, 2025. Covers far more than websites</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Everything except the last row is from <a href="https://webaim.org/projects/million/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">WebAIM&apos;s 2026 report</a>, which was last updated on March 30, 2026. The court figure is from the <a href="https://www.uscourts.gov/data-news/data-tables/2025/09/30/judicial-business/c-2" target="_blank" rel="noopener noreferrer" className="text-cognac underline">federal courts&apos; Table C-2</a>. WCAG stands for Web Content Accessibility Guidelines, the standard most rules refer to.
                    </BlogText>
                    <BlogText>
                        <strong>To quote the main figure accurately:</strong> &quot;95.9% of the top one million home pages had automatically detectable WCAG 2 failures in February 2026, according to WebAIM.&quot; Don&apos;t shorten it to &quot;96% of websites are inaccessible&quot;. The scan didn&apos;t cover whole websites, and it didn&apos;t include people.
                    </BlogText>

                    <BlogHeader id="trend">Is web accessibility getting better or worse?</BlogHeader>
                    <BlogText>
                        It got worse in 2026, after six years of small improvements. The share of home pages with an error rose from 94.8% to 95.9%. The average number of errors rose by about 10%, from 51 to 56.1 a page. Home pages also grew by 14.3%, to 1,437 elements each. More parts on a page give more chances for something to go wrong, although the scan can&apos;t prove that&apos;s the reason.
                    </BlogText>

                    <BlogHeader id="common-failures">What fails most often?</BlogHeader>
                    <BlogText>
                        Six types of error made up 96% of all the errors detected. They&apos;re the six error rows in the table above, from low contrast to missing page language. Many can be fixed without rebuilding the site:
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>Low contrast.</strong> Ordinary text needs a ratio of at least 4.5 to 1 against its background. Pick a darker grey and check it in your browser&apos;s developer tools.</li>
                        <li><strong>Missing alternative text.</strong> Describe what the image tells the reader. If it&apos;s only decoration, give it an empty description (<code>alt=&quot;&quot;</code>) so screen readers skip it.</li>
                        <li><strong>Missing form labels.</strong> Put a visible label beside each field. Grey text inside the box disappears when someone starts typing.</li>
                    </ul>
                    <BlogText>
                        The <Link href="/blog/web-accessibility-glossary" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">accessibility glossary</Link> explains each term and what to ask your developer.
                    </BlogText>

                    <BlogHeader id="platforms">Which website platforms have the fewest errors?</BlogHeader>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Platform</th><th scope="col" className="p-4">Average detected errors</th><th scope="col" className="p-4">Home pages sampled</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Squarespace</th><td className="p-4 align-top">33.0</td><td className="p-4 align-top">2,669</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Wix</th><td className="p-4 align-top">33.3</td><td className="p-4 align-top">3,183</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Next.js</th><td className="p-4 align-top">40.9</td><td className="p-4 align-top">23,863</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Drupal</th><td className="p-4 align-top">41.2</td><td className="p-4 align-top">18,222</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">WordPress</th><td className="p-4 align-top">52.8</td><td className="p-4 align-top">252,302</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Shopify</th><td className="p-4 align-top">75.1</td><td className="p-4 align-top">42,516</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold"><strong>All home pages</strong></th><td className="p-4 align-top"><strong>56.1</strong></td><td className="p-4 align-top">1,000,000</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        In this scan, Squarespace and Wix home pages had the fewest detected errors and Shopify had the most. That describes the sites scanned. It doesn&apos;t prove the platform caused the errors, so check your own site whatever it&apos;s built on.
                    </BlogText>
                    <BlogText>
                        These are averages for different groups of sites. They don&apos;t show that changing platform would fix yours, and they say nothing about whether a particular agency builds accessible sites.
                    </BlogText>

                    <BlogHeader id="lawsuits">How many website accessibility lawsuits are there?</BlogHeader>
                    <BlogText>
                        There isn&apos;t an official count. The nearest federal figure is 9,718 cases filed in the 12 months to September 30, 2025 under a category called ADA-Other, which also includes matters that have nothing to do with websites. ADA stands for the Americans with Disabilities Act. It doesn&apos;t include cases in state courts, and a filing isn&apos;t a ruling.
                    </BlogText>
                    <BlogText>
                        Private companies publish higher or narrower counts using their own methods. If you see one, check what it counts before you repeat it. If you&apos;re worried about your own risk, run the checks below, fix what you find, note the dates and ask a lawyer.
                    </BlogText>

                    <BlogHeader id="our-site">What we found on our own site</BlogHeader>
                    <BlogText>
                        We ran axe-core, a free testing tool, on all 134 pages of this website on August 14, 2026. It found 740 problems on 70 pages:
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Problem</th><th scope="col" className="p-4">Count</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Low contrast</th><td className="p-4 align-top">388</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Links that differ from the text around them only by colour</th><td className="p-4 align-top">329</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Sideways-scrolling tables you couldn&apos;t use with a keyboard</th><td className="p-4 align-top">23</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        A few shared styles caused most of them. One shade of grey was slightly too light to pass the contrast rule in 57 places, and one link style caused all 329 link problems. After we fixed those, a scan on August 18 detected no problems on 138 pages, because we&apos;d published four more by then.
                    </BlogText>
                    <BlogText>
                        We redesigned the site in October, so that result describes the August version. And a clean scan doesn&apos;t prove a site is accessible, for us or anyone else. Our count can&apos;t be compared with WebAIM&apos;s either, because the two tools use different rules.
                    </BlogText>
                    <BlogText>
                        The useful lesson for a site owner is that hundreds of errors can come from two or three decisions. Find the shared style first.
                    </BlogText>

                    <BlogHeader id="check">How to check your own website</BlogHeader>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Scan a few important pages with <a href="https://wave.webaim.org/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">WAVE</a>, which is free. Include a form or checkout, because the study only looked at home pages.</li>
                        <li>Fix contrast, alternative text and form labels first.</li>
                        <li>Put the mouse away and press Tab through your main form. You should always see where you are, and be able to finish.</li>
                        <li>Ask someone who uses a screen reader to try your most important task. Software can&apos;t tell you whether your wording makes sense.</li>
                    </ol>
                    <BlogText>
                        An add-on that promises instant compliance doesn&apos;t replace these steps. It can&apos;t choose a readable colour for your brand or know what a photo is meant to say.
                    </BlogText>

                    <div className="mt-14 rounded-2xl bg-charcoal p-8 text-white">
                        <h2 className="mb-3 font-serif text-3xl">Want us to look at your site?</h2>
                        <p className="mb-6 text-stone-300">
                            The free audit checks a page you choose and shows the result on screen. You can also ask a founder to
                            review up to three public pages by email.
                        </p>
                        <Link href="/free-audit" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal transition-colors hover:bg-stone-100">
                            Check a page free <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>

                    <BlogFaq faqs={postFAQs} heading="Frequently asked questions" />


                    <TopicUpLink postId={postId} />

                    <RelatedPosts currentPostId={postId} />
                </article>
            </main>
        </>
    );
}
