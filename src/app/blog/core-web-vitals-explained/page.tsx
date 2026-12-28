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

const postId = "core-web-vitals-explained";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = "https://www.pandacodegen.com/blog/core-web-vitals-explained";
const title = "Core Web Vitals Explained: A 2026 Business Guide";
const description =
    "Understand LCP, INP, and CLS, the difference between field and lab data, and how to measure business impact without inventing ranking or revenue claims.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: "/blog/core-web-vitals-explained" },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "core web vitals explained",
        "core web vitals for business",
        "LCP INP CLS",
        "core web vitals thresholds",
        "field data vs lab data",
        "fix core web vitals",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-05-06",
        modifiedTime: "2026-12-23",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/core-web-vitals-explained")],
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
            image: ogImageUrlForPath("/blog/core-web-vitals-explained"),
            datePublished: "2026-05-06",
            dateModified: "2026-12-23",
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
            wordCount: 1150,
            timeRequired: "PT6M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            keywords: ["Core Web Vitals", "LCP", "INP", "CLS", "PageSpeed Insights"],
            citation: [
                {
                    "@type": "CreativeWork",
                    name: "Google Search Central: Understanding Core Web Vitals and Google search results",
                    url: "https://developers.google.com/search/docs/appearance/core-web-vitals",
                },
                {
                    "@type": "CreativeWork",
                    name: "web.dev: Web Vitals",
                    url: "https://web.dev/articles/vitals",
                },
            ],
        },
        {
            "@type": "WebPage",
            name: title,
            "@id": "https://www.pandacodegen.com/blog/core-web-vitals-explained#webpage",
            url: "https://www.pandacodegen.com/blog/core-web-vitals-explained",
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            breadcrumb: { "@id": "https://www.pandacodegen.com/blog/core-web-vitals-explained#breadcrumb" },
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


export default function CoreWebVitalsExplainedPage() {
    return (
        <>
            <main className="min-h-screen overflow-x-hidden bg-paper pb-10 pt-16 text-charcoal selection:bg-stone-200 selection:text-stone-900 md:pb-20 md:pt-32">
                <article className="mx-auto max-w-3xl rounded-2xl border border-stone-200 bg-white px-8 py-10 shadow-xs md:px-14">
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
                    />

                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "Core Web Vitals Explained")} />

                    <Link
                        href="/blog"
                        className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 transition-colors hover:text-charcoal"
                    >
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">SEO and performance</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Core Web Vitals Explained: A <span className="italic text-cognac">2026 Business Guide</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            Core Web Vitals are three Google measurements of how a page feels to real visitors: how fast the main content
                            appears (LCP), how quickly the page reacts (INP) and whether things jump around (CLS). Good means 2.5 seconds,
                            200 milliseconds (a fifth of a second) and 0.1. Google uses them in ranking, but a pass doesn&apos;t guarantee a better position. Fix the pages where people buy, book or get in touch first.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Checked December 23, 2026 against Google&apos;s own guidance.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="core-web-vitals-explained" />
                      </div>
                    </header>

                    <BlogAuthor
                        name="Hassan Jamal"
                        role="Co-founder and Lead Engineer"
                        bio="Hassan leads engineering at PandaCodeGen."
                        postId="core-web-vitals-explained" published="2026-05-06"
                        readTime="6 min read"
                    />


                    <BlogHeader id="start-here">Failed Core Web Vitals? Start here</BlogHeader>
                    <BlogText>
                        Find which of the three measurements is red or orange on mobile, fix one cause, then wait, because the report covers the last 28 days.
                    </BlogText>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Open <a href="https://pagespeed.web.dev/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">PageSpeed Insights</a>, enter the page address and read the top section, &quot;Discover what your real users are experiencing&quot;.</li>
                        <li>Check whether it says <strong>This URL</strong> or <strong>Origin</strong>. Origin means the result covers your whole site, not only this page, so the page you tested may not be the one with the problem.</li>
                        <li>See which of the three measurements is red or orange, on mobile first.</li>
                        <li>Use the table below to find the likely cause, and fix one thing.</li>
                        <li>Wait. The report covers the last 28 days, so old visits keep counting for weeks. <a href="#still-failing" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Already fixed it and still failing?</a></li>
                    </ol>
                    <BlogText>
                        If there&apos;s no real-visitor section, Google doesn&apos;t have enough Chrome visits to show for that page. That isn&apos;t a fail.
                    </BlogText>

                    <BlogHeader id="still-relevant">Should a small site worry about them?</BlogHeader>
                    <BlogText>
                        Only about the pages that bring in customers. A slow booking page can cost you customers whatever it does for Google. If those pages are already good, your week is better spent elsewhere, in our view.
                    </BlogText>
                    <BlogText>
                        We found no reliable figure for how much money better scores bring in. Compare your own enquiries or sales for a few weeks before and after a fix, and remember that ads, prices and seasons change too.
                    </BlogText>

                    <BlogHeader id="metrics">What do LCP, INP and CLS mean?</BlogHeader>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: What do LCP, INP and CLS mean?">
                        <table className="w-full min-w-[41rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Measurement</th><th scope="col" className="p-4">In plain words</th><th scope="col" className="p-4">Good</th><th scope="col" className="p-4">Poor</th><th scope="col" className="p-4">Common causes</th><th scope="col" className="p-4">First thing to try</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">LCP, Largest Contentful Paint</th><td className="p-4 align-top">How long until the biggest image or block of text appears</td><td className="p-4 align-top">2.5 seconds or less</td><td className="p-4 align-top">Over 4 seconds</td><td className="p-4 align-top">Slow hosting, a huge or late-loading main image, code that makes the page wait before it shows anything</td><td className="p-4 align-top">You: shrink the main image. Developer: make it load first</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">INP, Interaction to Next Paint</th><td className="p-4 align-top">How long the page takes to react when someone taps, clicks or types</td><td className="p-4 align-top">200 ms or less</td><td className="p-4 align-top">Over 500 ms</td><td className="p-4 align-top">Too much code: chat, tracking, popups, heavy themes</td><td className="p-4 align-top">You: remove apps and plugins (add-ons) you don&apos;t use. Developer: make the rest load later</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">CLS, Cumulative Layout Shift</th><td className="p-4 align-top">How much the page jumps while someone is using it</td><td className="p-4 align-top">0.1 or less</td><td className="p-4 align-top">Over 0.25</td><td className="p-4 align-top">Images with no set size, banners that push content down, text styles that arrive late</td><td className="p-4 align-top">You: remove banners that push the page down. Developer: set image sizes</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Anything between good and poor is marked &quot;needs improvement&quot;. To pass, at least 75% of visits must be good, counted separately for mobile and desktop. <a href="https://web.dev/articles/vitals" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Google explains the 75% rule here</a>. 
                    </BlogText>

                    <BlogHeader id="field-and-lab">Why do two tests give different answers?</BlogHeader>
                    <BlogText>
                        Because one comes from real visitors and the other is a lab test, which is one visit simulated by a tool. The top part of PageSpeed Insights uses real Chrome visitors, a data set Google calls the Chrome User Experience Report, or CrUX. The score out of 100 comes from Lighthouse, Google&apos;s testing tool, which loads the page once on a simulated slow phone.
                    </BlogText>
                    <BlogText>
                        Core Web Vitals use the real-visitor data. The score out of 100 doesn&apos;t count towards a pass.
                    </BlogText>
                    <h3 className="mt-8 mb-3 text-xl font-bold text-charcoal">How far apart can they be? We checked 26 stores</h3>
                    <BlogText>
                        Far apart. In December 2026 we tested the home pages of 42 live Shopify stores on the Dawn and Horizon themes, three times each on mobile. Google had real-visitor data for 26 of them, and 20 of those 26 missed the 2.5-second mark for main content in the lab but met it with real visitors.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: How far apart can they be? We checked 26 stores">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Main content within 2.5 seconds?</th><th scope="col" className="p-4">Stores</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Missed it in the lab test</th><td className="p-4 align-top">22 of 26</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Met it with real visitors</th><td className="p-4 align-top">24 of 26</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold"><strong>Missed it in the lab but met it with real visitors</strong></th><td className="p-4 align-top"><strong>20 of 26</strong></td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        The median (middle) result was 3.8 seconds in the lab and 1.4 seconds for real visitors. These are established stores on two Shopify themes, so your site may look different. In this test, an owner who only looked at the lab result could have paid to fix something customers didn&apos;t feel. Use real-visitor data to decide whether there&apos;s a problem, and the lab test to find its cause.
                    </BlogText>

                    <BlogHeader id="seo">Do Core Web Vitals affect SEO?</BlogHeader>
                    <BlogText>
                        Yes. Google says Core Web Vitals are <a href="https://developers.google.com/search/docs/appearance/page-experience" target="_blank" rel="noopener noreferrer" className="text-cognac underline">used by its ranking systems</a>. It also says good results don&apos;t guarantee a top position, and it hasn&apos;t said how much they count.
                    </BlogText>
                    <BlogText>
                        So fix poor results on pages that matter, then go back to improving the content. Google&apos;s guide says a good experience can help when lots of useful pages compete for the same search. It won&apos;t rescue a page that doesn&apos;t answer the question. To see where you stand, look up the sites that rank above you in Google&apos;s free <a href="https://cruxvis.withgoogle.com/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">CrUX Vis</a> tool. It shows real-visitor results for any site with enough Chrome visits. <Link href="/blog/how-website-speed-affects-seo" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">How website speed affects SEO</Link> goes further.
                    </BlogText>

                    <BlogHeader id="still-failing">You fixed it and it still fails. Why?</BlogHeader>
                    <BlogText>
                        Usually because the report covers the last 28 days, so older slow visits still count. If you&apos;ve waited that long, check the rest of this list.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: You fixed it and it still fails. Why?">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Check</th><th scope="col" className="p-4">What to do</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Has it been 28 days?</th><td className="p-4 align-top">Wait until the old visits have dropped out</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Is the result for the page or the whole site?</th><td className="p-4 align-top">If it&apos;s Origin, look for slower pages elsewhere</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Did you test on your own phone and Wi-Fi?</th><td className="p-4 align-top">Your visitors may have slower ones. Test on mobile data</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Is the cookie banner or chat still loading?</th><td className="p-4 align-top">Test as a first-time visitor in a private window</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Did you fix the right part?</th><td className="p-4 align-top">PageSpeed Insights names the image or text block it counted as the main content. Check that it changed</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Search Console&apos;s <a href="https://support.google.com/webmasters/answer/9205520" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Core Web Vitals report</a> (Search Console is Google&apos;s free tool that shows how your site does in search) groups similar pages together. One slow page layout can mark many pages as failing, so fix the layout once.
                    </BlogText>
                    <BlogText>
                        If nothing has moved after a full 28 days, run the lab test again on the same page. If the lab result improved and the real one didn&apos;t, look at what only real visitors get: ads, chat, cookie pop-ups and slower phones.
                    </BlogText>

                    <BlogHeader id="platform">Do you need a new website to pass?</BlogHeader>
                    <BlogText>
                        In our experience, usually not. Start with the main image, unused apps and plugins, and code from other companies such as chat and tracking. <Link href="/blog/how-to-speed-up-your-website" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">How to speed up your website</Link> gives the order we use, and there are separate guides for <Link href="/blog/how-to-fix-slow-wordpress" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">WordPress</Link>, <Link href="/blog/divi-theme-slow" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Divi</Link>, <Link href="/blog/woocommerce-too-slow" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">WooCommerce</Link>, <Link href="/blog/gohighlevel-website-speed" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">GoHighLevel</Link>, <Link href="/blog/shopify-store-speed-optimization" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Shopify</Link> and <Link href="/blog/wix-too-slow" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Wix</Link>.
                    </BlogText>
                    <BlogText>
                        A rebuild makes sense when the theme or platform won&apos;t let you remove what&apos;s slow, and you have other reasons to change as well. Our <Link href="/services/wordpress-migration" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">WordPress migration page</Link> explains how we decide.
                    </BlogText>

                    <div className="mt-14 rounded-2xl bg-charcoal p-8 text-white">
                        <h2 className="mb-3 font-serif text-3xl">Not sure what&apos;s slowing your page?</h2>
                        <p className="mb-6 text-stone-300">
                            Enter the address of the page that matters most. The free audit lists its main problems on screen. You can also ask a founder to review up to three public pages by email, and any paid fix gets a fixed price in writing first.
                        </p>
                        <Link href="/free-audit" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal transition-colors hover:bg-stone-100">
                            Check a page free <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>

                    {postFAQs.length > 0 && <BlogFaq faqs={postFAQs} />}
                    <TopicUpLink postId={postId} />

                    <RelatedPosts currentPostId={postId} />
                </article>
            </main>
        </>
    );
}
