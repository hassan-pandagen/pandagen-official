import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogList, BlogText } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import ArticleJumpLinks from "@/components/blog/ArticleJumpLinks";
import MoveOffer from "@/components/blog/MoveOffer";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = dynamicImport(() => import("@/components/ui/CalModalButton"));

const postId = "divi-theme-slow";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = "https://www.pandacodegen.com/blog/divi-theme-slow";
// 15 Dec 2026: retitled to the phrases the page is found for in Search Console
// ("divi speed optimization", "divi performance"). "Why Divi is slow" stays as the second half. The URL stays.
const title = "Divi Speed Optimization: Why Divi Is Slow and What to Fix";
const description =
    "Speed up Divi 4 or Divi 5: the Performance settings to check, image and CDN steps, how to find a slow plugin, and when a rebuild makes sense.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: "/blog/divi-theme-slow" },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "Divi speed optimization",
        "Divi performance",
        "Divi 5 performance",
        "why is Divi slow",
        "Divi CDN",
        "Divi image optimization",
        "speed up Divi",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-04-08",
        modifiedTime: "2026-12-15T00:00:00-05:00",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/divi-theme-slow")],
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
            image: ogImageUrlForPath("/blog/divi-theme-slow"),
            datePublished: "2026-04-08",
            dateModified: "2026-12-15T00:00:00-05:00",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["Divi", "WordPress", "WordPress page builders", "Core Web Vitals", "Web performance optimization", "Next.js", "Website migration"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "WordPress",
            inLanguage: "en-US",
            wordCount: 2330,
            timeRequired: "PT10M",
            about: [
                { "@type": "Thing", name: "Divi", sameAs: ["https://www.elegantthemes.com/gallery/divi/"] },
                { "@type": "Organization", name: "Elegant Themes", sameAs: ["https://www.elegantthemes.com"] },
                { "@type": "Thing", name: "WordPress", sameAs: ["https://en.wikipedia.org/wiki/WordPress", "https://wordpress.org"] },
                { "@type": "Thing", name: "Core Web Vitals", sameAs: "https://web.dev/articles/vitals" },
            ],
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable=\'true\']"] },
            keywords: ["Divi", "Divi 5", "WordPress performance", "Core Web Vitals", "website migration"],
            citation: [
                {
                    "@type": "CreativeWork",
                    name: "Elegant Themes: Divi 5 official release",
                    url: "https://www.elegantthemes.com/blog/theme-releases/divi-5-official",
                },
                {
                    "@type": "CreativeWork",
                    name: "Elegant Themes: Divi 5 Update Status",
                    url: "https://help.elegantthemes.com/en/articles/9973580-divi-5-update-status",
                },
                {
                    "@type": "CreativeWork",
                    name: "Elegant Themes: Divi 5 Migrator System",
                    url: "https://help.elegantthemes.com/en/articles/9799364-what-is-the-divi-5-migrator-system",
                },
                {
                    "@type": "CreativeWork",
                    name: "Elegant Themes: Divi performance options",
                    url: "https://help.elegantthemes.com/en/articles/12958885-divi-5-theme-options",
                },
                {
                    "@type": "CreativeWork",
                    name: "Elegant Themes: How to Fix Slow Loading Websites",
                    url: "https://help.elegantthemes.com/en/articles/2758142-how-to-fix-slow-loading-websites",
                },
                {
                    "@type": "CreativeWork",
                    name: "Elegant Themes: Auditing, Polishing, and Launching Your Divi 5 Website",
                    url: "https://help.elegantthemes.com/en/articles/15704558-part-16-auditing-polishing-and-launching-your-divi-5-website",
                },
                {
                    "@type": "CreativeWork",
                    name: "Google Search Central: Core Web Vitals",
                    url: "https://developers.google.com/search/docs/appearance/core-web-vitals",
                },
            ],
        },
        {
            "@type": "WebPage",
            "@id": `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            primaryImageOfPage: { "@type": "ImageObject", url: ogImageUrlForPath("/blog/divi-theme-slow") },
            datePublished: "2026-04-08",
            dateModified: "2026-12-15T00:00:00-05:00",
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

export default function DiviThemeSlowPage() {
    return (
        <>
            <main className="min-h-screen overflow-x-hidden bg-paper pb-10 pt-16 text-charcoal md:pb-20 md:pt-32">
                <article className="mx-auto max-w-3xl rounded-2xl border border-stone-200 bg-white px-8 py-10 shadow-xs md:px-14">
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
                    />

                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "Divi speed optimization")} />

                    <Link
                        href="/blog"
                        className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 transition-colors hover:text-charcoal"
                    >
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">WordPress performance</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Divi Speed Optimization: <span className="italic text-cognac">Why Divi Is Slow and What to Fix</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            To speed up a Divi site, work in this order: switch on Divi&apos;s Performance settings,
                            shrink the largest image on each page, add caching and a CDN, then find the plugin or
                            tag that adds the most weight. On Divi 5, also check for pages that still load the Divi 4
                            framework. Each step below names the setting, where it lives and what to test after. We also
                            tested 37 live Divi home pages on December 15, 2026, and the results are further down.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Elegant Themes help pages reread December 15, 2026. Newest Divi 5 release in the update log that day: 5.20.1.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="divi-theme-slow" />
                      </div>
                    </header>

                    <BlogAuthor
                        name="Hassan Jamal"
                        role="Co-founder and Lead Engineer"
                        postId="divi-theme-slow" published="2026-04-08"
                        readTime="10 min read"
                        bio="Hassan works on measured WordPress migrations, performance diagnostics, and testable delivery criteria."
                    />

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">The answer in one minute</h2>
                        <BlogList
                            items={[
                                "Open Divi > Theme Options > General > Performance and check every option is on. Elegant Themes suggests the defaults unless you see display problems.",
                                "Resize the biggest image on each page to the size it shows at, and use WebP for large photos.",
                                "Divi has no CDN setting of its own. A CDN is set up at your host, a service like Cloudflare, or a caching plugin.",
                                "Use Safe Mode in the Divi Support Center to see whether a plugin is the cause.",
                                "On Divi 5, a page with one unsupported module loads the Divi 4 framework for that page.",
                                "Change one thing at a time and retest, so you know what helped.",
                            ]}
                        />
                    </section>

                    <ArticleJumpLinks
                        label="Jump to a step"
                        links={[
                            { id: "divi-performance-settings", text: "Performance settings" },
                            { id: "divi-image-optimization", text: "Images" },
                            { id: "divi-cdn", text: "CDN and caching" },
                            { id: "divi-site-scan", text: "37 Divi sites tested" },
                            { id: "should-you-keep-divi-rebuild", text: "Keep Divi or rebuild" },
                        ]}
                    />

                    <BlogHeader id="divi-performance-settings">Divi performance settings: where they are and what to check</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Divi&apos;s speed settings are at Divi &gt; Theme Options &gt; General &gt; Performance, in both
                            Divi 4 and Divi 5. Elegant Themes&apos; advice is to keep them at their defaults unless
                            the site shows display problems. Sites that have been through a few developers often have
                            some switched off, so check each one before you buy a plugin.
                        </BlogText>
                    </div>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr>
                                    <th className="p-4">Setting</th>
                                    <th className="p-4">What it does</th>
                                    <th className="p-4">Test after switching it on</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><td className="p-4 font-bold">Dynamic Module Framework</td><td className="p-4">Loads code only for the modules a page uses.</td><td className="p-4">Open a page from each template and check every module still shows.</td></tr>
                                <tr><td className="p-4 font-bold">Dynamic CSS and Dynamic Icons</td><td className="p-4">Sends only the styles and icons the page needs.</td><td className="p-4">Look for missing icons and unstyled sections, on pages built with third-party modules first.</td></tr>
                                <tr><td className="p-4 font-bold">Critical CSS and Critical Threshold Height</td><td className="p-4">Loads the styles for the top of the page first and the rest later. Elegant Themes&apos; Divi 5 launch guide suggests Medium as a starting threshold.</td><td className="p-4">Reload on a phone and watch for a flash of unstyled content below the first screen.</td></tr>
                                <tr><td className="p-4 font-bold">Defer jQuery and jQuery Migrate</td><td className="p-4">Stops these scripts from holding up the first paint.</td><td className="p-4">Elegant Themes says to test forms, menus, sliders, pop-ups and third-party tools after any deferral.</td></tr>
                                <tr><td className="p-4 font-bold">Defer Gutenberg Block CSS</td><td className="p-4">Delays the WordPress block styles a Divi page rarely needs at first.</td><td className="p-4">Check blog posts and any page that mixes blocks with Divi.</td></tr>
                                <tr><td className="p-4 font-bold">Static CSS File Generation (Divi 4)</td><td className="p-4">Saves each page&apos;s styles as a file. In Divi 4 it sits at Theme Options &gt; Builder &gt; Advanced, not in the Performance tab.</td><td className="p-4">Clear it after design changes, or visitors see old styles.</td></tr>
                                <tr><td className="p-4 font-bold">Clear CSS Cache (Divi 5)</td><td className="p-4">A button at the top right of Theme Options that makes Divi 5 rebuild its saved styles.</td><td className="p-4">Use it after updates and after changing any setting above.</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        The setting names come from Elegant Themes&apos; <a href="https://help.elegantthemes.com/en/articles/15704558-part-16-auditing-polishing-and-launching-your-divi-5-website" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Divi 5 launch guide</a> (dated September 18, 2026), its <a href="https://help.elegantthemes.com/en/articles/2758142-how-to-fix-slow-loading-websites" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>slow-loading help article</a>{" "}
                        and its <a href="https://help.elegantthemes.com/en/articles/13627727-how-to-fix-display-issues-after-updating-divi-5" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>display-issues help article</a>. Those pages don&apos;t publish how much each setting saves, and the saving
                        depends on the page, so run PageSpeed Insights before and after each change and keep both reports.
                    </BlogText>

                    <BlogHeader id="what-changed-with-divi-5">Divi 5 performance: what changed</BlogHeader>
                    <BlogText>
                        Divi 5 loads only the modules a page uses, according to Elegant Themes. A Divi 5 site can
                        still be slow after a partial migration. The vendor&apos;s <a href="https://help.elegantthemes.com/en/articles/9799364-what-is-the-divi-5-migrator-system" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Divi 5 Migrator page</a> says that if a page
                        contains any module Divi 5 doesn&apos;t support, the Divi 4 framework is loaded for that
                        page, which can affect performance. Pages that use only supported modules keep the Divi 5
                        speed. So a site can be on Divi 5 and still behave like Divi 4 on its most complex pages.
                    </BlogText>
                    <BlogText>
                        There&apos;s a trap in a lot of Divi speed advice: it tells you to enable{" "}
                        <strong>Static CSS File Generation</strong>. That setting belongs to <strong>Divi 4</strong>,
                        under Theme Options &gt; Builder &gt; Advanced. Elegant Themes&apos; <a href="https://help.elegantthemes.com/en/articles/12958885-divi-5-theme-options" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Divi 5 Theme Options page</a>{" "}
                        describes the Performance tab as dynamic CSS, dynamic icons, critical CSS and deferring
                        scripts, and doesn&apos;t mention Static CSS File Generation. If you&apos;re on Divi 5 and
                        can&apos;t find that toggle, that&apos;s why, and nothing is broken.
                    </BlogText>
                    <BlogText>
                        Elegant Themes ended the Divi 5 beta on February 26, 2026. On December 15, 2026 its{" "}
                        <a href="https://help.elegantthemes.com/en/articles/9973580-divi-5-update-status" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>update log</a> listed Divi 5.20.1 as the newest release, dated December 5. Elegant Themes also
                        said at release that it would keep supporting Divi 4 for at least twelve months, so an
                        upgrade is something to schedule, not an emergency. Before you upgrade, back up the site,
                        run the migrator on staging, and list every page that still has an unsupported module.
                    </BlogText>

                    <BlogHeader id="divi-image-optimization">Divi image optimization</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Images are the quickest Divi speed win to check, because the test is simple: compare the
                            file size of the largest image on the page with the size it shows at. Elegant Themes&apos;
                            Divi 5 launch guide says to resize images close to the largest size they display and to
                            use a modern format such as WebP for large photos.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Find the LCP element in PageSpeed Insights before you assume it's an image. In our scan of 37 Divi home pages it was an image on 13 and text on the other 24.",
                            "Resize it before upload with a tool such as Squoosh or TinyPNG, both named in Elegant Themes' guide.",
                            "In Divi 5, check Enable Responsive Images under Theme Options > General, so WordPress serves smaller versions to phones.",
                            "Cut what loads at once. Elegant Themes' slow-loading article suggests 7 to 9 posts in a Blog module and fewer slides in a Slider.",
                            "Elegant Themes' own guide figure is under 3 MB of images per page. Treat it as a ceiling to stay well below.",
                            "If you'd rather use a plugin, Elegant Themes recommends Smush and says it's compatible with Divi.",
                        ]}
                    />

                    <BlogHeader id="divi-cdn">Divi CDN integration: what it does and what it doesn&apos;t</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Divi has no CDN setting of its own: Elegant Themes&apos; Theme Options page lists none. You
                            add a CDN outside Divi, through your host, a service such as Cloudflare or BunnyCDN, or a
                            caching plugin. Elegant Themes recommends WP Rocket for caching and says its own Divi
                            Hosting includes automatic caching and a free CDN.
                        </BlogText>
                    </div>
                    <BlogText>
                        After you add or change a CDN, clear every layer in the order Elegant Themes gives in its
                        launch guide: the Divi static CSS cache, any optimization plugin cache, the server cache,
                        the CDN cache, then your browser. Skip one and you&apos;ll see old styles and think the change broke the site.
                    </BlogText>
                    <BlogText>
                        A CDN shortens the distance between the visitor and your files, and caching saves the
                        server from rebuilding the same page. Neither makes a third-party script smaller, fixes
                        a slow click handler, holds space for a late banner or removes an unsupported module. If
                        the largest image is 2 MB, a CDN delivers 2 MB faster. Fix the image first.
                    </BlogText>

                    <BlogHeader id="divi-safe-mode">Find the plugin slowing Divi down with Safe Mode</BlogHeader>
                    <BlogText>
                        Divi&apos;s Support Center has a Safe Mode that, according to Elegant Themes, temporarily
                        disables plugins and custom code only for your user. That makes it safe to try on a live
                        site. Turn it on and load the slow page. If it&apos;s clearly faster, a plugin or custom
                        code is the cause. Turn Safe Mode off, then deactivate plugins one at a time on a staging
                        copy until you find it. Safe Mode only changes what you see while logged in, so confirm
                        the result with a logged-out test. Our{" "}
                        <Link href="/blog/how-to-fix-slow-wordpress" className={sourceLinkClass}>WordPress plugin audit guide</Link>{" "}
                        has the full method.
                    </BlogText>

                    <BlogHeader id="why-a-divi-site-can">Why is Divi slow?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            A Divi site is usually slow for one or more of three reasons. Divi is sending more styles
                            and scripts than the page needs, often because Performance settings were switched off.
                            The server is building every page from scratch with no cache. Or images, fonts, plugins
                            and third-party tags add weight the page doesn&apos;t need.
                        </BlogText>
                    </div>
                    <BlogText>
                        Divi&apos;s own part has a specific shape. Design choices are stored and turned into CSS, so
                        a site that has used many modules across many templates can send styling to pages where
                        those modules never appear. That&apos;s what the dynamic settings above control. Animations,
                        layered shadows and deeply nested rows add work for the browser on top, whatever the file
                        size. No typical Divi score exists: a theme demo, a client page and a plugin-heavy store
                        are three different tests.
                    </BlogText>

                    <BlogHeader id="how-to-measure-the-problem">How to measure a slow Divi page</BlogHeader>
                    <BlogText>
                        Test the pages that matter, not only the homepage: the main landing page, a service or
                        product page, a blog post and the contact form. A homepage-only test can miss the template
                        that needs the work.
                    </BlogText>
                    <BlogList
                        items={[
                            "Run PageSpeed Insights and read the field data first, where the page has enough visitors to show it.",
                            "Note whether a result is mobile or desktop.",
                            "Run each lab test three times or more and keep the middle result.",
                            "Test logged out. A logged-in WordPress session skips caches and gives a different result.",
                            "Save the reports with the date, so later tests can be compared.",
                        ]}
                    />
                    <BlogText>
                        Google&apos;s good thresholds for real visitors are LCP within 2.5 seconds, INP under 200
                        milliseconds and CLS under 0.1, at the 75th percentile. Passing them doesn&apos;t guarantee a
                        ranking. Each metric is defined in our{" "}
                        <Link href="/blog/core-web-vitals-explained" className={sourceLinkClass}>Core Web Vitals explainer</Link>.
                    </BlogText>

                    <BlogHeader id="read-your-pagespeed-report">Read your PageSpeed report in this order</BlogHeader>
                    <BlogText>
                        Read the PageSpeed report from the server outward: server response first, then the largest
                        image, then scripts, then layout shift. Each one needs a different fix. Fix the row that
                        fails, retest, then move to the next one.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[700px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr>
                                    <th className="p-4">What the report shows</th>
                                    <th className="p-4">Where to look</th>
                                    <th className="p-4">Divi setting or step</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><td className="p-4 font-bold">Slow server response</td><td className="p-4">Server and cache</td><td className="p-4">Check caching and hosting on a logged-out page before changing anything in the theme. A faster host helps only when this row fails.</td></tr>
                                <tr><td className="p-4 font-bold">LCP element is an image</td><td className="p-4">Images</td><td className="p-4">Resize it for the size it shows at, give it dimensions, and don&apos;t let it load late.</td></tr>
                                <tr><td className="p-4 font-bold">High Total Blocking Time, or slow INP in field data</td><td className="p-4">Scripts</td><td className="p-4">Check the deferral settings in the Performance tab, then delay or remove heavy third-party tags.</td></tr>
                                <tr><td className="p-4 font-bold">Render-blocking or unused CSS</td><td className="p-4">Divi styling</td><td className="p-4">Turn on Dynamic CSS and Critical CSS in the Performance tab, then retest.</td></tr>
                                <tr><td className="p-4 font-bold">CLS above 0.1</td><td className="p-4">Dimensions</td><td className="p-4">Give images and embeds dimensions, hold space for banners, and check fonts that arrive late.</td></tr>
                                <tr><td className="p-4 font-bold">Slow pages after a Divi 5 upgrade</td><td className="p-4">Unsupported modules</td><td className="p-4">List the pages with a module Divi 5 doesn&apos;t support. Those pages load the Divi 4 framework.</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        PageSpeed Insights also has an Agentic Browsing category, which checks whether AI agents
                        and screen readers can read a page&apos;s buttons and headings. It&apos;s a separate check from
                        speed, and our{" "}
                        <Link href="/blog/agentic-browsing-pagespeed-score" className={sourceLinkClass}>Agentic Browsing guide</Link>{" "}
                        covers it.
                    </BlogText>

                    {/* 15 Dec 2026: first-party scan. Raw rows and script: docs/research/datasets/divi-live-sites-2026-12/. Sites by ID only. */}
                    <BlogHeader id="divi-site-scan">What 37 live Divi sites showed</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            We ran PageSpeed Insights on 37 live Divi home pages on December 15, 2026. Thirty-two were
                            still on Divi 4, five passed the lab LCP target of 2.5 seconds, and PageSpeed flagged
                            image savings of 100 KiB or more on 22. Six sites scored 90 or higher, five of them on
                            Divi 4. Only four sites ran Divi 5, so this sample can&apos;t compare the versions.
                        </BlogText>
                    </div>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                            <caption className="sr-only">PageSpeed Insights results for 37 live Divi home pages, mobile lab test, December 15, 2026</caption>
                            <thead className="bg-stone-100 text-charcoal">
                                <tr>
                                    <th className="p-4">What we checked</th>
                                    <th className="p-4">Result (37 home pages)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><td className="p-4 font-bold">Divi version</td><td className="p-4">32 on Divi 4, 4 on Divi 5, 1 not readable</td></tr>
                                <tr><td className="p-4 font-bold">Lab LCP within 2.5 seconds</td><td className="p-4">5 of 37. The median was about 5.0 seconds on a simulated slow phone, which is slower than most real visits.</td></tr>
                                <tr><td className="p-4 font-bold">CLS at 0.1 or lower</td><td className="p-4">17 of 37. Eleven were above 0.25.</td></tr>
                                <tr><td className="p-4 font-bold">Total Blocking Time at 200 ms or lower</td><td className="p-4">17 of 37</td></tr>
                                <tr><td className="p-4 font-bold">Image savings flagged</td><td className="p-4">100 KiB or more on 22 of 37, and 500 KiB or more on 8</td></tr>
                                <tr><td className="p-4 font-bold">LCP element</td><td className="p-4">An image on 13 (3 of them background images), text or another element on 24</td></tr>
                                <tr><td className="p-4 font-bold">Page weight</td><td className="p-4">Median about 2.6 MB</td></tr>
                                <tr><td className="p-4 font-bold">Performance score</td><td className="p-4">Median 55. Six scored 90 or higher and 13 scored under 50.</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        How we did it: the sites came from Elegant Themes&apos; public Divi Design Showcase posts
                        from 2019 to 2021 (we could open 35 of them), and we kept the ones whose home page still
                        loads the Divi theme today. We tested the first 38 in alphabetical order and dropped one
                        where the test returned no result. Each home page got one mobile run through PageSpeed
                        Insights (Lighthouse 13.8.0).
                    </BlogText>
                    <BlogText>
                        The limits: Elegant Themes picked these sites to show off their design, so they
                        aren&apos;t a random set of Divi sites. We didn&apos;t check whether each one still has the
                        design it was showcased with. Each was tested once, on the home page only. Read this as
                        37 examples and not as a Divi average. We don&apos;t name the sites. You can read{" "}
                        <a href="https://github.com/hassan-pandagen/pandagen-official/blob/main/docs/research/datasets/divi-live-sites-2026-12/results.csv" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>the result rows</a>{" "}
                        and{" "}
                        <a href="https://github.com/hassan-pandagen/pandagen-official/blob/main/docs/research/datasets/divi-live-sites-2026-12/run.py" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>the script</a>.
                    </BlogText>
                    <BlogText>
                        What it means for you: layout shift and oversized images were the problems PageSpeed
                        flagged most often here. We didn&apos;t trace the cause on each site, so check your own
                        report first. If yours shows the same two, start with the image section above, then give
                        images and embeds dimensions.
                    </BlogText>

                    <BlogHeader id="should-you-keep-divi-rebuild">Should you keep Divi, rebuild in WordPress, or migrate?</BlogHeader>
                    <BlogText>
                        Keep Divi when the tests point at causes you can remove and your editors work well in it.
                        Upgrade to Divi 5 when you&apos;re still on Divi 4 and the compatibility scan is clean
                        enough to schedule. Rebuild inside WordPress when the builder is the limit but the plugins
                        and workflows around it still earn their place. Migrate only when something the business
                        needs stays blocked after that work.
                    </BlogText>
                    <div className="my-8 overflow-hidden rounded-xl border border-stone-200">
                        <div className="grid bg-stone-100 text-sm font-bold text-charcoal sm:grid-cols-3">
                            <div className="p-4">Option</div>
                            <div className="p-4">When it can fit</div>
                            <div className="p-4">Evidence to ask for</div>
                        </div>
                        {[
                            [
                                "Optimize the existing site",
                                "Editors are productive, the modules you need are supported, and the measured problems can be removed.",
                                "Before-and-after tests on the same pages, and a check that forms and menus still work.",
                            ],
                            [
                                "Move to Divi 5",
                                "The site is on Divi 4 and the compatibility report supports a controlled upgrade.",
                                "A staging backup, the migrator report, the list of unsupported modules and a rollback test.",
                            ],
                            [
                                "Rebuild within WordPress",
                                "WordPress and its plugins are still useful, but the current builder or template is the limit.",
                                "The same features, the same URLs, an editor your staff can use, and measured speed.",
                            ],
                            [
                                "Migrate to another platform",
                                "Speed, security or ownership needs stay blocked at a cost that no longer makes sense.",
                                "Total cost, a list of every URL, acceptance tests, a launch plan and a way back.",
                            ],
                        ].map(([option, fit, evidence]) => (
                            <div key={option} className="grid border-t border-stone-200 text-sm sm:grid-cols-3">
                                <div className="p-4 font-semibold text-charcoal">{option}</div>
                                <div className="p-4 text-stone-700">{fit}</div>
                                <div className="p-4 text-stone-700">{evidence}</div>
                            </div>
                        ))}
                    </div>
                    <BlogText>
                        A custom build isn&apos;t faster or cheaper just because it&apos;s custom. Compare the two in{" "}
                        <Link href="/blog/wordpress-vs-nextjs" className={sourceLinkClass}>WordPress and Next.js compared</Link>{" "}
                        and the{" "}
                        <Link href="/blog/wordpress-vs-custom-code-real-cost-3-years" className={sourceLinkClass}>three-year cost model for WordPress and custom code</Link>.
                        If you do move, read{" "}
                        <Link href="/blog/will-migrating-hurt-my-seo" className={sourceLinkClass}>will migrating my website hurt my SEO</Link>{" "}
                        and the{" "}
                        <Link href="/blog/how-to-migrate-wordpress-to-nextjs" className={sourceLinkClass}>step-by-step WordPress to Next.js migration guide</Link>{" "}
                        first. What we deliver is on the{" "}
                        <Link href="/services/wordpress-migration" className={sourceLinkClass}>WordPress migration service page</Link>, with the{" "}
                        <Link href="/blog/wordpress-migration-cost" className={sourceLinkClass}>scope and tiers behind a migration quote</Link>{" "}
                        and prices on the{" "}
                        <Link href="/pricing" className={sourceLinkClass}>pricing page</Link>.
                    </BlogText>

                    <BlogHeader id="related-reading">Related reading</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 text-stone-700">
                        <li><Link href="/blog/elementor-kills-seo" className={sourceLinkClass}>Testing Elementor pages for search and speed problems</Link></li>
                        <li><Link href="/blog/how-website-speed-affects-seo" className={sourceLinkClass}>How website speed affects SEO</Link></li>
                        <li><Link href="/blog/wordpress-traffic-drop-speed" className={sourceLinkClass}>WordPress traffic drop diagnostic</Link></li>
                        <li><Link href="/work/mycustompatches" className={sourceLinkClass}>A dated WordPress migration we delivered</Link></li>
                    </ul>

                    <BlogHeader id="primary-sources-used-for-this">Primary sources used for this guide</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 text-stone-700">
                        <li><a href="https://www.elegantthemes.com/blog/theme-releases/divi-5-official" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Elegant Themes: Divi 5 official release and migration guidance</a></li>
                        <li><a href="https://help.elegantthemes.com/en/articles/9973580-divi-5-update-status" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Elegant Themes: current Divi 5 update log</a></li>
                        <li><a href="https://help.elegantthemes.com/en/articles/9799364-what-is-the-divi-5-migrator-system" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Elegant Themes: Divi 5 Migrator and compatibility behavior</a></li>
                        <li><a href="https://help.elegantthemes.com/en/articles/12958885-divi-5-theme-options" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Elegant Themes: documented Divi performance settings</a></li>
                        <li><a href="https://help.elegantthemes.com/en/articles/2758142-how-to-fix-slow-loading-websites" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Elegant Themes: How to Fix Slow Loading Websites (dated August 21, 2025)</a></li>
                        <li><a href="https://help.elegantthemes.com/en/articles/15704558-part-16-auditing-polishing-and-launching-your-divi-5-website" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Elegant Themes: Auditing, Polishing, and Launching Your Divi 5 Website (dated September 18, 2026)</a></li>
                        <li><a href="https://help.elegantthemes.com/en/articles/13627727-how-to-fix-display-issues-after-updating-divi-5" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Elegant Themes: How to Fix Display Issues After Updating Divi 5 (dated July 8, 2026)</a></li>
                        <li><a href="https://developers.google.com/search/docs/appearance/core-web-vitals" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Google Search Central: Core Web Vitals thresholds</a></li>
                        <li><a href="https://developers.google.com/search/docs/appearance/page-experience" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Google Search Central: page experience and ranking limits</a></li>
                    </ul>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <CheckCircle2 className="mb-5 h-8 w-8 text-cognac" />
                        <h2 className="mb-3 font-serif text-3xl">Need help with your Divi website?</h2>
                        <p className="mb-6 leading-relaxed text-stone-300">
                            We&apos;ll test your main pages, check the Performance settings, images, plugins and
                            modules, and tell you whether a cleanup is enough or a lighter rebuild makes sense. You
                            get the findings and the scope before you choose.
                        </p>
                        <p className="mb-6 leading-relaxed text-stone-300">
                            If you want to keep WordPress, explore our{" "}
                            <Link href="/services/wordpress" className="font-semibold text-orange-300 underline underline-offset-4">WordPress website design and repairs</Link>{" "}
                            for a focused fix or redesign.
                        </p>
                        <CalModalButton className="inline-flex items-center gap-2 rounded-full bg-cognac px-6 py-3 font-semibold text-white transition-colors hover:bg-cognac/90">
                            Book a 15-min call <ArrowRight className="h-4 w-4" />
                        </CalModalButton>
                    </section>

                </article>

                <BlogFaq
                    faqs={postFAQs}
                    heading="Divi questions, answered"
                    guideLink={{ href: "#divi-performance-settings", label: "See the Divi performance settings" }}
                    standalone
                />

                <div className="mx-auto max-w-3xl px-8 md:px-14">
                    <MoveOffer platform="WordPress and Divi" />
                    <TopicUpLink postId={postId} />

                    <RelatedPosts currentPostId={postId} />
                </div>
            </main>
        </>
    );
}
