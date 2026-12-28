import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";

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
const CostStackAnimation = dynamicImport(() => import("@/components/blog/CostStackAnimation"));

const postId = "woocommerce-migration-cost";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "WooCommerce Migration Cost 2026: What Leaving Costs";
const description =
    "What it costs to move off WooCommerce: price it from products, orders, customers, payments, subscriptions, extensions, content, SEO and cutover.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    keywords: [
        "WooCommerce migration cost",
        "migrate WooCommerce store",
        "WooCommerce to custom website",
        "WooCommerce data migration",
        "WooCommerce to Next.js cost",
        "how much to migrate off WooCommerce",
        "WooCommerce order history migration",
        "WooCommerce HPOS migration",
        "is it worth leaving WooCommerce",
    ],
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-05-08",
        modifiedTime: "2026-12-23",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/woocommerce-migration-cost")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "WooCommerce product CSV", url: "https://woocommerce.com/document/product-csv-importer-exporter/" },
    { name: "WooCommerce product migration", url: "https://woocommerce.com/document/migrating-products-between-sites/" },
    { name: "WooCommerce order and customer export", url: "https://woocommerce.com/document/ordercustomer-csv-export/" },
    { name: "WooCommerce REST API", url: "https://developer.woocommerce.com/docs/apis/rest-api/" },
    { name: "WooCommerce webhooks", url: "https://woocommerce.com/document/webhooks/" },
    { name: "WooCommerce HPOS", url: "https://developer.woocommerce.com/docs/features/orders/high-performance-order-storage/" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            description,
            image: ogImageUrlForPath("/blog/woocommerce-migration-cost"),
            datePublished: "2026-05-08",
            dateModified: "2026-12-23",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                knowsAbout: ["WooCommerce", "WordPress", "Ecommerce architecture", "Website migration", "Next.js"],
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "WooCommerce migration",
            inLanguage: "en-US",
            wordCount: 1650,
            timeRequired: "PT8M",
            about: [
                { "@type": "Thing", "name": "WooCommerce", "sameAs": ["https://woocommerce.com/", "https://en.wikipedia.org/wiki/WooCommerce"] },
                { "@type": "Thing", name: "Website Migration" },
                { "@type": "Thing", "name": "E-Commerce", "sameAs": ["https://en.wikipedia.org/wiki/E-commerce"] },
                { "@type": "Thing", "name": "Next.js", "sameAs": ["https://nextjs.org/", "https://en.wikipedia.org/wiki/Next.js"] },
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
            datePublished: "2026-05-08",
            dateModified: "2026-12-23",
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

export default function WooCommerceMigrationCostPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "WooCommerce migration cost")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">WooCommerce migration</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            WooCommerce Migration Cost: <span className="italic text-cognac">Price the Store, Not the Pages</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            A WooCommerce migration costs from under $100 to many thousands of dollars, because two jobs share the name. Copying products, customers and orders to a new store with an import tool (software that copies your data across) can cost under $100 for a small store. Building the new store costs more. Ours start at $1,500, $3,500 or $5,000, and subscriptions and complex payments are quoted separately. </p>
                        <p className="mt-4 text-xs text-stone-500">Tool prices and platform documentation checked December 23, 2026.</p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="woocommerce-migration-cost" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="woocommerce-migration-cost" published="2026-05-08" readTime="8 min read" linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/" />

                    <div className="my-10">
                    </div>


                    <BlogHeader id="data-vs-rebuild">Do you need the data moved, or a new store?</BlogHeader>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Do you need the data moved, or a new store?">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Job</th><th scope="col" className="p-4">What you get</th><th scope="col" className="p-4">Typical cost</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Move the data yourself</th><td className="p-4 align-top">Products, customers and sometimes orders in the new system</td><td className="p-4 align-top">Free to low hundreds of dollars, by number of products, customers and orders</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Rebuild the store</th><td className="p-4 align-top">Design, checkout, payments, shipping, redirects and testing as well as the data</td><td className="p-4 align-top">A project quote. Ours start at $1,500</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Stay and fix WooCommerce</th><td className="p-4 align-top">The same store with faster hosting, fewer plugins or a repaired checkout</td><td className="p-4 align-top">Often the cheapest option, in our view, if the store mostly works</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        If you only need the products, customers and orders moved, don&apos;t pay project prices. Shopify&apos;s own <a href="https://apps.shopify.com/store-migration" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Store Migration app</a> is free and brings in products and customers from WooCommerce. Its listing doesn&apos;t mention orders, and it was rated 3.1 out of 5 from 78 reviews on December 23, 2026, so test it first. <a href="https://litextension.com/pricing.html" target="_blank" rel="noopener noreferrer" className="text-cognac underline">LitExtension</a> also moves orders. On December 23, 2026 its automated tool started at $19 a project, and it was free for a store with under 100 products, 100 customers and 100 orders.
                    </BlogText>
                    <BlogText>
                        These tools copy data. They don&apos;t recreate your design, checkout rules or plugin features, or set up redirects. A redirect forwards an old page address to its new one, so customers and Google still find you.
                    </BlogText>

                    <BlogHeader id="tiers">What our WooCommerce migrations cost</BlogHeader>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: What our WooCommerce migrations cost">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Tier</th><th scope="col" className="p-4">Starts at</th><th scope="col" className="p-4">Fits</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Starter</th><td className="p-4 align-top">$1,500</td><td className="p-4 align-top">Up to 50 products, one payment provider and simple shipping</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Growth</th><td className="p-4 align-top">$3,500</td><td className="p-4 align-top">8 to 20 pages or 51 to 500 products, with product options</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Scale</th><td className="p-4 align-top">$5,000</td><td className="p-4 align-top">More than 500 products, search and filters, or several connected systems</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Quoted separately</th><td className="p-4 align-top">Price on request, after we&apos;ve seen the store</td><td className="p-4 align-top">Magento stores, subscriptions, bookings, several countries, or data covered by special rules such as health records</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        These are our prices, not a market average. You pay 30% to start and 70% on delivery, and the code, design files and accounts are yours once you&apos;ve paid in full. We keep the tools we use across clients&apos; sites, and plugins keep their own licences. The <Link href="/pricing" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">pricing page</Link> shows what each tier includes, and the <Link href="/services/woocommerce" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">WooCommerce service page</Link> shows how we work.
                    </BlogText>
                    <BlogText>
                        Starter projects take 1 to 2 weeks, Growth 2 to 4 and Scale 3 to 6. After launch you pay for hosting, any paid extensions and someone to run updates. Our Website Care &amp; SEO Plan is optional, starts at $500 a month and includes hosting, which can move to your own account later.
                    </BlogText>

                    <BlogHeader id="directions">What it costs by direction</BlogHeader>
                    <h3 className="mt-8 mb-3 text-xl font-bold text-charcoal">WooCommerce to Shopify</h3>
                    <BlogText>
                        Moving the data can be free. The bigger costs are a theme, apps that replace your plugins, testing and redirects, because Shopify gives products and collections its own address style (/products/ and /collections/), so old addresses change. Add up the monthly apps before you decide, using our <Link href="/blog/shopify-app-costs-real-monthly-bill" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Shopify app cost guide</Link>.
                    </BlogText>
                    <h3 className="mt-8 mb-3 text-xl font-bold text-charcoal">Magento to WooCommerce</h3>
                    <BlogText>
                        This is normally a rebuild with imported data. The catalogue, customers and orders can be moved, but Magento extensions and themes don&apos;t run on WooCommerce, so each feature needs a replacement or a decision to drop it. We found no Magento guide on WooCommerce&apos;s own migration pages when we checked, so ask your developer which import method they&apos;ll use and to show you a test import (a practice copy that doesn&apos;t touch real customers) before you sign. The cost depends mostly on product options such as size and colour, extra product details, and customer types such as wholesale. With us, a Magento store is quoted once we&apos;ve seen it.
                    </BlogText>
                    <h3 className="mt-8 mb-3 text-xl font-bold text-charcoal">Another platform to WooCommerce</h3>
                    <BlogText>
                        WooCommerce is free, but you pay for hosting, any paid extensions and someone to run updates. Its built-in spreadsheet (CSV) import brings in products. Customers and orders need an extension or a developer.
                    </BlogText>
                    <h3 className="mt-8 mb-3 text-xl font-bold text-charcoal">WooCommerce to a custom store</h3>
                    <BlogText>
                        It costs more to build and gives you control over the code. Panda Patches, the store our co-founder owns, made this move: <Link href="/work/panda-patches" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">its project page</Link> shows what replaced each part. <Link href="/blog/woocommerce-vs-custom-website" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">WooCommerce versus a custom website</Link> compares the two.
                    </BlogText>

                    <BlogHeader id="effort">What makes the price go up</BlogHeader>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: What makes the price go up">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Cheaper to move</th><th scope="col" className="p-4">Dearer to move</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Simple products with one price</th><td className="p-4 align-top">Products where each size or colour has its own price, stock and code</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Standard fields</th><td className="p-4 align-top">Extra fields added by plugins</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">One payment provider</th><td className="p-4 align-top">Subscriptions and saved cards</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Flat shipping rates</th><td className="p-4 align-top">Live carrier rates and rules by zone or weight</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Recent orders only</th><td className="p-4 align-top">Years of orders, refunds and notes</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Tidy, named photos</th><td className="p-4 align-top">Thousands of photos in mixed sizes</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Import tools charge by how many products, customers and orders you have. In a rebuild, complicated products usually matter more than the number of them, because the page layouts and import are built once. In our view, forty products with many options can take more work than several hundred simple ones.
                    </BlogText>
                    <BlogText>
                        You can cut the cost of order history. Move active customers and recent orders, and keep the older ones in an archive you can look at but not change. Check with your accountant how long you must keep them.
                    </BlogText>

                    <BlogHeader id="self-check">Check these five things before you ask for a quote</BlogHeader>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>Products:</strong> how many you have, and how many have options such as size or colour.</li>
                        <li><strong>Orders:</strong> how far back you need them in the new store.</li>
                        <li><strong>Payments:</strong> which provider you use, and whether customers have subscriptions or saved cards.</li>
                        <li><strong>Plugins:</strong> a list, with the ones that hold their own data marked, such as bookings, memberships or add-ons.</li>
                        <li><strong>Order storage:</strong> in WooCommerce settings, look under Advanced, then Features. Note whether High-Performance Order Storage (HPOS) is on. It&apos;s a newer place WooCommerce keeps orders, and an export that reads the wrong place can miss some.</li>
                    </ol>
                    <BlogText>
                        Send the same answers to everyone who quotes. That way every quote covers the same work and you can compare them.
                    </BlogText>

                    <BlogHeader id="payments">Can subscriptions and saved cards move?</BlogHeader>
                    <BlogText>
                        Sometimes. Ask your payment provider about saved cards, and expect subscriptions to need setting up again in the new system. Card details stay with your payment provider, so keeping the same one is the simplest route. If you&apos;re changing, Stripe for example will <a href="https://docs.stripe.com/get-started/data-migrations/pan-export" target="_blank" rel="noopener noreferrer" className="text-cognac underline">transfer saved card data</a> to a new payment company on request, if it meets the strictest card-security level. Get the answer before you agree a launch date.
                    </BlogText>

                    <BlogHeader id="cutover">Will the store go down during the move?</BlogHeader>
                    <BlogText>
                        Not during the build, because the old store keeps selling while the new one is tested. The switch is when you could lose sales. Pick a quiet hour, agree in advance whether orders pause and for how long, then copy over the last orders and compare the totals. Nobody can honestly promise zero interruption.
                    </BlogText>
                    <BlogText>
                        Search traffic needs its own plan: a list of every old address and where it goes now. <Link href="/blog/will-migrating-hurt-my-seo" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Will migrating hurt my SEO?</Link> explains it, and rankings can still move for a while even when it&apos;s done well.
                    </BlogText>

                    <BlogHeader id="business-case">When not to migrate</BlogHeader>
                    <BlogText>
                        If your only complaint is a slow store, look at hosting and plugins first. Our <Link href="/blog/woocommerce-too-slow" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">guide to slow WooCommerce stores</Link> goes through the checks. Moving makes more sense when updates keep breaking the checkout, plugin renewals keep climbing, or the store can&apos;t do something you need.
                    </BlogText>

                    <BlogHeader id="quote">What a good quote includes</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>The pages and features listed one by one, with what&apos;s left out.</li>
                        <li>Which records move, how far back, and how the counts will be checked.</li>
                        <li>The redirect list, analytics and Search Console handover, included in the price.</li>
                        <li>Your product list for Google Shopping (Merchant Center) reconnected and tested, with the same names, prices and stock as the new store. Shopping results depend on it.</li>
                        <li>Real test orders, refunds, tax and shipping before launch.</li>
                        <li>Who owns the domain, hosting, code and payment accounts. See <Link href="/blog/do-you-own-your-website" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">do you own your website</Link>.</li>
                        <li>What happens if something fails. Ours says that if we fail to deliver the signed scope, we refund 100% of the fees paid for it and start the refund within 4 to 5 business days.</li>
                    </ul>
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
                        <h2 className="mb-3 font-serif text-3xl">Send us the five answers</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            Tell us how many products and options you have, how far back you need orders, your payment provider, your plugins, and whether HPOS is on. We&apos;ll tell you whether to move the data yourself, rebuild or stay where you are. If it&apos;s a rebuild, you get a written scope and a fixed price.
                        </p>
                        <QuoteModalButton cta="woocommerce_migration_cost_plan" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
                            Ask us about your store <ArrowRight className="h-4 w-4" />
                        </QuoteModalButton>
                    </section>

                    <TopicUpLink postId={postId} />

                    <RelatedPosts currentPostId={postId} />
                </article>
            </main>
        </>
    );
}
