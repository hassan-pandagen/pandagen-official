import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight, Boxes, Code2, Pencil, Scale } from "lucide-react";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import { requiredMetric } from "@/data/case-study-facts";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { spec, asOf } from "@/data/spec-facts";
import { BlogAuthor, BlogHeader, BlogList, BlogQuote, BlogText, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const QuoteModalButton = dynamicImport(() => import("@/components/ui/QuoteModalButton"));

const postId = "wix-vs-custom-website";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
// 30 Nov 2026: checkpoint pass (crawled, not indexed). This page is the stay-or-leave
// decision; the migration mechanics (exports, domain, timing) live on wix-migration-cost and are
// linked, not repeated. Answer-first openers; refund line per /terms.
// 17 Dec 2026: second checkpoint pass. Wix help articles re-read; the Harmony press release and
// "Aria" could not be found on Wix's newsroom, so the section now cites the Harmony help centre only.
const title = "Wix vs Custom Website (2026): When to Stay, When to Build";
const description =
    "Should you stay on Wix or build a custom website? Check your plan costs, the apps you rely on and how much work your team still does by hand.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "Wix vs custom website",
        "Wix or custom website",
        "Wix vs Next.js",
        "should I leave Wix",
        "custom website comparison 2026",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-04-12",
        modifiedTime: "2026-12-17",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/wix-vs-custom-website")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "Wix CMS overview", url: "https://support.wix.com/en/article/cms-content-management-system-an-overview" },
    { name: "Wix Core Web Vitals", url: "https://support.wix.com/en/article/site-performance-about-core-web-vitals" },
    { name: "Wix Velo APIs", url: "https://dev.wix.com/docs/velo/apis" },
    { name: "Wix product export", url: "https://support.wix.com/en/article/wix-stores-exporting-your-product-list" },
    { name: "Wix contacts export", url: "https://support.wix.com/en/article/wix-contacts-exporting-your-contacts" },
    { name: "Wix free site transfer", url: "https://support.wix.com/en/article/transferring-a-free-site-to-another-wix-account" },
    { name: "Wix URL structure in SEO Settings", url: "https://support.wix.com/en/article/customizing-your-pages-url-structure-in-seo-settings" },
    { name: "Wix domain transfer away from Wix", url: "https://support.wix.com/en/article/transferring-your-wix-domain-away-from-wix-2477749" },
    { name: "Wix Google Workspace FAQs", url: "https://support.wix.com/en/article/google-workspace-faqs" },
    { name: "About Wix Headless", url: "https://dev.wix.com/docs/go-headless/get-started/about-wix-headless" },
    { name: "Using the Wix Harmony Editor (Wix Help Center)", url: "https://support.wix.com/en/using-the-wix-harmony-editor" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            image: ogImageUrlForPath("/blog/wix-vs-custom-website"),
            description,
            datePublished: "2026-04-12",
            dateModified: "2026-12-17",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["Wix", "Website migration", "Content management systems", "Technical SEO", "Next.js"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Platform comparison",
            inLanguage: "en-US",
            about: [
                { "@type": "Thing", name: "Wix", sameAs: ["https://en.wikipedia.org/wiki/Wix.com"] },
                { "@type": "Thing", name: "Website builder", sameAs: ["https://en.wikipedia.org/wiki/Website_builder"] },
                { "@type": "Thing", name: "Website migration", sameAs: ["https://en.wikipedia.org/wiki/Data_migration"] },
            ],
            wordCount: 2332,
            timeRequired: "PT12M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: sources.map((source) => ({ "@type": "CreativeWork", ...source })),
        },
        {
            "@type": "WebPage",
            name: title,
            "@id": "https://www.pandacodegen.com/blog/wix-vs-custom-website#webpage",
            url: "https://www.pandacodegen.com/blog/wix-vs-custom-website",
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            breadcrumb: { "@id": "https://www.pandacodegen.com/blog/wix-vs-custom-website#breadcrumb" },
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

export default function WixVsCustomWebsitePage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/wix-vs-custom-website#breadcrumb"} items={postCrumbs(postId, "Wix vs custom website")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Platform comparison</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Wix vs Custom Website (2026): <span className="italic text-cognac">When to Stay, When to Build</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            The main difference: Wix gives you the editor, hosting and business apps in one subscription,
                            and your site stays on Wix&apos;s platform. A custom website is built around your bookings,
                            payments and records, the code is yours, and someone has to maintain it. Stay on Wix while its
                            plan covers what you need. Go custom when your staff work around Wix by hand, or a feature you
                            need is blocked on your plan.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">Wix export, transfer and URL articles re-read December 17, 2026; Wix Headless, domain and email facts checked October 2026.</p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="wix-vs-custom-website" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="wix-vs-custom-website" published="2026-04-12" readTime="12 min read" />

                    <BlogText>
                        Three Wix users on r/WIX in 2026, in their own words: one who paid for a rebuild and still gave up, one whose plan price more than doubled, and one who says Wix pays for itself. Each quote links to the original post.
                    </BlogText>
                    <BlogQuote>
                        The vendor lock in is extreme. I had a hobby site on wix. I didnt know this was not &quot;wix studio&quot;, and the site wouldn&apos;t load on any ios apple device. … I then was so fed up I paid a wix studio developer $500 to rebuild it on wix studio. Great. It finally expired and I did not even bother with it anymore just money flushed down the drain and many hours wasted because of this awful company and vendor lock in.
                    </BlogQuote>
                    <p className="text-xs text-stone-500 mt-1 mb-4">u/jn024 · r/WIX · Apr 4, 2026 · 8 upvotes · <a href="https://www.reddit.com/r/WIX/comments/1scmih1/warning_do_not_use_wix/oece1a3/" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Verify source</a></p>
                    <BlogQuote>
                        My plan (Core) jumped from $160/yr to $348/yr without any notification of this 120% fee increase. No email about a fee increase, nothing, just whacked it onto my card.
                    </BlogQuote>
                    <p className="text-xs text-stone-500 mt-1 mb-4">u/maxplanar · r/WIX · Feb 4, 2026 · 27 upvotes, 39 comments · <a href="https://www.reddit.com/r/WIX/comments/1qw4n12/will_be_leaving_wix_due_to_120_increase_in_fees/" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Verify source</a></p>
                    <BlogQuote>
                        I have had my website (which sounds much more complicated than yours) for 5 years. Apart from 1 app which became paid (maps), and Instagram that once a year disconnects and I have to reconnect I had zero issue. I generate almost 1mil$ with it and considering how much it would cost for me to replicate it in WordPress or hiring a web designer, WIX is pretty cost effective and awesome to use.
                    </BlogQuote>
                    <p className="text-xs text-stone-500 mt-1 mb-4">u/MasterMirkinen · r/WIX · Aug 19, 2026 · 8 upvotes · <a href="https://www.reddit.com/r/WIX/comments/1vsqwnu/is_it_time_to_leave_wix_behind/p4ndyw7/" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Verify source</a></p>

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">The decision in one minute</h2>
                        <BlogList
                            items={[
                                "Choose Wix when its current editor, CMS, apps, commerce and managed operations satisfy the requirements.",
                                "Go custom when you have proved that Wix will not give you the experience, the integration, the portability or the control you need.",
                                "Compare current invoices and equivalent scope instead of generic three-year totals.",
                                "Treat migration as a controlled business-system change, not a guaranteed upgrade.",
                            ]}
                        />
                    </section>

                    <div className="my-8 grid gap-4 sm:grid-cols-4">
                        {[
                            { icon: Pencil, title: "Editing", body: "Visual tools, roles, preview and publishing workflow." },
                            { icon: Boxes, title: "Capabilities", body: "Your content, the store, bookings, members, apps and data." },
                            { icon: Code2, title: "Control", body: "How pages render, what they connect to, and who ships changes." },
                            { icon: Scale, title: "Running costs", body: "Build, hosting, services, updates, support and handover." },
                        ].map(({ icon: Icon, title: cardTitle, body }) => (
                            <div key={cardTitle} className="rounded-xl border border-stone-200 bg-stone-50 p-5">
                                <Icon className="mb-3 h-5 w-5 text-cognac" />
                                <h3 className="mb-2 font-bold text-charcoal">{cardTitle}</h3>
                                <p className="text-sm leading-relaxed text-stone-600">{body}</p>
                            </div>
                        ))}
                    </div>

                    <BlogHeader id="dealbreakers">Wix vs a custom website: the dealbreakers</BlogHeader>
                    <BlogText>
                        Each Wix row comes from Wix&apos;s own help center or developer docs, with the date we checked it.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">What to check</th><th className="p-4">Wix</th><th className="p-4">Custom website</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><td className="p-4 font-bold">Site export</td><td className="p-4">CSV exports for CMS collections, contacts, products and orders; no documented export of the site itself to another host (checked {asOf("wix-product-csv-export")})</td><td className="p-4">Code, content and database you can move</td></tr>
                                <tr><td className="p-4 font-bold">Product export</td><td className="p-4">{spec("wix-product-csv-export").value} (checked {asOf("wix-product-csv-export")})</td><td className="p-4">Your own product data and images</td></tr>
                                <tr><td className="p-4 font-bold">URLs</td><td className="p-4">{spec("wix-url-prefixes").value} (checked {asOf("wix-url-prefixes")})</td><td className="p-4">You set every URL pattern</td></tr>
                                <tr><td className="p-4 font-bold">Account transfer</td><td className="p-4">{spec("wix-free-site-transfer").value} (checked {asOf("wix-free-site-transfer")})</td><td className="p-4">Accounts set up in your name from the start</td></tr>
                                <tr><td className="p-4 font-bold">Domain</td><td className="p-4">Unlock it, use the code Wix emails, and wait 60 days after a purchase or contact change (checked {asOf("wix-domain-transfer-rules")})</td><td className="p-4">Registered in your name at a registrar you pick</td></tr>
                                <tr><td className="p-4 font-bold">Business email</td><td className="p-4">Google Workspace moves to Google through Wix Customer Care, and the move can&apos;t be undone (checked {asOf("wix-workspace-transfer")})</td><td className="p-4">Email set up directly with your provider</td></tr>
                                <tr><td className="p-4 font-bold">Hosting, security and code</td><td className="p-4">Wix hosts and updates the platform</td><td className="p-4">You or your developer run them; get the code, accounts and handover notes in your name</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        The same table is worth reading beside the other builders. We run the comparison for{" "}
                        <Link href="/blog/squarespace-vs-custom-website" className={inlineLinkClass}>Squarespace and a custom website</Link>,{" "}
                        <Link href="/blog/webflow-vs-custom-website" className={inlineLinkClass}>Webflow and a custom website</Link>{" "}
                        and{" "}
                        <Link href="/blog/shopify-vs-custom-website" className={inlineLinkClass}>Shopify and a custom website</Link>.
                    </BlogText>

                    <BlogHeader id="disadvantages">What are the disadvantages of Wix?</BlogHeader>
                    <BlogText>
                        The main disadvantages of Wix are portability and control. Wix documents CSV exports for your
                        data but no way to move the site itself to another host, so leaving means a rebuild. Product
                        exports stop at 5,000 rows per file and skip digital products. Your bill is the plan plus any
                        paid apps from the App Market. People also search why Wix is slow or hard to use; speed depends
                        on the apps and media on each page, and{" "}
                        <Link href="/blog/wix-too-slow" className={inlineLinkClass}>our slow-Wix guide</Link> shows how to find the cause.
                    </BlogText>

                    <BlogHeader id="is-wix-good">Is Wix good? The pros and cons</BlogHeader>
                    <BlogText>
                        Wix is good for a small business whose needs fit what its plan includes: one subscription
                        covers the editor, hosting and business apps, and non-technical staff can run it. It&apos;s a
                        weaker fit when you need to own the site outright or connect it to systems Wix doesn&apos;t support.
                    </BlogText>
                    <p className="mb-2 font-bold text-charcoal">Pros</p>
                    <BlogList
                        items={[
                            "One visual editor (Wix Editor or Wix Studio) that non-technical staff can use.",
                            "Hosting, certificates and platform updates come with the plan.",
                            "Bookings, stores, members and CMS collections are built in, with the App Market and Velo for more.",
                            "Wix Headless lets a developer build a custom front end on Wix's back office later.",
                        ]}
                    />
                    <p className="mb-2 font-bold text-charcoal">Cons</p>
                    <BlogList
                        items={[
                            "No documented way to export the site itself; only data exports as CSV.",
                            "Product CSV exports stop at 5,000 rows per file and skip digital products.",
                            "Features are limited to what your plan and the App Market offer.",
                            "Paid apps add to the plan price.",
                        ]}
                    />

                    <BlogHeader id="editing">Editing and publishing</BlogHeader>
                    <BlogText>
                        Wix is easier to edit out of the box: non-technical staff get one visual editor, managed apps
                        and one dashboard. A custom site can be just as easy, but only if the content editor and preview
                        are designed for your team as part of the build. Compare
                        roles, approvals, localization, structured fields, page composition, media, scheduling,
                        rollback and training using realistic editorial tasks.
                    </BlogText>

                    <BlogHeader id="harmony">Does Wix Harmony change the decision?</BlogHeader>
                    <BlogText>
                        Wix Harmony changes how you build on Wix, not where your site lives. It&apos;s Wix&apos;s
                        AI-assisted editor, with its own section in Wix&apos;s help center (Using the Wix Harmony
                        Editor). The site still runs on Wix&apos;s platform, so editing may get easier while the
                        ownership and export questions below stay the same.
                    </BlogText>
                    <BlogText>
                        If editing was your main reason to leave Wix, try Harmony first. If the reason is a feature
                        Wix can&apos;t run, a booking or data flow you need to own, or getting the site off the
                        platform, Harmony doesn&apos;t change that.
                    </BlogText>

                    <BlogHeader id="features">Business capabilities and Velo</BlogHeader>
                    <BlogText>
                        Wix offers managed capabilities and a documented Velo API surface. Confirm the live plan and
                        product behavior for CMS, forms, booking, events, stores, members, payments, automation and
                        integrations. A custom site can do things Wix will not, and every system you add is another thing to build, secure, test and maintain.
                    </BlogText>
                    <BlogText>
                        How a feature arrives counts as much as whether it exists. A native Wix feature is part of
                        the page; a third-party app from the App Market generally arrives as an embedded component with
                        its own bundle and its own vendor. Wix&apos;s own documentation is where to confirm whether a native feature already covers the need. So the test for each requirement is: native feature, supported app,
                        Velo code, or not available on this plan. Answer that per requirement and the platform question
                        mostly answers itself.
                    </BlogText>

                    <BlogQuote>
                        Wix hands you an editor and a set of tools. A custom site hands you control, and the engineering responsibility that comes with it.
                    </BlogQuote>

                    <BlogHeader id="performance">Performance</BlogHeader>
                    <BlogText>
                        Neither Wix nor custom is automatically faster: speed depends on the templates, apps, media and
                        third-party code on each page. Wix gives you real-user Core Web Vitals and a Site Speed
                        dashboard. A custom site can choose its rendering and caching, but custom code and third-party
                        services can still be slow. Compare representative routes with field evidence where available
                        and repeated lab tests under recorded conditions.
                    </BlogText>
                    <InsightBox variant="info" label="Why we do not attach a score band to either platform">
                        A performance score belongs to one route, on one device, on one date, under recorded conditions.
                        It moves with templates, apps, media weight and third-party code far more than it moves with the
                        platform name, so a band applied to every site on a platform will misprice your specific case in
                        both directions. Pick the routes that carry your revenue, test each of them repeatedly on both
                        options under the same conditions, and decide from that evidence.
                    </InsightBox>
                    <BlogText>
                        <Link href="/blog/core-web-vitals-explained" className={inlineLinkClass}>Core Web Vitals explained</Link>{" "}
                        covers what to record on each run, and{" "}
                        <Link href="/blog/wix-too-slow" className={inlineLinkClass}>our diagnostic sequence for a slow Wix site</Link>{" "}
                        shows how to find the constraint before calling it a platform limit.
                    </BlogText>

                    <BlogHeader id="seo">SEO</BlogHeader>
                    <BlogText>
                        Wix isn&apos;t bad for SEO and custom isn&apos;t automatically better: rankings depend on useful
                        content, crawlable pages, titles, internal links, structured data and page experience, and both
                        can do these well or poorly. Before assuming a limit, establish which of these
                        controls you actually hold on the plan you are on:
                    </BlogText>
                    <BlogList
                        items={[
                            "Media: Wix serves images from its own CDN with generated file names. You control alt text and surrounding content; check what else you can influence if image search matters to the business.",
                            "Structured data: confirm what the platform outputs for each page type, what you can add, and what you cannot remove.",
                            "Sitemaps and index controls: check how much of the generated sitemap and robots behavior you can change.",
                            "URLs and redirects: check the URL patterns the platform imposes and the redirect controls it gives you, since both decide how a future move is executed.",
                            "Multi-language: check how translated content is addressed and how much of that structure you can set.",
                        ]}
                    />
                    <BlogText>
                        A control you hold is an implementation task. A control the platform keeps is a boundary, and
                        only boundaries are an argument for changing platform. Changing platforms creates migration risk
                        and does not guarantee ranking, traffic or AI citations. That risk is examined in{" "}
                        <Link href="/blog/will-migrating-hurt-my-seo" className={inlineLinkClass}>what a migration does to search visibility</Link>,
                        and the speed side of page experience in{" "}
                        <Link href="/blog/how-website-speed-affects-seo" className={inlineLinkClass}>how site speed relates to search performance</Link>.
                        Each Wix control and its documented limit is listed in{" "}
                        <Link href="/blog/is-wix-bad-for-seo" className={inlineLinkClass}>is Wix bad for SEO</Link>,
                        with our December 2026 test of 58 live Wix homepages.
                    </BlogText>

                    <BlogHeader id="export">Does Wix lock you in?</BlogHeader>
                    <BlogText>
                        Partly. Your data comes out: Wix documents CSV exports for CMS collections, contacts (
                        {spec("wix-contacts-export").value}), products and orders. Your domain can move to another
                        registrar, and Google Workspace email can move to Google. The site itself doesn&apos;t come
                        out: Wix documents no export of the design or pages to another host, which is the vendor
                        lock-in people mean. On a custom site, ownership depends on the contract, which should name the
                        code repository, domain, accounts and licences.
                    </BlogText>
                    <BlogText>
                        Checked against Wix&apos;s help center on {asOf("wix-product-csv-export")}: product exports allow{" "}
                        {spec("wix-product-csv-export").value}, and {spec("wix-free-site-transfer").value}. We unpack what those terms mean in practice in{" "}
                        <Link href="/blog/do-you-own-your-website" className={inlineLinkClass}>do you actually own your website</Link>,
                        and set Wix&apos;s exports beside seven other platforms in{" "}
                        <Link href="/blog/website-portability" className={inlineLinkClass}>what each website platform lets you export</Link>.
                    </BlogText>

                    <BlogHeader id="headless">Can you keep Wix and still go custom?</BlogHeader>
                    <BlogText>
                        Yes, with Wix Headless. Wix states its {spec("wix-headless-solutions").value} are available
                        headlessly, so a developer can build a custom front end while Wix keeps the back office. It&apos;s{" "}
                        {spec("wix-headless-price").value}; {spec("wix-headless-price").qualifier} (checked{" "}
                        {asOf("wix-headless-price")}). The site still depends on Wix, so this doesn&apos;t solve lock-in.
                    </BlogText>

                    <BlogHeader id="security">Security and maintenance</BlogHeader>
                    <BlogText>
                        Neither option is maintenance-free. Wix manages the platform infrastructure, while you still
                        control users, apps, code, content, business data and configuration. A custom system provides more direct
                        architectural control and more direct responsibility for dependencies, secrets, access,
                        providers, updates, monitoring and incident response.
                    </BlogText>

                    <BlogHeader id="cost">Three-year cost without invented totals</BlogHeader>
                    <BlogText>
                        Compare Wix and custom over three years using your own numbers; any published total would be a
                        guess about your plan, apps and traffic. Collect six categories from current quotes and equivalent features, then model low, central and high usage. Free or included allowances can change and may not fit a commercial workload, and a lower recurring bill does not prove a payback without measured benefits and every transition cost included.
                    </BlogText>
                    <BlogList
                        items={[
                            "Current Wix plan, apps, transactions, email and external-service invoices.",
                            "Internal editing, development, support and operational time.",
                            "Target discovery, design, content, migration, engineering and launch.",
                            "Target hosting, CMS, database, email, search, monitoring and security.",
                            "Maintenance, support, incident response, upgrades and change requests.",
                            "Exit, archive, retention and cancellation work.",
                        ]}
                    />
                    <BlogText>
                        For the build side of that arithmetic, see{" "}
                        <Link href="/blog/how-much-does-a-website-cost" className={inlineLinkClass}>what a website costs to build</Link>{" "}
                        and our published{" "}
                        <Link href="/pricing" className={inlineLinkClass}>pricing tiers</Link>. For the transition side, see{" "}
                        <Link href="/blog/website-migration-cost-2026" className={inlineLinkClass}>the website migration cost guide</Link>.
                    </BlogText>

                    <BlogHeader id="timeline">How long each one takes to launch</BlogHeader>
                    <BlogText>
                        Most custom sites take 1 to 6 weeks, depending on page count and integrations; the phases are in{" "}
                        <Link href="/blog/how-long-does-a-custom-website-take" className={inlineLinkClass}>how long a custom website takes</Link>.
                        A Wix site can go live as soon as you&apos;ve picked a template, replaced the content and
                        connected a domain, and hosting, certificates and updates come with the plan. Nothing in a <Link href="/services/custom-engineering" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">custom build</Link> competes with that, and if speed to launch is the
                        binding constraint, we&apos;d recommend the builder.
                    </BlogText>
                    <BlogText>
                        A custom build is measured in weeks, because Wix exports your content but not your design. Our{" "}
                        <Link href="/blog/wix-migration-cost" className={inlineLinkClass}>Wix migration cost guide</Link>{" "}
                        explains why that turns the move into a rebuild.
                    </BlogText>
                    <BlogText>
                        For a sense of the actual range rather than &ldquo;weeks or months&rdquo;, two of our own
                        projects are published with their details:{" "}
                        <Link href="/work/mycustompatches" className={inlineLinkClass}>MyCustomPatches</Link>{" "}
                        moved from WordPress to a custom build in <strong>about 22 days</strong> (a WordPress move, not a Wix one),{/* 8 Oct 2026: was "moved every page, product and blog post", stronger than the case study, which withdrew its URL count. It was a WordPress move, not a Wix one. */}
                        and <Link href="/work/enterprise-ops" className={inlineLinkClass}>an operations platform</Link>{" "}
                        with {requiredMetric("enterprise-ops", "edge-functions")} edge functions and live profit calculations has been in <strong>continuous
                        development since November 2025</strong>.{/* 8 Oct 2026: was "for ten months", which had gone stale. The enterprise-ops case study dates the start to November 2025. */} The spread between them is scope and integration count, not the choice of custom code. Decision
                        latency on your side moves it more than most people expect.
                    </BlogText>

                    <BlogHeader id="scale">Scale</BlogHeader>
                    <BlogText>
                        Wix and custom both handle growth, but test the limits you'll actually hit: scale is not just traffic. It includes content volume, markets, editor concurrency, catalog,
                        orders, integrations, reliability, release frequency, governance and support. Test the required
                        limits against current Wix documentation and the proposed custom providers. Don&apos;t assume
                        custom automatically supports any workload at one price.
                    </BlogText>

                    <BlogHeader id="when-wix">Who should stay on Wix</BlogHeader>
                    <BlogText>
                        Stay on Wix when the editing and managed workflow serve the team, and when the features you need exist and behave correctly on the live plan rather than on the pricing page. The deciding condition is the last one: if migration value does not justify the cost and the risk, you already have what you need.
                    </BlogText>
                    <BlogList
                        items={[
                            "The current editing and managed business workflow serves the team.",
                            "Required features are available and behave correctly on the live plan.",
                            "Measured route performance satisfies the accepted user needs.",
                            "Data, integration and ownership requirements fit the platform.",
                            "Migration value does not justify cost and risk.",
                        ]}
                    />

                    <BlogHeader id="when-custom">Who should go custom</BlogHeader>
                    <BlogText>
                        Custom earns evaluation once you have proved, not assumed, that a specific requirement stays blocked on Wix. The word doing the work is proved: a verified experience or integration requirement, a rendering or content model the platform will not give you, or an accessibility target that platform-controlled work prevents. The last condition is organizational rather than technical, and it decides the outcome more often than the first four.
                    </BlogText>
                    <BlogList
                        items={[
                            "A verified experience or integration requirement remains blocked.",
                            "The business needs a specific rendering, content or application model.",
                            "Platform-controlled work prevents an accepted performance or accessibility requirement.",
                            "The team needs a different portability or account-control model.",
                            "The organization can own custom security, releases and maintenance.",
                        ]}
                    />
                    <BlogText>
                        If that describes your situation,{" "}
                        <Link href="/blog/how-long-does-a-custom-website-take" className={inlineLinkClass}>how long a custom website takes to build</Link>{" "}
                        sets out the phases involved, and{" "}
                        <Link href="/work" className={inlineLinkClass}>our project work</Link>{" "}
                        shows the kind of scope that comes out the other side.
                    </BlogText>

                    <BlogHeader id="migration">If you leave Wix</BlogHeader>
                    <BlogText>
                        If you decide to leave Wix, list every page, form, app and data type first, give every old
                        address a planned destination (its new page, or the closest relevant one), and move the domain
                        and email last, after the new site works. Keep the Wix site running until the new one is checked.
                    </BlogText>
                    <BlogText>
                        <Link href="/blog/wix-migration-cost" className={inlineLinkClass}>How a Wix migration is scoped and priced</Link>{" "}
                        covers the export gaps and inventory in detail, and our{" "}
                        <Link href="/services/wix" className={inlineLinkClass}>Wix migration service page</Link>{" "}
                        describes how we run the move.
                    </BlogText>

                    <BlogHeader>When Wix stops fitting the business</BlogHeader>
                    <BlogText>
                        Wix stops fitting when staff do by hand what the website should do: copying bookings into a spreadsheet, chasing payments by email, retyping customer details into another system. Each of those costs hours every week, and each is where mistakes happen.
                    </BlogText>
                    <BlogText>
                        That is the point to compare a custom build that connects the site to bookings, payments and records. We did that for a training school that took enquiries through a form and replied with payment links; the <Link href="/work/a-step-above-medical" className="text-cognac hover:underline font-medium">A Step Above Medical case study</Link> shows the system. For booking-led businesses, see <Link href="/blog/class-registration-software-vs-custom-booking-system" className="text-cognac hover:underline font-medium">booking software or a custom system</Link>, and our Wix work is on <Link href="/services/wix" className="text-cognac hover:underline font-medium">Wix migration</Link>.
                    </BlogText>
                    <BlogHeader id="offer">What a move to custom costs with us</BlogHeader>
                    <BlogText>
                        PandaCodeGen&apos;s website tiers are Starter from $1,500 (up to 7 pages), Growth from $3,500 (8
                        to 20 pages) and Scale from $5,000 (more than 20 pages or a complex store), paid 30 percent at
                        onboarding and 70 percent at launch. Builds with bookings, payments and a member or customer
                        portal start at $10,000 and are paid 30/40/30, with the last 30 percent after a live booking
                        test. If we fail to deliver the signed scope, we refund 100% of the fees paid for it and start
                        the refund within 4 to 5 business days. Starter includes 15 days of free support after launch,
                        and Growth and Scale include 30. At handover you receive the code and design files we create,
                        with documentation and control of the production accounts.
                    </BlogText>

                    {postFAQs.length > 0 && (
                        <>
                            <BlogFaq faqs={postFAQs} heading="Frequently asked questions" id="faq" />
                        </>
                    )}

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
                        <h2 className="mb-3 font-serif text-3xl">Compare Wix and custom on the same requirements</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            We will show which needs can be repaired in Wix and which genuinely justify migration.
                        </p>
                        <QuoteModalButton cta="wix_vs_custom_fit_audit" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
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
