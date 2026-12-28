import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CheckCircle2, Database, FileText, Workflow } from "@/components/ui/EditorialIcons";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogList, BlogText, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = dynamicImport(() => import("@/components/ui/CalModalButton"));

const postId = "nextjs-sanity-stack";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "Next.js and Sanity (2026): When to Use Them, What They Cost";
const description =
    "What Sanity does in a Next.js site, what next-sanity connects, the dealbreakers to check, Sanity's $0 and $15 plans, and three sites we built on the pair.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    keywords: [
        "Next.js Sanity",
        "next-sanity",
        "Sanity Next.js",
        "Next.js headless CMS",
        "Sanity pricing",
        "Sanity hreflang",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-07-23",
        modifiedTime: "2026-12-18",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/nextjs-sanity-stack")],
    },
    twitter: { card: "summary_large_image", title, description },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
};

const sources = [
    { name: "Sanity: Next.js documentation (next-sanity)", url: "https://www.sanity.io/docs/nextjs/introduction" },
    { name: "Sanity: visual editing documentation", url: "https://www.sanity.io/docs/visual-editing" },
    { name: "Sanity: localization documentation", url: "https://www.sanity.io/docs/studio/localization" },
    { name: "Sanity: how queries work (GROQ)", url: "https://www.sanity.io/docs/content-lake/how-queries-work" },
    { name: "Sanity: keeping your data safe (dataset visibility and custom roles)", url: "https://www.sanity.io/docs/content-lake/keeping-your-data-safe" },
    { name: "Sanity: pricing", url: "https://www.sanity.io/pricing" },
    { name: "Sanity: technical limits", url: "https://www.sanity.io/docs/content-lake/technical-limits" },
    { name: "W3Techs: Next.js usage statistics (read 18 December 2026)", url: "https://w3techs.com/technologies/details/js-nextjs" },
    { name: "W3Techs: Sanity usage statistics (read 18 December 2026)", url: "https://w3techs.com/technologies/details/cm-sanity" },
    { name: "Next.js: App Router documentation", url: "https://nextjs.org/docs/app" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            description,
            image: ogImageUrlForPath("/blog/nextjs-sanity-stack"),
            datePublished: "2026-07-23",
            dateModified: "2026-12-18",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                knowsAbout: ["Next.js", "React", "Sanity", "Headless CMS", "Web performance"],
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Next.js and content management",
            inLanguage: "en-US",
            wordCount: 2600,
            timeRequired: "PT12M",
            about: [
                { "@type": "Thing", "name": "Next.js", "sameAs": ["https://nextjs.org/", "https://en.wikipedia.org/wiki/Next.js"] },
                { "@type": "Thing", "name": "Sanity", "sameAs": ["https://www.sanity.io/"] },
                { "@type": "Thing", "name": "Headless CMS", "sameAs": ["https://en.wikipedia.org/wiki/Headless_content_management_system"] },
                { "@type": "Thing", "name": "Content Management", "sameAs": ["https://en.wikipedia.org/wiki/Content_management_system"] },
            ],
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: sources.map((source) => ({ "@type": "CreativeWork", ...source })),
        },
        {
            "@type": "WebPage",
            name: title,
            "@id": "https://www.pandacodegen.com/blog/nextjs-sanity-stack#webpage",
            url: "https://www.pandacodegen.com/blog/nextjs-sanity-stack",
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            breadcrumb: { "@id": "https://www.pandacodegen.com/blog/nextjs-sanity-stack#breadcrumb" },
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

const dealbreakers = [
    {
        item: "Two systems to run",
        why: "Sanity hosts the content and the Next.js site is hosted separately, often on Vercel. Each has its own account, settings, bill and failure points.",
        check: "Who owns both systems, and the connection between them, after launch.",
    },
    {
        item: "A smaller hiring pool",
        why: "W3Techs puts Sanity on less than 0.1% of the websites whose CMS it knows. Fewer developers have used it than WordPress.",
        check: "What each developer or agency has shipped on Sanity, with a link you can open.",
    },
    {
        item: "Preview takes setup",
        why: "Draft preview and click-to-edit need the project ID, dataset, tokens, allowed origins, preview URLs and Draft Mode set up correctly.",
        check: "That editors can see a draft before publishing, on staging and on the live site.",
    },
    {
        item: "Languages are built, not switched on",
        why: "Sanity stores translations. The Next.js site writes the hreflang tags, routes, slugs and fallbacks.",
        check: "Which languages, who edits each one, and what shows when a translation is missing.",
    },
    {
        item: "Free plan limits",
        why: "Free has public datasets only and 10,000 documents, with drafts counted. Growth costs $15 per seat a month.",
        check: "Your document count, editor seats, and whether any content must stay private.",
    },
    {
        item: "Leaving later",
        why: "Content lives in Sanity's Content Lake. The schema lives in your code repository.",
        check: "That you hold export access, the schema code and a list of your assets in your own name.",
    },
];

const builds = [
    {
        site: "A Step Above Medical (training school)",
        href: "/work/a-step-above-medical",
        inSanity: "Course and location content.",
        outside: "Classes, enrolments, attendance and exports in a Supabase staff portal. Students book and pay through Stripe.",
        editors: "The school's staff.",
    },
    {
        site: "Ladies 4 Jesus (nonprofit community site)",
        href: "/work/ladies-4-jesus",
        inSanity: "Ten schema types: two single pages (site settings and Paint & Praise) and eight document types, such as devotionals, blog posts, testimonies, Q&A, comments and pages.",
        outside: "Video uploads in Vercel Blob. A Sanity webhook removes the file when a submission is rejected or deleted.",
        editors: "A non-technical administrator, in Sanity Studio at /studio.",
    },
    {
        site: "Panda Patches (owned by our co-founder)",
        href: "/work/panda-patches",
        inSanity: "Product pages, patch styles, location pages, blog posts and FAQs.",
        outside: "Order data in Supabase. Checkout through Square.",
        editors: "The store's team.",
    },
];

export default function NextjsSanityStackPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "Next.js and Sanity")} />
                    <p className="mt-6 text-base leading-relaxed">Choosing a service? See <Link href="/services/cms-development" className="underline">Sanity CMS development</Link> and the real client editor. For the decision first, compare <Link href="/blog/sanity-vs-wordpress" className="underline">Sanity vs WordPress</Link> or <Link href="/blog/sanity-vs-supabase" className="underline">Sanity vs Supabase</Link>.</p>
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Next.js and CMS architecture</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Next.js and Sanity: <span className="italic text-cognac">Fit, Cost and Tradeoffs</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            What is Sanity in Next.js? Sanity is the content system where your team writes and edits.
                            Next.js is the website that displays it, and Sanity&apos;s next-sanity toolkit connects the
                            two. Use both when you need a custom site and a real editing workflow. Skip it when the site
                            is small and rarely changes, because you&apos;d be running two systems for little gain.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Updated December 18, 2026. We <Link href="/services/nextjs-development" className="underline">build Next.js and Sanity sites</Link>; three of them are listed below with
                            what Sanity does in each.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="nextjs-sanity-stack" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="nextjs-sanity-stack" published="2026-07-23" readTime="12 min read" linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/" />

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">The decision in one minute</h2>
                        <BlogList
                            items={[
                                "Use both when you need a custom-built site and a real editing workflow for your team. You're running two systems, so there should be a reason.",
                                "If your site is small and rarely changes, you may not need a headless CMS at all.",
                            ]}
                        />
                    </section>

                    <div className="my-8 grid gap-4 sm:grid-cols-3">
                        {[
                            { icon: FileText, title: "Sanity", body: "Where your content lives, and where your team writes and edits it." },
                            { icon: Workflow, title: "Next.js", body: "The site itself: the pages, how they load, and how they connect to everything else." },
                            { icon: Database, title: "Operations", body: "The running side: keeping it fast, backed up and monitored, and who fixes it when it breaks." },
                        ].map(({ icon: Icon, title: cardTitle, body }) => (
                            <div key={cardTitle} className="rounded-xl border border-stone-200 bg-stone-50 p-5">
                                <Icon className="mb-3 h-11 w-11 text-cognac" />
                                <h3 className="mb-2 font-bold text-charcoal">{cardTitle}</h3>
                                <p className="text-sm leading-relaxed text-stone-600">{body}</p>
                            </div>
                        ))}
                    </div>

                    <BlogHeader id="dealbreakers">What rules out a Sanity Next.js build?</BlogHeader>
                    <BlogText>
                        Six things rule it out more often than any feature gap: running two systems, a smaller hiring
                        pool, preview setup, languages, the Free plan&apos;s limits, and how you&apos;d leave. Check each
                        one against your own team before you compare features.
                    </BlogText>
                    <div className="my-8 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: What rules out a Sanity Next.js build?">
                        <table className="w-full min-w-[720px] text-left text-sm">
                            <caption className="sr-only">Six dealbreakers for a Next.js and Sanity build, checked 18 December 2026</caption>
                            <thead className="bg-stone-100 text-charcoal">
                                <tr>
                                    <th scope="col" className="p-4">Dealbreaker</th>
                                    <th scope="col" className="p-4">The problem</th>
                                    <th scope="col" className="p-4">What to check</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                {dealbreakers.map((row) => (
                                    <tr key={row.item}>
                                        <th scope="row" className="p-4 font-bold">{row.item}</th>
                                        <td className="p-4">{row.why}</td>
                                        <td className="p-4">{row.check}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        The plan limits are in our{" "}
                        <Link href="/blog/sanity-pricing" className={sourceLinkClass}>Sanity pricing guide</Link>, and
                        the usage figures come from W3Techs, quoted in full further down.
                    </BlogText>

                    <BlogHeader id="next-sanity">What is next-sanity?</BlogHeader>
                    <BlogText>
                        next-sanity is Sanity&apos;s official toolkit for connecting Sanity to Next.js. Sanity&apos;s
                        Next.js documentation says it works with the App Router and the Pages Router, and covers
                        fetching content on the server, Next.js caching, Draft Mode, live content, webhook validation,
                        Portable Text and visual editing. The site asks Sanity for content in GROQ, Sanity&apos;s query
                        language. The website and the content system stay two separate products, each with its own
                        settings and failure points.
                    </BlogText>
                    <BlogText>
                        Visual editing lets an editor click text on the page and land on the right field in Sanity
                        Studio, and see draft changes in a preview before publishing. You have to get several things
                        right for that to work: the project ID, the dataset, the tokens, which origins are allowed, the
                        preview URLs, and keeping staging separate from live. Give the draft credentials the least
                        access they need, and never expose them as public environment variables.
                    </BlogText>

                    <BlogHeader>Rendering does not inherit a performance score</BlogHeader>
                    <BlogText>
                        Next.js gives you server and client components, static and dynamic pages, caching and streaming.
                        Those are useful tools for getting crawlable output and staying inside a performance budget. They
                        don&apos;t make every page fast on their own. What still slows a page down: your queries, how you
                        handle caching, images, fonts, the JavaScript you ship to the browser, and any third-party
                        scripts your visitors have consented to.
                    </BlogText>
                    <InsightBox variant="warning" label="No framework outcome guarantee">
                        A Next.js and Sanity build doesn&apos;t guarantee 90-plus <Link href="/blog/how-to-achieve-100-pagespeed" className={sourceLinkClass}>Lighthouse</Link> scores, rankings or AI citations.
                        When a 90-plus target is accepted, PandaCodeGen names representative pages, mobile and desktop
                        profiles and three recorded passing runs per page and profile in the signed terms.
                    </InsightBox>
                    <BlogText>
                        How those numbers are gathered, and how lab runs differ from field data, is covered in{" "}
                        <Link href="/blog/core-web-vitals-explained" className={sourceLinkClass}>Core Web Vitals explained</Link>.
                        Building the frontend to a budget is the work described on our{" "}
                        <Link href="/services/custom-engineering" className={sourceLinkClass}>custom engineering service</Link> page.
                    </BlogText>

                    <BlogHeader id="still-relevant">Is Next.js still relevant in 2026?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Yes. On 18 December 2026, W3Techs reported Next.js on 4.4% of all websites, and on 6.0% of
                            the websites whose JavaScript library it can identify. Sanity is far smaller: W3Techs puts it
                            on less than 0.1% of the websites whose content management system it knows, and it
                            doesn&apos;t publish a figure below that line, so there&apos;s no trend to quote. W3Techs
                            updates both numbers daily.
                        </BlogText>
                    </div>
                    <BlogText>
                        The difference is a hiring and continuity question, not a quality one. Fewer people have used Sanity,
                        so expect a smaller pool of developers and fewer answers when you search for a problem. If
                        you&apos;re hiring for it, ask each candidate what they&apos;ve shipped on this stack;{" "}
                        <Link href="/blog/top-nextjs-agencies-2026" className={sourceLinkClass}>our Next.js agency shortlist</Link>{" "}
                        lists the other questions worth asking.
                    </BlogText>

                    <BlogHeader id="moving-away">Why are people leaving Next.js?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Our view: three complaints come up most. Caching behavior has changed between major
                            versions and has to be relearned, the rendering options are wide enough that two developers
                            on one project can disagree, and there&apos;s a pull toward one hosting provider. None of
                            those makes Next.js a bad choice. They make it one that needs someone to own the upgrades.
                            If nobody will, a simpler setup will serve you longer.
                        </BlogText>
                    </div>

                    <BlogHeader id="hreflang">Does Sanity automatically generate hreflang tags?</BlogHeader>
                    <BlogText>
                        No. Sanity stores your content and its translations; the Next.js site renders the pages, so the
                        hreflang tags are written in the Next.js code. Sanity documents field-level and document-level
                        localization patterns and optional plugins, and Next.js will serve a route per language. The
                        project still has to decide which document is the translation of which, what happens when one
                        is missing, how slugs work per language, the hreflang and canonical tags, the sitemaps, who can
                        edit which language, and how preview and publishing behave for each.
                    </BlogText>

                    <BlogHeader id="built-on-it">What we built on it</BlogHeader>
                    <BlogText>
                        We built these three sites on Next.js and Sanity. In each one, Sanity holds the content the
                        owner edits, and orders, bookings or uploads sit in another system. Two are independent
                        clients; Panda Patches is owned by our co-founder Imran, and we label it that way.
                    </BlogText>
                    <div className="my-8 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: What we built on it">
                        <table className="w-full min-w-[720px] text-left text-sm">
                            <caption className="sr-only">Three Next.js and Sanity sites built by PandaCodeGen: what Sanity holds, what sits outside it, and who edits</caption>
                            <thead className="bg-stone-100 text-charcoal">
                                <tr>
                                    <th scope="col" className="p-4">Site</th>
                                    <th scope="col" className="p-4">What Sanity holds</th>
                                    <th scope="col" className="p-4">What sits outside Sanity</th>
                                    <th scope="col" className="p-4">Who edits</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                {builds.map((row) => (
                                    <tr key={row.site}>
                                        <th scope="row" className="p-4 font-bold">
                                            <Link href={row.href} className={sourceLinkClass}>{row.site}</Link>
                                        </th>
                                        <td className="p-4">{row.inSanity}</td>
                                        <td className="p-4">{row.outside}</td>
                                        <td className="p-4">{row.editors}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        How much of Sanity&apos;s Free plan real sites use is measured in our{" "}
                        <Link href="/blog/sanity-pricing" className={sourceLinkClass}>Sanity Free plan usage data</Link>.
                    </BlogText>
                    <BlogText>
                        <a href="https://www.ladies4jesus.com" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Ladies 4 Jesus</a>{" "}
                        is public, so you can check it yourself. Its code, when we last checked it, ran
                        Next.js 16 on the App Router with React 19.2, Tailwind CSS 4 and Sanity v6, hosted on Vercel.
                        Sanity Studio is embedded in the site at <code>/studio</code>, so schema changes ship with the
                        site&apos;s normal deploy. Its pages refresh from Sanity every 60 seconds, so content edits reach
                        the live site in about a minute with no code deploy.
                    </BlogText>
                    <BlogText>
                        Moderation on Ladies 4 Jesus is a content-model decision. Testimonies, comments, contact
                        messages and content reports each carry a status field, and the site only shows a testimony or
                        comment once it&apos;s approved in Studio. That status controls what the site shows; it
                        isn&apos;t access control. Sanity&apos;s own guidance says a filter &ldquo;selects documents,
                        not queries&rdquo;, and that on a public dataset &ldquo;everyone can query for content in the
                        dataset without being authorized&rdquo;. Unauthenticated reads exclude drafts, but a document
                        marked pending isn&apos;t a draft. If submissions must be unreadable, not just hidden, make that
                        a dataset access decision.
                    </BlogText>
                    <InsightBox variant="info" label="One lab run, 2 August 2026">
                        The site has changed since then (a blog post type was added). Loaded in headless Chromium, one unthrottled run from one location: time to first byte (TTFB)
                        81 ms, 65 requests and 629 KB transferred, of which 273 KB was CSS and fonts and 216 KB was
                        JavaScript. The typography on a design-led site costs real bytes. One lab run isn&apos;t what
                        visitors experience; the site&apos;s own field data is the better measure.
                    </InsightBox>
                    <BlogText>
                        Three sites aren&apos;t a sample. They show how we set Sanity up for owners who edit without a
                        developer, not what your build will cost or how fast it will be.
                    </BlogText>

                    <BlogHeader>Content modeling and editorial fit</BlogHeader>
                    <BlogText>
                        Model the things your business reuses, such as services, locations, people, evidence and
                        articles, and put the rules in the schema itself. Structured content keeps pages consistent,
                        but an overly abstract model slows editors down, and a page builder can suit a team that
                        rearranges pages visually every week. File-based content can suit a site where developers make
                        every update.
                    </BlogText>
                    <BlogList
                        items={[
                            "Prototype the jobs your editors really do: writing a piece, getting it reviewed, previewing it, scheduling it, translating it, and taking it down.",
                            "Put the rules in the schema: what has to be filled in, how documents reference each other, who owns the slug, how images work, how rich text is stored, and which metadata is mandatory.",
                            "Check an editor can do the everyday things without calling a developer, and without being handed access they don't need.",
                        ]}
                    />

                    <BlogHeader id="cost">What does Sanity cost?</BlogHeader>
                    <BlogText>
                        Sanity has a $0 Free plan with no time limit, up to 20 user seats, public datasets only and 10,000
                        documents. Growth costs $15 per seat a month and adds private datasets, the Editor, Developer and
                        Contributor roles and 25,000 documents. Drafts count toward
                        the document limit, and the API request, CDN, asset and bandwidth allowances are the same on both
                        plans. Our{" "}
                        <Link href="/blog/sanity-pricing" className={sourceLinkClass}>Sanity pricing guide</Link>{" "}
                        has the full December 2026 table, and{" "}
                        <Link href="/blog/nextjs-hosting-zero-cost" className={sourceLinkClass}>what Next.js hosting actually costs</Link>{" "}
                        covers the other half of the bill.
                    </BlogText>

                    <BlogHeader>Security and governance boundaries</BlogHeader>
                    <BlogText>
                        Two systems means two sets of credentials, and the one that leaks is usually the CMS token, not
                        the site. Keep write and draft-read tokens server-side under least privilege, check that each
                        webhook really came from Sanity, and watch for revalidation that failed without an error.
                    </BlogText>
                    <BlogList
                        items={[
                            "Use separate production and non-production datasets and credentials where the risk model requires it.",
                            "Make sure an old webhook can't be replayed against you.",
                            "Go through who can see which dataset, who holds which role, which origins are allowed, who can reach preview, and which editor accounts are still active long after someone left.",
                            "Keep the content exports, the schema code, a list of your assets and written recovery steps under whatever ownership you agreed.",
                        ]}
                    />
                    <BlogText>
                        Settle ownership in writing before the build starts. Our{" "}
                        <Link href="/blog/do-you-own-your-website" className={sourceLinkClass}>checklist on website and account ownership</Link>{" "}
                        lists the accounts and records a client should hold in their own name.
                    </BlogText>

                    <BlogHeader id="alternatives">How does Sanity compare with WordPress, Payload and Contentful?</BlogHeader>
                    <BlogText>
                        Compare them on the same requirements, checked on the same day. WordPress, Contentful, Payload,
                        Storyblok, Sanity and file-based content differ in licensing, hosting and who runs the servers.
                        If anyone tells you Sanity is safer, cheaper, faster or more flexible, ask what they compared it
                        against, on what date, and whether both sides covered the same scope.{" "}
                        <Link href="/blog/cloudflare-emdash-wordpress-replacement" className={sourceLinkClass}>Our review of Cloudflare&apos;s EmDash CMS</Link>{" "}
                        applies these questions to a newer option.
                    </BlogText>
                    <BlogList
                        items={[
                            "How content is structured, how pieces relate, which languages, the media, and search.",
                            "Who can do what, how work gets approved, preview, scheduling, and whether you can see who changed what.",
                            "Frontend freedom, page composition and developer workflow.",
                            "The API, webhooks, moving your content in, getting it out, and everything it has to talk to.",
                            "Security, privacy, where the data physically sits, uptime, support, and what happens when you need to recover.",
                            "What three years costs you in vendor fees, hosting, engineering time and your own team's hours.",
                        ]}
                    />
                    <BlogText>
                        For the two most common alternatives, our{" "}
                        <Link href="/blog/wordpress-vs-nextjs" className={sourceLinkClass}>Next.js vs WordPress comparison</Link>{" "}
                        covers speed, editing and upkeep, and our{" "}
                        <Link href="/blog/payload-cms-pricing" className={sourceLinkClass}>Payload CMS pricing guide</Link>{" "}
                        covers the self-hosted option.
                    </BlogText>

                    <BlogHeader id="takeover">Which agencies can take over an unfinished Next.js and Sanity site?</BlogHeader>
                    <BlogText>
                        Any agency that has shipped Next.js and Sanity should be able to take one over, if the handover is complete.
                        Ask the current developer for the items below before anyone new touches the code, and ask each
                        agency what it has shipped on this stack. The three sites above are builds we started
                        ourselves, so hold us to the same list.
                    </BlogText>
                    <BlogList
                        items={[
                            "Administrator access to the Sanity project, the code repository with the schema, and the hosting account, all in your name.",
                            "Written down: the tokens, the roles, the datasets, the allowed origins, the webhooks, and which environment each belongs to.",
                            "How to export content, deploy, monitor and roll back, and who to call.",
                            "A demonstration of published, draft and preview working, and of what caching and revalidation actually do.",
                            "One real example of each page type checked for metadata, what actually renders, accessibility and speed.",
                        ]}
                    />
                    <BlogText>
                        When the build replaces a site that already ranks, add the URL and redirect checks in{" "}
                        <Link href="/blog/will-migrating-hurt-my-seo" className={sourceLinkClass}>what a migration does to search visibility</Link>{" "}
                        to the same list.
                    </BlogText>

                    <BlogHeader id="who-should-choose">Who should choose Next.js and Sanity</BlogHeader>
                    <BlogList
                        items={[
                            "Your team edits content every week and needs preview, roles and structured content.",
                            "The site needs features a site builder doesn't offer, such as bookings, a portal or custom integrations.",
                            "You'll reuse the same content across pages, languages or channels.",
                            "Someone will own upgrades to both systems after launch.",
                        ]}
                    />

                    <BlogHeader id="simpler">Who should choose something simpler</BlogHeader>
                    <BlogText>
                        If your site is small and rarely changes, you may not need a headless CMS at all. Ownership
                        decides it more than features: if nobody will own the two systems and the connection between
                        them, a simpler setup will serve you longer.
                    </BlogText>
                    <BlogList
                        items={[
                            "The site is small, rarely changes and has no non-technical editing requirement.",
                            "Your team needs to build pages visually, and nobody has shown you Sanity Studio doing that.",
                            "The budget won't carry two systems, the work to connect them, and someone owning it afterwards.",
                            "The managed platform you already pay for meets your needs on search, speed, integrations, governance and getting your data out.",
                        ]}
                    />
                    <BlogText>
                        Where the choice is really a budget question, work through{" "}
                        <Link href="/blog/how-much-does-a-website-cost" className={sourceLinkClass}>what shapes the cost of a custom website</Link>{" "}
                        and{" "}
                        <Link href="/blog/website-rebuild-cost-2026" className={sourceLinkClass}>what a rebuild involves</Link>{" "}
                        before committing to two systems.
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

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <CheckCircle2 className="mb-5 h-11 w-11 text-cognac" />
                        <h2 className="mb-3 text-3xl font-bold">Book a call with the founders</h2>
                        <p className="mb-4 max-w-2xl leading-relaxed text-stone-300">
                            We map your content, what your editors actually do each week, the languages you need, what it
                            connects to and who should own what. Then we tell you whether Sanity is right or whether
                            something simpler is.
                        </p>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            Websites start at $1,500, and sites with bookings, payments and a staff or customer portal
                            start at $10,000, paid 30/40/30. If we fail to deliver the signed scope, we refund 100% of the
                            fees paid for it and start the refund within 4 to 5 business days.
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
