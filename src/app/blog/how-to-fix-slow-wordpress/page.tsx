import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CheckCircle2, DatabaseZap, Gauge, PlugZap } from "@/components/ui/EditorialIcons";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogList, BlogQuote, BlogText, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = dynamicImport(() => import("@/components/ui/CalModalButton"));

const postId = "how-to-fix-slow-wordpress";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "Fix a Slow WordPress Website: Find the Cause, Then Fix It";
const description =
    "Why WordPress sites get slow, six fixes to try today, and how to find the server, cache or plugin problem behind a slow site or a slow admin.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "how to fix slow WordPress",
        "WordPress site slow",
        "speed up WordPress",
        "WordPress performance optimization",
        "WordPress Core Web Vitals",
        "WordPress admin slow",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-02-17",
        modifiedTime: "2026-12-16",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/how-to-fix-slow-wordpress")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "WordPress: performance optimization", url: "https://developer.wordpress.org/advanced-administration/performance/optimization/" },
    { name: "WordPress: site monitoring guidance", url: "https://developer.wordpress.org/advanced-administration/security/monitoring/" },
    { name: "WordPress: theme administration and performance", url: "https://developer.wordpress.org/advanced-administration/themes/" },
    { name: "WordPress: Heartbeat API", url: "https://developer.wordpress.org/plugins/javascript/heartbeat-api/" },
    { name: "WordPress 6.1: page cache and persistent object cache Site Health checks", url: "https://make.wordpress.org/core/2022/10/06/new-cache-site-health-checks-in-wordpress-6-1/" },
    { name: "Chrome for Developers: Lighthouse server response time audit", url: "https://developer.chrome.com/docs/lighthouse/performance/time-to-first-byte/" },
    { name: "web.dev: Time to First Byte", url: "https://web.dev/articles/ttfb" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            image: ogImageUrlForPath("/blog/how-to-fix-slow-wordpress"),
            description,
            datePublished: "2026-02-17",
            dateModified: "2026-12-16",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["WordPress", "Website migration", "Technical SEO", "Web performance", "Next.js"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "WordPress performance",
            inLanguage: "en-US",
            about: [
                { "@type": "Thing", name: "WordPress", sameAs: ["https://en.wikipedia.org/wiki/WordPress"] },
                { "@type": "Thing", name: "Content management system", sameAs: ["https://en.wikipedia.org/wiki/Content_management_system"] },
                { "@type": "Thing", name: "Website migration", sameAs: ["https://en.wikipedia.org/wiki/Data_migration"] },
            ],
            wordCount: 2181,
            timeRequired: "PT11M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: sources.map((source) => ({ "@type": "CreativeWork", ...source })),
        },
        {
            "@type": "WebPage",
            name: title,
            "@id": "https://www.pandacodegen.com/blog/how-to-fix-slow-wordpress#webpage",
            url: "https://www.pandacodegen.com/blog/how-to-fix-slow-wordpress",
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            breadcrumb: { "@id": "https://www.pandacodegen.com/blog/how-to-fix-slow-wordpress#breadcrumb" },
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

const sourceLinkClass = "font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac";
const inlineLinkClass = "font-medium text-cognac hover:underline";

export default function SlowWordPressGuide() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/how-to-fix-slow-wordpress#breadcrumb"} items={postCrumbs(postId, "Fix slow WordPress")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">WordPress performance</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            How to Fix a Slow WordPress Site <span className="italic text-cognac">Without Guessing</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            To fix a slow WordPress site, find which layer is slow before you change anything: the server,
                            the cache, the database, plugins, images or third-party scripts. Start with the server response
                            time. If it&apos;s regularly over 600ms, fix hosting and caching first. Then remove or replace the
                            plugins that cost the most time, and retest the same pages.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            WordPress and Google guidance checked December 16, 2026.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="how-to-fix-slow-wordpress" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="how-to-fix-slow-wordpress" published="2026-02-17" readTime="11 min read" />

                    <BlogHeader>Why is my WordPress site so slow?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            The usual causes are five things: a slow or overloaded server, no working page
                            cache, plugins and page builders loading code on every page, oversized images, and third-party
                            scripts such as chat, maps and ad tags. WordPress&apos;s own performance guide names the hosting
                            environment, server load, software versions, configuration, theme, plugins and image sizes as the
                            factors.
                        </BlogText>
                    </div>

                    <BlogHeader>Six fixes to try today</BlogHeader>
                    <BlogText>
                        These are safe for a site owner to run. Take a backup first, and test plugin and PHP changes on a
                        staging copy if your host gives you one.
                    </BlogText>
                    <BlogList
                        items={[
                            "Open Tools, then Site Health, in your WordPress admin. Fix anything marked critical, such as an outdated PHP version. Since WordPress 6.1 it also checks for a page cache and a persistent object cache.",
                            "Run your slowest page through PageSpeed Insights and read the server response time. Over 600ms means hosting or caching comes first.",
                            "Turn on page caching, either your host's cache or one caching plugin. Two caching plugins at once usually fight each other.",
                            "Resize and compress the largest image on your slowest page, and make sure the main image at the top isn't lazy-loaded.",
                            "Delete plugins you no longer use. Deactivated plugins still sit on the server and still need security updates.",
                            "Remove chat widgets, social feeds and old tracking tags you no longer need.",
                        ]}
                    />

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">Still slow? Work through it in this order</h2>
                        <BlogList
                            items={[
                                "Measure the slow pages the same way each time, and note your WordPress, PHP and plugin versions.",
                                "Check the server: how fast it answers, slow database queries and background jobs.",
                                "Check the cache: is it really serving saved pages, and does it refresh when you change content?",
                                "Update WordPress, PHP and plugins on a staging copy first.",
                                "Find which plugin or theme costs the most time with Query Monitor, instead of counting plugins.",
                                "Fix the images, fonts and CSS that hold up the first screen.",
                                "Remove or delay chat, analytics, maps and other third-party scripts.",
                                "If it's still slow, decide whether to keep fixing, rebuild lighter or move platforms.",
                            ]}
                        />
                    </section>

                    <div className="my-8 grid gap-4 sm:grid-cols-3">
                        {[
                            { icon: Gauge, title: "Browser", body: "LCP, INP and CLS, plus what is blocking the main thread." },
                            { icon: DatabaseZap, title: "Origin", body: "How fast the server answers, and what is slowing it down." },
                            { icon: PlugZap, title: "Extensions", body: "Theme and plugin behavior measured on real templates and states." },
                        ].map(({ icon: Icon, title: cardTitle, body }) => (
                            <div key={cardTitle} className="rounded-xl border border-stone-200 bg-stone-50 p-5">
                                <Icon className="mb-3 h-11 w-11 text-cognac" />
                                <h3 className="mb-2 font-bold text-charcoal">{cardTitle}</h3>
                                <p className="text-sm leading-relaxed text-stone-600">{body}</p>
                            </div>
                        ))}
                    </div>

                    <BlogHeader>1. Measure the right pages under repeatable conditions</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            A measurement you cannot repeat is not a baseline, and a homepage result cannot speak for a cart or an archive. Four rules make the numbers comparable across the whole job. The last one saves the most time later: record the WordPress, PHP, database, theme and plugin versions beside the run, so a future comparison has something to compare against.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Group pages by template and how they behave: home, service, article, archive, product, cart and form.",
                            "Use URL-level field Core Web Vitals where available and origin data only with that limitation stated.",
                            "Preserve at least three lab runs for each agreed device profile with date, version, network, cache and consent state.",
                            "Record the WordPress, PHP, database, theme and plugin versions alongside the baseline.",
                        ]}
                    />
                    <BlogText>
                        Field and lab evidence answer different questions, and mixing them produces a diagnosis you
                        cannot act on.{" "}
                        <Link href="/blog/core-web-vitals-explained" className={inlineLinkClass}>Core Web Vitals explained</Link>{" "}
                        covers the metric definitions, the published thresholds and where each data source applies.
                    </BlogText>

                    <BlogHeader>2. Profile the server instead of buying a host blindly</BlogHeader>
                    <BlogText>
                        WordPress&apos;s current administration guidance lists hosting, server load, software version,
                        configuration, theme, plugins and image size among performance factors. Its monitoring guidance
                        recommends performance profiling and slow transaction or query evidence. Inspect document time,
                        PHP workers, slow queries, autoloaded options, object cache, cron, external HTTP calls and errors
                        before assigning the cause. If the complaint is a whole-site slowdown rather than one template,{" "}
                        <Link href="/blog/how-to-speed-up-your-website" className={inlineLinkClass}>our twelve checks for any slow website</Link>{" "}
                        walk the same layers from the visitor&apos;s side.
                    </BlogText>
                    <BlogText>
                        {/* 8 Oct 2026: the old scale (under 200ms healthy, 200 to 600ms an oversold plan) is in
                            no Google source. Replaced with the two thresholds Google publishes: Lighthouse's
                            600ms server-response flag and web.dev's 0.8s "good" TTFB. */}
                        Measure the document response on its own before you touch the front end. Most tools call it{" "}
                        <strong>TTFB, or Time to First Byte</strong>. Read it against Google&apos;s own numbers:{" "}
                        <strong>Lighthouse and WordPress&apos;s own Site Health check both treat a server response over
                        600ms as slow, and web.dev counts a TTFB of 0.8 seconds or less as good. If your server time
                        is regularly above 600ms, make hosting the first thing to fix, not the last.</strong> PageSpeed
                        Insights, WebPageTest and your browser&apos;s network panel all report it, but some include DNS,
                        connection and redirect time and some don&apos;t, so compare runs from the same tool. Time the request from
                        the command line or read it off a request waterfall, then repeat it with a warm cache, with a
                        cold cache, and from a region your visitors actually use. A slow document response is a server,
                        cache or network problem, and no amount of image compression or script deferral recovers it.
                        Once the response is fast, look at what happens inside it: PHP worker saturation under
                        concurrency, slow or repeated queries, blocking calls to external APIs during a page request,
                        and cron work running in the visitor&apos;s request instead of on a real scheduler.
                    </BlogText>
                    <BlogText>
                        For the database specifically, list the tables by size. When <code className="rounded bg-stone-100 px-1.5 py-0.5 text-sm">wp_postmeta</code>{" "}
                        or <code className="rounded bg-stone-100 px-1.5 py-0.5 text-sm">wp_options</code> is larger than{" "}
                        <code className="rounded bg-stone-100 px-1.5 py-0.5 text-sm">wp_posts</code>, something has been
                        accumulating: post revisions, orphaned metadata from a removed plugin, or transients written
                        with no expiry. Check the total size of autoloaded options as well, because those are read on
                        every single request whether the page needs them or not.
                    </BlogText>

                    <BlogQuote>
                        WordPress has no single speed ceiling. What you host it on, and how, is the actual variable.
                    </BlogQuote>

                    <BlogHeader>3. Verify cache layers</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            A cache dashboard can look healthy while visitors still receive slow or outdated pages. Check what is saved, what visitors receive when nothing is saved, and what happens after a change. A faster page is not useful if it shows yesterday&apos;s price.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Confirm anonymous HTML can be cached where business and identity rules permit it.",
                            "Measure cache hit and miss behavior at page, object, edge and browser layers.",
                            "Define when saved copies must refresh after content, stock, prices, login status or personalised information changes.",
                            "Exclude checkout, account and other sensitive dynamic paths correctly.",
                            "Retest warm and cold states and verify stale content or privacy leaks are not introduced.",
                        ]}
                    />
                    <BlogText>
                        The layers do different jobs and are worth separating in your head. A page cache stores the
                        rendered HTML so a repeat request skips PHP and the database entirely. An object cache, backed
                        by Redis or Memcached, keeps query and option results in memory between requests, which is what
                        helps signed-in and cart pages that cannot use a page cache. Browser caching only helps a
                        returning visitor. An edge or CDN cache moves the response closer to the visitor and is the
                        layer to check first when the complaint is regional. A cache that is bypassed on every request
                        because of a cookie, a query parameter or a session is worse than no cache, so confirm hit rate
                        rather than assuming the plugin is working.
                    </BlogText>

                    <BlogHeader>4. Update and tune on staging</BlogHeader>
                    <BlogText>
                        Maintain supported WordPress core, theme, plugin, PHP, database and server versions, but test
                        updates on a representative staging copy with backup and rollback. Version changes can improve
                        performance or expose compatibility defects. Verify memory, workers, database settings, CDN,
                        compression and transport from evidence, not a universal hosting price or configuration.
                    </BlogText>

                    <BlogHeader>5. Isolate theme and plugin work</BlogHeader>
                    <BlogText>
                        There is no safe maximum plugin count. One extension can add expensive queries, scripts or
                        remote calls; many small extensions may have little effect. In staging, profile hooks, queries,
                        assets, cron and external requests, then disable or replace one suspect at a time and repeat the
                        same test. Preserve required security, accessibility, commerce and editorial behavior. The
                        patterns, scorecard and consolidation table below show what to look for.
                        Page builders deserve a test of their own, covered in our{" "}
                        <Link href="/blog/elementor-kills-seo" className={inlineLinkClass}>Elementor SEO</Link>{" "}guide and in{" "}
                        <Link href="/blog/divi-theme-slow" className={inlineLinkClass}>how the Divi theme affects page speed</Link>.
                    </BlogText>
                    <BlogText>
                        Page builders deserve particular attention because of how they load. A builder registers its
                        framework stylesheet and script, plus the libraries behind its widgets, and those often end up
                        enqueued on routes that use none of the widgets in question. Open the network panel on a page
                        built from plain text and check which builder handles are still requested. Builders also wrap
                        content in nested container markup, which inflates the DOM node count and the style and layout
                        work the browser has to do on every render. You can count the nodes on any page from the
                        DevTools console with{" "}
                        <code className="rounded bg-stone-100 px-1.5 py-0.5 text-sm">document.querySelectorAll(&quot;*&quot;).length</code>{" "}
                        and compare a builder template against a plain one on the same site.
                    </BlogText>

                    <h3 id="patterns" className="mb-4 mt-8 text-xl font-bold text-charcoal">Plugin patterns worth checking first</h3>
                    <BlogText>
                        These are behaviors to look for in your own trace, not a ranking of products. Any of them can
                        be present or absent depending on version, settings and theme.
                    </BlogText>
                    <BlogList
                        items={[
                            "Assets enqueued unconditionally: a plugin registers its stylesheet and script on every route rather than only where its feature appears. Load a page that uses none of its functionality and see whether its files are still requested.",
                            "Commerce assets on non-commerce routes: cart, checkout and storefront scripts loading on an About page because the store is active site-wide.",
                            "Two plugins doing one job: two SEO plugins each writing their own titles, descriptions and canonical tags, or several form or share plugins running side by side.",
                            "Embeds and iframes: social feeds, review widgets, maps, chat and video that open third-party connections on every page load and fail slowly when the third party is down.",
                            "Maintenance work inside a visitor request: backups, scans, imports or feed fetches running on page load rather than on a real scheduler.",
                            "A caching plugin that is not actually caching: cookies, query parameters or session handling causing a bypass on most requests, so the cache reports hits you never receive.",
                        ]}
                    />
                    <BlogText>
                        <a href="https://wordpress.org/plugins/query-monitor/" target="_blank" rel="nofollow noopener noreferrer" className={inlineLinkClass}>Query Monitor</a>{" "}
                        helps diagnose slow requests on the server. It reports the database
                        queries fired during a single request with the component responsible for each, the hooks that
                        ran, HTTP API calls made during the request, and the scripts and styles enqueued.{" "}
                        <strong>The view that answers the question directly groups the database queries by component:</strong>{" "}
                        it shows which plugin, theme or core component is responsible for the queries in the
                        request you just loaded, which turns &quot;something is slow&quot; into a named row you can act
                        on. Load a representative route with it enabled on staging, read that panel, and you have
                        attribution instead of suspicion. Pair it with the DevTools Coverage panel for the browser side, which shows
                        how much of each delivered stylesheet and script the page actually executed.
                    </BlogText>

                    <h3 id="scorecard" className="mb-4 mt-8 text-xl font-bold text-charcoal">A keep, replace or remove scorecard</h3>
                    <div data-speakable="true">
                        <BlogText>
                            Once Query Monitor has given you per-plugin server time, you can triage instead of guess.
                            These bands are a working convention rather than a published standard, and they are read off
                            your own numbers, so they say nothing about anybody&apos;s product in general.
                        </BlogText>
                    </div>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: A keep, replace or remove scorecard">
                        <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">What you measured</th><th className="p-4">Verdict</th><th className="p-4">What to do</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><td className="p-4 font-bold">Under ~50ms server time, actively used</td><td className="p-4">Keep</td><td className="p-4">It is earning its place. Leave it alone</td></tr>
                                <tr><td className="p-4 font-bold">~50 to 200ms, actively used</td><td className="p-4">Replace or scope</td><td className="p-4">Look for a lighter equivalent, or load it only on the routes that need it</td></tr>
                                <tr><td className="p-4 font-bold">Over ~200ms, or unused for 30 days</td><td className="p-4">Remove</td><td className="p-4">Deactivate, retest, and delete once nothing depends on it</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        <strong>One prioritization rule does most of the work:</strong> anything sitting in the remove
                        column on your homepage <em>and</em> your checkout at the same time is the highest-value removal
                        on the list, because those are the two routes where cost compounds fastest per visitor. Start
                        there rather than at the top of an alphabetical plugin list.
                    </BlogText>

                    <h3 id="consolidate" className="mb-4 mt-8 text-xl font-bold text-charcoal">Why consolidating plugins often beats deleting one at a time</h3>
                    <BlogText>
                        Removing a rarely used plugin removes one feature. Collapsing several overlapping plugins into
                        one removes an entire framework: its stylesheet, its script, its options, its scheduled tasks
                        and its database tables in a single change. That is why a consolidation pass is normally the
                        higher-yield use of an afternoon, provided every capability and its data survives the move.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Why consolidating plugins often beats deleting one at a time">
                        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Overlap to look for</th><th className="p-4">Consolidated outcome</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><td className="p-4">Two SEO plugins active together</td><td className="p-4">One retained and configured, the other exported and fully removed</td></tr>
                                <tr><td className="p-4">Several form plugins from different eras</td><td className="p-4">One form plugin, with submissions and integrations migrated first</td></tr>
                                <tr><td className="p-4">Multiple share or social plugins</td><td className="p-4">Share links implemented once in the theme</td></tr>
                                <tr><td className="p-4">A slider plugin used on one page</td><td className="p-4">A CSS-only carousel or a static image, loaded only on that route</td></tr>
                                <tr><td className="p-4">A page builder used for one static page</td><td className="p-4">Core blocks, with the builder framework no longer requested there</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Migrate the data before you remove anything. Form entries, SEO metadata, <Link href="/blog/will-migrating-hurt-my-seo" className={inlineLinkClass}>redirect maps</Link> and
                        subscriber lists usually live inside the plugin that owns them, and deleting the plugin can take
                        them with it.
                    </BlogText>

                    <BlogHeader>Tools that make the WordPress layer measurable</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Browser tools stop at the response, so everything WordPress did to produce it stays invisible until you instrument the server. Five tools close that gap.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Query Monitor: the per-request view of queries, hooks and HTTP calls described above, plus PHP notices.",
                            "Site Health: supported versions, missing extensions, cron problems and object cache status, as a first pass before deeper profiling.",
                            "A server-side profiler or slow query log: for PHP time and query time the browser cannot see.",
                            "Chrome DevTools Coverage and Performance panels: unused CSS and JavaScript, long tasks and interaction delay on real templates.",
                            "The debug constants in wp-config, on staging only, to surface errors that a production page silently swallows.",
                        ]}
                    />
                    <BlogText>
                        For the remedies themselves, treat the category rather than the brand. Caching plugins such as
                        WP Rocket, W3 Total Cache or the free cache layer your host provides all aim at the same job:
                        serve rendered HTML without re-running PHP. Asset plugins such as Autoptimize combine and defer
                        CSS and JavaScript, which can break a builder or a form if applied blindly, so change one option
                        at a time. Image plugins such as ShortPixel or Imagify convert and resize on upload. Database
                        tools such as WP-Optimize clear revisions, spam and expired transients. A lightweight theme generally ships less markup and CSS than a multipurpose theme bundled with a builder, and the comparison worth making is on your own templates rather than on any recommendation. Measure each change in your own trace rather than trusting a vendor figure.
                    </BlogText>

                    <InsightBox variant="warning" label="Do not debug production by random deactivation">
                        Take a backup, use staging, record dependencies and keep rollback. Disabling a form, payment,
                        cache, security or consent component can improve a score while breaking the site. Delete rather
                        than merely deactivate anything you have decided to retire, since a deactivated plugin still
                        sits on disk and in the database and still needs security updates.
                    </InsightBox>

                    <BlogHeader>6. Optimize media, fonts and render path</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            This is the step where most measurable time comes back on a content site, and the most common mistake in it is lazy-loading the very image the page is judged on. Five checks cover media, fonts and whatever blocks the first paint. Do them after the server and cache work, or you will be optimizing around a slow response.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Serve correctly sized images with efficient formats and quality appropriate to the content.",
                            "Do not lazy-load the above-the-fold LCP image; let the browser discover it promptly.",
                            "Reserve dimensions for media and embeds to prevent layout shifts.",
                            "Reduce unused font families and weights and verify fallback behavior.",
                            "Inspect critical CSS, stylesheet order, preload choices and render-blocking assets.",
                        ]}
                    />
                    <BlogText>
                        The render-path work in this method is the same work behind a strong Lighthouse result, which{" "}
                        <Link href="/blog/how-to-achieve-100-pagespeed" className={inlineLinkClass}>our guide to improving a PageSpeed score</Link>{" "}
                        covers in the order the tooling reports it.
                    </BlogText>

                    <BlogHeader>7. Govern scripts and third parties</BlogHeader>
                    <BlogText>
                        Inventory tag managers, analytics, pixels, chat, heatmaps, video, maps, calendars, reviews and
                        experiments. Record owner, purpose, consent category, load condition, performance cost and
                        failure state. Remove, defer or replace only where the business and compliance scope permit it,
                        then retest the full journey.
                    </BlogText>

                    <BlogHeader>8. When to get help, or rebuild</BlogHeader>
                    <BlogText>
                        If the server is fast, the cache works and the heaviest plugins are gone but the site is still slow,
                        the theme or page builder is usually the limit. You can then rebuild lighter inside WordPress or move
                        to a different setup. A custom build isn&apos;t automatically fast either, so test it the same way.
                    </BlogText>
                    <BlogText>
                        Price the alternatives before you choose one. The{" "}
                        <Link href="/blog/wordpress-vs-custom-code-real-cost-3-years" className={inlineLinkClass}>three-year WordPress cost method</Link>{" "}
                        and the{" "}
                        <Link href="/blog/wordpress-migration-cost" className={inlineLinkClass}>WordPress migration cost breakdown</Link>{" "}
                        set out how to build both sides of that comparison, and our{" "}
                        <Link href="/services/wordpress-migration" className={inlineLinkClass}>WordPress migration service</Link>{" "}
                        describes the scope involved. For stores, the commerce path runs through{" "}
                        <Link href="/blog/woocommerce-too-slow" className={inlineLinkClass}>diagnosing WooCommerce performance</Link>{" "}
                        and our{" "}
                        <Link href="/services/woocommerce" className={inlineLinkClass}>WooCommerce migration service</Link>.
                    </BlogText>

                    <BlogHeader>Why the WordPress admin and editor are slow</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            A slow admin has different causes from a slow front end, because page caching doesn&apos;t help
                            anyone who is logged in. Every admin screen runs PHP and database queries from scratch, so the
                            usual causes are large autoloaded options, plugins that load on every admin screen, dashboard
                            widgets that fetch remote feeds, and no persistent object cache.
                        </BlogText>
                    </div>
                    <BlogText>
                        The editor also keeps talking to the server while it is open. WordPress&apos;s Heartbeat API polls
                        an admin-ajax handler every 15 to 120 seconds, and plugins can add their own work to each tick, so
                        several open editor tabs on a busy shared host add up. To find the cause, open Query Monitor on the
                        slow admin screen and look at its queries grouped by component, check Site Health for its persistent object cache
                        recommendation, and compare the screen with plugins switched off on staging.
                    </BlogText>

                    <BlogHeader>What a slow site costs you</BlogHeader>
                    <BlogText>
                        Visitors on a phone leave before the enquiry or booking page loads, and staff lose time every week
                        waiting on the editor, so fix the pages that take money first. Google uses Core Web Vitals in its
                        ranking systems but says good scores don&apos;t guarantee top rankings; read{" "}
                        <Link href="/blog/how-website-speed-affects-seo" className={inlineLinkClass}>how website speed affects SEO</Link>{" "}
                        before you blame speed for a traffic gap.
                    </BlogText>

                    <BlogHeader>How we help</BlogHeader>
                    <BlogText>
                        We run the measurement and plugin audit above and fix what the evidence supports, starting
                        with the pages that take enquiries, bookings or orders. When the site keeps slowing down
                        customers or staff after practical fixes, we rebuild it with an editor your team can use
                        without a developer, and move the content and URLs across. See{" "}
                        <Link href="/services/wordpress-migration" className={inlineLinkClass}>WordPress migration</Link>{" "}
                        and{" "}
                        <Link href="/services/wordpress" className={inlineLinkClass}>WordPress development services</Link>, or the{" "}
                        <Link href="/work/a-step-above-medical" className={inlineLinkClass}>A Step Above Medical case study</Link>{" "}
                        for a WordPress site rebuilt with online booking behind it.
                    </BlogText>
                    <BlogHeader>Primary sources</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 text-stone-700">
                        {sources.map((source) => (
                            <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>{source.name}</a></li>
                        ))}
                    </ul>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <CheckCircle2 className="mb-5 h-11 w-11 text-cognac" />
                        <h2 className="mb-3 font-serif text-3xl">Need help with a slow WordPress website?</h2>
                        <p className="mb-6 leading-relaxed text-stone-300">
                            Ask for a free speed audit of your slowest pages. We find what&apos;s slowing them down, then
                            give you a fixed price for the fix in writing before any work starts.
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

                    <section className="my-10">
                        <h2 className="mb-3 text-xl font-bold text-charcoal">Related reading</h2>
                        <p className="leading-relaxed text-stone-700">
                            If optimization runs out of room and migration is the remaining option, read the{" "}
                            <Link href="/blog/how-to-migrate-wordpress-to-nextjs" className={inlineLinkClass}>step-by-step WordPress to Next.js migration guide</Link>{" "}
                            alongside{" "}
                            <Link href="/blog/will-migrating-hurt-my-seo" className={inlineLinkClass}>what a migration does to search visibility</Link>.
                        </p>
                    </section>

                    {postFAQs.length > 0 && <BlogFaq faqs={postFAQs} />}
                    <TopicUpLink postId={postId} />

                    <RelatedPosts currentPostId={postId} />
                </article>
            </main>
        </>
    );
}
