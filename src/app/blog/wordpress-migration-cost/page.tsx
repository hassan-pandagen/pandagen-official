import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { SIGNED_SCOPE_REFUND } from "@/data/company-facts";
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
import { wordpressMovePrices } from "@/data/datasets";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const QuoteModalButton = dynamicImport(() => import("@/components/ui/QuoteModalButton"));

const postId = "wordpress-migration-cost";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "WordPress to Next.js Migration Cost in 2026: Scope and Tiers";
const description =
    "Price a WordPress to Next.js migration from URLs, templates, content, plugins, data, integrations, SEO, accessibility, acceptance, cutover and support.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "WordPress migration cost",
        "WordPress to Next.js migration cost",
        "migrate WordPress to Next.js",
        "WordPress website migration",
        "WordPress to custom website",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-03-22",
        modifiedTime: "2026-12-28",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/wordpress-migration-cost")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "WordPress export documentation", url: "https://wordpress.org/documentation/article/tools-export-screen/" },
    { name: "WordPress REST API handbook", url: "https://developer.wordpress.org/rest-api/" },
    { name: "Kinsta: free WordPress migrations", url: "https://kinsta.com/wordpress-hosting/migration/" },
    { name: "SiteGround: how a website is transferred", url: "https://www.siteground.com/kb/how_is_a_website_transfered" },
    { name: "WordPress.com pricing", url: "https://wordpress.com/pricing/" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            description,
            datePublished: "2026-03-22",
            dateModified: "2026-12-28",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["WordPress", "WordPress export", "Website migration", "Content management systems", "URL redirection", "Technical SEO", "Next.js"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            image: ogImageUrlForPath(`/blog/${postId}`),
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "WordPress",
            keywords: ["WordPress migration cost", "WordPress to Next.js migration cost", "host transfer versus platform migration", "average price to move a WordPress site"],
            wordCount: 3566,
            timeRequired: "PT18M",
            inLanguage: "en-US",
            about: [
                { "@type": "Thing", name: "WordPress", sameAs: ["https://en.wikipedia.org/wiki/WordPress"] },
                { "@type": "Thing", name: "Data migration", sameAs: ["https://en.wikipedia.org/wiki/Data_migration"] },
                { "@type": "Thing", name: "Web hosting service", sameAs: ["https://en.wikipedia.org/wiki/Web_hosting_service"] },
                { "@type": "Thing", name: "WordPress migration cost" },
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
            primaryImageOfPage: { "@type": "ImageObject", url: ogImageUrlForPath(`/blog/${postId}`) },
            datePublished: "2026-03-22",
            dateModified: "2026-12-28",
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

export default function WordPressMigrationCostPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "WordPress migration cost")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">WordPress migration pricing</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            WordPress to Next.js Migration Cost: <span className="italic text-cognac">Scope Before Price</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            Rebuilding a WordPress site as a custom Next.js build costs from $1,500 with PandaCodeGen
                            for a small site of up to 7 pages, $3,500 for a broader marketing site, and $5,000 where
                            templates, data or integrations multiply. Those are our prices, not a market average. If you
                            only want the same WordPress site on a different host, that&apos;s a different job and it&apos;s
                            often free: Kinsta&apos;s migration page is titled &ldquo;Unlimited Free WordPress Migrations
                            From All Hosts&rdquo;, and SiteGround offers a free Migrator plugin plus one free professional
                            migration for new clients. Don&apos;t pay platform-migration prices for a host change.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Checked December 22, 2026 against WordPress, Google and hosting provider documentation.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="wordpress-migration-cost" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="wordpress-migration-cost" published="2026-03-22" readTime="8 min read" />

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">Key takeaways</h2>
                        <BlogList
                            items={[
                                "Moving the same WordPress site to a new host is a different job and usually free, so don't pay platform-migration prices for a host change.",
                                "Page count sets the starting tier. Templates, data and integrations move a quote between tiers.",
                                "A cheap quote usually leaves out forwarding every old URL, content reconciliation, rebuilding page-builder layouts and form handling end to end.",
                                "If the measured bottleneck is specific and repairable, fix it on WordPress and re-test before concluding the platform is the constraint.",
                            ]}
                        />
                    </section>

                    
                    {/* 8 Oct 2026: removed quotation whose full source could not be independently rechecked. */}
                    {/* 8 Oct 2026: removed quotation whose full source could not be independently rechecked. */}

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">PandaCodeGen planning tiers</h2>
                        <p className="mb-4 leading-relaxed text-stone-700">
                            Our planning prices start at $1,500 for a small site, $3,500 for a larger marketing site and $5,000 when the project needs more page types, data or business connections. Page count sets the starting tier, and Starter covers up to 7 pages. The number of distinct templates, the state of the data and the integrations then decide whether a quote moves up. We agree a fixed price before starting. Your proposal lists exactly what is included, how we check the finished work, what happens if it falls short and how ownership is handed over. We have no minimum project size. After launch, our Website Care &amp; SEO Plan starts at $500 a month and covers hosting, maintenance, fixes and on-page SEO; that&apos;s our price, and no build requires it.
                        </p>
                        <BlogList
                            items={[
                                "Starter begins at $1,500 for a small, bounded migration of up to 7 pages, with or without a small blog.",
                                "Growth begins at $3,500 for 8 to 20 pages, more page layouts or integration work.",
                                "Scale begins at $5,000 for larger or more operationally sensitive scope.",
                                "Bigger stores, apps, regulated data and unusual integrations are priced on their own.",
                                "Your written quote, not this article, sets the final price, what you get, what counts as done, and what happens if it is not.",
                            ]}
                        />
                    </section>

                    <InsightBox variant="info" label="Why this page publishes only our own tiers">
                        The prices above are ours. We do not publish a market-wide range for a WordPress migration,
                        because ranges like that mix unlike project types, scopes, regions and levels of finish, and a
                        figure stated without a defined sample and scope is not something a buyer can plan against. What we do have is a
                        count: on 28 December 2026, {wordpressMovePrices.publish} companies published their own price for moving a WordPress site to custom code,
                        and the middle one was about ${wordpressMovePrices.middle.toLocaleString("en-US")}. <Link href="/services/wordpress-migration#market-prices" className="underline underline-offset-4">See the price table and its limits</Link>. When you
                        see an average elsewhere, check whether it mixes free host transfers with full platform
                        rebuilds. Establish which
                        job you are buying first, then use our tiers as a starting point and let the accepted written
                        terms set the final price, included work, sign-off checks and how we correct problems.
                    </InsightBox>

                    <BlogHeader id="tiers">Which tier your migration lands in</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Page count sets where a quote starts: up to 7 pages is Starter, from $1,500, 8 to 20 pages is Growth, from $3,500, and a larger site is Scale, from $5,000. From there, the number of distinct templates, the state of the data and the integrations that have to survive the move decide the price, and those three explain most gaps between two quotes for the same site. Read the fourth column, because that&apos;s where most quotes move.
                        </BlogText>
                    </div>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Which tier your migration lands in">
                        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Tier</th><th className="p-4">Planning range</th><th className="p-4">Potential fit</th><th className="p-4">Common scope expansion</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">Starter</th><td className="p-4">From $1,500</td><td className="p-4">Up to 7 pages, few repeatable templates, a blog if you have one, simple forms</td><td className="p-4">Redesign, custom data, many unique layouts or integrations</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Growth</th><td className="p-4">From $3,500</td><td className="p-4">Broader marketing site of 8 to 20 pages, with defined integrations</td><td className="p-4">Complex search, localization, accounts or workflows</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Scale</th><td className="p-4">From $5,000</td><td className="p-4">More than 20 pages, or larger data, commerce or operational scope</td><td className="p-4">Subscriptions, regulated data, multiple systems or markets</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Custom</th><td className="p-4">Scoped separately</td><td className="p-4">Application behavior and risk outside a standard website tier</td><td className="p-4">Discovery identifies the appropriate delivery model</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Three made-up sites show how that works:
                    </BlogText>
                    <BlogList
                        items={[
                            "A six-page site with a blog and one contact form starts at Starter: from $1,500, with $450 to start and $1,050 on delivery.",
                            "A 15-page site with two page layouts and a list of old addresses to forward starts at Growth: from $3,500, with $1,050 to start and $2,450 on delivery.",
                            "A larger site with product data or a connection to another business system starts at Scale: from $5,000, with $1,500 to start and $3,500 on delivery.",
                        ]}
                    />
                    <BlogText>
                        The same tiers with their full inclusions sit on the{" "}
                        <Link href="/pricing" className={inlineLinkClass}>pricing page</Link>; if this article and that
                        page ever disagree, the pricing page is correct. The delivery process
                        behind them is set out on our{" "}
                        <Link href="/services/wordpress-migration" className={inlineLinkClass}>WordPress to Next.js migration service page</Link>.
                        To compare us with others, see{" "}
                        <Link href="/blog/wordpress-to-nextjs-migration-agencies" className={inlineLinkClass}>what WordPress to Next.js agencies charge</Link>.
                    </BlogText>

                    <BlogHeader id="host-vs-platform">Are you changing hosts, or changing platforms?</BlogHeader>

                    <div data-speakable="true">
                        <BlogText>
                            Two different jobs share one word, and only one of them is worth agency money. Moving a
                            WordPress site from one host to another keeps the same software, theme, plugins and
                            database, and nothing is rebuilt. That&apos;s the free job from the top of this page: ask your
                            incoming host first, because{" "}
                            <a href="https://kinsta.com/wordpress-hosting/migration/" target="_blank" rel="noopener noreferrer" className={inlineLinkClass}>Kinsta</a>{" "}
                            and{" "}
                            <a href="https://www.siteground.com/kb/how_is_a_website_transfered" target="_blank" rel="noopener noreferrer" className={inlineLinkClass}>SiteGround</a>{" "}
                            both move standard WordPress sites as part of their hosting, and so do{" "}
                            <a href="https://www.hostinger.com/website-migration" target="_blank" rel="noopener noreferrer" className={inlineLinkClass}>Hostinger</a>{" "}
                            and{" "}
                            <a href="https://getflywheel.com/free-migrations/" target="_blank" rel="noopener noreferrer" className={inlineLinkClass}>Flywheel</a>. On December 23, 2026 all four had their own staff do the move for free. SiteGround says that covers your first site, and Flywheel charges $49 if you want it done faster. <strong>If all you need is a host
                            change, don&apos;t pay migration prices for it.</strong>
                        </BlogText>
                    </div>
                    <BlogText>
                        A platform migration is the other job. Content comes out of WordPress and gets rebuilt in
                        something that works differently: templates, plugins, forms, search, checkout and the editor
                        workflow are reproduced rather than transferred, and every URL has to be mapped so the search
                        traffic survives. That is what the tiers above price. Published figures that mix the two jobs
                        are why quotes for a &ldquo;WordPress migration&rdquo; vary so widely, and why the
                        same phrase can honestly describe a free one-click host transfer and a full rebuild. Our{" "}
                        <Link href="/blog/website-migration-cost-2026" className={inlineLinkClass}>cross-platform migration cost guide</Link>{" "}
                        applies the same split to every source platform.
                    </BlogText>
                    <BlogText>
                        A third case sits in between. Staying on WordPress but changing where it runs and how it is
                        built is a hosting or performance decision rather than a migration, and{" "}
                        <Link href="/blog/how-to-fix-slow-wordpress" className={inlineLinkClass}>our method for fixing a slow WordPress site</Link>{" "}
                        covers it for a fraction of a rebuild budget. A fourth: staying on WordPress.com rather than
                        self-hosting. WordPress.com publishes a free plan, then Personal at $4 a month, Premium at $8, Business at $25 and Commerce at $45, all
                        billed annually, with a custom domain free for the first year on paid annual plans. Those
                        figures are read from{" "}
                        <a href="https://wordpress.com/pricing/" target="_blank" rel="noopener noreferrer" className={inlineLinkClass}>WordPress.com&apos;s pricing page</a>{" "}
                        on December 22, 2026, and they change; check them before budgeting against them.
                    </BlogText>

                    <BlogHeader id="diy-plugin">The DIY plugin route, and the four things that break it</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Between a free host transfer and a paid rebuild sits the option most cost articles list and
                            then drop: moving the site yourself with a migration plugin. For a standard WordPress site
                            going to another WordPress host, that route works and costs almost
                            nothing. We think it&apos;s the right answer for many simple sites. The next
                            paragraph covers where it stops working, so you know before you start.
                        </BlogText>
                    </div>
                    <BlogText>
                        We watch for four conditions where the plugin route can break. A database large
                        enough that the export times out on shared hosting, which usually shows up as a partial
                        archive rather than an error. Serialized data in the options table (settings stored as one packed string that breaks if its length changes), where a find-and-replace
                        on the old domain silently corrupts anything the plugin did not unserialize first. Custom
                        tables (extra storage a plugin adds to your database) that the migration tool does not know to carry, which is common with
                        membership, booking and form-entry plugins. And anything multisite (several sites sharing one WordPress install), where the mapping between
                        sites and their uploads is the thing that breaks rather than the content.
                    </BlogText>
                    <BlogText>
                        The practical test before you commit to the DIY route: check the database size, search the
                        options table for serialized values, list any plugin that created its own tables, and confirm
                        the site is single-site. If all four come back clean, do it yourself and keep the money. If any
                        one of them does not, the plugin will still appear to succeed, and you will find out which
                        records were lost after the DNS has moved.
                    </BlogText>

                    <BlogHeader id="pages">After page count, price the templates</BlogHeader>
                    <BlogText>
                        Price the systems that make the pages. One template can produce hundreds of consistent posts, while ten manually composed pages may
                        contain ten distinct layouts and behaviors. Group URLs by template, content model and journey.
                        Record page-builder components, shortcodes, reusable blocks, custom post types, taxonomies,
                        forms and conditional behavior. That way, a large blog on one
                        template can cost less to move than a handful of hand-built landing pages.
                    </BlogText>

                    <BlogHeader id="inventory">The migration inventory</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            What a migration costs is decided by what is on this list, which is why the inventory comes before the quote rather than after it. Eight categories cover a WordPress site, and the ones that surprise people are custom fields, shortcodes and the plugins holding data nobody has opened in years. Build it from a crawl, not from memory.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Which URLs can be crawled, what status they return, their canonicals, titles, descriptions, and whether they can be indexed",
                            "Templates, Gutenberg blocks, builder widgets, shortcodes and reusable sections",
                            "Posts, pages, custom post types, taxonomies, custom fields, and how they relate to each other",
                            "Media files with their captions and alt text, what references them, and anything that needs resizing",
                            "Forms, email, CRM, analytics, consent, search and third-party embeds",
                            "Users, roles, accounts, gated content and personal data",
                            "Commerce, orders, subscriptions, bookings, memberships and payment integrations",
                            "Redirects, sitemaps, structured data, internal links and campaign routes",
                        ]}
                    />

                    <BlogHeader id="cheap-quotes">What a cheap quote usually leaves out</BlogHeader>
                    <BlogText>
                        The gap between a low quote and a realistic one is rarely the build. It is the work that only
                        becomes visible once someone opens the current site properly. When you compare quotes, check each
                        of these explicitly. If an item is absent from the written scope, assume it is absent from the
                        price, and ask what happens when it turns up mid-project. Page-builder sites deserve particular
                        care here, and we have written separately about{" "}
                        <Link href="/blog/elementor-kills-seo" className={inlineLinkClass}>how Elementor affects search performance</Link>{" "}
                        and{" "}
                        <Link href="/blog/divi-theme-slow" className={inlineLinkClass}>how the Divi theme affects page speed</Link>.
                    </BlogText>
                    <BlogList
                        items={[
                            "Every existing web address forwarded to its new page, including archive pages, tag and category pages, image pages and campaign links. Sending every old address to the homepage doesn't count: visitors and Google lose the page they came for.",
                            "Content migration with reconciliation, not just an export. Counts checked, fields mapped, relationships preserved, media re-linked and exceptions reported.",
                            "Page-builder layouts rebuilt as templates. Elementor, Divi, WPBakery and similar store layout as their own markup and shortcodes, so what comes out of a WordPress export is not something a different architecture can render. In the inventories we've run, those pages had to be rebuilt, and someone has to price that.",
                            "Form handling end to end: submission, validation, spam protection, notification delivery, storage and whatever CRM or email tool currently receives the data.",
                            "The editorial experience after launch. Which CMS, which fields, who can publish, how preview and scheduling work. A site nobody can update is a problem you discover in week three.",
                            "Your analytics and cookie consent keep working, so your history still lines up and nothing quietly stops tracking on launch day.",
                            "Accessibility work, if it matters to you. Retrofitting it after the templates are built costs more than designing to it.",
                            "Launch, monitoring and rollback. DNS, verification, a named decision-maker and a documented way back if something is wrong.",
                        ]}
                    />
                    <InsightBox variant="warning" label="The items that typically get added after signing">
                        In our experience the four that most often arrive as change requests are page-builder layouts
                        nobody inventoried, a plugin whose workflow data was not noticed until it broke, content cleanup
                        that turned out to be larger than the export suggested, and integrations discovered late because
                        they were configured by someone who has since left. None of these are dishonest on the seller&apos;s
                        part. They are the predictable consequence of quoting before inventorying. Ask any provider how
                        they price scope discovered mid-project, and get the answer in writing before you start, so a surprise plugin becomes a priced change, not an argument.
                    </InsightBox>

                    <BlogHeader id="export">What WordPress export covers</BlogHeader>
                    <BlogText>
                        WordPress documents a Tools Export function that creates an XML export for supported content,
                        including posts, pages, custom post types, comments, custom fields, taxonomies and users in the
                        described export. WordPress also provides REST API endpoints. Neither mechanism guarantees that
                        every theme, plugin, page-builder layout, private table, credential or third-party service will
                        import cleanly into a different architecture.
                    </BlogText>
                    <InsightBox variant="info" label="Export is not acceptance">
                        A successful file or API response proves only that data was obtained. Migration acceptance needs
                        counts, field mapping, relationship checks, media validation, a list of anything that failed, and a sample of new pages
                        that look and read like the old ones. Our{" "}
                        <Link href="/blog/how-to-migrate-wordpress-to-nextjs" className={inlineLinkClass}>step-by-step WordPress to Next.js migration guide</Link>{" "}
                        walks through the checks in order.
                    </InsightBox>

                    <BlogHeader id="plugins">Price plugin capability, not plugin count</BlogHeader>
                    <BlogText>
                        List what each plugin does and which customer or staff tasks depend on it. Decide what to keep, replace, rebuild or remove. One plugin may hold your booking records; another may control the design of most pages. What those plugins do matters more than how many are installed. On the performance side,{" "}
                        <Link href="/blog/how-to-fix-slow-wordpress" className={inlineLinkClass}>how plugins accumulate into a page-weight problem</Link>{" "}
                        explains what to look for while you inventory.
                    </BlogText>

                    <BlogHeader id="cms">Content editing after WordPress</BlogHeader>
                    <BlogText>
                        A Next.js frontend does not decide the editor. Define the target CMS, fields, roles, previews,
                        approvals, scheduling, localization, media and rollback. Test representative editorial tasks
                        with the people who will use them. A technically complete migration can still fail if routine
                        publishing becomes harder. The editorial setup we most often recommend is described in{" "}
                        <Link href="/blog/nextjs-sanity-stack" className={inlineLinkClass}>our write-up of the Next.js and Sanity stack</Link>.
                    </BlogText>

                    <BlogHeader id="seo">SEO migration scope</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            The SEO work in a migration is sending each old address to the right new page and keeping the text, titles and labels intact, and both cost far less before launch than after it. Six controls define the scope. They reduce avoidable technical risk and they entitle nobody to promise that rankings hold, which is why the monitoring line at the end belongs in the quote as well.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Keep valuable URLs stable where practical.",
                            "Map every changed URL to a relevant successor or an intentional removal state.",
                            "Preserve approved rendered content, titles, canonicals, headings and structured data.",
                            "Update internal links, hreflang, sitemaps and campaign destinations.",
                            "Test redirects and rendered output before launch.",
                            "Monitor Search Console, analytics and server behavior after cutover.",
                        ]}
                    />
                    <BlogText>
                        Google{" "}<a href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" target="_blank" rel="noopener noreferrer" className={inlineLinkClass}>documents permanent redirects for site moves</a>{" "}and recommends changing one major thing at a
                        time where possible. Controls reduce avoidable technical risk, but rankings, indexing, traffic
                        and recovery timing remain controlled by search engines and are not guaranteed. We go through
                        what to expect in{" "}
                        <Link href="/blog/will-migrating-hurt-my-seo" className={inlineLinkClass}>what a migration does to your search rankings</Link>,
                        and if traffic has already fallen on the current WordPress site,{" "}
                        <Link href="/blog/wordpress-traffic-drop-speed" className={inlineLinkClass}>how to tell a speed-driven traffic drop from the other causes</Link>{" "}
                        is the diagnosis to run before you budget a migration to fix it.
                    </BlogText>

                    <BlogHeader id="performance">Performance scope and the 90-plus target</BlogHeader>
                    <BlogText>
                        We aim for a Lighthouse performance score of 90 or more on the agreed mobile and desktop pages. Your quote specifies the pages, test conditions, three passing runs for each page and device profile, exclusions and what we’ll do if a page misses the target. The score measures performance under those conditions. For what goes into it, see{" "}
                        <Link href="/blog/core-web-vitals-explained" className={inlineLinkClass}>Core Web Vitals explained</Link>{" "}
                        and{" "}
                        <Link href="/blog/how-to-achieve-100-pagespeed" className={inlineLinkClass}>the engineering behind a top PageSpeed result</Link>.
                    </BlogText>

                    <BlogHeader id="accessibility">Accessibility and functional acceptance</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Acceptance means the new site does what the old one did, demonstrated rather than assumed, and accessibility belongs inside that rather than beside it. Five areas need named checks in the scope document. Agree which browsers, devices and assistive technologies count as in scope before the build, because that list is the test plan.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Keyboard navigation, visible focus, headings, landmarks and labels",
                            "Responsive layouts, zoom, text reflow, contrast and reduced motion",
                            "Forms, validation, errors, success states and notification delivery",
                            "Consent, analytics, search, filters, downloads and third-party integrations",
                            "Supported browsers, devices and assistive technology checks named in scope",
                        ]}
                    />

                    <BlogHeader id="security">Security and account ownership</BlogHeader>
                    <BlogText>
                        Removing WordPress changes the attack surface but does not eliminate dependencies or operational
                        risk. Inventory target framework packages, CMS, hosting, database, email and monitoring
                        providers. Define updates, secrets, access, logs, backups, recovery and incident ownership.
                        Prefer client-controlled domain, hosting, repository and business accounts when agreed. On the
                        current threat picture, see{" "}
                        <Link href="/blog/wordpress-ai-security-risk-2026" className={inlineLinkClass}>our review of WordPress security risk in 2026</Link>{" "}
                        alongside{" "}
                        <Link href="/blog/wordpress-april-2026-evidence" className={inlineLinkClass}>the April 2026 evidence we collected</Link>,
                        and on account control,{" "}
                        <Link href="/blog/do-you-own-your-website" className={inlineLinkClass}>do you actually own your website</Link>.
                    </BlogText>

                    <BlogHeader id="timeline">How long a WordPress migration takes</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            A WordPress migration typically takes us 1 to 2 weeks for up to 7 pages, 2 to 4 weeks for 8 to 20 pages and 3 to 6 weeks for a larger site. The seven inputs below decide where in that range you land, and content readiness moves the date more often than engineering does. A migration waits on access to the source systems, on stakeholder review, and on data that needs cleaning before it can be reconciled, so start those three early.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Inventory quality and access to the source systems",
                            "Content readiness and stakeholder review",
                            "Number of templates and bespoke interactions",
                            "Export gaps, data cleanup and reconciliation",
                            "Integration, commerce and account complexity",
                            "Accessibility, security, performance and browser acceptance",
                            "The switch-over date, approvals, and copying anything added since the first export",
                        ]}
                    />
                    <BlogText>
                        The owner of MyCustomPatches, an independent client (a separate business we don&apos;t own), confirmed on July 21, 2026 that the rebuild took about 22 days. If you&apos;re budgeting for a move, compare the templates, forms and file uploads you need with the work we did there. The{" "}
                        <Link href="/work/mycustompatches" className={inlineLinkClass}>MyCustomPatches case study</Link>{" "}
                        sets out what was in that scope, and{" "}
                        <Link href="/blog/how-long-does-a-custom-website-take" className={inlineLinkClass}>how long a custom website takes to build</Link>{" "}
                        covers the phases in general.
                    </BlogText>

                    <BlogHeader id="stay">When you should stay on WordPress</BlogHeader>
                    <BlogText>
                        Migration is not automatically the right answer, and a provider who never says so is not giving
                        you advice. There are situations where the honest recommendation is to spend a fraction of a
                        migration budget on the actual problem and keep the platform you have. If you have not run the
                        diagnosis yet, start with{" "}
                        <Link href="/blog/how-to-fix-slow-wordpress" className={inlineLinkClass}>our evidence-led method for fixing a slow WordPress site</Link>.
                    </BlogText>
                    <BlogList
                        items={[
                            "The measured bottleneck is specific and repairable: an oversized hero image, one slow third-party script, an undersized hosting tier. Fix the measured cause and re-test before concluding the platform is the constraint.",
                            "Your team publishes comfortably in WordPress and nobody has capacity to learn a new editorial workflow. A faster site that your team avoids updating is a net loss.",
                            "You depend on a plugin whose workflow has no equivalent on the target stack, and rebuilding that workflow costs more than the performance gain is worth.",
                            "The site is young and the business model is still changing. Migrating a spec that will be different in six months means paying to rebuild it twice.",
                            "Nobody will own maintenance afterwards. A custom build removes plugin patching and replaces it with dependency and framework patching. If neither will happen, WordPress with managed hosting and a maintenance contract is the safer failure mode.",
                            "Your traffic and revenue do not justify the cost. If the honest upside is smaller than the build, the money belongs somewhere else in the business.",
                        ]}
                    />
                    <InsightBox variant="info" label="How we handle this">
                        We run the diagnosis before recommending a rebuild, and if the evidence points at repair we say so.
                        You get the cause and our recommendation in writing, so you can take them to another developer
                        if you prefer.
                    </InsightBox>

                    <BlogHeader id="cutover">Cutover and rollback</BlogHeader>
                    <BlogText>
                        Build and test while the source remains available as the plan permits. Before launch, shorten the DNS
                        timing where appropriate (so the domain switches over faster), freeze or reconcile writes, back up relevant systems, verify
                        redirects, forms and analytics, name the decision-maker and define rollback triggers. Universal
                        zero interruption is not promised.
                    </BlogText>

                    <BlogHeader id="ownership">Ownership and licensing</BlogHeader>
                    <BlogText>
                        Client content, data and brand assets remain client property. Custom deliverables transfer after
                        full payment under the signed agreement. PandaCodeGen retains reusable internal tools,
                        templates and pre-existing code. Third-party components retain their original licenses.
                        Once you&apos;ve paid in full, we hand over the code and the provider accounts in writing.
                    </BlogText>

                    <BlogHeader id="payment">Payment, refund and support</BlogHeader>
                    <BlogText>
                        A common payment schedule is 30% to start and 70% on delivery. We can agree on another schedule in writing. {SIGNED_SCOPE_REFUND} Your bank or payment provider handles settlement, which can take 10 to 12 business days.
                        Your contract covers changes of mind, exceptions and work in progress. Support for faults after launch usually starts at 15
                        calendar days on Starter and 30 on Growth and Scale. It applies when your signed project terms
                        include it.
                    </BlogText>

                    <BlogHeader id="quote">How to compare migration quotes from agencies</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Whichever WordPress to Next.js migration agency you pick, put two quotes side by side and check that they cover the same work. Templates, data cleanup and integrations explain most gaps between them, and these six checks show what&apos;s missing. Pay particular attention to testing and launch: the quote should say who checks the site, who approves it and what happens if the switch goes wrong.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Make sure both quotes cover the same pages, page designs, data, plugins and connections.",
                            "Compare design, content, accessibility, SEO and analytics responsibility.",
                            "Check environments, test profiles, acceptance evidence and exclusions.",
                            "Check cutover, rollback, support, change control and incident ownership.",
                            "Check repository, accounts, deliverables, reusable IP and third-party licensing.",
                            "Do not treat a higher quote as padding when the scope or governance is broader.",
                        ]}
                    />

                    <BlogHeader id="worth-it">Is migration financially worth it?</BlogHeader>
                    <BlogText>
                        It depends on your own numbers. Compare the cost of moving with the cost of keeping and tuning WordPress. Use current invoices, internal
                        work, planned changes, target provider cost and migration cost. Keep hypothetical traffic and
                        revenue outside the base case unless dated first-party evidence and an attribution method
                        support them. No universal revenue threshold or payback period applies. For the longer view,{" "}
                        <Link href="/blog/wordpress-vs-custom-code-real-cost-3-years" className={inlineLinkClass}>the three-year cost comparison of WordPress and custom code</Link>{" "}
                        models both columns, and{" "}
                        <Link href="/blog/wordpress-vs-nextjs" className={inlineLinkClass}>the WordPress and Next.js platform comparison</Link>{" "}
                        covers the capability differences behind them. We also list what we gave up by building on Next.js in{" "}
                        <Link href="/blog/why-we-chose-nextjs-over-wordpress-2026" className={inlineLinkClass}>why we chose Next.js over WordPress</Link>.
                    </BlogText>

                    {postFAQs.length > 0 && (
                        <>
                            <BlogFaq faqs={postFAQs} heading="Frequently asked questions" id="faq" />
                        </>
                    )}

                    <BlogHeader>Primary sources</BlogHeader>
                    <BlogText>
                        Five documents carry the third-party claims on this page: the WordPress pages behind what an
                        export does and does not contain, and the Kinsta, SiteGround and WordPress.com pages behind
                        the free-migration and plan-price figures. All five were read on December 22, 2026. Vendor
                        pricing and migration offers change without notice, so open them rather than quoting this
                        page.
                    </BlogText>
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
                        <h2 className="mb-3 font-serif text-3xl">Get an inventory before a fixed price</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            We will list your pages, content, plugins and business tools, agree how to test the replacement, then confirm a price for that work.
                        </p>
                        <QuoteModalButton cta="wordpress_migration_cost_plan" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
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
