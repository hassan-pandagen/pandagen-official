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
import { spec, asOf } from "@/data/spec-facts";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = dynamicImport(() => import("@/components/ui/CalModalButton"));

const postId = "which-website-builders-can-go-headless";
const postFAQs = blogPosts.find((p) => p.id === postId)?.faqs ?? [];
const canonicalUrl = "https://www.pandacodegen.com/blog/which-website-builders-can-go-headless";

// Every capability claim below is a spec-facts.json entry with the vendor URL it
// was read from and the date it was read. Nothing on this page is asserted from
// memory, because a platform capability goes stale exactly like a price does.
const SPEC_IDS = [
    "shopify-storefront-api-protocol",
    "shopify-storefront-api-content",
    "woocommerce-store-api-scope",
    "woocommerce-rest-api-scope",
    "wix-headless-price",
    "wix-headless-solutions",
    "squarespace-api-scope",
    "gohighlevel-api-scope",
] as const;

const title = "Which Website Builders Can Actually Go Headless in 2026";
const description =
    "Checked against each platform's docs: Shopify, WooCommerce and Wix support headless, " +
    "Webflow and GoHighLevel share content only, and Squarespace shares neither.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: "/blog/which-website-builders-can-go-headless" },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "headless website builder",
        "can squarespace go headless",
        "wix headless",
        "webflow headless",
        "headless woocommerce",
        "shopify storefront api",
        "headless storefront",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-08-18",
        modifiedTime: "2026-12-23",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/which-website-builders-can-go-headless")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            description,
            image: ogImageUrlForPath("/blog/which-website-builders-can-go-headless"),
            datePublished: "2026-08-18T00:00:00-05:00",
            dateModified: "2026-12-23T00:00:00-05:00",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["Headless commerce", "Website migration", "Next.js", "Web APIs"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Research",
            inLanguage: "en-US",
            wordCount: 1500,
            timeRequired: "PT7M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: SPEC_IDS.map((id) => ({
                "@type": "CreativeWork",
                name: `${spec(id).vendor}: ${spec(id).label}`,
                url: spec(id).source,
            })),
            about: [
                { "@type": "Thing", name: "Headless commerce", sameAs: ["https://en.wikipedia.org/wiki/Headless_content_management_system"] },
                { "@type": "Thing", name: "Web API", sameAs: ["https://en.wikipedia.org/wiki/Web_API"] },
            ],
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

/** One row per platform: what its documented APIs return, the plan they need and the published request limit. */
const PLATFORMS = [
    { name: "Shopify", content: "Yes", commerce: "Yes", plan: "Not stated on the API pages we read", limit: "No fixed limit for real shoppers; bots and checkout creation are limited" },
    { name: "WooCommerce", content: "Yes", commerce: "Yes", plan: "No plan; you pay for your own hosting", limit: "None stated; your server is the limit" },
    { name: "Wix", content: "Yes", commerce: "Yes", plan: "Free to start; premium for payments and your own domain", limit: "Not stated on the page we read" },
    { name: "Webflow", content: "Yes", commerce: "No", plan: "Not stated on the API pages we read", limit: "60 or 120 requests a minute by plan; stored (cached) answers don't count" },
    { name: "GoHighLevel", content: "Blog only", commerce: "No", plan: "Every plan, from Starter", limit: "100 requests every 10 seconds, 200,000 a day" },
    { name: "Squarespace", content: "No", commerce: "No", plan: "Commerce Advanced, for your own API key", limit: "300 requests a minute" },
];

const API_LIMIT_SOURCES = [
    ["Webflow: request limits by plan", "https://developers.webflow.com/data/reference/rate-limits"],
    ["Webflow: Content Delivery API", "https://developers.webflow.com/data/docs/working-with-the-cms/content-delivery"],
    ["GoHighLevel: API plans and limits", "https://help.gohighlevel.com/support/solutions/articles/48001060529-highlevel-api"],
    ["Squarespace: API keys and the plan they need", "https://developers.squarespace.com/commerce-apis/authentication-and-permissions"],
    ["Squarespace: request limits", "https://developers.squarespace.com/commerce-apis/rate-limits"],
] as const;

const CELL_TONE: Record<string, string> = {
    Yes: "text-emerald-600 font-bold",
    No: "text-red-600 font-bold",
    "Blog only": "text-orange-600 font-bold",
};

export default function WhichBuildersHeadlessPage() {
    return (
        <>
            <main className="min-h-screen overflow-x-hidden bg-paper pb-10 pt-16 text-charcoal selection:bg-stone-200">
                <article className="mx-auto max-w-3xl rounded-2xl border border-stone-200 bg-white px-8 py-10 shadow-xs md:px-14">
                    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "Headless builders")} />

                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 transition-colors hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Research</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Which website builders can{" "}
                            <span className="italic text-cognac">actually go headless</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            Shopify, WooCommerce and Wix can go headless for both content and a shop. Webflow and
                            GoHighLevel can send some content to a site you host elsewhere, but neither documents a cart or checkout API.
                            Squarespace has APIs for running a store, such as orders and stock, but none that returns your pages or takes a shopper through checkout.
                        </p>
                        <p className="mt-4 text-sm leading-relaxed text-stone-600">
                            Headless means your visitors see a site your developer built, while the platform keeps
                            storing the content, products and orders behind it. You need a developer on every one of
                            these platforms, and you pay for the new site&apos;s hosting on top of the platform&apos;s own plan.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="which-website-builders-can-go-headless" />
                      </div>
                    </header>

                    <BlogAuthor
                        name="Hassan Jamal"
                        role="Co-founder and Lead Engineer"
                        postId="which-website-builders-can-go-headless" published="2026-08-18"
                        readTime="7 min"
                    />

                    <BlogHeader>What each builder&apos;s API can do</BlogHeader>
                    <BlogText>
                        Shopify, WooCommerce and Wix have APIs for both content and a shop. Webflow has one for content only, GoHighLevel for blog posts only, and Squarespace for neither. An API is how one program asks another for data. Here, &ldquo;content&rdquo; means it returns your pages or posts so another site can show them, and &ldquo;shop&rdquo; means it can do all three shop jobs: list products, hold a cart and take the customer to a checkout.
                    </BlogText>
                    <div className="my-8 overflow-x-auto rounded-2xl border border-stone-200" tabIndex={0} role="region" aria-label="API capabilities by website builder">
                        <table className="w-full min-w-[42rem] border-collapse text-left text-sm">
                            <caption className="sr-only">API capabilities, plans and request limits by website builder</caption>
                            <thead className="bg-stone-100 text-charcoal">
                                <tr>
                                    <th scope="col" className="px-4 py-3 font-bold">Platform</th>
                                    <th scope="col" className="px-4 py-3 font-bold">Content</th>
                                    <th scope="col" className="px-4 py-3 font-bold">Shop</th>
                                    <th scope="col" className="px-4 py-3 font-bold">Plan needed</th>
                                    <th scope="col" className="px-4 py-3 font-bold">Request limit</th>
                                </tr>
                            </thead>
                            <tbody>
                                {PLATFORMS.map((p) => (
                                    <tr key={p.name} className="border-t border-stone-200 align-top">
                                        <th scope="row" className="px-4 py-3 font-bold text-charcoal">{p.name}</th>
                                        <td className={`px-4 py-3 ${CELL_TONE[p.content]}`}>{p.content}</td>
                                        <td className={`px-4 py-3 ${CELL_TONE[p.commerce]}`}>{p.commerce}</td>
                                        <td className="px-4 py-3 text-stone-700">{p.plan}</td>
                                        <td className="px-4 py-3 text-stone-600">{p.limit}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        This comes from each vendor&apos;s own API documentation, with Webflow, GoHighLevel and Squarespace plans and limits read on December 23, 2026. The others are dated in the source list. A request is one question the new site asks the platform. Your developer can keep a stored copy of each answer so the site asks less often.
                    </BlogText>

                    <BlogHeader>Do you need to go headless?</BlogHeader>
                    <BlogText>
                        Probably not. The test is whether you can name one thing your current storefront can&apos;t do and that costs you sales or staff time. If you can&apos;t, stay where you are. A small business site or an ordinary shop usually gets more from fixing its theme, apps and images than from a second site to look after. Headless means you pay for the new site (the front end), its hosting and a developer to look after both. Shopify, for example, supports each version of its API for{" "}
                        <a href="https://shopify.dev/docs/api/usage/versioning" target="_blank" rel="noopener noreferrer" className="text-cognac underline">at least 12 months</a>, so your developer has to update the front end regularly. Budget for upkeep every year and not only for the build.{" "}
                        It starts to make sense when the back office works well and the storefront is what holds you back: a build-your-own-product tool the theme can&apos;t do, one catalogue feeding several sites, or pages your team can&apos;t change without breaking something. Our guide to{" "}
                        <Link href="/blog/what-is-headless-commerce" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">what headless commerce is</Link>{" "}
                        goes through the trade-offs, and{" "}
                        <Link href="/blog/shopify-headless" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">the headless Shopify guide</Link>{" "}
                        covers what it costs.
                    </BlogText>
                    <BlogText>
                        Your staff&apos;s day hardly changes. They keep editing products and posts in Shopify, WordPress, Wix or Webflow, and the new site picks up the changes. What does change is page layout: moving a section on the new site is a job for your developer, unless they build an editor for it.
                    </BlogText>
                    <BlogText>Before you sign, ask the developer:</BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 text-stone-700">
                        <li>Who sets up redirects, so old addresses still lead to the right page?</li>
                        <li>Who pays for hosting, and whose name is on the account?</li>
                        <li>Which of our plugins or apps change the storefront today, and what replaces each one?</li>
                        <li>Who updates the site when the platform changes its API, and what does that cost a year?</li>
                        <li>
                            Will our products still reach AI shopping tools? Shopify sends products to channels such as ChatGPT{" "}
                            <a href="https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts" target="_blank" rel="noopener noreferrer" className="text-cognac underline">through its product catalog or Google Merchant Center</a>. That page doesn&apos;t say how a headless store is treated, so ask your developer to confirm it with Shopify and test one product.
                        </li>
                    </ul>

                    <BlogHeader>Shopify: content and shop from one API</BlogHeader>
                    <BlogText>
                        Shopify supports headless fully. Its Storefront API returns {spec("shopify-storefront-api-content").value}, so the shop and the blog can come from one place without a second content system.{" "}
                        Your developer needs to know GraphQL, the query language it uses. A custom storefront hands the customer over to{" "}
                        <a href="https://shopify.dev/docs/storefronts/headless/building-with-the-storefront-api/cart/manage" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Shopify&apos;s checkout through a checkout URL</a>.
                    </BlogText>

                    <BlogHeader>WooCommerce: open, but two APIs and your own hosting</BlogHeader>
                    <BlogText>
                        <Link href="/services/woocommerce" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">WooCommerce</Link>{" "}
                        supports headless through its Store API, which covers products, cart and checkout. Reading products needs no login. Changing a cart needs a temporary password, which your developer sets up. The WordPress REST API supplies the posts and pages.{" "}
                        WooCommerce has a third API, the WooCommerce REST API, for managing the shop from the back office. It has no cart or checkout, so don&apos;t build a storefront on it.
                    </BlogText>
                    <BlogText>
                        You also run the server. That gives you the most freedom of the six and the most upkeep: updates, security and any limits your host sets are yours to deal with.
                    </BlogText>

                    <BlogHeader>Wix: content, shop and bookings, free to start</BlogHeader>
                    <BlogText>
                        Wix Headless covers {spec("wix-headless-solutions").value}. It&apos;s free to start, and Wix says you need a premium plan for payments, in-depth analytics and a custom domain. You can send customers to a checkout page Wix hosts, which saves building one.{" "}
                        If your reason for leaving is speed, headless replaces the pages your visitors see, so it can help if those pages are the slow part. Our{" "}
                        <Link href="/blog/wix-too-slow" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">guide to slow Wix sites</Link>{" "}
                        covers the fixes to try first.
                    </BlogText>

                    <BlogHeader>Webflow: content yes, shop no</BlogHeader>
                    <BlogText>
                        Webflow can feed a site hosted elsewhere. Its{" "}
                        <a href="https://developers.webflow.com/data/docs/working-with-the-cms/content-delivery" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Content Delivery API</a>{" "}
                        returns CMS items for websites, apps and email, and Webflow describes it as suited to high-volume requests. We found no cart or checkout API in its documentation, so a Webflow shop can&apos;t be rebuilt this way.
                    </BlogText>
                    <BlogText>
                        If what you want is to leave Webflow altogether, read{" "}
                        <Link href="/blog/leaving-webflow-2026" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">our notes on leaving Webflow</Link>.
                    </BlogText>

                    <BlogHeader>GoHighLevel: blog posts only</BlogHeader>
                    <BlogText>
                        GoHighLevel can send blog posts to another site. One request lists the titles without the text, and{" "}
                        <a href="https://marketplace.gohighlevel.com/docs/ghl/blogs/get-blog-post-by-id" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Get Blog Post by ID</a>{" "}
                        returns the full post, ready to show on a page. We found nothing that returns funnel or website pages in a form you could reuse.
                    </BlogText>
                    <BlogText>
                        Most owners don&apos;t need that. You can{" "}
                        <Link href="/blog/gohighlevel-keep-crm-replace-website" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">keep GoHighLevel as the CRM and replace only the website</Link>, with its forms and calendars embedded on the new pages. If the pages are just slow, start with{" "}
                        <Link href="/blog/gohighlevel-website-speed" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">the GoHighLevel speed fixes</Link>. Agencies can compare{" "}
                        <Link href="/blog/best-website-builder-for-gohighlevel-agencies" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">builders that work with GoHighLevel</Link>.
                    </BlogText>

                    <BlogHeader>Squarespace: neither</BlogHeader>
                    <BlogText>
                        No, Squarespace can&apos;t go headless. Its documented APIs can read orders and adjust stock, but none of them returns a page or a blog post, and none takes a shopper to checkout from a site you built.
                    </BlogText>
                    <BlogText>
                        So you can&apos;t keep Squarespace and replace only the front end. You&apos;d be moving off it. Our{" "}
                        <Link href="/blog/squarespace-migration-cost" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Squarespace migration cost guide</Link>{" "}
                        shows what that involves.
                    </BlogText>

                    <BlogHeader>What came back when we asked for the data</BlogHeader>
                    <BlogText>
                        WooCommerce data did come back without a login. On December 22, 2026 we sent plain requests to two public sites that run it. Both returned their products through the Store API, and one also returned its blog posts through the WordPress API. This was a small check on public pages, so it says nothing about private stores or the platforms that need a key.
                    </BlogText>

                    <BlogHeader>How we split a store ourselves</BlogHeader>
                    <BlogText>
                        On Panda Patches, Sanity holds the product content, Supabase the order data, and Square takes the payment, so the team can edit a product without touching checkout. Our co-founder Imran owns the store. We moved it from WordPress to Next.js, the tool we build front ends with, and still maintain it. The{" "}
                        <Link href="/work/panda-patches" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Panda Patches project notes</Link>{" "}
                        show how the parts fit.
                    </BlogText>
                    <BlogText>
                        In our experience on that project, the API was the easier part. Redirects, hosting and behaviour hidden in old plugins took more care, which is why they&apos;re on the question list above.
                    </BlogText>

                    <BlogHeader>What to do next on each platform</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 text-stone-700">
                        <li><strong>Shopify:</strong> stay on your theme unless you can name the feature it can&apos;t do. If you can, headless keeps your admin and checkout.</li>
                        <li><strong>WooCommerce:</strong> decide who will run the server and the new front end before you choose a design.</li>
                        <li><strong>Wix:</strong> try Wix Headless with a few real products before you plan a move. It costs nothing to test.</li>
                        <li><strong>Webflow:</strong> use the API for blog or CMS content, and plan a separate shop if you sell.</li>
                        <li><strong>GoHighLevel:</strong> keep the CRM, and test one blog post through the API before you rely on it.</li>
                        <li><strong>Squarespace:</strong> list what you can export, then compare staying with a full move.</li>
                    </ul>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <h2 className="mb-3 font-serif text-3xl">Not sure headless is worth it?</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            Tell us your platform and the one thing your site can&apos;t do today. We&apos;ll tell you
                            whether a theme fix, a headless front end or a move makes sense, including when the answer is to
                            leave it alone. You can also read about our{" "}
                            <Link href="/services/ecommerce" className="font-semibold text-orange-300 underline underline-offset-4">
                                ecommerce work
                            </Link>.
                        </p>
                        <CalModalButton className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
                            Book a 15-minute review <ArrowRight className="h-4 w-4" />
                        </CalModalButton>
                    </section>

                    <BlogFaq faqs={postFAQs} heading="Frequently asked questions" />

                    <BlogHeader>Primary sources</BlogHeader>
                    <BlogText>
                        These are the vendor pages we read, with the date for each. APIs change, so check the page again before you commit to a build.
                    </BlogText>
                    <ul className="my-6 space-y-3 text-sm">
                        {API_LIMIT_SOURCES.map(([label, url]) => (
                            <li key={url} className="border-l-2 border-stone-200 pl-4">
                                <span className="font-bold text-charcoal">{label}</span>
                                {" "}<br />
                                <a href={url} target="_blank" rel="noopener noreferrer" className="break-all text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">{url}</a>
                                <span className="text-stone-500">, read December 23, 2026</span>
                            </li>
                        ))}
                        {SPEC_IDS.map((id) => (
                            <li key={id} className="border-l-2 border-stone-200 pl-4">
                                <span className="font-bold text-charcoal">
                                    {spec(id).vendor}: {spec(id).label}
                                </span>
                                {" "}<br />
                                <a
                                    href={spec(id).source}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="break-all text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac"
                                >
                                    {spec(id).source}
                                </a>
                                <span className="text-stone-500">, read {asOf(id)}</span>
                            </li>
                        ))}
                    </ul>

                    <TopicUpLink postId={postId} />

                    <RelatedPosts currentPostId={postId} />
                </article>
            </main>
        </>
    );
}
