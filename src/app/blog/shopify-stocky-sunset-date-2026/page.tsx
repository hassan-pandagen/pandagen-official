import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Workflow } from "@/components/ui/EditorialIcons";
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

const postId = "shopify-stocky-sunset-date-2026";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "Shopify Stocky Sunset: What to Do Now It Has Shut Down";
const description =
    "Shopify retired Stocky on August 31, 2026. If you still have read-only access, export your data now. See how to rebuild your inventory in Shopify.";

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
        modifiedTime: "2026-12-23",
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
            dateModified: "2026-12-23",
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
            wordCount: 1250,
            timeRequired: "PT6M",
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
                            Export your Stocky data today if it still opens. Shopify has finished sunsetting Stocky, its app for purchase orders, stock counts and supplier records. It stopped managing stock on August 31, 2026, and Shopify only promised read-only access, where you can look but not change anything, until November 29. Copy your suppliers and export your purchase orders and stock counts first. Then
                            move to the inventory tools built into Shopify, or to another inventory app if those miss
                            something you need.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Shopify&apos;s migration page read on December 23, 2026.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="shopify-stocky-sunset-date-2026" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="shopify-stocky-sunset-date-2026" published="2026-04-25" readTime="6 min read" />

                    <BlogHeader id="what-shopify-says-now">Where things stand</BlogHeader>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Where things stand">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Date</th><th scope="col" className="p-4">What happened</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">February 2, 2026</th><td className="p-4 align-top">Shopify removed Stocky from its App Store. You can&apos;t install it again.</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">August 31, 2026</th><td className="p-4 align-top">Stocky stopped managing inventory, and its APIs, the connections other software used, stopped working.</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">November 29, 2026</th><td className="p-4 align-top">The minimum 90 days of read-only access that Shopify promised ended. Stocky may still open, but nothing guarantees it.</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">December 23, 2026</th><td className="p-4 align-top"><a href="https://help.shopify.com/en/manual/inventory-and-locations/transitioning-from-stocky" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Shopify&apos;s migration page</a> still says &quot;at least 90 days&quot; and gives no end date.</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        So your access could end any day. This applies to you if you ever used Stocky for ordering, receiving or counting. If you&apos;ve already moved everything, you have nothing left to do.
                    </BlogText>

                    <BlogHeader id="sequence">What should you do first?</BlogHeader>
                    <BlogText>
                        Save your suppliers, purchase orders and stock counts before anything else.
                    </BlogText>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>Don&apos;t uninstall Stocky.</strong> You can&apos;t get it back from the App Store, and <a href="https://help.shopify.com/en/manual/sell-in-person/shopify-pos/inventory-management/stocky" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Shopify warns</a> that your data might not be retrievable.</li>
                        <li><strong>Open Stocky and see if it still loads.</strong> If it doesn&apos;t, or you&apos;ve already uninstalled it, ask Shopify Support now whether your data can still be recovered.</li>
                        <li><strong>Copy your suppliers by hand.</strong> Stocky can&apos;t export them. Put names, contacts, payment terms, lead times and prices in a spreadsheet. If Stocky won&apos;t open, use your supplier emails and invoices.</li>
                        <li><strong>Export the rest from Stocky&apos;s reports:</strong> completed purchase orders, stocktake history and past cost prices.</li>
                        <li><strong>Open each file and check it.</strong> Compare a few records with Stocky, then store the files where your accountant can find them.</li>
                        <li><strong>List what was on order on August 31.</strong> Note what has arrived, and enter the rest as new purchase orders in Shopify.</li>
                    </ol>
                    <BlogText>
                        Do this before you choose a replacement. The exports are for your own records, because Shopify can&apos;t import old purchase orders. If you lose the supplier records, you&apos;d have to rebuild them from emails and invoices.
                    </BlogText>

                    <BlogHeader id="migrate">How to migrate from Stocky to Shopify</BlogHeader>
                    <BlogText>
                        Do this once your files are safe:
                    </BlogText>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>Write down what Stocky did for you.</strong> Who ordered, who received, who counted, and which reports you used.</li>
                        <li><strong>Add your suppliers</strong> to Shopify, with their currency and payment terms.</li>
                        <li><strong>Count your stock.</strong> Start from a real count, not old numbers.</li>
                        <li><strong>Test one full cycle.</strong> Create a purchase order, receive half of it, receive the rest, then move some stock between locations.</li>
                        <li><strong>Reconnect other tools.</strong> Anything that read data from Stocky needs a new connection to Shopify.</li>
                        <li><strong>Train your team and pick a switch date.</strong> Compare the system with the shelves every day for the first two weeks.</li>
                    </ol>

                    <BlogText>
                        After your first real count, check a product page as a shopper. Shopify sends price and stock to <Link href="/blog/shopify-headless" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">AI shopping channels</Link> as well as your storefront, so a wrong count shows up in both.
                    </BlogText>
                    <BlogText>
                        Don&apos;t want to do the move yourself? <Link href="/contact" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Send us your Stocky exports, supplier list and the tools connected to it</Link>, and we&apos;ll quote only what Shopify doesn&apos;t cover.
                    </BlogText>

                    <BlogHeader id="what-stops">What Shopify can and can&apos;t do in place of Stocky</BlogHeader>
                    <BlogText>
                        Shopify puts its inventory tools in the admin, so there&apos;s no extra app to buy. They cover transfers, purchase orders, stock counts and adjustments. Barcode scanning in a full count is the exception: it needs the paid POS Pro plan. The gaps below come from <a href="https://help.shopify.com/en/manual/inventory-and-locations/transitioning-from-stocky" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Shopify&apos;s own guide</a>, read on December 23, 2026.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: What Shopify can and can't do in place of Stocky">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Job</th><th scope="col" className="p-4">In Shopify now</th><th scope="col" className="p-4">What&apos;s missing</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Purchase orders</th><td className="p-4 align-top">Create, receive and export them (a purchase order is your order to a supplier)</td><td className="p-4 align-top">You can&apos;t email one from Shopify, merge two, or import old ones from Stocky. Download a PDF and send it yourself</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Suppliers</th><td className="p-4 align-top">Keep records and add them to purchase orders</td><td className="p-4 align-top">Each product holds one supplier. For more suppliers, pack sizes or lead times, you need to add your own custom fields</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">True cost of stock</th><td className="p-4 align-top">One fixed cost per item</td><td className="p-4 align-top">Shipping and import fees aren&apos;t added to each item&apos;s cost, and costs aren&apos;t averaged. Shopify says to use an app for that</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Stock counts</th><td className="p-4 align-top">Full counts in the admin; quick checks of up to 1,000 items in Shopify POS</td><td className="p-4 align-top">To scan items with the Shopify POS app during a full count, you need the POS Pro plan, $89 a month per location in the US</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Transfers</th><td className="p-4 align-top">Send, split and receive between locations</td><td className="p-4 align-top">It doesn&apos;t track stock moved between shelves in the same shop or warehouse</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Reordering</th><td className="p-4 align-top">Shopify&apos;s built-in AI assistant, Sidekick, suggests what to order and drafts the purchase order</td><td className="p-4 align-top">You can&apos;t set a level per item that tells you when to reorder, unless you set it up yourself</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Spend by supplier</th><td className="p-4 align-top">Export the data</td><td className="p-4 align-top">There&apos;s no ready-made report</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Connected software</th><td className="p-4 align-top">Connected apps can view purchase orders</td><td className="p-4 align-top">As of December 23, 2026, they can&apos;t create or change them</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader id="replacement">Which Stocky replacement should you choose?</BlogHeader>
                    <BlogText>
                        Start with Shopify&apos;s own inventory tools. Move to an app only if one of the gaps above affects you.
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>Shopify&apos;s own tools</strong> if the gaps above don&apos;t affect you. In our view most small stores should start here, because most jobs need nothing extra.</li>
                        <li><strong>An inventory app</strong> if you need shipping and duty in your costs, several suppliers per product, or strict counting approval. Test it on your own products before you pay for a year.</li>
                        <li><strong>A small custom tool</strong> if you&apos;ve tested both and one job still doesn&apos;t fit. Our <Link href="/blog/build-vs-buy-software-2026-cost-comparison" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">build or buy worksheet</Link> helps you compare the cost.</li>
                    </ul>
                    <BlogText>
                        Before you add another monthly app, <Link href="/blog/shopify-app-costs-real-monthly-bill" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">check what your current apps cost</Link>. You don&apos;t need a new storefront to replace Stocky.
                    </BlogText>

                    <BlogHeader id="read-only">How long will Stocky stay read-only?</BlogHeader>
                    <BlogText>
                        Shopify hasn&apos;t given an end date. On December 5 and again on December 23, 2026, its migration page promised read-only access for "at least 90 days" after August 31, which ran to November 29, with no end date.
                    </BlogText>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <Workflow className="mb-4 h-11 w-11 text-amber-300" />
                        <h2 className="mb-3 text-3xl font-bold">Need help moving off Stocky?</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            Tell us what Stocky did for you and which tools were connected to it. We&apos;ll tell you whether
                            Shopify&apos;s own tools are enough, and quote only the parts that aren&apos;t covered. See our{" "}
                            <Link href="/services/ecommerce" className="font-semibold text-amber-300 underline underline-offset-4">ecommerce development service</Link>.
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
