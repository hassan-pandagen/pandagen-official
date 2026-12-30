import { alternatesFor } from "@/lib/i18n/config";
import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { datasetSchemas } from "@/data/datasets";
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

const postId = "what-is-headless-commerce";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "What Is Headless Commerce? A 2026 Store Owner Guide";
// 3 Oct 2026: Shopify cost questions moved to /blog/shopify-headless. This page had
// carried them in its description, keywords and two sections, with plan prices read
// from a non-US regional pricing page, so the two articles competed for the same
// cost searches. It now keeps the concept: what headless commerce is and when it fits.
const description =
    "Headless commerce explained: how it differs from a standard store, the main platforms compared, what changes for SEO and editing, and when it's worth it.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: alternatesFor("headless", "en"),
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "what is headless commerce",
        "headless commerce meaning",
        "headless commerce 2026",
        "headless vs traditional commerce",
        "headless ecommerce",
        "headless commerce platforms",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-03-14",
        modifiedTime: "2026-12-30",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/what-is-headless-commerce")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "Shopify Storefront API", url: "https://shopify.dev/docs/storefronts/headless/building-with-the-storefront-api" },
    { name: "Shopify bring your own stack", url: "https://shopify.dev/docs/storefronts/headless/bring-your-own-stack" },
    { name: "Shopify Hydrogen releases", url: "https://hydrogen.shopify.dev/updates" },
    { name: "Medusa storefront development", url: "https://docs.medusajs.com/resources/storefront-development" },
    { name: "Medusa production optimization", url: "https://docs.medusajs.com/resources/storefront-development/production-optimizations" },
    { name: "Sanity Visual Editing", url: "https://www.sanity.io/docs/visual-editing" },
    { name: "Hydrogen license (MIT)", url: "https://github.com/Shopify/hydrogen/blob/main/LICENSE.md" },
    { name: "Shopify: Hydrogen and Oxygen fundamentals, supported plans", url: "https://shopify.dev/docs/storefronts/headless/legacy/hydrogen/fundamentals" },
    { name: "IDC MarketScape: Worldwide Headless Digital Commerce Applications for Enterprise, June 2024 (as distributed by BigCommerce)", url: "https://grow.bigcommerce.com/rs/904-GSB-901/images/researchreport_0624_idc_marketscape_headless_ent_en_us.pdf" },
    { name: "BigCommerce GraphQL Storefront API overview", url: "https://developer.bigcommerce.com/docs/storefront/graphql" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        ...datasetSchemas("what-is-headless-commerce"),
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            description,
            datePublished: "2026-03-14",
            dateModified: "2026-12-30",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["Headless commerce", "Shopify Storefront API", "Shopify Hydrogen", "Medusa", "Next.js", "Content management systems", "Ecommerce architecture"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            image: ogImageUrlForPath(`/blog/${postId}`),
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Ecommerce",
            keywords: ["what is headless commerce", "headless commerce definition", "headless vs traditional commerce", "Medusa versus headless Shopify"],
            wordCount: 2600,
            timeRequired: "PT11M",
            inLanguage: "en-US",
            about: [
                { "@type": "Thing", name: "Headless commerce", sameAs: ["https://en.wikipedia.org/wiki/E-commerce"] },
                { "@type": "Thing", name: "Shopify", sameAs: ["https://en.wikipedia.org/wiki/Shopify", "https://www.shopify.com"] },
                { "@type": "Thing", name: "Application programming interface", sameAs: ["https://en.wikipedia.org/wiki/API"] },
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
            primaryImageOfPage: { "@type": "ImageObject", url: ogImageUrlForPath(`/blog/${postId}`) },
            breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` },
            datePublished: "2026-03-14",
            dateModified: "2026-12-30",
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

export default function WhatIsHeadlessCommercePage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "Headless commerce")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">E-commerce architecture</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            What Is Headless Commerce? <span className="italic text-cognac">A Store Owner Guide</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            Headless commerce means the shop your customers see is one application, and your products, carts
                            and orders run on another system, such as Shopify. APIs, connections that let two programs share information, link the two. You can design the storefront however you like, but you have one more application to update, test and pay for. For most small stores, we&apos;d say a theme is the better choice.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">Shopify and Medusa details were re-read in their documentation in December 2026, and BigCommerce on December 8, 2026.</p>
                    <p className="mt-3 text-sm leading-relaxed text-stone-600">
                        We build headless storefronts, so we earn money from one side of this question. That&apos;s why this page
                            shows our own test of 44 live stores and explains when a theme is the better choice.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="what-is-headless-commerce" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="what-is-headless-commerce" published="2026-03-14" readTime="11 min read" />


                    <BlogHeader id="definition">Headless commerce definition, in plain English</BlogHeader>
                    <BlogText>
                        Think of a shop with a front window and a stockroom. In a standard store, one company supplies both, and you choose from its window designs. In a headless store you build your own window and keep the stockroom. &quot;Headless&quot; just means the front, the &quot;head&quot;, has been taken off.
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>The storefront</strong> is what shoppers see: the website, an app or a screen in a shop. You own its code and its hosting.</li>
                        <li><strong>The commerce platform</strong> keeps your products, prices, stock, carts, orders and usually checkout. Shopify and BigCommerce are examples.</li>
                        <li><strong>APIs</strong> are the connections that let the two pass information back and forth.</li>
                        <li><strong>Upkeep</strong> is the part quotes often leave out. Someone has to update, test and watch the new storefront.</li>
                    </ul>

                    <BlogHeader id="traditional-vs-headless">Standard store vs headless store</BlogHeader>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Standard store vs headless store">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><td className="p-4"></td><th scope="col" className="p-4">Standard themed store</th><th scope="col" className="p-4">Headless store</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Design</th><td className="p-4 align-top">A theme you customize</td><td className="p-4 align-top">Any design you can pay to build</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Changing a page</th><td className="p-4 align-top">Drag, drop and publish</td><td className="p-4 align-top">Through a content editor you set up, or a developer</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Adding a feature</th><td className="p-4 align-top">Install an app</td><td className="p-4 align-top">Connect or build it</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Who fixes a broken page</th><td className="p-4 align-top">Mostly the platform and theme maker</td><td className="p-4 align-top">You or your developer</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Checkout</th><td className="p-4 align-top">Runs on the platform</td><td className="p-4 align-top">Usually still runs on the platform</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Monthly bill</th><td className="p-4 align-top">Plan plus apps</td><td className="p-4 align-top">Plan plus apps, hosting and upkeep</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader id="what-each-benefit-costs">Benefits of headless commerce, and what each one costs</BlogHeader>
                    <BlogText>
                        The main benefits are design freedom, one set of products across several channels, a better editor for content, and more control over how pages load. Each brings a cost with it.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Benefits of headless commerce, and what each one costs">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Benefit</th><th scope="col" className="p-4">What you gain</th><th scope="col" className="p-4">What it costs you</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Design freedom</th><td className="p-4 align-top">Product builders, unusual layouts and buying steps a theme can&apos;t do</td><td className="p-4 align-top">A change that used to be a theme setting can become a developer&apos;s job</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Several channels</th><td className="p-4 align-top">A website, an app and shop screens using the same products and stock</td><td className="p-4 align-top">Little value until you have a second channel</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">A separate content editor (a headless CMS, such as Sanity)</th><td className="p-4 align-top">Guides, campaigns and landing pages managed without touching the theme</td><td className="p-4 align-top">Another system to pay for, connect and learn</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Control over loading</th><td className="p-4 align-top">You decide which scripts run and when</td><td className="p-4 align-top">No speed gain unless someone looks after it, as our test below shows</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader id="what-you-lose">What you give up when you go headless</BlogHeader>
                    <BlogText>
                        You lose the theme editor, and most apps that add themselves to a theme. On Shopify, the drag-and-drop editor doesn&apos;t work on a headless storefront, because the storefront is your own application. Review widgets, pop-ups and other theme apps have to be replaced or connected by a developer.
                    </BlogText>
                    <BlogText>
                        Plan for this before you price the build. If your marketing team can&apos;t change a page, developers will be doing it, every month. Include a content editor in the project, such as <Link href="/blog/nextjs-sanity-stack" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Sanity with Next.js</Link>, and agree which system owns each piece of content.
                    </BlogText>

                    <BlogHeader id="worth-it">Is headless commerce worth it?</BlogHeader>
                    <BlogText>
                        For most small stores we&apos;d say no. A theme costs less to run and your team can already use it. We&apos;d consider headless when all three of these are true:
                    </BlogText>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>You can name something your theme can&apos;t do, and you&apos;ve already tried to fix it there.</li>
                        <li>Someone will look after the storefront after launch.</li>
                        <li>The people who run campaigns will still be able to change pages themselves.</li>
                    </ol>
                    <BlogText>
                        If only the first two are true, wait. The third is easy to miss and expensive to add later.
                    </BlogText>
                    <BlogText>
                        A smaller store can still have a good reason, such as a custom product builder or trade pricing a theme can&apos;t show.
                    </BlogText>
                    <BlogText>
                        If the store is only slow, repair it first. It costs less than a new storefront. Start with <Link href="/blog/shopify-store-speed-optimization" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Shopify speed checks</Link>, or <Link href="/blog/woocommerce-too-slow" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">the WooCommerce version</Link>.
                    </BlogText>

                    <BlogHeader id="performance">Is headless commerce faster?</BlogHeader>
                    <BlogText>
                        It can be, but don&apos;t choose it for speed alone. In our test of 44 live stores, 36 had real-shopper data, and loading times were about the same on headless and themed stores.
                    </BlogText>

                    <h3 id="what-we-measured" className="mt-10 mb-3 text-xl font-bold text-charcoal">What we measured on 44 live stores</h3>
                    <BlogText>
                        In the stores we measured, real-user load times were about the same. On December 8, 2026 we ran
                        20 headless storefronts (Shopify Hydrogen or Next.js) and 24 Shopify theme stores through PageSpeed
                        Insights. Google had real-user data for the home page itself on 16 headless and 20 theme stores; for
                        those, the median Largest Contentful Paint was 1.48 seconds for headless and 1.45 seconds for themes.
                    </BlogText>
                    <BlogText>
                        The lab test differed: headless home pages painted faster (3.5 s against 4.3 s) but scored lower
                        (62.5 against 72). They also shipped more of their own JavaScript, a likely reason, since the
                        Lighthouse score counts script work as well as paint time. On product pages the score gap was
                        smaller (62 against 65).
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: What we measured on 44 live stores">
                        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                            <caption className="caption-bottom p-3 text-left text-xs text-stone-500">
                                Medians. Mobile PageSpeed Insights, Lighthouse 13.7.0, one run per page on December 8, 2026. Real-user
                                figures are Chrome UX Report 75th-percentile LCP, counted only where Google reports the page itself; the
                                4 stores in each group without that data are left out of both real-user rows. One theme store&apos;s server
                                refused the test, so the theme results for score, lab LCP, JavaScript and page weight come from 23 stores.
                            </caption>
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Measure</th><th className="p-4">Headless (20 stores)</th><th className="p-4">Theme (24 stores)</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">Time for the main part of the home page to show, for real visitors (LCP)</th><td className="p-4">1.48 s (16 stores with data)</td><td className="p-4">1.45 s (20 stores with data)</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Home pages within 2.5 s for real users</th><td className="p-4">16 of 16 with data</td><td className="p-4">19 of 20 with data</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Lighthouse score, home / product</th><td className="p-4">62.5 / 62</td><td className="p-4">72 / 65</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Lab LCP, home / product</th><td className="p-4">3.5 s / 3.9 s</td><td className="p-4">4.3 s / 4.7 s</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Store&apos;s own JavaScript, home / product</th><td className="p-4">696 KB / 721 KB</td><td className="p-4">439 KB / 483 KB</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Third-party JavaScript, home / product</th><td className="p-4">1,067 KB / 1,056 KB</td><td className="p-4">962 KB / 1,104 KB</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Page weight, home / product</th><td className="p-4">4.8 MB / 3.3 MB</td><td className="p-4">5.4 MB / 5.0 MB</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Product name, price and stock readable by search engines as soon as the page loads (JSON-LD)</th><td className="p-4">16 of 20</td><td className="p-4">20 of 24</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Going headless didn&apos;t show up as a faster experience for shoppers in this sample. Both groups of showcase stores were already fast for real users, and both carried about a megabyte of third-party script (reviews,
                        analytics, chat, ads), which no architecture removes for you. If your theme store already
                        passes on real-user data, speed isn&apos;t a reason to go headless. If it fails, check the apps and
                        scripts first; the{" "}
                        <Link href="/blog/shopify-store-speed-optimization" className={linkClass}>Shopify speed guide</Link> covers that.
                    </BlogText>
                    <p className="mt-2 mb-8 text-sm leading-relaxed text-stone-600">
                        What this sample can&apos;t show: the stores came from &quot;best store&quot; and &quot;built with
                        Hydrogen&quot; showcase articles, so they lean toward larger, well-funded brands. Only 22 headless
                        stores qualified out of 676 domains we checked; 20 finished testing, and the other 2 failed when
                        PageSpeed Insights timed out or the page returned an error.
                    </p>
                    <p className="mt-2 mb-8 text-sm leading-relaxed text-stone-600">
                        It compares different stores,
                        not one store before and after a rebuild, and product-page real-user data was mostly whole-site, so we
                        left it out. Stores are listed by ID only. Method and scripts are in{" "}
                        <a href="https://github.com/hassan-pandagen/pandagen-official/tree/main/docs/research/datasets/headless-vs-theme-stores" className={linkClass}>the dataset folder</a>, and
                        every page&apos;s numbers are in{" "}
                        <a href="/resources/headless-vs-theme-stores.csv" className={linkClass}>the CSV (88 rows)</a>.
                    </p>


                    <BlogHeader id="platforms">Headless commerce platforms</BlogHeader>
                    <BlogText>
                        Shopify and BigCommerce run checkout for you. Medusa is software you host yourself, so you control it and you look after it. Ask each vendor which features your storefront can reach through its APIs, because it&apos;s rarely all of them.
                    </BlogText>

                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Headless commerce platforms">
                        <table className="w-full min-w-[900px] border-collapse text-left text-sm">
                            <caption className="caption-bottom p-3 text-left text-xs text-stone-500">
                                From each platform&apos;s own documentation, read in December 2026.
                                The BigCommerce coverage figures come from IDC&apos;s June 2024 report and may have changed since.
                            </caption>
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Platform</th><th className="p-4">Who runs the backend</th><th className="p-4">How the storefront connects</th><th className="p-4">What the storefront can reach</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">Shopify</th><td className="p-4">Shopify (hosted), including checkout and payments</td><td className="p-4">Storefront API, with Hydrogen (React) or your own stack</td><td className="p-4">Storefront API covers products, collections, prices by country or customer, and carts; ask whether customer logins, checkout and your apps will work with the new storefront before you agree a price</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">BigCommerce</th><td className="p-4">BigCommerce (hosted), including checkout and payments</td><td className="p-4">REST and GraphQL Storefront APIs</td><td className="p-4">IDC (June 2024): one connection type (REST) reaches about 100% of features, the other (GraphQL) about 40%, so ask which one your storefront needs. BigCommerce&apos;s docs say the GraphQL Storefront API is read-only for products, and payment handling and storefront tokens need REST</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Medusa</th><td className="p-4">You: a Node.js application, database and providers</td><td className="p-4">Medusa&apos;s own Store API, often with a Next.js storefront</td><td className="p-4">You own the server, so a missing route is code you write rather than a vendor limit</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogText>
                        <strong>Shopify.</strong> Your storefront reads products, search and the cart from the Storefront API and then <a href="https://shopify.dev/docs/storefronts/headless/bring-your-own-stack" target="_blank" rel="noopener noreferrer" className="text-cognac underline">hands shoppers to Shopify&apos;s checkout</a>. A second API handles customer sign-in and order history. You can use Hydrogen, Shopify&apos;s own toolkit, or any other framework. Our <Link href="/blog/shopify-headless" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">headless Shopify guide</Link> covers the plans, the costs and the choice between them.
                    </BlogText>
                    <BlogText>
                        <strong>Medusa.</strong> There&apos;s no license fee for the main software, which is under <a href="https://github.com/medusajs/medusa/blob/develop/LICENSE" target="_blank" rel="noopener noreferrer" className="text-cognac underline">the MIT open-source license</a>. Some enterprise features now need <a href="https://github.com/medusajs/medusa/blob/develop/ENTERPRISE-LICENSE.md" target="_blank" rel="noopener noreferrer" className="text-cognac underline">a paid agreement</a>, so check that the ones you need are in the free part. You also pay for hosting and a database, and someone has to patch it, back it up and answer when checkout breaks at night.
                    </BlogText>
                    <BlogText>
                        If you&apos;re on a website builder, check <Link href="/blog/which-website-builders-can-go-headless" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">which builders can go headless</Link> first.
                    </BlogText>
                    <h3 id="headless-checkout" className="mt-8 mb-3 text-xl font-bold text-charcoal">What is a headless checkout?</h3>
                    <BlogText>
                        It&apos;s a checkout you design and run yourself, with the payment provider connected behind it. Most stores don&apos;t need one. Going headless with Shopify keeps Shopify&apos;s checkout, which already handles cards, taxes and fraud checks. Build your own only if the standard one blocks a sale you can point to, because you take on testing and security for the most sensitive page you have.
                    </BlogText>
                    <h3 id="examples" className="mt-8 mb-3 text-xl font-bold text-charcoal">Examples of headless setups</h3>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Shopify with a storefront built in Hydrogen, Shopify&apos;s toolkit for developers, on Oxygen, its hosting.</li>
                        <li>Shopify with a Next.js storefront on separate hosting.</li>
                        <li>Medusa with a Next.js storefront, all on servers you pay for.</li>
                        <li>Shopify or BigCommerce for products, with Sanity for guides and campaign pages.</li>
                    </ul>

                    <BlogHeader id="cost">What headless commerce costs</BlogHeader>
                    <BlogText>
                        You keep paying for the commerce platform, and add a storefront on top: the build, replacements for theme apps, sometimes hosting, and upkeep. On Shopify the headless pieces themselves add little, because Hydrogen is free and Oxygen hosting is included in its paid plans. <Link href="/blog/shopify-headless" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Our Shopify guide</Link> prices each line. If you host it elsewhere, see <Link href="/blog/nextjs-hosting-zero-cost" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">what Next.js hosting costs</Link>.
                    </BlogText>

                    <h3 id="our-tiers" className="mb-3 mt-8 text-xl font-bold text-charcoal">What we charge for this work</h3>
                                        <BlogText>
                        We quote headless stores individually, and they usually cost more than our website packages, which start at $1,500, $3,500 and $5,000. Tell us which parts of your store you want to keep and how customers search, sign in and pay. 
                                        </BlogText>
                                        <BlogText>
                                            See the{" "}
                        <Link href="/pricing" className={linkClass}>pricing page</Link>, and the line items that push a
                        project past a standard tier are set out in the{" "}
                        <Link href="/blog/website-rebuild-cost-2026" className={linkClass}>rebuild scoping guide</Link>.
                    </BlogText>

                    <BlogHeader id="seo">Will going headless hurt your SEO?</BlogHeader>
                    <BlogText>
                        It can if pages move or stop showing their content to search engines. Keep the same product and collection addresses where you can, and redirect the ones that change. Make sure each page&apos;s text, price and stock are in the page itself, not only loaded by a script afterwards. Then test product options, filters and sold-out items. Our guide to <Link href="/blog/will-migrating-hurt-my-seo" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">migrations and SEO</Link> lists the checks.
                    </BlogText>

                    <h3 className="mt-8 mb-3 text-xl font-bold text-charcoal">Can AI shopping assistants still find your products?</h3>
                    <BlogText>
                        On Shopify, yes, if your products are published to the right sales channels. Shopify&apos;s docs say <a href="https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/products" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Shopify Catalog is the main way</a> AI shopping channels get your product data, and your products qualify if you publish them to the <a href="https://help.shopify.com/en/manual/shopify-catalog/requirements" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Online Store, Hydrogen or Headless channel</a> (read December 23, 2026). AI crawlers may also read your pages directly, so keep each product&apos;s name, price and stock the same in Shopify and on the storefront.
                    </BlogText>
                    <BlogText>
                        In our test, 16 of 20 headless stores had product details search engines could read straight away, against 20 of 24 theme stores.
                    </BlogText>

                    <BlogHeader id="decision">Questions to answer before you decide</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>What can&apos;t your store do today, and how do you know it costs you sales?</li>
                        <li>Could a theme change, an app or a repair solve it?</li>
                        <li>Which system will hold products, content, customers and orders?</li>
                        <li>Can the storefront reach everything you need through the APIs?</li>
                        <li>Who will update it, test it and fix it at night, and who on your side approves the build?</li>
                        <li>How will you go back if the launch goes wrong?</li>
                        <li>What will it cost over three years, including upkeep?</li>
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
                                <a href={source.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                                    {source.name}
                                </a>
                            </li>
                        ))}
                    </ul>


                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <h2 className="mb-3 font-serif text-3xl">Find out whether headless is justified</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            Tell us what the store has to do. We&apos;ll compare a repair, a better theme and a headless
                            build against that list, and tell you which one we&apos;d pay for.
                        </p>
                        <QuoteModalButton cta="headless_commerce_fit_audit" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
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
