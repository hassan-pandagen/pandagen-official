import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { datasetSchemas } from "@/data/datasets";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { CircleDollarSign, FileCode2, Gauge, Route, ShieldCheck } from "@/components/ui/EditorialIcons";
import Link from "next/link";
import lazyLoad from "next/dynamic";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogQuote, BlogText } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import type { Metadata } from "next";

const postFAQs = blogPosts.find(post => post.id === "leaving-webflow-2026")?.faqs ?? [];

const RelatedPosts = lazyLoad(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = lazyLoad(() => import("@/components/ui/CalModalButton"));

export const dynamic = "force-static";

export const metadata: Metadata = {
    title: "Leaving Webflow in 2026: Stay, Optimize, or Migrate?",
    description: "A current 2026 framework for leaving Webflow: pricing and bandwidth changes, export limits, total cost, performance diagnosis, and an SEO-safe migration plan.",
    alternates: {
        canonical: "/blog/leaving-webflow-2026",
    },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "leaving webflow 2026",
        "webflow too expensive 2026",
        "webflow alternative custom code",
        "migrate from webflow 2026",
        "webflow problems 2026",
        "webflow bandwidth limit",
        "webflow code export limitations",
        "is webflow still relevant",
        "webflow alternatives",
    ],
    openGraph: {
        title: "Leaving Webflow in 2026: A Practical Decision Framework",
        description: "Decide whether to stay, optimize, or migrate using current Webflow plan terms, total cost, export constraints, performance data, and SEO migration controls.",
        type: "article",
        publishedTime: "2026-04-06",
        modifiedTime: "2026-12-28",
        authors: ["Hassan Jamal"],
        url: "https://www.pandacodegen.com/blog/leaving-webflow-2026",
        images: [ogImageForPath("/blog/leaving-webflow-2026")],
    },
    twitter: {
        card: "summary_large_image",
        title: "Leaving Webflow in 2026: Stay, Optimize, or Migrate?",
        description: "A current guide to Webflow costs, limits, exports, performance, SEO risk, and migration planning.",
    },
};

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        ...datasetSchemas("leaving-webflow-2026"),
        {
            "@type": "Article",
            "@id": "https://www.pandacodegen.com/blog/leaving-webflow-2026#article",
            "headline": "Leaving Webflow in 2026: Stay, Optimize, or Migrate?",
            "description": "A practical framework for deciding whether to stay on Webflow, optimize the current implementation, or plan an SEO-safe migration.",
            "image": ogImageUrlForPath("/blog/leaving-webflow-2026"),
            "datePublished": "2026-04-06T00:00:00-05:00",
            "dateModified": "2026-12-28T00:00:00-05:00",
            "author": {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                "name": "Hassan Jamal",
                "jobTitle": "Co-founder and Lead Engineer",
                "url": "https://www.pandacodegen.com/about/hassan",
                "image": { "@type": "ImageObject", "url": "https://www.pandacodegen.com/team/hassan.png", "width": 400, "height": 400 },
                "knowsAbout": ["Webflow", "Website migration", "Content management systems", "Technical SEO", "Next.js"],
                "sameAs": [
                    "https://www.linkedin.com/in/hassan-jamal-713ba6228/",
                    "https://github.com/hassan-pandagen",
                ],
            },
            "publisher": { "@id": "https://www.pandacodegen.com/#organization" },
            "mainEntityOfPage": { "@id": "https://www.pandacodegen.com/blog/leaving-webflow-2026#webpage" },
            "articleSection": "Webflow",
            "inLanguage": "en-US",
            "wordCount": 4009,
            "timeRequired": "PT20M",
            "keywords": [
                "leaving webflow 2026",
                "webflow too expensive 2026",
                "webflow alternative custom code",
                "migrate from webflow",
                "webflow bandwidth limit",
                "webflow code export limitations",
            ],
            "speakable": {
                "@type": "SpeakableSpecification",
                "cssSelector": ["h1", "h2", "[data-speakable='true']"],
            },
            "about": [
                { "@type": "Thing", "name": "Webflow" },
                { "@type": "Thing", "name": "Website Migration" },
                { "@type": "Thing", "name": "Search Engine Optimization" },
                { "@type": "Thing", "name": "Core Web Vitals" },
            ],
            "citation": [
                {
                    "@type": "CreativeWork",
                    "name": "Updated pricing and simplified plans for May 2026",
                    "url": "https://help.webflow.com/hc/en-us/articles/51059955082387-Updated-pricing-and-simplified-plans-for-May-2026",
                },
                {
                    "@type": "CreativeWork",
                    "name": "Updates to Webflow Site and Workspace plans for July 2024",
                    "url": "https://help.webflow.com/hc/en-us/articles/33961218328595-Updates-to-our-Site-Workspace-plans-for-July-2024",
                },
                {
                    "@type": "CreativeWork",
                    "name": "Webflow code export documentation",
                    "url": "https://help.webflow.com/hc/en-us/articles/33961386739347-How-do-I-export-my-Webflow-site-code",
                },
                {
                    "@type": "CreativeWork",
                    "name": "Deprecating Logic and User Accounts",
                    "url": "https://webflow.com/updates/deprecating-logic-and-user-accounts",
                },
                {
                    "@type": "CreativeWork",
                    "name": "Webflow incident history",
                    "url": "https://status.webflow.com/history",
                },
                {
                    "@type": "CreativeWork",
                    "name": "Google Search Central site move guidance",
                    "url": "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes",
                },
                {
                    "@type": "CreativeWork",
                    "name": "Google Search Central page experience guidance",
                    "url": "https://developers.google.com/search/docs/appearance/page-experience",
                },
                {
                    "@type": "CreativeWork",
                    "name": "Google Search Central traffic-drop diagnostic guidance",
                    "url": "https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops",
                },
                {
                    "@type": "CreativeWork",
                    "name": "Vercel pricing",
                    "url": "https://vercel.com/pricing",
                },
            ],
        },
        {
            "@type": "WebPage",
            "@id": "https://www.pandacodegen.com/blog/leaving-webflow-2026#webpage",
            "url": "https://www.pandacodegen.com/blog/leaving-webflow-2026",
            "name": "Leaving Webflow in 2026: Stay, Optimize, or Migrate?",
            "description": "A current 2026 framework for Webflow cost, limits, performance, exports, and SEO-safe migration planning.",
            "isPartOf": { "@id": "https://www.pandacodegen.com/#website" },
            "primaryImageOfPage": { "@type": "ImageObject", "url": ogImageUrlForPath("/blog/leaving-webflow-2026") },
            "datePublished": "2026-04-06T00:00:00-05:00",
            "dateModified": "2026-12-28T00:00:00-05:00",
            "breadcrumb": { "@id": "https://www.pandacodegen.com/blog/leaving-webflow-2026#breadcrumb" },
            "inLanguage": "en-US",
        },
                {
            "@type": "FAQPage",
            "@id": "https://www.pandacodegen.com/blog/leaving-webflow-2026#faq",
            "mainEntity": postFAQs.map(faq => ({
                "@type": "Question",
                "name": faq.question,
                "acceptedAnswer": { "@type": "Answer", "text": faq.answer },
            })),
        },
    ],
};

const decisionSignals = [
    {
        icon: Gauge,
        title: "Performance",
        text: "Measure field data and template-level bottlenecks before blaming the platform.",
    },
    {
        icon: CircleDollarSign,
        title: "Total cost",
        text: "Compare plans, seats, add-ons, apps, maintenance, and the replacement stack.",
    },
    {
        icon: FileCode2,
        title: "Product logic",
        text: "Map CMS, forms, search, accounts, checkout, APIs, and editorial workflows.",
    },
    {
        icon: ShieldCheck,
        title: "Control",
        text: "Decide who must control the repository, hosting, data, access, and release process.",
    },
];

export default function LeavingWebflow2026Page() {
    return (
        <>
            <main className="bg-paper min-h-screen selection:bg-stone-200 selection:text-stone-900 overflow-x-hidden relative text-charcoal pt-16 md:pt-32 pb-10 md:pb-20">
                <div className="fixed inset-0 bg-noise pointer-events-none z-50 opacity-[0.03]" />

                <article className="max-w-3xl mx-auto bg-white rounded-2xl border border-stone-200 shadow-xs px-6 py-9 md:px-14 md:py-12">
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
                    />

                    <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/leaving-webflow-2026#breadcrumb"} items={postCrumbs("leaving-webflow-2026", "Leaving Webflow in 2026")} />

                    <Link href="/blog" className="inline-flex items-center gap-2 text-charcoal hover:text-stone-700 mb-8 transition-colors">
                        <ArrowLeft className="w-4 h-4" />
                        Back to Blog
                    </Link>

                    <header data-article-hero="split" className="mb-10">
                        <div data-article-hero-copy>
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-100 border border-stone-200 rounded-full text-charcoal text-xs font-bold uppercase tracking-wider mb-6">
                            Webflow / Migration strategy
                        </div>

                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-5 leading-[1.08] tracking-tight">
                            Leaving <span className="font-serif italic text-cognac">Webflow</span> in 2026: stay, optimize, or migrate?
                        </h1>

                        <p className="text-xl text-stone-600 mb-6 leading-relaxed">
                            Webflow changed its plan structure in 2026, while many teams are also reviewing bandwidth, CMS scale, product logic, and ownership. None of those facts automatically means you should leave. This guide shows how to make the decision with current vendor terms, measured constraints, and a controlled migration plan.
                        </p>

                        <BlogAuthor
                            postId="leaving-webflow-2026" published="2026-04-06"
                            readTime="14 min read"
                            bio="Hassan is PandaCodeGen's co-founder and Lead Engineer. He scopes platform migrations around content, integrations, performance, redirects, testing, launch, and handover."
                            linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/"
                        />
                        </div>
                        <div data-article-hero-screen>
                            <BlogCoverFigure id="leaving-webflow-2026" />
                        </div>
                    </header>

                    <div className="rounded-xl border border-stone-200 bg-stone-50 p-6 mb-10" data-speakable="true">
                        <p className="font-semibold text-charcoal mb-3">The short answer</p>
                        <p className="text-stone-700 leading-relaxed">
                            Stay on Webflow if the visual editor and your current plan will still cover what you need for the next two or three years. Fix the site first if the problem is one template, one heavy asset, one script or one workflow. Plan a move when several problems stack up at once: the bill keeps climbing, you can&apos;t export what you need, it won&apos;t run the application logic you want, you have governance rules it can&apos;t meet, or it&apos;s still slow after you&apos;ve measured and optimized it.
                        </p>
                    </div>

                    <section className="mb-12 rounded-2xl border border-stone-200 bg-stone-950 p-5 text-white md:p-8" aria-label="Four controls for deciding whether to leave Webflow">
                        <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-300">Migration decision controls</p>
                                <h2 className="mt-2 text-2xl font-bold md:text-3xl">Should you leave Webflow? Four things to check</h2>
                            </div>
                            <p className="max-w-xs text-sm leading-relaxed text-stone-300">One problem on its own is rarely enough. Check all four.</p>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2">
                            {decisionSignals.map(({ icon: Icon, title, text }, index) => (
                                <div key={title} className="rounded-xl border border-white/10 bg-white/[0.06] p-4">
                                    <div className="mb-3 flex items-center justify-between">
                                        <span className="flex h-12 w-12 items-center justify-center text-orange-300">
                                            <Icon className="h-11 w-11" aria-hidden="true" />
                                        </span>
                                        <span aria-hidden="true" className="font-serif text-3xl italic text-white/60">0{index + 1}</span>
                                    </div>
                                    <h3 className="font-bold text-white">{title}</h3>
                                    <p className="mt-1 text-sm leading-relaxed text-stone-300">{text}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <div className="space-y-8">
                        <BlogHeader>What changed in Webflow pricing and limits</BlogHeader>

                        <BlogText>
                            Two plan updates matter when evaluating Webflow in 2026. First, Webflow&apos;s official July 2024 plan notice changed bandwidth limits for new purchases and certain billable plan changes. Basic moved from 50 GB to 10 GB, CMS from 200 GB to 50 GB, and Business from 400 GB to 100 GB. Webflow also introduced bandwidth and CMS-item add-ons for eligible plans. The same notice explains that unchanged legacy plans were not all moved immediately, so a blanket statement that every customer lost 75 percent of bandwidth on the same day would be inaccurate. Read the <a href="https://help.webflow.com/hc/en-us/articles/33961218328595-Updates-to-our-Site-Workspace-plans-for-July-2024" target="_blank" rel="noopener noreferrer" className="text-cognac underline underline-offset-2">official July 2024 plan update</a> for the transition rules.
                        </BlogText>

                        <BlogText>
                            Second, Webflow simplified its Site plans beginning May 13, 2026. CMS and Business were combined into a Premium plan. Webflow&apos;s pricing page, read on December 5, 2026, lists Premium at $25 per month when billed yearly or $39 when billed monthly, with 20,000 CMS items. Existing Business sites moving to Premium receive 50 GB of included bandwidth, and eligible sites can add more. Transition dates depend on the account, workspace type, renewal, and whether a billable change occurs. Your own Webflow billing screen is therefore the source of truth for the plan and effective date that apply to your site. See Webflow&apos;s <a href="https://help.webflow.com/hc/en-us/articles/51059955082387-Updated-pricing-and-simplified-plans-for-May-2026" target="_blank" rel="noopener noreferrer" className="text-cognac underline underline-offset-2">May 2026 pricing FAQ</a> and <a href="https://webflow.com/pricing" target="_blank" rel="noopener noreferrer" className="text-cognac underline underline-offset-2">current pricing page</a> before making a budget decision.
                        </BlogText>

                    <BlogQuote>
                        I&apos;ve been using Webflow for years and NEVER have been able to understand the pricing models nor fully communicate to my clients which plan they needed and why. It&apos;s so convoluted and counterintuitive but it&apos;s seems the confusion is part of the business model here.
                    </BlogQuote>
                    <p className="text-xs text-stone-500 mt-1 mb-4">u/proteanradish · r/webflow · Feb 6, 2026 · 16 upvotes · <a href="https://www.reddit.com/r/webflow/comments/1qxsin3/client_seats_and_pricing_update_webflow_just_made/o3yx308/" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Verify source</a></p>

                        <div className="my-6 rounded-xl border-l-4 border-cognac bg-stone-50 p-5">
                            <p className="text-xs font-bold uppercase tracking-wide text-cognac mb-2">Important distinction</p>
                            <p className="text-stone-700 leading-relaxed">
                                A Site plan and a Workspace plan solve different problems and are billed separately. A total-cost review should include the hosted site, workspace access, paid seats, localization, analytics, optimization, bandwidth, apps, and any external systems. Comparing only one headline plan price will produce a weak business case.
                            </p>
                        </div>

                        <BlogHeader>Which Webflow features have been removed</BlogHeader>

                        <BlogText>
                            Webflow removed three features in 2025 and 2026. Logic ended on June 27, 2025 and User Accounts on January 29, 2026, with Webflow pointing customers to partners such as Zapier, Make, Outseta and Memberstack (<a href="https://webflow.com/updates/deprecating-logic-and-user-accounts" target="_blank" rel="noopener noreferrer" className="text-cognac underline underline-offset-2">Webflow&apos;s deprecation notice</a>). The legacy Editor and its whitelabeling were removed on <strong>August 4, 2026</strong>, and its users moved to client or limited seats (<a href="https://help.webflow.com/hc/en-us/articles/48412420902675-Legacy-Editor-deprecation-FAQ" target="_blank" rel="noopener noreferrer" className="text-cognac underline underline-offset-2">legacy Editor FAQ</a>). The full timeline is in{" "}
                            <Link href="/blog/webflow-user-accounts-sunset-date-2026" className="text-cognac underline underline-offset-2">our guide to the User Accounts sunset</Link>.
                        </BlogText>

                        <BlogText>
                            That change is material if your site depended on native authentication, access groups, gated content, or Logic workflows. It does not prove that Webflow is unsuitable for a brochure site, editorial site, or marketing team that never used those products. The correct question is narrower: which business capabilities are native today, which now depend on an app, and which should become separately owned services?
                        </BlogText>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="rounded-xl border border-stone-200 bg-white p-5">
                                <h3 className="font-bold text-charcoal">Stay and integrate</h3>
                                <p className="mt-2 text-sm leading-relaxed text-stone-600">Keep the Webflow front end and connect a supported app when the extra vendor, cost, consent flow, and operational dependency are acceptable.</p>
                            </div>
                            <div className="rounded-xl border border-stone-200 bg-white p-5">
                                <h3 className="font-bold text-charcoal">Move the application layer</h3>
                                <p className="mt-2 text-sm leading-relaxed text-stone-600">Use a custom architecture when authentication, permissions, transactions, real-time data, or API behavior has become the product rather than a small website add-on.</p>
                            </div>
                        </div>

                        <BlogHeader>Webflow ecommerce and memberships after User Accounts</BlogHeader>

                        <BlogText>
                            An Ecommerce site should not leave Webflow because somebody encountered a cart problem on a different store. Reproduce the issue on the affected site and document the browser, device, product, variant, promotion, payment method, consent state, and network request. Confirm whether the failure comes from the Webflow feature, custom code, an app, analytics, a payment configuration, or a release. A forum report can suggest a test case, but it is not evidence that every Webflow checkout has the same defect.
                        </BlogText>

                        <BlogText>
                            Then map the complete commerce operation, not only the storefront. Include products and variants, inventory, pricing, promotions, tax, shipping, payment methods, refunds, order notifications, customer service, analytics, feeds, subscriptions, and accounting. Webflow Ecommerce may remain appropriate for a straightforward catalog that fits its current plan. A <Link href="/blog/what-is-headless-commerce" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">headless commerce</Link> service or custom application becomes relevant when the business needs logic or integrations that the existing system cannot support cleanly. The destination should be chosen from those requirements, not from a belief that custom code automatically removes transaction fees or operational costs.
                        </BlogText>

                        <BlogText>
                            Webflow publishes the numbers that decide whether its Ecommerce plans still fit, and one
                            interaction between them catches stores out. Read on Webflow&apos;s{" "}
                            <a href="https://webflow.com/pricing" target="_blank" rel="noopener noreferrer" className="text-cognac underline underline-offset-2">pricing page</a>{" "}
                            on December 5, 2026: Standard is $29 per month billed yearly with 500 ecommerce items and a
                            2% transaction fee, Plus is $74 with 5,000 items and no transaction fee, and Advanced is
                            $212 with 15,000 items and no transaction fee, all quoted per site in USD before tax.
                        </BlogText>

                        <div className="my-6 rounded-xl border-l-4 border-cognac bg-stone-50 p-5" data-speakable="true">
                            <p className="text-xs font-bold uppercase tracking-wide text-cognac mb-2">Count variants, not products</p>
                            <p className="text-stone-700 leading-relaxed">
                                Webflow&apos;s{" "}
                                <a href="https://help.webflow.com/hc/en-us/articles/33961334531347-Create-product-options-and-variants" target="_blank" rel="noopener noreferrer" className="text-cognac underline underline-offset-2">product options and variants documentation</a>{" "}
                                states two rules that compound: each product item can have a total of 50 variants, and
                                <strong> each product variant counts towards the item limit for your site plan</strong>.
                                So a catalogue of 40 shirts in five sizes and three colours is not 40 items against your
                                allowance, it is 600, which is past the Standard plan before the store has a second
                                product line. Count variants before you decide a plan fits, because the product count
                                is the number that misleads.
                            </p>
                        </div>

                        <BlogText>
                            Membership sites need a similar map because Webflow User Accounts has already been disabled. Record how users sign up, verify email, reset passwords, manage consent, receive roles, access content, update billing, cancel, request data, and contact support. Confirm where identities and subscriptions live today. If Stripe or another billing system sits outside Webflow, do not assume an account migration automatically changes or stops those subscriptions. Authentication, authorization, billing, and the visible member experience are related systems with different data and failure modes.
                        </BlogText>

                        <div className="my-6 rounded-xl border border-stone-200 bg-stone-50 p-5">
                            <p className="font-bold text-charcoal">Commerce and account exit checklist</p>
                            <ul className="mt-3 grid gap-2 text-sm leading-relaxed text-stone-700 sm:grid-cols-2">
                                <li>Customer and member data owner</li>
                                <li>Passwords and account recovery path</li>
                                <li>Active subscriptions and billing events</li>
                                <li>Orders, refunds, taxes, and fulfillment</li>
                                <li>Consent records and privacy requests</li>
                                <li>Email, CRM, support, and analytics events</li>
                                <li>Parallel testing and customer communication</li>
                                <li>Rollback and access after cutover</li>
                            </ul>
                        </div>

                        <BlogHeader>Is Webflow too expensive for your site?</BlogHeader>

                        <BlogText>
                            "Webflow is too expensive" is not a useful conclusion until the comparison includes equivalent capabilities. A $39 Site plan and a custom application with a CMS, search, authentication, transactional email, analytics, backups, monitoring, and developer support are not substitutes at the same scope. Build a twelve-month and thirty-six-month model using the actual invoices and expected roadmap.
                        </BlogText>

                        <p className="md:hidden text-xs font-bold text-cognac mt-4 mb-2 swipe-hint">Scroll horizontally to compare</p>
                        <div className="my-4 overflow-x-auto -mx-6 px-6 md:mx-0 md:px-0" tabIndex={0} role="region" aria-label="Table: Is Webflow too expensive for your site?">
                            <table className="w-full min-w-[620px] border-collapse text-left responsive-stack-table">
                                <thead>
                                    <tr className="border-b-2 border-stone-300">
                                        <th className="py-3 pr-4 font-bold text-charcoal">Cost input</th>
                                        <th className="py-3 px-4 font-bold text-charcoal">Current Webflow stack</th>
                                        <th className="py-3 pl-4 font-bold text-charcoal">Replacement stack</th>
                                    </tr>
                                </thead>
                                <tbody className="text-stone-700">
                                    {[
                                        ["Platform", "Site plan, Workspace, seats", "Commercial hosting and deployment"],
                                        ["Content", "CMS plan and item limits", "CMS, storage, image delivery"],
                                        ["Capabilities", "Apps, Localize, Analyze, Optimize", "Auth, search, email, analytics, integrations"],
                                        ["Operations", "Webflow support and agency help", "Monitoring, backups, maintenance, support"],
                                        ["Change cost", "Design and implementation time", "Discovery, rebuild, QA, cutover, training"],
                                    ].map(([label, current, replacement]) => (
                                        <tr key={label} className="border-b border-stone-200 last:border-b-0">
                                            <th scope="row" className="row-head py-3 pr-4 font-medium">{label}</th>
                                            <td data-label="Current Webflow stack" className="py-3 px-4">{current}</td>
                                            <td data-label="Replacement stack" className="py-3 pl-4">{replacement}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <BlogText>
                            Count the migration as a one-time cost, then model the running costs on realistic traffic. Hosting isn&apos;t free for a business site either: Vercel&apos;s <a href="https://vercel.com/pricing" target="_blank" rel="noopener noreferrer" className="text-cognac underline underline-offset-2">pricing page</a> lists Pro from $20 a month plus usage, and its free Hobby plan is limited to personal, non-commercial use under the <a href="https://vercel.com/legal/terms" target="_blank" rel="noopener noreferrer" className="text-cognac underline underline-offset-2">current terms</a>. For what the move itself costs, see our <Link href="/blog/webflow-migration-cost" className="text-cognac underline underline-offset-2">Webflow migration cost guide</Link>.
                        </BlogText>

                        <BlogHeader>Can you export your Webflow code?</BlogHeader>

                        <BlogText>
                            Yes, but only the front end. Code export on paid Workspace plans gives you HTML, CSS, JavaScript and assets, not a working copy of the whole site. According to Webflow&apos;s <a href="https://help.webflow.com/hc/en-us/articles/33961386739347-How-do-I-export-my-Webflow-site-code" target="_blank" rel="noopener noreferrer" className="text-cognac underline underline-offset-2">official code export documentation</a>, CMS, User Accounts, Ecommerce databases and functionality, code components, localized content, password protection, form processing, reCAPTCHA, and site search are not included or do not function as they did on Webflow hosting.
                        </BlogText>

                        <BlogText>
                            CMS and Ecommerce records can be exported separately as CSV files, but you still need to compare the transferred content with the original. Check formatting, images and files, language versions, page addresses, drafts, redirects and links between records. Webflow also warns that exported CSV files can point to assets hosted on the original site, and those links can break if the old site is deleted. A migration plan should download or re-home required assets instead of assuming a CSV alone is a durable backup.
                        </BlogText>

                        <div className="rounded-2xl border border-stone-200 bg-stone-50 p-6">
                            <h3 className="font-bold text-charcoal">Inventory these before choosing the destination</h3>
                            <ul className="mt-4 grid gap-3 text-stone-700 sm:grid-cols-2">
                                {[
                                    "Static pages and CMS collections",
                                    "Slugs, redirects, canonicals, and metadata",
                                    "Forms, spam controls, and notification routes",
                                    "Search, localization, and gated content",
                                    "Ecommerce catalog, checkout, taxes, and subscriptions",
                                    "Custom code, scripts, analytics, consent, and CRM flows",
                                    "Editor roles, approvals, staging, and publishing",
                                    "Domains, DNS, repositories, data, and account ownership",
                                ].map(item => (
                                    <li key={item} className="flex items-start gap-2 text-sm leading-relaxed">
                                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cognac" aria-hidden="true" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <BlogHeader>Is Webflow slow? Check before you blame the platform</BlogHeader>

                        <BlogText>
                            Webflow does not impose one universal PageSpeed ceiling, and Next.js does not guarantee a 90-plus score. Results vary by page template, device, network, images, fonts, third-party scripts, consent configuration, client-side code, and caching. A slow page can be caused by implementation choices that are fixable without a migration. A custom rebuild can also be slow if it repeats the same choices.
                        </BlogText>

                        <BlogText>
                            Start with real-user <Link href="/blog/core-web-vitals-explained" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Core Web Vitals</Link> from Search Console or another field-data source. Then reproduce the issue with lab tests on agreed representative pages and devices. Separate server response time (TTFB), Largest Contentful Paint (LCP), Interaction to Next Paint (INP), Cumulative Layout Shift (CLS), JavaScript execution, image weight, and third-party scripts. Test the current site after obvious fixes before pricing a replacement.
                        </BlogText>

                        <BlogText>
                            Google uses Core Web Vitals in its ranking systems alongside relevance, content and links (<a href="https://developers.google.com/search/docs/appearance/page-experience" target="_blank" rel="noopener noreferrer" className="text-cognac underline underline-offset-2">page experience guidance</a>), so the goal is a faster page for visitors, not a score.
                        </BlogText>

                        <div className="my-6 rounded-xl border border-orange-200 bg-orange-50 p-5">
                            <p className="font-bold text-charcoal">Keep Google update timing in the diagnostic</p>
                            <p className="mt-2 text-sm leading-relaxed text-stone-700">
                                If visibility changes near a confirmed Google update, do not automatically blame Webflow or speed. Compare pages, queries, countries, devices, indexing, crawl errors, seasonality, competitors, and release history. Monitoring what Google officially announces helps you avoid an expensive migration aimed at the wrong cause. Google&apos;s <a href="https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops" target="_blank" rel="noopener noreferrer" className="font-medium text-cognac underline underline-offset-2">traffic-drop diagnostic</a> provides the primary workflow. Our <Link href="/blog/google-algorithm-updates" className="font-medium text-cognac underline underline-offset-2">Google update guide</Link> applies that approach to the March incident.
                            </p>
                        </div>

                        <BlogHeader>What to check before approving a rebuild</BlogHeader>

                        <BlogText>
                            A short evidence sprint can prevent a team from spending migration money on the wrong problem. Give one owner access to billing, Webflow usage, Search Console, analytics, consent records, the status history, and the product roadmap. The deliverable is a decision memo with dated evidence, assumptions, and unresolved questions. It should be possible for a finance lead, marketer, editor, and engineer to review the same facts without relying on a sales presentation.
                        </BlogText>

                        <div className="my-6 space-y-4">
                            <div className="rounded-xl border border-stone-200 p-5">
                                <p className="text-xs font-bold uppercase tracking-wide text-cognac">Day 1 to 2</p>
                                <h3 className="mt-1 font-bold text-charcoal">Reconcile cost and contract terms</h3>
                                <p className="mt-2 text-sm leading-relaxed text-stone-600">Collect twelve months of Webflow and app invoices. Record the Site plan, Workspace, paid seats, add-ons, bandwidth, renewals, legacy entitlements, and any negotiated terms. Forecast the next renewal and expected usage. Compare that with an equivalent replacement budget that includes commercial hosting, CMS, integrations, monitoring, and maintenance.</p>
                            </div>
                            <div className="rounded-xl border border-stone-200 p-5">
                                <p className="text-xs font-bold uppercase tracking-wide text-cognac">Day 3 to 4</p>
                                <h3 className="mt-1 font-bold text-charcoal">Map people and workflows</h3>
                                <p className="mt-2 text-sm leading-relaxed text-stone-600">Interview the people who edit, approve, publish, analyze, and support the site. Document common changes, urgent releases, staging, localization, forms, CRM routing, permissions, and training. A cheaper infrastructure choice can still be more expensive if every routine content change starts requiring a developer.</p>
                            </div>
                            <div className="rounded-xl border border-stone-200 p-5">
                                <p className="text-xs font-bold uppercase tracking-wide text-cognac">Day 5 to 7</p>
                                <h3 className="mt-1 font-bold text-charcoal">Measure content and performance</h3>
                                <p className="mt-2 text-sm leading-relaxed text-stone-600">Crawl the public site and reconcile it with CMS exports, sitemaps, analytics, and Search Console. Test representative templates on mobile and desktop. Identify heavy assets, scripts, long tasks, layout shifts, slow responses, and third-party dependencies. Separate fixes that Webflow can support from requirements that need a different architecture.</p>
                            </div>
                            <div className="rounded-xl border border-stone-200 p-5">
                                <p className="text-xs font-bold uppercase tracking-wide text-cognac">Day 8 to 10</p>
                                <h3 className="mt-1 font-bold text-charcoal">Test the decision against the roadmap</h3>
                                <p className="mt-2 text-sm leading-relaxed text-stone-600">List the next two years of planned content, campaigns, markets, data, integrations, account features, compliance, and traffic. Score stay, optimize, hybrid, and rebuild options against those requirements. Document the switching cost and risks. The preferred option should remain sensible when one assumption changes.</p>
                            </div>
                        </div>

                        <BlogText>
                            The answer may be a migration plan, or it may be "stay and fix these five issues". Both are good outcomes. If something couldn&apos;t be measured, write down what to measure next.
                        </BlogText>

                        <BlogHeader>Checking Webflow&apos;s outage history</BlogHeader>

                        <BlogText>
                            We counted Webflow&apos;s <a href="https://status.webflow.com/history" target="_blank" rel="noopener noreferrer" className="text-cognac underline underline-offset-2">status history</a> on December 11, 2026. In the 12 months from December 11, 2025 it logged 41 incidents. 14 of them affected hosted sites, and Webflow rated 5 of those 14 &quot;major&quot;, its second-highest impact level after &quot;critical&quot;. Most incidents were fixed within a few hours (the median across all 41 was 1.9 hours), but the April 14 outage on hosted sites ran for 15.9 hours. A further 5 incidents delayed form notification emails, and two of them, both rated critical, lasted 24.9 hours in February and 40.3 hours in September. Most incidents say &quot;some hosted sites&quot;, so not every site went down each time. The count and script are in our <a href="https://github.com/hassan-pandagen/pandagen-official/tree/main/docs/research/datasets/webflow-status-2026-12" target="_blank" rel="noopener noreferrer" className="text-cognac underline underline-offset-2">public dataset</a>.
                        </BlogText>
                        <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Webflow's status history over a year">
                            <table className="w-full border-collapse text-left text-sm">
                                <caption className="px-3 pt-3 text-left text-xs text-stone-500">Webflow status history, December 11, 2025 to December 11, 2026 (counted December 11, 2026)</caption>
                                <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-3 font-normal">All published incidents</th><td className="p-3 font-semibold">41</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-normal">Incidents affecting hosted sites</th><td className="p-3 font-semibold">14 (5 rated major)</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-normal">Form notification email incidents</th><td className="p-3 font-semibold">5 (2 rated critical)</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-normal">Median time from open to resolved, all incidents</th><td className="p-3 font-semibold">1.9 hours</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-normal">Longest hosted-site incident (April 14, 2026)</th><td className="p-3 font-semibold">15.9 hours</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-normal">Longest form email incident (September 21, 2026)</th><td className="p-3 font-semibold">40.3 hours</td></tr>
                                </tbody>
                            </table>
                        </div>


                    <BlogQuote>
                        Webflow should credit us downtime.
                    </BlogQuote>
                    <p className="text-xs text-stone-500 mt-1 mb-4">u/Jambajamba90 (Webflow Community MVP) · r/webflow · Apr 14, 2026 · 15 upvotes · <a href="https://www.reddit.com/r/webflow/comments/1sl9ubw/is_webflow_down_no_access_to_anything_bad_gateway/" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Verify source</a></p>

                    <BlogQuote>
                        Really screwing up our development schedule. Hired people can&apos;t continue website development because of these issues events.
                    </BlogQuote>
                    <p className="text-xs text-stone-500 mt-1 mb-4">u/eweber911 · r/webflow · Apr 14, 2026 · 6 upvotes · <a href="https://www.reddit.com/r/webflow/comments/1sl9ubw/is_webflow_down_no_access_to_anything_bad_gateway/og5hi3n/" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Verify source</a></p>

                        <BlogText>
                            Every host has outages, so compare the plan you&apos;re on with the one you&apos;d move to. Define the business requirement first: acceptable downtime, recovery target, support response, monitoring, deployment rollback, geographic needs, and any contractual service level. Then compare the exact Webflow plan with the exact target hosting plan. No host offers zero downtime, and failover across providers adds cost.
                        </BlogText>

                        <BlogHeader>When to stay, fix or leave Webflow</BlogHeader>

                        <div className="space-y-4">
                            <div className="rounded-xl border border-stone-200 p-5">
                                <p className="text-xs font-bold uppercase tracking-wide text-cognac">Stay</p>
                                <h3 className="mt-1 text-xl font-bold text-charcoal">Webflow still works for your team</h3>
                                <p className="mt-2 leading-relaxed text-stone-700">Stay when non-technical teams need visual control, the current Site and Workspace plans fit the budget, CMS scale is comfortable, supported integrations cover the roadmap, and measured performance is acceptable. Migration cost and disruption would not produce a clear business benefit.</p>
                            </div>
                            <div className="rounded-xl border border-stone-200 p-5">
                                <p className="text-xs font-bold uppercase tracking-wide text-cognac">Optimize</p>
                                <h3 className="mt-1 text-xl font-bold text-charcoal">The constraint is implementation-specific</h3>
                                <p className="mt-2 leading-relaxed text-stone-700">Optimize first when a few templates, oversized media, third-party scripts, animation choices, CMS structure, or publishing practices create most of the problem. Set a time-boxed remediation scope and measure the same pages before and after.</p>
                            </div>
                            <div className="rounded-xl border border-stone-200 p-5">
                                <p className="text-xs font-bold uppercase tracking-wide text-cognac">Leave</p>
                                <h3 className="mt-1 text-xl font-bold text-charcoal">Several structural constraints overlap</h3>
                                <p className="mt-2 leading-relaxed text-stone-700">Consider leaving when product logic, data relationships, authentication, integrations, governance, portability, or total cost no longer fit the platform, and an optimization pass cannot resolve the gap. A documented roadmap should explain why the target architecture is worth the migration risk.</p>
                            </div>
                        </div>

                        <BlogText>
                            One signal is rarely enough. A low lab score may be fixable. A plan increase may still be cheaper than a rebuild. A feature gap may be solved by a well-supported app. The migration case becomes stronger when the same future requirements create cost, technical, operational, and ownership pressure at the same time.
                        </BlogText>

                        <BlogHeader>Webflow alternatives: where to move next</BlogHeader>

                        <BlogText>
                            Leaving Webflow does not automatically mean Next.js, and choosing Next.js does not automatically mean Vercel or a particular CMS. A team may move to another managed visual platform, a traditional CMS, a headless CMS with a custom front end, or a commerce platform with a separate presentation layer. Start with exit criteria that explain what the new system must do better and what tradeoffs the team accepts.
                        </BlogText>

                        <p className="md:hidden text-xs font-bold text-cognac mt-4 mb-2 swipe-hint">Scroll horizontally to compare</p>
                        <div className="my-4 overflow-x-auto -mx-6 px-6 md:mx-0 md:px-0" tabIndex={0} role="region" aria-label="Table: Webflow alternatives: where to move next">
                            <table className="w-full min-w-[620px] border-collapse text-left responsive-stack-table">
                                <thead>
                                    <tr className="border-b-2 border-stone-300">
                                        <th className="py-3 pr-4 font-bold text-charcoal">Requirement</th>
                                        <th className="py-3 px-4 font-bold text-charcoal">Question to answer</th>
                                        <th className="py-3 pl-4 font-bold text-charcoal">Evidence at acceptance</th>
                                    </tr>
                                </thead>
                                <tbody className="text-stone-700">
                                    {[
                                        ["Editorial control", "Who publishes which changes?", "Role and workflow test"],
                                        ["Portability", "Which code, data, and accounts transfer?", "Export and handover test"],
                                        ["Performance", "Which pages, devices, and field metrics matter?", "Recorded test environment and results"],
                                        ["Integrations", "Which events and data must remain correct?", "End-to-end workflow tests"],
                                        ["Reliability", "What recovery and support are required?", "Monitoring and rollback exercise"],
                                        ["Cost", "What is the equivalent 36-month total?", "Assumption-based cost model"],
                                    ].map(([requirement, question, evidence]) => (
                                        <tr key={requirement} className="border-b border-stone-200 last:border-b-0">
                                            <th scope="row" className="row-head py-3 pr-4 font-medium">{requirement}</th>
                                            <td data-label="Question" className="py-3 px-4">{question}</td>
                                            <td data-label="Evidence" className="py-3 pl-4">{evidence}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <BlogText>
                            If the primary requirement is visual autonomy for a small marketing team, another managed builder may be a better answer than custom code. If the site is becoming an application with controlled data, roles, APIs, transactions, and frequent product releases, a custom architecture may justify its engineering cost. If commerce operations already work well on a specialist platform, keeping that system and replacing only the front end may reduce migration risk. The decision is strongest when each requirement has a testable acceptance condition.
                        </BlogText>

                        <BlogText>
                            In our view there are three realistic destinations, and each answers a different row of that table. <strong>Framer</strong> keeps visual autonomy and suits designers, but it&apos;s another managed platform, so the portability and cost rows look much the same afterwards. <strong>AI-assisted custom code</strong> (tools such as Cursor or Claude Code) gets a first version up fast, but someone still has to own updates, hosting, monitoring and the second year of changes. A <strong>headless CMS with a custom front end</strong> is the heaviest build, and it pays off when a team publishes constantly and the site works more like an application than a brochure.
                        </BlogText>

                        <BlogHeader>How to move off Webflow without losing search traffic</BlogHeader>

                        <BlogText>
                            A move keeps most of your search traffic when every old URL reaches its matching new page and the content comes across intact. Google says rankings can fluctuate for a while during a site move as pages are recrawled. When we tested a 123-URL client migration, every old URL Google knew reached a live page with no more than one redirect; the <Link href="/blog/will-migrating-hurt-my-seo#our-migration-data" className="text-cognac underline underline-offset-2">method and data are here</Link>.
                        </BlogText>

                        <div className="my-6 space-y-3">
                            {[
                                ["1", "Baseline", "Export Search Console pages and queries, analytics landing pages, backlinks, conversions, indexed URLs, sitemaps, and current Core Web Vitals."],
                                ["2", "Inventory", "Crawl the live site and reconcile static pages, CMS items, localized URLs, assets, canonicals, metadata, schema, internal links, forms, and integrations."],
                                ["3", "Map", "Keep valuable URLs unchanged where practical. Map each changed URL to a relevant equivalent. Use an intentional 404 or 410 when no replacement exists instead of redirecting everything to the homepage."],
                                ["4", "Build and stage", "Recreate required content and workflows, block staging from indexing, test representative devices, and compare rendered HTML and structured data."],
                                ["5", "Cut over", "Deploy redirects before launch, switch DNS in a controlled window, retain rollback instructions, submit the sitemap, and inspect priority URLs."],
                                ["6", "Monitor", "Track server errors, redirect chains, indexing, rankings, clicks, conversions, forms, analytics, and Core Web Vitals against the dated baseline."],
                            ].map(([number, title, text]) => (
                                <div key={number} className="grid grid-cols-[44px_1fr] gap-4 rounded-xl border border-stone-200 p-4">
                                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-charcoal font-serif text-xl italic text-white">{number}</span>
                                    <div>
                                        <h3 className="font-bold text-charcoal">{title}</h3>
                                        <p className="mt-1 text-sm leading-relaxed text-stone-600">{text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <BlogText>
                            Google&apos;s <a href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" target="_blank" rel="noopener noreferrer" className="text-cognac underline underline-offset-2">site move guidance</a> recommends preparing a URL map, testing redirects, and keeping redirects for as long as possible, generally at least one year. Do not limit the map to the highest-traffic pages. Priority pages deserve extra testing, but every discovered URL still needs a documented disposition so users and crawlers do not hit accidental dead ends.
                        </BlogText>

                        <BlogText>
                            Keep the Webflow site live while testing the replacement. Agree who switches the domain, when the switch happens, which forms and pages to check, and how to restore the previous site if needed. Allow time for the new domain settings to reach visitors and check connected services after launch.
                        </BlogText>

                        <BlogHeader>How long a Webflow migration takes</BlogHeader>

                        <BlogText>
                            Page count alone doesn&apos;t set how long a Webflow migration takes. Ten application-like pages with account states, complex forms, localization, and integrations may take longer than fifty editorial pages using two repeatable templates. The estimate should be built from the URL inventory, content model, design system, interaction complexity, data volume, integrations, accessibility requirements, testing matrix, migration controls, and approval process.
                        </BlogText>

                        <BlogText>
                            In our view, small, content-light sites move quickly. Ecommerce, memberships, localization, large CMS archives, regulated data and several approvers all add time, so ask for a phased plan with its assumptions written down.
                        </BlogText>

                        <div className="rounded-2xl border border-stone-200 bg-stone-50 p-6">
                            <h3 className="font-bold text-charcoal">A written scope should define</h3>
                            <ul className="mt-4 space-y-3 text-stone-700">
                                {[
                                    "Included pages, collections, content, assets, locales, and integrations",
                                    "Page addresses and redirects, search titles, structured data, tracking, privacy choices and Search Console checks",
                                    "Agreed checks for browsers, phones, customer and staff tasks, and page speed",
                                    "Client dependencies, exclusions, change control, approval dates, and launch responsibilities",
                                    "Repository, hosting, account, content, deliverable, and third-party license ownership",
                                    "Support period, defect definition, response process, and out-of-scope pricing",
                                ].map(item => (
                                    <li key={item} className="flex items-start gap-3">
                                        <Route className="mt-0.5 h-5 w-5 shrink-0 text-cognac" aria-hidden="true" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <BlogHeader>What you own after leaving Webflow</BlogHeader>

                        <BlogText>
                            "You own everything" is too broad unless the contract defines everything. A common structure is that custom deliverables transfer after full payment, while the agency retains reusable internal tools, templates, and pre-existing code. The client keeps its content and business data. Third-party packages and services remain subject to their original licenses and terms.
                        </BlogText>

                        <BlogText>
                            The strongest anti-lock-in arrangement puts the domain, hosting project, repository, CMS, analytics, email, payment, and other business accounts under client-controlled identities whenever practical. Documentation should explain deployments, environment variables, backups, integrations, billing, and recovery. If the client asks the agency to manage those accounts, the agreement should still define access, handover, and exit responsibilities.
                        </BlogText>
                    </div>

                    <section className="mt-12 mb-10" data-speakable="true">
                        <h2 className="text-2xl font-bold text-stone-900 mb-4">Key Takeaways</h2>
                        <ol className="list-decimal list-inside space-y-3 text-stone-700 leading-relaxed">
                            <li><strong>Webflow changed plans and limits in 2024 and 2026, and deprecations are still landing.</strong> Check your current dashboard and Webflow&apos;s plan documentation before comparing costs. The legacy Editor and its whitelabeling were removed on August 4, 2026.</li>
                            <li><strong>Stay, optimize, or migrate based on several constraints.</strong> One outage, bill, or lab score is not a complete business case.</li>
                            <li><strong>Code export is not a complete application export.</strong> CMS data, Ecommerce functionality, accounts, forms, search, localization, and other services require separate planning.</li>
                            <li><strong>Performance is measured, not inherited from a framework.</strong> Webflow has no universal ceiling, and Next.js does not guarantee a score or ranking outcome.</li>
                            <li><strong>Search traffic survives a move when every old URL is accounted for.</strong> Inventory URLs, redirect each one to its match, test, monitor, and keep redirects for at least a year.</li>
                        </ol>
                    </section>

                    <div className="bg-charcoal rounded-2xl p-8 mt-10 mb-16 text-center">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-300 mb-3">Free fit audit</p>
                        <h2 className="text-2xl font-bold mb-4 text-white">Get Your Webflow Migration Plan</h2>
                        <p className="text-stone-300 mb-6 leading-relaxed">
                            Bring your current URLs, integrations, plan, and roadmap. We will identify whether you should stay, optimize, or scope a migration, then document the next step without forcing a platform decision.
                        </p>
                        <CalModalButton className="inline-flex items-center gap-2 px-8 py-4 bg-white text-charcoal font-bold rounded-full hover:bg-stone-100 transition-all">
                            Book a 15-min call <ArrowRight className="w-5 h-5" />
                        </CalModalButton>
                    </div>

                    {postFAQs.length > 0 && <BlogFaq faqs={postFAQs} />}

                    <section className="mb-10 mt-10">
                        <h2 className="text-xl font-bold text-stone-900 mb-3">Related Reading</h2>
                        <p className="text-stone-700 leading-relaxed">
                            Compare current recurring inputs in the <Link href="/blog/webflow-true-cost" className="text-cognac hover:underline font-medium">Webflow true-cost guide</Link>, review scope drivers in the <Link href="/blog/webflow-migration-cost" className="text-cognac hover:underline font-medium">Webflow migration cost guide</Link>, decide whether to stay at all with our <Link href="/blog/webflow-vs-custom-website" className="text-cognac hover:underline font-medium">Webflow vs custom website comparison</Link>, or see the <Link href="/services/webflow" className="text-cognac hover:underline font-medium">Webflow migration service</Link> for the delivery framework.
                        </p>
                    </section>

                    <TopicUpLink postId="leaving-webflow-2026" />

                    <RelatedPosts currentPostId="leaving-webflow-2026" />
                </article>
            </main>
        </>
    );
}
