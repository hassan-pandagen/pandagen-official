import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight, Archive, CalendarClock, ClipboardCheck, Workflow } from "lucide-react";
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
const QuoteModalButton = dynamicImport(() => import("@/components/ui/QuoteModalButton"));

const postId = "shopify-stocky-sunset-date-2026";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "Shopify Stocky Sunset: What to Do Now It Has Shut Down";
const description =
    "Stocky stopped on August 31, 2026, and Shopify's 90-day read-only minimum passed on November 29. Export now if Stocky still opens, then rebuild in Shopify inventory.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "Shopify Stocky sunset 2026",
        "Stocky discontinued",
        "Stocky migration",
        "Shopify inventory management",
        "Stocky export",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-04-25",
        modifiedTime: "2026-12-05",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/shopify-stocky-sunset-date-2026")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    {
        name: "Shopify: migrating from Stocky",
        url: "https://help.shopify.com/en/manual/inventory-and-locations/transitioning-from-stocky",
    },
    {
        name: "Shopify: Stocky overview",
        url: "https://help.shopify.com/en/manual/sell-in-person/shopify-pos/inventory-management/stocky",
    },
    {
        name: "Shopify: Stocky stocktakes and CSV exports",
        url: "https://help.shopify.com/en/manual/sell-in-person/shopify-pos/inventory-management/stocky/inventory-management/stocktakes",
    },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            image: ogImageUrlForPath("/blog/shopify-stocky-sunset-date-2026"),
            description,
            datePublished: "2026-04-25",
            dateModified: "2026-12-05",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["Shopify", "Shopify themes", "Ecommerce performance", "Core Web Vitals", "Next.js"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Shopify operations",
            inLanguage: "en-US",
            about: [
                { "@type": "Thing", name: "Shopify", sameAs: ["https://en.wikipedia.org/wiki/Shopify"] },
                { "@type": "Thing", name: "Ecommerce", sameAs: ["https://en.wikipedia.org/wiki/E-commerce"] },
                { "@type": "Thing", name: "Web performance", sameAs: ["https://en.wikipedia.org/wiki/Web_performance"] },
            ],
            wordCount: 2123,
            timeRequired: "PT10M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: sources.map((source) => ({ "@type": "CreativeWork", ...source })),
        },
        {
            "@type": "WebPage",
            name: title,
            "@id": "https://www.pandacodegen.com/blog/shopify-stocky-sunset-date-2026#webpage",
            url: "https://www.pandacodegen.com/blog/shopify-stocky-sunset-date-2026",
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            breadcrumb: { "@id": "https://www.pandacodegen.com/blog/shopify-stocky-sunset-date-2026#breadcrumb" },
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

export default function ShopifyStockySunsetPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/shopify-stocky-sunset-date-2026#breadcrumb"} items={postCrumbs(postId, "Stocky sunset")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Shopify operations</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Shopify Stocky Sunset: <span className="italic text-cognac">What to Do Now, and What to Use Instead</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            Shopify&apos;s Stocky inventory app stopped managing inventory on August 31, 2026, and it
                            can&apos;t be reinstalled. Shopify&apos;s migration page, read on December 5, 2026, still says you
                            have read-only access to export your data for at least 90 days after that date. That minimum
                            passed on November 29, and Shopify gives no end date, so if your Stocky still opens, export your
                            purchase orders and stocktakes today. Then rebuild your workflows in Shopify&apos;s built-in
                            inventory tools (transfers, purchase orders, adjustments and stock counts) or another
                            inventory app, and test the replacement before you rely on it.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Checked against Shopify&apos;s migration page and Stocky FAQ on December 5, 2026 (first
                            verified August 8, 2026).
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="shopify-stocky-sunset-date-2026" />
                      </div>
                    </header>

                    <InsightBox variant="warning" label="Where things stand on December 5, 2026">
                        Stocky stopped managing inventory on <strong>August 31, 2026</strong>, and <strong>its APIs
                        stopped the same day</strong>, so anything that called them is already failing. Shopify&apos;s
                        promised minimum of 90 days of read-only export access ran to November 29, 2026, and Shopify
                        hasn&apos;t said when that access ends. If your Stocky still opens, exporting purchase orders,
                        stocktakes and supplier details is the only urgent item on this page. If it doesn&apos;t open, or
                        you uninstalled it, contact Shopify Support now. If you already migrated, nothing here changes.
                    </InsightBox>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="shopify-stocky-sunset-date-2026" published="2026-04-25" readTime="10 min read" />

                    <section data-speakable="true" className="my-10 rounded-2xl border border-red-200 bg-red-50 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">Confirmed timeline and impact</h2>
                        <BlogList
                            items={[
                                "Stocky was delisted from the Shopify App Store on February 2, 2026. No new installs and no re-installs, so if you remove it from a store you cannot put it back. Check Shopify's own transition documentation for the current status rather than relying on a date reported second-hand.",
                                "Stocky ships with Shopify POS Pro rather than as a separate purchase, which is why many merchants have it running without having chosen it.",
                                "Stocky inventory management stopped on August 31, 2026.",
                                "Shopify says read-only access remains for at least 90 days after the date, for exporting your data. That minimum passed on November 29, 2026, and no end date has been given.",
                                "Historical purchase orders and stocktakes do not move into Shopify automatically.",
                                "Stocky APIs stopped working on August 31, 2026, so anything connected to them has to move to Shopify's inventory APIs. Shopify's new physical inventory APIs are in developer preview.",
                            ]}
                        />
                    </section>

                    {/* 5 Dec 2026: new section, Shopify's own wording read today (migration page and Stocky FAQ). */}
                    <BlogHeader id="what-shopify-says-now">What Shopify says now (read December 5, 2026)</BlogHeader>
                    <BlogList
                        items={[
                            "On the end date and export window: \u201cAs of August 31, 2026, you can no longer use the Stocky app to manage inventory. You\u2019ll have read-only access to export your data for at least 90 days after that date.\u201d No end date is given.",
                            "On reinstalling: Stocky was delisted from the Shopify App Store on February 2, 2026, and Shopify says you can\u2019t reinstall it.",
                            "If you uninstalled it: Shopify\u2019s Stocky FAQ says to contact its Support team as soon as possible, and warns that data might not be retrievable.",
                            "What replaces it: in the Shopify admin you move inventory between locations with transfers, track and receive purchase orders from suppliers, adjust quantities, run stock counts and report on inventory history. Shopify POS covers in-store inventory work.",
                        ]}
                    />
                    <BlogText>
                        Read both pages yourself before acting: 
                        <a href="https://help.shopify.com/en/manual/inventory-and-locations/transitioning-from-stocky" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Shopify&apos;s migration page</a>{" "}
                        and{" "}
                        <a href="https://help.shopify.com/en/manual/sell-in-person/shopify-pos/inventory-management/stocky/faq" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">the Stocky FAQ</a>.
                    </BlogText>

                    <section data-speakable="true" className="my-10 rounded-2xl border border-stone-200 bg-stone-50 p-7">
                        <h2 className="mb-3 text-xl font-bold text-charcoal">If you haven&apos;t finished moving off Stocky</h2>
                        <p className="mb-4 leading-relaxed text-stone-700">
                            The full sequence below assumes you have time to map workflows and trial a replacement. If
                            you do not, order the work by what can still be <strong>permanently lost</strong> rather
                            than by what feels most urgent.
                        </p>
                        <ol className="mb-4 list-decimal space-y-2 pl-5 text-stone-700">
                            <li>
                                <strong>Supplier records first.</strong> Shopify&apos;s own transition guidance states
                                suppliers cannot be exported from Stocky. Everything else has a file format; this does
                                not. Copy supplier names, contacts, terms, lead times and per-supplier costs out by
                                hand into a spreadsheet today, from Stocky if it still opens or from your supplier
                                emails and invoices if it doesn&apos;t.
                            </li>
                            <li>
                                <strong>Reconcile purchase orders that were open on August 31.</strong> Stocky
                                can&apos;t receive them any more, so record what actually arrived and recreate anything
                                still outstanding as a purchase order in the Shopify admin.
                            </li>
                            <li>
                                <strong>Export purchase order history and stocktakes.</strong> These do not move into
                                Shopify automatically, and read-only access is a window rather than a permanent
                                archive.
                            </li>
                            <li>
                                <strong>List anything that called the Stocky API.</strong> Those integrations stopped
                                on August 31 rather than degrading, so each one needs an owner and a replacement now.
                            </li>
                        </ol>
                        <p className="leading-relaxed text-stone-700">
                            Choosing the replacement is the one step that is safe to do afterwards. Inventory tooling
                            can be swapped again later; supplier history you did not copy out is gone.
                        </p>
                    </section>

                    <div className="my-8 grid gap-4 sm:grid-cols-4">
                        {[
                            { icon: Archive, title: "Preserve", body: "Exports, source definitions, dates and retention." },
                            { icon: Workflow, title: "Map", body: "Every Stocky task, role, input and output." },
                            { icon: ClipboardCheck, title: "Test", body: "Native, vendor or custom workflow acceptance." },
                            { icon: CalendarClock, title: "Cut over", body: "Training, freeze, launch, support and rollback." },
                        ].map(({ icon: Icon, title: cardTitle, body }) => (
                            <div key={cardTitle} className="rounded-xl border border-stone-200 bg-stone-50 p-5">
                                <Icon className="mb-3 h-5 w-5 text-cognac" />
                                <h3 className="mb-2 font-bold text-charcoal">{cardTitle}</h3>
                                <p className="text-sm leading-relaxed text-stone-600">{body}</p>
                            </div>
                        ))}
                    </div>

                    <BlogHeader id="sequence">What to do first, and what can wait</BlogHeader>
                    <BlogText>
                        The seven steps below are ordered deliberately, and <strong>three of them got harder after
                        August 31, 2026 and become impossible once read-only access ends</strong>, and Shopify&apos;s 90-day minimum for that access passed on November 29. If you are still migrating, the
                        order matters more than the completeness: do the irreversible things now, compress the
                        reversible ones, and run the later steps on the replacement rather than alongside Stocky. Nothing below asks you to have chosen a replacement first. If the sunset
                        has also opened a wider platform question, that is covered separately in{" "}
                        <Link href="/blog/shopify-vs-custom-website" className="text-cognac hover:underline font-medium">Shopify compared with a custom storefront</Link>{" "}
                        and{" "}
                        <Link href="/blog/what-is-headless-commerce" className="text-cognac hover:underline font-medium">what headless commerce means</Link>.
                    </BlogText>
                    <BlogList
                        items={[
                            "Irreversible, do now: export everything (step 2). Purchase order history, supplier records, landed cost inputs and stocktakes do not migrate to Shopify automatically, and the APIs stopped on August 31, 2026. Anything you have not exported depends on read-only access that Shopify hasn't promised beyond November 29.",
                            "Irreversible, do now: do not uninstall Stocky first (step 1). Uninstalling before exporting removes the access you need to preserve the data, and Shopify says Stocky cannot be reinstalled.",
                            "Irreversible, do now: settle what you keep from read-only access (step 7). Shopify promised at least 90 days after August 31, a minimum that passed on November 29, 2026, so treat anything you have not exported as at risk today.",
                            "Was time-boxed to before 31 August 2026: mapping the workflows (step 3) against a running Stocky meant comparing observed behavior rather than memory. After the shutdown this one is reconstruction, so lean on read-only exports and on whatever downstream systems received the data.",
                            "Reversible: choosing the replacement (step 4). The right answer depends on the workflow map, so make it after the exports and the map, not before.",
                            "Still open: acceptance testing, cutover rehearsal and rollback (steps 5 and 6). These now run on the replacement rather than in parallel with Stocky, which is slower but not blocked.",
                        ]}
                    />
                    <InsightBox variant="warning" label="The ordering mistake that costs the most">
                        The common failure is selecting a replacement app in week one, migrating into it, and only then
                        discovering which Stocky workflows it cannot reproduce, while the read-only export window keeps
                        narrowing and the original app may already be uninstalled. Export first, map second, choose
                        third.
                    </InsightBox>

                    <BlogHeader>Why you should not uninstall Shopify Stocky yet</BlogHeader>
                    <BlogText>
                        Shopify advises merchants to avoid uninstalling Stocky unless Shopify Support explicitly directs
                        it or the app is no longer required. Stocky cannot be reinstalled from the App Store, and data
                        might not be recoverable after uninstalling. Preserve the existing environment while you export
                        and validate the replacement. Keeping your own copy of operational data is the same ownership
                        question set out in{" "}
                        <Link href="/blog/do-you-own-your-website" className="text-cognac hover:underline font-medium">who owns your website and its data</Link>.
                    </BlogText>

                    <BlogHeader>What Stocky data can you still export?</BlogHeader>
                    <BlogText>
                        Shopify says historical purchase orders and stocktakes will not automatically move to Shopify.
                        Export them through Stocky&apos;s built-in reports if your read-only access still works. Suppliers cannot be
                        exported from Stocky, so build and validate a separate supplier register from the records
                        available to your business. Where a business wants its own view of that data afterwards, the{" "}
                        <Link href="/work/enterprise-ops" className="text-cognac hover:underline font-medium">operations dashboards we build</Link>{" "}
                        show one approach.
                    </BlogText>
                    <BlogList
                        items={[
                            "Purchase orders and their status, line items, dates and costs.",
                            "Any stocktake or stock-adjustment record you need for running the shop, for finance, for tax, or for an audit.",
                            "Supplier names and contacts, the terms you agreed, lead times, currencies, and which products came from whom.",
                            "Inventory, SKU, barcode, location and cost references needed to reconcile the transition.",
                            "User, permission and process documentation for current Stocky work.",
                            "Copies of integration configuration, scheduled exports and downstream mappings.",
                        ]}
                    />
                    <InsightBox variant="warning" label="Validate the archive">
                        An export is not complete merely because a file downloaded. Record the report name, filters,
                        timezone, currency, row count, date, owner and checksum where appropriate. Open the file, sample
                        records against Stocky and test that authorized users can retrieve it from the approved archive.
                    </InsightBox>

                    <BlogHeader id="what-stops">What stopped working</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            This is the audit to run first, because it decides how much of the rest applies to you.
                            Stocky carried a set of operations that Shopify&apos;s native inventory tools do not
                            reproduce one for one, and the gap is where your replacement budget goes. Check each of
                            these against how your team actually orders stock, rather than against the feature list.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Demand forecasting and suggested reorder quantities driven by sales velocity.",
                            "Purchase order creation, approval and receiving against those forecasts.",
                            "Supplier records: contacts, terms, lead times and per-supplier cost history.",
                            "Landed-cost calculation, which is what makes SKU-level margin real rather than estimated.",
                            "Minimum and maximum reorder thresholds and the alerts built on them.",
                            "Stocktakes, transfers and the barcode workflows used inside them.",
                            "Multi-location coordination where stock moves between warehouses or stores.",
                        ]}
                    />
                    <BlogText>
                        Two consequences are worth naming because they surface weeks after the shutdown. Without
                        Stocky&apos;s landed-cost calculation, per-SKU margin becomes an estimate, which changes pricing and
                        cash-flow forecasting rather than just reporting. And <strong>the supplier export is the line
                        that scales with your business</strong>: twenty suppliers is an afternoon, two hundred is work
                        that has to be scheduled, and without Stocky it has to be rebuilt from emails and invoices. Count
                        yours before you plan the week. Confirm each item against{" "}
                        <a href="https://help.shopify.com/en/manual/inventory-and-locations/transitioning-from-stocky" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline font-medium">Shopify&apos;s own transition documentation</a>{" "}
                        rather than this list, because Shopify is the authority on what it is replacing.
                    </BlogText>

                    <BlogHeader>What changes when you replace Shopify Stocky?</BlogHeader>
                    <BlogText>
                        This was easiest while Stocky was still running. Now that it has stopped, reconstruct each workflow from read-only access if it still works, and from whatever downstream systems received the data. The middle column is Shopify's own guidance for each workflow, not our assessment of it. The right-hand column is what you have to prove works for your operation before accepting the replacement.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[800px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Workflow</th><th className="p-4">Current Shopify guidance</th><th className="p-4">Acceptance question</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><td className="p-4 font-bold">Purchase orders</td><td className="p-4">Shopify admin can create and manage them, with documented feature differences</td><td className="p-4">Do approvals, receiving and supplier communication still work?</td></tr>
                                <tr><td className="p-4 font-bold">Transfers</td><td className="p-4">Inbound and outbound transfers move to Shopify workflows</td><td className="p-4">Can each location initiate, receive and reconcile correctly?</td></tr>
                                <tr><td className="p-4 font-bold">Counts</td><td className="p-4">Shopify describes inventory stock counts in the admin for full stocktakes, plus POS Quick count for spot checks of up to 1,000 items</td><td className="p-4">Are barcode, partial count and audit requirements met?</td></tr>
                                <tr><td className="p-4 font-bold">Forecasting</td><td className="p-4">Shopify documents inventory insights and Sidekick-assisted planning</td><td className="p-4">Are the method, access and review controls acceptable?</td></tr>
                                <tr><td className="p-4 font-bold">Reporting</td><td className="p-4">Some Stocky reports differ or have no direct native equivalent</td><td className="p-4">Which decision or compliance output must be recreated?</td></tr>
                                <tr><td className="p-4 font-bold">Integrations</td><td className="p-4">Stocky APIs stopped on August 31, 2026</td><td className="p-4">What supported interface replaces every read and write?</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader>Which Stocky replacement fits your workflow?</BlogHeader>
                    <BlogText>
                        There is no universal replacement price or best option. Obtain current vendor terms and a comparable scope, then include configuration, migration, integration, training, support, security, maintenance and exit in the decision. The four routes below are gated on requirements you have tested, not on which product looks closest.
                    </BlogText>
                    <BlogList
                        items={[
                            "Use Shopify's native inventory tools when tested workflows meet the operational and reporting requirements.",
                            "Evaluate a third-party inventory product when it meets defined gaps at acceptable total cost, security and exit risk.",
                            "Build a scoped custom extension when the requirement is differentiated, stable and supportable.",
                            "Use a hybrid only when ownership and system-of-record boundaries are explicit.",
                        ]}
                    />
                    <BlogText>
                        There is no universal replacement price or best option. Obtain current vendor terms and a
                        comparable scope. Include configuration, migration, integration, training, support, security,
                        maintenance and exit in the decision. The build-or-buy comparison itself is set out in our{" "}
                        <Link href="/blog/build-vs-buy-software-2026-cost-comparison" className="text-cognac hover:underline font-medium">build versus buy worksheet</Link>,{" "}
                        <Link href="/blog/shopify-app-costs-real-monthly-bill" className="text-cognac hover:underline font-medium">a review of recurring Shopify app charges</Link>{" "}
                        covers the subscription side, and the project side is collected in our{" "}
                        <Link href="/blog/website-migration-cost-2026" className="text-cognac hover:underline font-medium">migration cost breakdown</Link>.
                    </BlogText>

                    <BlogHeader>How to test a Stocky replacement before cutover</BlogHeader>
                    <BlogText>
                        This is where a mapped workflow becomes evidence. Seven tests, and the ones people skip are the awkward ones: a partial receipt, a count run on the actual devices and roles used in stores, and every integration that previously called a Stocky API. This step can still run after the sunset date, slower but not blocked.
                    </BlogText>
                    <BlogList
                        items={[
                            "Create, approve, receive, partially receive and close a test purchase order.",
                            "Transfer inventory between representative locations and reconcile quantities.",
                            "Run a count or adjustment with the devices and roles used in stores.",
                            "Test low-stock, replenishment, forecasting and exception handling.",
                            "Reproduce required supplier, finance and operational reports.",
                            "Verify permissions, audit history, exports, backups and recovery.",
                            "Exercise every integration that previously called a Stocky API.",
                        ]}
                    />

                    <BlogHeader>How to migrate from Stocky without losing stock data</BlogHeader>
                    <BlogText>
                        Inventory truth is the thing you are protecting, so name the system of record and the freeze window for each field before anything moves. Six steps cover it. In the fifth, &ldquo;Stocky access&rdquo; now means read-only access, which Shopify promised for at least 90 days after August 31, a minimum that passed on November 29, 2026.
                    </BlogText>
                    <BlogList
                        items={[
                            "Name the system of record and freeze window for each inventory field.",
                            "Reconcile quantities, open purchase orders, transfers and locations at the agreed cutoff.",
                            "Publish role-based instructions and train every affected team.",
                            "Set go or no-go criteria, escalation contacts and a support window.",
                            "Keep the validated archive, and don't uninstall Stocky while read-only access still works, until the owner signs off.",
                            "Monitor discrepancies and integrations daily through the stabilization period.",
                        ]}
                    />

                    <BlogHeader>How long will Shopify keep Stocky read-only?</BlogHeader>
                    <BlogText>
                        Shopify hasn&apos;t said how long it will keep Stocky read-only. Its migration page, read on December 5, 2026, still says read-only
                        export access lasts &ldquo;at least 90 days&rdquo; after August 31, a minimum that passed on
                        November 29, 2026. If your Stocky still opens, export and check the files today. If it
                        doesn&apos;t, or you uninstalled it, contact Shopify Support: its Stocky FAQ says data might not be
                        retrievable.
                    </BlogText>
                    <BlogText>
                        We scope transitions of this kind as part of{" "}
                        <Link href="/services/ecommerce" className="text-cognac hover:underline font-medium">e-commerce development</Link>{" "}
                        and{" "}
                        <Link href="/services/custom-engineering" className="text-cognac hover:underline font-medium">custom engineering</Link>, with
                        project tiers on the{" "}
                        <Link href="/pricing" className="text-cognac hover:underline font-medium">pricing page</Link> and build examples in our{" "}
                        <Link href="/work" className="text-cognac hover:underline font-medium">client work</Link>. If storefront performance is on
                        the same roadmap, our{" "}
                        <Link href="/blog/shopify-store-speed-optimization" className="text-cognac hover:underline font-medium">Shopify store speed checklist</Link>{" "}
                        and{" "}
                        <Link href="/blog/shopify-headless" className="text-cognac hover:underline font-medium">headless Shopify guide</Link>{" "}
                        cover that track.
                    </BlogText>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <Workflow className="mb-4 h-7 w-7 text-amber-300" />
                        <h2 className="mb-3 text-3xl font-bold">Get your Stocky migration plan</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            We will inventory Stocky data, workflows and integrations, define acceptance tests and scope
                            the least disruptive native, vendor or custom transition.
                        </p>
                        <QuoteModalButton cta="stocky_migration_plan" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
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

                    {postFAQs.length > 0 && <BlogFaq faqs={postFAQs} />}
                    <TopicUpLink postId={postId} />

                    <RelatedPosts currentPostId={postId} />
                </article>
            </main>
        </>
    );
}
