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
    BlogHighlight,
    BlogList,
    BlogQuote,
    BlogText,
    InsightBox,
} from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import { spec } from "@/data/spec-facts";
import type { Metadata } from "next";

const emdashFAQs = blogPosts.find((post) => post.id === "cloudflare-emdash-wordpress-replacement")?.faqs ?? [];

// 4 Oct 2026: rewritten for EmDash 1.0. Version, sandbox limits and the registry
// count come from spec-facts.json, each read off the source that day.
// 8 Dec 2026: import test added (#import-test, docs/research/datasets/emdash-wordpress-import).
// 8 Dec 2026: version, registry count, npm and GitHub figures reread (tothbot refresh); sandbox limits and docs not reread.
const v = (id: string) => spec(id).value;

const RelatedPosts = lazyLoad(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = lazyLoad(() => import("@/components/ui/CalModalButton"));

export const dynamic = "force-static";

const pageTitle = "Is Cloudflare EmDash a WordPress Replacement?";
const pageDescription = "Cloudflare calls EmDash stable, and it is at 1.7.1, but runs only inside Astro with a young plugin registry. When to pilot it, and when WordPress or a rebuild fits.";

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
        modifiedTime: "2026-12-08T00:00:00-05:00",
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
            "dateModified": "2026-12-08T00:00:00-05:00",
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
            "wordCount": 5330,
            "timeRequired": "PT23M",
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
            "dateModified": "2026-12-08T00:00:00-05:00",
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
                            Yes for a pilot, not yet as a universal replacement. Cloudflare calls EmDash, its open-source CMS, the &quot;spiritual successor to WordPress&quot;, and it has been stable since 1.0 on {v("emdash-1-0-release-date")}; the current release is {v("emdash-current-version")}. But it runs only inside Astro, so it is not an option for a Next.js site, and its plugin registry listed {v("emdash-registry-plugin-count")} plugins on 8 December 2026, a long way from WordPress&apos;s directory. Here is how to compare EmDash, WordPress and a custom rebuild on the evidence.
                        </p>

                        <BlogAuthor
                            postId="cloudflare-emdash-wordpress-replacement" published="2026-04-04"
                            readTime="23 min read"
                            linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/"
                        />
                        <p className="mt-2 text-xs text-stone-500">Updated December 8, 2026 for EmDash 1.7.1. Release, download, repository and registry figures were read that day from npm, GitHub&apos;s public API and the EmDash plugin registry. Sandbox limits and the other documentation details are from our October 4, 2026 read and were not rechecked; only the import docs were reread on December 8. Anyone can repeat the check.</p>
                        </div>
                        <div data-article-hero-screen>
                            <BlogCoverFigure id="cloudflare-emdash-wordpress-replacement" />
                        </div>
                    </header>

                    <section className="mb-12 grid gap-3 sm:grid-cols-3" aria-label="Current EmDash status summary">
                        {[
                            ["Status", `Stable, version ${v("emdash-current-version")}`],
                            ["Core stack", "TypeScript and Astro only"],
                            ["Deployment", "Cloudflare or Node.js"],
                        ].map(([label, value]) => (
                            <div key={label} className="rounded-2xl border border-stone-200 bg-stone-50 p-5">
                                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-cognac">{label}</p>
                                <p className="font-semibold text-charcoal">{value}</p>
                            </div>
                        ))}
                    </section>

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">Key takeaways</h2>
                        <BlogList
                            items={[
                                `EmDash 1.0 shipped on ${v("emdash-1-0-release-date")} and Cloudflare calls it "ready to power a production website", but its ecosystem is eight months old, so pilot it before trusting it in production.`,
                                "EmDash runs only inside Astro, on Cloudflare or Node.js, so it isn't an option for a Next.js site.",
                                "EmDash plugins run sandboxed on Cloudflare and, since May 2026, on Node.js, but the CPU and subrequest limits are only enforced on Cloudflare.",
                                `The official EmDash plugin registry listed ${v("emdash-registry-plugin-count")} plugins on 8 December 2026, up from 38 on 4 October, and still a long way from WordPress's plugin directory.`,
                                "EmDash has no drag-and-drop page builder and no theme switcher, so changing the design means a developer.",
                            ]}
                        />
                    </section>

                    <div className="space-y-8">
                        <BlogHeader>What Cloudflare actually launched</BlogHeader>

                        <BlogText>
                            Cloudflare announced EmDash (one word, not the em dash punctuation mark) on April 1, 2026 and described it as the &quot;spiritual successor to WordPress.&quot; That phrase is Cloudflare&apos;s positioning, not evidence that WordPress has been replaced. The launch post introduced an early developer beta. Six months later, on {v("emdash-1-0-release-date")}, Cloudflare released{" "}
                            <a href="https://blog.cloudflare.com/emdash-cms-plugin-registry/" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>
                                EmDash 1.0
                            </a>{" "}
                            and called it <BlogHighlight>&quot;a stable, free, and open source CMS built on Astro&quot;</BlogHighlight>. The release notes add the promise that matters most to anyone building on it: from 1.0, breaking changes ship only in a new major version. The repository&apos;s README now says the same: the core packages are stable, while first-party plugins and plugin tooling are still on 0.x and can change between minor releases.
                        </BlogText>

                        <BlogText>
                            The product is far more than a concept demo. According to the{" "}
                            <a href="https://github.com/emdash-cms/emdash" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>
                                official EmDash repository
                            </a>
                            , it is a full-stack TypeScript CMS built on Astro. It has an admin panel, custom content types, rich-text editing, drafts, revisions, scheduled publishing, media management, authentication, roles, a REST API, search, starter templates, a plugin API, an MCP server, and WordPress import. Version 1.1 added a publishing calendar, HTML and embed blocks that run in sandboxed iframes, and Microsoft Entra ID sign-in. Version 1.2, on 6 October, added a redesigned editor, video blocks and a tool for moving a site to a new domain. Five more minor releases followed, 1.3 to 1.7, the latest being 1.7.1 on 7 December 2026; we haven&apos;t reviewed each one&apos;s features here.
                        </BlogText>

                        <BlogQuote>
                            &quot;Stable&quot; describes the software. It does not describe the ecosystem around it, which is eight months old. A serious platform decision has to hold both facts at once.
                        </BlogQuote>

                        <BlogText>
                            EmDash stores structured content as Portable Text. For WordPress it has{" "}
                            <a href="https://docs.emdashcms.com/migration/from-wordpress/" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>
                                two import routes
                            </a>
                            : upload a WXR export file, or install the EmDash Exporter plugin on the WordPress site. The exporter brings more across, including comments, menus, site settings, Yoast or Rank Math SEO fields, and Advanced Custom Fields values when the new collection has matching fields. Pointing EmDash at a WordPress URL without the exporter only probes the public REST API; it can count your posts but can&apos;t import them. EmDash&apos;s docs, read December 8, 2026, say a scheduled post keeps its schedule only if its date is still in the future; otherwise it arrives as a draft, so check every imported draft before you publish it. Our own conversion test, below, shows what else changes on the way. EmDash runs on Cloudflare with D1, R2, KV and Workers, or on Node.js with SQLite, Turso, or PostgreSQL, S3-compatible or local storage, and Redis or file sessions. That makes it a real WordPress alternative, not a one-for-one replacement.
                        </BlogText>

                        <BlogText>
                            The billing model is the part a WordPress owner should look at hardest, because it is the one
                            that changes the monthly number rather than the feature list. Workers spins up an isolate when
                            a request arrives, scales back to zero when traffic stops, and{" "}
                            <BlogHighlight>bills for requests and CPU time</BlogHighlight> rather than for a server that
                            runs whether anyone visits or not. The Workers Paid plan has a $5 monthly minimum, which
                            includes 10 million requests and 30 million CPU milliseconds. On a site with uneven traffic that is a genuinely different cost shape
                            from a VPS. It is a shape, though, not a discount: usage pricing rewards a quiet site and
                            charges more for inefficient code, so the saving depends on what you run, not on the platform
                            you picked. New EmDash projects deploy on the Workers free plan. Turning on sandboxed plugins
                            on Cloudflare moves you to the {v("emdash-sandbox-cloudflare-plan")} plan.
                        </BlogText>

                        <BlogText>
                            One capability here has no equivalent on the other side of the comparison. EmDash has an
                            official add-on package for <BlogHighlight>x402</BlogHighlight>, which lets a publisher charge for a
                            single article without putting the reader through a subscription or an account. Whether that
                            matters depends entirely on whether you sell content; for most business sites it will not,
                            and it is listed here because it is real and specific rather than because it is a reason to
                            move.
                        </BlogText>

                        <BlogHeader id="april-fools">Is EmDash an April Fools joke?</BlogHeader>

                        <div data-speakable="true">
                            <BlogText>
                                No, and the announcement date is the only reason to wonder. Cloudflare published EmDash on
                                April 1, 2026, and the project&apos;s own <a href="https://emdashcms.com/blog/emdash-1-0" className="underline underline-offset-2">1.0 announcement</a> admits that &quot;a lot of people
                                thought it wasn&apos;t real&quot;. A joke doesn&apos;t ship a 1.0 and then five minor releases.
                                The table is the check anyone can repeat with GitHub&apos;s public API, npm and the plugin
                                registry. It shows a project that is alive and moving, not how many businesses run it: npm
                                downloads include automated installs, so they aren&apos;t a count of websites.
                            </BlogText>
                        </div>

                        <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                                <caption className="caption-bottom p-3 text-left text-xs text-stone-500">
                                    EmDash tracker. Repository figures are for emdash-cms/emdash (MIT licence); open issues include pull requests.
                                    October registry figure from the listing page, December from the registry&apos;s search results, so the two counts may not be comparable. We plan to add a row each month.
                                </caption>
                                <thead className="bg-stone-100 text-charcoal">
                                    <tr><th className="p-3">Read on</th><th className="p-3">Latest release</th><th className="p-3">GitHub stars</th><th className="p-3">Forks</th><th className="p-3">Open issues and PRs</th><th className="p-3">npm downloads, 30 days</th><th className="p-3">Registry plugins</th></tr>
                                </thead>
                                <tbody className="divide-y divide-stone-200 text-stone-700">
                                    <tr><td className="p-3 font-bold">4 Oct 2026</td><td className="p-3">1.0.1 (1.2.0 on 6 Oct)</td><td className="p-3">13,326</td><td className="p-3">1,259</td><td className="p-3">365</td><td className="p-3">151,593 (to 1 Oct)</td><td className="p-3">38</td></tr>
                                    <tr><td className="p-3 font-bold">8 Dec 2026</td><td className="p-3">1.7.1 (7 Dec)</td><td className="p-3">14,770</td><td className="p-3">1,435</td><td className="p-3">291</td><td className="p-3">629,994 (to 7 Dec)</td><td className="p-3">383</td></tr>
                                </tbody>
                            </table>
                        </div>

                        <BlogText>
                            Two more first-party repositories are part of the same check:{" "}
                            <a href="https://github.com/emdash-cms/wp-emdash" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>
                                emdash-cms/wp-emdash
                            </a>
                            , the WordPress-side transition plugins, last pushed October 12, 2026 and licensed GPL-3.0 rather
                            than MIT, in line with the GPL licensing WordPress plugins normally use, and{" "}
                            <a href="https://github.com/emdash-cms/templates" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>
                                emdash-cms/templates
                            </a>
                            , the starter templates, last pushed December 7, 2026 (both read December 8). Note the organization name while you are there: the code lives under <BlogHighlight>emdash-cms</BlogHighlight>, not under Cloudflare&apos;s own GitHub organization, which is a detail worth knowing before you write a dependency into
                            an architecture document.
                        </BlogText>

                        <InsightBox variant="info" label="What the version numbers say">
                            The 1.0 release is tagged <code>emdash@1.0.1</code> and was published on{" "}
                            {v("emdash-1-0-release-date")}; <code>emdash@{v("emdash-current-version")}</code> is the
                            latest, from 7 December. The core packages (emdash, admin, auth, blocks and the Cloudflare adapter) are
                            all on 1.7.1, while some side packages are still 0.x, including the Node.js sandbox runner,{" "}
                            <code>@emdash-cms/sandbox-workerd@0.9.10</code> (npm, read December 8, 2026). One trap: npm also lists an{" "}
                            <code>emdash@1.0.0</code> from 27 April 2026 that was later deprecated. It isn&apos;t the 1.0
                            release, so date the 1.0 from the GitHub release, not from the version number.
                        </InsightBox>

                        <BlogHeader>What the plugin-security claim means</BlogHeader>

                        <BlogText>
                            Cloudflare&apos;s{" "}
                            <a href="https://blog.cloudflare.com/emdash-wordpress/" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>
                                official launch article
                            </a>{" "}
                            cites the{" "}
                            <a href="https://patchstack.com/whitepaper/state-of-wordpress-security-in-2025/" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>
                                2025 Patchstack security report
                            </a>
                            . That report says 96% of recorded WordPress vulnerabilities in its 2024 ecosystem dataset were found in plugins. This is not the same as saying 96% of WordPress sites are compromised, or that every installed plugin is vulnerable. The defensible conclusion is narrower: third-party extensions are a major part of the WordPress attack surface and require disciplined inventory, updates, access control, testing, and removal when they are no longer needed. For how one real plugin flaw played out in 2026, from the public exploit to the patch, see{" "}
                            <Link href="/blog/wordpress-plugin-security-2026" className={sourceLinkClass}>our WordPress plugin security write-up</Link>.
                        </BlogText>

                        <BlogText>
                            Traditional <Link href="/blog/how-to-fix-slow-wordpress" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">WordPress plugins</Link> execute inside the application and can interact with sensitive site resources. EmDash takes a capability-based approach. On Cloudflare, plugins can run in isolated Dynamic Workers and request declared permissions through bindings. Limiting a plugin&apos;s authority can reduce blast radius if that plugin fails or is compromised.
                        </BlogText>

                        <InsightBox variant="warning" label="Security boundary">
                            A sandbox helps. It does not make you safe. You still have to design and test who can log in, what your dependencies drag in with them, who is allowed to deploy, how data is handled, how it is configured, how you back it up, what you log, and what you do at 2am when something breaks.
                        </InsightBox>

                        <BlogText>
                            Since late May 2026 the sandbox hasn&apos;t been Cloudflare-only. On Node.js, EmDash starts workerd, the open-source Workers runtime, as a separate process and runs each plugin as an isolated service inside it, with the same manifests and permission-gated APIs. Each plugin gets its own private storage but no access to the site&apos;s content, media, users, secrets, filesystem or network, unless the plugin declares that access and the site administrator approves it. The two runtimes don&apos;t enforce the same limits, though. According to the{" "}
                            <a href="https://docs.emdashcms.com/deployment/plugin-sandbox/" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>
                                sandbox documentation
                            </a>
                            , Cloudflare stops a plugin at {v("emdash-sandbox-cpu-limit")} of CPU time or {v("emdash-sandbox-subrequest-limit")} subrequests, and both runtimes stop it after {v("emdash-sandbox-wall-time")} of wall time. On Node.js only the wall-time limit applies. A security review still has to name the deployment mode. One risk score for the whole product won&apos;t do.
                        </BlogText>

                        <BlogHeader id="plugin-registry">The EmDash plugin registry</BlogHeader>

                        <BlogText>
                            EmDash 1.0 came with an official plugin registry at{" "}
                            <a href="https://plugins.emdashcms.com/" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>
                                plugins.emdashcms.com
                            </a>
                            . Site owners can find, inspect and install sandboxed plugins from it, and authors publish with an account on AT Protocol, the open network behind Bluesky, so publishers keep control of their plugins and other catalogs can list them, while EmDash&apos;s own catalog moderates what it shows. On 4 October 2026 the registry showed 38 entries, one of them a test entry, all free, and Cloudflare said it aims to add paid ones. By 8 December its search results listed {v("emdash-registry-plugin-count")} plugins; we didn&apos;t recheck whether paid plugins have arrived. They cover contact forms, SEO checks, analytics, email sending through Resend or SMTP, image optimization and AI alt text. That&apos;s a real start and a long way from WordPress&apos;s plugin directory.
                        </BlogText>

                        <BlogHeader id="import-test">What survives a WordPress import? We converted a test site</BlogHeader>

                        <div data-speakable="true">
                            <BlogText>
                                The content came across; the structure around it (comments, menus, page nesting) didn&apos;t. On
                                December 8, 2026 we converted WordPress&apos;s own theme test export, the file theme reviewers
                                use because it holds the awkward cases, with EmDash 1.7.1&apos;s command-line importer on its
                                default settings. All 79 posts and pages, all 37 media files and all 363 category and tag
                                assignments arrived. The 33 comments, the 70 menu items and the page nesting did not.
                            </BlogText>
                        </div>

                        <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                                <caption className="caption-bottom p-3 text-left text-xs text-stone-500">
                                    WordPress theme test data converted with <code>emdash import wordpress</code> (EmDash 1.7.1), December 8, 2026.
                                </caption>
                                <thead className="bg-stone-100 text-charcoal">
                                    <tr><th className="p-3">Item</th><th className="p-3">In the WordPress export</th><th className="p-3">After conversion</th></tr>
                                </thead>
                                <tbody className="divide-y divide-stone-200 text-stone-700">
                                    <tr><td className="p-3 font-bold">Posts and pages</td><td className="p-3">79</td><td className="p-3">79</td></tr>
                                    <tr><td className="p-3 font-bold">Media files</td><td className="p-3">37</td><td className="p-3">37, downloaded</td></tr>
                                    <tr><td className="p-3 font-bold">Category and tag assignments</td><td className="p-3">363</td><td className="p-3">363</td></tr>
                                    <tr><td className="p-3 font-bold">Scheduled post</td><td className="p-3">1</td><td className="p-3">1, still scheduled for its date (January 1, 2030, so still in the future, as the docs require)</td></tr>
                                    <tr><td className="p-3 font-bold">Comments</td><td className="p-3">33</td><td className="p-3">0</td></tr>
                                    <tr><td className="p-3 font-bold">Menu items</td><td className="p-3">70</td><td className="p-3">0 (menus are off in the default settings)</td></tr>
                                    <tr><td className="p-3 font-bold">Pages nested under a parent</td><td className="p-3">13</td><td className="p-3">0 kept their nesting: /level-1/level-2/level-3/ became /pages/level-3</td></tr>
                                    <tr><td className="p-3 font-bold">Password-protected post</td><td className="p-3">1</td><td className="p-3">Became a draft; EmDash has no per-post passwords</td></tr>
                                    <tr><td className="p-3 font-bold">Sticky post</td><td className="p-3">1</td><td className="p-3">No longer marked sticky</td></tr>
                                    <tr><td className="p-3 font-bold">Content blocks</td><td className="p-3">1,022</td><td className="p-3">936 as EmDash blocks, 86 kept as raw HTML</td></tr>
                                    <tr><td className="p-3 font-bold">Links and images pointing at the old WordPress address</td><td className="p-3"></td><td className="p-3">193 left in the content</td></tr>
                                </tbody>
                            </table>
                        </div>

                        <BlogText>
                            On a real migration, those gaps are the work. Menus have to be rebuilt, every nested address
                            needs a decision about where it lands, the 86 raw HTML blocks need checking by hand, and the
                            old internal links need rewriting. EmDash&apos;s docs say the admin import rewrites URLs and that
                            comments and menus come across with the EmDash Exporter plugin, version 1.2.0 or later, so the
                            route you pick changes the list. The importer did write a redirect for all 79 old addresses.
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

                        <BlogHeader>EmDash vs WordPress is a requirements comparison</BlogHeader>

                        <BlogText>
                            WordPress and EmDash are at different stages. WordPress has a mature editor workflow, a large theme and extension market, broad hosting choice, and a deep pool of experienced operators. Those strengths can also create governance work: a business must know which plugins are installed, who maintains them, how updates are staged, which vendors can access data, and how recovery is tested.
                        </BlogText>

                        <BlogText>
                            EmDash starts with a modern TypeScript and Astro build, structured content, serverless hosting, plugins that only get the permissions they ask for, and tooling built in for developers and agents. Its tradeoffs come from being new: a 1.0 released in September 2026, a younger extension ecosystem, fewer experienced operators, and more responsibility for validating integrations that WordPress users may currently obtain from established plugins.
                        </BlogText>

                        <div className="my-10 overflow-hidden rounded-2xl border border-stone-200">
                            <div className="grid grid-cols-1 bg-charcoal p-5 text-white sm:grid-cols-3">
                                <p className="text-xs font-bold uppercase tracking-wider text-stone-400">Decision area</p>
                                <p className="mt-2 font-semibold sm:mt-0">WordPress</p>
                                <p className="mt-2 font-semibold text-orange-200 sm:mt-0">EmDash 1.x</p>
                            </div>
                            {[
                                ["Ecosystem", "Mature plugins, themes, hosts, and specialists", `Official registry with ${v("emdash-registry-plugin-count")} entries (December 2026) and a young community`],
                                ["Content model", "Flexible, often shaped by themes and plugins", "Structured content with Portable Text and typed collections"],
                                ["Security", "Requires plugin governance, patching, and host controls", "Sandboxed plugins on Cloudflare or Node.js, with more limits enforced on Cloudflare"],
                                ["Portability", "Broad hosting support, with plugin and theme dependencies", "Cloudflare or Node.js; Astro only, so no Next.js front end"],
                                ["Risk of adopting it", "Well understood, but carrying years of old baggage", "Stable since September 2026, with far fewer people who can help"],
                            ].map(([area, wordpress, emdash]) => (
                                <div key={area} className="grid grid-cols-1 gap-2 border-t border-stone-200 p-5 text-sm leading-relaxed sm:grid-cols-3 sm:gap-5">
                                    <p className="font-bold text-charcoal">{area}</p>
                                    <p className="text-stone-600">{wordpress}</p>
                                    <p className="text-stone-700">{emdash}</p>
                                </div>
                            ))}
                        </div>

                        <BlogHeader>Is EmDash production ready in 2026?</BlogHeader>

                        <BlogText>
                            Cloudflare says yes: it calls 1.0 &quot;ready to power a production website&quot;, and it moved its own blog onto EmDash on 12 August 2026, where it normally serves about 75 requests a second with spikes above 5,000. For your site the answer still depends on the site. The software is stable by its makers&apos; account; the ecosystem around it is eight months old. A campaign site, internal prototype or isolated content pilot is a reasonable first use. A regulated portal, a high-volume store or a publishing operation that can&apos;t go down should pilot first and decide on the evidence, not on the version number.
                        </BlogText>

                        <BlogText>
                            Production readiness is a property of a specific system and operating plan. Before approving EmDash for a business site, test the content model, editor permissions, preview workflow, publishing recovery, media behavior, forms, search, analytics, consent, email, CRM, localization, accessibility, backups, observability, and every integration that generates revenue or stores personal data. Record which features are stable, which require custom work, and who will maintain each dependency after launch.
                        </BlogText>

                        <BlogList
                            items={[
                                "Build a representative pilot with real content and the hardest integration, not only the homepage template.",
                                "Read the current release notes, the open bugs and the upgrade instructions, and know how you would undo it, before you pick a launch date.",
                                "Threat-model the chosen deployment mode, including plugin permissions, secrets, roles, backups, logs, and recovery.",
                                "Load-test the real application path and measure field data after launch instead of promising a lab score in advance.",
                                "Document who owns the domain, repository, Cloudflare or hosting account, database, storage, and third-party services.",
                                "Price engineering, platform usage, support, monitoring, and future upgrades together rather than calling hosting free.",
                            ]}
                        />

                        <BlogText>
                            This is also why early summaries describing no usable ecosystem or terminal-only operation are outdated. The current project includes starter templates, first-party plugin work, an admin experience, import tools, and multiple installation paths.
                        </BlogText>

                        <BlogText>
                            Two specifics are worth having before anyone schedules a pilot. The number to put in front
                            of a stakeholder is the version, {v("emdash-current-version")} as of December 2026, along with
                            the release notes for it. And the admin can be tried before anything is installed: the
                            EmDash Playground at try.emdashcms.com lets the person who will actually write on the site
                            judge the editor without a deployment or a migration decision attached to it.
                        </BlogText>

                        <BlogText>
                            The gap most likely to decide this for a WordPress owner is what is absent.{" "}
                            <BlogHighlight>There is no drag-and-drop page builder and no theme switcher.</BlogHighlight>{" "}
                            Editors can add and reorder blocks that a developer has defined, and edit text in place, but
                            an EmDash theme is a whole Astro project chosen once at the start. Changing the design means
                            a developer, not a purchase in the admin. If the people who maintain your site work by
                            dragging sections around a canvas and buying a theme when the design needs to change, a
                            migration won&apos;t fail on infrastructure. It fails on the first afternoon somebody needs to
                            move a section and finds the job now belongs to a developer. That&apos;s a staffing and budget
                            question, and it should be answered before any technical pilot.
                        </BlogText>

                        <BlogHeader id="who-runs-emdash">Who runs EmDash today</BlogHeader>

                        <BlogText>
                            The best-documented production site is Cloudflare&apos;s own.{" "}
                            <a href="https://blog.cloudflare.com/cloudflare-blog-uses-emdash/" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>
                                The Cloudflare Blog moved to EmDash on 12 August 2026
                            </a>
                            , and Cloudflare reports normal load of about 75 requests a second with spikes above 5,000.
                            In its 1.0 post Cloudflare also named Avulux, which converted a custom microsite to EmDash
                            after what Cloudflare called the maintenance burden of WordPress; Empress, a multi-site platform
                            built on EmDash; Urumi, a WooCommerce specialist building EmDash&apos;s first e-commerce
                            plugin; and Lexington Themes, which offers 44 Astro themes with EmDash versions. These are the
                            names Cloudflare chose to feature. Nobody publishes a count of live EmDash sites, so treat
                            them as early adopters, not a market share.
                        </BlogText>

                        <BlogHeader id="nextjs">Does EmDash work with Next.js?</BlogHeader>

                        <div data-speakable="true">
                            <BlogText>
                                No. EmDash runs inside an Astro application: the CMS and the website are one deployed app,
                                not a separate content service you can point a Next.js front end at. We found no Next.js
                                integration in EmDash&apos;s documentation on 4 October 2026, or in its release notes up to 1.7.1 when we checked on 8 December 2026. The project
                                says it chose Astro because it is &quot;the best framework for content-driven sites&quot;.
                            </BlogText>
                        </div>

                        <BlogText>
                            Cloudflare&apos;s Next.js news that week was a different product.{" "}
                            <a href="https://blog.cloudflare.com/vinext-nextjs-on-vite/" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>
                                Vinext 1.0
                            </a>
                            , announced on 28 September 2026, the same day as EmDash 1.0, runs existing Next.js
                            applications on Vite so they can deploy to platforms including the Cloudflare Workers free
                            plan, Netlify and AWS Lambda. Vinext moves a Next.js app; it doesn&apos;t give it a CMS. If
                            your site is built on Next.js, or you want it to be, you&apos;d pair it with a headless CMS
                            instead, the way our{" "}
                            <Link href="/blog/nextjs-sanity-stack" className={internalLinkClass}>
                                Next.js and Sanity guide
                            </Link>{" "}
                            describes.
                        </BlogText>

                        <BlogHeader>Is EmDash locked to Cloudflare?</BlogHeader>

                        <BlogText>
                            Less than it was. EmDash runs on Cloudflare or on a Node.js server, with documented alternatives for the database, file storage and sessions, and since May 2026 the plugin sandbox runs on Node.js too. The project&apos;s 1.0 post goes further: &quot;There is no lock-in, because all features work anywhere that you can deploy Node.js apps.&quot; What still changes when you move is how tightly plugins are held. Off Cloudflare, the CPU and subrequest limits aren&apos;t enforced, so moving runtimes can weaken one security property even though the content and the application move with you.
                        </BlogText>

                        <BlogText>
                            Treat vendor independence as an architecture test, not a slogan. Ask whether the code can run elsewhere, whether the data can be exported in a usable format, which services have equivalents, how long a move would take, and what behavior changes after the move. WordPress, EmDash, Next.js, and every managed service have dependencies. The practical goal is to make those dependencies visible, replaceable where it matters, and assigned to accounts the client controls.
                        </BlogText>

                        <BlogHeader>Google updates do not turn this into an emergency migration</BlogHeader>

                        <BlogText>
                            Google&apos;s March 2026 core update ran from March 27 to April 8. Google did not announce a new speed threshold, a WordPress penalty, or a WordPress-specific loss rate. Our{" "}
                            <Link href="/blog/google-algorithm-updates" className={internalLinkClass}>
                                March 2026 core update analysis
                            </Link>{" "}
                            separates the official record from those unsupported claims.
                        </BlogText>

                        <BlogText>
                            Google&apos;s current{" "}
                            <a href="https://developers.google.com/search/docs/appearance/page-experience" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>
                                page-experience guidance
                            </a>{" "}
                            says <Link href="/blog/core-web-vitals-explained" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Core Web Vitals</Link> are used by its ranking systems, but good scores do not guarantee top rankings. Relevance and overall page experience still matter. A faster platform can improve user experience and remove technical constraints, but a Lighthouse score cannot prove that a migration caused a ranking change.
                        </BlogText>

                        <BlogText>
                            You should still keep track of what Google is doing so an update does not catch your team unprepared. The safe practice is to monitor the official Search Status Dashboard, annotate releases and site changes, watch Search Console by page and query, and compare performance with the same date ranges and devices. That discipline helps separate a core-update movement from a deployment bug, indexing problem, content change, seasonality, or Core Web Vitals regression. It protects decisions from rumor as much as it protects traffic from technical mistakes.
                        </BlogText>

                        <BlogHeader>When keeping WordPress may be the right decision</BlogHeader>

                        <BlogText>
                            A platform migration has cost and risk. Staying on WordPress can be rational when its specialist plugins support essential workflows, editors are productive, updates are staged, backups and recovery are tested, access is controlled, performance meets user needs, and the team can maintain the system. Replacing a working membership, learning, booking, multilingual, or commerce stack without mapping its behavior can create more risk than it removes.
                        </BlogText>

                        <BlogText>
                            Start with an inventory rather than an ideology. List every public URL, template, custom field, form, integration, scheduled job, user role, analytics event, consent rule, search feature, redirect, and plugin. Mark each item as required, replaceable, obsolete, or unknown. The resulting map will show whether maintenance is the problem, whether targeted remediation is enough, or whether a rebuild has a credible business case. The{" "}
                            <Link href="/blog/wordpress-migration-cost" className={internalLinkClass}>
                                WordPress migration cost guide
                            </Link>{" "}
                            explains why page count alone is not a reliable scope.
                        </BlogText>

                        <BlogHeader>When to pilot EmDash or consider a custom rebuild</BlogHeader>

                        <BlogText>
                            An EmDash trial is worth considering when a team wants structured content, already works in TypeScript and Astro, hosts on Cloudflare or Node.js, likes that plugins get limited permissions, and is comfortable being an early adopter of a platform that reached 1.0 in September 2026. Keep the pilot away from the most sensitive workflow until publishing, recovery, upgrades, and integrations have survived realistic use.
                        </BlogText>

                        <BlogText>
                            A custom build may fit when what you need does not map cleanly onto an off-the-shelf CMS, when you want to know exactly what your site depends on, or when a page that makes you money needs deeper integration than a theme and plugin stack can provide. Custom code is not automatically faster, safer, cheaper, or portable. Those outcomes depend on architecture, implementation, operating controls, contract terms, and continuing maintenance. A responsible{" "}
                            <Link href="/blog/wordpress-vs-nextjs" className={internalLinkClass}>
                                WordPress vs Next.js comparison
                            </Link>{" "}
                            should make those tradeoffs visible.
                        </BlogText>

                        <BlogHeader>A migration plan that protects search visibility</BlogHeader>

                        <BlogText>
                            Moving from WordPress to EmDash, Next.js, or another CMS changes technical search signals and needs a controlled plan. Google&apos;s{" "}
                            <a href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>
                                site-move documentation
                            </a>{" "}
                            recommends preparing and testing the new site, mapping old URLs to their appropriate destinations, using permanent server-side redirects when URLs change, submitting a new sitemap, and monitoring Search Console. Google also notes that visibility can fluctuate temporarily while a move is processed.
                        </BlogText>

                        <BlogList
                            items={[
                                "Crawl the current site and combine that inventory with Search Console, analytics, sitemap, backlink, and server-log data.",
                                "Give every old URL a documented outcome: keep it, redirect it to a relevant equivalent, or intentionally return 404 or 410.",
                                "Preserve important content, titles, descriptions, canonicals, structured data, media references, hreflang, and internal links where appropriate.",
                                "Validate forms, consent, analytics events, CRM handoffs, search, authentication, accessibility, and representative device journeys in staging.",
                                "Test that every forward lands on the right page before launch, remove anything accidentally blocking Google, and publish the sitemap.",
                                "Record a rollback plan, monitor crawling and indexing after launch, and keep migration redirects for at least the period Google recommends.",
                            ]}
                        />

                        <BlogText>
                            A migration specialist should define acceptance criteria before implementation. Performance targets need representative pages, devices, test conditions, and repeated runs. Ownership needs a written description of what transfers after payment, what pre-existing tools remain with the builder, and which third-party licenses continue to govern components. Support, pricing, refunds, and scope changes belong in the accepted proposal or statement of work, not in a universal blog promise.
                        </BlogText>

                        <BlogHeader>What Cloudflare EmDash means for WordPress in 2026</BlogHeader>

                        <BlogText>
                            EmDash is evidence that modern CMS architecture is still evolving. It combines structured content, a TypeScript and Astro foundation, portable deployment options, and a serious attempt to reduce plugin authority. It does not prove that WordPress has reached end of life, that every WordPress site is insecure, or that every business should rebuild immediately.
                        </BlogText>

                        <BlogText>
                            The useful question is not &quot;Which platform won?&quot; It is &quot;Which system can satisfy our documented content, integration, security, performance, search, ownership, and operating requirements at an acceptable risk and total cost?&quot; EmDash deserves a place in that evaluation. The 1.0 label means it has earned a real look. A six-month-old ecosystem means it still needs a pilot, evidence and an exit plan before it gets production trust.
                        </BlogText>
                    </div>

                    <section className="mt-10 mb-10 rounded-2xl border border-cognac/20 bg-orange-50/60 p-7" data-speakable="true">
                        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-cognac">Decision summary</p>
                        <h2 className="mb-5 text-2xl font-bold text-stone-900">Cloudflare EmDash vs WordPress in one minute</h2>
                        <ol className="list-inside list-decimal space-y-3 leading-relaxed text-stone-700">
                            <li><strong>EmDash reached 1.0 on {v("emdash-1-0-release-date")}:</strong> the software is stable by its makers&apos; account, but the ecosystem around it is eight months old, so test it against your own project before trusting it in production.</li>
                            <li><strong>The security model is real, but it only goes so far:</strong> plugins run sandboxed on Cloudflare and, since May 2026, on Node.js, with fewer limits enforced on Node.js. You still have to secure everything around them yourself.</li>
                            <li><strong>It runs on Cloudflare or Node.js, and only with Astro:</strong> there is no Next.js version. Cloudflare&apos;s Next.js project, Vinext, is a separate product.</li>
                            <li><strong>WordPress is not automatically the wrong answer:</strong> if it is looked after and it does what your team needs, it can still be the right call.</li>
                            <li><strong>What protects your search traffic is discipline, not the framework:</strong> mapping every URL, getting the redirects right, checking the content came across, testing it, watching it afterwards, and being able to roll back.</li>
                        </ol>
                    </section>

                    <div className="mt-10 mb-16 rounded-2xl bg-charcoal p-8 text-center">
                        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-orange-200">No-pressure fit check</p>
                        <h2 className="mb-4 text-2xl font-bold text-white">Get a migration plan before choosing the platform</h2>
                        <p className="mb-6 text-stone-300">
                            We will inventory the current URLs, content model, integrations, search signals, operating constraints, and ownership requirements. Then we can tell you whether to maintain WordPress, pilot EmDash, or scope a different rebuild. Where custom code is the answer, we build it from $1,500 at a fixed price, with no minimum project size, and you own the code.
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
