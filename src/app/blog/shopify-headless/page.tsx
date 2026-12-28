import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { GitBranch } from "@/components/ui/EditorialIcons";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogText } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import { asOf, spec } from "@/data/spec-facts";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const QuoteModalButton = dynamicImport(() => import("@/components/ui/QuoteModalButton"));

const postId = "shopify-headless";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
// 3 Oct 2026: retargeted to cost. Search Console showed Google testing this page for
// "shopify headless pricing", "headless shopify cost" and "how much does shopify
// headless cost" (10–30 Aug, around position 35), then dropping it: the page refused
// to give a cost. It now answers with dated vendor line items and our own price,
// still without inventing a market price band. The general "what is headless
// commerce" questions belong to /blog/what-is-headless-commerce.
const title = "Headless Shopify Cost in 2026: Plans, Hosting and Build";
const description =
    "What headless Shopify costs in 2026, line by line: your plan, Hydrogen and Oxygen at no extra charge, the build, apps and the upkeep most quotes leave out.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "headless Shopify cost",
        "Shopify headless pricing",
        "is Shopify Oxygen free",
        "headless Shopify without Plus",
        "Hydrogen vs Next.js cost",
        "Shopify headless migration",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-02-15",
        modifiedTime: "2026-12-23",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/shopify-headless")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    {
        name: "Shopify: headless benefits, tradeoffs and fit",
        url: "https://www.shopify.com/enterprise/blog/what-is-headless-commerce",
    },
    { name: "Shopify pricing (US)", url: spec("shopify-plan-basic").source },
    { name: "Shopify: Hydrogen and Oxygen fundamentals, supported plans", url: spec("shopify-oxygen-hosting").source },
    { name: "Shopify App Store: Headless channel", url: spec("shopify-headless-channel-price").source },
    { name: "Shopify API versioning", url: spec("shopify-api-version-support").source },
    { name: "Shopify Storefront API reference", url: "https://shopify.dev/docs/api/storefront/latest" },
    { name: "Vercel pricing", url: spec("vercel-pro-price").source },
    {
        name: "Shopify Hydrogen and Oxygen getting started",
        url: "https://shopify.dev/docs/storefronts/headless/hydrogen/getting-started",
    },
    {
        name: "Shopify: SEO for Hydrogen",
        url: "https://shopify.dev/docs/storefronts/headless/legacy/hydrogen/seo",
    },
    {
        name: "Shopify: custom headless analytics migration",
        url: "https://shopify.dev/docs/storefronts/headless/legacy/hydrogen/migrate/cookies-custom-setup",
    },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            image: ogImageUrlForPath("/blog/shopify-headless"),
            description,
            datePublished: "2026-02-15",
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
            articleSection: "Shopify costs",
            inLanguage: "en-US",
            about: [
                { "@type": "Thing", name: "Shopify", sameAs: ["https://en.wikipedia.org/wiki/Shopify"] },
                { "@type": "Thing", name: "Ecommerce", sameAs: ["https://en.wikipedia.org/wiki/E-commerce"] },
                { "@type": "Thing", name: "Web performance", sameAs: ["https://en.wikipedia.org/wiki/Web_performance"] },
            ],
            wordCount: 2100,
            timeRequired: "PT9M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: sources.map((source) => ({ "@type": "CreativeWork", ...source })),
        },
        {
            "@type": "WebPage",
            "@id": "https://www.pandacodegen.com/blog/shopify-headless#webpage",
            url: "https://www.pandacodegen.com/blog/shopify-headless",
            name: title,
            description,
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            breadcrumb: { "@id": "https://www.pandacodegen.com/blog/shopify-headless#breadcrumb" },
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

// "$29/mo billed yearly", the first sentence of a Shopify plan's registry qualifier.
const yearly = (id: string) => (spec(id).qualifier ?? "").split(". ")[0];

const sourceLinkClass =
    "font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac";
const inlineLinkClass = "font-medium text-cognac hover:underline";

export default function ShopifyHeadlessPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/shopify-headless#breadcrumb"} items={postCrumbs(postId, "Headless Shopify cost")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Shopify costs</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Headless Shopify cost in 2026: <span className="italic text-cognac">every line on the bill</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            Headless means the shop your customers see is built separately from Shopify, which still runs products, orders and checkout. Going headless adds no Shopify charge. You still pay for your plan (Basic is {spec("shopify-plan-basic").value}), and Shopify&apos;s headless tools and hosting are free on
                            paid plans. What costs money is building the new storefront, from $5,000 with us, and
                            looking after it every year. You don&apos;t need Shopify Plus, and most stores don&apos;t need to go headless, because a theme already does what they need. You can also <a href="#headless-to-native" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">go back to a normal theme</a> later.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Prices and plan rules read from Shopify&apos;s own pages in {asOf("shopify-plan-basic")}, as
                            shown to a US visitor. Shopify sets plan prices by country.
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-stone-600">
                            We build headless Shopify stores, so we have an interest here. That&apos;s why this page also
                            says when not to do it.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="shopify-headless" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="shopify-headless" published="2026-02-15" readTime="9 min read" />

                    <BlogHeader id="cost-line-by-line">Headless Shopify cost, line by line</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Shopify charges nothing extra for going headless. The build and the upkeep are the real
                            cost. The first four lines are Shopify&apos;s own prices, for the US, read in {asOf("shopify-plan-basic")}. The last four depend on your store, which is why quotes differ
                            so much.
                        </BlogText>
                    </div>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Headless Shopify cost by line">
                        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Line</th><th className="p-4">What you pay</th><th className="p-4">What to know</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr>
                                    <th scope="row" className="row-head p-4 font-bold">Shopify plan</th>
                                    <td className="p-4">
                                        Basic {spec("shopify-plan-basic").value} ({yearly("shopify-plan-basic")}), Grow {spec("shopify-plan-grow").value} ({yearly("shopify-plan-grow")}),
                                        Advanced {spec("shopify-plan-advanced").value} ({yearly("shopify-plan-advanced")}), Plus from {spec("shopify-plan-plus").value}
                                    </td>
                                    <td className="p-4">The plan you&apos;d pay for anyway. Going headless doesn&apos;t force you onto a higher one.</td>
                                </tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Hydrogen</th><td className="p-4">$0</td><td className="p-4">{spec("shopify-hydrogen-license").value}. Shopify&apos;s free toolkit for building the storefront. You can host it on Oxygen or anywhere else.</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Oxygen hosting</th><td className="p-4">No extra charge</td><td className="p-4">On {spec("shopify-oxygen-hosting").value.replace("no extra charge on paid plans: ", "")}. Oxygen is Shopify&apos;s hosting for Hydrogen stores.</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Headless channel and Storefront API</th><td className="p-4">Free channel</td><td className="p-4">The connection that lets your new storefront read products and take orders from Shopify. Shopify doesn&apos;t cap normal shopper visits, but it caps how many checkouts can start each minute. Tell your developer before a very big sale.</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Hosting outside Oxygen</th><td className="p-4">Vercel Pro {spec("vercel-pro-price").value}, plus usage</td><td className="p-4">Only if you don&apos;t use Oxygen, for example because you build in Next.js. <Link href="/blog/nextjs-hosting-zero-cost" className={inlineLinkClass}>What Vercel really costs</Link> breaks down the usage side.</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Storefront apps</th><td className="p-4">Varies</td><td className="p-4">Apps that add boxes or buttons to your pages need replacing or rebuilding. <Link href="/blog/shopify-app-costs-real-monthly-bill" className={inlineLinkClass}>Audit the app bill first</Link>.</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">The build</th><td className="p-4">Your written quote</td><td className="p-4">Ours starts at the Scale tier, $5,000. A store with its own content system, search, accounts and migration is quoted after a scoping call.</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Upkeep</th><td className="p-4">Your team&apos;s or a supplier&apos;s time</td><td className="p-4">Shopify changes how other software connects to it every three months, so a developer has to update the store at least once a year, plus security updates and fixes.</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogText>
                        Want your own figure? <Link href="/contact" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Send us your store link and app list</Link>, and we&apos;ll tell you whether to fix the theme or go headless, and what each would cost.
                    </BlogText>

                    <BlogHeader id="cost-factors">What decides the cost of a headless Shopify build?</BlogHeader>
                    <BlogText>
                        Six cost factors set the price: how many page types you need, what your apps do, who edits the site, how many countries you sell in, how many old addresses you move and how custom the design is.
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>How many page types you need.</strong> A home page, collection page and product page are the minimum. Search, customer accounts, a blog and landing pages each add work.</li>
                        <li><strong>What your apps do today.</strong> A developer has to reconnect or replace reviews, subscriptions, bundles and loyalty. This is often the biggest surprise, so <Link href="/blog/shopify-app-costs-real-monthly-bill" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">list what each app does and costs</Link> first.</li>
                        <li><strong>Who edits the site.</strong> If your team wants to build pages without a developer, you need a separate content editor, also called a headless CMS.</li>
                        <li><strong>How many countries and languages you sell in.</strong></li>
                        <li><strong>Moving the old addresses.</strong> The more pages you have, the more redirects to plan and test.</li>
                        <li><strong>How custom the design is.</strong></li>
                    </ul>
                    <BlogText>
                        Our builds start at the Scale tier, $5,000, and take 3 to 6 weeks at that size. A store with its own content editor, search, customer accounts and migration usually costs more, and we quote it in writing after a call. The quote lists the page types, each app to reconnect, the addresses to move and the yearly upkeep. Our own care plan starts at $500 a month.
                    </BlogText>

                    <BlogHeader id="after-launch">What you keep paying after launch</BlogHeader>
                    <BlogText>
                        Your Shopify plan, any apps, hosting if you don&apos;t use Shopify&apos;s, and someone&apos;s time. Shopify releases a new version of its API every three months and supports each one for at least 12 months. So the store needs at least one upgrade a year, or parts of it can stop working.
                    </BlogText>
                    <BlogText>
                        For a first-year floor, take Basic at $39 a month, billed monthly ($468 a year), and our $5,000 starting price: $5,468 before apps, upkeep and anything beyond that starting scope. Ask for a yearly upkeep figure in the same quote as the build. If nobody can give you one, you&apos;re comparing half a price.
                    </BlogText>

                    <BlogHeader id="oxygen-free">Oxygen hosting pricing, and do you need Shopify Plus?</BlogHeader>
                    <BlogText>
                        Oxygen hosting adds no charge on paid plans, and you don&apos;t need Shopify Plus. Oxygen is Shopify&apos;s own hosting for headless stores built with Hydrogen, its free toolkit. Shopify&apos;s docs say it&apos;s <a href="https://shopify.dev/docs/storefronts/headless/hydrogen/fundamentals" target="_blank" rel="noopener noreferrer" className="text-cognac underline">available at no extra charge on paid plans</a>: Starter, Basic, Grow, Advanced, Plus, and Pause and build. It isn&apos;t available on Agentic plans.
                    </BlogText>
                    <BlogText>
                        <span id="plus" />So no, you don&apos;t need Plus, which starts at {spec("shopify-plan-plus").value}. The number of shareable preview sites (private copies for testing) you get differs by plan, so check that before you promise one to your team.
                    </BlogText>
                    <BlogText>
                        Oxygen limits how big your storefront&apos;s code can be and how much work each visit can use. For your developer: 10 MB or less for the app, 30 seconds of CPU time per request and 128 MB of memory (read 14 December 2026). They&apos;re limits to design around, not extra charges.
                    </BlogText>

                    <BlogHeader id="which-path">Hydrogen, Next.js or a theme: which one?</BlogHeader>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Hydrogen, Next.js or a theme: which one?">
                        <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Option</th><th scope="col" className="p-4">Good fit when</th><th scope="col" className="p-4">Hosting cost</th><th scope="col" className="p-4">Who looks after it</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Shopify theme</th><td className="p-4 align-top">A theme can do what you need</td><td className="p-4 align-top">Included in your plan</td><td className="p-4 align-top">Mostly Shopify</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Hydrogen on Oxygen</th><td className="p-4 align-top">You need a custom storefront and nothing outside Shopify is complicated</td><td className="p-4 align-top">No extra charge</td><td className="p-4 align-top">Your developer, using Shopify&apos;s tools</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Next.js on Vercel</th><td className="p-4 align-top">The store shares a site with other content or systems, or your team already uses Next.js</td><td className="p-4 align-top">{spec("vercel-pro-price").value}, plus usage</td><td className="p-4 align-top">Your developer, for everything</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Both headless options use the same Shopify data and send shoppers to the same Shopify checkout. Pick by who will run it, not by the hosting price.
                    </BlogText>

                    <BlogHeader id="is-it-worth-it">Is headless Shopify worth it?</BlogHeader>
                    <BlogText>
                        For most stores, no. A headless store is a software project, not a settings page. We build them, so we&apos;d earn more by telling you otherwise.
                    </BlogText>
                    <BlogText>
                        It can be worth it when a theme can&apos;t do something your sales depend on:
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>A product builder or buying journey that apps and theme settings can&apos;t handle</li>
                        <li>One site that combines the shop with other systems or a lot of content</li>
                        <li>The same shop shown on a website, an app and in-store screens</li>
                        <li>Your own developers who need to release changes on their own schedule</li>
                    </ul>
                    <BlogText>
                        <strong>You also need a developer, on your team or on a yearly upkeep agreement, to look after it once it&apos;s live.</strong> Without that, a better theme is the right choice at any size.
                    </BlogText>
                    <BlogText>
                        Here&apos;s what you give up:
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>The theme editor.</strong> You need a developer for layout changes, unless you pay for a separate editor.</li>
                        <li><strong>One-click apps on the storefront.</strong> A developer has to connect each review, loyalty or upsell app.</li>
                        <li><strong>Easy previews.</strong> You can&apos;t just copy the theme and try something. Your developer sets up a test site.</li>
                        <li><strong>Built-in tracking and cookie consent.</strong> Both need setting up again.</li>
                    </ul>
                    <BlogText>
                        Headless isn&apos;t faster by default either. In <Link href="/blog/what-is-headless-commerce#what-we-measured" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">our test of 44 live stores</Link>, loading times for real shoppers were about the same on headless and theme stores. If speed is the problem, start with <Link href="/blog/shopify-store-speed-optimization" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Shopify speed fixes</Link>, <Link href="/blog/shopify-dawn-theme-slow" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">a slow Dawn theme</Link> or <Link href="/blog/shopify-plus-still-slow" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">why Plus stores can still be slow</Link>.
                    </BlogText>

                    <BlogHeader id="apps">Which Shopify apps stop working?</BlogHeader>
                    <BlogText>
                        Apps that add something to your pages: review widgets, upsell boxes, cookie banners, chat buttons and page builders. Some have a headless version, so ask each vendor. Apps that work behind the scenes, such as order management, shipping and accounting, usually keep working.
                    </BlogText>
                    <BlogText>
                        For each app, ask: can the new storefront get its data, can it show what customers see today, and does it still work at checkout?
                    </BlogText>

                    <BlogHeader id="seo">Will going headless hurt your SEO?</BlogHeader>
                    <BlogText>
                        It can if addresses change or the new pages load without their content. <a href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Google says</a> rankings can move for a while after a big site change. Before launch:
                    </BlogText>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Save a list of every page on the old store.</li>
                        <li>Redirect every address that changes, and test each redirect.</li>
                        <li>Ask your developer to confirm that product names, prices and stock are in the page when it first loads, so Google and AI crawlers can read them.</li>
                        <li>Keep the product feed for Google Shopping matched to the new pages.</li>
                        <li>Watch Search Console for the first few weeks.</li>
                    </ol>
                    <BlogText>
                        <Link href="/blog/will-migrating-hurt-my-seo" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">What happens to rankings in a migration</Link> goes further.
                    </BlogText>

                    <h3 className="mt-8 mb-3 text-xl font-bold text-charcoal">Can ChatGPT and other AI assistants still show your products?</h3>
                    <BlogText>
                        Yes. Shopify sends product data to AI shopping channels mainly through <a href="https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/products" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Shopify Catalog</a>, not your theme. Products qualify when you publish them to the <a href="https://help.shopify.com/en/manual/shopify-catalog/requirements" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Online Store, Hydrogen or Headless channel</a> and their page has a public address (read December 23, 2026). AI crawlers can also read your pages directly, so ask your developer to keep prices and stock on the storefront matched to Shopify.
                    </BlogText>

                    <BlogHeader id="analytics">Tracking and cookie consent</BlogHeader>
                    <BlogText>
                        A headless store doesn&apos;t bring your theme&apos;s tracking with it. Hydrogen has a supported way to send data to Shopify&apos;s reports. Shopify documents a custom setup for other tools but says it isn&apos;t officially supported. Decide this before you choose between Hydrogen and Next.js, and test that each sale is counted once. If you advertise on Facebook or Instagram, read <Link href="/blog/fix-meta-ad-tracking-2026" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">how to fix Meta ad tracking</Link> too.
                    </BlogText>

                    <BlogHeader id="sequence">How a headless Shopify project runs</BlogHeader>
                    <BlogText>
                        A project runs in seven steps, from listing what the store does today to launching with the old theme ready as a way back.
                    </BlogText>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>List what the current store does:</strong> page types, apps, scripts and custom features. The quote comes from this list.</li>
                        <li><strong>Agree on the targets in writing.</strong> We use a speed score of 90 or more in Google&apos;s Lighthouse test on the pages named in the scope, tested three times on phone and desktop. That&apos;s a target to build to, not something headless gives you by itself.</li>
                        <li><strong>Connect to Shopify and build with your real products,</strong> including sold-out items and long option lists.</li>
                        <li><strong>Map the old addresses to the new ones.</strong></li>
                        <li><strong>Test on a private site:</strong> cart, discounts, payment methods, emails and tracking.</li>
                        <li><strong>Decide in advance what would make you go back,</strong> and who makes that call.</li>
                        <li><strong>Launch, with the old theme kept ready</strong> until you&apos;re sure.</li>
                    </ol>
                    <BlogText>
                        Checkout stays with Shopify throughout, so its payment and fraud tools keep working.
                    </BlogText>

                    <BlogHeader id="headless-to-native">Can you go back from headless to a normal Shopify theme?</BlogHeader>
                    <BlogText>
                        Yes. Your products, orders and customers stay in Shopify the whole time, so moving from headless back to a normal (native) theme is work on the storefront only:
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>Addresses:</strong> Shopify themes use fixed patterns such as /products/ and /collections/. Redirect anything that used a different pattern.</li>
                        <li><strong>Apps:</strong> install the theme versions of your review, search and loyalty apps again.</li>
                        <li><strong>Content:</strong> move pages and articles out of the separate editor into Shopify.</li>
                        <li><strong>Tracking:</strong> go back to Shopify&apos;s built-in setup, and remove the custom one so sales aren&apos;t counted twice.</li>
                    </ul>
                    <BlogText>
                        It makes sense when nobody is left to maintain the headless store, or a theme now covers what you built it for.
                    </BlogText>

                    <BlogHeader id="tracker">When we last checked each price</BlogHeader>
                    <BlogText>
                        Every price above comes from the company&apos;s own page. This table shows the date we last read each one.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Cost lines and the date each was last read">
                        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Cost line</th><th className="p-4">What the vendor&apos;s page says</th><th className="p-4">Last read</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">Shopify Basic, Grow and Advanced</th><td className="p-4">{spec("shopify-plan-basic").value}, {spec("shopify-plan-grow").value} and {spec("shopify-plan-advanced").value}, US prices</td><td className="p-4">{spec("shopify-plan-basic").verifiedAt}</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Shopify Plus</th><td className="p-4">From {spec("shopify-plan-plus").value}</td><td className="p-4">{spec("shopify-plan-plus").verifiedAt}</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Oxygen hosting</th><td className="p-4">No extra charge on paid plans; not on Agentic plans</td><td className="p-4">2026-12-23</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Oxygen worker limits</th><td className="p-4">10 MB or less, 30 seconds of CPU time per request, 128 MB of memory</td><td className="p-4">2026-12-14</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Headless channel</th><td className="p-4">Free on the Shopify App Store</td><td className="p-4">2026-12-14</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Storefront API, buyer traffic</th><td className="p-4">No fixed request-per-minute limit; checkout creation is throttled per minute</td><td className="p-4">2026-12-14</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Shopify API versions</th><td className="p-4">A new version every three months, each supported for at least 12 months</td><td className="p-4">2026-12-14</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Vercel Pro</th><td className="p-4">{spec("vercel-pro-price").value}, plus usage</td><td className="p-4">{spec("vercel-pro-price").verifiedAt}</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <GitBranch className="mb-4 h-11 w-11 text-amber-300" />
                        <h2 className="mb-3 text-3xl font-bold">Is headless right for your store?</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            Send us your store link, your app list and what the current theme can&apos;t do. We&apos;ll tell
                            you whether to fix the theme or go headless, and what each would cost.
                        </p>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            Our published Scale tier starts at $5,000. A headless storefront with its own content system,
                            search, customer accounts and migration usually goes beyond Scale and is quoted after a scoping
                            call. The code and accounts are yours once you&apos;ve paid in full. Scope, third-party costs and acceptance terms are agreed in writing before work starts. See the{" "}
                            <Link href="/services/ecommerce" className="font-medium text-amber-300 hover:underline">ecommerce development service</Link> and the{" "}
                            <Link href="/pricing" className="font-medium text-amber-300 hover:underline">pricing page</Link>.
                        </p>
                        <QuoteModalButton cta="shopify_headless_migration_plan" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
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
