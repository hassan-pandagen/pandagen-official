import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CheckCircle2 } from "@/components/ui/EditorialIcons";
import Link from "next/link";
import Image from "next/image";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogHighlight, BlogList, BlogText } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import { datasetSchemas } from "@/data/datasets";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = dynamicImport(() => import("@/components/ui/CalModalButton"));

const postId = "elementor-kills-seo";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = "https://www.pandacodegen.com/blog/elementor-kills-seo";
const title = "Elementor SEO (2026): Does It Hurt Rankings, and What to Fix";
const description =
    "Elementor isn't bad for SEO by itself. The six checks to run, what we found on 30 live Elementor sites, and when to fix in place or rebuild.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: "/blog/elementor-kills-seo" },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "Elementor SEO",
        "is Elementor SEO friendly",
        "SEO with Elementor",
        "Elementor slow",
        "does Elementor hurt SEO",
        "Elementor Core Web Vitals",
        "Elementor PageSpeed",
        "Elementor performance",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-03-10",
        modifiedTime: "2026-12-18",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/elementor-kills-seo")],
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
            image: ogImageUrlForPath("/blog/elementor-kills-seo"),
            datePublished: "2026-03-10",
            dateModified: "2026-12-18",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["Technical SEO", "Search Console", "Structured data", "Website migration"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "WordPress",
            inLanguage: "en-US",
            about: [
                { "@type": "Thing", name: "Search engine optimization", sameAs: ["https://en.wikipedia.org/wiki/Search_engine_optimization"] },
                { "@type": "Thing", name: "Website migration", sameAs: ["https://en.wikipedia.org/wiki/Data_migration"] },
            ],
            timeRequired: "PT10M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: [
                {
                    "@type": "CreativeWork",
                    name: "Elementor: Improve performance features",
                    url: "https://elementor.com/help/what-are-performance-experiments/",
                },
                { "@type": "CreativeWork", name: "Yoast SEO plugin listing on WordPress.org", url: "https://wordpress.org/plugins/wordpress-seo/" },
                { "@type": "CreativeWork", name: "Rank Math SEO plugin listing on WordPress.org", url: "https://wordpress.org/plugins/seo-by-rank-math/" },
                // Google and web.dev documentation is verified before publication but is deliberately
                // not listed as a page source and not emitted here. Those claims are attributed in
                // prose instead. Do not reintroduce developers.google.com URLs into this array.
            ],
        },
        {
            "@type": "WebPage",
            name: title,
            "@id": "https://www.pandacodegen.com/blog/elementor-kills-seo#webpage",
            url: "https://www.pandacodegen.com/blog/elementor-kills-seo",
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            breadcrumb: { "@id": "https://www.pandacodegen.com/blog/elementor-kills-seo#breadcrumb" },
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
        ...datasetSchemas(postId),
    ],
};

const sourceLinkClass = "font-medium text-cognac underline underline-offset-4 hover:text-charcoal";

export default function ElementorSeoPage() {
    return (
        <>
            <main className="min-h-screen overflow-x-hidden bg-paper pb-10 pt-16 text-charcoal md:pb-20 md:pt-32">
                <article className="mx-auto max-w-3xl rounded-2xl border border-stone-200 bg-white px-8 py-10 shadow-xs md:px-14">
                    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "Elementor SEO")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">WordPress and SEO</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Does Elementor Hurt SEO? <span className="italic text-cognac">Test the Site, Not the Label</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            No, Elementor isn&apos;t bad for SEO by itself, and it carries no Google penalty. Elementor
                            SEO comes down to what your pages ship: the HTML Google receives, the heading structure, the
                            files each page loads and real-user Core Web Vitals. Check those on your own templates before
                            you optimize or migrate.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Reviewed December 18, 2026 against Elementor&apos;s help pages, the Yoast SEO and Rank Math plugin listings, and a scan of 30 live Elementor sites.
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-stone-600">
                            Disclosure: PandaCodeGen sells migrations off WordPress and page-builder sites, so we have
                            a commercial interest in the migrate side of this question. That is why the sections below
                            put optimizing in place ahead of rebuilding, and why the 30-site sample below is described
                            as examples, not an Elementor benchmark.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="elementor-kills-seo" />
                      </div>
                    </header>

                    <BlogAuthor
                        name="Hassan Jamal"
                        role="Co-founder and Lead Engineer"
                        postId="elementor-kills-seo" published="2026-03-10"
                        readTime="9 min read"
                        bio="Hassan leads measured WordPress performance diagnostics and search-sensitive migrations."
                    />

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">The short answer</h2>
                        <p className="mb-4 leading-relaxed text-stone-700">
                            Elementor SEO comes down to two jobs: check what Google receives from your own templates,
                            then decide what to change.
                        </p>
                        <BlogList
                            items={[
                                "Check the HTML your server sends: one H1 per page, no skipped heading levels, and the main text and links present before JavaScript runs.",
                                "Measure your own templates (element count, builder files, real-user Core Web Vitals) instead of trusting any platform-wide score.",
                                "Fix in place first: heading tags, your SEO plugin settings, Elementor's performance features and unused add-ons. Rebuild only if the important pages still fall short after measured fixes.",
                            ]}
                        />
                    </section>

                    <BlogHeader id="seo-friendly">Is Elementor SEO friendly?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Yes, it can be. Elementor builds its pages on the server, so headings and links reach Google
                            in the first HTML without running JavaScript: in our sample (18 December 2026), all 30 live
                            Elementor home pages sent both. Yoast SEO says it works inside Elementor&apos;s editor and Rank
                            Math lists a native Elementor integration, so titles, descriptions and schema are set the same
                            way as on any WordPress site. Whether a particular Elementor site is
                            good for SEO depends on what its templates ship, which is what the checks below test.
                        </BlogText>
                    </div>

                    <BlogHeader>Why &quot;Elementor kills SEO&quot; is the wrong diagnosis</BlogHeader>
                    <BlogText>
                        Search performance depends on whether Google can reach the page, render it, index it, work out what it is about, and rank a
                        useful page for a query. Elementor can affect the generated markup and frontend workload, but it
                        does not decide the content&apos;s relevance, backlinks, canonical choice, internal linking,
                        search demand, competition, or every plugin&apos;s behavior.
                    </BlogText>
                    <BlogText>
                        A single lab test can show what happened on one page under one profile. It cannot prove that all
                        Elementor pages ship the same bytes or lose a fixed number of positions. Traffic can also move
                        because content, links, seasonality, competitors or Google&apos;s systems changed at the same
                        time. Our{" "}
                        <Link href="/blog/wordpress-traffic-drop-speed" className={sourceLinkClass}>WordPress traffic drop diagnostic</Link>{" "}
                        works through those causes in order.
                    </BlogText>

                    <BlogHeader id="how-to">How do you do SEO with Elementor?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Pick your five most important pages (usually the homepage, a service or product page, a
                            landing page, a blog post and the contact or booking page) and run these six checks on each,
                            in this order. The first two are about what Google receives and cost nothing to fix.
                        </BlogText>
                    </div>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Elementor SEO checks">
                        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                            <caption className="sr-only">Elementor SEO checks, how to test each one and where to fix it</caption>
                            <thead className="bg-stone-100 text-charcoal">
                                <tr>
                                    <th scope="col" className="p-3 font-bold">Check</th>
                                    <th scope="col" className="p-3 font-bold">How to test it</th>
                                    <th scope="col" className="p-3 font-bold">Where to fix it</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-3 font-semibold">1. One H1, no skipped levels</th><td className="p-3">In Chrome DevTools, run document.querySelectorAll(&apos;h1,h2,h3,h4,h5,h6&apos;) and read the tags in order</td><td className="p-3">The HTML Tag setting on each Heading widget; restyle the size with CSS</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-semibold">2. Content in the first HTML</th><td className="p-3">View the page source (Ctrl+U) and search for a sentence and a link from the page</td><td className="p-3">Move text out of sliders, tabs or widgets that load it after the page opens</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-semibold">3. SEO plugin active in the editor</th><td className="p-3">Open the page in Elementor and look for your SEO plugin&apos;s panel</td><td className="p-3">Set the title, description and schema there or on the WordPress edit screen, page by page</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-semibold">4. Element count by template</th><td className="p-3">Run document.querySelectorAll(&apos;*&apos;).length on each template</td><td className="p-3">Flatten nested containers and drop wrapper widgets</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-semibold">5. Builder files on pages that don&apos;t use them</th><td className="p-3">Load a plain text page with the DevTools Network panel open</td><td className="p-3">Elementor&apos;s performance features; remove unused add-on packs</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-semibold">6. Elementor Pro version</th><td className="p-3">Plugins screen: 4.2.2 or later</td><td className="p-3">Update; 4.2.2 fixed a critical file upload flaw on 19 August 2026</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        After you change anything, compare the same pages in Search Console over the following weeks,
                        and keep a note of what changed when, so you can tell your fix apart from everything else
                        that moved. Metric definitions are in our{" "}
                        <Link href="/blog/core-web-vitals-explained" className={sourceLinkClass}>Core Web Vitals explainer</Link>.
                    </BlogText>

                    <BlogHeader id="sample">What we found on 30 live Elementor sites</BlogHeader>
                    {/* 18 Dec 2026: first-party scan. Raw rows and script: docs/research/datasets/elementor-live-sites-2026-12/. Sites by ID only. */}
                    <div data-speakable="true">
                        <BlogText>
                            In our sample (18 December 2026), only 9 of the 30 live Elementor home pages had a clean heading outline: one H1 and no skipped levels. Eight had no H1 at all, six had more than one, and 15 skipped a level somewhere. Speed varied more than structure: the median mobile score was 69, and 7 of the 29 sites that returned a score reached 90 or more.
                        </BlogText>
                    </div>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Elementor sample results">
                        <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                            <caption className="sr-only">Results from 30 live Elementor home pages, mobile, tested 18 December 2026</caption>
                            <thead className="bg-stone-100 text-charcoal">
                                <tr>
                                    <th scope="col" className="p-3 font-bold">What we measured</th>
                                    <th scope="col" className="p-3 font-bold">Result (30 home pages, 18 Dec 2026)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-3 font-semibold">Mobile performance score</th><td className="p-3">Median 69; 7 of 29 scored 90 or more, 4 scored under 50 (PageSpeed couldn&apos;t score one site because it couldn&apos;t measure its Speed Index)</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-semibold">Largest Contentful Paint (lab)</th><td className="p-3">Median 4.9 seconds; 6 of 30 at 2.5 seconds or faster</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-semibold">Total Blocking Time (lab)</th><td className="p-3">Median 114 ms</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-semibold">Cumulative Layout Shift (lab)</th><td className="p-3">Median 0.0015; 2 of 30 above 0.1</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-semibold">Page elements (DOM)</th><td className="p-3">Median 956; from 194 to 3,240</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-semibold">JavaScript transferred</th><td className="p-3">Median 715 KiB</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-semibold">Total page weight</th><td className="p-3">Median 3.5 MiB; from 0.2 MiB to 36.2 MiB</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-semibold">Headings in the HTML the server sends</th><td className="p-3">30 of 30</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-semibold">Links in the HTML the server sends</th><td className="p-3">30 of 30</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-semibold">Exactly one H1</th><td className="p-3">16 of 30 (8 had none, 6 had more than one)</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-semibold">Skipped a heading level at least once</th><td className="p-3">15 of 30</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-semibold">One H1 and no skipped levels</th><td className="p-3">9 of 30</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-semibold">Elementor Pro loaded</th><td className="p-3">28 of 30</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-semibold">Elementor version (generator tag)</th><td className="p-3">3.20 to 4.4; 5 sites didn&apos;t show one</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        How we picked them: we took the sites linked from Elementor&apos;s own showcase blog posts
                        (2018 to 2022) and kept the first 30, in alphabetical order, whose home page still loads
                        Elementor and shows at least 100 words, which leaves out placeholder pages such as a default
                        WordPress install. On 18 December 2026 we read each home page&apos;s HTML as the server sends it,
                        then ran Google PageSpeed Insights once on mobile (Lighthouse 13.8.0).
                    </BlogText>
                    <BlogText>
                        The limits: Elementor picked these sites to show off design, so they aren&apos;t a random set
                        of Elementor sites, and we tested one page per site, once. Different sites were built by
                        different people on different hosting, so the numbers describe these sites and don&apos;t show
                        that Elementor caused any of them. We don&apos;t name the sites. You can read{" "}
                        <a href="https://github.com/hassan-pandagen/pandagen-official/blob/main/docs/research/datasets/elementor-live-sites-2026-12/results.csv" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>the result rows</a>{" "}
                        and{" "}
                        <a href="https://github.com/hassan-pandagen/pandagen-official/blob/main/docs/research/datasets/elementor-live-sites-2026-12/run.py" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>the script</a>.
                    </BlogText>

                    <BlogHeader id="heading-structure">The one SEO defect that has nothing to do with speed</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Most arguments about builders and SEO are about page weight. The other defect visual
                            builders make easy, and no caching will fix, is <BlogHighlight>broken heading hierarchy</BlogHighlight>. In a visual editor you choose a
                            heading by how large it looks, so a designer who wants smaller text picks H4, and the page
                            ships with an outline that reads H1, then H4, then H2. The page looks right and its
                            structure is wrong. In our sample (18 December 2026), only 9 of 30 live Elementor home pages had one H1 and no skipped levels.
                        </BlogText>
                    </div>
                    <BlogText>
                        Headings and the first sentence under them are what search engines and AI answers read to
                        work out what a section is about, so a heading level is a claim about what contains what. Fix it
                        by changing the HTML Tag setting on the Heading widget and restyling the size with CSS, not by
                        picking the tag that gives the size you wanted. It&apos;s free, it doesn&apos;t touch the theme,
                        and it&apos;s a workflow habit, so name it before any rebuild or it comes along to the new site.
                    </BlogText>

                    <BlogHeader id="core-web-vitals">Does Elementor affect Core Web Vitals?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            It can, because every Elementor page carries builder markup, CSS and scripts, but your
                            images, plugins, fonts, hosting and third-party scripts usually matter as much. In our sample (18 December 2026), the median mobile Largest Contentful Paint on 30 live Elementor home pages was 4.9 seconds in the lab, and 7 of the 29 that returned a score reached 90 or more.
                            Judge your own pages on real-user data in Search Console, not on a lab score.
                        </BlogText>
                    </div>
                    <BlogText>
                        This page is about what Google receives from an Elementor site. For the speed repairs in order,
                        see{" "}
                        <Link href="/blog/how-to-fix-slow-wordpress" className={sourceLinkClass}>how to fix a slow WordPress site</Link>; for
                        how a page builder&apos;s weight shows up in PageSpeed, see our{" "}
                        <Link href="/blog/divi-theme-slow" className={sourceLinkClass}>Divi speed tests on live sites</Link>; and for
                        how much speed counts in rankings, see{" "}
                        <Link href="/blog/how-website-speed-affects-seo" className={sourceLinkClass}>how website speed affects SEO</Link>.
                    </BlogText>

                    <BlogHeader id="optimize">Optimize in place before you rebuild</BlogHeader>
                    <BlogText>
                        Elementor adds work in a few predictable places: builder files loaded on pages that don&apos;t
                        use the widgets, CSS written per element, wrapper markup for every section and widget, and
                        add-on packs that bring their own files. Most of that is a setting, not a migration.
                    </BlogText>
                    <figure className="my-10 overflow-hidden rounded-xl border border-stone-200 bg-stone-50">
                        <Image src="/blog-images/elementor-editor-official.png" alt="Elementor editor with its widget panel, top bar and editing canvas" width={993} height={773} sizes="(min-width: 768px) 640px, 90vw" className="h-auto w-full" />
                        <figcaption className="px-4 py-3 text-xs leading-relaxed text-stone-600">
                            Elementor editor interface. Screenshot from <a href="https://elementor.com/help/explore-the-elementor-editor/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Elementor Help Center</a>; it illustrates the editing layout, not a performance or SEO result.
                        </figcaption>
                    </figure>
                    <BlogText>
                        Elementor&apos;s help page on performance features (last updated November 19, 2026) lists three
                        stable options in its Performance tab: optimized image loading, optimized Gutenberg loading and
                        lazy-loaded background images. Optimized control loading and element caching are still marked
                        experimental. Test any of them on staging and check your templates and forms before production.
                    </BlogText>
                    <BlogText>
                        If the builder itself is the limit on a template, there are smaller steps than leaving
                        WordPress: core blocks with no builder for simple pages, a lighter theme, or custom block
                        templates. Measure each on your own templates. The full repair order is in our{" "}
                        <Link href="/blog/how-to-fix-slow-wordpress" className={sourceLinkClass}>guide to fixing a slow WordPress site</Link>.
                    </BlogText>

                    <BlogHeader id="september-2026-security">If you run Elementor Pro, update it first</BlogHeader>
                    <BlogText>
                        This isn&apos;t an SEO issue, but clear it before any audit. Elementor Pro 4.2.2, released on 19
                        August 2026, fixed CVE-2026-32475, a critical file upload flaw that attackers began using the
                        same day. If the site ran 4.2.1 or earlier after that date, our{" "}
                        <Link href="/blog/wordpress-plugin-security-2026" className={sourceLinkClass}>WordPress plugin security guide</Link>{" "}
                        lists what to check.
                    </BlogText>

                    <BlogHeader>When a rebuild or migration becomes reasonable</BlogHeader>
                    <BlogText>
                        Consider a lighter WordPress implementation when editors and required WordPress workflows still
                        fit, but the current builder structure is the constraint. Consider a different architecture
                        when required performance, security, integration, ownership, or operating outcomes remain
                        blocked after measured fixes, and the continuing workaround cost exceeds the replacement case.
                    </BlogText>
                    <BlogText>
                        Compare total costs, not just framework names: discovery, design, content, URL migration,
                        integrations, accessibility, security, QA, hosting, vendor services, training, launch,
                        maintenance, and exit. A custom Next.js site provides more implementation control, but poor
                        code or uncontrolled third parties can still make it slow. Compare the two operating models in{" "}
                        <Link href="/blog/wordpress-vs-nextjs" className={sourceLinkClass}>WordPress and Next.js side by side</Link>, and
                        the ownership side in our{" "}
                        <Link href="/blog/wordpress-vs-custom-code-real-cost-3-years" className={sourceLinkClass}>three-year cost model for WordPress and custom code</Link>.
                    </BlogText>

                    <BlogHeader>SEO controls if you leave Elementor</BlogHeader>
                    <BlogText>
                        These controls keep search performance intact across a rebuild by removing avoidable technical
                        risk. Nobody controls whether rankings hold, how fast a site is recrawled, or when traffic
                        returns, so treat the list as the work you can be held to.
                    </BlogText>
                    <BlogList
                        items={[
                            "Export the current URL, status, canonical, metadata, headings, content, internal-link, media, schema, and sitemap inventory.",
                            "Keep valuable URLs stable where practical and create page-level redirects for every approved change.",
                            "Compare rendered old and new outputs before launch, including robots directives and structured data.",
                            "Crawl staging and production, test redirects and error routes, and keep a rollback path.",
                            "Annotate launch and monitor Search Console pages, queries, indexing, and crawl problems by device and country.",
                        ]}
                    />
                    <BlogText>
                        We take the ranking question apart in{" "}
                        <Link href="/blog/will-migrating-hurt-my-seo" className={sourceLinkClass}>will migrating my website hurt my SEO</Link>, and
                        the full sequence sits in the{" "}
                        <Link href="/blog/how-to-migrate-wordpress-to-nextjs" className={sourceLinkClass}>step-by-step WordPress to Next.js migration guide</Link>.
                    </BlogText>
                    <BlogText>
                        What we deliver is described on the{" "}
                        <Link href="/services/wordpress-migration" className={sourceLinkClass}>WordPress migration service page</Link>, with
                        the{" "}
                        <Link href="/blog/wordpress-migration-cost" className={sourceLinkClass}>scope and tiers behind a migration quote</Link>{" "}
                        and current planning tiers on the{" "}
                        <Link href="/pricing" className={sourceLinkClass}>pricing page</Link>.
                    </BlogText>

                    <BlogHeader>What it costs the business, and how we help</BlogHeader>
                    <BlogText>
                        Page-builder weight lands hardest on the pages a business depends on: the service pages people find through search and the contact or booking page they act on. If those are slow on a phone or hard for Google to read, the enquiry goes to the next result.
                    </BlogText>
                    <BlogText>
                        We start by measuring those pages and trimming what the builder loads on them. When the builder itself is the limit, we rebuild the site with an editor your team can still use without a developer, and keep your URLs and search settings. See <Link href="/services/wordpress-migration" className="text-cognac hover:underline font-medium">WordPress migration</Link>, and the <Link href="/work/a-step-above-medical" className="text-cognac hover:underline font-medium">A Step Above Medical case study</Link> for a WordPress site rebuilt with online booking behind it.
                    </BlogText>

                    <BlogHeader>Primary sources</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 text-stone-700">
                        <li><a href="https://elementor.com/help/what-are-performance-experiments/" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Elementor: improve performance features (last updated November 19, 2026)</a></li>
                        <li><a href="https://wordpress.org/plugins/wordpress-seo/" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Yoast SEO on WordPress.org (Elementor integration), read December 18, 2026</a></li>
                        <li><a href="https://wordpress.org/plugins/seo-by-rank-math/" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Rank Math SEO on WordPress.org (Elementor integration), read December 18, 2026</a></li>
                        <li><a href="https://www.wordfence.com/blog/2026/09/attackers-actively-exploiting-critical-vulnerability-in-elementor-pro-plugin/" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Wordfence: attackers exploiting the Elementor Pro file upload flaw (CVE-2026-32475)</a></li>
                        <li><a href="https://developers.google.com/search/docs/appearance/core-web-vitals" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Google Search Central: Core Web Vitals</a></li>
                        <li><a href="https://developers.google.com/search/docs/appearance/page-experience" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Google Search Central: page experience</a></li>
                    </ul>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <CheckCircle2 className="mb-5 h-11 w-11 text-cognac" />
                        <h2 className="mb-3 font-serif text-3xl">Need help with your Elementor website?</h2>
                        <p className="mb-6 leading-relaxed text-stone-300">
                            We will inspect representative routes, search-sensitive URLs, plugins, third parties,
                            performance evidence, editor needs, and ownership constraints before recommending
                            optimization, a WordPress rebuild, or a migration.
                        </p>
                        <p className="mb-6 leading-relaxed text-stone-300">
                            If you want to keep WordPress, hire our{" "}
                            <Link href="/services/wordpress" className="font-semibold text-orange-300 underline underline-offset-4">WordPress developers</Link>{" "}
                            for a focused fix or redesign.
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
