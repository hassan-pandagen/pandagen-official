import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CheckCircle2 } from "@/components/ui/EditorialIcons";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogList, BlogText, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import { asOf, spec } from "@/data/spec-facts";
import { startingPrice } from "@/data/company-facts";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = dynamicImport(() => import("@/components/ui/CalModalButton"));

const postId = "payload-cms-pricing";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "Payload CMS Pricing: What It Costs to Run (2026)";
const description =
    "Payload CMS is free under the MIT license. Compare hosting and database costs on Vercel, Neon and Cloudflare and see how we set up our demo.";

const license = spec("payload-license");
const figma = spec("payload-figma");
const enterprise = spec("payload-enterprise");
const cloud = spec("payload-cloud-status");
const deploys = spec("payload-deploy-options");
const release = spec("payload-security-release");
const vercelPro = spec("vercel-pro-price");
const vercelProIncluded = spec("vercel-pro-included");
const hobbyUse = spec("vercel-hobby-commercial-use");
const neonFree = spec("neon-free-plan");
const workersPaid = spec("cloudflare-workers-paid");
const d1 = spec("cloudflare-d1-paid");
const r2 = spec("cloudflare-r2-pricing");
const neonLimits = spec("neon-free-limits");
const adapters = spec("payload-database-adapters");
const cloudLaunch = spec("payload-cloud-launch");
const workersFrom = workersPaid.value.match(/\$\d+/)?.[0] ?? "";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    keywords: [
        "Payload CMS pricing",
        "Payload pricing",
        "Payload Cloud",
        "is Payload CMS free",
        "Payload CMS hosting cost",
        "Payload Enterprise",
        "Payload CMS Vercel",
        "Payload CMS Cloudflare",
    ],
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-12-17",
        modifiedTime: "2026-12-17",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath(`/blog/${postId}`)],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "Payload: get started (licence, deploy options, Enterprise)", url: license.source },
    { name: "Payload: Enterprise features", url: enterprise.source },
    { name: "Payload blog: Payload is joining Figma (June 17, 2025)", url: figma.source },
    { name: "Payload on GitHub: releases", url: release.source },
    { name: "Payload docs: database adapters", url: adapters.source },
    { name: "Payload blog: post archive (Payload Cloud launch posts, 2023)", url: cloudLaunch.source },
    { name: "Vercel: Pro plan", url: vercelPro.source },
    { name: "Vercel: terms of service (Hobby plan use)", url: hobbyUse.source },
    { name: "Neon: pricing", url: neonFree.source },
    { name: "Neon docs: plans", url: neonLimits.source },
    { name: "Cloudflare: Workers pricing", url: workersPaid.source },
    { name: "Cloudflare: D1 pricing", url: d1.source },
    { name: "Cloudflare: R2 pricing", url: r2.source },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            description,
            datePublished: "2026-12-17",
            dateModified: "2026-12-17",
            image: ogImageUrlForPath(`/blog/${postId}`),
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                knowsAbout: ["Payload CMS", "Next.js", "Vercel", "PostgreSQL", "Headless CMS"],
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Development",
            inLanguage: "en-US",
            wordCount: 1700,
            timeRequired: "PT9M",
            about: [
                { "@type": "SoftwareApplication", name: "Payload CMS", url: "https://payloadcms.com", applicationCategory: "Content management system" },
                { "@type": "Thing", name: "Headless content management system" },
                { "@type": "Organization", name: "Vercel", url: "https://vercel.com" },
                { "@type": "Organization", name: "Neon", url: "https://neon.com" },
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
            datePublished: "2026-12-17",
            dateModified: "2026-12-17",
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

const hostingRows: [string, string, string, string][] = [
    ["App hosting", `Vercel Pro: ${vercelPro.value}, which includes ${vercelProIncluded.value}`, `Cloudflare Workers Paid: ${workersPaid.value}`, "Vercel Hobby is free but limited to personal or non-commercial use"],
    ["Database", `Neon Free: ${neonFree.value.replace(/; the database.*$/, "")}`, `D1: ${d1.value}`, "Neon's Free database sleeps after 5 minutes idle, so the first request after a pause waits for it to wake. D1 isn't on Payload's list of officially supported databases"],
    ["File uploads", "Vercel Blob or an S3-compatible bucket, billed by the provider", `R2: ${r2.value}`, "A site with no upload fields pays nothing here"],
    ["Payload licence", "$0", "$0", "MIT licence on both"],
];

export default function PayloadCmsPricingPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "Payload CMS pricing")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Payload CMS</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Payload CMS Pricing: <span className="italic text-cognac">Free Software, Real Running Costs</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            Payload CMS pricing is $0 for the software and {vercelPro.value} to run a small, low-traffic
                            business site on Vercel Pro with Neon&apos;s Free database, plus any usage beyond Vercel&apos;s
                            included credit. Payload is open source under the MIT licence, so you can self-host it in
                            production anywhere Node.js runs. Payload Enterprise has no published price.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Checked {asOf("payload-cloud-status")} against Payload&apos;s website and GitHub releases, and the
                            pricing pages of Vercel, Neon and Cloudflare.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id={postId} />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="payload-cms-pricing" published="2026-12-17" readTime="9 min read" linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/" />

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">Payload pricing: the short answer</h2>
                        <BlogList
                            items={[
                                `The software: $0. Payload is ${license.value}, including in production.`,
                                `Cheapest setup: from ${workersFrom} a month on Cloudflare Workers Paid, or ${vercelPro.value} on Vercel Pro with Neon's Free database, before usage.`,
                                "Payload Cloud: is it shut down? Unknown. It isn't named on the Payload pages listed below, and payloadcms.com/pricing returns a 404.",
                                "Payload Enterprise: no published price. You get one after a sales call.",
                                "Payload is a framework for developers. Plan on a developer to build it and keep it updated.",
                            ]}
                        />
                    </section>

                    <BlogHeader>Is Payload CMS free?</BlogHeader>
                    <BlogText>
                        Yes. Payload is {license.value}. Payload&apos;s get-started page says you can &ldquo;deploy it
                        anywhere you can run a Node.js app, for free, forever.&rdquo; That includes production, and the
                        licence has no seat fee. Payload runs inside a Next.js app and stores content in{" "}
                        {adapters.value}, its officially supported databases. The cost moves to the services it runs on
                        and the developer time to build, deploy and upgrade it.
                    </BlogText>
                    <BlogText>
                        Ownership changed in 2025: {figma.value.charAt(0).toLowerCase() + figma.value.slice(1)}. The code
                        is still MIT licensed on GitHub, and releases kept coming through December 2026.
                    </BlogText>

                    <BlogHeader>What happened to Payload Cloud?</BlogHeader>
                    <BlogText>
                        Payload Cloud isn&apos;t named on Payload&apos;s home, get-started or enterprise pages as of {asOf("payload-cloud-status")}, and payloadcms.com/pricing returns a 404. Payload Cloud was Payload&apos;s own
                        hosting, {cloudLaunch.value}. Payload hasn&apos;t published a post saying what changed, so
                        whether Cloud still takes new sign-ups is unknown. Payload&apos;s get-started page now points to
                        two hosts instead: {deploys.value}.
                    </BlogText>
                    <BlogText>
                        If an older article quotes Payload Cloud plans and prices, check them with Payload&apos;s sales
                        team before you budget around them.
                    </BlogText>

                    <BlogHeader>What does Payload Enterprise cost?</BlogHeader>
                    <BlogText>
                        Payload doesn&apos;t publish an Enterprise price. Enterprise is sold through a sales call. It
                        adds {enterprise.value.replace(/^no published price; sold through a sales call, with /, "")}; the
                        enterprise page marks the visual editor and multi-player editing as coming soon. A small
                        business site rarely needs it. Payload&apos;s docs cover drafts, versions and localization as
                        regular features with no Enterprise label.
                    </BlogText>

                    <BlogHeader>What does it cost to host Payload each month?</BlogHeader>
                    <BlogText>
                        Hosting Payload costs {vercelPro.value} on Vercel Pro with Neon&apos;s Free database, or from{" "}
                        {workersFrom} a month on Cloudflare Workers Paid, before usage. Add file storage if editors
                        upload images or documents. These are the two setups Payload offers one-click deploys for, with
                        each provider&apos;s published price as of {asOf("neon-free-plan")}.
                    </BlogText>
                    <div className="my-8 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: What does it cost to host Payload each month?">
                        <table className="w-full min-w-[720px] text-left text-sm">
                            <caption className="sr-only">Monthly cost of running Payload CMS on Vercel and Neon or on Cloudflare</caption>
                            <thead className="bg-stone-50 text-stone-700">
                                <tr>
                                    <th className="p-4">Cost</th>
                                    <th className="p-4">Vercel + Neon</th>
                                    <th className="p-4">Cloudflare Workers + D1 + R2</th>
                                    <th className="p-4">What to know</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                {hostingRows.map(([cost, vercel, cloudflare, note]) => (
                                    <tr key={cost}>
                                        <td className="p-4 font-semibold">{cost}</td>
                                        <td className="p-4">{vercel}</td>
                                        <td className="p-4">{cloudflare}</td>
                                        <td className="p-4">{note}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Vercel requires Pro for commercial use: its terms limit the free Hobby plan to{" "}
                        {hobbyUse.value.toLowerCase()}. Cloudflare&apos;s paid Workers plan starts at {workersFrom} a month.
                    </BlogText>
                    <BlogText>
                        Neon&apos;s Free plan has a ceiling. {neonLimits.value.charAt(0).toUpperCase() + neonLimits.value.slice(1)}.
                        A small site with light traffic can fit; once it doesn&apos;t, Neon&apos;s Launch plan bills{" "}
                        {neonFree.qualifier?.replace(/^.*Launch usage is /, "")}, with no monthly minimum, and can keep
                        the database awake. For what a full site
                        costs to run, domain and email included, see{" "}
                        <Link href="/blog/website-monthly-running-cost" className={sourceLinkClass}>what a website and database cost each month</Link>.
                    </BlogText>

                    <BlogHeader>Our Payload demo setup</BlogHeader>
                    <BlogText>
                        We built a working demo app on Payload 3 for a proposal in December 2026: a public chat page,
                        a Payload admin where staff edit programs and organizations, and a reports page. It runs on our
                        Vercel Pro team with a Neon Postgres database on the Free plan, added through the Vercel
                        Marketplace in a US East region. The project sits on the Pro plan we already pay for, and the
                        database costs $0 on Neon&apos;s Free plan. It&apos;s a demo, not a live production site, so it
                        shows the setup, not what heavy traffic costs.
                    </BlogText>
                    <BlogList
                        items={[
                            "Locally, Payload runs on a SQLite file, so a developer needs no database server to start. On Vercel, the same code switches to Postgres.",
                            "Database changes go through Payload migrations only, never synced automatically, so production data isn't changed by a developer's local edits.",
                            "The demo has no upload fields, so it has no file storage bill.",
                            "Its AI chat uses the Claude API, billed per use by Anthropic. That's a cost of the feature, not of Payload.",
                        ]}
                    />

                    <BlogHeader>Updates are part of the price</BlogHeader>
                    <BlogText>
                        Self-hosting means you, or your developer, apply Payload&apos;s updates. The latest was{" "}
                        {release.value}. Nobody applies those for you on a self-hosted site. Plan time every month to
                        upgrade and test, or put it in a{" "}
                        <Link href="/services/website-maintenance" className={sourceLinkClass}>website maintenance plan</Link>.
                        A 4.0 beta is also out, so a major upgrade will land on your list at some point.
                    </BlogText>

                    <BlogHeader>What does a Payload website cost to build?</BlogHeader>
                    <BlogText>
                        The build is usually the biggest cost. Our published starting prices apply to Payload builds:
                        websites from {startingPrice("Starter")} for up to 7 pages, {startingPrice("Growth")} for 8 to 20
                        pages, and from $10,000 for a website with bookings, payments and a staff
                        or customer portal. Moving an old site, with its redirects, is included. The price is fixed in writing after a free written check. The{" "}
                        <Link href="/pricing" className={sourceLinkClass}>pricing page</Link> lists what each tier includes.
                    </BlogText>

                    <BlogHeader>When is Payload the wrong choice?</BlogHeader>
                    <BlogText>
                        Payload suits a site with a developer behind it. It&apos;s a framework, so new features are
                        written in code, not installed from a plugin store. If you want to add features yourself without
                        a developer, WordPress fits better. If you want a hosted editor with no servers to run, look at
                        Sanity: our{" "}
                        <Link href="/blog/sanity-pricing" className={sourceLinkClass}>Sanity pricing guide</Link>{" "}
                        covers its plans and limits, and the{" "}
                        <Link href="/blog/sanity-vs-wordpress" className={sourceLinkClass}>Sanity vs WordPress comparison</Link>{" "}
                        tests both on real editing tasks. Our <Link href="/blog/nextjs-sanity-stack" className={sourceLinkClass}>Next.js and Sanity guide</Link> lists six dealbreakers to check first.
                    </BlogText>

                    <InsightBox variant="info" label="What this page doesn't claim">
                        Vendor prices change. Every figure here carries the date we read it, and the links below go to
                        the pages we read. Your bill depends on your traffic, data and uploads, so check each provider&apos;s
                        usage page after your first full month.
                    </InsightBox>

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
                        <h2 className="mb-3 text-3xl font-bold">Planning a Payload site?</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            Talk to the founders. We&apos;ll tell you whether Payload fits, which host suits your traffic,
                            and what the build and running costs come to, in writing.
                        </p>
                        <CalModalButton className="inline-flex items-center gap-2 rounded-full bg-cognac px-6 py-3 font-bold text-white transition hover:bg-cognac/90">
                            Book a 15-min call <ArrowRight className="h-5 w-5" />
                        </CalModalButton>
                    </section>

                    <BlogFaq faqs={postFAQs} heading="Frequently asked questions" id="faq" />
                    <TopicUpLink postId={postId} />

                    <RelatedPosts currentPostId={postId} />
                </article>
            </main>
        </>
    );
}
