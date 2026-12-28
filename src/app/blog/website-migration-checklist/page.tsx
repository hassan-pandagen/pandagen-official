import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight, Download } from "lucide-react";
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
const QuoteModalButton = dynamicImport(() => import("@/components/ui/QuoteModalButton"));

const postId = "website-migration-checklist";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
// 18 Dec 2026: written after the Search Console gap scan. A template page: the checklist is on the
// page as text and as a free CSV (no email gate), with a redirect map template. Google facts are
// quoted from its site-move page, read 18 Dec 2026 (page last updated 20 Aug 2026).
const title = "Website Migration Checklist: 30 Steps to Keep SEO, Forms and Email Working";
const description =
    "A free website migration checklist and redirect map template: 30 steps before, during and after launch, including the SEO steps that protect your rankings.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "website migration checklist",
        "SEO migration checklist",
        "site migration checklist",
        "redirect map template",
        "website launch checklist",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-12-18",
        modifiedTime: "2026-12-18",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath(`/blog/${postId}`)],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "Google Search Central: site moves with URL changes", url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" },
    { name: "Google Search Central: redirects and Google Search", url: "https://developers.google.com/search/docs/crawling-indexing/301-redirects" },
    { name: "Search Console Help: Change of Address tool", url: "https://support.google.com/webmasters/answer/9370220" },
];

const phases: { id: string; heading: string; intro: string; steps: [string, string][] }[] = [
    {
        id: "before",
        heading: "Before the move: inventory and plan",
        intro: "Most migration damage starts here, with a page, form or redirect nobody wrote down. Steps 1 to 10 make the list the rest of the move is checked against.",
        steps: [
            ["List every URL on the old site.", "Crawl the site, then add every page with impressions in Google Search Console (Performance, then Pages). Pages that get search traffic but aren't in the menu are the ones that go missing."],
            ["Record a baseline.", "Save clicks and impressions per page, the top queries, and your form and sales numbers, with the date. After launch this is what you compare against."],
            ["List every form, booking, payment and integration.", "Write down where each one sends its data today: an inbox, a CRM, a sheet or a payment provider."],
            ["List what the old platform won't export.", "Page layouts, apps and some product data usually have to be rebuilt by hand. Our platform guides below list the gaps."],
            ["Export the old site's existing redirects.", "Old redirects have to keep working, and any chains (one redirect pointing to another) are the moment to cut."],
            ["Confirm who owns the domain, DNS and email.", "Get the logins for the registrar, the DNS host and the email provider, in the business's name, before anything changes."],
            ["Check the domain can be moved.", "It has to be unlocked and outside any transfer waiting period your registrar sets."],
            ["Decide which URLs change.", "Keep URLs the same wherever you can. Write down every one that changes."],
            ["Build the redirect map.", "Every old URL that changes gets one new URL: its closest matching page, not the homepage. The template below has the columns."],
            ["Freeze or log content edits on the old site.", "Anything edited on the old site after content has moved gets lost unless someone logs it."],
        ],
    },
    {
        id: "staging",
        heading: "Build and test on a staging site",
        intro: "Build the new site where search engines can't see it yet, and test it against the lists from steps 1 to 10.",
        steps: [
            ["Hide the staging site from search.", "Put it behind a password or a noindex tag, so Google doesn't index a half-built copy."],
            ["Move content with its SEO fields.", "Titles, meta descriptions, headings, image alt text and structured data move with the words."],
            ["Rebuild and test every form.", "Send a test submission from each form and check it arrives where step 3 says it should."],
            ["Rebuild tracking.", "Analytics, ad conversion events and the consent banner, all firing on staging."],
            ["Test the redirect map.", "Each old URL should return one permanent (301) redirect to a page that loads. No chains, no 404s."],
            ["Check speed and accessibility on the key pages.", "Run PageSpeed Insights and an accessibility check on the pages that bring in enquiries."],
            ["Point internal links at the new URLs.", "Menus and links inside the text go straight to the new addresses, not through redirects."],
            ["Prepare the XML sitemap and robots.txt.", "The sitemap lists only the new, live URLs, and robots.txt doesn't block them."],
        ],
    },
    {
        id: "launch",
        heading: "Launch day",
        intro: "Launch is a short list done in order. Email is the thing most often broken by accident, so step 20 gets its own line.",
        steps: [
            ["Remove the staging block.", "Take off the password or noindex tag on the new site."],
            ["Switch DNS and keep email working.", "Change the website records only. Leave the email (MX) records as they are, or recreate them first if the DNS host changes."],
            ["Turn on the redirects.", "Put the redirect map live on the new site."],
            ["Tell Google.", "Submit the new sitemap in Search Console. File a Change of Address only if the domain itself changed."],
            ["Test forms, payments and tracking on the live site.", "Put a real test submission, booking or order through the live site, not just staging."],
            ["Spot-check old URLs.", "Open a sample of old URLs from step 1 and check each lands on the right new page."],
        ],
    },
    {
        id: "after",
        heading: "After launch: the first weeks",
        intro: "Rankings can move while Google recrawls the site. The job after launch is catching real problems, such as 404s and broken forms, quickly.",
        steps: [
            ["Watch Search Console for errors.", "Check 404s and indexing errors daily for the first weeks, then weekly. Fix each 404 with a redirect to its closest page."],
            ["Compare with the baseline.", "Compare clicks and impressions per page with the numbers from step 2."],
            ["Keep the redirects.", "Google's guidance is to keep them as long as possible, generally at least 1 year."],
            ["Keep the old site archived.", "Keep the old site or its full export until the new one has checked out."],
            ["Update the links you control.", "Google Business Profile, social profiles and directory listings should point to the new URLs."],
            ["Cancel what you no longer need.", "Cancel the old platform plan, apps and plugins once the new site checks out, not before."],
        ],
    },
];

// First step number of each phase, so numbering runs 1 to 30 across the four lists.
const phaseStarts = phases.map((_, i) => phases.slice(0, i).reduce((n, p) => n + p.steps.length, 1));

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            image: ogImageUrlForPath(`/blog/${postId}`),
            description,
            datePublished: "2026-12-18",
            dateModified: "2026-12-18",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["Website migration", "Technical SEO", "Redirects", "Next.js", "WordPress"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Website migration",
            inLanguage: "en-US",
            about: [
                { "@type": "Thing", name: "Website migration", sameAs: ["https://en.wikipedia.org/wiki/Data_migration"] },
                { "@type": "Thing", name: "URL redirection", sameAs: ["https://en.wikipedia.org/wiki/URL_redirection"] },
                { "@type": "Thing", name: "Search engine optimization", sameAs: ["https://en.wikipedia.org/wiki/Search_engine_optimization"] },
            ],
            timeRequired: "PT9M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: sources.map((source) => ({ "@type": "CreativeWork", ...source })),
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

const inlineLinkClass =
    "font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac";

export default function WebsiteMigrationChecklistPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "Website migration checklist")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Free template</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Website Migration Checklist: <span className="italic text-cognac">30 Steps to Keep SEO, Forms and Email Working</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            A website migration checklist has four parts: list everything on the old site, build and
                            test the new one on a hidden staging copy, launch with redirects live, then watch Search
                            Console for the first weeks. The step that protects your rankings is the redirect map: every
                            old URL sent to its closest new page with a permanent (301) redirect, kept for at least a
                            year, as Google advises. The 30 steps are below, with a free spreadsheet copy.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">Google&apos;s site-move guidance read December 18, 2026 (Google last updated it August 20, 2026).</p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id={postId} />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="website-migration-checklist" published="2026-12-18" readTime="9 min read" />

                    <section id="download" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-3 text-2xl font-bold text-charcoal">Download the checklist and the redirect map template</h2>
                        <p className="mb-5 leading-relaxed text-stone-700">
                            Both are CSV files, free, with no email needed. They open in Google Sheets (File, then Import)
                            or Excel. The checklist has an owner and a done column for each step; the redirect map has
                            example rows to overwrite.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <a href="/resources/website-migration-checklist.csv" download className="inline-flex items-center gap-2 rounded-full bg-charcoal px-5 py-3 text-sm font-bold text-white hover:bg-black">
                                <Download className="h-4 w-4" aria-hidden="true" /> Migration checklist (CSV)
                            </a>
                            <a href="/resources/redirect-map-template.csv" download className="inline-flex items-center gap-2 rounded-full border border-charcoal px-5 py-3 text-sm font-bold text-charcoal hover:bg-stone-100">
                                <Download className="h-4 w-4" aria-hidden="true" /> Redirect map template (CSV)
                            </a>
                        </div>
                    </section>

                    {phases.map((phase, phaseIndex) => (
                        <section key={phase.id} aria-labelledby={phase.id}>
                            <BlogHeader id={phase.id}>{phase.heading}</BlogHeader>
                            <BlogText>{phase.intro}</BlogText>
                            <ol start={phaseStarts[phaseIndex]} className="my-6 space-y-4">
                                {phase.steps.map(([step, detail], i) => (
                                    <li key={step} className="flex gap-4 rounded-xl border border-stone-200 p-4">
                                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cognac/10 text-sm font-bold text-charcoal" aria-hidden="true">{phaseStarts[phaseIndex] + i}</span>
                                        <p className="leading-relaxed text-stone-700">
                                            <strong className="text-charcoal">{step}</strong>{` ${detail}`}
                                        </p>
                                    </li>
                                ))}
                            </ol>
                        </section>
                    ))}

                    <BlogHeader id="redirect-map">What is a redirect map?</BlogHeader>
                    <BlogText>
                        A redirect map is a spreadsheet with one row per old URL that changes: the old address, the new
                        address, the redirect type (301 for a permanent move) and whether you&apos;ve tested it. It&apos;s
                        what tells the new site where to send visitors and Google when they arrive at an old link. Send
                        each old page to its closest new page. Sending everything to the homepage loses the match
                        between the old page and what people searched for.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: What is a redirect map?">
                        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                            <caption className="sr-only">Example redirect map rows, using example.com addresses</caption>
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Old URL</th><th className="p-4">New URL</th><th className="p-4">Type</th><th className="p-4">Why this destination</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-normal">/services/web-design.html</th><td className="p-4">/services/web-design</td><td className="p-4">301</td><td className="p-4">Same page; .html dropped</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-normal">/blog/2024/05/spring-offer</th><td className="p-4">/blog/spring-offer</td><td className="p-4">301</td><td className="p-4">Same post; date folders removed</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-normal">/old-pricing</th><td className="p-4">/pricing</td><td className="p-4">301</td><td className="p-4">Closest matching page</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-normal">/team/jane</th><td className="p-4">/about</td><td className="p-4">301</td><td className="p-4">Page merged into About</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader id="seo-checklist">The SEO migration checklist: the steps that protect rankings</BlogHeader>
                    <BlogText>
                        If you only have time for part of the list, the SEO-critical steps are 1 (every URL), 2 (the
                        baseline), 8 and 9 (decide URL changes and map redirects), 12 (move titles, descriptions and
                        structured data), 15 (test redirects), 17 and 18 (internal links and sitemap), 21 and 22
                        (redirects live, sitemap submitted), 25 (fix 404s) and 27 (keep redirects). What a move can and
                        can&apos;t promise for rankings is covered in{" "}
                        <Link href="/blog/will-migrating-hurt-my-seo" className={inlineLinkClass}>will migrating hurt my SEO</Link>.
                    </BlogText>

                    <BlogHeader id="google">What Google says about site moves</BlogHeader>
                    <BlogText>
                        Google&apos;s guide to site moves with URL changes says to keep redirects &ldquo;for as long as
                        possible, generally at least 1 year&rdquo;, so Google can transfer signals to the new URLs. It
                        also says permanent redirects &ldquo;don&apos;t cause a loss in PageRank&rdquo;, that submitting
                        a sitemap can speed up discovery, and that moving a site in sections is fine. The Change of
                        Address tool in Search Console is only for moving to a different domain or subdomain; a
                        redesign on the same domain doesn&apos;t need it.
                    </BlogText>

                    <BlogHeader id="platforms">Platform-specific steps</BlogHeader>
                    <BlogText>
                        Step 4 depends on where you&apos;re moving from, because each platform exports something
                        different. Our guides list the gaps for{" "}
                        <Link href="/blog/wordpress-migration-cost" className={inlineLinkClass}>WordPress</Link>,{" "}
                        <Link href="/blog/woocommerce-migration-cost" className={inlineLinkClass}>WooCommerce</Link>,{" "}
                        <Link href="/blog/webflow-migration-cost" className={inlineLinkClass}>Webflow</Link>,{" "}
                        <Link href="/blog/wix-migration-cost" className={inlineLinkClass}>Wix</Link> and{" "}
                        <Link href="/blog/squarespace-migration-cost" className={inlineLinkClass}>Squarespace</Link>, and{" "}
                        <Link href="/blog/website-portability" className={inlineLinkClass}>what each website platform lets you export</Link>{" "}
                        puts them side by side. For prices, see{" "}
                        <Link href="/blog/website-migration-cost-2026" className={inlineLinkClass}>what a website migration costs</Link>.
                    </BlogText>

                    <BlogHeader id="with-us">If you&apos;d rather we run the checklist</BlogHeader>
                    <BlogText>
                        We work through this list on every move: the old site stays live until the new one is checked,
                        and the domain and email move last. MyCustomPatches moved from WordPress to a custom build in
                        about 22 days (the owner&apos;s figure); the{" "}
                        <Link href="/work/mycustompatches" className={inlineLinkClass}>MyCustomPatches case study</Link>{" "}
                        has the details. Our website tiers are Starter from $1,500 (up to 7 pages), Growth from $3,500
                        (8 to 20 pages) and Scale from $5,000 (more than 20 pages or a complex store), paid 30 percent at
                        onboarding and 70 percent at launch. If we fail to deliver the signed scope, we refund 100% of
                        the fees paid for it and start the refund within 4 to 5 business days. How we run a move is on{" "}
                        <Link href="/services/wordpress-migration" className={inlineLinkClass}>our WordPress migration service</Link>{" "}
                        page.
                    </BlogText>

                    {postFAQs.length > 0 && <BlogFaq faqs={postFAQs} heading="Frequently asked questions" id="faq" />}

                    <BlogHeader>Primary sources</BlogHeader>
                    <ul className="mb-12 space-y-3 text-sm text-stone-600">
                        {sources.map((source) => (
                            <li key={source.url}>
                                <a href={source.url} target="_blank" rel="noopener noreferrer" className={inlineLinkClass}>
                                    {source.name}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <h2 className="mb-3 font-serif text-3xl">Moving a site and want a second pair of eyes?</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            Tell us what you&apos;re moving from and to. We&apos;ll point out the steps on this list that are
                            riskiest for your site and give you a written price if you want us to run the move.
                        </p>
                        <QuoteModalButton cta="migration_checklist" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
                            Ask us about your move <ArrowRight className="h-4 w-4" />
                        </QuoteModalButton>
                    </section>

                    <TopicUpLink postId={postId} />

                    <RelatedPosts currentPostId={postId} />
                </article>
            </main>
        </>
    );
}
