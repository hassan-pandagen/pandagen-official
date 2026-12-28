import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import lazyLoad from "next/dynamic";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogHeader, BlogText, BlogList, BlogHighlight, BlogQuote, BlogAuthor, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import { asOf, spec, amount } from "@/data/spec-facts";
import type { Metadata } from "next";

const hostingFAQs = blogPosts.find(p => p.id === 'nextjs-hosting-zero-cost')?.faqs ?? [];

const RelatedPosts = lazyLoad(() => import("@/components/ui/RelatedPosts"));
const FeatureVisual = lazyLoad(() => import("@/components/blog/VercelPlanAnimation"));
const CalModalButton = lazyLoad(() => import("@/components/ui/CalModalButton"));

export const dynamic = "force-static";

export const metadata: Metadata = {
    title: "Is Vercel Free? 2026 Hobby Limits and Pro Pricing",
    description: "Vercel Hobby is free for personal or non-commercial projects and includes 100 GB Fast Data Transfer. Pro for businesses starts at $20/month plus usage.",
    alternates: {
        canonical: '/blog/nextjs-hosting-zero-cost',
    },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: ["is vercel free", "vercel free tier bandwidth 100gb 2026", "vercel pricing next.js 2026", "free nextjs hosting", "vercel free tier", "free website hosting 2026", "nextjs hosting cost", "vercel vs wordpress hosting", "zero cost website hosting", "vercel free tier limits"],
    openGraph: {
        title: "Is Vercel Free? 2026 Hobby Limits and Pro Pricing",
        description: "Vercel Hobby is free for personal or non-commercial projects and includes 100 GB Fast Data Transfer. Pro for businesses starts at $20/month plus usage.",
        type: "article",
        publishedTime: "2026-03-13",
        modifiedTime: "2026-12-09T00:00:00-05:00",
        authors: ["Hassan Jamal"],
        url: "https://www.pandacodegen.com/blog/nextjs-hosting-zero-cost",
        images: [ogImageForPath("/blog/nextjs-hosting-zero-cost")],
    },
    twitter: {
        card: "summary_large_image",
        title: "Is Vercel Free? 2026 Hobby Limits and Pro Pricing",
        description: "Vercel Hobby is free for personal or non-commercial projects and includes 100 GB Fast Data Transfer. Pro for businesses starts at $20/month plus usage.",
    },
};

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": "https://www.pandacodegen.com/blog/nextjs-hosting-zero-cost#article",
            "headline": "Is Vercel Free? 2026 Hobby Limits and Pro Pricing",
            "description": "Vercel Hobby is free for personal or non-commercial projects and includes 100 GB Fast Data Transfer. Pro for businesses starts at $20/month plus usage.",
            "image": ogImageUrlForPath("/blog/nextjs-hosting-zero-cost"),
            "datePublished": "2026-03-13T00:00:00-05:00",
            "dateModified": "2026-12-09T00:00:00-05:00",
            "author": {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                "name": "Hassan Jamal",
                "jobTitle": "Co-founder and Lead Engineer",
                "url": "https://www.pandacodegen.com/about/hassan",
                "image": { "@type": "ImageObject", "url": "https://www.pandacodegen.com/team/hassan.png", "width": 400, "height": 400 },
                "knowsAbout": ["Next.js", "Vercel", "Web performance optimization", "Core Web Vitals", "WordPress to Next.js migration", "Static site generation", "Technical SEO"],
                "sameAs": ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"]
            },
            "publisher": { "@id": "https://www.pandacodegen.com/#organization" },
            "mainEntityOfPage": { "@type": "WebPage", "@id": "https://www.pandacodegen.com/blog/nextjs-hosting-zero-cost#webpage" },
            "articleSection": "Performance",
            "keywords": ["is Vercel free", "Vercel Hobby plan", "Vercel free tier bandwidth 100GB 2026", "free Next.js hosting", "Next.js hosting cost", "Vercel Pro pricing"],
            "timeRequired": "PT25M",
            "wordCount": 5500,
            "about": [
                {"@type": "Thing", "name": "Website Hosting Costs", "sameAs": "https://en.wikipedia.org/wiki/Web_hosting_service"},
                {"@type": "Thing", "name": "Vercel", "sameAs": ["https://en.wikipedia.org/wiki/Vercel", "https://vercel.com"]},
                {"@type": "Thing", "name": "Next.js", "sameAs": ["https://en.wikipedia.org/wiki/Next.js", "https://nextjs.org"]},
                {"@type": "Thing", "name": "Static Site Generation", "sameAs": "https://en.wikipedia.org/wiki/Static_web_page"}
            ],
            "inLanguage": "en-US",
            "speakable": {
                "@type": "SpeakableSpecification",
                "cssSelector": ["h1", "h2", "[data-speakable='true']"]
            },
            "citation": [
                { "@type": "CreativeWork", "name": "Vercel Pricing", "url": "https://vercel.com/pricing" },
                { "@type": "CreativeWork", "name": "Vercel Terms of Service", "url": "https://vercel.com/legal/terms" },
                { "@type": "CreativeWork", "name": "Vercel Fair Use Guidelines", "url": "https://vercel.com/docs/limits/fair-use-guidelines" },
                { "@type": "CreativeWork", "name": "Vercel Pro Plan Docs", "url": "https://vercel.com/docs/plans/pro-plan" },
                { "@type": "CreativeWork", "name": "Vercel Hobby Plan Docs", "url": "https://vercel.com/docs/plans/hobby" },
                { "@type": "CreativeWork", "name": "Vercel Blob usage and pricing", "url": "https://vercel.com/docs/vercel-blob/usage-and-pricing" },
                { "@type": "CreativeWork", "name": "Vercel Active CPU pricing announcement", "url": "https://vercel.com/blog/introducing-active-cpu-pricing-for-fluid-compute" },
                { "@type": "CreativeWork", "name": "Vercel Regional Pricing", "url": "https://vercel.com/docs/pricing/regional-pricing" },
                { "@type": "CreativeWork", "name": "Vercel Flat Rate CDN", "url": "https://vercel.com/docs/pricing/flat-rate-cdn" },
                { "@type": "CreativeWork", "name": "Flat Rate CDN is now GA for Pro teams", "url": "https://vercel.com/changelog/flat-rate-cdn-is-now-ga-for-pro-teams" },
                { "@type": "CreativeWork", "name": "Vercel Spend Management", "url": "https://vercel.com/docs/spend-management" },
                { "@type": "CreativeWork", "name": "Next.js 16.2", "url": "https://nextjs.org/blog/next-16-2" },
                { "@type": "CreativeWork", "name": "Cloudflare Next.js Deployment Guide", "url": "https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/" },
                { "@type": "CreativeWork", "name": "Netlify Pricing", "url": "https://www.netlify.com/pricing/" }
            ]
        },
        {
            "@type": "WebPage",
            "@id": "https://www.pandacodegen.com/blog/nextjs-hosting-zero-cost#webpage",
            "url": "https://www.pandacodegen.com/blog/nextjs-hosting-zero-cost",
            "name": "Is Vercel Free? 2026 Hobby Limits and Pro Pricing",
            "description": "Vercel Hobby is free for personal or non-commercial projects and includes 100 GB Fast Data Transfer. Pro for businesses starts at $20/month plus usage.",
            "isPartOf": { "@id": "https://www.pandacodegen.com/#website" },
            "primaryImageOfPage": { "@type": "ImageObject", "url": ogImageUrlForPath("/blog/nextjs-hosting-zero-cost") },
            "datePublished": "2026-03-13T00:00:00-05:00",
            "dateModified": "2026-12-09T00:00:00-05:00",
            "breadcrumb": { "@id": "https://www.pandacodegen.com/blog/nextjs-hosting-zero-cost#breadcrumb" },
            "inLanguage": "en-US"
        },
        {
            "@type": "FAQPage",
            "@id": "https://www.pandacodegen.com/blog/nextjs-hosting-zero-cost#faq",
            "mainEntity": hostingFAQs.map(faq => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } }))
        }
    ]
};

// Worked monthly bill (illustrative, not a client). Traffic and team size are invented;
// prices and the included requests come from the spec-facts.json "amounts".
const BILL = {
    views: 25_000, pageMb: 1.5, requestsPerView: 30, extraSeats: 2,
    platform: amount("vercel-pro-price", "monthly"),
    seatPrice: amount("vercel-pro-additional-seat", "monthly"),
    nextTier: amount("vercel-flat-rate-cdn-next-tier", "monthly"),
    includedRequests: amount("vercel-pro-cdn-capacity", "requests"),
};

export default function NextjsHostingZeroCostPage() {
    return (
        <>
            <main className="bg-paper min-h-screen selection:bg-stone-200 selection:text-stone-900 overflow-x-hidden relative text-charcoal pt-16 md:pt-32 pb-10 md:pb-20">
                {/* Global Noise Texture */}
                <div className="fixed inset-0 bg-noise pointer-events-none z-50 opacity-[0.03]"></div>

                {/* Ambient Glows */}

                <article className="max-w-3xl mx-auto bg-white rounded-2xl border border-stone-200 shadow-xs px-8 py-10 md:px-14">

                    {/* Article Schema */}
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
                    />

                    {/* Breadcrumb Navigation */}
                    <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/nextjs-hosting-zero-cost#breadcrumb"} items={postCrumbs("nextjs-hosting-zero-cost", "Is Vercel Free? 2026 Hobby Limits and Pro Pricing")} />

                    {/* Back Button */}
                    {/* Title & Meta */}
                    <div className="mb-10">
                        <div data-article-hero="split" data-article-hero-variant="nested">
                          <div data-article-hero-copy>
                        <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">
                            Is Vercel Free? <span className="font-serif italic text-cognac">2026 Hobby Limits</span> and Pro Pricing
                        </h1>

                        <p className="text-xl text-stone-600 mb-6 leading-relaxed">
                            {/* Each spec carries its own date, rendered from src/data/spec-facts.json.
                                69% of this cluster's search demand is year-qualified, so a lifted
                                sentence has to be independently dateable or it answers the wrong
                                question. Never type a vendor's number in here by hand. */}
                            {`Short answer: as of ${asOf("vercel-hobby-fast-data-transfer")}, Vercel's Hobby plan costs ${spec("vercel-hobby-price").value} for personal or non-commercial projects and includes ${spec("vercel-hobby-fast-data-transfer").value} of Fast Data Transfer. A production business website should use Vercel Pro, which as of ${asOf("vercel-pro-price")} starts at ${spec("vercel-pro-price").value}, including one deploying seat, with metered usage on top.`}
                        </p>
                        <p className="mb-6 text-xs text-stone-500">
                            Last checked {asOf("vercel-hobby-price")} against Vercel&apos;s pricing page, plan docs and terms of service
                            (updated 19 October 2026). Each figure shows the month it was read. Netlify Pro figures were read in
                            October 2026 and not rechecked.
                        </p>

                        <BlogAuthor
                            postId="nextjs-hosting-zero-cost" published="2026-03-13"
                            readTime="25 min read"
                            bio="Hassan is PandaCodeGen's co-founder and lead engineer. He plans Next.js migrations around four things: speed you can measure, search traffic that survives the move, code someone else can maintain, and infrastructure the client owns."
                            linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/"
                        />
                          </div>
                          <div data-article-hero-screen>
                        <BlogCoverFigure id="nextjs-hosting-zero-cost" />
                          </div>
                        </div>
                    </div>

                    {/* Feature Visual */}
                    <div className="mb-12">
                        <FeatureVisual />
                    </div>

                    {/* Content */}
                    <div className="space-y-8">

                        <BlogHeader>Understand What Your Hosting Bill Covers</BlogHeader>

                        <BlogText>
                            A hosting invoice can bundle the servers, the updates someone else applies, backups, security tools, support, and how much traffic you&apos;re allowed. <BlogHighlight>The comparison that counts is total operating cost, not a $0 headline.</BlogHighlight>
                        </BlogText>

                        <BlogText>
                            A dynamic WordPress page often requires request-time application and database work. Managed hosts charge for the processing, the storage, the traffic, the backups, the security and the support it takes to keep that stack available. The bill may be justified, but the architecture and service level should match what the website needs.
                        </BlogText>

                        <BlogText>
                            Paying more can improve capacity and support. It doesn&apos;t fix a slow theme, a heavy plugin, a bad database query, a third-party script, or caching nobody configured. Hosting quality is one performance input, not a guaranteed load-time result.
                        </BlogText>

                        <BlogText>
                            A business hosting budget may include:
                        </BlogText>

                        <BlogList items={[
                            "Shared WordPress hosting: lower base pricing, shared capacity, and a service level that varies by provider.",
                            "Managed WordPress hosting bundles support, backups, security, caching and a traffic allowance into one plan price.",
                            "What the plan doesn't cover: premium plugins, monitoring, a developer on call, CDN usage, backups and security services."
                        ]} />

                        <BlogText>
                            Over three years, what counts is <BlogHighlight>hosting, licences, the hours spent maintaining it, usage charges, and what it costs you when something breaks</BlogHighlight>. Calculate those inputs from the current invoices before using a migration savings estimate.
                        </BlogText>

                        <BlogText>
                            Hosting-plan eligibility and page performance are separate decisions. A framework or a
                            provider doesn&apos;t decide a route&apos;s score. Keep dated field data and repeated lab
                            evidence for any performance figure you intend to rely on. <Link href="/blog/core-web-vitals-explained" className="text-cognac hover:underline">Core Web Vitals explained</Link> defines
                            what that evidence consists of, and <Link href="/blog/how-website-speed-affects-seo" className="text-cognac hover:underline">how site speed interacts with search</Link> covers
                            what it does and doesn&apos;t prove about rankings.
                        </BlogText>

                        <BlogQuote>
                            A faster architecture can reduce request-time work. The right hosting decision still comes down to licensing, traffic, how much runs server-side, storage, support, and what you can afford to have go wrong.
                        </BlogQuote>

                        <BlogHeader>How Managed Next.js Hosting Changes the Cost Model</BlogHeader>

                        <BlogText>
                            Traditional dynamic applications often perform more work on each request. Next.js can pre-render suitable pages, cache responses, and move selected work to managed functions. The amount and type of runtime work influence the final bill.
                        </BlogText>

                        <BlogText>
                            This reduces server administration. It doesn&apos;t eliminate infrastructure or platform cost.
                        </BlogText>

                        <BlogText>
                            When a page is suitable for static generation, Next.js can <strong>pre-build it at deploy time</strong> and serve a cached result instead of rebuilding it for every visitor. Dynamic routes, forms, authentication, commerce, and revalidation can still use managed compute.
                        </BlogText>

                        <BlogText>
                            Vercel distributes cached content through its global network and runs supported application workloads on managed infrastructure. <BlogHighlight>That can reduce latency and operations work when the rendering and caching strategy fits the site.</BlogHighlight>
                        </BlogText>

                        <BlogText>
                            You administer fewer servers, deployments happen on their own, and you pay for what you use.
                        </BlogText>

                        <BlogText>
                            <BlogHighlight>Preparing reusable pages before a request can reduce per-visit work, while personalized or frequently changing routes still need runtime compute.</BlogHighlight>
                        </BlogText>

                        <BlogText>
                            Static generation, caching, and managed functions are established deployment patterns, but the right mix depends on the application. For a deeper look at the measurement process, read our{" "}
                            <Link href="/blog/how-to-achieve-100-pagespeed" className="text-charcoal underline underline-offset-2 hover:text-stone-600 transition-colors">
                                guide to hitting a 90+ PageSpeed score
                            </Link>. If you&apos;re still deciding between platforms, our <Link href="/blog/wordpress-vs-nextjs" className="text-cognac hover:underline">WordPress vs Next.js comparison</Link> goes through every tradeoff.
                        </BlogText>

                        <BlogHeader>What a WordPress invoice bundles that a Vercel invoice doesn&apos;t</BlogHeader>

                        <BlogText>
                            A managed WordPress plan is one line that already contains backups, security, caching, support and a traffic allowance. A Vercel invoice is a platform fee plus metered usage, and the rest of the stack (CMS, database, search, email, monitoring) arrives as separate bills. For the CMS line, see <Link href="/blog/nextjs-sanity-stack" className="text-cognac hover:underline">when Next.js and Sanity are worth running together</Link>. Three rows below compare like with like: cost, SSL and CDN. The rest depend on what you built, which is why the load-time and PageSpeed rows say the same thing on both sides.
                        </BlogText>

                        {/* Comparison Table */}
                        <p aria-hidden="true" className="md:hidden text-xs font-bold text-cognac mt-4 mb-2 swipe-hint">← Swipe to see more →</p>
                        <div className="my-4 overflow-x-auto -mx-6 px-6 md:mx-0 md:px-0" tabIndex={0} role="region" aria-label="Table: What a WordPress invoice bundles that a Vercel invoice doesn't">
                            <table className="w-full border-collapse text-sm min-w-[560px] responsive-stack-table">
                                <thead>
                                    <tr className="bg-stone-100">
                                        <th className="text-left p-4 font-bold text-charcoal border border-stone-300">Feature</th>
                                        <th className="text-left p-4 font-bold text-charcoal border border-stone-300">WordPress Hosting</th>
                                        <th className="text-left p-4 font-bold text-charcoal border border-stone-300">Next.js + Vercel</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <th scope="row" className="row-head p-4 border border-stone-300 font-medium">Monthly Cost</th>
                                        <td data-label="WordPress Hosting" className="p-4 border border-stone-300 text-stone-600">Varies by host and service level</td>
                                        <td data-label="Next.js + Vercel" className="p-4 border border-stone-300 text-stone-600 font-bold">Pro from $20/mo + added seats and usage</td>
                                    </tr>
                                    <tr className="bg-stone-50">
                                        <th scope="row" className="row-head p-4 border border-stone-300 font-medium">3-Year Cost</th>
                                        <td data-label="WordPress Hosting" className="p-4 border border-stone-300 text-stone-600">Calculate from current invoices</td>
                                        <td data-label="Next.js + Vercel" className="p-4 border border-stone-300 text-stone-600 font-bold">From $720 base + added seats and usage</td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="row-head p-4 border border-stone-300 font-medium">Load Time</th>
                                        <td data-label="WordPress Hosting" className="p-4 border border-stone-300 text-stone-600">Depends on implementation</td>
                                        <td data-label="Next.js + Vercel" className="p-4 border border-stone-300 text-stone-600 font-bold">Depends on implementation</td>
                                    </tr>
                                    <tr className="bg-stone-50">
                                        <th scope="row" className="row-head p-4 border border-stone-300 font-medium">PageSpeed Score</th>
                                        <td data-label="WordPress Hosting" className="p-4 border border-stone-300 text-stone-600">Measured per page and test profile</td>
                                        <td data-label="Next.js + Vercel" className="p-4 border border-stone-300 text-stone-600 font-bold">Measured per page and test profile</td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="row-head p-4 border border-stone-300 font-medium">Server Crashes</th>
                                        <td data-label="WordPress Hosting" className="p-4 border border-stone-300 text-stone-600">Depends on architecture and service level</td>
                                        <td data-label="Next.js + Vercel" className="p-4 border border-stone-300 text-stone-600 font-bold">Managed resilience; outages remain possible</td>
                                    </tr>
                                    <tr className="bg-stone-50">
                                        <th scope="row" className="row-head p-4 border border-stone-300 font-medium">SSL Certificate</th>
                                        <td data-label="WordPress Hosting" className="p-4 border border-stone-300 text-stone-600">Extra cost on some hosts</td>
                                        <td data-label="Next.js + Vercel" className="p-4 border border-stone-300 text-stone-600 font-bold">Free (automatic)</td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="row-head p-4 border border-stone-300 font-medium">CDN</th>
                                        <td data-label="WordPress Hosting" className="p-4 border border-stone-300 text-stone-600">Extra cost</td>
                                        <td data-label="Next.js + Vercel" className="p-4 border border-stone-300 text-stone-600 font-bold">Built-in global delivery network</td>
                                    </tr>
                                    <tr className="bg-stone-50">
                                        <th scope="row" className="row-head p-4 border border-stone-300 font-medium">Maintenance</th>
                                        <td data-label="WordPress Hosting" className="p-4 border border-stone-300 text-stone-600">Monthly updates</td>
                                        <td data-label="Next.js + Vercel" className="p-4 border border-stone-300 text-stone-600 font-bold">No server administration; app upkeep remains</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <BlogHeader>The Vercel Free Tier: What You Get</BlogHeader>

                        <BlogText>
                            Vercel Hobby is a real deployment plan for personal or non-commercial projects. These are the figures published on <a href="https://vercel.com/docs/plans/hobby" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Vercel&apos;s Hobby plan docs</a> and <a href="https://vercel.com/pricing" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">pricing page</a>, read in {asOf("vercel-hobby-compute")}:
                        </BlogText>

                        <BlogList items={[
                            `Fast Data Transfer on Vercel's Hobby plan: ${spec("vercel-hobby-fast-data-transfer").value}, as of ${asOf("vercel-hobby-fast-data-transfer")}.`,
                            `Fast Origin Transfer on Vercel's Hobby plan: ${spec("vercel-hobby-fast-origin-transfer").value}, as of ${asOf("vercel-hobby-fast-origin-transfer")}. This is the cap that gets left out of the comparisons. Vercel meters it on requests the CDN cannot answer from cache, so an uncached or dynamic site uses it up faster than a well-cached one.`,
                            `CDN Requests (Vercel's new name for Edge Requests): ${spec("vercel-hobby-cdn-requests").value}.`,
                            `Functions: ${spec("vercel-hobby-compute").value}.`,
                            `Image Optimization: ${spec("vercel-hobby-image-optimization").value}.`,
                            `Builds: ${spec("vercel-hobby-build-resources").value}, and deployments ${spec("vercel-hobby-deployments").value}. Vercel publishes no monthly Hobby build-minute allowance; build usage is priced per CPU minute on paid plans.`,
                            "Automatic HTTPS/SSL, managed delivery infrastructure, rollbacks and preview deployments."
                        ]} />

                        <BlogHeader id="what-happens-at-100gb">What happens when you hit 100 GB</BlogHeader>

                        <div data-speakable="true">
                            <BlogText>
                                You get paused, not billed. Vercel&apos;s Hobby documentation states that if you exceed
                                your usage limits on the Hobby plan, you will in most cases have to wait until 30 days
                                have passed before you can use the feature again. Hobby can&apos;t buy additional usage.
                                Pro keeps serving; how Pro charges for traffic is under{" "}
                                <a href="#pro-bandwidth-overage" className="text-cognac hover:underline font-medium">Flat Rate CDN</a> below.
                            </BlogText>
                        </div>

                        <BlogText>
                            This has changed since our August 2026 check, and older guides (including earlier versions
                            of this one) say otherwise. <strong>100 GB is now listed as included Hobby usage.</strong> Vercel&apos;s
                            Hobby plan page puts Fast Data Transfer in its &ldquo;Hobby Included Usage&rdquo; table as
                            &ldquo;First 100 GB&rdquo;, next to Fast Origin Transfer at &ldquo;First 10 GB&rdquo; and
                            CDN Requests at &ldquo;First 1,000,000&rdquo;. The figure used to appear only on the Fair Use
                            Guidelines page. So treat 100 GB as a real monthly limit: go past it and that feature pauses.
                        </BlogText>

                        <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: What happens when you hit 100 GB">
                            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                                <thead className="bg-stone-100 text-charcoal">
                                    <tr>
                                        <td className="p-4"></td>
                                        <th className="p-4">Hobby (free)</th>
                                        <th className="p-4">Pro</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-stone-200 text-stone-700">
                                    <tr><th scope="row" className="row-head p-4 font-bold">Price</th><td className="p-4">$0</td><td className="p-4">{spec("vercel-pro-price").value}, including {spec("vercel-pro-included").value}</td></tr>
                                    <tr><th scope="row" className="row-head p-4 font-bold">Fast Data Transfer</th><td className="p-4">First 100 GB/month included</td><td className="p-4">1 TB/month in the included Flat Rate CDN tier</td></tr>
                                    <tr><th scope="row" className="row-head p-4 font-bold">Above the included amount</th><td className="p-4"><strong>Capped. You can&apos;t buy more usage.</strong></td><td className="p-4">With Flat Rate CDN (on by default for new Pro teams): spikes aren&apos;t billed, and a full billing cycle over capacity moves you to the next tier, {spec("vercel-flat-rate-cdn-next-tier").value}. Billed on demand instead: {spec("vercel-fast-data-transfer-on-demand").value}</td></tr>
                                    <tr><th scope="row" className="row-head p-4 font-bold">Fast Origin Transfer</th><td className="p-4">First 10 GB/month included</td><td className="p-4">Usage-based, {spec("vercel-fast-origin-transfer-on-demand").value}</td></tr>
                                    <tr><th scope="row" className="row-head p-4 font-bold">CDN requests (formerly Edge Requests)</th><td className="p-4">First 1M/month included</td><td className="p-4">1M/month in the included Flat Rate CDN tier; billed on demand, {spec("vercel-cdn-requests-on-demand").value}</td></tr>
                                    <tr><th scope="row" className="row-head p-4 font-bold">Deploying seats</th><td className="p-4">Personal account</td><td className="p-4">1 included, then {spec("vercel-pro-additional-seat").value}</td></tr>
                                    <tr><th scope="row" className="row-head p-4 font-bold">Read-only viewer seats</th><td className="p-4">Not applicable</td><td className="p-4">Unlimited and free</td></tr>
                                    <tr><th scope="row" className="row-head p-4 font-bold">Projects / deployments per day</th><td className="p-4">{spec("vercel-hobby-projects").value} / 100</td><td className="p-4">Unlimited / {spec("vercel-pro-deployments").value}</td></tr>
                                    <tr><th scope="row" className="row-head p-4 font-bold">Permitted use</th><td className="p-4">{spec("vercel-hobby-commercial-use").value}</td><td className="p-4">Commercial use permitted</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <p className="text-sm text-stone-500 -mt-2 mb-2">
                            Every figure in this table was read from <a href="https://vercel.com/pricing" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Vercel&apos;s pricing page</a>, <a href="https://vercel.com/docs/plans/hobby" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Hobby plan docs</a>, <a href="https://vercel.com/docs/plans/pro-plan" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Pro plan docs</a>, <a href="https://vercel.com/docs/pricing/flat-rate-cdn" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Flat Rate CDN docs</a> and <a href="https://vercel.com/docs/pricing/regional-pricing" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">regional pricing</a> in {asOf("vercel-pro-cdn-capacity")}. On-demand rates vary by region; confirm yours before budgeting.
                        </p>

                        <BlogText>
                            So the real question isn&apos;t &ldquo;is 100 GB enough?&rdquo; but &ldquo;what happens on the
                            day it isn&apos;t?&rdquo; On a personal project, being capped is an inconvenience. On anything
                            that takes orders or generates leads, being capped is an outage, and it tends to arrive on your
                            best traffic day, because that&apos;s when the ceiling is reached. That asymmetry, not the
                            allowance itself, is why revenue-generating sites belong on Pro from launch.
                        </BlogText>

                        <BlogText>
                            For sizing: 100 GB per month is roughly 50,000 page views if your pages weigh about 2 MB each,
                            or roughly 200,000 if you have optimised down to about 500 KB. Page weight moves that number
                            by 4x before traffic does, which is why compressing images and trimming JavaScript is also a
                            hosting-cost decision. Check your own average page weight against your own traffic instead of
                            trusting either estimate. All figures here are Vercel&apos;s current published values; confirm
                            them on the pricing page before you budget, because plans change.
                        </BlogText>

                        <BlogHeader id="free-storage">How much storage does Vercel give you for free?</BlogHeader>

                        <div data-speakable="true">
                            <BlogText>
                                Vercel Blob, the file-storage product, is free on Hobby within its usage limits: {spec("vercel-hobby-blob-included").value}, as of {asOf("vercel-hobby-blob-included")}.
                                You can create as many Blob stores as you need, and each new store counts as one
                                advanced operation. Individual files can be {spec("vercel-blob-file-size").value}, so every
                                access to a file that large is a cache miss.
                            </BlogText>
                        </div>

                        <BlogText>
                            The part that catches people isn&apos;t the storage figure. <strong>Hobby&apos;s included usage
                            is shared across all Vercel services in a project</strong>, and every request for a Blob file
                            counts as one CDN Request, cached or not, against the same 1,000,000 a month your pages use.
                            The bytes are metered as Blob Data Transfer, which has its own Hobby allowance of just 10 GB.
                            Moving heavy images or downloads into Blob doesn&apos;t make them free. It mostly moves them out
                            of your build. Two smaller details worth knowing: browsing your own Blob store
                            in the Vercel dashboard counts as advanced operations against your allowance, and if you do
                            exceed a Blob limit on Hobby you lose access to Blob for 30 days instead of receiving a bill.
                            Source: <a href="https://vercel.com/docs/vercel-blob/usage-and-pricing" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Vercel Blob pricing</a>, read in {asOf("vercel-hobby-blob-included")}.
                        </BlogText>

                        <BlogHeader id="check-usage">How to see your own usage before you hit a cap</BlogHeader>

                        <div data-speakable="true">
                            <BlogText>
                                Open your Vercel dashboard, select the right team in the team switcher, and choose
                                <strong> Usage</strong> in the sidebar. Set the billing-cycle dropdown to
                                <strong> Last 30 days</strong>, not the current cycle, because a partial month
                                hides the pattern. The allotment indicator shows how much of each included resource you
                                have consumed and the projected cost, and you can break the same view down by project and
                                by region to find what&apos;s eating the allowance.
                            </BlogText>
                        </div>

                        <BlogText>
                            On Pro, Vercel notifies you automatically when usage reaches {spec("vercel-pro-credit-notification").value}. Spend
                            Management, which can notify you, fire a webhook or pause production deployments at a set
                            spend amount, is a Pro feature. Vercel turns on spend notifications at {spec("vercel-pro-spend-notification-default").value} by default for new customers, but
                            pausing production when you reach the amount is a separate setting, so check what yours is
                            set to. If a Hobby project is approaching a limit, the two things that
                            move the number most are reducing page weight and serving large media from storage designed
                            for it instead of shipping it with the deployment, keeping in mind the shared-allowance point
                            above. Our guide to{" "}
                            <Link href="/blog/how-to-speed-up-your-website" className="text-cognac hover:underline">speeding up a website</Link>{" "}
                            measures page weight early, which is the same lever.
                        </BlogText>

                        <BlogHeader id="commercial-use">Can You Use the Vercel Free Plan for a Business Site?</BlogHeader>

                        <div data-speakable="true">
                            <BlogText>
                                No. Vercel&apos;s{" "}
                                <a href="https://vercel.com/legal/terms" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">terms of service</a>,
                                updated 19 October 2026, say: &ldquo;You shall only use the Services under a Hobby plan for
                                your personal or non-commercial use.&rdquo; A business site therefore needs a paid plan, Pro
                                or Enterprise. It&apos;s a rule about use, not traffic, so a business site using 2 GB a month
                                is still a business site.
                            </BlogText>
                        </div>

                        <BlogText>
                            Vercel&apos;s Fair Use Guidelines used to give examples of what counts as commercial. That section isn&apos;t on the
                            page, so the terms are now the rule to read. In our reading, a client site, a
                            store, a company brochure site or a lead-generation page is commercial, so we put those on Pro. A
                            portfolio, a personal blog or a learning project fits Hobby. If a project is borderline, ask
                            Vercel support.
                        </BlogText>
                        <BlogText>
                            The same terms, read on 9 December 2026, say {spec("vercel-terms-model-training").value}.
                            Teams handling confidential or regulated material should review the current terms,
                            data-processing agreement, account setting and approved data classification before deployment.
                        </BlogText>

                        <BlogHeader id="vercel-pricing">How much does Vercel cost for a business site?</BlogHeader>

                        <div data-speakable="true">
                            <BlogText>
                                As of {asOf("vercel-pro-price")}, Vercel Pro is {spec("vercel-pro-price").value} per team,
                                including {spec("vercel-pro-included").value}. Each extra deploying seat is {spec("vercel-pro-additional-seat").value}, and usage past the credit is billed on demand or
                                through Flat Rate CDN tiers. In the{" "}
                                <a href="#worked-bill" className="text-cognac hover:underline font-medium">worked example below</a>,
                                a three-person team with {BILL.views.toLocaleString("en-US")} page views a month pays $
                                {BILL.platform + BILL.extraSeats * BILL.seatPrice} a month, and the seats cost more than the traffic.
                            </BlogText>
                        </div>

                        <BlogText>
                            A Next.js hosting estimate worth trusting starts with the workload, not a visitor-count shortcut. Two websites with the same monthly traffic can have very different bills: one may serve mostly cached pages, while the other runs authentication, search, personalization, image transformations, and API calls on every visit. Record the current architecture and expected production behavior before comparing Vercel Pro with managed WordPress, Cloudflare Workers, Netlify, or another commercial host.
                        </BlogText>

                        <BlogText>
                            Build the estimate as <strong>platform fee + added deploying seats + paid add-ons + metered infrastructure usage</strong>, then account for the included allocations and monthly usage credit shown in Vercel&apos;s current pricing. Don&apos;t count Hobby allowances in a commercial scenario. Use at least three cases: a normal month, a campaign or seasonal peak, and an incident month with unusual function or transfer usage.
                        </BlogText>

                        <BlogList items={[
                            "Team access: count people who need deploying permissions separately from read-only collaborators, then verify the current seat rules.",
                            "Fast Data Transfer and CDN Requests: how heavy your pages are, how well they cache, how many requests a month, what gets downloaded, and where your traffic comes from.",
                            "Functions: list every API route, form handler, login, scheduled job, search, personalisation and incoming webhook.",
                            "Compute profile: measure Active CPU and provisioned memory for dynamic workloads instead of assuming every Next.js request is static.",
                            "Images and media: count the image transformations, what you serve optimised, video, big catalogues, and any files people download.",
                            "Everything outside the hosting fee: analytics, speed monitoring, logs, security, databases, email, the CMS, and support.",
                            "Spend controls and continuity: define alerts, hard limits, ownership, incident contacts, rollback steps, and the acceptable impact of a traffic spike."
                        ]} />

                        <BlogText>
                            Compare the result with an equivalent current-state total. A managed WordPress invoice may already bundle backups, caching, security, support, and recovery. A Vercel invoice doesn&apos;t represent the entire application stack if the site also uses a headless CMS, database, search service, transactional email, commerce backend, or monitoring platform. This is why a credible three-year comparison shows every retained and replacement service instead of subtracting one hosting headline from another; our{" "}
                            <Link href="/blog/wordpress-vs-custom-code-real-cost-3-years" className="text-cognac hover:underline">3-year cost comparison of WordPress vs custom code</Link>{" "}
                            works one through.
                        </BlogText>

                        <BlogQuote>
                            Forget whether Vercel can start at $20. Ask what the complete production workload costs under normal, peak, and failure conditions.
                        </BlogQuote>

                        {/* 20 Oct 2026: an illustrative monthly bill so the estimate method above has numbers in
                            it. Inputs are invented and labelled; prices come from spec-facts.json. */}
                        <BlogHeader id="worked-bill">A worked example: a three-person team&apos;s monthly Vercel bill</BlogHeader>
                        <InsightBox variant="info" label="Illustrative, not a real client">
                            An invented business site on Vercel Pro: three people who deploy, {BILL.views.toLocaleString("en-US")} page
                            views a month and pages that weigh about {BILL.pageMb} MB. We assume {BILL.requestsPerView} files
                            (HTML, scripts, styles, images, fonts) are requested from Vercel per page view; that&apos;s a
                            round number for the example, not a measured average. Files served entirely from the visitor&apos;s browser cache, without a network request, don&apos;t
                            count. Files served from Vercel&apos;s own cache do, and so do the requests a browser makes to
                            check whether a cached file is still current. The only server code is a contact form, and we assume its function usage stays
                            inside the {spec("vercel-pro-price").value} usage credit.
                        </InsightBox>
                        <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: A worked example: a three-person team's monthly Vercel bill">
                            <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                                <thead className="bg-stone-100 text-charcoal">
                                    <tr><th className="p-4">Line</th><th className="p-4">How it is worked out</th><th className="p-4">Monthly</th></tr>
                                </thead>
                                <tbody className="divide-y divide-stone-200 text-stone-700">
                                    <tr><th scope="row" className="row-head p-4 font-bold">Platform fee</th><td className="p-4">Includes the first deploying seat and the usage credit</td><td className="p-4">${BILL.platform}</td></tr>
                                    <tr><th scope="row" className="row-head p-4 font-bold">Two more deploying seats</th><td className="p-4">{spec("vercel-pro-additional-seat").value}</td><td className="p-4">${BILL.extraSeats * BILL.seatPrice}</td></tr>
                                    <tr><th scope="row" className="row-head p-4 font-bold">CDN</th><td className="p-4">{(BILL.views * BILL.pageMb / 1000).toLocaleString("en-US")} GB and {(BILL.views * BILL.requestsPerView).toLocaleString("en-US")} requests, inside the included tier of {spec("vercel-pro-cdn-capacity").value}</td><td className="p-4">$0</td></tr>
                                    <tr className="bg-stone-50 font-bold text-charcoal"><th scope="row" className="row-head p-4 font-bold">Total</th><td className="p-4">Before tax, the domain and anything outside Vercel</td><td className="p-4">${BILL.platform + BILL.extraSeats * BILL.seatPrice}</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <BlogText>
                            The seats cost more than the traffic here. Requests are the number to watch next: at about {BILL.requestsPerView} files a page, the included {BILL.includedRequests.toLocaleString("en-US")} requests cover roughly {Math.floor(BILL.includedRequests / BILL.requestsPerView).toLocaleString("en-US")} page views, long before the 1 TB of data transfer runs
                            out. If this site doubled its traffic and stayed over that for a full billing cycle, Vercel
                            would move it to the next Flat Rate CDN tier, {spec("vercel-flat-rate-cdn-next-tier").value},
                            at the start of the following cycle. From then the bill would be ${BILL.platform + BILL.extraSeats * BILL.seatPrice + BILL.nextTier} a month. The same team on Netlify Pro would
                            pay one $20 fee for all three people, and the question there becomes how many of its {spec("netlify-pro-credits").value} that traffic uses.
                        </BlogText>
                        <BlogHeader id="what-we-pay">What we actually pay for Vercel Pro</BlogHeader>
                        <BlogText>
                            The example above is made up. This is our own bill. Our Vercel team is on Pro with one seat, not
                            three, and hosts 18 projects, 9 of them on custom domains. Across the six invoices from June to
                            November 2026 we paid between $21.32 and $25.99 a month, tax included. In four of those months the
                            $20 usage credit covered all usage, so the bill was the $20 seat fee plus $1.32 tax. Usage went over
                            the credit twice, by $0.70 in July and $4.39 in November (pre-tax figures from the invoices).
                        </BlogText>
                        <BlogText>
                            In the billing cycle that ended on 9 November 2026, we used 58.67 GB of data transfer, about 6% of
                            the 1 TB included, and 2.9 million CDN requests (Vercel used to call them Edge Requests). Our team
                            is still on the older on-demand CDN billing, which includes 10 million requests. A new Pro team on
                            Flat Rate CDN gets 1 million, so the same traffic would move it up a tier. Usage that cycle came to
                            $24.39 before the credit, which is where the $4.39 overage comes from ($24.39 minus the $20 credit). The four largest lines were ISR writes ($8.42), build CPU minutes
                            ($3.89), Fast Origin Transfer ($3.54) and Fluid Active CPU ($3.45). On our account, which is mostly
                            cached content, page regeneration and builds cost more than bandwidth. Yours may differ. Checked
                            in our Vercel dashboard on 9 December 2026.
                        </BlogText>
                        <BlogText>
                            Check your build machine too. Build CPU minutes were the second-largest line on our November
                            bill, a total across all 18 projects. Our team default was Turbo, Vercel&apos;s largest build machine (30 vCPUs and 60 GB of memory),
                            though most of our projects had their own smaller setting and only a few still built on Turbo. On
                            9 December 2026 we switched every project to Elastic, the option Vercel marks as recommended, which
                            scales between 4 and 30 vCPUs based on recent build times, and the default for new Pro accounts
                            (machine specs from Vercel&apos;s build docs, read on 9 December 2026). You&apos;ll find it under Team Settings, then
                            Build and Deployment. We expect it to lower build cost for projects that were on a large machine,
                            but we don&apos;t have the numbers yet. We&apos;ll add them here after a full billing cycle.
                        </BlogText>
                        <BlogText>
                            What a build minute costs: Vercel bills every build machine on Pro at $0.0035 per CPU minute,
                            where a CPU minute is one minute of build time multiplied by the machine&apos;s vCPUs, and each
                            build&apos;s time is rounded up to the next whole minute{" ("}<a href="https://vercel.com/docs/builds/managing-builds" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Vercel&apos;s build docs</a>,
                            read on 9 December 2026). One minute of build time therefore costs:
                        </BlogText>
                        <div className="my-4 overflow-x-auto -mx-6 px-6 md:mx-0 md:px-0" tabIndex={0} role="region" aria-label="Table: What we actually pay for Vercel Pro">
                            <table className="w-full border-collapse text-sm min-w-[480px] responsive-stack-table">
                                <thead>
                                    <tr className="bg-stone-100">
                                        <th className="text-left p-4 font-bold text-charcoal border border-stone-300">Build machine</th>
                                        <th className="text-left p-4 font-bold text-charcoal border border-stone-300">vCPUs</th>
                                        <th className="text-left p-4 font-bold text-charcoal border border-stone-300">Cost per build minute</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <th scope="row" className="row-head p-4 border border-stone-300 font-medium">Basic</th>
                                        <td data-label="vCPUs" className="p-4 border border-stone-300 text-stone-600">2</td>
                                        <td data-label="Cost per build minute" className="p-4 border border-stone-300 text-stone-600">$0.007</td>
                                    </tr>
                                    <tr className="bg-stone-50">
                                        <th scope="row" className="row-head p-4 border border-stone-300 font-medium">Standard</th>
                                        <td data-label="vCPUs" className="p-4 border border-stone-300 text-stone-600">4</td>
                                        <td data-label="Cost per build minute" className="p-4 border border-stone-300 text-stone-600">$0.014</td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="row-head p-4 border border-stone-300 font-medium">Enhanced</th>
                                        <td data-label="vCPUs" className="p-4 border border-stone-300 text-stone-600">8</td>
                                        <td data-label="Cost per build minute" className="p-4 border border-stone-300 text-stone-600">$0.028</td>
                                    </tr>
                                    <tr className="bg-stone-50">
                                        <th scope="row" className="row-head p-4 border border-stone-300 font-medium">Turbo</th>
                                        <td data-label="vCPUs" className="p-4 border border-stone-300 text-stone-600">30</td>
                                        <td data-label="Cost per build minute" className="p-4 border border-stone-300 text-stone-600">$0.105</td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="row-head p-4 border border-stone-300 font-medium">Elastic</th>
                                        <td data-label="vCPUs" className="p-4 border border-stone-300 text-stone-600">4 to 30</td>
                                        <td data-label="Cost per build minute" className="p-4 border border-stone-300 text-stone-600">$0.014 to $0.105</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <BlogText>
                            A 9-minute build costs about $0.95 on Turbo and about $0.13 on a 4-vCPU machine, if it runs no
                            slower. The cheapest machine isn&apos;t always Elastic, though: it starts at 4 vCPUs, so a small
                            project that builds in under a minute costs twice as much per build as it would on Basic. As
                            Vercel&apos;s docs put it, a larger machine lowers build CPU minutes only if it cuts build time by at least
                            as much as it adds vCPUs.
                        </BlogText>
                        <h3 id="avoid-surprise-bill" className="text-xl md:text-2xl font-bold text-charcoal mt-10 mb-3 leading-tight">How we keep the Vercel bill from surprising us</h3>
                        <BlogText>
                            Surprise Vercel bills are a common worry. Developers have posted a 
                            <a href="https://www.reddit.com/r/webdev/comments/1f0b7ok/vercel_bills_too_high_full_source_code_of/" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">thread on Vercel bills being too high</a> 
                            (2024), a 
                            <a href="https://www.reddit.com/r/nextjs/comments/1ijic43/vercel_billing_rant/" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Vercel billing rant</a> 
                            (2025) and a 
                            <a href="https://www.reddit.com/r/nextjs/comments/1tjc8vy/cautionary_tale_i_got_a_1477_vercel_bill_from/" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">$1,477 bill from bots scraping an unreleased project</a> 
                            (2026). Each is one person&apos;s report. Three things keep our bill close to the $20 base:
                        </BlogText>
                        <ul className="list-disc pl-6 space-y-2 my-4 text-stone-700">
                            <li>
                                A budget in 
                                <a href="https://vercel.com/docs/spend-management" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Spend Management</a>.
                                Ours is $30 of on-demand usage, the spend beyond the $20 credit, and it only notifies us, by
                                email and in the dashboard, at 50%, 75% and 100%. New Pro teams start with a $200 budget. Vercel
                                can also pause production at the limit, but at team level that takes every project offline
                                until someone resumes it, so we leave pausing off for our store and client sites. The $1,477
                                poster says their limit didn&apos;t stop the charges, so treat a budget as an alarm, not a cap.
                            </li>
                            <li>Watching the Usage page for sudden jumps, so we see a spike before the invoice does.</li>
                            <li>
                                <a href="https://vercel.com/docs/bot-management" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Bot Protection</a>,
                                a managed firewall ruleset Vercel offers on all plans (docs read on 9 December 2026). On one of
                                our store projects, in a 24-hour sample from 9 December 2026, the firewall challenged
                                2.3k requests, denied 6 and rate-limited 22, and Bot Protection triggered about 2.6k times.
                                That shows the traffic the rules handled, not money saved, and our plan keeps only 24 hours of
                                firewall history. Vercel&apos;s docs also say Bot Protection doesn&apos;t work well behind a reverse
                                proxy such as Cloudflare.
                            </li>
                        </ul>
                        <BlogText>
                            This is one account, mostly cached content. A store or app with heavy server functions can see
                            bigger swings.
                        </BlogText>
                        <BlogHeader>Vercel Hobby vs Pro: A Launch Checklist</BlogHeader>

                        <BlogText>
                            For a commercial site on Pro, confirm the following in the written hosting and handover plan:
                        </BlogText>

                        <BlogList items={[
                            "The client owns or controls the Vercel team, domain, repository, billing method, and recovery contacts.",
                            "The selected plan permits the commercial workload and provides the required collaboration, security, privacy, and support features.",
                            "Expected traffic, data transfer, CDN requests, functions, builds, images, and logs have been modeled against current included usage.",
                            "Spend alerts and limits are configured, and someone is responsible for responding before a limit or unexpected bill becomes an incident.",
                            "Preview, production, environment-variable, rollback, DNS, and access-removal procedures are documented before handover.",
                            "The team rechecks current Vercel pricing and terms at proposal, launch, and renewal because plan features and limits can change."
                        ]} />

                        <BlogHeader>Four Vercel Hosting Decisions to Recheck in 2026</BlogHeader>

                        <BlogText>
                            Vercel pricing, usage limits, deployment portability, and competing platforms have changed. These four checks affect a 2026 Next.js hosting decision.
                        </BlogText>

                        <h3 id="active-cpu-pricing" className="text-xl md:text-2xl font-bold text-charcoal mt-10 mb-3 leading-tight">1. Active CPU pricing is the default Fluid Compute model since June 2025</h3>
                        <BlogText>
                            Vercel announced Active CPU pricing in June 2025 and made it the default Fluid Compute model for supported plans. The model separates Active CPU time from Provisioned Memory, so request shape and workload behavior affect cost. Commercial marketing and e-commerce teams should model their functions against Pro&apos;s included usage and overage rates instead of treating a technically small workload as Hobby-eligible. Source: <a href="https://vercel.com/blog/introducing-active-cpu-pricing-for-fluid-compute" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Vercel Active CPU announcement</a>.
                        </BlogText>

                        <h3 id="pro-bandwidth-overage" className="text-xl md:text-2xl font-bold text-charcoal mt-10 mb-3 leading-tight">2. Pro CDN usage is flat-rate by default for new teams</h3>
                        <BlogText>
                            Vercel made Flat Rate CDN generally available on {spec("vercel-flat-rate-cdn-ga-date").value}. New Pro teams have it on by default, and existing teams can switch over in Billing settings. Pro includes the lowest capacity tier at no extra cost: {spec("vercel-pro-cdn-capacity").value}. Vercel says a one-day spike doesn&apos;t change your bill. If a whole billing cycle goes over capacity, Vercel moves you to a higher tier at the start of the next cycle; the next tier up is {spec("vercel-flat-rate-cdn-next-tier").value}. Teams without Flat Rate CDN, and teams above its highest tier, pay on-demand rates instead: {spec("vercel-fast-data-transfer-on-demand").value} for Fast Data Transfer. Flat Rate CDN doesn&apos;t cover Fast Origin Transfer or functions, and it isn&apos;t meant for bulk downloads or sites where media files make up most of the bandwidth, so image-heavy catalogs and downloads still need modeling. Sources: <a href="https://vercel.com/docs/plans/pro-plan" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Vercel Pro plan docs</a>, <a href="https://vercel.com/docs/pricing/flat-rate-cdn" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Flat Rate CDN docs</a>, <a href="https://vercel.com/changelog/flat-rate-cdn-is-now-ga-for-pro-teams" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Vercel changelog</a> and <a href="https://vercel.com/docs/pricing/regional-pricing" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">regional pricing</a>.
                        </BlogText>

                        <h3 id="enterprise-floor" className="text-xl md:text-2xl font-bold text-charcoal mt-10 mb-3 leading-tight">3. Vercel Enterprise pricing is custom, not a public floor</h3>
                        <BlogText>
                            Vercel doesn&apos;t publish one universal Enterprise starting price. Pricing depends on the negotiated product, security, compliance, support, usage, and commercial terms. Treat third-party deal estimates as context, not a guaranteed floor, and request a current quote for an equivalent scope. Source: <a href="https://vercel.com/pricing" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Vercel pricing</a>.
                        </BlogText>

                        <h3 id="nextjs-16-build-adapters" className="text-xl md:text-2xl font-bold text-charcoal mt-10 mb-3 leading-tight">4. Next.js 16.2 stabilized the Adapters API</h3>
                        <BlogText>
                            Next.js 16.2 made the Adapters API stable, giving deployment platforms a public contract for consuming Next.js build output. That improves portability, but provider feature support, caching behavior, observability, and migration work still need to be tested for the application. Source: <a href="https://nextjs.org/blog/next-16-2" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Next.js 16.2 release notes</a>.
                        </BlogText>

                        <BlogHeader>Cloudflare Workers and Netlify: When to Consider Alternatives</BlogHeader>

                        <BlogText>
                            Vercel makes a sensible comparison baseline because it maintains Next.js and provides first-party deployment integration. Stable adapters make other platforms real candidates, but test compatibility and total cost against your own application.
                        </BlogText>

                        <BlogText>
                            <strong>Cloudflare Workers.</strong> Cloudflare&apos;s Next.js guide, as read in October 2026, recommends vinext, a tool in beta that reimplements the Next.js API on Vite, and keeps the OpenNext adapter as the path for existing apps that cannot move yet. Compare Workers pricing and limits with the app&apos;s traffic, compute, image, cache, and operational needs. Source: <a href="https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Cloudflare&apos;s Next.js deployment guide</a>.
                        </BlogText>

                        <BlogText>
                            <strong>Netlify.</strong> On price the two are closest where team size decides it: Netlify Pro is {spec("netlify-pro-price").value}, while Vercel Pro is {spec("vercel-pro-price").value} for the first deploying seat and {spec("vercel-pro-additional-seat").value} after it, so a five-developer team pays $20 against $100. Vercel answers back on framework integration, since it maintains Next.js. Netlify Pro includes {spec("netlify-pro-credits").value}, with extra credits sold at {spec("netlify-credit-pack").value} (read in October 2026 and not rechecked in December). Compare how your deploys, bandwidth, compute and web requests use up those credits instead of comparing headline prices. Source: <a href="https://www.netlify.com/pricing/" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Netlify pricing</a>.
                        </BlogText>

                        <BlogHeader id="controversial">Why is Vercel controversial?</BlogHeader>

                        <div data-speakable="true">
                            <BlogText>
                                Four documented things account for most of it, and all four come from Vercel&apos;s own
                                published terms and pricing, not rumour. Knowing them before you deploy is the
                                difference between a predictable bill and a surprising one.
                            </BlogText>
                        </div>

                        <BlogList items={[
                            "Usage-based billing. Past the $20 monthly credit, Pro bills usage on demand. Flat Rate CDN (above) stops a one-day traffic spike changing the CDN part of the bill, but functions are still billed per use, and a spend notification doesn't pause anything unless you set it to.",
                            "The Hobby licence is a use rule, not a traffic rule: Vercel's terms limit Hobby to personal or non-commercial use, whatever the traffic.",
                            "Content on Hobby and trial Pro plans may be used for model training. Vercel's terms, updated 19 October 2026, say so and let you opt out in team settings; on paid Pro it's off unless you opt in.",
                            "Lock-in, which has improved. Next.js capabilities historically landed on Vercel first and were awkward elsewhere. The Adapters API became stable in Next.js 16.2, giving other platforms a public contract for consuming Next.js build output, so portability is much better than it was.",
                        ]} />

                        <BlogText>
                            None of these is a reason to avoid Vercel. They&apos;re the four things to decide up front, not
                            discover afterwards: set a spend limit on day one, put commercial work on Pro from launch,
                            check the model-training setting if you handle confidential material, and confirm your
                            deployment target supports the Next.js features you use.
                        </BlogText>

                        <BlogHeader id="how-we-set-up-client-hosting">How We Set Up Vercel Hosting on a Client Build</BlogHeader>

                        <BlogText>
                            For custom Next.js business websites, we set up Vercel Pro. Hosting on our Vercel account is
                            included with our maintenance or SEO plan if you want it. Without a package, or whenever you ask, the
                            site runs in a Vercel team in your own name, on your own payment method. Either way the
                            domain, repository and billing contacts are written down at handover, so you&apos;re never
                            locked out of your own site by a company you no longer work with. Our{" "}
                            <Link href="/blog/website-monthly-running-cost" className="text-cognac hover:underline">monthly running cost breakdown</Link>{" "}
                            shows the full bill line by line.
                        </BlogText>

                        <BlogText>
                            Four decisions follow from that structure, and each one has a reason behind it:
                        </BlogText>

                        <BlogList items={[
                            "Pro from day one, not after a traffic threshold. A client site is commercial in our reading of Vercel's terms, so it never starts on Hobby.",
                            "Stakeholders get free viewer seats, not paid ones. Pro charges $20/month per additional deploying seat but includes unlimited read-only viewer seats, so marketing managers and clients who only need to see analytics and comment on previews cost nothing. Giving everyone a deploying seat is the cheapest mistake to avoid and the easiest one to make.",
                            "Spend management gets configured before launch, not after the first surprise. Whatever the account default is, it's a Vercel default, not a number chosen for this site; we read it during setup and set a threshold that matches the expected bill.",
                            "Billing, domain, repository and recovery contacts are checked as a set. Ownership of the Vercel team means little if the domain registrar or the repository sits somewhere else."
                        ]} />

                        <BlogText>
                            On performance figures, we hold ourselves to the same rule this article applies to Vercel&apos;s
                            numbers. We publish a before-and-after only alongside the test profile, date and conditions
                            that produced it. Our MyCustomPatches records predate that policy and are still being
                            reconciled, so no load-time or PageSpeed figures for that project appear here. The available
                            implementation detail is in the{" "}
                            <Link href="/work/mycustompatches" className="text-charcoal underline underline-offset-2 hover:text-stone-600 transition-colors">
                                MyCustomPatches project write-up
                            </Link>.
                        </BlogText>

                        <BlogQuote>
                            Separate the implementation result from the hosting plan: measure speed against the agreed pages, then price commercial hosting from real team and usage requirements.
                        </BlogQuote>

                        <BlogText>
                            The answer depends on your current invoices and the target workload. <BlogHighlight>Next.js on Vercel Pro may lower total operating cost, but managed WordPress can still be the better fit when its editing workflow, plugin ecosystem, support model, or <Link href="/blog/wordpress-migration-cost" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">migration cost</Link> outweighs the projected saving.</BlogHighlight>
                        </BlogText>

                    </div>

                    {/* CTA Section */}
                    <div className="bg-stone-50 border border-stone-200 rounded-lg p-8 mt-8 md:mt-16 text-center">
                        <h3 className="text-2xl font-bold mb-4">Need a Commercial Next.js Hosting Plan?</h3>
                        <p className="text-stone-600 mb-6">
                            Book a free discovery call. We&apos;ll review your current hosting costs, Vercel Pro requirements, and the migration inputs needed for a defensible comparison.
                        </p>
                        <CalModalButton className="inline-flex items-center gap-2 px-8 py-4 bg-charcoal text-white font-bold rounded-full hover:bg-stone-800 transition-all">
                                Book Discovery Call <ArrowRight className="w-5 h-5" />
                            </CalModalButton>
                    </div>

                    <blockquote className="border-l-4 border-cognac/30 pl-6 my-8 py-2">
                        <p className="text-stone-600 italic text-lg leading-relaxed">&quot;They worked with me to make a website that I could afford.&quot;</p>
                        <cite className="text-sm text-stone-500 not-italic block mt-2"><a href="https://www.trustpilot.com/review/pandacodegen.com" target="_blank" rel="nofollow noopener noreferrer" className="hover:text-cognac hover:underline">James Peace, via Trustpilot review</a></cite>
                    </blockquote>

                    {/* FAQ Section */}
                    {hostingFAQs.length > 0 && <BlogFaq faqs={hostingFAQs} />}

                    {/* Related Posts */}
                    <TopicUpLink postId="nextjs-hosting-zero-cost" />

                    <RelatedPosts currentPostId="nextjs-hosting-zero-cost" />

                </article>
            </main>
        </>
    );
}
