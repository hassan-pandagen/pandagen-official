import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { datasetSchemas } from "@/data/datasets";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Database, Wrench } from "@/components/ui/EditorialIcons";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogList, BlogText, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import ArticleContents from "@/components/blog/ArticleContents";
import MoveOffer from "@/components/blog/MoveOffer";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const QuoteModalButton = dynamicImport(() => import("@/components/ui/QuoteModalButton"));
const PageSpeedAnimation = dynamicImport(() => import("@/components/blog/PageSpeedAnimation"));

const postId = "woocommerce-too-slow";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "WooCommerce Checkout Slow? Causes and Fixes (2026)";
const description =
    "Why WooCommerce checkout, add to cart and wp-admin slow down, how to time each request in your browser, and which fixes to try before a rebuild.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "WooCommerce slow",
        "WooCommerce too slow",
        "WooCommerce speed optimization",
        "slow WooCommerce checkout",
        "WooCommerce Core Web Vitals",
        "WooCommerce performance audit",
        "headless WooCommerce",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-03-25",
        modifiedTime: "2026-12-23",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/woocommerce-too-slow")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "WooCommerce performance documentation", url: "https://developer.woocommerce.com/docs/best-practices/performance/" },
    { name: "WooCommerce caching configuration", url: "https://developer.woocommerce.com/docs/best-practices/performance/configuring-caching-plugins" },
    { name: "WooCommerce HPOS documentation", url: "https://developer.woocommerce.com/docs/features/orders/high-performance-order-storage/" },
    { name: "WooCommerce server requirements", url: "https://woocommerce.com/document/server-requirements/" },
    { name: "WooCommerce Cart and Checkout data flow", url: "https://developer.woocommerce.com/docs/block-development/reference/overview-of-data-flow/" },
    { name: "WooCommerce 8.3.0 release notes (block checkout default)", url: "https://developer.woocommerce.com/2023/11/16/woocommerce-8-3-0-released/" },
    { name: "WooCommerce Cart and Checkout blocks status", url: "https://woocommerce.com/document/woocommerce-store-editing/customizing-cart-and-checkout/" },
    { name: "WooCommerce classic checkout script (source)", url: "https://github.com/woocommerce/woocommerce/blob/trunk/plugins/woocommerce/client/legacy/js/frontend/checkout.js" },
    { name: "WooCommerce shipping rate caching (source)", url: "https://github.com/woocommerce/woocommerce/blob/trunk/plugins/woocommerce/includes/class-wc-shipping.php" },
    { name: "Query Monitor plugin", url: "https://wordpress.org/plugins/query-monitor/" },
    { name: "Chrome DevTools network reference", url: "https://developer.chrome.com/docs/devtools/network/reference" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        ...datasetSchemas("woocommerce-too-slow"),
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            description,
            image: ogImageUrlForPath(`/blog/${postId}`),
            datePublished: "2026-03-25",
            dateModified: "2026-12-23",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["WooCommerce", "WordPress", "Headless commerce", "Core Web Vitals", "Web performance optimization", "Next.js", "E-commerce migration"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "WooCommerce performance",
            keywords: ["WooCommerce slow", "WooCommerce add to cart slow", "WooCommerce checkout slow", "WooCommerce backend slow", "speed up WooCommerce", "WooCommerce Core Web Vitals", "headless WooCommerce"],
            wordCount: 3600,
            timeRequired: "PT14M",
            inLanguage: "en-US",
            about: [
                { "@type": "Thing", name: "WooCommerce", sameAs: ["https://en.wikipedia.org/wiki/WooCommerce", "https://woocommerce.com"] },
                { "@type": "Thing", name: "WordPress", sameAs: ["https://en.wikipedia.org/wiki/WordPress", "https://wordpress.org"] },
                { "@type": "Thing", name: "Core Web Vitals", sameAs: "https://web.dev/articles/vitals" },
                { "@type": "Thing", name: "Headless commerce", sameAs: "https://en.wikipedia.org/wiki/Headless_content_management_system" },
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
            datePublished: "2026-03-25",
            dateModified: "2026-12-23",
            breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` },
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

export default function WooCommerceTooSlowPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "WooCommerce performance")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">WooCommerce performance</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            WooCommerce Too Slow? <span className="italic text-cognac">Diagnose Before You Rebuild</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            A slow WooCommerce store usually has one or two causes you can find. Checkout, add to cart, the
                            admin area and the shop pages each slow down for different reasons, so start with the part
                            that&apos;s slow. Check order storage and shipping Debug mode first. In our test
                            store, saving every order twice and leaving Debug mode on each added a quarter of a second or more.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Requirements and caching rules re-read on WooCommerce&apos;s own pages in December 2026. The add to cart and checkout details come from its docs and source code, read on October 4, 2026, and we timed the requests on a test store on December 7, 2026: <a href="#test-store" className={inlineLinkClass}>see what we measured</a>.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="woocommerce-too-slow" />
                      </div>
                    </header>

                    <BlogAuthor
                        name="Hassan Jamal"
                        role="Co-founder and Lead Engineer"
                        postId="woocommerce-too-slow" published="2026-03-25"
                        readTime="14 min read"
                        bio="Hassan is PandaCodeGen's co-founder and lead engineer. He audits WooCommerce stores layer by layer, from field data down to the database, and rebuilds storefronts as custom Next.js when the measurement supports it."
                        linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/"
                    />


                    <BlogHeader id="start-here">Start with the part that&apos;s slow</BlogHeader>
                    <BlogText>
                        Checkout, add to cart, the admin area and shop pages each slow down for a different reason, so one plugin rarely fixes them all. Most WooCommerce performance issues show up in one place first. Find your row and run its first check. A mini-cart is the small cart box that updates when you click.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Start with the part that's slow">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">What&apos;s slow</th><th scope="col" className="p-4">Usual cause</th><th scope="col" className="p-4">Check this first</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold"><a href="#checkout" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Checkout</a></th><td className="p-4 align-top">Shipping, tax, payment or fraud services answering slowly, or every order being saved twice</td><td className="p-4 align-top">Is shipping Debug mode off, and is order compatibility sync off?</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold"><a href="#add-to-cart" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Add to cart</a></th><td className="p-4 align-top">Each click waits for the server, and plugins add work to it</td><td className="p-4 align-top">Is there more than one mini-cart on the page?</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold"><a href="#admin" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">The admin area</a></th><td className="p-4 align-top">Old order storage, leftover plugin settings, background jobs</td><td className="p-4 align-top">Is High-Performance Order Storage on?</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold"><a href="#causes" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Shop and product pages</a></th><td className="p-4 align-top">Pages not cached, large photos, too many scripts</td><td className="p-4 align-top">Does the page load fast on a second visit while signed out?</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Everything, all day</th><td className="p-4 align-top">A server that&apos;s too small or out of date</td><td className="p-4 align-top">Does your host meet <a href="https://woocommerce.com/document/server-requirements/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">WooCommerce&apos;s requirements</a>?</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        In <a href="#test-store" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">our own test store</a>, saving every order twice added about 330 ms to each order, and shipping Debug mode nearly doubled the wait for a slow shipping rate. Both are quick settings to change, but try them on a staging copy (a private test copy of your store) first. Back up first, change one setting, then time it again. In our experience <a href="#options" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">repairing the store</a> comes before replacing it.
                    </BlogText>
                    <BlogText>
                        Ask your host about the last row, and a developer about the other four. Send them your row from the table and ask them to time it with <a href="#time-cart-and-checkout" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">the steps below</a>.
                    </BlogText>

                    <ArticleContents />

                    <BlogHeader id="add-to-cart">Why is WooCommerce add to cart slow?</BlogHeader>
                    <BlogText>
                        Because every click waits for the server. WordPress starts up, finds the product, checks stock and price, saves the cart and sends back the updated mini-cart. That answer is different for each shopper, so it can&apos;t be cached. Check for a second mini-cart first, then time the request. Bundles, add-ons, subscriptions and upsell plugins all add their own work to the same click.</BlogText>
                    <BlogText>
                        In your browser&apos;s Network panel, a classic store shows the click as <code className="rounded bg-stone-100 px-1.5 py-0.5 text-[0.9em]">wc-ajax=add_to_cart</code>. A store built with blocks sends it to <code className="rounded bg-stone-100 px-1.5 py-0.5 text-[0.9em]">/wc/store/v1/cart/add-item</code> and gets the whole cart back.
                    </BlogText>
                    <BlogText>
                        Which request you see depends on where the button is. On shop and category pages, the
                        &ldquo;Enable AJAX add to cart buttons on archives&rdquo; setting, on by default, sends the <code className="mx-1 rounded bg-stone-100 px-1.5 py-0.5 text-[0.9em]">wc-ajax=add_to_cart</code> request above.
                    </BlogText>
                    <BlogText>
                        On a single product page in a classic theme, the default template submits the product form
                        instead, so the shopper waits for the whole product page to be rebuilt on the server. If
                        &ldquo;Redirect to the cart page after successful addition&rdquo; is ticked under <strong>WooCommerce, Settings, Products</strong>, they wait for the cart page as
                        well. Both settings were read from{" "}
                        <a href="https://github.com/woocommerce/woocommerce/blob/trunk/plugins/woocommerce/includes/admin/settings/class-wc-settings-products.php" target="_blank" rel="noopener noreferrer" className={inlineLinkClass}>WooCommerce&apos;s source code</a>{" "}
                        on October 4, 2026.
                    </BlogText>
                    <BlogText>
                        Work through these in order to find which part of the round trip is responsible:
                    </BlogText>
                    <BlogList
                        items={[
                            "Find out where the delay is: the button reacting, the server replying, or the page updating.",
                            "Try a simple product and one with options. If only the second is slow, look at variations, pricing rules, bundles and add-ons.",
                            "Time the request itself with the steps below, and look for database queries or outside services that take most of it.",
                            "Check for more than one mini-cart on the page. A theme cart, a slide-out cart plugin and a page-builder cart widget each add their own HTML to the add-to-cart response. In our test store a second cart made that response about 3.6 times bigger but added little server time, so check what each cart plugin does on top.",
                            "Check whether analytics or personalization duplicates work after the action.",
                            "Test guest and signed-in states, simple and variable products, and an empty and populated cart.",
                        ]}
                    />

                    <BlogHeader id="checkout">Why is WooCommerce checkout slow?</BlogHeader>
                    <BlogText>
                        Because checkout is worked out fresh for every shopper, and it often has to wait for other companies. WooCommerce&apos;s caching guide says the cart, checkout and account pages must never be cached, so the server does the full job each time. There are three separate waits, and each has its own cause:</BlogText>
                    <BlogList items={[
                        "Opening the page. The server builds the form, the totals and the payment options.",
                        "Changing the address or shipping method. Shipping and tax are worked out again, and shoppers do this several times. A slow carrier service shows up here.",
                        "Pressing Place Order. WooCommerce contacts the payment provider and saves the order. A slow payment or fraud check shows up here.",
                    ]} />
                    <BlogText>
                        Plugins that hook into any of those steps add their time to it.
                    </BlogText>
                    <BlogText>
                        Test each country, shipping method and payment method you offer, because one of them can be slow while the rest are fine.
                    </BlogText>
                    <BlogText>
                        The recalculation request looks different depending on which checkout you run. Since WooCommerce
                        8.3, released in November 2023, new stores get the block-based Cart and Checkout by default,
                        while stores that updated from an earlier version kept the classic shortcode checkout.
                    </BlogText>
                    <BlogText>
                        On the
                        classic checkout, typing in an address field queues a <code className="mx-1 rounded bg-stone-100 px-1.5 py-0.5 text-[0.9em]">wc-ajax=update_order_review</code> request
                        one second after the last keystroke, and changing the shipping method sends it straight away.
                        Each one recalculates shipping, then totals, then rebuilds the order summary and payment section
                        on the server.
                    </BlogText>
                    <BlogText>
                        On the block checkout, address changes go to the Store API&apos;s <code className="mx-1 rounded bg-stone-100 px-1.5 py-0.5 text-[0.9em]">cart/update-customer</code> endpoint
                        inside a batch request, a new shipping method sends another Store API request, and both return
                        the whole cart. Changing the payment method doesn&apos;t send a request on its own. Sources,
                        read October 4, 2026:{" "}
                        <a href="https://developer.woocommerce.com/2023/11/16/woocommerce-8-3-0-released/" target="_blank" rel="noopener noreferrer" className={inlineLinkClass}>the WooCommerce 8.3 release post</a>,{" "}
                        <a href="https://github.com/woocommerce/woocommerce/blob/trunk/plugins/woocommerce/client/legacy/js/frontend/checkout.js" target="_blank" rel="noopener noreferrer" className={inlineLinkClass}>the classic checkout script</a>{" "}
                        and{" "}
                        <a href="https://developer.woocommerce.com/docs/block-development/reference/overview-of-data-flow/" target="_blank" rel="noopener noreferrer" className={inlineLinkClass}>WooCommerce&apos;s Cart and Checkout data flow guide</a>.
                    </BlogText>
                    <BlogText>
                        Shipping rates are one place a checkout can end up waiting on another company. WooCommerce stores
                        the rates it calculates in the customer&apos;s session, keyed to the items and the destination,
                        so it recalculates only when one of those changes. A live-rate extension that asks a carrier for
                        prices makes that call during the recalculation, and the data flow guide lists courier rates
                        and payment APIs among the data that can only come from the server.
                    </BlogText>
                    <BlogText>
                        Check that shipping <strong>Debug mode</strong> is off on a live store. It&apos;s under WooCommerce, Settings, Shipping, Shipping settings. WooCommerce&apos;s own setting text says it
                        bypasses the shipping rate cache, so every recalculation starts from scratch. The caching and the
                        setting are both in{" "}
                        <a href="https://github.com/woocommerce/woocommerce/blob/trunk/plugins/woocommerce/includes/class-wc-shipping.php" target="_blank" rel="noopener noreferrer" className={inlineLinkClass}>WooCommerce&apos;s shipping code</a>.
                    </BlogText>
                    <BlogText>
                        One more thing to rule out before timing anything on a block checkout: a payment gateway that
                        hasn&apos;t declared support for it. WooCommerce&apos;s{" "}
                        <a href="https://woocommerce.com/document/woocommerce-store-editing/customizing-cart-and-checkout/" target="_blank" rel="noopener noreferrer" className={inlineLinkClass}>Cart and Checkout blocks status page</a>{" "}
                        says an incompatible gateway may not appear as a payment option at all, and offers a one-click
                        switch back to the classic checkout.
                    </BlogText>

                    <h3 id="time-cart-and-checkout" className="mt-10 mb-4 text-2xl font-bold text-charcoal">How to time a slow add to cart or checkout</h3>
                    <div data-speakable="true">
                        <BlogText>
                            Time the click, not the whole page. Add to cart and checkout feel slow because of one or two
                            server round trips, and a PageSpeed run of the checkout page measures neither of them. Five
                            steps find which request is slow and what it&apos;s waiting on.
                        </BlogText>
                    </div>
                    <ol className="my-6 list-decimal space-y-3 pl-6 text-lg leading-relaxed text-stone-700">
                        <li>
                            Open Chrome DevTools, go to the Network panel and pick the Fetch/XHR filter. Type <code className="mx-1 rounded bg-stone-100 px-1.5 py-0.5 text-[0.9em]">wc-ajax</code> in the filter box on a
                            classic store, or <code className="mx-1 rounded bg-stone-100 px-1.5 py-0.5 text-[0.9em]">wc/store</code> on a
                            block checkout.
                        </li>
                        <li>
                            Click add to cart, change the address and pick a shipping method. For each request, open
                            the Timing tab and read Waiting (TTFB), which{" "}
                            <a href="https://developer.chrome.com/docs/devtools/network/reference" target="_blank" rel="noopener noreferrer" className={inlineLinkClass}>Chrome&apos;s documentation</a>{" "}
                            defines as the time the browser spends waiting for the first byte of the response. That is
                            your server&apos;s share. If it&apos;s short and the update still feels slow, the delay is in
                            the browser.
                        </li>
                        <li>
                            Repeat as a guest and signed in, with a simple and a variable product, with one item and a
                            full cart, and with each shipping and payment method. Take three runs of each and keep the
                            median.
                        </li>
                        <li>
                            On a staging copy, install{" "}
                            <a href="https://wordpress.org/plugins/query-monitor/" target="_blank" rel="noopener noreferrer" className={inlineLinkClass}>Query Monitor</a>.
                            It lists database queries and outbound HTTP API calls with the time each took, grouped by
                            the plugin responsible, and adds debugging information to the headers of AJAX responses and
                            of REST responses when you&apos;re signed in as an administrator. A slow carrier, tax or
                            fraud service shows up there as an HTTP API call.
                        </li>
                        <li>
                            Switch off the extensions that hook into cart and checkout one at a time on staging, and
                            retime the same requests after each change.
                        </li>
                    </ol>

                    <BlogHeader id="test-store">What we measured on a WooCommerce test store</BlogHeader>
                    <BlogText>
                        In our test store, saving every order twice added about 330 ms to a one-item order, and shipping Debug mode nearly doubled the wait for a slow shipping rate.
                    </BlogText>
                    <BlogText>
                        We built the store on December 7, 2026 and timed the requests above, changing one setting at a time. It ran WordPress 7.1.5, WooCommerce 11.3.1, PHP 8.3, MariaDB 10.11 and the
                        Storefront theme in Docker on one laptop, with a guest buyer paying by Cash on delivery.
                    </BlogText>
                    <BlogText>
                        Each
                        figure is the median of 15 runs, with the fastest and slowest run in brackets. A laptop has no
                        network delay and no other traffic, so a hosted store&apos;s times will be higher. The finding
                        is the difference between settings, not the raw speed. The{" "}
                        <a href="/resources/woocommerce-request-timing.csv" className={inlineLinkClass}>raw results (CSV)</a>{" "}
                        and{" "}
                        <a href="https://github.com/hassan-pandagen/pandagen-official/tree/main/docs/research/datasets/woocommerce-request-timing" target="_blank" rel="noopener noreferrer" className={inlineLinkClass}>the scripts to rerun the test</a>{" "}
                        are published.
                    </BlogText>
                    {[
                        {
                            caption: "Placing an order with HPOS compatibility sync off and on (block checkout, Store API checkout request), measured December 7, 2026",
                            head: ["Order storage", "Place order, median (range)"],
                            rows: [
                                ["HPOS, sync off, 1 item", "488 ms (460 to 557)"],
                                ["HPOS, compatibility sync on, 1 item", "816 ms (744 to 869)"],
                                ["Legacy posts table in charge, sync on, 1 item", "591 ms (561 to 638)"],
                                ["HPOS, sync off, 10 items", "1,296 ms (1,235 to 1,343)"],
                                ["HPOS, compatibility sync on, 10 items", "1,573 ms (1,508 to 1,654)"],
                            ],
                        },
                        {
                            caption: "Checkout recalculation with a simulated carrier rate that waits 250 ms, measured December 7, 2026",
                            head: ["Request", "Flat rate only", "Plus simulated 250 ms carrier rate", "Same, shipping Debug mode on"],
                            rows: [
                                ["Classic update_order_review", "47 ms (45 to 73)", "300 ms (296 to 305)", "552 ms (548 to 580)"],
                                ["Block cart/update-customer, new address", "59 ms (54 to 90)", "312 ms (308 to 321)", "566 ms (561 to 585)"],
                                ["Block cart/update-customer, same address again", "48 ms (46 to 64)", "51 ms (46 to 65)", "556 ms (551 to 567)"],
                            ],
                        },
                        {
                            caption: "Add to cart with the theme's mini-cart only, then with a slide-out cart plugin added, measured December 7, 2026",
                            head: ["Request", "Theme cart only", "Plus slide-out cart"],
                            rows: [
                                ["Classic wc-ajax=add_to_cart", "47 ms (44 to 58), 4.5 KB", "55 ms (47 to 89), 16.1 KB"],
                                ["Classic get_refreshed_fragments", "36 ms (33 to 45), 2.9 KB", "42 ms (37 to 66), 11.3 KB"],
                                ["Block cart/add-item", "61 ms (56 to 130), 4.1 KB", "62 ms (57 to 100), 4.1 KB"],
                            ],
                        },
                    ].map((t) => (
                        <div key={t.caption} className="overflow-x-auto my-6" tabIndex={0} role="region" aria-label={t.caption}>
                            <table className="min-w-[620px] w-full border-collapse border border-stone-300 text-sm">
                                <caption className="caption-top pb-2 text-left text-sm font-semibold text-stone-700">{t.caption}</caption>
                                <thead>
                                    <tr className="bg-stone-100">
                                        {t.head.map((h) => (
                                            <th key={h} className="p-3 text-left font-bold border border-stone-300">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {t.rows.map((r) => (
                                        <tr key={r[0]}>
                                            {r.map((c, i) => i === 0
                                                ? <th key={i} scope="row" className="row-head p-3 border border-stone-300 align-top font-normal">{c}</th>
                                                : <td key={i} className="p-3 border border-stone-300 align-top">{c}</td>)}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ))}
                    <BlogText>
                        <strong>HPOS compatibility sync was the largest cost.</strong> With sync on, WooCommerce writes
                        every order to both the HPOS tables and the old posts tables, and placing an order took about
                        330 ms longer with one item and about 280 ms longer with ten. If your store moved to HPOS
                        and sync is still on, that extra write happens on every order until you turn it off.
                    </BlogText>
                    <BlogText>
                        The legacy
                        row is a store that hasn&apos;t switched yet: the old posts tables are in charge and sync copies
                        each order to HPOS. It sat between the two HPOS results; the test shows that, not why.
                    </BlogText>
                    <BlogText>
                        <strong>Debug mode nearly doubled the cost of a slow shipping rate.</strong> The carrier rate here is
                        simulated: a shipping method that waits 250 ms, standing in for a live carrier call. With Debug
                        mode off, sending the same address again reused WooCommerce&apos;s rate cache and skipped the
                        wait. With Debug mode on, every recalculation took about 500 ms longer than flat rate alone, and
                        repeating the address didn&apos;t help.
                    </BlogText>
                    <BlogText>
                        <strong>A second mini-cart grew the response more than the wait.</strong> The slide-out cart
                        plugin (Side Cart for WooCommerce, free) added four HTML fragments to each classic add-to-cart
                        response, making it about 3.6 times bigger. Server time rose by only 6 to 8 ms on this setup.
                        The block cart&apos;s Store API response didn&apos;t change, because it returns cart data rather
                        than HTML.
                    </BlogText>


                    <BlogHeader id="admin">Why is the WooCommerce backend (wp-admin) slow?</BlogHeader>
                    <BlogText>
                        Often because of the database. A slow admin area (WordPress calls it wp-admin) is a separate problem from a slow shop, and a caching plugin won&apos;t fix it. Check these four in order:
                    </BlogText>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>Order storage.</strong> Older stores save orders alongside pages and blog posts, so the Orders screen slows down as you grow. High-Performance Order Storage (HPOS) gives orders their own tables. Look under WooCommerce, Settings, Advanced, Features.</li>
                        <li><strong>Compatibility sync.</strong> This setting saves each order twice, in the old place and the new one, until you switch it off. It&apos;s there for the move to HPOS, so keep it on while you test and turn it off when every plugin supports the new storage.</li>
                        <li><strong>Settings loaded on every page.</strong> Some plugins make WordPress load their settings on every page, from the <code className="rounded bg-stone-100 px-1.5 py-0.5 text-[0.9em]">wp_options</code> table, and removed plugins often leave theirs behind. Ask your developer to list the largest ones.</li>
                        <li><strong>Background jobs.</strong> Imports, product feeds, backups and scheduled actions compete with your staff for the same server. Look under WooCommerce, Status, Scheduled Actions, and move heavy jobs to the night.</li>
                    </ol>
                    <BlogText>
                        Our guide to <Link href="/blog/how-to-fix-slow-wordpress" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">fixing a slow WordPress site</Link> covers the parts that aren&apos;t specific to WooCommerce.
                    </BlogText>

                    <BlogHeader id="hpos">What HPOS fixes and what it doesn&apos;t</BlogHeader>
                    <BlogText>
                        HPOS speeds up work on orders. It won&apos;t make your product pages load faster. WooCommerce has turned it on for new stores since version 8.2, so an older store may still be on the old storage.
                    </BlogText>
                    <BlogText>
                        Before you switch, try it on a copy of the store. Check that every plugin says it supports HPOS, place an order with each payment method, and keep a way back. If a plugin you need doesn&apos;t support HPOS yet, ask its developer for a date before you switch sync off.
                    </BlogText>

                    <BlogHeader id="causes">Why are my shop and product pages slow? Eight places to look</BlogHeader>
                    <BlogText>
                        Shop pages are usually slow because they aren&apos;t cached, the photos are large or there are too many scripts. Check caching and media first, then the other six. Look at the evidence
                        in the right-hand column before you change anything, because the wrong fix costs time and
                        leaves the store just as slow.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Why are my shop and product pages slow? Eight places to look">
                        <table className="w-full min-w-[980px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Layer</th><th className="p-4">What to inspect</th><th className="p-4">Evidence before changing it</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">Hosting</th><td className="p-4">How many visitors the server handles at once, how much power and memory it has, and how far it is from your customers</td><td className="p-4">Resource graphs, queueing and server traces</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Caching</th><td className="p-4">Saved copies of pages, database results (object cache) and files, in the browser and on a CDN</td><td className="p-4">Whether pages come from a saved copy, and why some don&apos;t</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Extensions</th><td className="p-4">Queries, hooks, assets, scheduled work and remote calls</td><td className="p-4">Profile with controlled enable and disable tests</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Theme and builder</th><td className="p-4">Number of page elements (DOM size), CSS, JavaScript, fonts and template work</td><td className="p-4">Coverage, trace and rendered comparison</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Media</th><td className="p-4">Dimensions, formats, variants, eager loading and CDN delivery</td><td className="p-4">Request waterfall and visual quality checks</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Database</th><td className="p-4">Slow queries, indexes, settings loaded on every page (autoloaded data), sessions and table growth</td><td className="p-4">Query logs, how the database runs each slow query (explain plans) and a list of tables</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Third parties</th><td className="p-4">Analytics, ads, chat, reviews, search and payment scripts</td><td className="p-4">Consent-state waterfall and failure simulation</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Operations</th><td className="p-4">Cron, imports, feeds, backups, scans and concurrent admin work</td><td className="p-4">Job timing, locks, queues and resource overlap</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogText>
                        Two more things are easy to miss.
                    </BlogText>
                    <BlogText>
                        <strong>The cart script.</strong> Many themes put a small cart in the header of every page. Where they do, WooCommerce also loads a script that asks the server for the latest cart, even on your About page, and page caching can&apos;t remove that request.
                    </BlogText>
                    <BlogText>
                        Open a page with no cart on it, look in your browser&apos;s Network panel for <code className="rounded bg-stone-100 px-1.5 py-0.5 text-[0.9em]">wc-cart-fragments</code>, and if it&apos;s there ask your developer to limit it to shop pages. Since <a href="https://developer.woocommerce.com/2023/06/16/best-practices-for-the-use-of-the-cart-fragments-api/" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">WooCommerce 7.8</a> it only loads where a cart is shown or another plugin asks for it.
                    </BlogText>
                    <BlogText>
                        <strong>Product photos.</strong> WooCommerce makes smaller copies of each photo, but it doesn&apos;t limit the size of what you upload or convert it to a lighter format. Google measured <a href="https://developers.google.com/speed/webp/docs/webp_study" target="_blank" rel="noopener noreferrer" className="text-cognac underline">WebP photos</a> at 25 to 34% smaller than JPEG at matched quality, so convert and resize before you upload, or use a plugin or CDN that does it.
                    </BlogText>



                    <BlogHeader>Can AI shopping assistants buy from your store?</BlogHeader>
                    <BlogText>
                        They can, and most use the same checkout as your shoppers. WooCommerce says <a href="https://woocommerce.com/posts/agentic-commerce-payments/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">an AI agent can open your store in its own browser</a>, add a product to the cart and pay by card as a guest. Slow or broken steps in your checkout get in its way too.
                    </BlogText>
                    <BlogText>
                        <a href="https://woocommerce.com/posts/woocommerce-11-4/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">WooCommerce 11.4</a>, announced December 18, 2026, adds a checklist that shows whether assistants can reach, find, understand and buy from your store. Look under WooCommerce, Settings, AI tools. The update changes your database, so try it on a staging copy first. Our guide to <Link href="/blog/google-universal-commerce-protocol-what-it-means-for-your-store" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Google&apos;s Universal Commerce Protocol</Link> covers the shopping setting itself.
                    </BlogText>

                    <BlogHeader id="fix-ladder">How to fix a slow WooCommerce store, in order</BlogHeader>
                    <BlogText>
                        Do the quick settings checks from the first table, then work through this list from the server up. Change one thing at a time so you know what helped.
                    </BlogText>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Back up the store and make a staging copy, a private test copy that shoppers never see. Most managed WordPress hosts can create one for you.</li>
                        <li>Check the server: WooCommerce recommends PHP 8.3 or newer, MySQL 8.0 or MariaDB 10.6 or newer, and a 256 MB memory limit.</li>
                        <li>Fix errors and failed background jobs.</li>
                        <li>Set up page caching, and make sure the cart, checkout and account pages are never cached. <a href="https://developer.woocommerce.com/docs/best-practices/performance/configuring-caching-plugins/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">WooCommerce&apos;s caching guide</a> lists what to exclude.</li>
                        <li>Shrink the largest images, then remove scripts you don&apos;t use.</li>
                        <li>Switch plugins off one at a time on staging, and time the slow request after each one.</li>
                        <li>Test search, product options, checkout and emails again before you go live.</li>
                    </ol>
                    <BlogText>
                        A faster home page is no use if checkout breaks. Our guide to <Link href="/blog/how-to-speed-up-your-website" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">speeding up a website</Link> covers the page-level steps in more detail.
                    </BlogText>

                    <BlogHeader id="score">What PageSpeed score should a WooCommerce store get?</BlogHeader>
                    <BlogText>
                        There&apos;s no standard score for WooCommerce. A <Link href="/blog/how-to-achieve-100-pagespeed" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Lighthouse score</Link> of 90 or more is the tool&apos;s &quot;good&quot; band, and it isn&apos;t a Google ranking rule. Use it to find causes, and use the real-visitor figures in PageSpeed Insights to see whether shoppers feel the problem.
                    </BlogText>
                    <BlogText>
                        The score also misses the slowest moments in a store, because it never clicks Add to cart or places an order. Time those yourself with <a href="#time-cart-and-checkout" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">the five steps above</a>. See <Link href="/blog/core-web-vitals-explained" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Core Web Vitals explained</Link> for what each figure means, and <Link href="/blog/how-website-speed-affects-seo" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">how speed affects search</Link> for how much Google cares.
                    </BlogText>

                    <div className="my-10">
                        <PageSpeedAnimation />
                    </div>

                    <BlogHeader id="options">Repair it, change the front end, or replace it?</BlogHeader>
                    <BlogText>
                        Repair first. The fixes on this page usually cost less than a new store, and they show you whether the platform is really the problem.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Repair it, change the front end, or replace it?">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Option</th><th scope="col" className="p-4">Choose it when</th><th scope="col" className="p-4">What it costs you</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Repair WooCommerce</th><td className="p-4 align-top">The slow part is something you can change, and the store does what you need</td><td className="p-4 align-top">You keep looking after plugins and updates</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Keep WooCommerce, build a new front end (headless)</th><td className="p-4 align-top">The admin works well, but the shop pages can&apos;t be made fast enough</td><td className="p-4 align-top">Two systems to run. A slow checkout or database stays slow</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Replace WooCommerce</th><td className="p-4 align-top">Daily work no longer fits it, or repairs have been tried and little changed</td><td className="p-4 align-top">Moving products, customers and orders, and retraining staff</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Stay and repair if your catalog is small and still changing, if you rely on WooCommerce plugins with no equivalent elsewhere, or if nobody will look after a custom site. Consider moving if real-visitor figures stay poor on phones after repairs, or if nobody can say what would break when a plugin is removed.
                    </BlogText>
                    <BlogText>
                        Read <Link href="/blog/what-is-headless-commerce" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">what headless commerce means</Link>, <Link href="/blog/woocommerce-vs-custom-website" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">WooCommerce compared with a custom build</Link> or <Link href="/blog/woocommerce-migration-cost" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">what a WooCommerce migration costs</Link> for the option you&apos;re weighing. If the store is quick but few people buy, start with <Link href="/blog/woocommerce-low-conversion-rate" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">low WooCommerce conversion rates</Link> instead.
                    </BlogText>

                    <BlogHeader id="provider">What to ask before you pay someone to speed it up</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>What will you measure before you change anything, and can I see it?</li>
                        <li>Which pages, phones and checkout steps will you test?</li>
                        <li>How will you tell the server, the database, plugins and outside services apart?</li>
                        <li>What has to be fast, and still work, before I sign it off?</li>
                        <li>How do we undo a change that goes wrong?</li>
                        <li>Who looks after the hosting and updates afterwards?</li>
                    </ul>
                    <BlogText>
                        Our answers are on the <Link href="/services/woocommerce" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">WooCommerce service page</Link>, and you can see finished work in our <Link href="/work" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">case studies</Link>.
                    </BlogText>

                    <BlogHeader id="terms">What we charge</BlogHeader>
                    <BlogText>
                        Our websites start at $1,500, $3,500 and $5,000, paid 30 percent at the start and 70 percent when the work is delivered. A smaller repair is quoted on its own; there&apos;s no minimum project size. The code and accounts are yours once you&apos;ve paid in full. Not sure which row you&apos;re in? Send us your address for a free written check before you pay for any work.
                    </BlogText>
                    <BlogText>
                        Where we agree a speed target, your quote names the pages and the score, and each page has to pass three times on phone and desktop. It&apos;s a test score, so it doesn&apos;t guarantee rankings or sales. The <Link href="/pricing" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">pricing page</Link> lists what each package includes.
                    </BlogText>


                    <MoveOffer platform="WooCommerce" />
                    {postFAQs.length > 0 && (
                        <>
                            <BlogFaq faqs={postFAQs} heading="Frequently asked questions" id="faq" />
                        </>
                    )}

                    <BlogHeader id="primary-sources">Primary sources</BlogHeader>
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
                        <Wrench className="mb-4 h-11 w-11 text-cognac" />
                        <h2 className="mb-3 font-serif text-3xl">Get evidence before choosing the fix</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            We&apos;ll find the slow paths, see where one system hands off to another, and agree what done looks like before we recommend
                            optimization, headless WooCommerce or a full migration.
                        </p>
                        <QuoteModalButton cta="woocommerce_speed_plan" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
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
