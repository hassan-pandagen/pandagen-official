import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { datasetSchemas } from "@/data/datasets";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Braces, ClipboardCheck, Gauge, Search } from "@/components/ui/EditorialIcons";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogHighlight, BlogList, BlogQuote, BlogText, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import { PROJECT_OPTIONS } from "@/data/company-facts";
import { requiredMetric } from "@/data/case-study-facts";
import { MIGRATION_PROJECT_DETAILS } from "@/data/migration-projects";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const QuoteModalButton = dynamicImport(() => import("@/components/ui/QuoteModalButton"));

const postId = "top-nextjs-agencies-2026";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "Best Next.js Development Agencies 2026: Top 8, Prices Checked";
const description =
    "Compare eight Next.js development agencies, including Blazity, Bejamas and PandaCodeGen. See which projects each handles and who publishes prices.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    keywords: [
        "Next.js development agencies 2026",
        "Next.js agency",
        "Next.js migration company",
        "Next.js development partner",
        "headless CMS agency",
        "best Next.js agency 2026",
        "Next.js agency comparison",
        "how to choose a Next.js agency",
        "fixed price Next.js agency",
    ],
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-05-25",
        modifiedTime: "2026-12-05",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/top-nextjs-agencies-2026")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "Pagepro", url: "https://pagepro.co/" },
    { name: "FocusReactive", url: "https://focusreactive.com/" },
    { name: "Naturaily", url: "https://naturaily.com/" },
    { name: "Blazity", url: "https://www.blazity.com/services/next-js-platform-development" },
    { name: "Bejamas", url: "https://bejamas.com/" },
    { name: "Netguru", url: "https://www.netguru.com/" },
    { name: "Brainhub", url: "https://brainhub.eu/" },
    { name: "PandaCodeGen", url: "https://www.pandacodegen.com/services" },
    { name: "Vercel solution partners directory", url: "https://vercel.com/partners/solution-partners" },
    { name: "Next.js deployment documentation", url: "https://nextjs.org/docs/app/getting-started/deploying" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        ...datasetSchemas("top-nextjs-agencies-2026"),
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            image: ogImageUrlForPath("/blog/top-nextjs-agencies-2026"),
            description,
            datePublished: "2026-05-25",
            dateModified: "2026-12-05",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                knowsAbout: ["Web development agencies", "Project scoping", "Vendor contracts", "Next.js"],
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Agency selection",
            inLanguage: "en-US",
            wordCount: 2585,
            timeRequired: "PT13M",
            about: [
                { "@type": "Thing", name: "Next.js", sameAs: ["https://nextjs.org/", "https://en.wikipedia.org/wiki/Next.js"] },
                { "@type": "Thing", name: "Web development", sameAs: ["https://en.wikipedia.org/wiki/Web_development"] },
                { "@type": "Thing", name: "Headless CMS", sameAs: ["https://en.wikipedia.org/wiki/Headless_content_management_system"] },
                { "@type": "Thing", name: "Vendor selection" },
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
            datePublished: "2026-05-25",
            dateModified: "2026-12-05",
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

const agencies = [
    {
        name: "Bejamas",
        clutch: "$10,000 minimum; $50 to $99/hr; most common project size in its Clutch reviews: $10,000 to $49,999",
        clutchUrl: "https://clutch.co/profile/bejamas",
        notIdealFor: "Listed minimum of $10,000+. Confirm smaller engagements directly.",
        triplet: "Bejamas is a Polish web agency that audits, migrates and runs modern content platforms, suited to companies leaving a legacy CMS.",
        overview: "Bejamas positions around auditing, migrating and operating modern content platforms, with public Next.js work. Its own site describes a first engagement as a fixed-price audit or discovery of two to six weeks.",
        basedIn: "Registered office: Tworków, Poland",
        basedInSource: "https://bejamas.com/legal/privacy-policy",
        publicEvidence: "Audits, design, migration and ongoing operation for modern content platforms",
        likelyFit: "Legacy CMS and multi-site migration with an ongoing web-team model",
        verify: "Named Next.js team, target CMS, migration inventory and operating scope",
        url: "https://bejamas.com/",
    },
    {
        name: "Blazity",
        clutch: "$10,000 minimum; $50 to $99/hr; most common project size in its Clutch reviews: $10,000 to $49,999",
        clutchUrl: "https://clutch.co/profile/blazity",
        notIdealFor: "Listed minimum of $10,000+. Confirm smaller engagements directly.",
        triplet: "Blazity is a Warsaw-based Next.js engineering firm built for revenue-critical platforms and complex migrations.",
        overview: "Blazity publicly focuses on Next.js platforms, performance and modernization, and its migration articles cover redirect maps and 301 redirects.",
        basedIn: "Registered office: Warsaw, Poland",
        basedInSource: "https://www.blazity.com/",
        publicEvidence: "Next.js platform development, performance engineering and modernization",
        likelyFit: "Revenue-critical platforms and complex engineering-led migrations",
        verify: "Architecture ownership, knowledge transfer, staffing and acceptance evidence",
        url: "https://www.blazity.com/services/next-js-platform-development",
    },
    {
        name: "Brainhub",
        clutch: "$50,000 minimum; $50 to $99/hr; most common project size in its Clutch reviews: $50,000 to $199,999",
        clutchUrl: "https://clutch.co/profile/brainhub",
        notIdealFor: "Listed minimum of $50,000+. Confirm smaller engagements directly.",
        triplet: "Brainhub is a Polish software house for broader product engineering, where Next.js is one part of the work.",
        overview: "Brainhub presents broader software delivery, web development, modernization and team augmentation, with React, Node.js and TypeScript among its public technologies. Its homepage does not establish a dedicated Next.js practice by itself, so ask for current framework-specific work and the assigned team before treating it as a direct Next.js specialist.",
        basedIn: "Registered seat: Gliwice, Poland",
        basedInSource: "https://brainhub.eu/privacy-policy",
        publicEvidence: "Software delivery, web development, modernization and team augmentation",
        likelyFit: "Broader product engineering where Next.js is one part of the requirement",
        verify: "Current Next.js delivery examples and the assigned framework-specific team",
        url: "https://brainhub.eu/",
    },
    {
        name: "FocusReactive",
        clutch: "$10,000 minimum; $50 to $99/hr; most common project size in its Clutch reviews: $50,000 to $199,999",
        clutchUrl: "https://clutch.co/profile/focusreactive",
        notIdealFor: "Listed minimum of $10,000+. Confirm smaller engagements directly.",
        triplet: "FocusReactive is a Dutch Next.js and headless CMS agency suited to content-heavy, multi-market websites.",
        overview: "FocusReactive describes Next.js, composable CMS, ecommerce, localization and migration services, and its enterprise migration page covers redirect mapping at scale.",
        basedIn: "Dutch company; offices in Amsterdam, London, Warsaw and New York",
        basedInSource: "https://focusreactive.com/",
        publicEvidence: "Next.js, composable CMS, ecommerce and migration",
        likelyFit: "Content-heavy, multi-market and headless CMS websites",
        verify: "CMS fit, editorial workflow, localization and performance methodology",
        url: "https://focusreactive.com/",
    },
    {
        name: "Naturaily",
        clutch: "$25,000 minimum; $50 to $99/hr; most common project size in its Clutch reviews: < $49,999",
        clutchUrl: "https://clutch.co/profile/naturaily",
        notIdealFor: "Listed minimum of $25,000+. Confirm smaller engagements directly.",
        triplet: "Naturaily is a Polish Next.js and headless commerce agency suited to composable content and online stores.",
        overview: "Naturaily publishes Next.js, Vercel, CMS and commerce services, and its migration service lists URL mapping and a redirect plan.",
        basedIn: "Polish company (city not stated)",
        basedInSource: "https://naturaily.com/",
        publicEvidence: "Next.js, Vercel, headless CMS and commerce services",
        likelyFit: "Composable content or commerce with deployment and support needs",
        verify: "Proposed vendors, integration ownership, support and total operating cost",
        url: "https://naturaily.com/",
    },
    {
        name: "Netguru",
        clutch: "$50,000 minimum; $50 to $99/hr; most common project size in its Clutch reviews: $50,000 to $199,999",
        clutchUrl: "https://clutch.co/profile/netguru",
        notIdealFor: "Listed minimum of $50,000+. Confirm smaller engagements directly.",
        triplet: "Netguru is a Polish software consultancy built for cross-functional product and commerce programmes, with Next.js as one of its technologies.",
        overview: "Netguru lists Next.js within a much broader product and commerce engineering practice. The choice depends on whether the project needs a focused website team or a wider cross-functional program.",
        basedIn: "Office: Poznań, Poland",
        basedInSource: "https://www.netguru.com/",
        publicEvidence: "Broad product, commerce and software engineering with Next.js listed",
        likelyFit: "Larger cross-functional product or commerce programs",
        verify: "Dedicated team, Next.js share of scope, governance and handoff model",
        url: "https://www.netguru.com/",
    },
    {
        name: "Pagepro",
        clutch: "$25,000 minimum; $50 to $99/hr; most common project size in its Clutch reviews: $10,000 to $49,999",
        clutchUrl: "https://clutch.co/profile/pagepro",
        notIdealFor: "Listed minimum of $25,000+. Confirm smaller engagements directly.",
        triplet: "Pagepro is a Next.js and React agency focused on front-end and content-platform work.",
        overview: "Pagepro publishes Next.js, React and headless CMS services and material about its reusable delivery foundation. Ask how much of the implementation is custom to your project.",
        basedIn: "Location not confirmed: its site blocked our check",
        basedInSource: "",
        publicEvidence: "Next.js, React, headless CMS and migration services",
        likelyFit: "Frontend-led and content-platform work",
        verify: "Starter or reusable components, customization boundary and account control",
        url: "https://pagepro.co/",
    },
    {
        name: "PandaCodeGen",
        clutch: "$1,000+ minimum bracket (our published prices start at $1,500); rate not listed: we price fixed scopes, not hours",
        clutchUrl: "https://clutch.co/profile/pandacodegen",
        notIdealFor: "Published prices start at $1,500. No on-site team or round-the-clock support.",
        triplet: "PandaCodeGen is a fixed-price US web development company built for small and mid-size businesses that want a website, store or business system they own.",
        overview: "",
        basedIn: "US company, principal office in Stafford, Texas; remote delivery",
        basedInSource: "",
        publicEvidence: "Next.js App Router sites for clients (A Step Above Medical, MyCustomPatches) and for pandacodegen.com; websites with booking, payment and portal systems; moves off WordPress, Wix, Squarespace and Shopify",
        likelyFit: "Websites from $1,500; website + business system from $10,000; fixed price in writing. Not for buyers who need an on-site team or round-the-clock support",
        verify: "Signed scope, first-party references, acceptance terms and support",
        url: "https://www.pandacodegen.com/services",
    },
];

export default function TopNextjsAgenciesPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-5xl px-5 sm:px-8">
                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "Next.js agency shortlist")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Agency selection</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Top Next.js Development Agencies in 2026: <span className="italic text-cognac">8 Compared</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            The eight Next.js agencies here, by what each fits: Blazity for revenue-critical platforms and
                            complex migrations, Bejamas for legacy CMS and multi-site migrations, FocusReactive for
                            content-heavy, multi-market headless CMS sites, Naturaily for composable content or commerce,
                            Pagepro for front-end and content-platform work, Netguru and Brainhub for larger product
                            programmes where Next.js is one part, and PandaCodeGen for fixed-price business websites and stores.
                            We compiled this list and we&apos;re on it, so treat it as a shortlist, not a ranking. This guide covers what to look for first, then reviews each agency.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Last verified December 5, 2026, on each agency&apos;s own site. Earlier checks: services July 24, Vercel directory August 2, links October 8. Confirm services, availability and terms directly.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="top-nextjs-agencies-2026" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="top-nextjs-agencies-2026" published="2026-05-25" readTime="12 min read" bio="Hassan Jamal is a Next.js engineer and co-founder of PandaCodeGen. He builds the websites, stores and business systems the company delivers, and wrote the checks this guide asks every agency to pass." linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/" />

                    <InsightBox variant="warning" label="Commercial disclosure">
                        PandaCodeGen publishes this comparison, provides Next.js services, and is one of the eight
                        options. The table is alphabetical and non-ranked. No company paid for inclusion.
                    </InsightBox>

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">The short answer</h2>
                        <p className="mb-3 leading-relaxed text-stone-700">
                            The main difference between these agencies is the size of project each is built for: their
                            Clutch-listed minimum projects range from $1,000 to $50,000. Where to start:
                        </p>
                        <BlogList
                            items={[
                                "A business website or store on a fixed budget: an agency with a low minimum that publishes its prices.",
                                "A content-heavy or multi-market site on a headless CMS: FocusReactive, Bejamas or Pagepro.",
                                "A revenue-critical platform or a complex migration: Blazity.",
                                "A SaaS product or a larger programme: Netguru, Brainhub or Blazity.",
                                "Composable commerce: Naturaily, Netguru or FocusReactive.",
                            ]}
                        />
                        <p className="mb-3 mt-5 font-semibold text-charcoal">Whichever you shortlist:</p>
                        <BlogList
                            items={[
                                "Choose for the migration, product and operating problem, not for the framework label alone.",
                                "Demand current evidence from the team that will actually deliver the work.",
                                "Normalize every proposal to one scope, acceptance method and ownership model.",
                                "Treat first-party service claims as shortlist evidence, not independent proof of quality.",
                            ]}
                        />
                    </section>

                    <nav aria-label="In this guide" className="my-8 rounded-xl border border-stone-200 bg-stone-50 p-5 text-sm">
                        <p className="mb-2 font-bold text-charcoal">In this guide</p>
                        <ol className="list-decimal space-y-1 pl-5 text-stone-700">
                            <li><a href="#what-agencies-do" className={sourceLinkClass}>What a Next.js agency does</a></li>
                            <li><a href="#what-to-look-for" className={sourceLinkClass}>What to look for</a></li>
                            <li><a href="#pricing-models" className={sourceLinkClass}>How agencies price</a></li>
                            <li><a href="#compared" className={sourceLinkClass}>The eight agencies compared</a></li>
                            <li><a href="#reviews" className={sourceLinkClass}>Each agency, reviewed</a></li>
                            <li><a href="#which-fits" className={sourceLinkClass}>Which agency fits your project</a></li>
                            <li><a href="#comparison-sheet" className={sourceLinkClass}>One comparison sheet for every proposal</a></li>
                        </ol>
                    </nav>

                    {/* Block A (education) starts here: no agency is reviewed until the table. */}
                    <BlogHeader id="what-agencies-do">What does a Next.js development agency do?</BlogHeader>
                    <BlogText>
                        A Next.js development agency designs, builds and maintains websites and web applications on Next.js,
                        the React framework maintained by Vercel. The work usually covers the page templates, a content
                        management system your team edits, hosting on Vercel or another platform, connections to tools such
                        as payments, bookings and a CRM, and often a migration from WordPress, Wix or another platform. What
                        separates one agency from another is less the framework than the scope it will commit to in writing:
                        the pages, the CMS, the redirect plan, the acceptance tests and who owns the accounts at the end.
                    </BlogText>

                    <BlogHeader id="what-to-look-for">What to look for in a Next.js agency</BlogHeader>
                    <BlogList
                        items={[
                            "A price you can plan with: a published starting price, or a written quote on a scope you have defined.",
                            "Live work you can open, built on the current App Router, from the team that would build yours.",
                            "The people named: who designs, who builds, who answers when something breaks.",
                            "The CMS named before you compare quotes. Sanity, Storyblok, Contentful, Payload, DatoCMS, Directus, Hygraph and WordPress in headless mode all sit behind the phrase \u201cheadless CMS\u201d, and they price, model content and handle localization differently.",
                            "A redirect plan for every URL that changes, tested on a staged copy before launch.",
                            "A performance test stated as pages, devices and runs, not a bare score.",
                            "Accounts, code and content in your name at handover.",
                            "Support terms: how long launch defects are covered, and what ongoing help costs.",
                            "How estimates are made, and how early you hear if the budget or schedule slips. In the Clutch reviews we read for this guide, early warnings on budget, realistic sprint estimates, onboarding time and editor training were what clients most wanted sooner.",
                        ]}
                    />
                    <div className="my-8 grid gap-4 sm:grid-cols-4">
                        {[
                            { icon: Search, title: "Evidence", body: "Current services and comparable delivery." },
                            { icon: Braces, title: "Architecture", body: "Rendering, data, CMS, hosting and integrations." },
                            { icon: Gauge, title: "Acceptance", body: "Reproducible UX, function, SEO and performance tests." },
                            { icon: ClipboardCheck, title: "Handoff", body: "Accounts, code, licenses, runbooks and support." },
                        ].map(({ icon: Icon, title: cardTitle, body }) => (
                            <div key={cardTitle} className="rounded-xl border border-stone-200 bg-stone-50 p-5">
                                <Icon className="mb-3 h-11 w-11 text-cognac" />
                                <h3 className="mb-2 font-bold text-charcoal">{cardTitle}</h3>
                                <p className="text-sm leading-relaxed text-stone-600">{body}</p>
                            </div>
                        ))}
                    </div>


                    <BlogHeader id="real-or-label">How do you tell a real Next.js agency from a label?</BlogHeader>
                    <BlogText>
                        Next.js can be deployed as a Node.js server, Docker container, static export or through adapters,
                        with support varying by deployment model. The difference is not cosmetic. The Next.js
                        documentation states that Incremental Static Regeneration is supported on a Node.js server and
                        in Docker, is not supported with a static export, and is platform-specific through adapters, so
                        the hosting decision constrains how content gets updated. A provider who proposes one without
                        the other has not finished the design. Ask the agency to explain why its chosen host and editor suit your site, how quickly published changes appear, who owns the accounts and what ongoing support costs. Get that explanation in writing alongside the agreed features.
                    </BlogText>
                    <BlogList
                        items={[
                            "Which pages are static, dynamic, cached or personalized, and why?",
                            "Who owns the CMS, repository, deployment, secrets and business accounts?",
                            "How are preview, publishing, rollback, monitoring and incident response handled?",
                            "What data crosses third parties, and how does consent affect tags and measurement?",
                            "Which integrations are custom, vendor-managed or portable?",
                        ]}
                    />

                    <BlogHeader id="three-questions">Three questions that separate a Next.js build from a Next.js label</BlogHeader>
                    <BlogText>
                        You do not need to be technical to ask these, and the quality of the answer tells you more than
                        any portfolio page. Ask them of every provider on your shortlist, including us.
                    </BlogText>
                    <BlogList
                        items={[
                            "Show me a live site you built on the App Router using Server Components. Not a description, a URL. The framework has had two very different routing models and the older one is still widely shipped.",
                            "How do you decide what renders on the server versus in the browser? A real answer talks about where the data comes from and what it costs to send JavaScript to the visitor. A shrug, or \u201cwhatever the project needs\u201d, is the answer you are testing for.",
                            "What happens to content that changes after launch? The mechanism has a name: Incremental Static Regeneration. The Next.js documentation describes ISR as a way to update static content without rebuilding the entire site, serve prerendered pages for most requests, and handle large numbers of content pages without long build times. You are listening for whether they can say which routes revalidate on a timer, which revalidate on demand, and what triggers it.",
                        ]}
                    />
                    <BlogText>
                        None of those questions require you to evaluate the answer technically. They require the
                        provider to have one. A team that answers all three clearly is worth more than a cheaper team
                        that cannot, and that holds whichever name on this page you end up choosing.
                    </BlogText>

                    <BlogHeader id="test-seo">How should you test SEO after a Next.js migration?</BlogHeader>
                    <BlogText>
                        A framework change does not guarantee ranking retention. Google recommends careful site-move
                        planning, URL mapping, relevant redirects, sitemap updates and monitoring. Require a dated URL
                        inventory, rendered-output checks, canonical and index-directive validation, HTTPS and
                        hostname redirects to the canonical version, redirect tests, internal links updated to final
                        addresses, structured-data checks and Search Console monitoring. Search engines still control crawling,
                        indexing and rankings.
                    </BlogText>
                    <BlogText>
                        Two longer references cover that ground:{" "}
                        <Link href="/blog/will-migrating-hurt-my-seo" className={sourceLinkClass}>what a migration does to search visibility</Link>{" "}
                        and the step-by-step{" "}
                        <Link href="/blog/how-to-migrate-wordpress-to-nextjs" className={sourceLinkClass}>WordPress to Next.js migration walkthrough</Link>.
                        We also compared{" "}
                        <Link href="/blog/wordpress-to-nextjs-migration-agencies" className={sourceLinkClass}>agencies that move WordPress sites to Next.js</Link> on price and timing.
                    </BlogText>

                    <BlogHeader id="test-performance">How should you test performance before launch?</BlogHeader>
                    <BlogText>
                        A Next.js site has no automatic <Link href="/blog/how-to-achieve-100-pagespeed" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Lighthouse</Link> score. Code, images, fonts, data, cache behavior,
                        consent state and third-party scripts all affect results. For PandaCodeGen&apos;s 90+ target,
                        record representative pages, mobile and desktop profiles, the test environment and three
                        consecutive results per page and profile. Other providers should define their own test and
                        remedy just as clearly. If the difference between lab and field measurement is new to the team,{" "}
                        <Link href="/blog/core-web-vitals-explained" className={sourceLinkClass}>Core Web Vitals explained</Link>{" "}
                        sets out both.
                    </BlogText>

                    <BlogHeader id="pricing-models">How Next.js agencies price: published tiers or quotes</BlogHeader>
                    <BlogText>
                        Most of these providers are competent, and competence is not what separates them at the shortlist
                        stage. The structural difference you will feel first is <strong>how each one gets you to a
                        number</strong>. Some publish fixed starting tiers on their site; most quote per enquiry after a
                        discovery call.
                    </BlogText>
                    <BlogList
                        items={[
                            "Published fixed tiers give you a budget figure before you speak to anyone, at the cost of scope being defined tightly per tier. Work that does not fit the tier becomes a separately priced addition.",
                            "Quote-on-request lets a provider fit the work to your budget, but you cannot compare prices until you have sat through a call with every one of them.",
                            "Neither model is better. They fail differently: published tiers can under-scope an unusual project, and bespoke quoting can produce numbers you cannot compare because each provider scoped something different.",
                        ]}
                    />
                    <BlogText>
                        For the inputs behind either model, see{" "}
                        <Link href="/blog/how-much-does-a-website-cost" className={sourceLinkClass}>what shapes the cost of a custom website</Link>{" "}
                        and{" "}
                        <Link href="/blog/how-long-does-a-custom-website-take" className={sourceLinkClass}>how long a custom build takes</Link>.
                    </BlogText>
                    <InsightBox variant="info" label="Whichever model you are quoted under">
                        Normalize every proposal to the same scope before comparing, using the sheet below. Two quotes
                        that differ by a factor of three usually describe two different projects rather than two different
                        prices, and the cheaper one is often the one that has not yet found the work.
                    </InsightBox>

                    <BlogHeader id="quotes-too-big">What if the quotes are too big for the project?</BlogHeader>
                    <BlogText>
                        A pattern worth recognizing rather than taking personally: a team sized for enterprise work will
                        price a small site at its minimum engagement rather than at the project&apos;s real scope. That
                        is not overcharging. It is what happens when a five-page brief meets a delivery model built for
                        multi-month programs. If the numbers coming back look unrelated to the size of what you asked
                        for, you are probably talking to the wrong shape of provider rather than being quoted unfairly.
                    </BlogText>
                    <BlogText>
                        The other trap sits at the opposite end. A low hourly rate tells you almost nothing on its own,
                        because the rate is not the price. A generalist at a modest rate who needs twenty hours for a
                        feature costs more than a senior who needs six, and you will not find that out until the
                        invoice. <BlogHighlight>The number worth comparing is cost per finished feature, not cost per
                        hour.</BlogHighlight> Ask what a specific piece of your scope will cost in total, and compare
                        those totals.
                    </BlogText>

                    <BlogQuote>
                        PandaCodeGen compiled this list and appears on it. That is a conflict worth naming before you read a word further.
                    </BlogQuote>

                    <BlogHeader id="compared">The eight agencies compared</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Listed alphabetically and not ranked. The first three columns come from each firm&apos;s own site; the Clutch column is the firm&apos;s Clutch listing on December 5, 2026 (minimum project size, hourly rate, and the project size most of its reviews report), and &ldquo;Budget fit&rdquo; follows from that minimum. Clutch star ratings are left out: all eight sit between 4.8 and 5.0, so they don&apos;t separate anyone. A registered office is where the company is incorporated, which is not always where its team works.
                        </BlogText>
                    </div>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[1400px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr>
                                    <th className="p-4">Provider</th>
                                    <th className="p-4">Current first-party evidence</th>
                                    <th className="p-4">Potential fit</th>
                                    <th className="p-4">Verify before selection</th>
                                    <th className="p-4">On Clutch (Dec 5, 2026)</th>
                                    <th className="p-4">Budget fit</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                {agencies.map((agency) => (
                                    <tr key={agency.name}>
                                        <td className="p-4 align-top font-bold text-charcoal">
                                            {agency.url === "https://www.pandacodegen.com/services" ? (
                                                <Link href="/services" className={sourceLinkClass}>{agency.name}</Link>
                                            ) : (
                                                <a href={agency.url} target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>
                                                    {agency.name}
                                                </a>
                                            )}
                                            <span className="mt-1 block text-xs font-normal text-stone-500">
                                                {agency.basedIn}
                                                {agency.basedInSource ? (
                                                    <>
                                                        {" "}(<a href={agency.basedInSource} target="_blank" rel="nofollow noopener noreferrer" className="underline">source</a>)
                                                    </>
                                                ) : null}
                                            </span>
                                        </td>
                                        <td className="p-4 align-top">{agency.publicEvidence}</td>
                                        <td className="p-4 align-top">{agency.likelyFit}</td>
                                        <td className="p-4 align-top">{agency.verify}</td>
                                        <td className="p-4 align-top"><a href={agency.clutchUrl} target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>{agency.clutch}</a></td>
                                        <td className="p-4 align-top">{agency.notIdealFor}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* 5 Dec 2026: first-party check. Raw evidence and script: docs/research/datasets/nextjs-agencies-2026-12-05/ */}
                    <BlogHeader id="own-site-check">What each agency publishes on its own site</BlogHeader>
                    <BlogText>
                        On December 5, 2026, we searched each agency&apos;s own website for three things a buyer asks
                        about early: a project price, the content management systems it works with, and how it handles
                        redirects when a site moves. A point counts only if the words appear on a page we loaded from that
                        agency&apos;s site. CMS names count only from service, technology or case-study pages, not from
                        blog roundups. Of the five sites where the price check loaded pages, only PandaCodeGen publishes a
                        project price; the others quote per enquiry. Five of the seven sites with readable pages describe
                        redirect or URL-mapping practice. &quot;Not found&quot; means not in the pages we checked, not that
                        the agency doesn&apos;t do it. Some sites blocked automated checks, and we didn&apos;t work around that.
                    </BlogText>
                    <div className="my-6 overflow-x-auto" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full border border-stone-200 text-sm">
                            <thead className="bg-stone-100 text-left">
                                <tr><th className="p-3">Agency</th><th className="p-3">Project price published</th><th className="p-3">CMS platforms named</th><th className="p-3">Redirect or URL-mapping practice</th></tr>
                            </thead>
                            <tbody>
                                <tr className="border-t border-stone-200"><td className="p-3 font-semibold">Bejamas</td><td className="p-3">No amount found; a fixed-price audit or discovery is described</td><td className="p-3">Contentful, DatoCMS, Sanity, Storyblok (case study)</td><td className="p-3">Not found</td></tr>
                                <tr className="border-t border-stone-200"><td className="p-3 font-semibold">Blazity</td><td className="p-3">Site blocked our check</td><td className="p-3">Site blocked our check</td><td className="p-3">Yes: redirect maps and 301 redirects in its migration articles</td></tr>
                                <tr className="border-t border-stone-200"><td className="p-3 font-semibold">Brainhub</td><td className="p-3">No amount found</td><td className="p-3">Contentful (services page)</td><td className="p-3">Not found</td></tr>
                                <tr className="border-t border-stone-200"><td className="p-3 font-semibold">FocusReactive</td><td className="p-3">Site blocked our check</td><td className="p-3">Site blocked our check</td><td className="p-3">Yes: redirect mapping on its enterprise migration page</td></tr>
                                <tr className="border-t border-stone-200"><td className="p-3 font-semibold">Naturaily</td><td className="p-3">No amount found</td><td className="p-3">Contentful, Payload, Sanity, Storyblok, Strapi, WordPress (services pages)</td><td className="p-3">Yes: URL mapping and a redirect plan in its migration service</td></tr>
                                <tr className="border-t border-stone-200"><td className="p-3 font-semibold">Netguru</td><td className="p-3">No amount found</td><td className="p-3">Contentful, Storyblok, Strapi (services pages)</td><td className="p-3">Yes: a 301 redirect for every old URL</td></tr>
                                <tr className="border-t border-stone-200"><td className="p-3 font-semibold">Pagepro</td><td className="p-3">Site blocked our check</td><td className="p-3">Site blocked our check</td><td className="p-3">Site blocked our check</td></tr>
                                <tr className="border-t border-stone-200"><td className="p-3 font-semibold">PandaCodeGen</td><td className="p-3">From $1,500 for up to 7 pages</td><td className="p-3">Sanity, WordPress (services page)</td><td className="p-3">Yes: page-level redirect maps</td></tr>
                            </tbody>
                        </table>
                    </div>

                    {/* Block B reviews: one template for every agency (triplet opener, overview, best for, ask before hiring). */}
                    <BlogHeader id="reviews">Each agency, reviewed</BlogHeader>
                    <BlogText>
                        Every review uses the same four parts, taken from the agency&apos;s own site. Ours is longer because we
                        can describe our own terms in detail; it follows the same format.
                    </BlogText>
                    {agencies.filter((agency) => agency.name !== "PandaCodeGen").map((agency) => (
                        <div key={agency.name} className="mt-10">
                            <h3 className="mb-3 text-2xl font-bold text-charcoal">
                                <a href={agency.url} target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>{agency.name}</a>
                            </h3>
                            <BlogText>{agency.triplet}</BlogText>
                            <BlogText>{agency.overview}</BlogText>
                            <BlogList items={[`Best for: ${agency.likelyFit}.`, `Ask before hiring: ${agency.verify}.`, `Based in: ${agency.basedIn}.`]} />
                        </div>
                    ))}
                    <div className="mt-10">
                    <h3 className="mb-3 text-2xl font-bold text-charcoal">PandaCodeGen</h3>
                    <BlogText>{agencies.find((agency) => agency.name === "PandaCodeGen")?.triplet}</BlogText>
                                        <BlogText>
                        PandaCodeGen builds business websites and online stores, including custom builds and WordPress
                        sites. We also improve and manage existing websites.{" "}
                        <Link href="/services/wordpress-migration" className={sourceLinkClass}>WordPress to Next.js migrations</Link>,{" "}
                        <Link href="/services/gohighlevel" className={sourceLinkClass}>CRM integrations</Link> and{" "}
                        <Link href="/services/custom-engineering" className={sourceLinkClass}>custom application work</Link>{" "}
                        are scoped around the business requirement.{" "}
                        <Link href="/pricing" className={sourceLinkClass}>Public starting tiers</Link> are $1,500 for up to 7 pages,
                        $3,500 for 8 to 20 pages and $5,000 for more than 20. Larger or unusually complex scope is discussed
                        separately. A common payment option is 30 percent at onboarding and 70 percent at the delivery milestone, and another written schedule may be agreed under the
                        signed agreement.
                    </BlogText>
                    <BlogList
                        items={[
                            "15 calendar days of launch defect support on Starter; 30 calendar days on Growth and Scale.",
                            "Client content remains the client's, while custom-deliverable transfer follows full payment and the contract.",
                            "PandaCodeGen retains reusable tools and pre-existing code; third-party licenses continue to apply.",
                            "Agree who owns the domain, project code, hosting and business-service accounts, and how access is handed over.",
                            "A 90-plus promise should name which pages, on phone and desktop, tested three times, and say what happens if it is missed.",
                        ]}
                    />
                    <BlogText>
                        <strong>Planning a project with PandaCodeGen</strong>
                    </BlogText>
                    <BlogList items={[...PROJECT_OPTIONS]} />
                    <BlogText>
                        The people who would do the work are named on the{" "}
                        <Link href="/about" className={sourceLinkClass}>PandaCodeGen team page</Link>, and delivered
                        projects are written up in the{" "}
                        <Link href="/work" className={sourceLinkClass}>case study section</Link>. Apply the same
                        evidence test to every provider on this page.
                    </BlogText>
                    <BlogText>
                        A measured example: MyCustomPatches, an independent client, moved to Next.js in{" "}
                        {requiredMetric("mycustompatches", "delivery-days")}, with{" "}
                        {requiredMetric("mycustompatches", "templates")} templates rebuilt,{" "}
                        {requiredMetric("mycustompatches", "downtime")} downtime at cutover and rankings lost:{" "}
                        {requiredMetric("mycustompatches", "rankings")}, as approved by the client&apos;s owner.
                    </BlogText>
                    {/* 5 Dec 2026: second measured case study. Counts and the ads note come from one stored source,
                        which says the Google Ads line must sit beside the booking counts. */}
                    <BlogText>
                        A second measured example: A Step Above Medical, an independent phlebotomy and IV therapy
                        school, whose WordPress site we rebuilt with Next.js and a booking portal.{" "}
                        {MIGRATION_PROJECT_DETAILS.aStepAboveMedical.firstMonthResult}{" "}
                        {MIGRATION_PROJECT_DETAILS.aStepAboveMedical.adBudgetNote}
                    </BlogText>
                    <BlogText>
                        For the full project, see the{" "}
                        <Link href="/work/a-step-above-medical" className={sourceLinkClass}>A Step Above Medical website and training portal</Link>.
                        {" "}Hassan explained how we checked existing service allowances before recommending additional
                        subscriptions in his{" "}
                        <a href="https://techbullion.com/16-keys-to-successful-resource-allocation-in-software-projects/" className={sourceLinkClass}>TechBullion contribution on software project budgeting</a>.
                    </BlogText>

                    </div>

                    <BlogHeader id="which-fits">Which Next.js agency fits your project?</BlogHeader>
                    <h3 className="mb-3 mt-6 text-xl font-bold text-charcoal">Which Next.js agencies fit a B2B SaaS web application?</h3>
                    <BlogText>
                        A B2B SaaS application is product engineering, not a marketing website. On this shortlist, the
                        providers that publish platform and product engineering are Blazity, Netguru and Brainhub, with
                        Naturaily covering deployment and commerce. Before choosing, ask each one for current SaaS work
                        covering user accounts, team permissions, billing and data separation between customers, and
                        meet the people who would build it.
                    </BlogText>
                    <h3 className="mb-3 mt-6 text-xl font-bold text-charcoal">Which Next.js agencies are best for SEO and site migrations?</h3>
                    <BlogText>
                        Two providers on this list advertise search services directly. FocusReactive describes
                        Next.js development for &ldquo;AI SEO and performance oriented websites&rdquo; and offers SEO
                        audits, and Naturaily advertises AI visibility and GEO services alongside its builds. Bejamas,
                        FocusReactive and Pagepro also position around content-platform and CMS migration. Whichever you
                        choose, write the SEO checks into the contract: inventory every existing URL, preserve suitable
                        addresses and redirect changed URLs to their relevant replacements; keep one canonical version of
                        each page, with HTTP and alternate hostnames redirecting to it; update internal links to the final
                        addresses; carry over titles, descriptions and structured data; and check indexing after launch.
                    </BlogText>
                    <h3 className="mb-3 mt-6 text-xl font-bold text-charcoal">Which of these Next.js agencies are based in Europe?</h3>
                    <BlogText>
                        Six of the seven other providers show a European base on their own sites, checked for this update: Bejamas, Blazity, Brainhub, Naturaily and Netguru are Polish companies, and FocusReactive
                        is a Dutch company with offices in Amsterdam, London, Warsaw and New York. Pagepro&apos;s site
                        blocked our check, so confirm its location directly. PandaCodeGen&apos;s principal office is in
                        Stafford, Texas, and we deliver remotely.
                    </BlogText>

                    {/* Block C: decision help. Rows come from each agency's own "best for" in the table above. */}
                    <h3 className="mb-3 mt-8 text-xl font-bold text-charcoal">Which agency to look at first</h3>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal"><tr><th className="p-4">Your project</th><th className="p-4">Start with</th><th className="p-4">Ask first</th></tr></thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><td className="p-4">A business website or store on a fixed budget</td><td className="p-4">Agencies that publish a price (on this list, PandaCodeGen)</td><td className="p-4">What the starting price covers, in writing</td></tr>
                                <tr><td className="p-4">A content-heavy or multi-market site on a headless CMS</td><td className="p-4">FocusReactive, Bejamas, Pagepro</td><td className="p-4">Which CMS, and how editors and translations work</td></tr>
                                <tr><td className="p-4">A revenue-critical platform or a complex migration</td><td className="p-4">Blazity</td><td className="p-4">The redirect plan and the acceptance tests</td></tr>
                                <tr><td className="p-4">A SaaS product or a larger programme</td><td className="p-4">Netguru, Brainhub, Blazity</td><td className="p-4">Comparable SaaS work and the named team</td></tr>
                                <tr><td className="p-4">Composable commerce</td><td className="p-4">Naturaily, Netguru, FocusReactive</td><td className="p-4">Checkout, catalogue and who maintains each integration</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <h3 className="mb-3 mt-8 text-xl font-bold text-charcoal">What to prioritize, by role</h3>
                    <BlogList
                        items={[
                            "Owners and founders: a written price for a defined scope, the people doing the work, and accounts in your name at the end.",
                            "Marketing managers: the CMS your team will edit in, the redirect plan, and who watches Search Console after launch.",
                            "CTOs and technical leads: rendering and hosting choices, how content updates reach the site, and the three questions above.",
                        ]}
                    />

                    <BlogHeader id="comparison-sheet">One comparison sheet for every proposal</BlogHeader>
                    <BlogText>
                        Force every proposal onto the same eleven line items and the quotes become comparable. Scope inventory and the named CMS, migration and acceptance evidence, performance stated as pages and profiles and run count rather than as a score, commercial terms, and handover. Ask the regulated-data question early rather than late, because the answer can eliminate a provider before you have spent time on them.
                    </BlogText>
                    <BlogList
                        items={[
                            "Business outcomes and required journeys.",
                            "Pages, components, content, data and integrations in scope.",
                            "CMS and editor workflow.",
                            "SEO and migration evidence.",
                            "Accessibility, browser, device and functional acceptance.",
                            "Performance pages, profiles, run count and remedy.",
                            "Security, privacy, consent and incident responsibility.",
                            "Regulated-data handling, if it applies. Ask directly whether the provider will execute a Business Associate Agreement for protected health information, a Data Processing Agreement under GDPR, or any equivalent your sector requires. Ask before shortlisting, not after selection, because the answer can remove a provider entirely. PandaCodeGen will execute a BAA where a project involves PHI.",
                            "Team, schedule, dependencies and change control.",
                            "Price, payment, support and ongoing operating cost.",
                            "Accounts, repository, content, custom deliverables and third-party licenses.",
                        ]}
                    />

                    <BlogHeader id="how-assembled">How the shortlist was assembled</BlogHeader>
                    <BlogText>
                        {/* 8 Oct 2026: the roundups this paragraph used to name (DesignRush, Clutch, GitNation,
                            Design Revision) were never linked or dated, so the claim was removed rather than kept
                            unsourced. */}
                        The eight names are providers that publicly present Next.js work and that a buyer comparing
                        agencies is likely to come across. Being on this list is a reason to look, not evidence of
                        outcome, and this list is published by an agency that includes itself.
                    </BlogText>
                    <BlogText>
                        Providers were left out where their public positioning suggested a different category rather
                        than a different quality level, such as enterprise staff augmentation or design-led studios that
                        deliver frontend work in several frameworks. Two broader software consultancies, Netguru and
                        Brainhub, are included and marked as broader than a Next.js specialist. Those other firms may
                        well be the better answer for the right project. They are simply not
                        comparable with a fixed-price Next.js build covering the same work, which is what this page is for.
                    </BlogText>
                    <BlogText>
                        Related shortlists cover adjacent categories: our{" "}
                        <Link href="/blog/top-custom-web-development-agencies-usa-2026" className={sourceLinkClass}>disclosed shortlist of US custom development agencies</Link>,{" "}
                        a closer look at{" "}
                        <Link href="/blog/pagepro-alternatives" className={sourceLinkClass}>Pagepro alternatives by scope and fit</Link>, and the{" "}
                        <Link href="/blog/website-developer-agency" className={sourceLinkClass}>buyer guide to selecting a development agency</Link>.
                    </BlogText>

                    <BlogHeader id="method">Method and limits</BlogHeader>
                    <BlogText>
                        The eight names were preserved from the original article. On July 24, 2026, we checked each
                        provider&apos;s official site for current service evidence and classified the likely buying
                        fit, and removed claims we couldn&apos;t source. On December 5, 2026, we added two dated checks:
                        what each agency publishes on its own site, and its Clutch listing (minimum project size, hourly
                        rate and the project size most of its reviews report), each linked in the table. Clutch&apos;s
                        minimum is a bracket the agency picks: PandaCodeGen sits in the $1,000+ bracket because its
                        published prices start at $1,500. Clutch star ratings and reviewer comments were read but not
                        published here.
                    </BlogText>
                    <InsightBox variant="info" label="A shortlist, not a quality score">
                        An official service page can show that a provider markets a capability. It cannot establish the
                        quality or availability of the assigned team. Validate that through a proposal, technical
                        conversation, references and contractual evidence.
                    </InsightBox>

                    <BlogText>
                        One signal you can check yourself, without asking anyone: Vercel runs a partner program and
                        publishes a{" "}
                        <a href="https://vercel.com/partners/solution-partners" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>public Solution Partner directory</a>.
                        Vercel defines Solution Partners as agencies, consultancies and system integrators, sorts them
                        into Platinum, Gold and Silver tiers, and lets you filter by expertise, framework, budget, tier,
                        certification and region. Read it
                        for what it is: a record of a commercial relationship with one hosting vendor. A listing is not
                        a quality verdict and an absence is not a defect, because plenty of capable Next.js teams deploy
                        to AWS, Cloudflare or a client&apos;s own infrastructure and never join. PandaCodeGen is not
                        listed in it. It is still a dated, first-party register you can open in one click, which is more
                        than any roundup on this topic gives you.
                    </BlogText>

                    <BlogHeader>Sources and update policy</BlogHeader>
                    <BlogText>
                        Provider descriptions were rechecked against the official pages linked above on October 8, 2026, when every provider link on this page was also reachable. Those are
                        two different checks and it is worth keeping them apart: a working link is not evidence that
                        the description beneath it is still current. The descriptions are not independently audited.
                        Reconfirm the evidence during procurement, because team, services, pricing and availability can
                        all change without the URL changing. The framework and migration guidance links to
                        current Next.js documentation, cited in this page&apos;s structured data.
                    </BlogText>

                    {postFAQs.length > 0 && (
                        <>
                            <BlogFaq faqs={postFAQs} heading="Frequently asked questions" />
                        </>
                    )}

                    <BlogHeader>Primary sources</BlogHeader>
                    <ul className="mb-12 space-y-3 text-sm text-stone-600">
                        {sources.map((source) => (
                            <li key={source.url}>
                                <a href={source.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">
                                    {source.name}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <h2 className="mb-3 font-serif text-3xl">Get a migration plan you can compare</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            We will inventory the current site, identify SEO and integration risks, and turn the work
                            into a written scope. Use it to evaluate PandaCodeGen or another qualified Next.js partner.
                        </p>
                        <QuoteModalButton cta="top_nextjs_agencies_migration_plan" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
                            Ask us about your site <ArrowRight className="h-4 w-4" />
                        </QuoteModalButton>
                    </section>

                    <TopicUpLink postId={postId} />

                    <RelatedPosts currentPostId={postId} />
                </article>
            </main>
        </>
    );
}
