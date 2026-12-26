import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogList, BlogQuote, BlogText, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import ArticleContents from "@/components/blog/ArticleContents";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const QuoteModalButton = dynamicImport(() => import("@/components/ui/QuoteModalButton"));

const postId = "wordpress-vs-nextjs";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "Next.js vs WordPress (2026): Is Next.js Faster, and Which Fits?";
const description =
    "Is Next.js faster than WordPress? Not by itself. Speed, editing, business workflows, upkeep and exit compared, with one before-and-after rebuild of ours.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "Next.js vs WordPress",
        "WordPress vs Next.js",
        "is Next.js faster than WordPress",
        "Next.js WordPress",
        "headless WordPress Next.js",
        "Next.js vs WordPress for small business",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-03-15",
        modifiedTime: "2026-12-18",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/wordpress-vs-nextjs")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "WordPress features", url: "https://wordpress.org/about/features/" },
    { name: "WordPress REST API", url: "https://developer.wordpress.org/rest-api/" },
    { name: "WordPress performance guide", url: "https://developer.wordpress.org/advanced-administration/performance/optimization/" },
    { name: "WordPress backups", url: "https://developer.wordpress.org/advanced-administration/security/backup/" },
    { name: "Next.js documentation", url: "https://nextjs.org/docs" },
    { name: "Next.js server and client components", url: "https://nextjs.org/docs/app/getting-started/server-and-client-components" },
    { name: "Next.js caching guide", url: "https://nextjs.org/docs/app/getting-started/caching" },
    { name: "Next.js production checklist", url: "https://nextjs.org/docs/app/guides/production-checklist" },
    { name: "Supabase: database backups (Storage objects not included), read December 18, 2026", url: "https://supabase.com/docs/guides/platform/backups" },
    { name: "Google site-move guidance", url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" },
    { name: "Patchstack: EssentialPlugin supply-chain compromise (April 2026)", url: "https://patchstack.com/articles/critical-supply-chain-compromise-on-20-plugins-by-essentialplugin/" },
    { name: "GitHub: preparing for the next malware campaign (Shai-Hulud, December 23, 2025)", url: "https://github.blog/security/supply-chain-security/strengthening-supply-chain-security-preparing-for-the-next-malware-campaign/" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            image: ogImageUrlForPath("/blog/wordpress-vs-nextjs"),
            description,
            datePublished: "2026-03-15",
            dateModified: "2026-12-18",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["WordPress", "Website migration", "Technical SEO", "Web performance", "Next.js"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Platform comparison",
            inLanguage: "en-US",
            about: [
                { "@type": "Thing", name: "Next.js", sameAs: ["https://en.wikipedia.org/wiki/Next.js"] },
                { "@type": "Thing", name: "WordPress", sameAs: ["https://en.wikipedia.org/wiki/WordPress"] },
                { "@type": "Thing", name: "Content management system", sameAs: ["https://en.wikipedia.org/wiki/Content_management_system"] },
            ],
            timeRequired: "PT13M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: sources.map((source) => ({ "@type": "CreativeWork", ...source })),
        },
        {
            "@type": "WebPage",
            name: title,
            "@id": "https://www.pandacodegen.com/blog/wordpress-vs-nextjs#webpage",
            url: "https://www.pandacodegen.com/blog/wordpress-vs-nextjs",
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            datePublished: "2026-03-15",
            dateModified: "2026-12-18",
            breadcrumb: { "@id": "https://www.pandacodegen.com/blog/wordpress-vs-nextjs#breadcrumb" },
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

export default function WordPressVsNextJsPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/wordpress-vs-nextjs#breadcrumb"} items={postCrumbs(postId, "Next.js vs WordPress")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Platform comparison</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Next.js vs WordPress: <span className="italic text-cognac">Which Fits Your Business?</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            Is Next.js faster than WordPress? Not by itself. A Next.js site built for speed can send far
                            less code to a phone than a WordPress site running a page builder, but a lean, cached
                            WordPress site can be fast too. Choose Next.js when the website has to connect to bookings,
                            payments and staff work. Keep WordPress when pages and articles are the job.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Updated December 18, 2026. We build on both WordPress and Next.js and sell migrations, so we have a commercial interest in this comparison.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="wordpress-vs-nextjs" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="wordpress-vs-nextjs" published="2026-03-15" readTime="13 min read" />

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">One site, before and after: A Step Above Medical</h2>
                        <p className="mb-4 leading-relaxed text-stone-700">
                            This phlebotomy and IV therapy school ran on a Divi WordPress site, and staff emailed payment
                            links by hand. We rebuilt it with Next.js, a Sanity editor and a staff portal, live on 20
                            October 2026. Its home page scored 62 for mobile performance in PageSpeed Insights before
                            (17 October 2026, from our baseline report; the old site is gone, so that test can&apos;t be
                            re-run) and{" "}
                            <a href="https://github.com/hassan-pandagen/pandagen-official/blob/main/docs/research/datasets/asam-pagespeed-2026-12-13.json" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">99 after (13 December 2026)</a>.
                        </p>
                        <p className="leading-relaxed text-stone-700">
                            Website bookings went from 7 in the 30 days before launch to 37 in the 30 days after (20
                            September to 19 October against 20 October to 18 November 2026). Google Ads spend rose about
                            27% over the same period, so not all of that is the site. It&apos;s one site, not a benchmark.{" "}
                            <Link href="/work/a-step-above-medical" className="text-cognac hover:underline">See the case study</Link>.
                        </p>
                    </section>

                    <ArticleContents />

                    <BlogHeader id="performance">Is Next.js faster than WordPress?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            It can be, but the framework name doesn&apos;t decide it. Speed comes from how much work each
                            page sends to the visitor&apos;s phone: page-builder markup, plugin scripts, images, fonts and
                            third-party tags. A cached, lean WordPress page can load quickly, and a Next.js page loaded
                            with tracking scripts can be slow. Compare the same pages with the same content before you
                            trust a number.
                        </BlogText>
                    </div>
                    <BlogText>
                        What we found on live WordPress page-builder sites: on 30{" "}
                        <Link href="/blog/elementor-kills-seo" className="text-cognac hover:underline">Elementor showcase sites we tested</Link>{" "}
                        on 18 December 2026, the median mobile lab Largest Contentful Paint (LCP) was 4.9 seconds, and
                        6 of 30 had a lab LCP within 2.5 seconds. In our sample of{" "}
                        <Link href="/blog/divi-theme-slow" className="text-cognac hover:underline">37 live Divi sites</Link>, tested on
                        15 December 2026, the median lab LCP was about 5.0 seconds and 5 of 37 were within 2.5 seconds.
                        These are WordPress sites built with page builders, not all WordPress sites, and we don&apos;t
                        have a matching sample of Next.js sites, so don&apos;t read them as a head-to-head.
                    </BlogText>
                    <h3 className="mt-6 text-xl font-bold text-charcoal">How we build speed into a Next.js site</h3>
                    <BlogList items={[
                        "Prepare public pages before a visitor arrives, and cache them, instead of rebuilding every part on every visit.",
                        "Keep work on the server where possible, so a visitor's phone downloads and runs less React and JavaScript.",
                        "Size and compress images for the screen, and delay below-the-fold media until it's needed.",
                        "Load booking tools, video players and marketing scripts only on the pages that use them.",
                        "Test important pages on mobile, including forms and checkout, and check real-visitor Core Web Vitals once there's traffic.",
                    ]} />
                    <BlogText>
                        Next.js documents the <a href="https://nextjs.org/docs/app/getting-started/server-and-client-components" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">server and browser controls</a> behind
                        this, and our <Link href="/blog/core-web-vitals-explained" className="text-cognac hover:underline">plain-English guide to Core Web Vitals</Link> explains
                        how loading, responsiveness and layout shift are measured. If your WordPress site is otherwise
                        right for you, fix its slow pages first: a lighter theme, resized images, fewer scripts and good
                        caching. Our <Link href="/blog/how-to-fix-slow-wordpress" className="text-cognac hover:underline">guide to fixing a slow WordPress site</Link> covers the order.
                    </BlogText>

                    <BlogHeader id="which-is-better">Which is better, Next.js or WordPress?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Neither wins in general. WordPress is the better fit when pages and articles are the job and
                            your team likes its editor. Next.js, which{" "}
                            <a href="https://nextjs.org/docs" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">its docs</a>{" "}
                            describe as a React framework for building full-stack web applications, is the better fit when the website has to run part of the business: bookings, payments, customer
                            records and staff work. These five differences usually decide it.
                        </BlogText>
                    </div>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Next.js and WordPress compared">
                        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                            <caption className="sr-only">The five differences that usually decide between WordPress and Next.js</caption>
                            <thead className="bg-stone-100 text-charcoal"><tr><th scope="col" className="p-4">What decides it</th><th scope="col" className="p-4">WordPress</th><th scope="col" className="p-4">Next.js</th></tr></thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 font-bold">Editor</th><td className="p-4">Built in, plus whatever the theme or page builder adds.</td><td className="p-4">None built in. A CMS such as Sanity or Payload is connected, with fields for your pages, services or classes (see <Link href="/blog/nextjs-sanity-stack" className="text-cognac hover:underline">how Next.js and Sanity work together</Link>).</td></tr>
                                <tr><th scope="row" className="p-4 font-bold">Business workflows</th><td className="p-4">Plugins and integrations, with custom work where their rules don&apos;t match yours.</td><td className="p-4">A journey designed around your rules, connected to the services you already use.</td></tr>
                                <tr><th scope="row" className="p-4 font-bold">Upkeep</th><td className="p-4">WordPress core, the theme, plugins and hosting.</td><td className="p-4">The application, its software packages, the CMS and connected services.</td></tr>
                                <tr><th scope="row" className="p-4 font-bold">Backups</th><td className="p-4">The database and the site files, including uploads.</td><td className="p-4">Code in GitHub, the CMS and database, and uploaded files backed up separately.</td></tr>
                                <tr><th scope="row" className="p-4 font-bold">Exit</th><td className="p-4">Hosting and admin accounts, the files and the database.</td><td className="p-4">Your accounts, the project code, data exports and handover notes.</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader id="small-business">Next.js vs WordPress for a small business</BlogHeader>
                    <BlogText>
                        If your site is a few service pages, a blog and a contact form, WordPress or a lean rebuild is
                        enough, and our websites on either start at $1,500 for up to 7 pages. Next.js starts to pay off
                        when the site takes bookings or payments and staff retype the same details into other tools.
                        Our websites with bookings, payments and a staff or customer portal start at $10,000.
                    </BlogText>

                    <BlogHeader id="headless">Can you use Next.js with WordPress?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Yes. WordPress can stay as the editor while Next.js runs the public website and reads the
                            content through the{" "}
                            <a href="https://developer.wordpress.org/rest-api/" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">WordPress REST API</a>.
                            This is called headless WordPress. It suits a team that likes its editor but needs a faster
                            or different public site. Check forms, previews and plugin features early, because they
                            don&apos;t all carry across to a headless front end.
                        </BlogText>
                    </div>

                    <BlogHeader id="features">Can the website help run the business?</BlogHeader>
                    <BlogText>
                        This is where a custom build can earn its price. The website can start a process that carries on
                        through payment, staff work and customer updates, so your team doesn&apos;t copy the same details
                        between a form, a spreadsheet, an email and an accounting system. WordPress can do this with
                        plugins, integrations and custom development, and that works when their features fit. When
                        several tools need workarounds to follow your rules, we <Link href="/services/nextjs-development" className="text-cognac hover:underline">build a Next.js website and staff portal</Link>
                        around the whole journey.
                    </BlogText>
                    <figure className="my-8 rounded-2xl border border-cognac/20 bg-cognac/5 p-6">
                        <figcaption className="mb-5 font-bold text-charcoal">A connected customer journey we can build</figcaption>
                        <ol className="grid gap-4 sm:grid-cols-5">
                            {['Enquiry or booking', 'Payment and confirmation', 'Staff assignment', 'Delivery and updates', 'Records and follow-up'].map((step, index) => (
                                <li key={step} className="border-l-2 border-cognac pl-3 text-sm font-semibold leading-relaxed text-charcoal"><span className="mb-2 block text-xs text-charcoal">0{index + 1}</span>{step}</li>
                            ))}
                        </ol>
                    </figure>
                    <BlogList items={[
                        "Enquiries: save the customer's details, send an acknowledgement and assign the request to the right person.",
                        "Bookings: check availability, reserve places, collect payment and release unpaid holds after an agreed time.",
                        "Payments: record payments and refunds against the right customer, with an accounting connection where needed.",
                        "Staff work: show tasks, deadlines and status in a shared workspace, with permissions for each role.",
                        "Customer updates: send confirmations, reminders and progress messages when each step is done.",
                    ]} />
                    <BlogText>
                        We agree which of these your business needs before pricing, and we plan what happens when a
                        payment fails, someone cancels or a connected service is down. Automation needs a visible way to
                        spot and fix exceptions, not just a demo that works.
                    </BlogText>
                    <InsightBox variant="info" label="What this looks like at A Step Above Medical">
                        The system connects class capacity, paid bookings, expiring unpaid holds and waitlists. It sends
                        student confirmations, gives instructors rosters, records attendance and emails certificates.
                        Payments and refunds stay connected to student records and QuickBooks, and items that need a
                        person appear in a Needs attention list. Read the
                        <Link href="/work/a-step-above-medical#medical-daily-workflow" className="text-cognac hover:underline"> day-to-day workflow</Link> and
                        <Link href="/work/a-step-above-medical#client-review" className="text-cognac hover:underline"> the client&apos;s review</Link>.
                    </InsightBox>

                    <BlogHeader id="editing">Can my staff still change pages themselves?</BlogHeader>
                    <BlogText>
                        Yes. Moving to Next.js doesn&apos;t mean asking a developer to change a photo or a class date. We
                        connect a CMS with fields for the work your team does: a class has a name, date, location,
                        instructor and availability; a news story has a headline, images, text and a publish date.
                        WordPress gives you its editor and any page-builder tools on the site. A custom editor can be
                        more focused, but new features and big layout changes still need development.
                    </BlogText>
                    <BlogText>
                        Before handover we train staff on editing and publishing and leave documentation. For{" "}
                        <Link href="/work/ladies-4-jesus" className="text-cognac hover:underline">Ladies 4 Jesus</Link>,
                        we built publishing and submission moderation around the owner&apos;s work. A Step Above
                        Medical&apos;s team manages course and location content in Sanity and class operations in its
                        portal.
                    </BlogText>

                    <BlogHeader id="plugins">What replaces the WordPress plugins?</BlogHeader>
                    <BlogText>
                        We list what each plugin does for your business. Some jobs become part of the new website, some
                        move into the editor or staff portal, and some stay with a specialist service such as your
                        payment provider. You should know where every important feature goes before the old site is
                        switched off. These were the replacements on one of our projects:
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Plugins replaced in the A Step Above Medical project">
                        <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                            <caption className="p-4 text-left font-semibold text-charcoal">Actual replacements in our A Step Above Medical project</caption>
                            <thead className="bg-stone-100"><tr><th scope="col" className="p-4">Previous tool</th><th scope="col" className="p-4">What we built instead</th></tr></thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4">Divi and Code Snippets</th><td className="p-4">Custom Next.js page templates, with code changes recorded in GitHub.</td></tr>
                                <tr><th scope="row" className="p-4">The Events Calendar, its Pro add-on and Event Tickets</th><td className="p-4">Class scheduling, enrolment and payment tools in the portal.</td></tr>
                                <tr><th scope="row" className="p-4">Ninja Forms</th><td className="p-4">Booking and contact forms connected to the new website.</td></tr>
                                <tr><th scope="row" className="p-4">WP Mail Logging</th><td className="p-4">Email and activity records in the portal.</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader id="backups">What gets backed up, and how do you recover it?</BlogHeader>
                    <BlogText>
                        For WordPress, a backup has to cover the database and the files: pages, settings, uploads,
                        themes and plugins. WordPress&apos;s
                        <a href="https://developer.wordpress.org/advanced-administration/security/backup/" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline"> backup guide</a> explains
                        why both matter. A Next.js project has three parts to protect, and our backup scope names how
                        often each runs, how long copies are kept, who gets failure alerts and how a restore is tested:
                    </BlogText>
                    <BlogList items={[
                        "Website code: the project and its change history in GitHub, with instructions for deploying a working version.",
                        "Content and business records: the CMS and database, including bookings, customer details or orders stored there.",
                        "Photos and documents: uploaded files, backed up separately in the chosen storage service.",
                    ]} />
                    <BlogText>
                        The third part is easy to miss.{" "}
                        <a href="https://supabase.com/docs/guides/platform/backups" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">Supabase&apos;s docs</a>{" "}
                        say its database backups don&apos;t include objects stored through its Storage API, only the
                        metadata about them. Restoring the website code doesn&apos;t restore yesterday&apos;s bookings
                        either.
                    </BlogText>

                    <BlogHeader id="security">Who keeps it secure, and what if something goes wrong?</BlogHeader>
                    <BlogText>
                        A Next.js rebuild removes WordPress core, the theme and its plugins from the site, so those are
                        no longer yours to patch. Next.js, the CMS and every software package still need updates, and
                        updates carry risk on both sides:{" "}
                        <a href="https://patchstack.com/articles/critical-supply-chain-compromise-on-20-plugins-by-essentialplugin/" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">Patchstack documented</a>{" "}
                        malicious EssentialPlugin updates reaching WordPress sites in April 2026, and{" "}
                        <a href="https://github.blog/security/supply-chain-security/strengthening-supply-chain-security-preparing-for-the-next-malware-campaign/" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">GitHub has described</a>{" "}
                        the Shai-Hulud campaign, which injected malicious code into JavaScript packages to harvest
                        credentials.
                    </BlogText>
                    <BlogText>
                        Under a care plan we review security alerts, test updates before they go live and explain what
                        changed. After a suspected break-in, on either platform, we check what was accessed, replace
                        exposed passwords and keys, and close the way in. A backup restores a working site; it
                        can&apos;t undo stolen data.
                    </BlogText>

                    <BlogHeader id="seo">Is Next.js or WordPress better for SEO?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Neither is better by itself. Google ranks pages, not frameworks. Both can serve content in the
                            first HTML, editable titles and descriptions, structured data and a sitemap that updates
                            itself. WordPress usually gets there with an SEO plugin; on Next.js we build those rules into
                            the site and give staff the same fields in their editor. The difference is control over how
                            they work with your design and data, not a ranking advantage.
                        </BlogText>
                    </div>

                    <BlogHeader id="migration">Will moving from WordPress to Next.js affect Google?</BlogHeader>
                    <BlogText>
                        It can for a while. You keep your domain and usually most page addresses, and any address that
                        changes needs a redirect. Google&apos;s{" "}
                        <a href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">site-move guidance</a>{" "}
                        says rankings can fluctuate while it processes the change. The steps are in our{" "}
                        <Link href="/blog/how-to-migrate-wordpress-to-nextjs" className="text-cognac hover:underline">WordPress to Next.js migration guide</Link>,
                        and the checks are in our{" "}
                        <Link href="/blog/will-migrating-hurt-my-seo" className="text-cognac hover:underline">migration SEO checklist</Link>.
                        If you&apos;d like us to do the move, see our{" "}
                        <Link href="/services/wordpress-migration" className="text-cognac hover:underline">WordPress to Next.js migration service</Link>.
                    </BlogText>

                    <BlogHeader id="cost">What does each cost to build and run?</BlogHeader>
                    <BlogText>
                        WordPress is usually cheaper to start, and a Next.js build costs more up front but can replace
                        manual work and overlapping subscriptions. Compare three years in our{" "}
                        <Link href="/blog/wordpress-vs-custom-code-real-cost-3-years" className="text-cognac hover:underline">three-year cost model for WordPress and custom code</Link>,
                        and see{" "}
                        <Link href="/blog/wordpress-migration-cost" className="text-cognac hover:underline">what a WordPress to Next.js migration costs</Link>{" "}
                        for the price of the move.
                    </BlogText>

                    <BlogHeader id="accessibility">Will customers find it easier to use?</BlogHeader>
                    <BlogText>
                        A rebuild is a chance to make navigation, text, forms and checkout clearer. We test keyboard use,
                        visible focus, contrast, form labels and error messages alongside mobile layouts, whichever
                        platform you pick. A framework name or an automated score isn&apos;t an accessibility
                        certificate.
                    </BlogText>

                    <BlogHeader id="ownership">What happens if I change developers?</BlogHeader>
                    <BlogText>
                        Your website stays yours. When the project is set up in your accounts, your domain, hosting,
                        content service and code stay under your control, and changing developers is a handover, not a
                        rebuild: give the new team access, share the documentation and check that publishing, billing
                        and backups still work. If you choose hosting on our account, included with our maintenance or
                        SEO plan, we transfer it to your account when you ask or when the engagement ends. Our{" "}
                        <Link href="/blog/do-you-own-your-website" className="text-cognac hover:underline">website ownership checklist</Link> lists
                        what to keep.
                    </BlogText>

                    <BlogHeader id="is-wordpress-outdated">Is WordPress outdated?</BlogHeader>
                    <BlogText>
                        No, and it&apos;s still{" "}
                        <Link href="/blog/cms-market-share-2026" className="text-cognac hover:underline">the most used CMS</Link>. An old or complicated WordPress installation is a reason to look at that website, not to
                        write off every WordPress build. Start with what your customers and staff need next and what it
                        will take to deliver it.
                    </BlogText>

                    <BlogHeader id="choose-wordpress">Who should keep WordPress</BlogHeader>
                    <BlogText>
                        Keep it when the editor suits your staff, maintained plugins meet the requirements and targeted
                        fixes can solve the problems. A straightforward publishing site usually gains more from better
                        content, design and support than from a change of platform.
                    </BlogText>

                    <BlogHeader id="choose-next">Who should choose Next.js</BlogHeader>
                    <BlogText>
                        Choose it when you want a purpose-built website connected to bookings, payments, customer data or
                        staff work, and those needs justify custom development. The signs usually look like this:
                    </BlogText>
                    <BlogList items={[
                        "Staff copy the same information between forms, emails, spreadsheets and business tools.",
                        "Important workflows depend on workarounds between plugins that weren't designed together.",
                        "The current design makes it hard to deliver the customer experience you need.",
                        "Recurring repairs cost time without fixing the underlying problem.",
                    ]} />
                    <BlogText>
                        Alongside A Step Above Medical and Ladies 4 Jesus, we moved{" "}
                        <Link href="/work/mycustompatches" className="text-cognac hover:underline">MyCustomPatches</Link>, a
                        quote-request site with no checkout, off a decade-old WordPress install to Next.js. The owner
                        reports delivery in about 22 days for that scope; a different site will have its own schedule.
                    </BlogText>
                    <BlogQuote>
                        The strongest reason to rebuild is what your business can do afterward: customers can finish the
                        task, and your team can handle the work without joining the pieces by hand.
                    </BlogQuote>

                    <BlogHeader id="offer">What we include in a proposal</BlogHeader>
                    <BlogText>
                        Our websites start at $1,500 (Starter), $3,500 (Growth) and $5,000 (Scale), paid 30% to start and
                        70% on delivery. Websites with bookings, payments and a staff or customer portal start at $10,000,
                        paid 30% to start, 40% when you can review the working system and 30% after a live test. Full
                        detail is on the <Link href="/pricing" className="text-cognac hover:underline">pricing page</Link>.
                        The proposal sets out pages, features, migration, testing, training, account ownership and
                        ongoing costs before work starts, and Hassan and Imran stay your contacts throughout.
                    </BlogText>
                    <BlogText>
                        If we fail to deliver the signed scope, we refund 100% of the fees paid for it and start the
                        refund within 4 to 5 business days. Where a 90-plus Lighthouse target is included, the agreement
                        names the pages, the mobile and desktop test conditions and the remedy. That&apos;s a measurable
                        build target, not a promise of Google rankings.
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
                        <h2 className="mb-3 font-serif text-3xl">Show us where your website slows the business down</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            Tell us what customers need to do and what your staff still handle by hand. We&apos;ll tell
                            you what to keep, what to connect and what a rebuild would cost.
                        </p>
                        <QuoteModalButton cta="wordpress_nextjs_plan" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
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
