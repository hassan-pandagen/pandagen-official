import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogList, BlogText, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import { spec, asOf } from "@/data/spec-facts";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const QuoteModalButton = dynamicImport(() => import("@/components/ui/QuoteModalButton"));

const postId = "webflow-vs-custom-website";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
// 30 Nov 2026: checkpoint pass (crawled, not indexed since 29 Aug). This page is about the
// team and the budget shape (editor seats, the Premium-to-Team plan jump); exports and the
// exit steps live on the Webflow migration posts and are linked. Answer-first openers; refund
// line per /terms.
// 17 Dec 2026: tothbot review. Prices re-read on webflow.com/pricing today (spec facts re-dated);
// export wording now the register's (help.webflow.com blocks automated reads, so not re-read).
const title = "Webflow vs Custom Website (2026): When to Stay, When to Build";
const description =
    "When should you move from Webflow to a custom website? Compare editing, plan costs and what it takes to add bookings, payments or customer logins.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "Webflow vs custom website",
        "custom code vs Webflow",
        "Webflow alternative",
        "should I leave Webflow",
        "Webflow migration",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-03-27",
        modifiedTime: "2026-12-17",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/webflow-vs-custom-website")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "Webflow pricing", url: "https://webflow.com/pricing" },
    { name: "Webflow Team plan bundle", url: "https://help.webflow.com/hc/en-us/articles/51059955082387-Updated-pricing-and-simplified-plans-for-May-2026" },
    { name: "Webflow site plans", url: "https://help.webflow.com/hc/en-us/articles/33961232582419-Choose-a-Site-plan" },
    { name: "Webflow content editor", url: "https://help.webflow.com/hc/en-us/articles/33961251014931-Edit-site-content-as-a-content-editor" },
    { name: "Webflow code export", url: "https://help.webflow.com/hc/en-us/articles/33961386739347-How-do-I-export-my-Webflow-site-code" },
    { name: "Webflow CMS", url: "https://help.webflow.com/hc/en-us/articles/33961307099027-Intro-to-the-Webflow-CMS" },
    { name: "Webflow legacy Editor deprecation FAQ", url: "https://help.webflow.com/hc/en-us/articles/48412420902675-Legacy-Editor-deprecation-FAQ" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            image: ogImageUrlForPath("/blog/webflow-vs-custom-website"),
            description,
            datePublished: "2026-03-27",
            dateModified: "2026-12-17",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["Webflow", "Website migration", "Content management systems", "Technical SEO", "Next.js"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Website platforms",
            inLanguage: "en-US",
            about: [
                { "@type": "Thing", name: "Webflow", sameAs: ["https://en.wikipedia.org/wiki/Webflow"] },
                { "@type": "Thing", name: "Content management system", sameAs: ["https://en.wikipedia.org/wiki/Content_management_system"] },
                { "@type": "Thing", name: "Website migration", sameAs: ["https://en.wikipedia.org/wiki/Data_migration"] },
            ],
            wordCount: 2374,
            timeRequired: "PT10M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: sources.map((source) => ({ "@type": "CreativeWork", ...source })),
        },
        {
            "@type": "WebPage",
            name: title,
            "@id": "https://www.pandacodegen.com/blog/webflow-vs-custom-website#webpage",
            url: "https://www.pandacodegen.com/blog/webflow-vs-custom-website",
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            breadcrumb: { "@id": "https://www.pandacodegen.com/blog/webflow-vs-custom-website#breadcrumb" },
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

export default function WebflowVsCustomWebsitePage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/webflow-vs-custom-website#breadcrumb"} items={postCrumbs(postId, "Webflow vs custom")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Website platforms</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Webflow vs Custom Website: <span className="italic text-cognac">When to Stay, When to Build</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            The main difference is who runs and limits the system: Webflow runs the editor, hosting and
                            updates and caps what you can change; a custom build has far fewer built-in caps, and you or your
                            developer maintain it. Keep Webflow while your designers like its visual editor and its features cover
                            what customers need to do. Choose a custom website when customers need to book, pay or log in
                            in ways Webflow makes hard, or when governance or localization would push you from Premium to
                            Team.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Webflow plan and add-on prices checked on webflow.com/pricing December 17, 2026; code export
                            and Starter limits from Webflow&apos;s docs, October 2026.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="webflow-vs-custom-website" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="webflow-vs-custom-website" published="2026-03-27" readTime="10 min read" />

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">The short answer</h2>
                        <BlogList
                            items={[
                                "Optimize Webflow when the platform fits but the implementation is slow or difficult.",
                                "Go custom when bookings, payments, logins, data or release control need more than Webflow allows.",
                                "Price both options with the same scope and operating period.",
                            ]}
                        />
                    </section>

                    <BlogHeader id="dealbreakers">Webflow vs a custom website: the dealbreakers</BlogHeader>
                    <BlogText>
                        Each Webflow row comes from Webflow&apos;s own pages, with the date we checked it. Our{" "}
                        <Link href="/blog/squarespace-vs-custom-website" className="text-cognac hover:underline">Squarespace vs custom website comparison</Link>{" "}
                        uses the same table for Squarespace.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Webflow vs a custom website: the dealbreakers">
                        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">What to check</th><th className="p-4">Webflow</th><th className="p-4">Custom website</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">Plan jump</th><td className="p-4">Premium {spec("webflow-premium-price").value}, then Team {spec("webflow-team-price").value} on an annual contract, with nothing in between (checked {asOf("webflow-team-price")})</td><td className="p-4">No plan tiers; more features are scoped work</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Code export</th><td className="p-4">{spec("webflow-code-export-scope").value} (checked {asOf("webflow-code-export-scope")})</td><td className="p-4">Your repository, CMS data and accounts</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Free Starter plan</th><td className="p-4">{spec("webflow-starter-limits").value} (lifetime form cap; checked {asOf("webflow-starter-limits")})</td><td className="p-4">No free tier; hosting is a running cost</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Ecommerce fee</th><td className="p-4">Ecommerce Standard $29 a month billed yearly, with a 2% transaction fee (checked {asOf("webflow-ecommerce-plan-prices")})</td><td className="p-4">Your payment provider&apos;s fees only</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Legacy Editor</th><td className="p-4">Removed August 4, 2026, per Webflow&apos;s deprecation FAQ (not rechecked December 17); editors moved to client or limited seats</td><td className="p-4">The editor roles you specify</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">App hosting</th><td className="p-4">Webflow Cloud runs {spec("webflow-cloud-frameworks").value}; DevLink: {spec("webflow-devlink-direction").value} (checked {asOf("webflow-cloud-frameworks")})</td><td className="p-4">Any framework on hosting you choose</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Hosting, security and code</th><td className="p-4">Webflow hosts and updates the platform</td><td className="p-4">You or your developer run them; get the code, accounts and handover notes in your name in case the builder leaves</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader id="cost-and-speed">How does Webflow compare to custom development on cost and speed?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Webflow costs {spec("webflow-premium-price").value} on Premium or {spec("webflow-team-price").value} on Team, billed yearly, while a custom website is a
                            one-off build plus hosting and upkeep; Webflow agencies list a median starting price of
                            $5,000 (self-reported starting prices, with a different scope from our tiers). On speed,
                            neither has a fixed score, and the details are in the cost and speed sections below.
                        </BlogText>
                    </div>

                    <BlogHeader id="is-webflow-good">Is Webflow good?</BlogHeader>
                    <BlogText>
                        Yes, Webflow is good for design-led teams who want to change layouts themselves in the Webflow
                        Designer and whose features fit its CMS, forms and supported apps. It gets expensive when you
                        need Team-level governance or localization, and hard when customers need bookings, accounts or
                        payments beyond what it supports.
                    </BlogText>

                    <BlogHeader>Who can edit a Webflow site versus a custom one?</BlogHeader>
                    <BlogText>
                        Webflow suits teams where designers want to change layouts themselves: the Webflow Designer
                        lets them build without handing every layout change to an engineer. Its current content-editor role can update copy, assets, CMS content and selected
                        page settings while protecting the site structure. A custom site can offer a structured CMS,
                        preview and reusable components, but layout changes may require development. Test the real
                        publishing workflow with the people who will use it.
                    </BlogText>
                    <BlogText>
                        Webflow&apos;s{" "}
                        <a href="https://help.webflow.com/hc/en-us/articles/48412420902675-Legacy-Editor-deprecation-FAQ" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">legacy Editor deprecation FAQ</a>{" "}
                        says the legacy Editor and legacy Editor whitelabeling were removed on August 4, 2026, with
                        existing legacy Editor users moved to a free client seat or a limited seat. If the people who
                        publish your content used the legacy Editor, compare a custom CMS against the seat and role
                        model they&apos;ll use now.
                    </BlogText>

                    <BlogHeader>What can Webflow not integrate with?</BlogHeader>
                    <BlogText>
                        Complex bookings, member areas, custom applications and deep CRM links are where Webflow gets
                        hard. List what you need first: forms, search, localization, ecommerce, membership, analytics,
                        consent and CRM.
                    </BlogText>
                    <BlogText>
                        Webflow has native features, apps, custom code and React code components, but support and plan
                        requirements differ. Custom code can implement more specific behavior, while transferring
                        testing, security and maintenance responsibility. Where a requirement turns into application
                        work instead of a page, it belongs under{" "}
                        <Link href="/services/custom-engineering" className="text-cognac hover:underline">custom engineering</Link>.
                    </BlogText>

                    <BlogHeader id="webflow-cloud">Webflow Cloud vs traditional Webflow hosting</BlogHeader>
                    <BlogText>
                        Traditional Webflow hosting serves the pages you build in the Designer. Webflow Cloud hosts apps
                        built in {spec("webflow-cloud-frameworks").value} (checked {asOf("webflow-cloud-frameworks")}).
                        As of 30 November 2026, Webflow&apos;s pricing page listed Webflow AI, an MCP server and Webflow
                        Cloud on every site plan from the free Starter up, and AEO agents on the {spec("webflow-team-price").value} Team plan. That narrows the gap with a custom build for
                        small app features and AI-assisted editing.
                    </BlogText>
                    <BlogText>
                        It doesn&apos;t change who runs the platform. An app hosted on Webflow Cloud runs on
                        Webflow&apos;s infrastructure, so ask what you could take with you if you left, the same way
                        you&apos;d check the code export below.
                    </BlogText>

                    <BlogHeader>Do you own your Webflow site, and can you export it?</BlogHeader>
                    <BlogText>
                        You own your Webflow content, and Webflow&apos;s code export gives you {spec("webflow-code-export-scope").value} (checked {asOf("webflow-code-export-scope")}). So
                        you can take the design and static pages, but CMS-driven pages, accounts and a store have to be
                        rebuilt.
                    </BlogText>
                    <BlogText>
                        A custom target should still define repository, accounts, data export, pre-existing code and
                        third-party licenses in writing. We take the wider question apart in{" "}
                        <Link href="/blog/do-you-own-your-website" className="text-cognac hover:underline">do you own your website</Link>.
                        To see how Webflow&apos;s export compares with Wix, Squarespace, Shopify and WordPress, read our{" "}
                        <Link href="/blog/website-portability" className="text-cognac hover:underline">website export comparison across eight platforms</Link>.
                    </BlogText>
                    <InsightBox variant="warning" label="Ownership wording">
                        Client content remains the client&apos;s. Transfer of custom deliverables follows full payment
                        and the signed agreement. PandaCodeGen retains reusable tools and pre-existing code, and
                        third-party licenses remain in force.
                    </InsightBox>

                    <BlogHeader>What does Webflow cost over three years?</BlogHeader>
                    <BlogText>
                        Webflow costs {spec("webflow-premium-price").value} on Premium and {spec("webflow-team-price").value} on Team, billed yearly, with no plan in between. Over three
                        years that&apos;s $900 on Premium or $90,000 on Team, before add-ons, seats and commerce fees.
                    </BlogText>
                    <BlogText>
                        These are Webflow&apos;s published list prices in US dollars, per site, plus tax, read from
                        webflow.com/pricing on December 17, 2026:
                    </BlogText>
                    <div className="my-6 overflow-x-auto" tabIndex={0} role="region" aria-label="Table: What does Webflow cost over three years?">
                        <table className="w-full border-collapse text-left text-sm">
                            <thead>
                                <tr className="border-b border-stone-300">
                                    <th className="py-2 pr-4 font-semibold text-charcoal">Plan or add-on</th>
                                    <th className="py-2 pr-4 font-semibold text-charcoal">Price</th>
                                    <th className="py-2 font-semibold text-charcoal">What it covers</th>
                                </tr>
                            </thead>
                            <tbody className="text-stone-600">
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head py-2 pr-4 font-normal">Starter</th><td className="py-2 pr-4">Free</td><td className="py-2">{spec("webflow-starter-limits").value}</td></tr>
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head py-2 pr-4 font-normal">Basic</th><td className="py-2 pr-4">{spec("webflow-basic-price").value}</td><td className="py-2">Custom domain, {spec("webflow-basic-limits").value}</td></tr>
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head py-2 pr-4 font-normal">Premium</th><td className="py-2 pr-4">{spec("webflow-premium-price").value}</td><td className="py-2">Adds Webflow CMS, selectable bandwidth, site search, code components</td></tr>
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head py-2 pr-4 font-normal"><strong>Team</strong> (Platform plan)</th><td className="py-2 pr-4"><strong>{spec("webflow-team-price").value}</strong></td><td className="py-2">Annual contract required. Includes {spec("webflow-team-inclusions").value}; additional sites and extras are quoted by Webflow</td></tr>
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head py-2 pr-4 font-normal">Optimize add-on</th><td className="py-2 pr-4">{spec("webflow-optimize-addon").value}</td><td className="py-2">Scales on page views</td></tr>
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head py-2 pr-4 font-normal">Analyze add-on</th><td className="py-2 pr-4">{spec("webflow-analyze-addon").value}</td><td className="py-2">Scales on sessions</td></tr>
                                <tr><th scope="row" className="row-head py-2 pr-4 font-normal">Localize</th><td className="py-2 pr-4">{spec("webflow-localize-essential").value} or {spec("webflow-localize-advanced").value}</td><td className="py-2">Essential covers 1 to 3 locales, Advanced 1 to 10</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Don&apos;t add a separate Site plan charge for the site included in Team. The add-ons are priced
                        on usage (page views for Optimize, sessions for Analyze, locale count for Localize), so a
                        growing site&apos;s Webflow bill grows with it.
                    </BlogText>
                    <BlogText>
                        A custom build doesn&apos;t become free once it ships: hosting still meters bandwidth,
                        functions and database rows, and someone has to keep the code updated. So the comparison is a
                        predictable subscription with a ceiling on what you can change, against a variable engineering
                        cost with far fewer built-in caps. Which is better depends on whether you have someone to do the changing.
                        Our method for the platform side is in{" "}
                        <Link href="/blog/webflow-true-cost" className="text-cognac hover:underline">building Webflow cost from the invoice</Link>, and
                        the transition side is in{" "}
                        <Link href="/blog/webflow-migration-cost" className="text-cognac hover:underline">what a Webflow migration involves</Link>.
                        On the custom side, we cover{" "}
                        <Link href="/blog/how-much-does-a-website-cost#is-1500-good" className="text-cognac hover:underline">whether $1,500 is a good price for a website</Link>.
                    </BlogText>

                    <BlogHeader id="agency-prices">What Webflow agencies charge</BlogHeader>
                    <BlogText>
                        Webflow Certified Partners list a starting price on Webflow&apos;s partner directory. We read
                        every listing on December 5, 2026: {spec("webflow-partner-starting-prices").value}. These are self-reported starting prices, not
                        final quotes, and each partner&apos;s scope differs from our tiers. To see where a quote you&apos;ve received sits among
                        them, or to build a first- and second-year Webflow budget, use our free{" "}
                        <Link href="/tools/website-cost-check" className="text-cognac hover:underline">Website Cost Check</Link>.
                    </BlogText>

                    <BlogHeader>What a custom build gives you that Webflow cannot</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Custom development gives you control over the architecture, the providers and the release
                            process. It doesn&apos;t give you speed, accessibility or maintainability for free: those
                            still have to be designed, tested and paid for.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Architecture designed around the accepted experience and data requirements.",
                            "Choice of CMS, deployment, providers and release process.",
                            "Who owns the project code and accounts, and how another developer can take over.",
                            "A documented path to replace individual vendors or another development team.",
                            "Custom integrations, workflows and measurement when the business case supports them.",
                        ]}
                    />
                    <BlogText>
                        For a concrete example of a website connected to business operations, see our{" "}
                        <Link href="/work/a-step-above-medical" className="text-cognac hover:underline">A Step Above Medical training platform case study</Link>.
                        It was a WordPress move: we rebuilt its WordPress website with Next.js and Sanity and built
                        a separate Supabase portal for classes, students, payments and certificates. If those
                        operational workflows are what your business needs, our{" "}
                        <Link href="/services/backend-development" className="text-cognac hover:underline">backend development service</Link>{" "}
                        covers the database, access rules, integrations and admin screens to scope alongside the website.
                    </BlogText>

                    <BlogHeader>Is Webflow slower than a custom site?</BlogHeader>
                    <BlogText>
                        Webflow isn&apos;t automatically slower than a custom site: it has no universal PageSpeed
                        ceiling, and custom code doesn&apos;t guarantee any score. Measure representative routes with field{" "}
                        <Link href="/blog/core-web-vitals-explained" className="text-cognac hover:underline">Core Web Vitals</Link>{" "}
                        where available and repeated mobile and desktop lab tests.
                    </BlogText>

                    <BlogHeader id="seo">Do Webflow sites rank better for SEO than custom builds?</BlogHeader>
                    <BlogText>
                        No. Neither platform ranks better by itself: Google ranks pages on relevance and other signals,
                        and Core Web Vitals are one part of page experience. What matters is how each site is built, and
                        in a move, whether old URLs are kept or redirected. If the move changes URLs, follow Google&apos;s
                        site-move guidance: inventory URLs, keep them stable where practical, map redirects, update
                        internal links and canonicals, publish sitemaps and monitor Search Console. We answer the
                        underlying worry in{" "}
                        <Link href="/blog/will-migrating-hurt-my-seo" className="text-cognac hover:underline">will migrating hurt my SEO</Link>.
                    </BlogText>

                    <BlogHeader id="stay">Who should stay on Webflow</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Solo consultants and design-led agencies usually do well staying on Webflow, when designers
                            need direct visual control, the CMS fits, the features they need are supported and the
                            current cost is acceptable. Choosing custom only because it sounds more modern isn&apos;t a
                            business case.
                        </BlogText>
                    </div>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Who should stay on Webflow">
                        <table className="w-full min-w-[900px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Business profile</th><th className="p-4">Technical capacity</th><th className="p-4">Content operation</th><th className="p-4">Usually points to</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">Solo consultant, brochure site</th><td className="p-4">None in-house</td><td className="p-4">Occasional, self-edited</td><td className="p-4">Webflow</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Small design-led agency</th><td className="p-4">Design-strong, code-light</td><td className="p-4">Frequent visual iteration</td><td className="p-4">Webflow</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Service business running content SEO</th><td className="p-4">None in-house, has a development relationship</td><td className="p-4">Frequent and structured</td><td className="p-4">Custom</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Product marketing site tied to an app</th><td className="p-4">In-house engineering</td><td className="p-4">Must read product or API data</td><td className="p-4">Custom</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Commerce brand with a large catalogue</th><td className="p-4">Varies</td><td className="p-4">High-volume structured records</td><td className="p-4">Custom or hybrid</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        These are patterns, not rules. A solo consultant with a technical background and serious search
                        ambitions can reasonably choose custom, and an agency that values design speed can reasonably
                        stay on Webflow past the row that describes it.
                    </BlogText>

                    <BlogHeader id="go-custom">Who should go custom</BlogHeader>
                    <BlogText>
                        Go custom when the business runs on what happens after the page: bookings, payments, customer
                        accounts and staff approvals. When those live in separate tools joined together, staff spend
                        time keeping them in step.
                    </BlogText>
                    <BlogList
                        items={[
                            "Customers need to book, pay or log in in ways Webflow makes hard.",
                            "Governance or localization would move you from Premium to Team.",
                            "The site must read product or app data, or hold a large structured catalogue.",
                            "Someone will own the code after launch, in-house or through a care plan.",
                            "Hybrid works too: Webflow stays the marketing site and custom systems handle bounded workflows.",
                        ]}
                    />

                    <BlogHeader>If you leave Webflow, what happens next?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            If you leave Webflow, build the new site in parallel while the Webflow site stays live, so the
                            decision stays reversible until launch. Give every old address a planned destination: its new
                            page, or the closest relevant one. The six steps below are the same for any platform move.
                        </BlogText>
                    </div>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>List every page, CMS collection, form, asset, script and integration, and who owns each.</li>
                        <li>Define target editing, account, data, architecture and operating requirements.</li>
                        <li>Preserve useful URLs and map every changed URL.</li>
                        <li>Build and migrate in parallel while the current site remains available.</li>
                        <li>Test content, function, accessibility, SEO, analytics, consent and performance.</li>
                        <li>Cut over with monitoring, rollback triggers, handoff and contract-defined support.</li>
                    </ol>
                    <BlogText>
                        Our{" "}
                        <Link href="/services/webflow" className="text-cognac hover:underline">Webflow migration service</Link>{" "}
                        is built around that sequence, and the steps of the exit itself are covered in{" "}
                        <Link href="/blog/leaving-webflow-2026" className="text-cognac hover:underline">what leaving Webflow involves</Link>.
                        The same questions apply to the other managed platforms in our{" "}
                        <Link href="/blog/squarespace-vs-custom-website" className="text-cognac hover:underline">Squarespace vs custom website</Link>,{" "}
                        <Link href="/blog/shopify-vs-custom-website" className="text-cognac hover:underline">Shopify vs custom website</Link> and{" "}
                        <Link href="/blog/woocommerce-vs-custom-website" className="text-cognac hover:underline">WooCommerce vs custom website</Link> comparisons.
                    </BlogText>

                    <BlogHeader>What a move to custom costs with us</BlogHeader>
                    <BlogText>
                        Our website tiers are Starter from $1,500 (up to 7 pages), Growth from $3,500 (8 to 20 pages)
                        and Scale from $5,000 (more than 20 pages or a complex store), paid 30 percent when we start and
                        70 percent at launch. Builds with bookings, payments and a portal start at $10,000 and are paid
                        30/40/30, with the last 30 percent after a live booking test. Starter includes 15 days of free
                        support after launch; Growth and Scale include 30. If we fail to deliver the signed scope, we
                        refund 100% of the fees paid for it and start the refund within 4 to 5 business days.
                    </BlogText>
                    <BlogText>
                        A 90-plus performance target must name representative pages, mobile and desktop profiles, three
                        consecutive tests and a written remedy in the accepted project terms. The tiers are set out on
                        our{" "}
                        <Link href="/pricing" className="text-cognac hover:underline">pricing page</Link>, and the wider
                        set of transition inputs is in{" "}
                        <Link href="/blog/website-migration-cost-2026" className="text-cognac hover:underline">what drives migration cost</Link>.
                    </BlogText>

                    {postFAQs.length > 0 && (
                        <>
                            <BlogFaq faqs={postFAQs} heading="Frequently asked questions" />
                        </>
                    )}

                    <BlogHeader id="agent-readability">Where Webflow does well: agent readability</BlogHeader>
                    <BlogText>
                        PageSpeed Insights reports an Agentic Browsing score for whether an assistant can read a page.
                        On 29 August 2026 we ran it across nine sites on different platforms. Eight failed the
                        accessibility-tree check; the webflow.com page we tested passed all three. That&apos;s one page,
                        tested on one date, and a marketing site rather than a customer&apos;s build, so it says machine
                        readability isn&apos;t a reason to leave Webflow, and nothing more.
                    </BlogText>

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
                        <h2 className="mb-3 font-serif text-3xl">Get a Webflow fit and migration plan</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            We will compare staying, optimizing, using a hybrid and migrating against one requirement
                            set. Extra features and pages can be discussed after the inventory.
                        </p>
                        <QuoteModalButton cta="webflow_vs_custom_plan" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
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
