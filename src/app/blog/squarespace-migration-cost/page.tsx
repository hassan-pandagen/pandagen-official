import { asOf } from "@/data/spec-facts";
import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Boxes, FileInput, ReceiptText, SearchCheck } from "@/components/ui/EditorialIcons";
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
const QuoteModalButton = dynamicImport(() => import("@/components/ui/QuoteModalButton"));

const postId = "squarespace-migration-cost";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "Squarespace Migration Cost 2026: What Leaving Costs";
// TITLE PILOT (4 Oct 2026). The <title>, og:title and twitter:title below are a
// test page in the 3-page title pilot logged in
// docs/research/seo-skill-pack-audit-2026-10-04/TITLE_PILOT.md. The headline in
// the JSON-LD and blog.ts keep the old title on purpose: only the search title is
// under test. Once the redesign deploys, leave this title, the description and
// the body alone until the 28-day read. To revert, restore the old title from
// the ledger.
const pilotTitle = "Squarespace Migration Cost in 2026: Our Prices, From $1,500";
const description =
    "What it costs to move off Squarespace: price it from a full inventory of URLs, content, commerce, scheduling, members, forms, integrations and SEO.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title: pilotTitle,
    description,
    alternates: { canonical: `/blog/${postId}` },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "Squarespace migration cost",
        "migrate from Squarespace",
        "Squarespace to Next.js",
        "Squarespace redesign cost",
        "Squarespace SEO migration",
    ],
    openGraph: {
        title: pilotTitle,
        description,
        type: "article",
        publishedTime: "2026-04-09",
        modifiedTime: "2026-12-28T00:00:00-05:00",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/squarespace-migration-cost")],
    },
    twitter: { card: "summary_large_image", title: pilotTitle, description },
};

const sources = [
    
    {
        name: "Squarespace: exporting your site",
        url: "https://support.squarespace.com/hc/en-us/articles/206566687-Export-your-site-content",
    },
    {
        name: "Squarespace: URL mappings",
        url: "https://support.squarespace.com/hc/en-us/articles/205815308-URL-mappings",
    },
    {
        name: "Squarespace: transaction and processing fees",
        url: "https://support.squarespace.com/hc/en-us/articles/27853679334157-Transaction-fees-and-payment-processing-rates",
    },
    {
        name: "Squarespace: domain transfer pricing and billing",
        url: "https://support.squarespace.com/hc/en-us/articles/34134026801549-Domain-transfer-pricing-and-billing",
    },
    {
        name: "Squarespace: transfer a domain",
        url: "https://domains.squarespace.com/transfer-a-domain",
    },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            image: ogImageUrlForPath("/blog/squarespace-migration-cost"),
            description,
            datePublished: "2026-04-09",
            dateModified: "2026-12-28T00:00:00-05:00",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["Squarespace", "Website migration", "Technical SEO", "Content management systems"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Squarespace migration",
            inLanguage: "en-US",
            about: [
                { "@type": "Thing", name: "Squarespace", sameAs: ["https://en.wikipedia.org/wiki/Squarespace"] },
                { "@type": "Thing", name: "Search engine optimization", sameAs: ["https://en.wikipedia.org/wiki/Search_engine_optimization"] },
                { "@type": "Thing", name: "Website builder", sameAs: ["https://en.wikipedia.org/wiki/Website_builder"] },
            ],
            wordCount: 2227,
            timeRequired: "PT11M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: sources.map((source) => ({ "@type": "CreativeWork", ...source })),
        },
        {
            "@type": "WebPage",
            name: title,
            "@id": "https://www.pandacodegen.com/blog/squarespace-migration-cost#webpage",
            url: "https://www.pandacodegen.com/blog/squarespace-migration-cost",
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            breadcrumb: { "@id": "https://www.pandacodegen.com/blog/squarespace-migration-cost#breadcrumb" },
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

const inlineLinkClass =
    "font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac";

export default function SquarespaceMigrationCostPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/squarespace-migration-cost#breadcrumb"} items={postCrumbs(postId, "Squarespace migration cost")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Squarespace migration</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            How much does it cost to <span className="italic text-cognac">migrate from Squarespace?</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            Our prices start at $1,500 for up to 7 pages, $3,500 for 8 to 20 pages, and $5,000 for
                            larger sites and stores with more than 500 products, fixed in writing before we start. A store
                            of up to 50 products can start at $1,500, and a small blog doesn&apos;t add to the price.
                            What can raise it is what Squarespace won&apos;t export: store,
                            portfolio, album and index pages aren&apos;t in its export file, and product images
                            don&apos;t come with the product CSV, so those parts are rebuilt by hand. When you
                            compare quotes, look at what kinds of pages you have as well as how many.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Squarespace export rules checked {asOf("squarespace-export-scope")}; pricing and terms checked December 28, 2026.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="squarespace-migration-cost" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="squarespace-migration-cost" published="2026-04-09" readTime="11 min read" />

                    <div className="my-8 grid gap-4 sm:grid-cols-4">
                        {[
                            { icon: FileInput, title: "Inventory", body: "URLs, content, assets, accounts and integrations." },
                            { icon: Boxes, title: "Rebuild", body: "Templates, CMS, features, data and responsive states." },
                            { icon: SearchCheck, title: "Preserve", body: "SEO signals, redirects, analytics and consent." },
                            { icon: ReceiptText, title: "Operate", body: "Hosting, vendors, support, maintenance and change." },
                        ].map(({ icon: Icon, title: cardTitle, body }) => (
                            <div key={cardTitle} className="rounded-xl border border-stone-200 bg-stone-50 p-5">
                                <Icon className="mb-3 h-11 w-11 text-cognac" />
                                <p className="mb-2 font-bold text-charcoal">{cardTitle}</p>
                                <p className="text-sm leading-relaxed text-stone-600">{body}</p>
                            </div>
                        ))}
                    </div>

                    <BlogHeader>What Squarespace lets you export</BlogHeader>
                    <BlogText>
                        Squarespace exports certain content to a WordPress-format XML file, not a complete portable
                        copy of the site. Its current guidance lists layout pages, one blog and selected blocks as
                        exportable while excluding store pages, portfolio and other page types, product and video
                        blocks, drafts, style settings and custom CSS.
                    </BlogText>
                    <BlogList
                        items={[
                            "Crawl every public URL and retain status, canonical, metadata, headings and structured data.",
                            "Inventory unlinked, draft, gated and localized content through authorized account access.",
                            "Export the available XML and independently capture excluded pages, products, media and settings.",
                            "Write down what depends on forms, past submissions, newsletters, members, scheduling, the store and payments.",
                            "Confirm who owns the domain, the DNS, email, analytics, ad accounts and every third-party login.",
                        ]}
                    />
                    <InsightBox variant="warning" label="Export limitation">
                        Do not quote a migration from the XML file alone. The export is useful evidence, but it is not
                        a complete backup or a one-click import into a custom stack.
                    </InsightBox>
                    <BlogText>
                        The same inventory-before-price sequence applies on every builder. Our{" "}
                        <Link href="/blog/website-migration-cost-2026" className={inlineLinkClass}>website migration cost guide</Link>{" "}
                        runs it across platforms, and{" "}
                        <Link href="/blog/squarespace-vs-custom-website" className={inlineLinkClass}>Squarespace compared with a custom website</Link>{" "}
                        covers the requirements that decide whether to move at all.
                    </BlogText>

                    <BlogHeader>What sets the price of a Squarespace migration</BlogHeader>
                    <BlogText>
                        Five things set the price. For each one, the right-hand column shows what a quote should be based on, so you can tell a priced scope from a guess.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: What sets the price of a Squarespace migration">
                        <table className="w-full min-w-[780px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Scope driver</th><th className="p-4">Questions</th><th className="p-4">Evidence</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">Templates</th><td className="p-4">How many genuinely different page and component systems?</td><td className="p-4">Annotated route and component inventory</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Content</th><td className="p-4">How much can be transformed versus manually rebuilt?</td><td className="p-4">Field map, sample and exception count</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Features</th><td className="p-4">Which forms, search, scheduling, members or commerce flows must remain?</td><td className="p-4">Accepted requirements and workflow tests</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Integrations</th><td className="p-4">Which APIs, webhooks, tags and external systems are involved?</td><td className="p-4">Data-flow and responsibility map</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Quality</th><td className="p-4">What accessibility, performance, SEO and browser conditions apply?</td><td className="p-4">Acceptance matrix and test profile</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        The tiers above and what each includes are listed on our{" "}
                        <Link href="/pricing" className={inlineLinkClass}>pricing page</Link>, and{" "}
                        <Link href="/blog/how-much-does-a-website-cost" className={inlineLinkClass}>what a website costs to build</Link>{" "}
                        applies the same scope drivers outside a migration.
                    </BlogText>

                    <BlogQuote>
                        Count your pages first. Then ask what kind of pages they are, because that&apos;s what raises the price.
                    </BlogQuote>

                    <BlogHeader>What makes a Squarespace migration cost more</BlogHeader>
                    <BlogText>
                        Two sites with the same page count can be very different projects. These are the drivers that
                        move a Squarespace migration up a tier, and each one should appear in the inventory before a
                        number is discussed.
                    </BlogText>
                    <BlogList
                        items={[
                            "Commerce data. Products, variants, images, inventory, discounts, tax and shipping rules each need a field map and a parity check, and customer or order history brings its own retention and privacy decisions.",
                            "Platform-native features. Squarespace Scheduling, member areas, native forms, email campaigns and portfolio pages have no direct equivalent in a custom stack, so each is a retain, replace or retire decision before it is a build task.",
                            "Design intent. Replicating the current design is a different scope from improving it during the move, and the contract should say which one it is buying.",
                            "Redirect history. A site that has already moved once can carry redirect chains and legacy URLs, so audit what is actually indexed rather than trusting the current sitemap alone.",
                        ]}
                    />
                    <BlogText>
                        A small blog isn&apos;t on that list. Squarespace&apos;s export carries one blog with its posts, so
                        it doesn&apos;t add to our price. We still check each post after the move and redirect it if its
                        address changes, so a blog with hundreds of posts gets its own price. If you&apos;re comparing
                        quotes, ask whether the other company charges by the post.
                    </BlogText>

                    <BlogHeader>Moving to WordPress, Shopify or custom code</BlogHeader>
                    <BlogText>
                        Where you&apos;re going changes how much carries over. To <strong>WordPress</strong>, Squarespace&apos;s
                        export is already in WordPress format, so layout pages and one blog import directly, but album,
                        cover, index, portfolio and store pages don&apos;t come across (<a href="https://support.squarespace.com/hc/en-us/articles/206566687-Export-your-site-content" target="_blank" rel="noopener noreferrer" className={inlineLinkClass}>Squarespace export guide</a>).
                        To <strong>Shopify</strong>, products export to a CSV file, up to 10,000 of them, but without featured
                        images, variant images, image alt text or customer reviews, so those are re-attached by hand (<a href="https://support.squarespace.com/hc/en-us/articles/360000694948-Export-products-to-a-csv" target="_blank" rel="noopener noreferrer" className={inlineLinkClass}>product export guide</a>).
                        To <strong>custom code</strong>, there&apos;s no shortcut: Squarespace&apos;s developer APIs cover
                        commerce data such as products, orders and inventory, with no API for pages or content (<a href="https://developers.squarespace.com/commerce-apis/overview" target="_blank" rel="noopener noreferrer" className={inlineLinkClass}>Commerce APIs overview</a>),
                        so content moves through the export file plus a crawl of the live site.
                    </BlogText>

                    <BlogHeader>Should you stay on Squarespace?</BlogHeader>
                    <BlogText>
                        A renewal increase, a disappointing mobile score or a feature you cannot reach is a prompt to
                        run the numbers. On its own it is not a reason to rebuild. Staying put is the right answer more
                        often than a web studio tends to admit, and it costs nothing to test that first.
                    </BlogText>
                    <BlogList
                        items={[
                            "Stay when the site is small and stable, has no content growth planned, and the plan cost is comfortably absorbed.",
                            "Stay when organic search is not how the business wins work, because search continuity risk then buys you nothing.",
                            "Stay when whoever edits the site values the visual editor more than the control a custom stack offers.",
                            "Move when unmet requirements, portability, integration needs or cumulative platform cost justify both the transition and the ongoing responsibility it creates.",
                            "Move when the thing blocking you is built into the platform rather than a setting you can change, and when you have measured it rather than assumed it.",
                        ]}
                    />

                    <BlogHeader>Keeping your Google rankings when you leave Squarespace</BlogHeader>
                    <BlogText>
                        Six controls protect search visibility across a Squarespace migration, and the first two carry most of the weight: keep existing URLs where practical, and map every changed one to a relevant destination with a permanent redirect tested on the new host. On Squarespace that matters more than usual, because its collection prefixes (such as /blog/post-name or /shop/p/product-name) are built into the URLs.
                    </BlogText>
                    <BlogList
                        items={[
                            "Keep existing URLs where practical.",
                            "Map every changed URL to a relevant new destination and test permanent redirects on the new host.",
                            "Preserve or intentionally improve metadata, headings, content, canonicals and internal links.",
                            "Render crawlable content and accurate structured data.",
                            "Verify robots, sitemap and Search Console production properties.",
                            "Monitor crawl, index and query changes after launch and retain rollback criteria.",
                        ]}
                    />
                    <BlogText>
                        Google says rankings can fluctuate for a while after a move as pages are recrawled. We go through that period in more detail in{" "}
                        <Link href="/blog/will-migrating-hurt-my-seo" className={inlineLinkClass}>what a migration does to search visibility</Link>,
                        and the platform-side controls in{" "}
                        <Link href="/blog/is-squarespace-bad-for-seo" className={inlineLinkClass}>what Squarespace gives you to work with for SEO</Link>.
                    </BlogText>

                    <BlogHeader>Launch, downtime and moving your domain</BlogHeader>
                    <BlogText>
                        A parallel build can reduce disruption, but “zero downtime” is an outcome claim, not a planning
                        step. Plan the domain switch and how to restore the previous site if needed. During launch, check that pages open, forms reach your inbox, checkout works and tracking still records the agreed events. See where launch fits in the wider schedule in{" "}
                        <Link href="/blog/how-long-does-a-custom-website-take" className={inlineLinkClass}>how long a custom website takes to build</Link>.
                    </BlogText>

                    <BlogText>
                        Budget the domain move as its own line, and know the rule before someone quotes it at you as a
                        penalty. Moving a domain between registrars is free, but <strong>ICANN&apos;s transfer policy requires a one-year extension of the registration</strong>,
                        bought from whichever registrar you are moving to. Squarespace states this in its own words: <em>&quot;The transfer is free, but ICANN requires a one-year extension of your domain
                        registration, which you&apos;ll purchase through Squarespace.&quot;</em> The two things usually
                        left out of that sentence when it is repeated: <strong>it is an industry rule, not a Squarespace
                        one</strong>, so it applies in whichever direction you move and to whichever registrar you land
                        on, and <strong>you keep the time already left on your registration, added on top of the extra
                        year</strong>. So it is a year brought forward, not a year lost. Squarespace also notes that
                        regular rather than promotional rates apply.
                    </BlogText>

                    {/* 8 Oct 2026: this paragraph used to say the "$20 to $70" range appeared only in AI
                        answers and forum threads. Squarespace's own transfer page
                        (domains.squarespace.com/transfer-a-domain) now states it, so the paragraph says so. */}
                    <BlogText>
                        What we deliberately do not publish is a dollar figure. Squarespace&apos;s help article on
                        transfer pricing says only that the cost depends on the TLD and sends you to a live lookup. Its
                        domain transfer page does give a range, $20 to $70 USD depending on the TLD, but that is what
                        Squarespace charges when a domain moves in. When you leave, the extra year is bought from the
                        registrar you&apos;re moving to, at its price. <strong>Price your own TLD at the registrar you are moving to, on the day you move.</strong> A
                        .com and a .io are not the same line item, and a range copied from a summary is not a quote.
                    </BlogText>

                    <BlogHeader>Running costs before and after the move</BlogHeader>
                    <BlogText>
                        Squarespace plan families and features can differ by account and region, so read your own account rather than a published summary. Transaction and
                        processing fees also vary by plan, product type, payment method and country. Use the account&apos;s
                        current subscriptions and invoices. For the target stack, include hosting, CMS, email, database,
                        search, monitoring, security, backups and maintenance.
                    </BlogText>

                    <BlogHeader>What our quote includes</BlogHeader>
                    <BlogText>
                        Your written quote is the contract. This is where it usually starts, and anything not written down isn&apos;t included.
                    </BlogText>
                    <BlogList
                        items={[
                            "A common payment option is 30 percent at onboarding and 70 percent at the delivery milestone, and another written schedule may be agreed.",
                                                        "If we fail to deliver the signed scope, we refund 100% of the fees paid for it and start the refund within 4 to 5 business days.",
                            "Starter comes with 15 calendar days of free support from the day the site goes live, and Growth and Scale come with 30.",
                            "Minor accepted fixes can be included; new or expanded scope follows written change control and agreed pricing.",
                        ]}
                    />

                    <BlogHeader>Speed targets in our contract</BlogHeader>
                    <BlogText>
                        Where contracted, PandaCodeGen targets a 90-plus <Link href="/blog/how-to-achieve-100-pagespeed" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Lighthouse</Link> score for agreed representative
                        pages under recorded mobile and desktop profiles, using three consecutive tests per page and
                        profile. The scope must record the environment and remedy. This is not a permanent guarantee for
                        every route, visitor, consent state or future third-party change.
                    </BlogText>
                    <BlogText>
                        <Link href="/blog/core-web-vitals-explained" className={inlineLinkClass}>Core Web Vitals explained</Link>{" "}
                        covers what those profiles record. Before accepting speed as the reason to move, work through{" "}
                        <Link href="/blog/squarespace-too-slow" className={inlineLinkClass}>our diagnostic sequence for a slow Squarespace site</Link>{" "}
                        and the general{" "}
                        <Link href="/blog/how-to-speed-up-your-website" className={inlineLinkClass}>method for speeding up a website</Link>.
                    </BlogText>

                    <BlogHeader>Who owns the site afterwards</BlogHeader>
                    <BlogText>
                        Client content and data remain the client&apos;s. Rights in fully paid custom deliverables,
                        PandaCodeGen&apos;s reusable and pre-existing tools, and third-party components are defined in the
                        accepted terms. Domain, hosting, repository and business accounts can be placed under client
                        control as agreed, avoiding unnecessary agency lock-in. What that distinction means day to day is
                        the subject of{" "}
                        <Link href="/blog/do-you-own-your-website" className={inlineLinkClass}>do you actually own your website</Link>.
                    </BlogText>

                    <BlogHeader>Comparing the cost of staying with the cost of moving</BlogHeader>
                    <BlogText>
                        There is no universal second-year payback, so what you build is a scenario with visible inputs rather than a promise with a number on it. Six inputs go in, and two of them are the ones people leave out: internal time, and a risk range for schedule, data, SEO, integrations and adoption. Report measured post-launch benefits without assuming causation.
                    </BlogText>
                    <BlogList
                        items={[
                            "Current Squarespace subscriptions, add-ons, processing and internal administration.",
                            "Migration and one-time transition work.",
                            "Target providers, maintenance, monitoring and support.",
                            "Internal content, merchandising, training and engineering time.",
                            "Risk ranges for schedule, data, SEO, integrations and adoption.",
                            "Measured benefits after launch, reported without assuming causation.",
                        ]}
                    />
                    <BlogText>
                        For a sense of what a completed scope contains, see{" "}
                        <Link href="/work" className={inlineLinkClass}>our project work</Link>{" "}
                        and the{" "}
                        <Link href="/work/mycustompatches" className={inlineLinkClass}>MyCustomPatches case study</Link>.
                        The delivery side of a move is described on our{" "}
                        <Link href="/services/squarespace" className={inlineLinkClass}>Squarespace migration service page</Link>.
                    </BlogText>

                    <BlogHeader>Questions to ask before you sign</BlogHeader>
                    <BlogText>
                        Two quotes are only comparable once both providers have priced the same inventory. Normalize the scope first, then compare the numbers: a higher quote often describes more of the work rather than more margin, and a lower one frequently has not found the work yet. Six questions expose the difference.
                    </BlogText>
                    <BlogList
                        items={[
                            "What is in scope, deliverable by deliverable? If redirect mapping, metadata migration, analytics and Search Console handover are not written down, treat them as excluded.",
                            "Which parts of the current site cannot be exported, and how will each of those be recreated?",
                            "What performance target is in the contract, on which named pages, under which profiles, and what is the remedy if it is missed?",
                            "Who holds the domain, repository, hosting and business accounts on the day after launch?",
                            "What is the change-control process, and how is additional scope priced once work has started?",
                            "Who monitors crawl, index and error behavior after launch, for how long, and what triggers a rollback?",
                        ]}
                    />

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <ReceiptText className="mb-4 h-11 w-11 text-amber-300" />
                        <h2 className="mb-3 text-3xl font-bold">Tell us what you have</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            We will inventory the current Squarespace site, identify export gaps, map SEO and feature
                            requirements, and give you a scope-specific plan and quote.
                        </p>
                        <QuoteModalButton cta="squarespace_cost_migration_plan" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
                            Ask us about your site <ArrowRight className="h-4 w-4" />
                        </QuoteModalButton>
                    </section>

                    <BlogHeader>Primary sources</BlogHeader>
                    <ul className="mb-12 space-y-3 text-sm text-stone-600">
                        {sources.map((source) => (
                            <li key={source.url}>
                                <a href={source.url} target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>
                                    {source.name}
                                </a>
                            </li>
                        ))}
                    </ul>

                    {postFAQs.length > 0 && <BlogFaq faqs={postFAQs} heading="Frequently asked questions" id="faq" />}
                    <TopicUpLink postId={postId} />

                    <RelatedPosts currentPostId={postId} />
                </article>
            </main>
        </>
    );
}
