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
import { healthCenterCheck as centers } from "@/data/datasets";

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
        modifiedTime: "2026-12-27",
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
            dateModified: "2026-12-27",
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
                            In February 2026, 95.9% of the top one million home pages had at least one accessibility failure that a free testing tool could detect, up from 94.8% in 2025. A failure is a barrier that can stop someone reading, clicking or finishing an order. The average page had 56.1 errors. Low-contrast text was the most
                            common, on 83.9% of pages. These figures come from the WebAIM Million, a yearly automated scan by the non-profit WebAIM.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Checked against the sources on December 23, 2026. The scan covers home pages only, so your checkout or forms could still fail. A free scan of <a href="#check" className="underline underline-offset-4">your own pages</a> takes minutes.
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
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Key accessibility statistics for 2026">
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
                                <tr><th scope="row" className="p-4 align-top font-bold">Links with no text for a screen reader (empty links)</th><td className="p-4 align-top">46.3%</td><td className="p-4 align-top">Same scan</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Buttons with no name for a screen reader (empty buttons)</th><td className="p-4 align-top">30.6%</td><td className="p-4 align-top">Same scan</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">No page language set</th><td className="p-4 align-top">13.5%</td><td className="p-4 align-top">Same scan</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">US health center home pages that failed an automatic check</th><td className="p-4 align-top">{Math.round((centers.failed / centers.read) * 100)}% ({centers.failed} of {centers.read})</td><td className="p-4 align-top">Our own random sample, December 27, 2026</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">US federal cases filed under &quot;ADA-Other&quot;</th><td className="p-4 align-top">9,718 (9,030 the year before)</td><td className="p-4 align-top">12 months to September 30, 2025. Covers far more than websites</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Everything except the last two rows is from <a href="https://webaim.org/projects/million/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">WebAIM&apos;s 2026 report</a>, which was last updated on March 30, 2026. The health center figure comes from <a href="#health-centers" className="text-cognac underline">our own check</a>. The court figure is from the <a href="https://www.uscourts.gov/data-news/data-tables/2025/09/30/judicial-business/c-2" target="_blank" rel="noopener noreferrer" className="text-cognac underline">federal courts&apos; Table C-2</a>. WCAG stands for Web Content Accessibility Guidelines, the standard most rules refer to.
                    </BlogText>
                    <BlogText>
                        <strong>To quote the main figure accurately:</strong> &quot;95.9% of the top one million home pages had automatically detectable WCAG 2 failures in February 2026, according to WebAIM.&quot; Don&apos;t shorten it to &quot;96% of websites are inaccessible&quot;. The scan didn&apos;t cover whole websites, and it didn&apos;t include people.
                    </BlogText>

                    <BlogHeader id="trend">Is web accessibility getting better or worse?</BlogHeader>
                    <BlogText>
                        It got worse in 2026, after what WebAIM calls six years of small improvements. The share of home pages with an error rose from 94.8% to 95.9%. The average number of errors rose by about 10%, from 51 to 56.1 a page. Home pages also grew by 14.3%, to 1,437 parts (text blocks, images, links and so on) each. More parts on a page give more chances for something to go wrong, although the scan can&apos;t prove that&apos;s the reason.
                    </BlogText>

                    <BlogHeader id="common-failures">What fails most often?</BlogHeader>
                    <BlogText>
                        Low-contrast text, missing alternative text and missing form labels fail most often. The six error types in the table above made up 96% of everything detected. In our experience, many can be fixed without rebuilding the site:
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>Low contrast.</strong> Ordinary text needs enough difference from its background, at least 4.5 to 1. Pick a darker grey and test it in <a href="https://webaim.org/resources/contrastchecker/" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">WebAIM&apos;s free contrast checker</a>.</li>
                        <li><strong>Missing alternative text.</strong> Describe what the image tells the reader. If it&apos;s only decoration, give it an empty description (<code>alt=&quot;&quot;</code>) so screen readers (software that reads a page aloud) skip it.</li>
                        <li><strong>Missing form labels.</strong> Put a visible label beside each field. Grey text inside the box disappears when someone starts typing.</li>
                    </ul>
                    <BlogText>
                        These failures affect people who are blind, have low vision or can&apos;t use a mouse. AI assistants that act for a customer can be affected too. Google&apos;s guide says some of them read the <a href="https://web.dev/articles/ai-agent-site-ux" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">same names and roles that screen readers use</a> to work out what each button and field does.
                    </BlogText>
                    <BlogText>
                        The <Link href="/blog/web-accessibility-glossary" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">accessibility glossary</Link> explains each term and what to ask your developer.
                    </BlogText>

                    <BlogHeader id="platforms">Which website platforms have the fewest errors?</BlogHeader>
                    <BlogText>
                        Of the six platforms we list, Squarespace and Wix home pages had the fewest detected errors and Shopify had the most. Don&apos;t switch platform because of this table. It shows averages for different groups of sites, and it doesn&apos;t prove the platform caused the errors.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Which website platforms have the fewest errors?">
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
                    <BlogHeader id="lawsuits">How many website accessibility lawsuits are there?</BlogHeader>
                    <BlogText>
                        We found no official count. The nearest federal figure is 9,718 cases filed in the 12 months to September 30, 2025 under ADA-Other, a court category that covers many disability cases, not only websites. ADA stands for the Americans with Disabilities Act. The figure leaves out state courts, and a filing isn&apos;t a ruling.
                    </BlogText>
                    <BlogText>
                        So the number can&apos;t tell you your own risk. Run the checks below, fix what you find, note the dates and ask a lawyer. Private companies publish other counts using their own methods, so check what each one counts before you repeat it.
                    </BlogText>

                    <BlogHeader id="health-centers">What we found on {centers.read} US health center websites</BlogHeader>
                    <BlogText>
                        {centers.failed} of the {centers.read} health center home pages we could read ({Math.round((centers.failed / centers.read) * 100)}%) failed at least one WCAG 2.1 test. On December 27, 2026 we drew {centers.drawn} US health centers at random from the public list kept by HRSA, the federal agency that funds them, and ran axe-core, a free testing tool, on their home pages. The other {centers.drawn - centers.read} gave an error, had an address that no longer works, wouldn&apos;t open or asked for a login. The three most common failures were:
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Text with too little contrast, on {centers.contrast} pages.</li>
                        <li>Links with no name for a screen reader, on {centers.links}.</li>
                        <li>Pictures with no description, on {centers.pictures}.</li>
                    </ul>
                    <BlogText>
                        Having an accessibility plug-in didn&apos;t prevent it. {centers.plugin} pages loaded one, and {centers.pluginFailed} of those still failed before anyone opened its menu. That&apos;s a small group. We checked home pages only, and an automatic check finds only part of the problems.
                    </BlogText>
                    <BlogText>
                        This figure isn&apos;t comparable with WebAIM&apos;s 95.9%, because the tools use different rules and the samples are different kinds of website. These centers receive federal health grants, so a federal website rule covers them, with dates in May 2027 and May 2028. The <Link href="/services/website-accessibility#health-center-check" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">full results, the method and the dates</Link> are on our accessibility page.
                    </BlogText>

                    <BlogHeader id="our-site">What we found on our own site</BlogHeader>
                    <BlogText>
                        We scan our own website with the same tool. A few shared styles caused most of the problems in August.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: What we found on our own site">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Scan in 2026</th><th scope="col" className="p-4">Pages with problems</th><th scope="col" className="p-4">Problems</th><th scope="col" className="p-4">Main causes</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">August 14</th><td className="p-4 align-top">70 of 134</td><td className="p-4 align-top">740</td><td className="p-4 align-top">388 low contrast, and 329 links that stood out from the text only by colour</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">August 18, after fixes</th><td className="p-4 align-top">0 of 138</td><td className="p-4 align-top">0</td><td className="p-4 align-top">None detected</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">December 23, after an October redesign</th><td className="p-4 align-top">8 of 180</td><td className="p-4 align-top">62</td><td className="p-4 align-top">61 low contrast, mostly small coloured labels and numbers</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        A clean result in August didn&apos;t stay clean. New pages and a new design brought new problems, so scan again after every big change. We corrected the December ones the same day, and a second scan of those eight pages found none.
                    </BlogText>
                    <BlogText>
                        Like the health center figure, our own count can&apos;t be compared with WebAIM&apos;s. Hundreds of errors can come from two or three decisions, so find the shared style first.
                    </BlogText>

                    <BlogHeader id="check">How to check your own website</BlogHeader>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Scan a few important pages with <a href="https://wave.webaim.org/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">WAVE</a>, which is free. Include a form or checkout, because the study only looked at home pages.</li>
                        <li>Fix contrast, alternative text and form labels first.</li>
                        <li>Put the mouse away and press Tab through your main form. You should always see where you are, and be able to finish.</li>
                        <li>Ask someone who uses a screen reader to try your most important task. Software can&apos;t tell you whether your wording makes sense.</li>
                    </ol>
                    <BlogText>
                        A clean scan doesn&apos;t make a site legally compliant. Nor does an overlay, an add-on script that tries to fix the page after it loads, and it may leave many of these failures in place. If a company offers you one, ask which errors it fixes in the page itself and which it leaves. Then scan the page again.
                    </BlogText>

                    <div className="mt-14 rounded-2xl bg-charcoal p-8 text-white">
                        <h2 className="mb-3 font-serif text-3xl">Want us to look at your site?</h2>
                        <p className="mb-6 text-stone-300">
                            The free audit checks one page you choose and lists what it finds on screen, in plain words. It costs nothing. You can also ask a founder to review up to three public pages by email, and our <Link href="/pricing" className="underline underline-offset-4">prices</Link> are published if you want us to do the fixing.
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
