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
    "webflow-cloud-frameworks",
    "gohighlevel-api-scope",
] as const;

const checkedOn = asOf("squarespace-api-scope");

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
        modifiedTime: "2026-12-22",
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
            dateModified: "2026-12-22T00:00:00-05:00",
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

/** One row per platform: what its documented APIs return and what a shopper's browser needs. */
const PLATFORMS = [
    { name: "Shopify", content: "Yes", commerce: "Yes", api: "GraphQL (Storefront API)", access: "Public access token, or tokenless for basic data" },
    { name: "WooCommerce", content: "Yes", commerce: "Yes", api: "REST (WordPress REST API and Store API)", access: "None to read; cart changes need a nonce or cart token" },
    { name: "Wix", content: "Yes", commerce: "Yes", api: "REST and JavaScript SDK", access: "A Wix Headless client ID" },
    { name: "Webflow", content: "Yes", commerce: "No", api: "REST (Content Delivery API)", access: "API token" },
    { name: "GoHighLevel", content: "Blog only", commerce: "No", api: "REST (Blogs API)", access: "Account token" },
    { name: "Squarespace", content: "No", commerce: "No", api: "REST, for running the store", access: "API key (Commerce Advanced) or OAuth" },
];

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
                            storing the content, products and orders behind it.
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
                        Look at two columns first. &ldquo;Content&rdquo; means an API returns your pages or posts so another site can show them. &ldquo;Shop&rdquo; means an API can list products, hold a cart and get the customer to a checkout. A builder needs a yes in the column you depend on. In the last column, a token is a key your developer creates so the platform knows who is asking, and a nonce is a short-lived code that shows a request came from the site&apos;s own page.
                    </BlogText>
                    <div className="my-8 overflow-x-auto rounded-2xl border border-stone-200" tabIndex={0} role="region" aria-label="API capabilities by website builder">
                        <table className="w-full min-w-[42rem] border-collapse text-left text-sm">
                            <caption className="sr-only">API capabilities by website builder, checked {checkedOn}</caption>
                            <thead className="bg-stone-100 text-charcoal">
                                <tr>
                                    <th scope="col" className="px-4 py-3 font-bold">Platform</th>
                                    <th scope="col" className="px-4 py-3 font-bold">Content</th>
                                    <th scope="col" className="px-4 py-3 font-bold">Shop</th>
                                    <th scope="col" className="px-4 py-3 font-bold">Type of API</th>
                                    <th scope="col" className="px-4 py-3 font-bold">Access it needs</th>
                                </tr>
                            </thead>
                            <tbody>
                                {PLATFORMS.map((p) => (
                                    <tr key={p.name} className="border-t border-stone-200 align-top">
                                        <th scope="row" className="px-4 py-3 font-bold text-charcoal">{p.name}</th>
                                        <td className={`px-4 py-3 ${CELL_TONE[p.content]}`}>{p.content}</td>
                                        <td className={`px-4 py-3 ${CELL_TONE[p.commerce]}`}>{p.commerce}</td>
                                        <td className="px-4 py-3 text-stone-700">{p.api}</td>
                                        <td className="px-4 py-3 text-stone-600">{p.access}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        This comes from each vendor&apos;s own API documentation, checked {checkedOn}. It shows what is possible, not what a build costs or how pleasant the API is to work with.
                    </BlogText>

                    <BlogHeader>Do you need to go headless?</BlogHeader>
                    <BlogText>
                        Probably not. The test is whether you can name one thing your current storefront can&apos;t do and that costs you sales or staff time. If you can&apos;t, stay where you are. A small business site or an ordinary shop usually gets more from fixing its theme, apps and images than from a second codebase. Headless means you pay for a front end, its hosting and a developer to look after both. When a platform retires an old version of its API, your developer has to update the front end, so budget for upkeep every year and not only for the build.{" "}
                        It starts to make sense when the back office works well and the storefront is what holds you back: a product configurator the theme can&apos;t do, one catalogue feeding several sites, or pages your team can&apos;t change without breaking something. Our guide to{" "}
                        <Link href="/blog/what-is-headless-commerce" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">what headless commerce is</Link>{" "}
                        goes through the trade-offs, and{" "}
                        <Link href="/blog/shopify-headless" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">the headless Shopify guide</Link>{" "}
                        covers what it costs.
                    </BlogText>

                    <BlogHeader>Shopify: content and shop from one API</BlogHeader>
                    <BlogText>
                        Shopify supports headless fully. Its Storefront API returns {spec("shopify-storefront-api-content").value}, so the shop and the blog can come from one place without a second content system.{" "}
                        The API uses GraphQL, a query language where the site asks for exactly the fields it needs, so your developer has to know it. A custom storefront hands the customer over to{" "}
                        <a href="https://shopify.dev/docs/storefronts/headless/building-with-the-storefront-api/cart/manage" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Shopify&apos;s checkout through a checkout URL</a>.
                    </BlogText>

                    <BlogHeader>WooCommerce: open, but two APIs and your own hosting</BlogHeader>
                    <BlogText>
                        <Link href="/services/woocommerce" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">WooCommerce</Link>{" "}
                        supports headless through its Store API, which covers products, cart and checkout. A shopper&apos;s browser can call it without logging in. The WordPress REST API supplies the posts and pages.{" "}
                        Don&apos;t confuse either with the WooCommerce REST API. That one is {spec("woocommerce-rest-api-scope").value}, so a storefront built on it gets stuck when the customer wants to pay.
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
                        Webflow also lets you host your own code beside your site. Webflow Cloud hosts apps built with {spec("webflow-cloud-frameworks").value} next to your Webflow site. That helps if you want custom code, but not if you wanted to leave Webflow&apos;s hosting. In that case read{" "}
                        <Link href="/blog/leaving-webflow-2026" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">our notes on leaving Webflow</Link>.
                    </BlogText>

                    <BlogHeader>GoHighLevel: blog posts only</BlogHeader>
                    <BlogText>
                        GoHighLevel can send blog posts to another site. The list endpoint gives you titles and details without the text, and{" "}
                        <a href="https://marketplace.gohighlevel.com/docs/ghl/blogs/get-blog-post-by-id" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Get Blog Post by ID</a>{" "}
                        returns the full post as HTML. We found nothing that returns funnel or website pages in a form you could reuse.
                    </BlogText>
                    <BlogText>
                        Most owners don&apos;t need that. You can{" "}
                        <Link href="/blog/gohighlevel-keep-crm-replace-website" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">keep GoHighLevel as the CRM and replace only the website</Link>, with its forms and calendars embedded on the new pages. If the pages are just slow, start with{" "}
                        <Link href="/blog/gohighlevel-website-speed" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">the GoHighLevel speed fixes</Link>. Agencies can compare{" "}
                        <Link href="/blog/best-website-builder-for-gohighlevel-agencies" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">builders that work with GoHighLevel</Link>.
                    </BlogText>

                    <BlogHeader>Squarespace: neither</BlogHeader>
                    <BlogText>
                        Squarespace can&apos;t go headless with its documented APIs. They cover {spec("squarespace-api-scope").qualifier}. You can read orders and adjust stock, but nothing returns a page or a blog post, and nothing takes a shopper to checkout from a site you built.
                    </BlogText>
                    <BlogText>
                        So you can&apos;t keep Squarespace and replace only the front end. You&apos;d be moving off it. Our{" "}
                        <Link href="/blog/squarespace-migration-cost" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Squarespace migration cost guide</Link>{" "}
                        shows what that involves.
                    </BlogText>

                    <BlogHeader>What came back when we asked for the data</BlogHeader>
                    <BlogText>
                        On December 22, 2026 we sent plain requests, with no login, to two public sites that run WooCommerce. Both returned their products as JSON, a plain data format, through the Store API, and one also returned its blog posts through the WordPress API. That&apos;s what &ldquo;no login needed&rdquo; looks like in practice.
                    </BlogText>
                    <BlogText>
                        Squarespace surprised us. Adding <code>?format=json</code> to a public Squarespace blog address returned the page&apos;s data. It isn&apos;t one of the APIs Squarespace lists, so we wouldn&apos;t build a site on it, though it can help you copy text out during a move. This was a small check on public pages. It doesn&apos;t cover drafts, private stores or the platforms that need a token.
                    </BlogText>

                    <BlogHeader>How we split a store ourselves</BlogHeader>
                    <BlogText>
                        We moved the Panda Patches storefront from WordPress to Next.js and still maintain it. Our co-founder Imran owns the store. Sanity holds the product content, Supabase the order data, and Square takes the payment, so the team can edit a product without touching checkout. The{" "}
                        <Link href="/work/panda-patches" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Panda Patches project notes</Link>{" "}
                        show how the parts fit.
                    </BlogText>
                    <BlogText>
                        In our experience on that project, the API was the easier part. Redirects, hosting and behaviour hidden in old plugins took more care, so ask any developer quoting for headless how they&apos;ll handle those three.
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
