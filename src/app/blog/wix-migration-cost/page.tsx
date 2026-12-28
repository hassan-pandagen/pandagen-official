import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogList, BlogQuote, BlogText, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import { asOf } from "@/data/spec-facts";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const QuoteModalButton = dynamicImport(() => import("@/components/ui/QuoteModalButton"));
const ExportLockAnimation = dynamicImport(() => import("@/components/blog/ExportLockAnimation"));

// 30 Nov 2026: rewrite. Google crawled this page on 15 Sep and chose not to index it. The old
// version carried the same tier, ownership and Lighthouse boilerplate as many other posts.
// This version keeps what only this page has: Wix's export limits, the layout-count lesson from
// a Wix magazine rebuild (client not named, owner's decision 30 Nov 2026), Wix URL patterns, and the domain-and-email exit order. Prices, page counts
// and timings are the published ones (pricing-faqs.ts, preview-faqs.ts). Wix domain and
// Workspace facts come from spec-facts.json via asOf().

const postId = "wix-migration-cost";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "Wix Migration Cost: What It Really Costs to Move Off Wix";
const description =
    "Moving off Wix starts at $1,500 for up to 7 pages. Why it's a rebuild, what Wix lets you export, how long it takes, and how to leave with your domain and email.";
const modified = "2026-12-28";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    keywords: [
        "Wix migration cost",
        "cost to move off Wix",
        "migrate Wix website",
        "can you export a Wix website",
        "Wix export limitations",
        "leave Wix keep domain and email",
        "migrate off Wix without losing SEO",
        "how long does a Wix migration take",
    ],
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-07-03",
        modifiedTime: modified,
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/wix-migration-cost")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "Wix CMS overview", url: "https://support.wix.com/en/article/cms-content-management-system-an-overview" },
    { name: "Wix product export", url: "https://support.wix.com/en/article/wix-stores-exporting-your-product-list" },
    { name: "Wix order export", url: "https://support.wix.com/en/article/exporting-orders-3126323" },
    { name: "Wix contacts export", url: "https://support.wix.com/en/article/wix-contacts-exporting-your-contacts" },
    { name: "Wix site transfer", url: "https://support.wix.com/en/article/transferring-a-premium-site-to-another-wix-account" },
    { name: "Wix: transferring your domain away from Wix", url: "https://support.wix.com/en/article/transferring-your-wix-domain-away-from-wix-2477749" },
    { name: "Wix: Google Workspace FAQs", url: "https://support.wix.com/en/article/google-workspace-faqs" },
    { name: "Wix: migrating an existing site to a Wix-managed headless project", url: "https://support.wix.com/en/article/developer-request-migrating-an-existing-wix-site-to-a-wix-managed-headless-project" },
    { name: "Wix Bookings: managing bookings with the booking list", url: "https://support.wix.com/en/article/wix-bookings-managing-bookings-with-the-booking-list" },
    { name: "Wix Events: exporting your guest list or order list", url: "https://support.wix.com/en/article/wix-events-exporting-your-guest-list-or-order-list" },
    { name: "Wix Forms: viewing and managing a submissions table", url: "https://support.wix.com/en/article/wix-forms-viewing-and-managing-a-submissions-table" },
    { name: "Wix Forms: payment information in exports", url: "https://support.wix.com/en/article/wix-forms-including-order-and-payment-information-in-pdf-exports" },
    { name: "Site Members: moving members between sites", url: "https://support.wix.com/en/article/request-moving-members-from-one-site-to-another-in-your-wix-account" },
    { name: "Wix Blog: exporting posts to other platforms (feature request)", url: "https://support.wix.com/en/article/wix-blog-request-exporting-blog-posts-to-other-platforms" },
    { name: "Google: site moves with URL changes", url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            description,
            image: ogImageUrlForPath("/blog/wix-migration-cost"),
            datePublished: "2026-07-03",
            dateModified: modified,
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                knowsAbout: ["Wix", "Website migration", "Content management systems", "Technical SEO", "Next.js"],
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Wix migration",
            inLanguage: "en-US",
            wordCount: 1900,
            timeRequired: "PT9M",
            about: [
                { "@type": "Thing", "name": "Wix", "sameAs": ["https://www.wix.com/", "https://en.wikipedia.org/wiki/Wix.com"] },
                { "@type": "Thing", name: "Website Migration" },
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
            datePublished: "2026-07-03",
            dateModified: modified,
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

const exportRows: [string, string, string][] = [
    ["CMS collections (blog-style and listing content)", "Yes, as files", "Check images, rich text and references after import"],
    ["Products", "Yes, as a product list", "Variants, options and media need checking"],
    ["Orders", "Yes, as an order list", "Usually kept as a record, not re-imported as live orders"],
    ["Contacts", "Yes, as a contact list", "Consent and labels need mapping to the new system"],
    ["Design, layouts and page structure", "No", "Rebuilt by hand on the new site"],
    ["Per-page SEO settings", "No", "Titles and descriptions re-entered on the new site"],
    ["Apps and their settings", "No single export", "Listed one by one and replaced or rebuilt"],
];

// 1 Dec 2026: each row checked in Wix's help center that day; the link is in the last column.
const appRows: [string, string, string, string][] = [
    ["Wix Bookings", "Your booking list, as a CSV file. We found no export for the list of services itself.", "A booking tool or custom booking system, with the services set up again", "https://support.wix.com/en/article/wix-bookings-managing-bookings-with-the-booking-list"],
    ["Wix Stores", "Products and orders, as CSV files", "A new store or checkout; products imported, past orders kept as records", "https://support.wix.com/en/article/wix-stores-exporting-your-product-list"],
    ["Site members", "No member-list export: Wix cites privacy. Contacts can be exported, and members are among them.", "Members are invited to sign in to the new site", "https://support.wix.com/en/article/request-moving-members-from-one-site-to-another-in-your-wix-account"],
    ["Wix Events", "Each event's guest list and order list, as CSV files", "An events or ticketing tool; past events kept as records", "https://support.wix.com/en/article/wix-events-exporting-your-guest-list-or-order-list"],
    ["Wix Forms", "Submissions, as CSV files. For the new Wix Forms, order and payment details aren't included.", "Forms rebuilt on the new site, sending to the same inbox or CRM", "https://support.wix.com/en/article/wix-forms-viewing-and-managing-a-submissions-table"],
    ["Wix Blog", "Wix lists exporting posts to other platforms as a feature request, not a feature", "Posts copied across and checked one by one", "https://support.wix.com/en/article/wix-blog-request-exporting-blog-posts-to-other-platforms"],
];

const routeRows: [string, string, string][] = [
    ["Do it yourself", "Your time and a new platform's plan", "The design, the redirects and the testing are all yours"],
    ["A content-transfer tool", "Moves posts and listings in bulk", "Design, forms, apps and redirects stay undone"],
    ["A freelancer", "Rebuild work at a lower price", "Check the quote names redirects, ownership and support"],
    ["An agency or studio", "Rebuild, redirects, testing and handover", "Costs more; check what's fixed in writing"],
];

export default function WixMigrationCostPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "Wix migration cost")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Wix migration</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Wix Migration Cost: <span className="italic text-cognac">What Moving Off Wix Really Costs</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            Moving off Wix starts at $1,500 with us for a site of up to 7 pages, and costs more as the
                            layouts, data and features grow, because a Wix migration is a rebuild, not a
                            transfer. Wix lets you export your data, but not your design, layouts or page settings, so
                            those are recreated by hand. When you compare quotes, count your layouts and features as well as your pages.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">Wix export and domain rules checked against Wix&apos;s help center; Google guidance checked November 30, 2026.</p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="wix-migration-cost" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="wix-migration-cost" published="2026-07-03" readTime="9 min read" linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/" />

                    <div className="my-10">
                        <ExportLockAnimation />
                    </div>

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">The short answer</h2>
                        <BlogList
                            items={[
                                "Our Wix migrations start at $1,500 for up to 7 pages and $3,500 for 8 to 20 pages.",
                                "Wix exports your data (CMS items, products, orders, contacts) but not your design or layouts.",
                                "Your page count sets the starting price. Distinct layouts, data and features such as member areas can raise it.",
                                "Each changed Wix address needs a redirect to its closest relevant page on the new host, because Wix's redirects stop when the domain moves.",
                                "Move the domain and email last, after the new site works.",
                            ]}
                        />
                    </section>

                    <BlogHeader id="how-much">How much does a Wix migration cost?</BlogHeader>
                    <BlogText>
                        A Wix migration costs from $1,500 for a site of up to 7 pages, and from $3,500 for 8 to 20
                        pages. Both include moving your content and redirecting your old addresses. Larger sites, and
                        stores with more than 500 products, start at $5,000. Your own booking system, with payments and a portal, starts at
                        $10,000, but a ready-made booking tool such as Calendly fits any of these prices. A small blog doesn&apos;t change the price. One with hundreds of posts gets its own,
                        because Wix doesn&apos;t export posts and we copy them by hand. These are our own prices, fixed in
                        writing before we start, not a market average.
                    </BlogText>
                    <div className="my-8 overflow-x-auto" tabIndex={0} role="region" aria-label="Table: How much does a Wix migration cost?">
                        <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr>
                                    <th className="p-3 border border-stone-200">Tier</th>
                                    <th className="p-3 border border-stone-200">Starts at</th>
                                    <th className="p-3 border border-stone-200">Fits</th>
                                    <th className="p-3 border border-stone-200">Usual time</th>
                                </tr>
                            </thead>
                            <tbody className="text-stone-700">
                                <tr><th scope="row" className="row-head p-3 border border-stone-200 font-semibold">Starter</th><td className="p-3 border border-stone-200">$1,500</td><td className="p-3 border border-stone-200">Up to 7 pages</td><td className="p-3 border border-stone-200">About 1 to 2 weeks</td></tr>
                                <tr className="bg-stone-50"><th scope="row" className="row-head p-3 border border-stone-200 font-semibold">Growth</th><td className="p-3 border border-stone-200">$3,500</td><td className="p-3 border border-stone-200">8 to 20 pages</td><td className="p-3 border border-stone-200">About 2 to 4 weeks</td></tr>
                                <tr><th scope="row" className="row-head p-3 border border-stone-200 font-semibold">Scale</th><td className="p-3 border border-stone-200">$5,000</td><td className="p-3 border border-stone-200">Larger sites, or more than 500 products</td><td className="p-3 border border-stone-200">Set in the written schedule</td></tr>
                                <tr className="bg-stone-50"><th scope="row" className="row-head p-3 border border-stone-200 font-semibold">Business system</th><td className="p-3 border border-stone-200">$10,000</td><td className="p-3 border border-stone-200">Bookings, payments and a customer or staff portal</td><td className="p-3 border border-stone-200">Set in the written schedule</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Every tier is on the <Link href="/pricing" className={inlineLinkClass}>pricing page</Link>. For
                        what moves a website price in general, see{" "}
                        <Link href="/blog/how-much-does-a-website-cost" className={inlineLinkClass}>how much a website costs</Link>.
                    </BlogText>

                    <BlogHeader id="what-you-can-export">What can you export from Wix?</BlogHeader>
                    <BlogText>
                        You can export your Wix data, but not your Wix site. Wix&apos;s help center documents separate
                        exports for CMS collections, products, orders and contacts. There is no export for the design,
                        the page layouts or the settings you entered page by page. Those stay inside Wix, in a format
                        only Wix reads, and somebody rebuilds them on the new site.
                    </BlogText>
                    <div className="my-8 overflow-x-auto" tabIndex={0} role="region" aria-label="Table: What can you export from Wix?">
                        <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr>
                                    <th className="p-3 border border-stone-200">What</th>
                                    <th className="p-3 border border-stone-200">Can you export it?</th>
                                    <th className="p-3 border border-stone-200">What it means for the move</th>
                                </tr>
                            </thead>
                            <tbody className="text-stone-700">
                                {exportRows.map(([what, can, means], i) => (
                                    <tr key={what} className={i % 2 ? "bg-stone-50" : undefined}>
                                        <th scope="row" className="row-head p-3 border border-stone-200 font-semibold">{what}</th>
                                        <td className="p-3 border border-stone-200">{can}</td>
                                        <td className="p-3 border border-stone-200">{means}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        That&apos;s why a Wix quote doesn&apos;t look like a WordPress one. Moving WordPress, an
                        importer does a real share of the work. Moving Wix, the quote is mostly for the rebuild.
                    </BlogText>

                    <BlogHeader id="wix-apps">What happens to Wix Bookings, Stores, Members, Events, Forms and Blog</BlogHeader>
                    <BlogText>
                        Wix apps don&apos;t move to another platform; each one is replaced. What carries across is the
                        data the app lets you export, and that differs by app. Bookings, Stores, Events and Forms
                        export lists as files. Site members and blog posts don&apos;t export to other platforms, so
                        plan those two first. Checked in Wix&apos;s help center on December 1, 2026:
                    </BlogText>
                    <div className="my-8 overflow-x-auto" tabIndex={0} role="region" aria-label="Table: What happens to Wix Bookings, Stores, Members, Events, Forms and Blog">
                        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr>
                                    <th className="p-3 border border-stone-200">Wix app</th>
                                    <th className="p-3 border border-stone-200">What you can export</th>
                                    <th className="p-3 border border-stone-200">What replaces it</th>
                                    <th className="p-3 border border-stone-200">Source</th>
                                </tr>
                            </thead>
                            <tbody className="text-stone-700">
                                {appRows.map(([app, exports, replace, url], i) => (
                                    <tr key={app} className={i % 2 ? "bg-stone-50" : undefined}>
                                        <th scope="row" className="row-head p-3 border border-stone-200 font-semibold">{app}</th>
                                        <td className="p-3 border border-stone-200">{exports}</td>
                                        <td className="p-3 border border-stone-200">{replace}</td>
                                        <td className="p-3 border border-stone-200"><a href={url} target="_blank" rel="noopener noreferrer" className={inlineLinkClass}>Wix help</a></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader id="page-count">Why page count alone doesn&apos;t price a Wix site</BlogHeader>
                    <BlogText>
                        Page count sets our starting price, and the number of distinct layouts decides how far it goes up. We learned this scoping and
                        rebuilding a magazine published on Wix, with eight content categories, on Next.js with Sanity
                        as the editor. The page count was never the problem.
                    </BlogText>
                    <BlogText>
                        Wix lets you place elements anywhere on a canvas, which is why it&apos;s pleasant to write in,
                        and it means two pages that look alike often share nothing underneath. Page after page that
                        seemed templated turned out to be one of a kind.
                    </BlogText>
                    <BlogText>
                        So an honest estimate counts the layouts that really differ, then decides which of them
                        become one clean template on the new site. Ask anyone who quotes you whether they opened your
                        pages or just counted your sitemap.
                    </BlogText>
                    <InsightBox variant="info" label="A free saving">
                        The layouts have to be rebuilt anyway, so you don&apos;t have to rebuild all of them. Most Wix
                        sites carry pages nobody visits. A migration is the one moment when dropping them costs
                        nothing, so decide what&apos;s worth moving before anyone prices moving it.
                    </InsightBox>

                    <BlogHeader id="four-routes">The four ways to move off Wix</BlogHeader>
                    <BlogText>
                        There are four ways to move off Wix, and the design gets rebuilt on every one of them. What
                        changes is who does the rebuild, the redirects and the testing. If you haven&apos;t decided to
                        leave yet, start with{" "}
                        <Link href="/blog/wix-vs-custom-website" className={inlineLinkClass}>Wix vs a custom website</Link>.
                    </BlogText>
                    <div className="my-8 overflow-x-auto" tabIndex={0} role="region" aria-label="Table: The four ways to move off Wix">
                        <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr>
                                    <th className="p-3 border border-stone-200">Route</th>
                                    <th className="p-3 border border-stone-200">What you get</th>
                                    <th className="p-3 border border-stone-200">What&apos;s left to you</th>
                                </tr>
                            </thead>
                            <tbody className="text-stone-700">
                                {routeRows.map(([route, gets, left], i) => (
                                    <tr key={route} className={i % 2 ? "bg-stone-50" : undefined}>
                                        <th scope="row" className="row-head p-3 border border-stone-200 font-semibold">{route}</th>
                                        <td className="p-3 border border-stone-200">{gets}</td>
                                        <td className="p-3 border border-stone-200">{left}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        A tool that moves a thousand blog posts perfectly still leaves you with a thousand unstyled
                        posts. If you&apos;re weighing a freelancer, our guide to{" "}
                        <Link href="/blog/cheap-web-developer" className={inlineLinkClass}>hiring a cheap web developer</Link>{" "}
                        covers what to check in the quote. If you also want to rethink the structure, not only move it, see{" "}
                        <Link href="/blog/website-rebuild-cost-2026" className={inlineLinkClass}>what a website rebuild costs</Link>.
                    </BlogText>
                    <BlogText>
                        A rebuild is also the moment to fix how software agents read the page. In our small test of 30
                        live sites on 30 November 2026 (PageSpeed Insights, mobile, Lighthouse 13.6.0), 2 of the 4 Wix
                        sites passed the accessibility-tree check in Lighthouse&apos;s Agentic Browsing category. Four
                        sites is far too few to say anything about Wix in general; the full results are in our{" "}
                        <Link href="/blog/agentic-browsing-pagespeed-score" className={inlineLinkClass}>Agentic Browsing guide</Link>.
                    </BlogText>

                    <BlogHeader id="wix-headless">Can you keep Wix behind a custom front end?</BlogHeader>
                    <BlogText>
                        Yes. Wix now lets you move an existing Wix site and its data into a Wix-managed headless
                        project, according to its{" "}
                        <a href="https://support.wix.com/en/article/developer-request-migrating-an-existing-wix-site-to-a-wix-managed-headless-project" target="_blank" rel="noopener noreferrer" className={inlineLinkClass}>help center</a>{" "}
                        (marked launched, updated 20 October 2026). Wix keeps your data, and a custom-built front end
                        replaces the Wix pages. It&apos;s worth comparing when Wix&apos;s back office still suits you
                        but the site itself doesn&apos;t.
                    </BlogText>
                    <BlogText>
                        Wix&apos;s article doesn&apos;t list which data, apps or plans the move covers, so confirm that
                        with Wix before you plan around it. The front end is still a rebuild, with the same layout and
                        redirect work as any route above.
                    </BlogText>

                    <BlogHeader id="seo">How to keep your Google rankings when you leave Wix</BlogHeader>
                    <BlogText>
                        Keep your rankings by redirecting each changed Wix address to its closest relevant new page, not the homepage. Wix uses address
                        patterns like /post/ and /blog-1/ that rarely survive into a new site, so almost every address
                        changes and almost every one needs a mapped redirect. List them from a crawl and Search
                        Console before the new structure is designed, not after.
                    </BlogText>
                    <BlogText>
                        A redirect map is a three-column list. The rows below are examples of the pattern; your own
                        list comes from your site:
                    </BlogText>
                    <div className="my-6 overflow-x-auto" tabIndex={0} role="region" aria-label="Table: How to keep your Google rankings when you leave Wix">
                        <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr>
                                    <th className="p-3 border border-stone-200">Old Wix address (example)</th>
                                    <th className="p-3 border border-stone-200">New address</th>
                                    <th className="p-3 border border-stone-200">Redirect</th>
                                </tr>
                            </thead>
                            <tbody className="text-stone-700">
                                <tr><th scope="row" className="row-head p-3 border border-stone-200 font-normal">/post/how-to-choose-a-photographer</th><td className="p-3 border border-stone-200">/blog/how-to-choose-a-photographer</td><td className="p-3 border border-stone-200">Permanent (301)</td></tr>
                                <tr className="bg-stone-50"><th scope="row" className="row-head p-3 border border-stone-200 font-normal">/blog-1</th><td className="p-3 border border-stone-200">/blog</td><td className="p-3 border border-stone-200">Permanent (301)</td></tr>
                                <tr><th scope="row" className="row-head p-3 border border-stone-200 font-normal">A page you&apos;re dropping</th><td className="p-3 border border-stone-200">Its closest relevant page, never the homepage by default</td><td className="p-3 border border-stone-200">Permanent (301)</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        One Wix detail catches people out: redirects you set up in Wix&apos;s URL Redirect Manager only
                        work while Wix answers for your domain. Once the domain points at the new host, every redirect has to exist there
                        instead. Google&apos;s site-move guide says to use permanent redirects and keep them &ldquo;for
                        as long as possible, generally at least 1 year.&rdquo; If your domain stays the same, you don&apos;t
                        need Search Console&apos;s Change of Address tool; submit the new sitemap and watch Search Console
                        for the first month. No one can guarantee rankings after a
                        move, because Google controls them. For the full checklist, see{" "}
                        <Link href="/blog/will-migrating-hurt-my-seo" className={inlineLinkClass}>will migrating hurt my SEO</Link>.
                    </BlogText>

                    <BlogHeader id="before-you-start">Before you start: a pre-migration checklist</BlogHeader>
                    <BlogText>
                        Collect everything Wix holds before anyone starts building. Most of it is exports from your
                        Wix dashboard, and doing it first means nothing is lost if a plan lapses or a login changes.
                        It also gives whoever quotes you the real list of apps, pages and data to price.
                    </BlogText>
                    <BlogList
                        items={[
                            "Download the original images and files from your media library.",
                            "Export your CMS collections, products, orders, contacts, form submissions, booking list and event guest lists.",
                            "List every Wix app you use and what it does for the business.",
                            "Note where your domain is registered, and who can log in to it.",
                            "Note how your email is set up, including whether you bought Google Workspace through Wix.",
                            "Export your pages and their search traffic from Search Console, to build the redirect map.",
                        ]}
                    />

                    <BlogHeader id="domain-email">How to leave Wix and keep your domain and email</BlogHeader>
                    <BlogText>
                        Leave Wix in this order: build and test the new site before you switch DNS, check the website and
                        email straight after the switch, and cancel Wix only then. Wix&apos;s rules below are as of {asOf("wix-domain-transfer-rules")}.
                    </BlogText>
                    <ol className="my-6 list-decimal space-y-3 pl-6 text-stone-700 leading-relaxed">
                        <li>Finish and test the new site first. The Wix site disconnects as soon as the domain moves.</li>
                        <li>If you bought Google Workspace through Wix, ask Wix Customer Care to transfer it to Google. As of {asOf("wix-workspace-transfer")}, <a href="https://support.wix.com/en/article/google-workspace-faqs" target="_blank" rel="noopener noreferrer" className={inlineLinkClass}>Wix says</a> this is irreversible.</li>
                        <li>Unlock the domain in Wix and use the authorization code <a href="https://support.wix.com/en/article/transferring-your-wix-domain-away-from-wix-2477749" target="_blank" rel="noopener noreferrer" className={inlineLinkClass}>Wix emails to the registrant contact</a>. (.uk domains use an IPS tag instead.)</li>
                        <li>For .com and similar domains, note the lock: a domain can&apos;t be transferred within 60 days of purchase, a registrant change or a previous transfer.</li>
                        <li>A day before the switch, lower your DNS record TTL so changes spread quickly. Then add your email records (MX, plus SPF, DKIM and DMARC) at the new DNS provider and test sending and receiving.</li>
                        <li>Cancel the Wix plan only after the new site and the email both work.</li>
                    </ol>

                    <BlogHeader id="how-long">How long does a Wix migration take?</BlogHeader>
                    <BlogText>
                        A Wix migration takes about 1 to 2 weeks for a site of up to 7 pages, and about 2 to 4 weeks
                        for 8 to 20 pages. Bigger sites with stores or bookings get a dated
                        schedule after scoping.
                    </BlogText>
                    <BlogText>
                        The biggest variables are how many distinct layouts hide behind the
                        pages and how quickly you can review. Your Wix site stays live while the new one is built. The
                        switch at the end is the step to plan, and the website and email are checked straight after it.
                    </BlogText>

                    <BlogHeader id="compare-quotes">How to compare Wix migration quotes</BlogHeader>
                    <BlogText>
                        Compare Wix quotes on what they include, not the total. The cheap end of the market often moves
                        your text into a ready-made template and leaves out the redirect map. That gap doesn&apos;t show
                        on the invoice. It shows in Search Console weeks later. Before comparing prices, check each
                        quote for these:
                    </BlogText>
                    <BlogList
                        items={[
                            "A list of distinct layouts, not just a page count.",
                            "A redirect for each changed Wix address to its closest relevant page, set up on the new host.",
                            "Which exports they'll use, and who checks the imported data.",
                            "Who replaces each Wix app, form and booking tool.",
                            "The domain, hosting and code in your name at the end.",
                            "Support after launch, with a start date.",
                        ]}
                    />

                    <BlogHeader id="missed">What Wix migration quotes often leave out</BlogHeader>
                    <BlogList
                        items={[
                            "Rebuilding layouts by hand, the biggest job, because the export carries data and not design.",
                            "App data that no export covers, such as bookings, reviews or member records.",
                            "Contact consent and labels in the new email or CRM tool.",
                            "New monthly costs: hosting, forms, email and any apps you replace.",
                            "Your own review and training time.",
                        ]}
                    />

                    <BlogHeader id="our-terms">How we price a Wix move</BlogHeader>
                    <BlogText>
                        Our price is fixed in writing before we start, paid 30 percent at the start and 70 percent on
                        delivery. If we fail to deliver the signed scope, we refund 100 percent of the fees paid under
                        it. The domain, hosting and code are yours at the end. Starter includes 15 days of free support
                        after launch, and larger projects include 30. What the move covers end to end is on our{" "}
                        <Link href="/services/wix" className={inlineLinkClass}>Wix migration page</Link>.
                    </BlogText>

                    <BlogQuote>
                        Wix lets you export your data, but not your site. That one fact sets the price of leaving.
                    </BlogQuote>

                    <BlogFaq faqs={postFAQs} heading="Frequently asked questions" id="faq" />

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
                        <h2 className="mb-3 font-serif text-3xl">Get a Wix migration plan</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            Send us your Wix site. We&apos;ll count the distinct layouts, list the data and apps, and give
                            you a fixed price in writing.
                        </p>
                        <QuoteModalButton cta="wix_migration_cost_plan" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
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
