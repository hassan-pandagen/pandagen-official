import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { datasetSchemas } from "@/data/datasets";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import lazyLoad from "next/dynamic";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import {
    BlogAuthor,
    BlogHeader,
    BlogText,
} from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import { asOf, spec } from "@/data/spec-facts";
import type { Metadata } from "next";

const emdashFAQs = blogPosts.find((post) => post.id === "cloudflare-emdash-wordpress-replacement")?.faqs ?? [];

// 4 Oct 2026: rewritten for EmDash 1.0. Version, sandbox limits and the registry
// count come from spec-facts.json, each read off the source that day.
// 8 Dec 2026: import test added (#import-test, docs/research/datasets/emdash-wordpress-import).
// 23 Dec 2026: rewritten shorter; version, registry count, GitHub, npm and sandbox limits reread (subrequest limit now 30).
// 8 Dec 2026: version, registry count, npm and GitHub figures reread (tothbot refresh); sandbox limits and docs not reread.
const v = (id: string) => spec(id).value;

const RelatedPosts = lazyLoad(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = lazyLoad(() => import("@/components/ui/CalModalButton"));

export const dynamic = "force-static";

const pageTitle = "Is Cloudflare EmDash a WordPress Replacement?";
const pageDescription = "EmDash vs WordPress: what it costs, what a test migration lost, plugin limits, and when to stay on WordPress, try EmDash or rebuild your site.";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    alternates: {
        canonical: "/blog/cloudflare-emdash-wordpress-replacement",
    },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "Cloudflare EmDash",
        "EmDash CMS",
        "WordPress replacement 2026",
        "WordPress alternative",
        "EmDash vs WordPress",
        "Cloudflare CMS",
        "WordPress migration",
        "EmDash production ready",
    ],
    openGraph: {
        title: pageTitle,
        description: pageDescription,
        type: "article",
        publishedTime: "2026-04-04",
        modifiedTime: "2026-12-23T00:00:00-05:00",
        authors: ["Hassan Jamal"],
        url: "https://www.pandacodegen.com/blog/cloudflare-emdash-wordpress-replacement",
        images: [ogImageForPath("/blog/cloudflare-emdash-wordpress-replacement")],
    },
    twitter: {
        card: "summary_large_image",
        title: pageTitle,
        description: pageDescription,
    },
};

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        ...datasetSchemas("cloudflare-emdash-wordpress-replacement"),
        {
            "@type": "Article",
            "@id": "https://www.pandacodegen.com/blog/cloudflare-emdash-wordpress-replacement#article",
            "headline": pageTitle,
            "description": pageDescription,
            "image": ogImageUrlForPath("/blog/cloudflare-emdash-wordpress-replacement"),
            "datePublished": "2026-04-04T00:00:00-05:00",
            "dateModified": "2026-12-23T00:00:00-05:00",
            "author": {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                "name": "Hassan Jamal",
                "jobTitle": "Co-founder and Lead Engineer",
                "url": "https://www.pandacodegen.com/about/hassan",
                "image": { "@type": "ImageObject", "url": "https://www.pandacodegen.com/team/hassan.png", "width": 400, "height": 400 },
                "knowsAbout": ["Content management systems", "WordPress", "Cloudflare Workers", "Astro", "TypeScript", "Website migration", "Technical SEO"],
                "sameAs": [
                    "https://www.linkedin.com/in/hassan-jamal-713ba6228/",
                    "https://github.com/hassan-pandagen",
                ],
            },
            "wordCount": 2300,
            "timeRequired": "PT9M",
            "publisher": { "@id": "https://www.pandacodegen.com/#organization" },
            "mainEntityOfPage": { "@id": "https://www.pandacodegen.com/blog/cloudflare-emdash-wordpress-replacement#webpage" },
            "articleSection": "WordPress",
            "keywords": [
                "Cloudflare EmDash",
                "EmDash CMS",
                "WordPress replacement 2026",
                "EmDash vs WordPress",
                "WordPress migration",
            ],
            "about": [
                {
                    "@type": "Thing",
                    "name": "EmDash",
                    "description": "Content management system that runs on Cloudflare Workers or a compatible Node.js environment",
                },
                { "@type": "Thing", "name": "WordPress", "description": "Content management system" },
                { "@type": "Thing", "name": "Website migration" },
                { "@type": "Thing", "name": "Core Web Vitals" },
            ],
            "inLanguage": "en-US",
            "speakable": {
                "@type": "SpeakableSpecification",
                "cssSelector": ["h1", "h2", "[data-speakable='true']"],
            },
            "citation": [
                {
                    "@type": "CreativeWork",
                    "name": "EmDash 1.0 (the project's own announcement)",
                    "url": "https://emdashcms.com/blog/emdash-1-0",
                },
                {
                    "@type": "CreativeWork",
                    "name": "Cloudflare: Introducing EmDash",
                    "url": "https://blog.cloudflare.com/emdash-wordpress/",
                },
                {
                    "@type": "CreativeWork",
                    "name": "Cloudflare: EmDash 1.0, the stable CMS with a secure plugin registry",
                    "url": "https://blog.cloudflare.com/emdash-cms-plugin-registry/",
                },
                {
                    "@type": "SoftwareSourceCode",
                    "name": "EmDash official repository and status",
                    "url": "https://github.com/emdash-cms/emdash",
                },
                {
                    "@type": "CreativeWork",
                    "name": "EmDash docs: Configure the plugin sandbox",
                    "url": "https://docs.emdashcms.com/deployment/plugin-sandbox/",
                },
                {
                    "@type": "CreativeWork",
                    "name": "EmDash docs: Migrate from WordPress",
                    "url": "https://docs.emdashcms.com/migration/from-wordpress/",
                },
                {
                    "@type": "CreativeWork",
                    "name": "Cloudflare: Introducing Vinext 1.0",
                    "url": "https://blog.cloudflare.com/vinext-nextjs-on-vite/",
                },
                {
                    "@type": "CreativeWork",
                    "name": "Patchstack: State of WordPress Security 2025",
                    "url": "https://patchstack.com/whitepaper/state-of-wordpress-security-in-2025/",
                },
                {
                    "@type": "CreativeWork",
                    "name": "Google Search Central: Understanding page experience",
                    "url": "https://developers.google.com/search/docs/appearance/page-experience",
                },
                {
                    "@type": "CreativeWork",
                    "name": "Google Search Central: Site moves with URL changes",
                    "url": "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes",
                },
                {
                    "@type": "CreativeWork",
                    "name": "Google Search Status Dashboard: March 2026 core update",
                    "url": "https://status.search.google.com/incidents/7eTbAa2jWdToLkraZj5y",
                },
            ],
        },
        {
            "@type": "WebPage",
            "@id": "https://www.pandacodegen.com/blog/cloudflare-emdash-wordpress-replacement#webpage",
            "url": "https://www.pandacodegen.com/blog/cloudflare-emdash-wordpress-replacement",
            "name": pageTitle,
            "description": pageDescription,
            "isPartOf": { "@id": "https://www.pandacodegen.com/#website" },
            "primaryImageOfPage": { "@type": "ImageObject", "url": ogImageUrlForPath("/blog/cloudflare-emdash-wordpress-replacement") },
            "datePublished": "2026-04-04T00:00:00-05:00",
            "dateModified": "2026-12-23T00:00:00-05:00",
            "breadcrumb": { "@id": "https://www.pandacodegen.com/blog/cloudflare-emdash-wordpress-replacement#breadcrumb" },
            "inLanguage": "en-US",
        },
        {
            "@type": "FAQPage",
            "@id": "https://www.pandacodegen.com/blog/cloudflare-emdash-wordpress-replacement#faq",
            "mainEntity": emdashFAQs.map((faq) => ({
                "@type": "Question",
                "name": faq.question,
                "acceptedAnswer": { "@type": "Answer", "text": faq.answer },
            })),
        },
    ],
};

const sourceLinkClass = "font-medium text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac";
const internalLinkClass = "text-charcoal underline decoration-stone-400 underline-offset-4 transition-colors hover:text-cognac";

export default function CloudflareEmDashPage() {
    return (
        <>
            <main className="relative min-h-screen overflow-x-hidden bg-paper pt-16 pb-10 text-charcoal selection:bg-stone-200 selection:text-stone-900 md:pt-32 md:pb-20">
                <div className="pointer-events-none fixed inset-0 z-50 bg-noise opacity-[0.03]" />

                <article className="mx-auto max-w-3xl rounded-2xl border border-stone-200 bg-white px-6 py-10 shadow-xs sm:px-8 md:px-14">
                    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

                    <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/cloudflare-emdash-wordpress-replacement#breadcrumb"} items={postCrumbs("cloudflare-emdash-wordpress-replacement", "Cloudflare EmDash vs WordPress")} />

                    <Link href="/blog" className="mb-8 inline-flex items-center gap-2 text-charcoal transition-colors hover:text-cognac">
                        <ArrowLeft className="h-4 w-4" />
                        Back to Blog
                    </Link>

                    <header data-article-hero="split" className="mb-10">
                        <div data-article-hero-copy>
                        <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-cognac">Platform readiness</p>
                        <h1 className="mb-5 text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl">
                            Is Cloudflare EmDash a WordPress <span className="font-serif font-normal italic text-cognac">Replacement?</span>
                        </h1>

                        <p className="mb-6 text-xl leading-relaxed text-stone-600">
                            For most small businesses, not yet. If you use a page builder or a bought theme, stay on WordPress. EmDash is Cloudflare&apos;s free, open-source alternative to WordPress. The core is stable and worth a trial if you have a developer who works in Astro, but it has no page builder, no themes to switch between and far fewer plugins ({v("emdash-registry-plugin-count")} on 23 December 2026). We converted WordPress&apos;s own test file into it: the posts and images arrived, but <a href="#import-test" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">the comments and menus didn&apos;t</a>.
                        </p>

                        <BlogAuthor
                            postId="cloudflare-emdash-wordpress-replacement" published="2026-04-04"
                            readTime="9 min read"
                            linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/"
                        />
                        <p className="mt-2 text-xs text-stone-500">Release, plugin, GitHub and download figures and the plugin limits were read on December 23, 2026. The import test ran on December 8, 2026 with EmDash 1.7.1.</p>
                        </div>
                        <div data-article-hero-screen>
                            <BlogCoverFigure id="cloudflare-emdash-wordpress-replacement" />
                        </div>
                    </header>

                    <div className="space-y-8">
                    <BlogHeader id="what-is-emdash">What is Cloudflare EmDash?</BlogHeader>
                    <BlogText>
                        EmDash is a free, open-source system for running a website (a content management system, or CMS), released by Cloudflare on 1 April 2026. Like WordPress, it gives you an admin area where you write pages and posts, upload images and manage users. Unlike WordPress, the site itself has to be built with <a href="https://astro.build/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Astro</a>, a toolkit your developer uses to build the site.
                    </BlogText>
                    <BlogText>
                        Version 1.0 came out on 28 September 2026, and Cloudflare calls it <a href="https://blog.cloudflare.com/emdash-cms-plugin-registry/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">ready to power a production website</a>. The current release is {v("emdash-current-version")}.
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>It suits:</strong> a team with a developer who already works in Astro and wants plugins that can only touch what you approve.</li>
                        <li><strong>It doesn&apos;t suit:</strong> an owner who changes the design with a page builder or a bought theme. EmDash has neither.</li>
                    </ul>

                    <BlogHeader id="emdash-vs-wordpress">EmDash vs WordPress</BlogHeader>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: EmDash vs WordPress">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><td className="p-4"></td><th scope="col" className="p-4">WordPress</th><th scope="col" className="p-4">EmDash</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Changing the design</th><td className="p-4 align-top">Themes and page builders you can buy and switch</td><td className="p-4 align-top">A developer edits the Astro project</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Writing and editing</th><td className="p-4 align-top">Block editor, or the page builder you chose</td><td className="p-4 align-top">Add, reorder and edit blocks a developer set up, and change text in place</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Updates</th><td className="p-4 align-top">Core security releases can install themselves; you or your host update plugins</td><td className="p-4 align-top">A developer updates the project and publishes it again</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Plugins</th><td className="p-4 align-top">A very large directory</td><td className="p-4 align-top">{v("emdash-registry-plugin-count")} in its registry on 23 December 2026</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">What a plugin can touch</th><td className="p-4 align-top">Usually the whole site</td><td className="p-4 align-top">Only what it asks for and you approve</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Hosting</th><td className="p-4 align-top">Almost any web host</td><td className="p-4 align-top">Cloudflare, or your own server running Node.js, software your developer or host sets up</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Finding help</th><td className="p-4 align-top">Many developers and agencies know it</td><td className="p-4 align-top">It reached version 1.0 in 2026, so experience is limited</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Software cost</th><td className="p-4 align-top">Free</td><td className="p-4 align-top">Free to use and change, under a standard open licence (MIT)</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Main risk</th><td className="p-4 align-top">Plugins that nobody updates</td><td className="p-4 align-top">A young project with few people to call</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        So it&apos;s an alternative for some WordPress sites, not a drop-in successor. If your booking, membership or shop runs on WordPress plugins, check that each one has an EmDash equivalent before you go further. Look at payments and stock for a shop, calendar and deposits for bookings, and logins and renewals for memberships.
                    </BlogText>

                    <BlogHeader id="pricing">What does EmDash cost?</BlogHeader>
                    <BlogText>
                        The software is free. You pay for hosting and for the developer who builds and looks after the site. Workers is Cloudflare&apos;s hosting, and a sandboxed plugin is one that runs with limited access.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: What does EmDash cost?">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Cost</th><th scope="col" className="p-4">What you pay</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">EmDash itself</th><td className="p-4 align-top">Nothing</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Hosting on Cloudflare, no sandboxed plugins</th><td className="p-4 align-top">New projects run on the free Workers plan, within its limits</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Hosting on Cloudflare with sandboxed plugins</th><td className="p-4 align-top">The <a href="https://developers.cloudflare.com/workers/platform/pricing/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Workers Paid plan</a>, from $5 a month, plus any use above what&apos;s included</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Hosting on your own Node.js server</th><td className="p-4 align-top">Whatever the server costs</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Moving from WordPress</th><td className="p-4 align-top">A quote, based on your pages, plugins and design</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Cloudflare bills for the traffic and computing you use, so a quiet site can be cheap to run. The move costs more than the hosting. Plugins to replace, menus to rebuild and addresses to redirect push that quote up. The old site can stay live until the new one is tested.
                    </BlogText>
                    <BlogText>
                        Afterwards you need someone to install updates and change layouts, so ask for that price too. <Link href="/blog/wordpress-migration-cost" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">What a WordPress migration costs</Link> explains what decides that price. Our own websites start from $1,500 for up to 7 pages, at a fixed price in writing.
                    </BlogText>

                    <BlogHeader id="should-you-move">Should you move from WordPress?</BlogHeader>
                    <BlogText>
                        Most small businesses shouldn&apos;t move yet. <strong>Stay on WordPress</strong> if your plugins do jobs the business depends on, your team is happy editing in it, and someone keeps it updated. Fixing a slow or neglected WordPress site is usually a smaller job than replacing it.
                    </BlogText>
                    <BlogText>
                        <strong>Try EmDash</strong> on something small first, such as a campaign site or an internal site. Use your real content and your hardest connection, not only the home page. The <a href="https://try.emdashcms.com" target="_blank" rel="noopener noreferrer" className="text-cognac underline">EmDash playground</a> lets the person who writes for your site test the editor before anyone installs anything.
                    </BlogText>
                    <BlogText>
                        <strong>Consider a custom site</strong> if you need features that neither system handles well, or you want fewer moving parts to maintain. <Link href="/blog/wordpress-vs-nextjs" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">WordPress compared with Next.js</Link> sets out that choice.
                    </BlogText>
                    <BlogText>
                        Before you decide, ask:
                    </BlogText>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Who will change the layout when we need a new page?</li>
                        <li>Which plugins do we rely on, and what replaces each one?</li>
                        <li>Who fixes the site if the developer leaves?</li>
                        <li>How do we get our content out again?</li>
                    </ol>

                    <BlogText>
                        If you host on Cloudflare, also ask who controls the AI bot settings. Cloudflare lets a site <a href="https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">allow or block AI bots by type</a>: search, agents acting for a person, and training. Its docs say new domains allow all three by default (read December 23, 2026). Check that setting before launch, so AI assistants can still open your pages.
                    </BlogText>

                        <BlogHeader id="import-test">Migrating from WordPress to EmDash: what we lost in a test</BlogHeader>

                        <div data-speakable="true">
                            <BlogText>
                                The content came across; the structure around it (comments, menus, page nesting) didn&apos;t. On
                                December 8, 2026 we converted WordPress&apos;s own theme test export, the file theme reviewers
                                use because it holds the awkward cases, with EmDash 1.7.1&apos;s command-line importer (a tool a developer runs by typing commands) on its
                                default settings.
                            </BlogText>
                            <BlogText>
                                All 79 posts and pages, all 37 media files and all 363 category and tag
                                assignments arrived. The 33 comments, the 70 menu items and the page nesting did not.
                            </BlogText>
                        </div>

                        <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Migrating from WordPress to EmDash: what we lost in a test">
                            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                                <caption className="caption-bottom p-3 text-left text-xs text-stone-500">
                                    WordPress theme test data converted with <code>emdash import wordpress</code> (EmDash 1.7.1), December 8, 2026.
                                </caption>
                                <thead className="bg-stone-100 text-charcoal">
                                    <tr><th className="p-3">Item</th><th className="p-3">In the WordPress export</th><th className="p-3">After conversion</th></tr>
                                </thead>
                                <tbody className="divide-y divide-stone-200 text-stone-700">
                                    <tr><th scope="row" className="row-head p-3 font-bold">Posts and pages</th><td className="p-3">79</td><td className="p-3">79</td></tr>
                                    <tr><th scope="row" className="row-head p-3 font-bold">Media files</th><td className="p-3">37</td><td className="p-3">37, downloaded</td></tr>
                                    <tr><th scope="row" className="row-head p-3 font-bold">Category and tag assignments</th><td className="p-3">363</td><td className="p-3">363</td></tr>
                                    <tr><th scope="row" className="row-head p-3 font-bold">Scheduled post</th><td className="p-3">1</td><td className="p-3">1, still scheduled for its date (January 1, 2030, so still in the future, as the docs require)</td></tr>
                                    <tr><th scope="row" className="row-head p-3 font-bold">Comments</th><td className="p-3">33</td><td className="p-3">0</td></tr>
                                    <tr><th scope="row" className="row-head p-3 font-bold">Menu items</th><td className="p-3">70</td><td className="p-3">0 (menus are off in the default settings)</td></tr>
                                    <tr><th scope="row" className="row-head p-3 font-bold">Pages that sat under another page</th><td className="p-3">13</td><td className="p-3">0 kept their nesting: /level-1/level-2/level-3/ became /pages/level-3</td></tr>
                                    <tr><th scope="row" className="row-head p-3 font-bold">Password-protected post</th><td className="p-3">1</td><td className="p-3">Became a draft; EmDash has no per-post passwords</td></tr>
                                    <tr><th scope="row" className="row-head p-3 font-bold">Sticky post</th><td className="p-3">1</td><td className="p-3">No longer marked sticky</td></tr>
                                    <tr><th scope="row" className="row-head p-3 font-bold">Content blocks</th><td className="p-3">1,022</td><td className="p-3">936 as EmDash blocks, 86 left as plain code (HTML) that someone must check by hand</td></tr>
                                    <tr><th scope="row" className="row-head p-3 font-bold">Links and images pointing at the old WordPress address</th><td className="p-3">Not counted</td><td className="p-3">193 left in the content</td></tr>
                                </tbody>
                            </table>
                        </div>

                        <BlogText>
                            On a real migration, those gaps are the work. Menus have to be rebuilt, every nested address
                            needs a decision about where it lands, the 86 raw HTML blocks need checking by hand, and the
                            old internal links need rewriting.
                        </BlogText>
                        <BlogText>
                            EmDash&apos;s docs say the admin import rewrites URLs and that
                            comments and menus come across with the EmDash Exporter plugin, version 1.2.0 or later, so the
                            route you pick changes the list. The docs also cap an uploaded export file at 256 MB. The importer did write a redirect for all 79 old addresses.
                        </BlogText>

                        <BlogText>
                            What this test doesn&apos;t cover: it is one test file and the command-line route only, which
                            writes files rather than loading a live site. We couldn&apos;t try the Exporter plugin, because
                            EmDash only connects to WordPress at a public web address, and a real business site adds page
                            builders, plugins and custom fields this file doesn&apos;t have. The counts are in a{" "}
                            <a href="/resources/emdash-wordpress-import.csv" className={sourceLinkClass}>CSV</a>, with{" "}
                            <a href="https://github.com/hassan-pandagen/pandagen-official/tree/main/docs/research/datasets/emdash-wordpress-import" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>the commands and scripts</a>{" "}
                            to repeat it.
                        </BlogText>

                    <BlogHeader id="plugin-registry">Are EmDash plugins safer?</BlogHeader>
                    <BlogText>
                        They&apos;re more limited, which helps. A WordPress plugin usually runs with access to the whole site. An EmDash plugin gets its own storage and <a href="https://docs.emdashcms.com/deployment/plugin-sandbox" target="_blank" rel="noopener noreferrer" className="text-cognac underline">nothing else unless it asks and you approve</a>: not your content, your users, your files or the internet. If that plugin is hacked, it can do less damage.
                    </BlogText>
                    <BlogText>
                        The limits are stricter on Cloudflare. There, a plugin is stopped if it uses more than 50 milliseconds of processing time or contacts other services more than 30 times in one run. On your own server only a 30-second time limit applies.
                    </BlogText>
                    <BlogText>
                        That doesn&apos;t cover everything. Weak passwords, careless admin accounts and missing backups are still yours to deal with. The problem EmDash is trying to solve is real: our <Link href="/blog/wordpress-plugin-security-2026" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">WordPress plugin security guide</Link> lists this year&apos;s attacks and how fast they came after each fix.
                    </BlogText>
                    <BlogText>
                        The <a href="https://plugins.emdashcms.com/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">plugin registry</a> covers forms, SEO, analytics and email. The listing page shows when each plugin was last updated and how many permissions it wants, so look at both before you install one.
                    </BlogText>

                    <BlogHeader id="production-ready">Is EmDash ready for a real business site?</BlogHeader>
                    <BlogText>
                        Cloudflare says the software is ready, but the plugins and the pool of people who know it are still young. From 1.0, changes that could break your site come only in a new major version, but <a href="https://github.com/emdash-cms/emdash" target="_blank" rel="noopener noreferrer" className="text-cognac underline">EmDash&apos;s own plugins and plugin tools</a> are still on 0.x versions, which can change at any time.
                    </BlogText>
                    <BlogText>
                        The best-known site using it is <a href="https://blog.cloudflare.com/emdash-cms-plugin-registry/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Cloudflare&apos;s own blog</a>, which moved on 12 August 2026. The same post says it normally handles about 75 requests a second, with peaks above 5,000. It also names a few early users, including Avulux and the theme maker Lexington Themes. We found no published count of live EmDash sites.
                    </BlogText>
                    <BlogText>
                        We&apos;d wait before moving a busy shop, or any site where a day offline costs real money.
                    </BlogText>

                    <BlogHeader id="april-fools">Is EmDash an April Fools joke?</BlogHeader>
                    <BlogText>
                        No. It was announced on 1 April 2026, and <a href="https://emdashcms.com/blog/emdash-1-0" target="_blank" rel="noopener noreferrer" className="text-cognac underline">the team&apos;s own 1.0 post</a> says a lot of people thought it wasn&apos;t real. It has had eight more feature releases since 1.0 (1.1 to 1.8). The table shows how it&apos;s growing. Downloads include automatic installs, so they don&apos;t tell you how many businesses use it.
                    </BlogText>

                        <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Is EmDash an April Fools joke?">
                            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                                <caption className="caption-bottom p-3 text-left text-xs text-stone-500">
                                    EmDash tracker. Repository figures are for emdash-cms/emdash (MIT licence); open issues include pull requests.
                                    The registry figures for 4 October and 23 December come from its listing page; 8 December is our count of its search results, so it may not match the others exactly.
                                </caption>
                                <thead className="bg-stone-100 text-charcoal">
                                    <tr><th className="p-3">Read on</th><th className="p-3">Latest release</th><th className="p-3">GitHub stars</th><th className="p-3">Forks</th><th className="p-3">Reported problems and code changes waiting</th><th className="p-3">Developer downloads (npm), 30 days</th><th className="p-3">Registry plugins</th></tr>
                                </thead>
                                <tbody className="divide-y divide-stone-200 text-stone-700">
                                    <tr><th scope="row" className="row-head p-3 font-bold">4 Oct 2026</th><td className="p-3">1.0.1</td><td className="p-3">13,326</td><td className="p-3">1,259</td><td className="p-3">365</td><td className="p-3">151,593 (to 1 Oct)</td><td className="p-3">38</td></tr>
                                    <tr><th scope="row" className="row-head p-3 font-bold">8 Dec 2026</th><td className="p-3">1.7.1 (7 Dec)</td><td className="p-3">14,770</td><td className="p-3">1,435</td><td className="p-3">291</td><td className="p-3">629,994 (to 7 Dec)</td><td className="p-3">383</td></tr>
                                    <tr><th scope="row" className="row-head p-3 font-bold">23 Dec 2026</th><td className="p-3">1.8.0 (14 Dec)</td><td className="p-3">14,929</td><td className="p-3">1,449</td><td className="p-3">300</td><td className="p-3">703,958 (to 21 Dec)</td><td className="p-3">433</td></tr>
                                </tbody>
                            </table>
                        </div>

                    <BlogHeader id="nextjs">Does EmDash work with Next.js?</BlogHeader>
                    <BlogText>
                        No. EmDash runs inside an Astro site, so the admin and the website are one app. You can&apos;t point a Next.js site at it. We found no Next.js support in its documentation on 4 October 2026, or in its release notes up to 1.8.0, checked on 23 December.
                    </BlogText>
                    <BlogText>
                        Cloudflare also makes <a href="https://blog.cloudflare.com/vinext-nextjs-on-vite/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Vinext</a>, which runs existing Next.js sites on more hosts. It isn&apos;t a content system. If you want Next.js with an editor for your team, use a separate one, as in <Link href="/blog/nextjs-sanity-stack" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">our Next.js and Sanity guide</Link>.
                    </BlogText>

                    <BlogHeader id="lock-in">Are you locked in to Cloudflare?</BlogHeader>
                    <BlogText>
                        Not fully. EmDash also runs on an ordinary Node.js server, with other databases and file storage, but you lose some of the plugin limits when you leave Cloudflare. Keep the domain, the code and the hosting account in your own name, whichever system you choose.
                    </BlogText>

                    <BlogHeader id="seo">Will moving hurt your Google rankings?</BlogHeader>
                    <BlogText>
                        It can cause a temporary dip, and mistakes make it worse. <a href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Google&apos;s advice on site moves</a> comes down to this:
                    </BlogText>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>List every page on the old site.</li>
                        <li>Decide where each one goes, and send the old address there with a permanent redirect.</li>
                        <li>Keep the text, titles and images that already bring visitors.</li>
                        <li>Test forms and tracking on a private copy.</li>
                        <li>Launch, send Google the new sitemap, and watch Search Console for the next few weeks.</li>
                    </ol>
                    <BlogText>
                        You don&apos;t have to leave WordPress for Google. We found no Google statement that it penalises WordPress sites.
                    </BlogText>

                    </div>

                    <div className="mt-10 mb-16 rounded-2xl bg-charcoal p-8 text-center">
                        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-orange-200">No-pressure fit check</p>
                        <h2 className="mb-4 text-2xl font-bold text-white">Get a migration plan before choosing the platform</h2>
                        <p className="mb-6 text-stone-300">
                            Send us your site and tell us what you&apos;d like to change. We&apos;ll look at your pages, plugins and search traffic, and tell you whether to keep WordPress, try EmDash or rebuild. If a rebuild is the answer, our websites start from $1,500 at a fixed price, and the code and accounts are yours once you&apos;ve paid in full.
                        </p>
                        <CalModalButton className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-charcoal transition-all hover:bg-stone-100">
                            Book a 15-min call <ArrowRight className="h-5 w-5" />
                        </CalModalButton>
                    </div>

                    {emdashFAQs.length > 0 && <BlogFaq faqs={emdashFAQs} />}
                    <TopicUpLink postId="cloudflare-emdash-wordpress-replacement" />

                    <RelatedPosts currentPostId="cloudflare-emdash-wordpress-replacement" />
                </article>
            </main>
        </>
    );
}
