import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Bot, CheckCircle2 } from "@/components/ui/EditorialIcons";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogList, BlogText, CodeWindow, ComparisonGrid, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = dynamicImport(() => import("@/components/ui/CalModalButton"));
const CrawlerBlindAnimation = dynamicImport(() => import("@/components/blog/CrawlerBlindAnimation"));

const postId = "lovable-site-not-showing-on-google";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "Lovable Site Not Showing on Google? A 2026 Diagnostic";
const description =
    "Lovable apps now support SSR or crawler pre-rendering. Check publishing, indexing, canonicals, metadata, content and Search Console before any rebuild.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    keywords: [
        "Lovable site not showing on Google",
        "Lovable SEO",
        "Lovable app indexing",
        "Lovable server side rendering",
        "Lovable Google Search Console",
        "do AI crawlers read JavaScript",
        "client side rendering SEO",
        "react SPA not indexed by Google",
        "bolt.new website SEO",
        "v0 website not indexed",
    ],
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-07-12",
        modifiedTime: "2026-12-22",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/lovable-site-not-showing-on-google")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "Lovable: optimize your app for SEO and AI search", url: "https://docs.lovable.dev/features/seo-aeo" },
    { name: "Lovable: publish your project", url: "https://docs.lovable.dev/features/publish" },
    { name: "Lovable: custom domains", url: "https://docs.lovable.dev/features/custom-domain" },
    {
        name: "Google Search Central: URL Inspection",
        url: "https://support.google.com/webmasters/answer/9012289",
    },
    { name: "OpenAI: crawlers and bots", url: "https://developers.openai.com/api/docs/bots" },
    { name: "Anthropic: does Anthropic crawl data from the web", url: "https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler" },
    { name: "Lovable: projects, newer and older app stacks", url: "https://docs.lovable.dev/features/projects/overview" },
    { name: "Lovable: upgrade a project to TanStack Start", url: "https://docs.lovable.dev/features/upgrade-to-tanstack-start" },
    {
        name: "Vercel: the rise of the AI crawler (December 17, 2024)",
        url: "https://vercel.com/blog/the-rise-of-the-ai-crawler",
    },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            description,
            image: ogImageUrlForPath("/blog/lovable-site-not-showing-on-google"),
            datePublished: "2026-07-12",
            dateModified: "2026-12-22",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                knowsAbout: ["AI site builders", "Server-side rendering", "Technical SEO", "Next.js"],
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "SEO and AEO",
            inLanguage: "en-US",
            wordCount: 2081,
            timeRequired: "PT10M",
            about: [
                { "@type": "Thing", "name": "Lovable", "sameAs": ["https://lovable.dev/"] },
                { "@type": "Thing", "name": "Server-Side Rendering", "sameAs": ["https://en.wikipedia.org/wiki/Server-side_scripting"] },
                { "@type": "Thing", "name": "Search Indexing", "sameAs": ["https://en.wikipedia.org/wiki/Search_engine_indexing"] },
                { "@type": "Thing", "name": "Next.js", "sameAs": ["https://nextjs.org/", "https://en.wikipedia.org/wiki/Next.js"] },
            ],
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: sources.map((source) => ({ "@type": "CreativeWork", ...source })),
        },
        {
            "@type": "WebPage",
            "@id": `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            datePublished: "2026-07-12",
            dateModified: "2026-12-22",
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

const sourceLinkClass =
    "font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac";

export default function LovableSiteNotShowingPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "Lovable indexing")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <div className="mb-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-cognac">
                            <Bot className="h-4 w-4" /> SEO and AEO
                        </div>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Lovable Site Not Showing on Google? <span className="italic text-cognac">Diagnose It First</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            On current Lovable, an empty page for crawlers is usually not your problem. Apps created
                            from May 13, 2026 use TanStack Start and return finished pages from the server, and older React and
                            Vite projects are pre-rendered (built in advance) for verified search and AI crawlers. That leaves
                            the duller explanations, which are also the fixable ones: the project was never publicly
                            published, you&apos;re checking a lovable.app address that can&apos;t be indexed instead of
                            your custom domain, or the page is indexed and simply isn&apos;t ranking. So do this first:
                            publish the project, use your own domain, then run that address through URL Inspection in Search Console.
                            Do all three before anyone quotes you for a rebuild.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Published July 12, 2026. Re-checked against current Lovable, Google, Chrome, OpenAI,
                            Anthropic and Vercel sources on December 22, 2026.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="lovable-site-not-showing-on-google" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="lovable-site-not-showing-on-google" published="2026-07-12" readTime="10 min read" linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/" />

                    <div className="my-10">
                        <CrawlerBlindAnimation />
                    </div>

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">The current rendering model</h2>
                        <BlogList
                            items={[
                                "Lovable says new apps created from May 13, 2026 (June 22, 2026 in Enterprise workspaces) use TanStack Start with server-side rendering.",
                                "Older React and Vite projects use on-request pre-rendering on deployed public URLs for verified search, social and AI crawlers.",
                                "Older projects can switch: Lovable's upgrade to TanStack Start usually costs 10 to 35 credits, and you can revert it from version history.",
                                "Unpublished projects, projects with restricted access and branded workspace URLs never appear in search. Lovable says to connect a custom domain to build search presence.",
                                "Getting the technical side right does not guarantee Google indexes you, ranks you, or that an AI quotes you.",
                            ]}
                        />
                    </section>

                    <BlogText>
                        Before any of that, find out which of Lovable&apos;s two rendering paths your project is on,
                        because they fail differently and they test differently. Ask Lovable in the project chat
                        &ldquo;What stack is this project on?&rdquo;, or open package.json in the Code tab: a newer app
                        lists @tanstack/react-start and an older one doesn&apos;t. A project made from a template or a
                        remix keeps the stack it started with, even if you created it recently.
                    </BlogText>

                    <ComparisonGrid
                        left={{
                            label: "Older React or Vite project",
                            items: [
                                "Created before May 13, 2026, or from an older template or remix",
                                "Verified search and AI crawlers get pre-rendered HTML",
                                "Everyone else gets the single-page app shell",
                                "Your own fetch shows the shell, not what Googlebot receives",
                            ],
                        }}
                        right={{
                            label: "New app on TanStack Start",
                            items: [
                                "Created from May 13, 2026 onward",
                                "Server-rendered HTML returned to all requests",
                                "Your own fetch and Googlebot see the same thing",
                                "Still no promise of indexing, ranking or citation",
                            ],
                        }}
                    />

                    <BlogHeader>The 60-second output test</BlogHeader>
                    <BlogText>
                        Four checks, all free, in the order that tells you the most for the least effort.
                    </BlogText>
                    <BlogList
                        items={[
                            "View source, not Inspect. On the live page press Ctrl+U, then Ctrl+F for your main headline, so you see what the server sent, not what JavaScript built. Inspect shows the page after JavaScript has run, which is the one view that can't answer this question.",
                            "Fetch it as an ordinary client. Run the curl below and read what comes back. On an older React or Vite project you will see the single-page app shell, a blank page that only fills in after its scripts run: a near-empty body whose only real element is a mount point, usually <div id=\"root\"></div>, with your content nowhere in the response. That exact string is what to search the output for.",
                            "Ask Google what it actually received. Search Console, URL Inspection, then View crawled page. This is the authoritative answer for Google and it beats every third-party scanner.",
                            "Run the Agentic Browsing checks in PageSpeed Insights, which test how well AI browsing tools can use your page. The category is experimental, needs Chrome 150 or later, and reports a ratio of checks passed rather than a score out of 100.",
                        ]}
                    />

                    <CodeWindow filename="terminal" label="fetch your page the way GPTBot does">{`curl -sS -A "GPTBot" https://yoursite.com/ | head -c 2000`}</CodeWindow>

                    <InsightBox variant="warning" label="Why that curl can lie to you">
                        This is the trap in most Lovable SEO advice, including the earlier version of this page. Older
                        React and Vite projects get Lovable&apos;s on-request pre-rendering, and the documentation says
                        it is served only to search and AI crawlers it has verified. Setting a user-agent header on
                        your laptop does not make you verified. So you fetch your own site, get the app shell back, and
                        conclude Google sees an empty page, while Googlebot may be receiving fully pre-rendered HTML.
                        Run it anyway, because it tells you what an unverified agent receives and that is a real
                        audience. Just do not use it as evidence about Google. Use URL Inspection for that.
                    </InsightBox>

                    <BlogHeader>We ran this test on two Lovable sites</BlogHeader>
                    <BlogText>
                        An ordinary request got the full page from the new stack and an empty page from the browser-only
                        one, every time. Google&apos;s own tool saw the content on both. We built two small test sites on
                        Lovable&apos;s free plan, gave each page a made-up phrase, and repeated the checks on December 22, 2026.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: We ran this test on two Lovable sites">
                        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Check</th><th className="p-4">New stack (TanStack Start)</th><th className="p-4">Browser-only (React and Vite)</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">Ordinary request for the page</th><td className="p-4">Headline and phrase present, 6 of 6</td><td className="p-4">Empty root element, 0 of 6</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Same request, asking for Markdown</th><td className="p-4">Headline and phrase present, 6 of 6</td><td className="p-4">Headline and phrase present, 6 of 6</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Google Rich Results Test</th><td className="p-4">Headline and phrase present, 2 of 2</td><td className="p-4">Headline and phrase present, 4 of 4</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">A page that doesn&apos;t exist</th><td className="p-4">404, as it should be</td><td className="p-4">200 with an empty page</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Sitemap and canonical tag</th><td className="p-4">Not there</td><td className="p-4">Not there</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        A blank result from your own fetch doesn&apos;t prove Google sees a blank page. It shows what a tool
                        gets if it asks for ordinary HTML and doesn&apos;t run JavaScript. The Markdown row is the way
                        around that: Lovable&apos;s documentation says any client that asks for Markdown gets a Markdown
                        version, on both stacks. Claude&apos;s web reader read all four test pages that way.
                    </BlogText>
                    <CodeWindow filename="terminal" label="ask for the markdown version of your page">{`curl -s -H "Accept: text/markdown" https://yoursite.com/`}</CodeWindow>
                    <BlogText>
                        The missing-page row needs a fix on a browser-only site. A 200 tells an ordinary visitor or tool that a
                        mistyped or deleted address is a real page, and Google calls that a soft 404. Ask Lovable for a
                        sitemap and canonical tags too, because neither test site came with them.
                    </BlogText>
                    <BlogText>
                        Two limits. The browser-only site is a new project we asked Lovable to build that way, not one of
                        its original older projects. And the test can&apos;t tell whether Google&apos;s tool ran the JavaScript
                        or was sent a pre-rendered copy. To repeat the check on your site, open Google&apos;s{" "}
                        <a href="https://search.google.com/test/rich-results" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Rich Results Test</a>,
                        enter your address, choose View tested page and search the HTML for your headline. It works without
                        a Search Console account.
                    </BlogText>

                    <BlogHeader>Step 1: confirm the project is eligible to be indexed</BlogHeader>
                    <BlogText>
                        These checks apply to both stacks. Before debugging anything, establish whether the URL is allowed to be indexed at all. Lovable&apos;s documentation says unpublished projects, projects with restricted access and branded workspace URLs never appear in search, so if that is the address you have been checking, nothing you do to the content will help. Confirm the published canonical host, its status code, the robots directives and the sitemap contents. Searching your own lovable.app address or domain name only tells you whether Google has the site at all; ranking for a topic is a separate test, covered in Step 5.
                    </BlogText>
                    <BlogList
                        items={[
                            "Publish the current version to a public URL. Lovable says unpublished, private and branded workspace URLs are not indexable.",
                            "Open the intended canonical host and confirm the page returns the expected content and a successful status.",
                            "Check for a sitewide noindex meta tag, X-Robots-Tag header or robots.txt rule that blocks the page.",
                            "Confirm that the sitemap exists, uses the intended host and contains the page's current canonical URL.",
                            "Choose one main custom domain and forward your other connected addresses to it where Lovable supports that, so Google indexes the address you want.",
                        ]}
                    />

                    <InsightBox variant="info" label="The two-addresses problem">
                        Lovable can leave you with more than one address for the same site: the published lovable.app
                        URL and the custom domain you connected later. If both stay reachable, Google can settle on the
                        one you did not want and keep it. Decide which host is canonical, point the others at it, and
                        make the sitemap and the canonical tags agree.
                    </InsightBox>

                    <BlogHeader>Step 2: use Lovable&apos;s current review</BlogHeader>
                    {/* 8 Oct 2026: this list used to include performance, accessibility and mobile usability.
                        Lovable's SEO docs now say the review no longer runs Lighthouse audits and doesn't report
                        on those three, and point to PageSpeed Insights instead. */}
                    <BlogText>
                        Lovable&apos;s SEO and AI search review checks metadata, Open Graph data, structured data,
                        content structure, robots.txt, sitemap and indexing. It no longer runs Lighthouse, so it
                        doesn&apos;t report on page speed, accessibility or mobile usability; Lovable sends you to
                        PageSpeed Insights for those. Published projects receive additional live checks. The first scan
                        starts on its own; after a material change, click Scan again so the result reflects your latest
                        code.
                    </BlogText>
                    <BlogText>
                        Lovable also documents a Google Search Console workflow when its connector is enabled. Verify
                        the intended property, publish the latest routes and submit the current sitemap. A passing
                        platform scan is useful technical evidence, not a promise that a page will rank. Run the
                        speed checks in PageSpeed Insights the way our{" "}
                        <Link href="/blog/how-to-achieve-100-pagespeed" className="text-cognac hover:underline">
                            repeatable PageSpeed process
                        </Link>{" "}
                        describes, with the profile and run count written down.
                    </BlogText>

                    <BlogHeader>Step 3: inspect what Google fetched</BlogHeader>
                    <BlogText>
                        URL Inspection in Search Console shows what Googlebot actually received. Enter the exact address you want indexed. Review index status, the
                        user-declared and Google-selected canonical, crawl state and the crawled page. Test the live
                        URL when appropriate. A third-party scanner or a normal curl request can&apos;t give you this. If the status reads
                        &ldquo;Crawled - currently not indexed&rdquo; or &ldquo;Discovered - currently not
                        indexed&rdquo;, Google knows the page and hasn&apos;t indexed it, which points to Steps 4 and 5
                        rather than to rendering.
                    </BlogText>
                    <BlogText>
                        The crawl, index and rendered-output group in our{" "}
                        <Link href="/blog/why-competitor-outranks-you" className="text-cognac hover:underline">
                            competitor ranking gap analysis
                        </Link>{" "}
                        works from the same evidence, on any stack.
                    </BlogText>
                    <BlogText>
                        Lovable says pre-rendering for older React and Vite projects is limited to verified crawlers,
                        while unverified agents receive the regular single-page app. Newer TanStack Start apps return server-rendered
                        HTML more broadly. First identify the project stack and hosting path, then test the correct
                        output.
                    </BlogText>

                    <BlogHeader>Step 4: validate page-level signals</BlogHeader>
                    <BlogText>
                        Once the page can be indexed, these six checks decide whether it deserves to rank, ending with whether it beats the pages already indexed.
                    </BlogText>
                    <BlogList
                        items={[
                            "Write a unique, accurate title and useful search description for each important route.",
                            "Use one clear page topic, descriptive headings, visible factual copy and meaningful internal links.",
                            "Set an accurate self-referencing canonical unless a deliberate consolidation strategy says otherwise.",
                            "Use structured data only where it matches visible content and the relevant search-engine policy.",
                            "Give important images descriptive alt text and keep the mobile experience usable and accessible.",
                            "Check whether the page actually satisfies the query better than indexed competitors.",
                        ]}
                    />
                    <BlogText>
                        The mobile experience in that list is measured, not judged by eye. Our guide to{" "}
                        <Link href="/blog/core-web-vitals-explained" className="text-cognac hover:underline">
                            Core Web Vitals
                        </Link>{" "}
                        covers which field metrics to read and at what percentile.
                    </BlogText>

                    <BlogHeader>Step 5: separate indexing from ranking</BlogHeader>
                    <BlogText>
                        An indexed page can still receive no impressions because demand, intent, content quality,
                        competition, links, location or SERP presentation work against it. Compare pages and queries in
                        Search Console. Do not diagnose a rendering failure from “zero traffic” alone. If the change
                        overlaps a Google rollout, check the dates against our{" "}
                        <Link href="/blog/google-algorithm-updates" className="text-cognac hover:underline">
                            record of Google&apos;s core updates
                        </Link>
                        .
                    </BlogText>
                    <BlogText>
                        Google says JavaScript sites should use unique titles and descriptions, meaningful HTTP status
                        codes, crawlable links and careful canonical handling. Server-side or pre-rendering can help
                        users and crawlers, but Google also processes JavaScript. Architecture is one input, not an
                        automatic index or rank decision.
                    </BlogText>
                    <BlogText>
                        After you fix something, open URL Inspection for the exact URL, run the live test and click
                        Request indexing. Google doesn&apos;t say how long that takes. If the page still isn&apos;t
                        indexed after all five steps, the four conditions below decide whether a rebuild is the answer.
                    </BlogText>

                    <BlogHeader>When a migration is actually justified</BlogHeader>
                    <BlogText>
                        Four conditions have to hold at once, and the search consequences are covered separately in{" "}
                        <Link href="/blog/will-migrating-hurt-my-seo" className="text-cognac hover:underline">
                            what a migration does to search visibility
                        </Link>{" "}
                        and in what goes into{" "}
                        <Link href="/blog/website-migration-cost-2026" className="text-cognac hover:underline">
                            costing a website migration
                        </Link>
                        .
                    </BlogText>
                    <BlogList
                        items={[
                            "The platform you are on cannot meet a requirement you have written down about rendering, routing, integrations, accessibility, speed or governance.",
                            "The residual problem remains after current Lovable publishing and SEO controls are configured and verified.",
                            "The team accepts the new editing workflow, hosting, maintenance, security and total operating cost.",
                            "The migration plan covers the routes, the data, forms, logins, integrations, analytics, consent, redirects, testing and how to roll back.",
                        ]}
                    />
                    <BlogText>
                        Next.js can be an appropriate destination, but it does not automatically produce correct
                        metadata, fast pages, rankings or citations. Preserve stable URLs where practical, document
                        every URL disposition and define measurable acceptance in the signed scope. The stack we build
                        on is described in our note on{" "}
                        <Link href="/blog/nextjs-sanity-stack" className="text-cognac hover:underline">
                            pairing Next.js with Sanity
                        </Link>
                        , and the route-by-route method in{" "}
                        <Link href="/blog/how-to-migrate-wordpress-to-nextjs" className="text-cognac hover:underline">
                            migrating a site to Next.js
                        </Link>
                        .
                    </BlogText>
                    <BlogText>
                        Delivery sits under{" "}
                        <Link href="/services/custom-engineering" className="text-cognac hover:underline">
                            custom engineering
                        </Link>{" "}
                        and, for a CMS-backed rebuild,{" "}
                        <Link href="/services/wordpress-migration" className="text-cognac hover:underline">
                            our migration service
                        </Link>
                        . Scope tiers are on the{" "}
                        <Link href="/pricing" className="text-cognac hover:underline">
                            pricing page
                        </Link>{" "}
                        and finished builds on the{" "}
                        <Link href="/work" className="text-cognac hover:underline">
                            work page
                        </Link>
                        .
                    </BlogText>

                    <BlogHeader>Do ChatGPT and Claude crawlers run JavaScript?</BlogHeader>
                    <BlogText>
                        Neither OpenAI nor Anthropic documents whether its crawlers run JavaScript, so keep the content
                        that matters in the HTML your server sends. The most-cited measurement is Vercel&apos;s crawler
                        analysis, which found that ChatGPT&apos;s and Claude&apos;s crawlers fetched JavaScript files,
                        11.5 and 23.8 percent of their requests, without executing them. That is a real finding from a
                        large sample. It was also published on December 17, 2024, which is a long time ago in this
                        particular area.
                    </BlogText>
                    <BlogText>
                        OpenAI&apos;s bots page and Anthropic&apos;s crawler help page each name their agents and what
                        they&apos;re for, and neither says anything about JavaScript.
                        Treat every confident blanket claim about what AI crawlers can render as undated until someone
                        shows you the date. The safe design does not change either way: keep the content that matters
                        in the HTML your server sends, then read your own logs to see which agents actually requested
                        the page. The wider glossary entry sits in our{" "}
                        <Link href="/blog/aeo-web-performance-glossary" className="text-cognac hover:underline">
                            AEO and web performance glossary
                        </Link>
                        .
                    </BlogText>

                    <BlogHeader>Do AI discovery files guarantee citations?</BlogHeader>
                    <BlogText>
                        No. Lovable includes AI-oriented checks and documents crawlable output for named AI crawlers.
                        An llms.txt file, Markdown view, schema block or framework can make information easier to
                        discover or interpret, but no such control guarantees crawling, use, recommendation or
                        citation by an external AI product. What we do build in, and why, is set out in our{" "}
                        <Link href="/blog/aeo-playbook-built-into-every-website" className="text-cognac hover:underline">
                            answer-engine playbook
                        </Link>{" "}
                        and on our{" "}
                        <Link href="/ai-info" className="text-cognac hover:underline">
                            AI information page
                        </Link>
                        .
                    </BlogText>

                    <BlogHeader>Primary sources</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 text-stone-700">
                        {sources.map((source) => (
                            <li key={source.url}>
                                <a href={source.url} target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>
                                    {source.name}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <p className="mt-6 text-xs leading-relaxed text-stone-500">
                        Correction, July 24, 2026: an earlier version of this article said Lovable, Bolt and Replit all
                        deliver an empty shell to every crawler, and presented migrating to Next.js as the fix.
                        Lovable&apos;s documentation contradicts that, and the byte counts quoted were not reproducible.
                        The article was rewritten around the documented behavior. Sources rechecked December 22, 2026.
                    </p>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <CheckCircle2 className="mb-5 h-11 w-11 text-cognac" />
                        <h2 className="mb-3 text-3xl font-bold">Book a call with the founders</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            We will verify the live Lovable deployment, Search Console evidence and current product
                            controls first. If a rebuild is justified, the plan names routes, integrations, acceptance
                            tests, ownership, launch controls and support. Our website builds are a fixed price from $1,500 for up to 7 pages, and
                            the custom work is yours once it&apos;s paid for.
                        </p>
                        <CalModalButton className="inline-flex items-center gap-2 rounded-full bg-cognac px-6 py-3 font-bold text-white transition hover:bg-cognac/90">
                            Book a 15-min call <ArrowRight className="h-5 w-5" />
                        </CalModalButton>
                    </section>

                    <BlogFaq faqs={postFAQs} heading="Frequently asked questions" />
                    <TopicUpLink postId={postId} />

                    <RelatedPosts currentPostId={postId} />
                </article>
            </main>
        </>
    );
}
