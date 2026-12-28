import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Calculator, Layers3, RefreshCcw, Scale } from "@/components/ui/EditorialIcons";
import Link from "next/link";
import { MIGRATION_PROJECT_DETAILS } from "@/data/migration-projects";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogList, BlogQuote, BlogText, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const QuoteModalButton = dynamicImport(() => import("@/components/ui/QuoteModalButton"));

const postId = "website-rebuild-cost-2026";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
// 30 Nov 2026: checkpoint pass. Google crawled this on 19 Sep and chose not to index it.
// Repeated paragraphs cut, answer-first openers, the A Step Above Medical results moved up
// (quoted with their dates, scope and the ad-spend note), two FAQs added. URL keeps "2026".
const title = "Website Rebuild Cost: What It Costs and When It's Worth It";
const description =
    "A website rebuild starts at $1,500 for up to 7 pages. What drives the price, how a rebuild differs from a redesign or migration, and when it isn't worth it.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "website rebuild cost 2026",
        "website rebuild pricing",
        "rebuild vs redesign vs migration",
        "how much does a website rebuild cost",
        "custom website rebuild",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-04-19",
        modifiedTime: "2026-12-28",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/website-rebuild-cost-2026")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "WCAG 2.2", url: "https://www.w3.org/TR/WCAG22/" },
    { name: "OWASP ASVS", url: "https://owasp.org/www-project-application-security-verification-standard" },
    { name: "Google: site moves with URL changes", url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" },
    { name: "Chrome: Lighthouse Agentic Browsing scoring", url: "https://developer.chrome.com/docs/lighthouse/agentic-browsing/scoring" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            image: ogImageUrlForPath("/blog/website-rebuild-cost-2026"),
            description,
            datePublished: "2026-04-19",
            dateModified: "2026-12-28",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["Software cost analysis", "Website project scoping", "Vendor contracts", "Next.js"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Website pricing",
            inLanguage: "en-US",
            about: [
                { "@type": "Thing", name: "Web development", sameAs: ["https://en.wikipedia.org/wiki/Web_development"] },
                { "@type": "Thing", name: "Total cost of ownership", sameAs: ["https://en.wikipedia.org/wiki/Total_cost_of_ownership"] },
            ],
            wordCount: 3077,
            timeRequired: "PT13M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: sources.map((source) => ({ "@type": "CreativeWork", ...source })),
        },
        {
            "@type": "WebPage",
            name: title,
            "@id": "https://www.pandacodegen.com/blog/website-rebuild-cost-2026#webpage",
            url: "https://www.pandacodegen.com/blog/website-rebuild-cost-2026",
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            breadcrumb: { "@id": "https://www.pandacodegen.com/blog/website-rebuild-cost-2026#breadcrumb" },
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

const linkClass = "font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac";

export default function WebsiteRebuildCostPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/website-rebuild-cost-2026#breadcrumb"} items={postCrumbs(postId, "Website rebuild cost")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Website pricing</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Website Rebuild Cost: <span className="italic text-cognac">What It Costs and When It&apos;s Worth It</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            A website rebuild costs from $1,500 with us for up to 7 pages, from $3,500 for 8 to 20 pages,
                            and from $5,000 for larger systems. It&apos;s worth paying for when the current site costs you
                            enquiries, bookings or staff time and both the platform and the structure need to change. If
                            only one of them does, a migration or a redesign costs less.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">Prices and terms checked December 22, 2026.</p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="website-rebuild-cost-2026" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="website-rebuild-cost-2026" published="2026-04-19" readTime="13 min read" />

                    
                    {/* 8 Oct 2026: removed quotation whose full source could not be independently rechecked. */}

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">The short answer</h2>
                        <BlogList
                            items={[
                                "Our rebuilds start from $1,500 (Starter, up to 7 pages), from $3,500 (Growth, 8 to 20 pages) and from $5,000 (Scale). Sites with booking, payments and a customer or staff portal start at $10,000.",
                                "You pay 30 percent at the start and 70 percent when the work is delivered. Projects from $10,000 with bookings or a portal are paid 30, 40 and 30 percent.",
                                "After launch, our Website Care & SEO Plan starts at $500 a month and includes hosting. You can also run the site yourself.",
                                "It costs more when you need new content, online booking, accounts, data moved from an old system or compliance work.",
                                "Don't compare a rebuild quote with a redesign or a like-for-like migration: they price different work.",
                                "The signed scope should state the final price, the dates and how you'll check the finished work.",
                            ]}
                        />
                    </section>

                    <div className="my-8 grid gap-4 sm:grid-cols-4">
                        {[
                            { icon: RefreshCcw, title: "Rebuild", body: "A new platform and a reworked site structure." },
                            { icon: Layers3, title: "Scope", body: "Strategy, design, content, code and migration." },
                            { icon: Scale, title: "Compare", body: "Make sure every quote covers the same work." },
                            { icon: Calculator, title: "Operate", body: "Add hosting, support and maintenance bills." },
                        ].map(({ icon: Icon, title: cardTitle, body }) => (
                            <div key={cardTitle} className="rounded-xl border border-stone-200 bg-stone-50 p-5">
                                <Icon className="mb-3 h-11 w-11 text-cognac" />
                                <h3 className="mb-2 font-bold text-charcoal">{cardTitle}</h3>
                                <p className="text-sm leading-relaxed text-stone-600">{body}</p>
                            </div>
                        ))}
                    </div>

                    <BlogHeader id="cost-by-tier">How much does a website rebuild cost in 2026?</BlogHeader>
                    <BlogText>
                        A website rebuild costs from $1,500 with us for up to 7 pages, from $3,500 for 8 to 20 pages and
                        from $5,000 for larger systems. These are our own prices, not a market average. We don&apos;t
                        publish a market-wide range, because one band would average brochure sites, stores and
                        regulated systems together. Write the scope first, then ask two or three providers to quote it.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: How much does a website rebuild cost in 2026?">
                        <table className="w-full min-w-[860px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">PandaCodeGen tier</th><th className="p-4">Price</th><th className="p-4">Potential fit</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">Starter</th><td className="p-4">From $1,500</td><td className="p-4">Up to 7 pages, plus a blog if you want one. New design and platform, an editor for your team, few integrations, and your old addresses redirected</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Growth</th><td className="p-4">From $3,500</td><td className="p-4">8 to 20 pages, an editor (CMS) set up around your own kinds of content, and a redirect map, a list that sends each old address to its new page</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Scale</th><td className="p-4">From $5,000</td><td className="p-4">Broader systems, integrations, content and launch risk</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Custom</th><td className="p-4">Scoped separately</td><td className="p-4">Applications, commerce, compliance, multiple markets or program governance</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogText>
                        A local service business, such as a restoration or plumbing company, usually fits Starter or Growth. Count your service pages, town pages and quote forms, because those set the price. Every tier is on the <Link href="/pricing" className={linkClass}>pricing page</Link>.
                    </BlogText>

                    <BlogHeader id="estimate">How do you estimate a website rebuild?</BlogHeader>
                    <BlogText>
                        Count four things on your current site, and the estimate gets much closer to the final quote.
                        Page count alone misses most of the work, because ten pages that share one layout take less
                        work than ten pages that each need their own.
                    </BlogText>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>Layouts.</strong> Home, service, blog post and contact are four layouts, however many pages use them.</li>
                        <li><strong>Pages to keep, rewrite or drop.</strong> Mark each one. Rewriting is separate work from moving text across.</li>
                        <li><strong>Things the site does.</strong> List forms, booking, payments, logins and anything that sends data to another tool.</li>
                        <li><strong>Old addresses.</strong> Every page that ranks or has links needs a redirect if its address changes.</li>
                    </ol>
                    <BlogText>
                        For example, a 10-page site with four layouts and one contact form fits Growth, from $3,500. A short list with no logins or payments fits Starter or Growth in the table above. Booking,
                        payments and a staff portal together start at $10,000 with us. Send the same list to two or
                        three providers and you can compare their quotes line by line.
                    </BlogText>

                    <BlogText>
                        <Link href="/contact" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Send us your page list and what the site must do</Link>, and we&apos;ll tell you which tier it fits.
                    </BlogText>

                    <BlogHeader id="legacy">What if customers have accounts or order history on the old site?</BlogHeader>
                    <BlogText>
                        Budget for moving the data as its own line, because it&apos;s the part of a rebuild that can lock
                        customers out. A website with bookings, payments and a customer or staff portal starts at
                        $10,000 with us, and the final price depends on how many accounts and orders have to move. We put that figure in writing before you commit. Ask for these four
                        things in the scope:
                    </BlogText>
                    <BlogList
                        items={[
                            "A list of what moves: accounts, orders, invoices, subscriptions and files, with a count of each to check after the move.",
                            "What happens to passwords. If the new system can't read the old ones, every customer has to reset theirs, so plan the email that tells them.",
                            "What happens to saved cards. They sit with your payment processor, so ask it whether keeping the same account means customers won't have to enter them again.",
                            "A test run with real order types, and a written way back to the old site if the switch fails.",
                        ]}
                    />

                    <BlogHeader id="why-rebuild-2026">Signs your website needs a rebuild</BlogHeader>
                    <BlogText>
                        Your website needs a rebuild when there&apos;s evidence it&apos;s failing the business:
                        security exposure, unsupported software, editing nobody can manage, repeated breakages, a
                        platform being retired, or work your team now does by hand because the site can&apos;t. A news
                        story or a platform critique on its own doesn&apos;t make your rebuild urgent.
                    </BlogText>
                    <BlogText>
                        For Panda Patches, the signal was a team handling quotes, order updates and customer messages in email and spreadsheets outside the website. Hassan discussed that
                        decision in his{" "}
                        <a href="https://ciogrid.com/qa/how-it-leaders-decide-when-to-modernize-aging-systems/" className={linkClass}>CIO Grid contribution on modernizing aging systems</a>. Panda Patches is owned by co-founder Imran Raza Ladhani.
                    </BlogText>

                    <BlogHeader id="what-the-money-buys">What a rebuild can change for a business</BlogHeader>
                    <BlogText>
                        Price a rebuild against what the current site costs you: enquiries lost on slow pages, staff hours spent on work the site should do, and tools you pay for separately.
                    </BlogText>
                    <BlogText>
                         One training school,{" "}
                        <Link href="/work/a-step-above-medical" className={linkClass}>A Step Above Medical</Link>, had its
                        WordPress site rebuilt with more than 180 pages at launch. The project also covered online booking, payments and a staff portal where the team checks attendance and approves certificates. The
                        first 30 days on the new system, against the 30 days before launch:
                    </BlogText>
                    <div className="my-6 grid gap-4 sm:grid-cols-4">
                        {[
                            ["7", "bookings through the old site, 20 Sep to 19 Oct"],
                            ["37", "online bookings, 20 Oct to 18 Nov"],
                            ["170", "automated student emails sent by the portal"],
                            ["9", "certificates issued after an administrator approved each one"],
                        ].map(([figure, label]) => (
                            <div key={label} className="rounded-xl border border-stone-200 bg-stone-50 p-5">
                                <p className="font-serif text-3xl text-charcoal">{figure}</p>
                                <p className="mt-1 text-sm leading-relaxed text-stone-600">{label}</p>
                            </div>
                        ))}
                    </div>
                    <BlogText>
                        Both booking counts are website bookings only, not phone or staff-added bookings. {MIGRATION_PROJECT_DETAILS.aStepAboveMedical.adBudgetNote} So the website isn&apos;t the only
                        cause. The case study has the method and the full detail.
                    </BlogText>

                    <BlogQuote>
                        A rebuild is not a redesign with new colours. It changes the platform and reworks the structure underneath it.
                    </BlogQuote>

                    <BlogHeader id="rebuild-vs-redesign-vs-migration">Rebuild vs redesign vs migration</BlogHeader>
                    <BlogText>
                        A redesign changes the look and keeps the platform. A migration moves the platform and keeps the structure. A rebuild changes both. Two questions tell you which one you need. First, is the platform itself the problem? Second, has the business outgrown what the site says and how it is organized?
                    </BlogText>
                    <BlogText>
                        If only the first is true, that is a migration. If both are true, that is a rebuild. If neither is true and only the look has gone stale, that is a redesign, and it usually costs less because the platform stays.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Rebuild vs redesign vs migration">
                        <table className="w-full min-w-[880px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Project</th><th className="p-4">What changes</th><th className="p-4">What usually stays</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">Redesign</th><td className="p-4">Visual system and selected UX</td><td className="p-4">Platform and much of the content architecture</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Migration</th><td className="p-4">Platform or infrastructure</td><td className="p-4">Much of the approved information architecture and experience</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Rebuild</th><td className="p-4">Platform plus material structure, experience or content system</td><td className="p-4">Only the validated content, brand and business requirements</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Each of these projects carries its own cost model. We break down the visual-only path in the{" "}
                        <Link href="/blog/website-redesign-cost" className={linkClass}>website redesign cost guide</Link>{" "}
                        and the platform-move path in the{" "}
                        <Link href="/blog/website-migration-cost-2026" className={linkClass}>website migration cost guide</Link>.
                    </BlogText>
                    <h3 className="mt-8 text-xl font-bold text-charcoal">Answer the two questions, then read your cell</h3>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Answer the two questions, then read your cell">
                        <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><td className="p-4"></td><th className="p-4">The structure still fits the business</th><th className="p-4">The business has outgrown the structure</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">The platform is the problem</th><td className="p-4">Migration: move it and keep it recognizable</td><td className="p-4">Rebuild: new platform, new structure, new design</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">The platform is fine</th><td className="p-4">Redesign, if only the look has gone stale</td><td className="p-4">Redesign with new pages and menus, on the platform you have</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader id="cost-drivers">Seven line items that drive rebuild cost</BlogHeader>
                    <BlogText>
                        Seven things drive the price: research and structure, design, content, the build and its integrations, commerce and accounts, accessibility and speed testing, and launch and support. So two rebuild quotes for the same page count can sit a long way apart and both be honest.
                    </BlogText>
                    <BlogText>
                        The
                        difference usually sits in these seven line items. Ask any provider to point at the ones
                        driving their number, and ask what each would look like if it were scoped smaller.
                    </BlogText>
                    <BlogList
                        items={[
                            "Research, positioning, information architecture and measurement. This is the line a rebuild has and a migration does not: deciding which pages should exist, how they connect and what the site should say now. If a quote jumps from discovery straight to development, the provider is reusing your old structure by default.",
                            "Brand application, UX, responsive UI and design-system depth. Reusing an approved design is the cheapest path. A light refresh sits above it. A full design system, a written rulebook for fonts, colours and buttons, is a separate body of work that happens before development starts.",
                            "Copywriting, content migration, media and data cleanup. Migrating existing copy and writing new copy are different jobs, and deciding which pages get merged, split or cut, a content audit, is a third. Missing photography, source files and messy exports all land here.",
                            "Frontend, backend, CMS, search, forms and integrations. A hard-coded static build is the smallest scope. A structured CMS adds a content model and editor training. Each CRM, email, analytics, chat or payment integration adds its own build, test and failure-handling work.",
                            "Commerce, membership, applications and complex business workflows. Anything where customers log in, see different things or place orders costs more than a page that only shows text and pictures, and it takes more testing.",
                            "Accessibility, security, privacy, SEO, analytics and performance acceptance. Building to a performance and accessibility target from day one affects decisions from the first layout. Adding it after launch means reopening finished work.",
                            "Who approves what, launch day, a way back if the switch fails, handover, support and maintenance. Number of approvers, review cycles, environments, training and what happens in the first weeks after launch all sit in this line.",
                        ]}
                    />

                    <BlogHeader id="who-to-hire">Freelancer vs boutique studio vs agency vs enterprise firm</BlogHeader>
                    <BlogText>
                        Choose a rebuild provider by the team and the written scope, not the label. A freelancer fits a
                        focused scope when you can direct the work and check it yourself. A small studio brings a few
                        senior people. A larger agency adds more disciplines and project management.
                    </BlogText>
                    <BlogText>
                        Compare the people actually assigned, the scope and their past work. The trade-offs hidden
                        behind an unusually low quote are covered in{" "}
                        <Link href="/blog/cheap-web-developer" className={linkClass}>what a cheap web developer actually involves</Link>,
                        and the questions to put to a shortlist are in our{" "}
                        <Link href="/blog/website-developer-agency" className={linkClass}>guide to choosing a web development agency</Link>.
                    </BlogText>
                    <BlogText>
                        An hourly rate won&apos;t tell you which quote is cheaper. <strong>You are buying rate multiplied by
                        hours, and the buyer can see the rate but not the hours.</strong> A lower-rate engagement that
                        needs constant direction, redoes work after each review round and has no defined acceptance can
                        cost more in fees and considerably more in your own time than a higher-rate team that scoped
                        the work properly and finished it.
                    </BlogText>
                    <BlogText>
                        Compare total quoted cost against a written scope. A rate
                        card compared against nothing answers the wrong question.
                    </BlogText>

                    <BlogHeader id="published-ranges">Why another rebuild quote may be higher than ours</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            A higher quote usually covers different work, such as research, content, design, integrations or support. Our Growth package starts at $3,500. If another provider quotes more for the same page
                            count, neither number proves better value. The two scopes may include different research,
                            content, design, integrations, governance or support. Match those lines before you
                            compare the totals.
                        </BlogText>

                        <BlogText>
                            First, the like-for-like. Our <strong>Growth</strong> package is the one that matches that
                            description: 8 to 20 custom pages, Sanity CMS so the team edits content without touching
                            code, your old site and blog moved with every URL listed and a redirect map, a 90+ Lighthouse target on
                            mobile and desktop evidenced by three passing runs per agreed page, third-party costs listed
                            before approval, and 30 calendar days of support. <strong>Our $1,500 Starter is not that
                            job</strong>. It is up to 7 pages, so don&apos;t compare it with a 20-page agency rebuild.
                        </BlogText>

                        <BlogText>
                            A broader proposal may bundle work that is expensive and often optional:
                            original photography and video,
                            UX research with recruited participants, brand and identity development, copywriting for
                            pages that do not exist yet, and the account-management layer that coordinates all of it.
                            Those are real costs. If your rebuild needs them, they will push any provider&apos;s number
                            up, including ours, and a quote that omits them is not cheaper so much as narrower.
                        </BlogText>

                        <InsightBox variant="info">
                            Never compare price against price. Compare <strong>scope against scope at
                            the same page count, with the exclusions written down on both sides.</strong> Ask any
                            provider quoting you what happens to the number if you supply the copy and the photography,
                            and what it does if you do not. If the answer does not change the price in either direction,
                            the quote was never itemized.
                        </InsightBox>
                    </div>

                    <BlogHeader id="platform-cost">What it costs to leave WordPress, Webflow, Squarespace, Wix or Shopify</BlogHeader>
                    <BlogText>
                        Leaving a platform adds extraction work, and how much depends on the platform. WordPress themes
                        and plugins need mapping. Webflow and Squarespace export only part of a site. Wix exports data
                        but not design. Shopify adds keeping a store selling through the move. Price it from that
                        platform&apos;s own inventory, not a general multiplier.
                    </BlogText>
                    <BlogText>
                        We keep a separate breakdown for each starting point:{" "}
                        <Link href="/blog/wordpress-migration-cost" className={linkClass}>WordPress</Link>,{" "}
                        <Link href="/blog/webflow-migration-cost" className={linkClass}>Webflow</Link>,{" "}
                        <Link href="/blog/squarespace-migration-cost" className={linkClass}>Squarespace</Link>,{" "}
                        <Link href="/blog/wix-migration-cost" className={linkClass}>Wix</Link>. For stores,{" "}
                        <Link href="/blog/shopify-vs-custom-website" className={linkClass}>Shopify compared with a custom build</Link>{" "}
                        covers what commerce continuity adds to the scope. If the site runs on GoHighLevel,{" "}
                        <Link href="/blog/gohighlevel-keep-crm-replace-website" className={linkClass}>keeping the CRM and replacing only the website</Link>{" "}
                        is a separate scope, and our hybrid builds start at $1,500. Our{" "}
                        <Link href="/services/wordpress-migration" className={linkClass}>WordPress migration service</Link>{" "}
                        page describes how we run the extraction and replacement steps in practice.
                    </BlogText>

                    <BlogHeader id="red-flags">Proposal red flags without accusing a quote of padding</BlogHeader>
                    <BlogText>
                        A higher quote may include more work, testing or support. These six signs help you find differences in what is included. Ask each provider to price the same list of work before deciding which offers better value.
                    </BlogText>
                    <BlogList
                        items={[
                            "No route, template, content, feature or integration inventory.",
                            "Undefined acceptance, assumptions or exclusions.",
                            "A price that excludes essential vendor fees or migration work.",
                            "No named team or disclosure of subcontracting.",
                            "Guaranteed rankings, revenue, AI citations or permanent performance.",
                            "Unclear change-order, ownership, account, handoff or termination terms.",
                        ]}
                    />
                    <BlogText>
                        Because a rebuild bundles strategy and design work on top of the technical work, the gaps show
                        up in different places than they do on a straight platform move. Four to check line by line:
                    </BlogText>
                    <BlogList
                        items={[
                            "Unlimited design revisions with no sign-off gate. Unlimited sounds generous, and it removes any reason for the project to converge. Ask instead for a defined number of structured rounds tied to named milestones, with extra rounds priced in advance.",
                            "No separate line for information architecture. A rebuild is meant to rethink structure, not just skin it. If the quote budgets no time for a new sitemap and navigation before design starts, you are paying rebuild prices for migration work.",
                            "Content strategy folded into copywriting. Deciding whether a page should still exist, be merged or be cut is a different task from writing the words. If there is no strategy line before the copywriting line, you'd be paying for new words on the old structure.",
                            "Design deliverables described in adjectives. Ask what artifacts you receive: a sitemap, a design system, and signed-off layouts for the key page types before development starts. If the quote itemizes none of that, nobody has defined what you'll get.",
                        ]}
                    />
                    <BlogText>
                        Deposits are a fair question to ask about too. Tie payments to deliverables you can inspect,
                        and be clear on what you have received at the point each one falls due. Our own terms are
                        30 percent when we start and 70 percent on delivery, set out below.
                    </BlogText>

                    <BlogHeader id="seo-preservation">Will I lose SEO when I rebuild?</BlogHeader>
                    <BlogText>
                        A rebuild can cost you rankings if page addresses change without a plan, because the
                        templates, URLs and copy often change at once. Keep valuable URLs where you can, and give every
                        old address a planned destination: its new page, or the closest relevant one, never a blanket
                        redirect to the homepage.
                    </BlogText>
                    <BlogText>
                        Check the redirects on a staging site before launch. Google&apos;s site-move guide also covers
                        links between your pages, which version of a page Google should list, sitemaps and checking the results. Search engines still control rankings and
                        timing, so no agency can guarantee them. Our detailed answer on{" "}
                        <Link href="/blog/will-migrating-hurt-my-seo" className={linkClass}>search visibility during a migration</Link>{" "}
                        sets out the controls worth insisting on in the scope.
                    </BlogText>

                    <BlogHeader id="roi-math">How do you calculate rebuild ROI?</BlogHeader>
                    <BlogText>
                        Add the build price and ongoing bills. Then estimate what the rebuild could save in staff time or subscriptions, and which customer tasks it would improve. Compare a cautious, expected and optimistic outcome. Treat extra sales as an estimate until your results show them. Our{" "}
                        <Link href="/blog/wordpress-vs-custom-code-real-cost-3-years" className={linkClass}>three-year cost comparison of WordPress and custom code</Link>{" "}
                        shows one way to lay the ongoing side of that calculation out.
                    </BlogText>

                    <BlogHeader id="agentic-browsing">Should a rebuild pass Lighthouse&apos;s Agentic Browsing checks?</BlogHeader>
                    <BlogText>
                        Yes, because the same work helps your customers: labelled buttons, headings in order and a page that doesn&apos;t jump as it loads.
                        Lighthouse&apos;s Agentic Browsing category, which{" "}
                        <a href="https://developer.chrome.com/docs/lighthouse/agentic-browsing/scoring" target="_blank" rel="noopener noreferrer" className={linkClass}>Chrome documents</a>{" "}
                        as experimental, checks whether AI agents can read and use a page. It reports pass or fail,
                        not a 0 to 100 score.
                    </BlogText>
                    <BlogText>
                        Without WebMCP (a way for a site to offer actions to AI agents), the checks that apply are a well-formed accessibility tree (real buttons,
                        labelled controls, headings in order), a layout that doesn&apos;t shift, and an llms.txt file.
                        In our December 2026 test of 30 live sites, 17 failed the first check. Our guide to the{" "}
                        <Link href="/blog/agentic-browsing-pagespeed-score" className={linkClass}>Agentic Browsing score</Link>{" "}
                        explains each check and our dated test results.
                    </BlogText>

                    <BlogHeader id="timeline">How long does a website rebuild take?</BlogHeader>
                    <BlogText>
                        Our rebuilds take 1 to 2 weeks for Starter, 2 to 4 for Growth and 3 to 6 for Scale once the scope
                        is agreed. The number of layouts and how ready your content is move that more than the page
                        count does. Plan it in phases, each with something you can check before the
                        next starts.
                    </BlogText>
                    <BlogText>
                        Record what you need to supply, and when, in the schedule. The delays that hurt most are on
                        the buyer&apos;s side: late content, late feedback, late sign-offs. Name one decision-maker,
                        agree a turnaround commitment for feedback in writing, and gather the content you already know
                        is missing before kickoff. We walk through how those phases stack up in{" "}
                        <Link href="/blog/how-long-does-a-custom-website-take" className={linkClass}>how long a custom website takes to build</Link>.
                    </BlogText>
                    <h3 className="mt-8 text-xl font-bold text-charcoal">What you bring</h3>
                    <BlogText>
                        A rebuild moves at the speed of the decisions and content on your side, and late content and
                        slow sign-offs are the delays that hurt most. Have these ready before kickoff, so the schedule
                        depends on the work, not on waiting:
                    </BlogText>
                    <BlogList
                        items={[
                            "A content audit: which pages stay, merge, move or go.",
                            "Brand files: logo, colours, fonts and the photos you own.",
                            "Access to the current site, hosting, domain and analytics.",
                            "One named decision-maker who can approve each stage.",
                            "A feedback turnaround you can keep, agreed in writing.",
                        ]}
                    />
                    <BlogText>
                        If the new site has to support bookings, orders or approvals, write those steps down first.{" "}
                        <Link href="/blog/how-to-document-business-workflows" className={linkClass}>How to document a business workflow</Link>{" "}
                        shows the format.
                    </BlogText>
                    <h3 className="mt-8 text-xl font-bold text-charcoal">A phased plan, with what each phase must produce</h3>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: A phased plan, with what each phase must produce">
                        <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Phase</th><th className="p-4">What happens</th><th className="p-4">Evidence before the next phase starts</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">Discovery</th><td className="p-4">Goals, content audit, access, and a note of which old pages Google and AI assistants already send people to</td><td className="p-4">Signed scope and a content inventory</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Structure</th><td className="p-4">Sitemap and navigation</td><td className="p-4">An approved sitemap</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Design</th><td className="p-4">Layouts for each page type</td><td className="p-4">Signed-off layouts</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Build</th><td className="p-4">Templates, editor, forms and integrations</td><td className="p-4">A staging site (a private test copy) where every template works</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Content and redirects</th><td className="p-4">Content moved in, redirect map written</td><td className="p-4">Every old address has a planned destination</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Testing and launch</th><td className="p-4">Forms, speed, accessibility and redirects checked. Prices, services and contact details are readable text when the page first loads, and no setting blocks search or AI crawlers</td><td className="p-4">The launch checklist passed</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">After launch</th><td className="p-4">The support period</td><td className="p-4">Search Console watched, issues closed</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        The table leaves out week counts because they depend on your layouts and content. Ask your provider for a dated schedule built on these
                        phases, with your own deadlines in it.
                    </BlogText>

                    <BlogHeader id="hidden-costs">Hidden costs to make explicit</BlogHeader>
                    <BlogText>
                        Because a rebuild reimagines the site instead of porting it, most of the surprises cluster
                        around design and content decisions, not technical plumbing. Ask about each of these
                        explicitly, and get the answer written into the scope, not agreed on a call.
                    </BlogText>
                    <BlogList
                        items={[
                            "Content decisions, missing assets, data cleanup and translation. A new sitemap often calls for pages that never existed on the old site, and writing those from scratch is a different job from migrating copy.",
                            "Extra design revision rounds, and what triggers them. A stakeholder who was not in the first reviews asking for changes afterwards is a common cause, and it's a scope change, not a defect.",
                            "Information architecture rework after development starts. If testing or internal feedback moves the navigation model mid-build, agree upfront how that gets re-quoted.",
                            "Brand asset gaps. A reimagined design frequently needs photography, iconography or logo files in formats and resolutions the business does not currently hold.",
                            "Provider plans, licenses, usage and transaction costs, plus internal review, legal, training and change management time.",
                            "Post-launch monitoring, incidents, maintenance and framework upgrades, and whether early fixes are included or billed.",
                            "Archive, retention, cancellation and old-system decommissioning.",
                        ]}
                    />
                    <BlogText>
                        Obtain separate quotes for content and maintenance. Content effort depends on research,
                        subject expertise, approvals and how much can be reused. Maintenance depends on integrations,
                        support hours, response expectations and update ownership. There is no standard price per
                        page for either one. Compare three-year totals using the same
                        deliverables and explicit usage assumptions.
                    </BlogText>

                    <BlogHeader id="when-not-to-rebuild">When a rebuild does not make sense</BlogHeader>
                    <BlogText>
                        A rebuild doesn&apos;t make sense when the platform is the only problem and the structure still
                        fits the business. That&apos;s a migration, and it costs less. It also doesn&apos;t make sense
                        when your own content, positioning or approvals aren&apos;t ready, because those stall any build.
                    </BlogText>
                    <BlogList
                        items={[
                            "The platform fits and a targeted repair addresses the measured problem.",
                            "Content, positioning or operations are unresolved and will stall any build.",
                            "There is no budget or named team to maintain the new website and its connected tools.",
                            "Expected value does not justify cost and migration risk.",
                            "A redesign or isolated integration change meets the requirement.",
                            "You are heading into your busiest trading period. Launch risk is concentrated in the first days after a cutover, and that is the worst week to spend on it.",
                            "Nobody internally has the capacity to supply content, feedback and approvals on the project timeline. Rebuilds need more of this than migrations, because the team is deciding structure and design, not carrying them across.",
                        ]}
                    />

                    <BlogHeader id="pandacodegen-pricing">How we price a rebuild</BlogHeader>
                    <BlogText>
                        Our price is fixed in writing before we start. Website projects are paid 30 percent when we start and 70 percent on delivery. Larger booking and portal projects are paid 30, 40 and 30 percent.
                    </BlogText>
                    <BlogText>
                        If we fail to deliver the signed scope, we refund 100 percent of the fees paid under
                        it. The code, domain and hosting are yours once you&apos;ve paid in full. Starter includes 15 days of free support
                        after launch, and Growth and Scale include 30. Hosting and other bills start at launch, so check{" "}
                        <Link href="/blog/website-monthly-running-cost" className={linkClass}>what you&apos;ll pay each month once the site is live</Link>. Work beyond the standard tiers is scoped through
                        our <Link href="/services/custom-engineering" className={linkClass}>custom engineering service</Link>.
                    </BlogText>
                    <InsightBox variant="info" label="What to ask for before you trust an outcome claim">
                        When comparing quotes, ask which site each result came from, when the team measured it, how they ran the test and whether the client agreed to share it. Browse our <Link href="/work" className={linkClass}>project examples</Link> and tell us which result matters to you. We’ll set out how to check it on your site before you sign.
                    </InsightBox>

                    <section className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-3 text-2xl font-bold text-charcoal">Want a second opinion on your rebuild scope?</h2>
                        <p className="mb-5 leading-relaxed text-stone-700">
                            Send us your current site and what you&apos;re trying to fix. We&apos;ll tell you whether it
                            needs a rebuild, a migration or a redesign, and what scope to ask for, whether or not you
                            hire us.
                        </p>
                        <QuoteModalButton cta="website_rebuild_cost_plan" className="inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3 font-bold text-white hover:bg-stone-800">
                            Get a second opinion <ArrowRight className="h-4 w-4" />
                        </QuoteModalButton>
                    </section>

                    {postFAQs.length > 0 && (
                        <>
                            <BlogFaq faqs={postFAQs} heading="Frequently asked questions" id="faq" />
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
                        <h2 className="mb-3 font-serif text-3xl">Get a rebuild decision and migration plan</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            We will separate repair, redesign, migration and rebuild options, then scope the smallest
                            option that satisfies the accepted requirements.
                        </p>
                        <QuoteModalButton cta="website_rebuild_cost_plan" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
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
