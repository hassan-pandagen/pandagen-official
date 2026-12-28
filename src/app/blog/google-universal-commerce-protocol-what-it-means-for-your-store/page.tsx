import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CheckCircle2 } from "@/components/ui/EditorialIcons";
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

const postId = "google-universal-commerce-protocol-what-it-means-for-your-store";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "Google Universal Commerce Protocol: Store Readiness in 2026";
const description =
    "What Google's Universal Commerce Protocol is, what Google documents for direct buying, what still depends on access, and how merchants can prepare.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "Google Universal Commerce Protocol",
        "UCP commerce",
        "Google agentic commerce",
        "UCP checkout",
        "Google AI Mode checkout",
        "UCP merchant integration",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-02-21",
        modifiedTime: "2026-12-22",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/google-universal-commerce-protocol-what-it-means-for-your-store")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "Google: UCP checkout eligibility and participating markets", url: "https://support.google.com/merchants/answer/16837055" },
    { name: "Google: Merchant Center UCP integration hub rollout", url: "https://developers.google.com/merchant/ucp/guides/merchant-center/overview" },
    { name: "Google: direct API integration", url: "https://developers.google.com/merchant/ucp/guides/overview" },
    { name: "Google: UCP FAQ", url: "https://developers.google.com/merchant/ucp/faq" },
    { name: "Google: UCP checkout expansion, 10 December 2026", url: "https://blog.google/products-and-platforms/products/shopping/ucp-checkout-expansion/" },
    { name: "Shopify Help Center: selling in Google AI Mode and Gemini", url: "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/google" },
    { name: "WooCommerce 11.4 announcement", url: "https://woocommerce.com/posts/woocommerce-11-4/" },
    { name: "WooCommerce: agentic commerce and payments, 19 November 2026", url: "https://woocommerce.com/posts/agentic-commerce-payments/" },
    { name: "BigCommerce: Google agentic checkout", url: "https://www.bigcommerce.com/articles/ecommerce/google-agentic-checkout/" },
    {
        name: "Universal Commerce Protocol specification and releases",
        url: "https://github.com/Universal-Commerce-Protocol/ucp",
    },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            image: ogImageUrlForPath("/blog/google-universal-commerce-protocol-what-it-means-for-your-store"),
            description,
            datePublished: "2026-02-21",
            dateModified: "2026-12-22",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["E-commerce", "Commerce protocols", "Payment integrations", "Website migration", "Technical SEO"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Agentic commerce",
            inLanguage: "en-US",
            about: [
                { "@type": "Thing", name: "E-commerce", sameAs: ["https://en.wikipedia.org/wiki/E-commerce"] },
                { "@type": "Thing", name: "Universal Commerce Protocol", sameAs: ["https://github.com/Universal-Commerce-Protocol/ucp"] },
                { "@type": "Thing", name: "Communication protocol", sameAs: ["https://en.wikipedia.org/wiki/Communication_protocol"] },
                { "@type": "Organization", name: "Google", sameAs: ["https://en.wikipedia.org/wiki/Google"] },
            ],
            timeRequired: "PT8M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: sources.map((source) => ({ "@type": "CreativeWork", ...source })),
        },
        {
            "@type": "WebPage",
            name: title,
            "@id": "https://www.pandacodegen.com/blog/google-universal-commerce-protocol-what-it-means-for-your-store#webpage",
            url: "https://www.pandacodegen.com/blog/google-universal-commerce-protocol-what-it-means-for-your-store",
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            breadcrumb: { "@id": "https://www.pandacodegen.com/blog/google-universal-commerce-protocol-what-it-means-for-your-store#breadcrumb" },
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

const sourceLinkClass = "font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac";

export default function UniversalCommerceProtocolGuide() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/google-universal-commerce-protocol-what-it-means-for-your-store#breadcrumb"} items={postCrumbs(postId, "Universal Commerce Protocol")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Agentic commerce</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Google Universal Commerce Protocol: <span className="italic text-cognac">What Is Live, Limited, and Next</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            Google&apos;s Universal Commerce Protocol (UCP) lets shoppers buy, or start a purchase, from
                            your store through AI assistants. On Shopify it&apos;s already set up, and WooCommerce added it in December 2026. Buying
                            inside Google itself is still limited to select merchants, so most owners
                            on those two platforms have a short list of checks to do and no rebuild.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Checked 22 December 2026 against the official Google, Shopify, WooCommerce and BigCommerce
                            pages linked below. Access changes often, so confirm it in your own account.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="google-universal-commerce-protocol-what-it-means-for-your-store" />
                      </div>
                    </header>

                    <BlogAuthor
                        name="Hassan Jamal"
                        role="Co-founder and Lead Engineer"
                        postId="google-universal-commerce-protocol-what-it-means-for-your-store" published="2026-02-21"
                        readTime="8 min read"
                        bio="Hassan evaluates commerce protocols, integrations and migration readiness."
                    />

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">UCP status for small merchants, 22 December 2026</h2>
                        <p className="mb-4 leading-relaxed text-stone-700">
                            The standard is live, but buying inside Google is still limited to select merchants. Your
                            platform may already support UCP without giving you Google checkout, so check the two
                            separately.
                        </p>
                        <BlogList
                            items={[
                                "Google checkout covers eligible products in the US, Canada and Australia, for participating merchants. Google decides who gets it.",
                                "UCP checkout in YouTube Ads has been generally available in the US since Google's 10 December announcement.",
                                "You stay the seller of record, so the sale, the customer and the returns are still yours.",
                                "Google says its native integration doesn't affect how your products rank in listings.",
                            ]}
                        />
                    </section>

                    <BlogHeader id="platforms">What does your platform already do, and what&apos;s left for you?</BlogHeader>
                    <BlogText>
                        Shopify stores have UCP switched on by default, and WooCommerce added it in version 11.4 in
                        December. BigCommerce is in early access. On a custom store, someone has to build it. We read each
                        company&apos;s own page on 22 December 2026.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="UCP support by ecommerce platform">
                        <table className="w-full min-w-[680px] text-left text-sm">
                            <thead>
                                <tr className="border-b border-stone-300">
                                    <th scope="col" className="p-3 font-semibold text-charcoal">Platform</th>
                                    <th scope="col" className="p-3 font-semibold text-charcoal">Already done for you</th>
                                    <th scope="col" className="p-3 font-semibold text-charcoal">Left for you to do</th>
                                    <th scope="col" className="p-3 font-semibold text-charcoal">Where the shopper pays</th>
                                </tr>
                            </thead>
                            <tbody className="align-top text-stone-600">
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head p-3 font-semibold">Shopify</th><td className="p-3"><a href="https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/google" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>UCP is set up by default</a> on every store.</td><td className="p-3">Link Google Merchant Center, complete your store policies and accept the terms.</td><td className="p-3">In Google if the shopper has access. Otherwise on your store.</td></tr>
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head p-3 font-semibold">WooCommerce 11.4</th><td className="p-3">AI assistants can <a href="https://woocommerce.com/posts/woocommerce-11-4/" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>search, build a cart, apply coupons and start checkout</a>.</td><td className="p-3">Update, then check the AI shopping setting. It&apos;s on for new stores, and existing stores keep the setting they had.</td><td className="p-3">On your store. Buying inside Google is a separate small pilot.</td></tr>
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head p-3 font-semibold">BigCommerce</th><td className="p-3"><a href="https://www.bigcommerce.com/articles/ecommerce/google-agentic-checkout/" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Early access</a> for select US merchants, as of its October article.</td><td className="p-3">Ask BigCommerce whether your store can join.</td><td className="p-3">In Google, for approved stores.</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-semibold">Custom store</th><td className="p-3">Nothing, unless a developer has added it.</td><td className="p-3">Build and maintain the integration, use a payment provider that can process Google&apos;s tokens, and get Google&apos;s approval.</td><td className="p-3">Depends on what you build.</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader id="check">How do you check whether your store has UCP?</BlogHeader>
                    <BlogText>
                        Your store publishes a UCP profile if yourstore.com/.well-known/ucp shows a page of code that
                        starts with &ldquo;ucp&rdquo; and a version date. The profile tells AI assistants what your
                        store supports. A &ldquo;not found&rdquo; page means there isn&apos;t one at that address.
                    </BlogText>
                    <BlogText>
                        {/* First-party check, 22 Dec 2026: docs/research/datasets/ucp-profile-check-2026-12 */}
                        We tried it on 12 well-known online retailers on 22 December 2026, picking ones we expected to
                        be on Shopify. Nine returned a profile, two returned &ldquo;not found&rdquo; and one blocked our
                        request. All nine were served by Shopify. We couldn&apos;t confirm that the two without a
                        profile use it. This shows what 12 stores returned, not how common UCP is, and a profile
                        doesn&apos;t mean Google checkout is active, because that needs the account steps below.
                    </BlogText>

                    <BlogHeader id="shopify">How do you turn on Google checkout in Shopify?</BlogHeader>
                    <BlogText>
                        You turn it on by linking your Google Merchant Center account. In Shopify admin, go to Sales
                        channels, then Agentic, choose Google AI Mode and Gemini, and click Link account. Shopify
                        charges no extra fee for it, only your normal payment processing. It&apos;s optional: you can leave
                        it off and keep every sale on your own checkout. Before you link the account, check these:
                    </BlogText>
                    <BlogList
                        items={[
                            "Your store can be in any country, but the buyers must be in the US, Canada or Australia.",
                            "Your terms of service, privacy policy and refund policy must be filled in, you must accept Shopify's agentic storefront terms, and your products must be eligible for Shopify Catalog.",
                            "Subscription-only products, bundles, customizable products and B2B-only products can't be bought this way. Local delivery and pickup aren't supported.",
                            "Shoppers who don't have access yet can still find your products. They're sent to your store to pay.",
                            "If you change your mind, open the channel settings and turn Agentic checkout off. Your products stay visible.",
                        ]}
                    />

                    <BlogHeader id="woocommerce">What changed in WooCommerce 11.4?</BlogHeader>
                    <BlogText>
                        WooCommerce 11.4 lets AI assistants shop your store through UCP. They can find products, fill a
                        cart, apply a coupon and start checkout, but they can&apos;t pay. The shopper follows a link to
                        your store, reviews the order and pays there.
                    </BlogText>
                    <BlogText>
                        The setting is under WooCommerce, Settings, AI tools, AI shopping. Try the update on a staging
                        copy first and place a test order there, so a problem with your checkout or a plugin never
                        reaches a customer. Buying inside Google is different: WooCommerce said in November it was{" "}
                        <a href="https://woocommerce.com/posts/agentic-commerce-payments/" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>piloting that with a small group of stores</a>,
                        and Google said on 10 December that{" "}
                        <a href="https://blog.google/products-and-platforms/products/shopping/ucp-checkout-expansion/" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>more would join soon</a>{" "}
                        without giving a date.
                    </BlogText>

                    <BlogHeader id="what-is-ucp">What is the Universal Commerce Protocol?</BlogHeader>
                    <BlogText>
                        The Universal Commerce Protocol (UCP) is an open standard that lets AI assistants and online
                        stores exchange product, cart, checkout and order details in the same format. Google uses it for
                        buying in AI Mode and Gemini. The{" "}
                        <a href="https://github.com/Universal-Commerce-Protocol/ucp" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>specification is public</a>,
                        and other companies can use it too.
                    </BlogText>
                    <BlogText>
                        You&apos;ll also see MCP, the Model Context Protocol. It&apos;s a general way for AI tools to
                        connect to other software, and UCP can run over it. If a supplier says your store
                        &ldquo;supports MCP&rdquo;, that doesn&apos;t mean it can take a UCP order. Ask them to show you
                        the profile page from the check above.
                    </BlogText>

                    <BlogHeader id="without-visiting">Can someone buy without visiting your website?</BlogHeader>
                    <BlogText>
                        Yes, if your store and the product are eligible and the shopper has access. They pay with Google
                        Pay inside Google, and the order goes to your store. Everyone else is sent to your website, so
                        your product pages and checkout still have to work well.
                    </BlogText>
                    <BlogText>
                        This can confuse your reports. A sale completed inside Google may never show as a visit in your
                        analytics, while the order still arrives. If visits fall and orders don&apos;t, compare the two
                        before you decide that demand has dropped.
                    </BlogText>

                    <BlogHeader id="what-to-do">What should you do now?</BlogHeader>
                    <BlogText>
                        Get your product data and Merchant Center account right first. Google&apos;s own guidance says
                        feeds, return policies and contact details must be complete and current, and accurate product
                        data helps shoppers on your site as well. Work in this order:
                    </BlogText>
                    <BlogList
                        items={[
                            "Take your best-selling products. Check that the price, stock, options and shipping cost shown match what checkout charges.",
                            "Open Merchant Center and clear any product errors, missing policies or unverified business details.",
                            "Find your platform in the table and do its one or two remaining steps.",
                            "Before you switch on buying inside Google, work out how a refund, a cancellation and an out-of-stock order would be handled, and who replies to the customer.",
                            "Once it's on, compare orders, refunds and fees with your payment records for the first month. Don't assume a rise or fall came from UCP if you also changed ads or prices.",
                        ]}
                    />

                    <InsightBox variant="warning" label="No one can promise sales from UCP">
                        We found no published figure for the extra sales a store gets from UCP, and no deadline for
                        adopting it. If someone quotes you either, ask for the source.
                    </InsightBox>

                    <BlogHeader id="rebuild">Do you need to rebuild your website for UCP?</BlogHeader>
                    <BlogText>
                        No, not if you&apos;re on Shopify or WooCommerce, because the platform supplies the
                        UCP side and you do the steps in the table. On
                        BigCommerce, ask whether your store can join the early access. UCP alone
                        isn&apos;t a good reason to change platform on any other store either. Fix product data,
                        policies and checkout problems first, since you&apos;d need those right on a new site too.
                    </BlogText>
                    <BlogText>
                        A custom store is the exception, because the integration has to be written, tested and
                        maintained. Google says merchants outside its Merchant Center UCP integration hub should use its{" "}
                        <a href="https://developers.google.com/merchant/ucp/guides/overview" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>direct API route</a>.
                        The hub is rolling out in the US first, with Canada and Australia to follow early in 2027.
                        Fund that work only after you know Google will accept your store. If you&apos;re already
                        weighing up a move, compare{" "}
                        <Link href="/blog/shopify-vs-custom-website" className={sourceLinkClass}>Shopify with a custom store</Link>,
                        see <Link href="/blog/website-rebuild-cost-2026" className={sourceLinkClass}>what a rebuild costs</Link>, or read{" "}
                        <Link href="/blog/what-is-headless-commerce" className={sourceLinkClass}>what headless commerce means</Link>.
                    </BlogText>

                    <BlogHeader id="sources">Sources</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 text-stone-700">
                        {sources.map((source) => (
                            <li key={source.url}>
                                <a href={source.url} target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>{source.name}</a>
                            </li>
                        ))}
                    </ul>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <CheckCircle2 className="mb-5 h-11 w-11 text-cognac" />
                        <h2 className="mb-3 font-serif text-3xl">Are your product pages ready?</h2>
                        <p className="mb-6 leading-relaxed text-stone-300">
                            Send us up to three product pages and a founder will review them for free, with up to three
                            recommendations by email within 24 hours. If you need a fix, we quote that job on its own. You
                            can see the kind of store we build in the{" "}
                            <Link href="/work/panda-patches" className="font-semibold text-white underline underline-offset-4">Panda Patches project</Link>,
                            which our co-founder owns.
                        </p>
                        <Link href="/free-audit" className="inline-flex items-center gap-2 rounded-full bg-cognac px-6 py-3 font-semibold text-white hover:bg-cognac/90">
                            Get a free page review <ArrowRight className="h-4 w-4" />
                        </Link>
                    </section>

                    {postFAQs.length > 0 && <BlogFaq faqs={postFAQs} />}
                    <TopicUpLink postId={postId} />

                    <RelatedPosts currentPostId={postId} />
                </article>
            </main>
        </>
    );
}
