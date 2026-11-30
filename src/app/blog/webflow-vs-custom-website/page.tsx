import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight, Code2, FileArchive, LayoutTemplate, Users } from "lucide-react";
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
const QuoteModalButton = dynamicImport(() => import("@/components/ui/QuoteModalButton"));

const postId = "webflow-vs-custom-website";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
// 30 Nov 2026: checkpoint pass (crawled, not indexed since 29 Aug). This page is about the
// team and the budget shape (editor seats, the Premium-to-Team plan jump); exports and the
// exit steps live on the Webflow migration posts and are linked. Answer-first openers; refund
// line per /terms. Webflow prices stay as dated in the table, not re-checked today.
const title = "Webflow vs Custom Website: Which Fits Your Team and Budget";
const description =
    "Keep Webflow while your designers like its editor and its features cover your customers. Go custom when customers need to book, pay or log in, or plan costs jump.";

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
        modifiedTime: "2026-11-30",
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
            dateModified: "2026-11-30",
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
            timeRequired: "PT12M",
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
                            Webflow vs Custom Website: <span className="italic text-cognac">Which Fits Your Team and Budget</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            Keep Webflow while your designers like its visual editor and its features cover what customers
                            need to do. Choose a custom website when customers need to book, pay or log in in ways Webflow
                            makes hard, or when governance or localization would push you from Webflow&apos;s Premium plan
                            to its Team plan. Decide on four things: who edits, what customers need, what you own, and who
                            maintains it.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Page reviewed November 30, 2026. Webflow prices and limits are dated where they appear.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="webflow-vs-custom-website" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="webflow-vs-custom-website" published="2026-03-27" readTime="7 min read" />

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">The short answer</h2>
                        <BlogList
                            items={[
                                "Choose Webflow when visual production and a managed platform fit the required workflows.",
                                "Optimize Webflow when the platform fits but the implementation is slow or difficult.",
                                "Choose custom when required behavior, data, portability or release control justifies engineering ownership.",
                                "Price both options with the same scope and operating period.",
                            ]}
                        />
                    </section>

                    <div className="my-8 grid gap-4 sm:grid-cols-4">
                        {[
                            { icon: Users, title: "People", body: "Who designs, edits, approves and operates the site?" },
                            { icon: LayoutTemplate, title: "Workflow", body: "How do pages, CMS and campaigns ship?" },
                            { icon: Code2, title: "Control", body: "Which experiences and integrations are required?" },
                            { icon: FileArchive, title: "Exit", body: "What data, code, accounts and licenses move?" },
                        ].map(({ icon: Icon, title: cardTitle, body }) => (
                            <div key={cardTitle} className="rounded-xl border border-stone-200 bg-stone-50 p-5">
                                <Icon className="mb-3 h-5 w-5 text-cognac" />
                                <h3 className="mb-2 font-bold text-charcoal">{cardTitle}</h3>
                                <p className="text-sm leading-relaxed text-stone-600">{body}</p>
                            </div>
                        ))}
                    </div>

                    <BlogHeader>Four things that decide Webflow or custom</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Start with four practical questions. Can your staff update the site? Can customers complete the tasks you need? Who owns the code and accounts? What will hosting, support and future changes cost? Then compare the design and speed of the finished websites.
                        </BlogText>
                    </div>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[900px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Factor</th><th className="p-4">Webflow question</th><th className="p-4">Custom question</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><td className="p-4 font-bold">Editing</td><td className="p-4">Do visual design and current editor roles fit the team?</td><td className="p-4">Which CMS and preview workflow will replace them?</td></tr>
                                <tr><td className="p-4 font-bold">Requirements</td><td className="p-4">Can native features, code components or supported apps deliver the need?</td><td className="p-4">Does the requirement justify custom product work?</td></tr>
                                <tr><td className="p-4 font-bold">Control</td><td className="p-4">Are platform access, export and provider boundaries acceptable?</td><td className="p-4">Who owns code, data, accounts, security and release?</td></tr>
                                <tr><td className="p-4 font-bold">Running costs and support</td><td className="p-4">Do the plan, extra services and included support meet your needs?</td><td className="p-4">Who pays for hosting and services, and who keeps the code updated?</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <InsightBox variant="info" label="How to read the four factors">
                        Take them one at a time and note which way each one points. When three or four point the same
                        way, that is the answer, and switching against it adds cost without solving anything. When they
                        split evenly, look at which factor is moving fastest: a team about to grow, a content operation
                        about to get busier or a set of requirements about to expand tells you where you will be in a
                        year, which is the horizon the decision actually has to survive.
                    </InsightBox>

                    <BlogHeader>Who can edit a Webflow site versus a custom one?</BlogHeader>
                    <BlogText>
                        Webflow suits teams where designers want to change layouts themselves: its visual environment
                        lets them build without handing every layout change to an engineer. Its current content-editor role can update copy, assets, CMS content and selected
                        page settings while protecting the site structure. A custom site can offer a structured CMS,
                        preview and reusable components, but layout changes may require development. Test the real
                        publishing workflow with the people who will use it.
                    </BlogText>

                    <BlogText>
                        One dated change belongs in this factor rather than in a footnote. Webflow&apos;s{" "}
                        <a href="https://help.webflow.com/hc/en-us/articles/48412420902675-Legacy-Editor-deprecation-FAQ" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">legacy Editor deprecation FAQ</a>
                        confirms the legacy Editor and legacy Editor whitelabeling were removed on August 4, 2026, with
                        existing legacy Editor users moved to a free client seat or a limited seat. If the people who publish your content have
                        been using the legacy Editor, the workflow you are comparing against a custom CMS is the seat
                        and role model rather than the one they used last year. Test the comparison against what they
                        will actually be using. The wider sequence is in{" "}
                        <Link href="/blog/webflow-user-accounts-sunset-date-2026" className="text-cognac hover:underline">our guide to the Webflow sunset dates</Link>.
                    </BlogText>

                    <BlogHeader>What can Webflow not integrate with?</BlogHeader>
                    <BlogText>
                        Webflow connects to most marketing tools, but complex bookings, member areas, custom
                        applications and deep CRM links are where it gets hard. List what you need first: forms, search,
                        localization, ecommerce, membership, analytics, consent and CRM.
                    </BlogText>
                    <BlogText>
                        Webflow has native features,
                        apps, custom code and React code components, but support and plan requirements differ. Custom code can implement more
                        specific behavior, while transferring testing, security and maintenance responsibility. Where a
                        requirement turns into application work instead of a page, it belongs under{" "}
                        <Link href="/services/custom-engineering" className="text-cognac hover:underline">custom engineering</Link>.
                    </BlogText>

                    <BlogHeader>What Webflow&apos;s AI and app hosting change</BlogHeader>
                    <BlogText>
                        Webflow&apos;s plans now cover more than pages. As of 30 November 2026, its pricing page lists
                        Webflow AI, an MCP server and Webflow Cloud app hosting on every site plan from the free
                        Starter up, and AEO agents on the $2,500 Team plan. That narrows the gap with a custom build for
                        small app features and AI-assisted editing.
                    </BlogText>
                    <BlogText>
                        It doesn&apos;t change who runs the platform. An app hosted on Webflow Cloud runs on
                        Webflow&apos;s infrastructure, so ask what you could take with you if you left, the same way
                        you&apos;d check the code export below.
                    </BlogText>

                    <BlogHeader>Do you own your Webflow site, and can you export it?</BlogHeader>
                    <BlogText>
                        You own your Webflow content, but you can&apos;t export a working site: paid Workspaces can
                        export HTML, CSS, JavaScript and assets, and sites can move between Workspaces.
                    </BlogText>
                    <BlogText>
                        The export is not a full portable application: current documentation
                        excludes working CMS, ecommerce, User Accounts, localized content beyond the primary locale,
                        forms, search, password protection and code components. A custom target should still define
                        repository, accounts, data export, pre-existing code and third-party licenses in writing. We
                        take the wider question apart in{" "}
                        <Link href="/blog/do-you-own-your-website" className="text-cognac hover:underline">do you own your website</Link>, and
                        one dependency worth checking early is covered in our guide to the{" "}
                        <Link href="/blog/webflow-user-accounts-sunset-date-2026" className="text-cognac hover:underline">Webflow User Accounts timeline</Link>.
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
                        Webflow&apos;s three-year cost is its plan and add-ons plus the jump you hit when you need
                        governance or localization, which is where the table below matters.
                    </BlogText>
                    <BlogText>
                        Reconcile the Website and
                        Workspace plans, add-ons, external tools, commerce fees and internal time. Then calculate the custom alternative&apos;s design, migration, hosting,
                        CMS, forms, email, database, search, monitoring, security, support and engineering. Free
                        allowances are not a permanent commercial-cost promise. Our method for reconciling the platform
                        side is in{" "}
                        <Link href="/blog/webflow-true-cost" className="text-cognac hover:underline">building Webflow cost from the invoice</Link>, and
                        the transition side is in{" "}
                        <Link href="/blog/webflow-migration-cost" className="text-cognac hover:underline">what a Webflow migration involves</Link>.
                    </BlogText>

                    <BlogText>
                        Most comparisons of this pair describe Webflow&apos;s cost as &quot;monthly subscription fees&quot;
                        and stop there, which is not a number you can put in a budget. These are Webflow&apos;s published
                        list prices, <strong>read from webflow.com/pricing on 5 August 2026</strong>, annual billing. The Starter, Basic, Premium and Team prices were rechecked on 30 November 2026:
                    </BlogText>
                    <div className="my-6 overflow-x-auto" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full border-collapse text-left text-sm">
                            <thead>
                                <tr className="border-b border-stone-300">
                                    <th className="py-2 pr-4 font-semibold text-charcoal">Plan or add-on</th>
                                    <th className="py-2 pr-4 font-semibold text-charcoal">Price</th>
                                    <th className="py-2 font-semibold text-charcoal">What it covers</th>
                                </tr>
                            </thead>
                            <tbody className="text-stone-600">
                                <tr className="border-b border-stone-200"><td className="py-2 pr-4">Starter</td><td className="py-2 pr-4">Free</td><td className="py-2">webflow.io subdomain, 2 static pages, 1 GB bandwidth, 50 form submissions</td></tr>
                                <tr className="border-b border-stone-200"><td className="py-2 pr-4">Basic</td><td className="py-2 pr-4">$15/mo</td><td className="py-2">Custom domain, 300 static pages, 10 GB bandwidth, no CMS</td></tr>
                                <tr className="border-b border-stone-200"><td className="py-2 pr-4">Premium</td><td className="py-2 pr-4">$25/mo</td><td className="py-2">Adds Webflow CMS, selectable bandwidth, site search, code components</td></tr>
                                <tr className="border-b border-stone-200"><td className="py-2 pr-4"><strong>Team</strong> (Platform plan)</td><td className="py-2 pr-4"><strong>$2,500/mo</strong></td><td className="py-2">Annual contract required. Includes a site and Workspace, Localize, AEO agents, publishing workflows and governance; additional sites and extras are quoted by Webflow</td></tr>
                                <tr className="border-b border-stone-200"><td className="py-2 pr-4">Optimize add-on</td><td className="py-2 pr-4">$299/mo</td><td className="py-2">Scales on page views</td></tr>
                                <tr className="border-b border-stone-200"><td className="py-2 pr-4">Analyze add-on</td><td className="py-2 pr-4">$9/mo</td><td className="py-2">Scales on sessions</td></tr>
                                <tr><td className="py-2 pr-4">Localize</td><td className="py-2 pr-4">$9 or $29/mo</td><td className="py-2">$9 covers 1-3 locales, $29 covers 1-10</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Team&apos;s price, annual contract and included site and Workspace were rechecked on November 30, 2026.
                        Do not add a separate Site plan charge for the site included in that bundle.
                    </BlogText>
                    <BlogText>
                        Two things to take from that table rather than from the headline number. The jump that decides
                        most comparisons is <strong>$25 to $2,500</strong>: there is no tier between Premium and Team, so
                        the moment you need governance, publishing workflows or localization at scale, the platform line
                        is no longer a rounding error in the comparison. And the add-ons are priced on usage (page views
                        for Optimize, sessions for Analyze, locale count for Localize), so a growing site&apos;s Webflow
                        bill grows with it, which is the opposite of how the fixed custom-build cost behaves after
                        launch. Prices are per site and exclude tax. <strong>Re-check them before quoting: this table is
                        dated on purpose.</strong>
                    </BlogText>
                    <BlogText>
                        The custom side behaves differently after launch, and it is worth stating precisely rather than
                        as a win. <strong>A custom build does not become free once it ships.</strong> Hosting still
                        meters bandwidth, function invocations and database rows, and the bill still moves with
                        traffic. What changes is <em>what</em> you are metered on and who you pay: infrastructure you
                        can price, move or re-architect, rather than a plan tier whose feature set and price are both
                        set by one vendor. The Team-tier jump above has no equivalent on the custom side, because there
                        is no tier to jump to; adding governance or another locale is engineering work you scope and
                        schedule.
                    </BlogText>
                    <BlogText>
                        That cuts both ways, which is the part most comparisons skip. Engineering work has to be
                        bought, from staff or an agency, and if nobody owns the site after launch a custom build decays
                        in ways a managed platform does not: dependencies age, security patches stop, and the cost
                        arrives later as a rebuild, not monthly as a subscription. <strong>So the comparison isn&apos;t
                        cheaper versus more expensive. It is a predictable subscription with a ceiling on what you
                        can change, against a variable engineering cost with no ceiling on what you can change.</strong>{" "}
                        Which is better depends on whether you have someone to do the changing.
                    </BlogText>
                    <BlogText>
                        The custom side starts at a build price rather than a subscription, and the question people
                        actually ask is whether the entry number is real. We answer that directly in{" "}
                        <Link href="/blog/how-much-does-a-website-cost#is-1500-good" className="text-cognac hover:underline">whether $1,500 is a good price for a website</Link>,
                        including what has to be true of the scope for it to be honest at that number.
                    </BlogText>
                    <BlogText>
                        Check two ongoing costs before choosing. First, editor seats: count the people who
                        need to log in and check how each option bills them, because a platform that charges per seat
                        and an editor your developer hosts and maintains that does not will diverge as the team grows. Second, plan ceilings:
                        managed plans commonly cap CMS items, form submissions and bandwidth, and a custom build moves
                        those limits to the hosting and service contracts you choose.
                        Neither option is unlimited. Know which ceiling you are buying and what happens when you reach
                        it.
                    </BlogText>
                    <BlogText>
                        Budget shape counts as much as budget size. A managed platform trades a low entry cost for a
                        bill that never stops; a custom build trades a larger one-off cost for a smaller recurring one.
                        If cash flow is tight this quarter, preferring the smaller monthly commitment is a legitimate
                        business decision rather than a failure of nerve, and it is worth saying out loud in the
                        comparison instead of being argued away by a spreadsheet.
                    </BlogText>

                    <BlogHeader>What a custom build gives you that Webflow cannot</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Five controls, and every one of them is a control rather than an outcome. Custom code buys you the ability to decide the architecture, the providers and the release process. It does not buy speed, accessibility or maintainability, all of which still have to be designed, tested and paid for.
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
                        Those are potential controls, not automatic outcomes. A custom site can still be slow,
                        inaccessible, insecure, expensive or difficult to edit. Acceptance and operation must be
                        designed and tested.
                    </BlogText>
                    <BlogText>
                        For a concrete example of a website connected to business operations, see our{" "}
                        <Link href="/work/a-step-above-medical" className="text-cognac hover:underline">A Step Above Medical training platform case study</Link>.
                        We rebuilt its WordPress website with Next.js and Sanity and built a separate Supabase
                        portal for classes, students, payments and certificates. If those operational workflows
                        are what your business needs, our{" "}
                        <Link href="/services/backend-development" className="text-cognac hover:underline">backend development service</Link>{" "}
                        covers the database, access rules, integrations and admin screens to scope alongside the website.
                    </BlogText>

                    <BlogHeader>Is Webflow slower than a custom site?</BlogHeader>
                    <BlogText>
                        Webflow isn&apos;t automatically slower than a custom site: it has no universal PageSpeed
                        ceiling, and custom code doesn&apos;t guarantee any score. Measure representative routes with field{" "}
                        <Link href="/blog/core-web-vitals-explained" className="text-cognac hover:underline">Core Web Vitals</Link>{" "}
                        where available and repeated
                        mobile and desktop lab tests. Google says Core Web Vitals support page experience, while
                        relevance and other signals still matter. A faster implementation does not guarantee rankings.
                    </BlogText>
                    <BlogText>
                        If the move changes URLs, follow Google&apos;s site-move guidance: inventory URLs, keep them
                        stable where practical, map relevant redirects, update internal links and canonicals, publish
                        sitemaps and monitor Search Console. Rankings, indexing and timing remain controlled by search
                        engines. We answer the underlying worry directly in{" "}
                        <Link href="/blog/will-migrating-hurt-my-seo" className="text-cognac hover:underline">will migrating hurt my SEO</Link>.
                    </BlogText>

                    <BlogHeader>Which businesses should stay on Webflow?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Solo consultants and design-led agencies usually do well staying on Webflow; businesses that
                            need product data, structured content at volume or a large catalogue usually need custom. The
                            table below maps common business shapes to where they usually land. These are patterns, not
                            rules.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Webflow: visual marketing production is the main job and supported platform features cover the requirements.",
                            "Webflow optimization: the platform fits, while the current implementation has measured problems.",
                            "Hybrid: Webflow remains the marketing surface and custom systems handle bounded application workflows.",
                            "Migrate to custom when what you need on portability, data, experience, integrations or release process has outgrown what the platform allows.",
                        ]}
                    />
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[900px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Business profile</th><th className="p-4">Technical capacity</th><th className="p-4">Content operation</th><th className="p-4">Usually points to</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><td className="p-4 font-bold">Solo consultant, brochure site</td><td className="p-4">None in-house</td><td className="p-4">Occasional, self-edited</td><td className="p-4">Webflow</td></tr>
                                <tr><td className="p-4 font-bold">Small design-led agency</td><td className="p-4">Design-strong, code-light</td><td className="p-4">Frequent visual iteration</td><td className="p-4">Webflow</td></tr>
                                <tr><td className="p-4 font-bold">Service business running content SEO</td><td className="p-4">None in-house, has a development relationship</td><td className="p-4">Frequent and structured</td><td className="p-4">Custom</td></tr>
                                <tr><td className="p-4 font-bold">Product marketing site tied to an app</td><td className="p-4">In-house engineering</td><td className="p-4">Must read product or API data</td><td className="p-4">Custom</td></tr>
                                <tr><td className="p-4 font-bold">Commerce brand with a large catalogue</td><td className="p-4">Varies</td><td className="p-4">High-volume structured records</td><td className="p-4">Custom or hybrid</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Those are patterns, not rules. A solo consultant with a technical background and serious search
                        ambitions can reasonably choose custom, and an agency that values design velocity can reasonably
                        stay on Webflow past the row that describes it. Decide from the four factors, not from the label
                        on the business.
                    </BlogText>

                    <BlogHeader>When Webflow is still the right choice</BlogHeader>
                    <BlogText>
                        Webflow can be the better choice when designers need direct visual control, the CMS model fits,
                        the required features are supported, current cost is acceptable, and the organization prefers
                        managed hosting and platform operation. Choosing custom solely because it sounds more modern is
                        not a business case.
                    </BlogText>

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
                    </BlogText>

                    <BlogHeader>PandaCodeGen commercial and acceptance terms</BlogHeader>
                    <BlogText>
                        Our custom builds start at $1,500 (Starter, up to 7 pages), $3,500 (Growth, 8 to 20 pages) and
                        $5,000 (Scale). The price is fixed in writing, paid 30 percent when we start and 70 percent on
                        delivery. If we fail to deliver the signed scope, we refund 100 percent of the fees paid under
                        it. Starter includes 15 days of free support after launch; Growth and Scale include 30.
                    </BlogText>
                    <BlogText>
                        A 90-plus performance target must
                        name representative pages, mobile and desktop profiles, three consecutive tests and a written
                        remedy in the accepted project terms. The tiers and what sits inside each one are set out on
                        our{" "}
                        <Link href="/pricing" className="text-cognac hover:underline">pricing page</Link>, and the wider
                        set of transition inputs is in{" "}
                        <Link href="/blog/website-migration-cost-2026" className="text-cognac hover:underline">what drives migration cost</Link>.
                    </BlogText>

                    <BlogHeader>Webflow or custom: the deciding question</BlogHeader>
                    <BlogText>
                        Keep Webflow if your staff like the editor and it handles the work. Choose a custom build when you need features or connections that are difficult to deliver there, and the benefits justify the build and support costs. Agree those features and costs before starting.
                    </BlogText>

                    {postFAQs.length > 0 && (
                        <>
                            <BlogFaq faqs={postFAQs} heading="Frequently asked questions" />
                        </>
                    )}

                    <BlogHeader>When Webflow stops fitting the business</BlogHeader>
                    <BlogText>
                        Webflow fits less well when the business runs on what happens after the page: bookings, payments, customer accounts and staff approvals. When those live in separate tools joined together, staff spend time keeping them in step, and customers notice when they drift apart.
                    </BlogText>
                    <BlogText>
                        A custom build puts the website and that system in one place. The <Link href="/work/a-step-above-medical" className="text-cognac hover:underline font-medium">A Step Above Medical case study</Link> shows one: course pages, booking, payments and a staff portal. If you are moving off Webflow, see <Link href="/services/webflow" className="text-cognac hover:underline font-medium">Webflow migration</Link>.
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
                        <h2 className="mb-4 text-2xl font-bold text-white">Where Webflow does well: agent readability</h2>
                <p className="mb-6 text-lg leading-relaxed text-stone-700">
                    One place the comparison goes in Webflow&apos;s favour, and it is worth saying because most
                    comparison articles never concede anything. PageSpeed Insights now reports an Agentic Browsing
                    score covering whether an assistant can read a page: accessibility-tree structure, layout
                    stability and an llms.txt file. On 29 August 2026 we ran it across nine sites on different
                    platforms. Eight failed the accessibility-tree check. The one that passed everything, scoring
                    3 of 3, was webflow.com.
                </p>
                <p className="mb-6 text-lg leading-relaxed text-stone-700">
                    That is one page, not a survey, and a marketing site, not a customer&apos;s build.
                    But it is a fair indication that Webflow&apos;s output is semantically respectable, and that
                    machine readability is not the reason to leave it. The reasons to consider leaving are the ones
                    covered above: cost at scale, what you own, and what happens when a feature you depend on is
                    retired. Choose on those, not on a score Webflow does well at.
                </p>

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
