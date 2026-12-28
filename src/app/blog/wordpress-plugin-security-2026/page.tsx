import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogList, BlogQuote, BlogText } from "@/components/ui/BlogStyles";
import { spec } from "@/data/spec-facts";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import { datasetSchemas } from "@/data/datasets";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = dynamicImport(() => import("@/components/ui/CalModalButton"));

const postId = "wordpress-plugin-security-2026";
const postFAQs = blogPosts.find((p) => p.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "WordPress Plugin Security in 2026: Checks and Fixes";
const description =
    "Is WordPress secure? How to check your plugins, a dated 2026 incident log of days from fix to first attacks, and the core and PHP updates to apply.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "wordpress plugin security",
        "is wordpress secure",
        "wordpress plugin vulnerability",
        "CVE-2026-15981",
        "CVE-2026-32475",
        "CVE-2026-14894",
        "elementor pro vulnerability",
        "super forms vulnerability",
        "wp rocket vulnerability",
        "miniorange saml vulnerability",
        "wordpress security 2026",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-08-27",
        modifiedTime: "2026-12-23",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath(`/blog/${postId}`)],
    },
    twitter: { card: "summary_large_image", title, description },
};

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        ...datasetSchemas("wordpress-plugin-security-2026"),
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            description,
            image: ogImageUrlForPath(`/blog/${postId}`),
            datePublished: "2026-08-27T00:00:00-05:00",
            dateModified: "2026-12-23T00:00:00-05:00",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["WordPress security", "Next.js", "Vulnerability management", "Web application security"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "WordPress",
            inLanguage: "en-US",
            citation: [
                { "@type": "CreativeWork", name: "WordPress 7.1.4 security release", url: "https://wordpress.org/news/2026/10/wordpress-7-1-4/" },
                { "@type": "CreativeWork", name: "WordPress 7.1.5 security release", url: "https://wordpress.org/news/2026/11/wordpress-7-1-5-release/" },
                { "@type": "CreativeWork", name: "WordPress 7.1.4 detailed release documentation", url: "https://wordpress.org/documentation/wordpress-version/version-7-1-4/" },
                { "@type": "CreativeWork", name: "NVD: CVE-2026-15981", url: "https://nvd.nist.gov/vuln/detail/cve-2026-15981" },
                { "@type": "CreativeWork", name: "NVD: CVE-2026-61979", url: "https://nvd.nist.gov/vuln/detail/cve-2026-61979" },
                { "@type": "CreativeWork", name: "Patchstack: WP Rocket CVE-2026-125812 under active attack", url: "https://patchstack.com/articles/critical-wp-rocket-rce-cve-2026-125812-under-active-attack/" },
                { "@type": "CreativeWork", name: "NVD: CVE-2026-57807", url: "https://nvd.nist.gov/vuln/detail/cve-2026-57807" },
                { "@type": "CreativeWork", name: "Patchstack: One slug, seven editions", url: "https://patchstack.com/articles/one-slug-seven-editions-the-miniorange-saml-sso-bug-that-let-anyone-log-in-as-your-wordpress-admin/" },
                { "@type": "CreativeWork", name: "NVD: CVE-2026-19842", url: "https://nvd.nist.gov/vuln/detail/cve-2026-19842" },
                { "@type": "CreativeWork", name: "Wordfence: attackers exploiting Elementor Pro", url: "https://www.wordfence.com/blog/2026/09/attackers-actively-exploiting-critical-vulnerability-in-elementor-pro-plugin/" },
                { "@type": "CreativeWork", name: "Wordfence: attackers exploiting Super Forms", url: "https://www.wordfence.com/blog/2026/09/attackers-actively-exploiting-critical-vulnerability-in-super-forms-plugin/" },
                { "@type": "CreativeWork", name: "Next.js: August 2026 Security Release", url: "https://nextjs.org/blog/august-2026-security-release" },
                { "@type": "CreativeWork", name: "Full Disclosure: SAML signature algorithm confusion", url: "https://seclists.org/fulldisclosure/2026/Aug/33" },
                { "@type": "CreativeWork", name: "WordPress.org: SAML Single Sign On plugin", url: "https://wordpress.org/plugins/miniorange-saml-20-single-sign-on/" },
            ],
            timeRequired: "PT10M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            about: [
                { "@type": "Thing", name: "WordPress", sameAs: ["https://en.wikipedia.org/wiki/WordPress"] },
                { "@type": "Thing", name: "Vulnerability management", sameAs: ["https://en.wikipedia.org/wiki/Vulnerability_management"] },
            ],
        },
        {
            "@type": "WebPage",
            "@id": `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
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

const inlineLink = "font-medium text-cognac hover:underline";
const sourceLink = "text-cognac hover:underline";

export default function WordPressPluginSecurity2026Page() {
    return (
        <>
            <main className="min-h-screen overflow-x-hidden bg-paper pb-10 pt-16 text-charcoal selection:bg-stone-200">
                <article className="mx-auto max-w-3xl rounded-2xl border border-stone-200 bg-white px-8 py-10 shadow-xs md:px-14">
                    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "WordPress plugin security")} />

                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 transition-colors hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">WordPress</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            WordPress plugin security in 2026: <span className="italic text-cognac">checks and fixes</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            WordPress core is patched often, and its security releases install themselves on sites that
                            allow automatic background updates. Most of the risk sits in plugins, and in the gap between a
                            fix being published and a site installing it.
                        </p>
                        <p className="text-lg leading-relaxed text-stone-600">
                            In the 2026 incidents logged below, attacks began
                            0 to 24 days after the fix or warning went public, and within six days in four of the five
                            with a known attack date. The latest is WP Rocket, attacked from 25 November. If you use it, update to 3.24.2 or later.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Last checked 22 December 2026: WordPress and PHP release pages, the miniOrange plugin&apos;s WordPress.org
                            listing and the WP Rocket reports. We read the older incidents&apos; reports when they happened, between August and October 2026, and each section links to them.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="wordpress-plugin-security-2026" />
                      </div>
                    </header>

                    <BlogAuthor postId="wordpress-plugin-security-2026" published="2026-08-27"
                        name="Hassan Jamal"
                        role="Co-founder and Lead Engineer"
                        bio="Hassan rebuilds WordPress and Shopify stores as custom Next.js applications, and patches the dependencies underneath them."
                    />


                    <BlogHeader id="am-i-affected">Am I affected?</BlogHeader>
                    <BlogText>
                        Check these four first, because each had a serious flaw or a poisoned download in 2026. A plugin is an add-on that gives your site a feature, such as forms or SEO, and each one has its own author and updates.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Am I affected?">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">If you use</th><th scope="col" className="p-4">Do this</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold"><a href="#wp-rocket" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">WP Rocket</a></th><td className="p-4 align-top">Update to 3.24.2 or later, then look for PHP files you don&apos;t recognise</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold"><a href="#rank-math-pro" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Rank Math PRO</a></th><td className="p-4 align-top">If you downloaded or updated it on 15 or 16 October 2026, read that section today</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold"><a href="#what-happened" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">miniOrange SAML login</a></th><td className="p-4 align-top">On the free edition, run 5.4.7 or later. On a paid edition, check your version by hand</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold"><a href="#patch-available-not-applied" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Super Forms or Elementor Pro</a></th><td className="p-4 align-top">Super Forms 6.3.314 or later; Elementor Pro 4.2.2 or later</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Not sure what you run? <a href="/contact" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Send us your Site Health plugin list</a> and we&apos;ll tell you what to update first.
                    </BlogText>

                    <BlogHeader id="check-your-plugins">What to do this week</BlogHeader>
                    <BlogText>
                        Update everything, delete what you don&apos;t use, and name one person who does it every week: you, your developer or whoever runs your care plan. Most owners can do this list themselves.
                    </BlogText>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>List what you have.</strong> In WordPress, go to Tools, Site Health, Info. It shows every plugin and theme with its version. For paid plugins, also note the edition (Pro, Enterprise and so on), which is on your invoice or in your account with the vendor.</li>
                        <li><strong>Look each one up</strong> in a free vulnerability database: <a href="https://www.wordfence.com/threat-intel/vulnerabilities/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Wordfence</a>, <a href="https://patchstack.com/database/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Patchstack</a> or <a href="https://wpscan.com/plugins/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">WPScan</a>. A database lists known flaws and doesn&apos;t install fixes, so updating is still your job. If a plugin isn&apos;t listed, that only means nobody has reported a flaw there. Check when it was last updated, and if the author has gone quiet, pick a maintained replacement and try it on a private test copy of your site first.</li>
                        <li><strong>Turn on automatic updates</strong> for plugins you trust, or give a named person a deadline in days. In four of the five dated cases below, attacks began within six days of the fix.</li>
                        <li><strong>Delete plugins you don&apos;t use.</strong> Deactivating one leaves its files on the server.</li>
                        <li><strong>Check your PHP version</strong> on the same Site Health screen. PHP is the language WordPress runs on, and your host usually updates it.</li>
                        <li><strong>Keep a backup you&apos;ve restored at least once</strong>, so a bad update or a break-in can be undone.</li>
                                            </ol>
                    <h3 id="already-hacked" className="mt-8 mb-3 text-xl font-bold text-charcoal">What if my site is already hacked?</h3>
                    <BlogText>
                        Ask your host for help first, then look for administrator accounts, files and scheduled tasks you don&apos;t recognise. Restore a clean backup from before the break-in, update everything, and change every password and key.
                    </BlogText>
                    <BlogText>
                        If you turn on a firewall or bot blocking afterwards, check that search engines and AI assistants can still open your public pages. The setting may sit with your host, so ask who controls it.
                    </BlogText>

                    <BlogHeader id="what-is-a-vulnerability">What is a WordPress plugin vulnerability?</BlogHeader>
                    <BlogText>
                        It&apos;s a mistake in a plugin&apos;s code that lets a stranger do something they shouldn&apos;t, such as uploading a file or logging in as you. Your site stays open until you install the fixed version. Super Forms is a plain example: its public upload form never checked the file type, so a stranger could send the site a program and run it. The author fixes the mistake in a new version.
                    </BlogText>

                    <BlogHeader id="version-share">How many WordPress sites are behind on updates?</BlogHeader>
                    <BlogText>
                        About three in ten run an old WordPress version, and about three in ten run a PHP version that no longer gets security fixes. On 22 December 2026 we pulled the version figures WordPress.org publishes for the sites that report to it. Two weeks after WordPress 7.2 came out, half the sites were already on it, but 30.7% still ran a version older than 7.1.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: How many WordPress sites are behind on updates?">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">What the site runs</th><th scope="col" className="p-4">Share of WordPress sites</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">WordPress 7.2, the current version</th><td className="p-4 align-top">49.8%</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">WordPress 7.1</th><td className="p-4 align-top">19.4%</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Anything older than 7.1</th><td className="p-4 align-top">30.7%</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">PHP 8.1 or older, which PHP no longer supports</th><td className="p-4 align-top">29.7%</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">PHP 8.2, which loses security support on 31 December 2026</th><td className="p-4 align-top">21.5%</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Add the last two rows and just over half of these sites will be on an unsupported PHP version on 1 January unless their hosts move them. Some hosts and Linux distributions keep patching old PHP versions themselves, so ask yours before you worry.
                    </BlogText>
                    <BlogText>
                        These figures don&apos;t show plugin versions, and a site on 7.1 may or may not have the latest 7.1 fix. The numbers come from <a href="https://wordpress.org/about/stats/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">WordPress.org&apos;s statistics</a>, the support dates from <a href="https://www.php.net/supported-versions.php" target="_blank" rel="noopener noreferrer" className="text-cognac underline">PHP</a>, and our script and the raw data are in <a href="https://github.com/hassan-pandagen/pandagen-official/tree/main/docs/research/datasets/wordpress-version-share-2026-12" target="_blank" rel="noopener noreferrer" className="text-cognac underline">the dataset folder</a>.
                    </BlogText>

                    <BlogHeader id="wordpress-7-1-4">Which WordPress version should you be on?</BlogHeader>
                    <BlogText>
                        WordPress 7.2, released on 8 December 2026, or at least 7.1.5 if something on your site isn&apos;t ready for it. WordPress shipped two security releases in the autumn, <a href="https://wordpress.org/news/2026/10/wordpress-7-1-4/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">7.1.4 on 28 October</a> and <a href="https://wordpress.org/news/2026/11/wordpress-7-1-5-release/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">7.1.5 on 18 November</a>, and both said to update immediately.
                    </BlogText>
                    <BlogText>
                        Those two fixed flaws in WordPress itself, separate from the plugins below. The <a href="https://wordpress.org/documentation/wordpress-version/version-7-1-4/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">7.1.4 notes</a> include one that could let an attacker run code during an update. Neither announcement reports attacks.
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Confirm a recent backup of the database and the files with your host.</li>
                        <li>Update, on a staging copy (a private test copy) first if you have one.</li>
                        <li>Log in, edit a page, send a form and place a test order, then check the version number again.</li>
                    </ul>


                    <BlogHeader id="incident-log">2026 WordPress incidents and how long sites had to patch</BlogHeader>
                    <BlogText>
                        Attacks began 0 to 24 days after the fix or the public warning in the five 2026 incidents with a reported attack date, and four of the five began within six days. Jump to one: <a href="#wp-rocket" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">WP Rocket</a>, <a href="#patch-available-not-applied" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Super Forms and Elementor Pro</a>, <a href="#rank-math-pro" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Rank Math PRO</a>, <a href="#what-happened" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">the miniOrange login plugin</a> or <a href="#php2shell" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">PHP itself</a>.
                    </BlogText>

                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: 2026 WordPress incidents and how long sites had to patch">
                        <table className="w-full min-w-[860px] border-collapse text-left text-sm">
                            <caption className="caption-bottom p-3 text-left text-xs text-stone-500">
                                Dates from each vendor&apos;s advisory or changelog, the CVE record on NVD and the security firms&apos;
                                reports linked below. A CVE number is the public ID of a flaw. &quot;First attacks reported&quot; is the
                                earliest date a source reported attempts.
                            </caption>
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-3">Incident</th><th className="p-3">Fix released</th><th className="p-3">Advisory public</th><th className="p-3">First attacks reported</th><th className="p-3">Days to attacks</th><th className="p-3">Did the normal update deliver the fix?</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-3 font-bold">Super Forms file upload (CVE-2026-14894)</th><td className="p-3">8 Jul (6.3.314)</td><td className="p-3">9 Jul</td><td className="p-3">14 Jul</td><td className="p-3">6 from the fix</td><td className="p-3">Yes</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-bold">miniOrange SAML SSO, free edition (CVE-2026-15981)</th><td className="p-3">5.4.5 (date not published)</td><td className="p-3">23 Jul (CVE record)</td><td className="p-3">16 Aug (attempt detected); a public exploit was out from 27 Jul</td><td className="p-3">24 from the CVE record, 20 from the public exploit</td><td className="p-3">Yes</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-bold">miniOrange SAML SSO, six paid editions</th><td className="p-3">Patched, dates not published</td><td className="p-3">None until the edition matrix on 18 Aug, two days after the attempt</td><td className="p-3">16 Aug</td><td className="p-3">No advisory to count from</td><td className="p-3">Not across version lines: manual upload</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-bold">Elementor Pro file upload (CVE-2026-32475)</th><td className="p-3">19 Aug (4.2.2)</td><td className="p-3">19 Aug</td><td className="p-3">19 Aug</td><td className="p-3">0</td><td className="p-3">Yes</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-bold">Rank Math PRO 3.0.123 malware (CVE-2026-111862)</th><td className="p-3">16 Oct (3.0.124)</td><td className="p-3">CVE 19 Oct</td><td className="p-3">Malware delivered 15 to 16 Oct</td><td className="p-3">Not applicable</td><td className="p-3">No: some official downloads and updates carried the malware</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-bold">PHP2Shell, PHP itself (CVE-2026-109618, -109619)</th><td className="p-3">21 Oct</td><td className="p-3">21 Oct</td><td className="p-3">22 Oct (attempts; the ones Sophos saw failed)</td><td className="p-3">1</td><td className="p-3">No; the host updates PHP</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-bold">WP Rocket code execution (CVE-2026-125812)</th><td className="p-3">19 Nov (3.24.2)</td><td className="p-3">25 Nov (CVE record)</td><td className="p-3">25 Nov</td><td className="p-3">6 from the fix, 0 from the CVE record</td><td className="p-3">Yes</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-bold">Next.js image API, for comparison (our own stack)</th><td className="p-3">25 Aug</td><td className="p-3">25 Aug</td><td className="p-3">None in the sources we read</td><td className="p-3">None reported</td><td className="p-3">One install command; npm audit flagged it</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Our reading: a site updated once a month could stay open for up to a month after a fix. Two cases don&apos;t fit. The paid editions of the miniOrange plugin had no public warning, so a careful owner had nothing to act on. And Rank Math&apos;s own update carried the malware.
                    </BlogText>
                    <BlogText>
                        An attempt isn&apos;t a break-in, the first real attack may be earlier than the first one reported, and no source we read says how many sites were compromised. The log covers the incidents this page tracked from July to December 2026, not every WordPress flaw that year.
                    </BlogText>

                    <BlogHeader id="wp-rocket">WP Rocket: attacked six days after the fix</BlogHeader>
                    <BlogText>
                        If you use WP Rocket, update to 3.24.2 or later today. Older versions have a flaw, CVE-2026-125812, scored 9.8 out of 10, that lets a stranger run code on your site without logging in. <a href="https://wp-rocket.me/changelog/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">WP Rocket&apos;s changelog</a> lists the fix on 19 November 2026.
                    </BlogText>
                    <BlogText>
                        Your site was open only if one of two settings was on: &quot;LazyLoad for CSS background images&quot; or &quot;Host Fonts Locally&quot; (also shown as self-hosting Google Fonts). Both are off by default, but <a href="https://patchstack.com/articles/critical-wp-rocket-rce-cve-2026-125812-under-active-attack/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Patchstack</a> says they&apos;re common on sites tuned for speed. It saw the first attempt on 25 November and blocked tens of thousands the next day.
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Can&apos;t update yet? Turn both settings off.</li>
                        <li>If you ran an older version with either setting on, updating isn&apos;t enough. It stops new attacks but doesn&apos;t remove files already planted.</li>
                        <li>Look for PHP files you don&apos;t recognise in <code>wp-content/wp-rocket-config/</code>, <code>wp-content/uploads/</code> and <code>wp-content/</code> itself. Patchstack gives <code>wp-media-*.php</code> as an example name.</li>
                    </ul>

                    <BlogHeader id="patch-available-not-applied">Super Forms and Elementor Pro: fixed, then attacked anyway</BlogHeader>
                    <BlogText>
                        Both vendors published the fix and the warning properly, and attackers still went after sites that hadn&apos;t installed it. By early September Wordfence had blocked <a href="https://www.wordfence.com/blog/2026/09/attackers-actively-exploiting-critical-vulnerability-in-super-forms-plugin/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">more than 250,000 attempts against Super Forms</a> and <a href="https://www.wordfence.com/blog/2026/09/attackers-actively-exploiting-critical-vulnerability-in-elementor-pro-plugin/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">more than 190,000 against Elementor Pro</a>.
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>Super Forms</strong> (CVE-2026-14894, scored 9.8): fixed in 6.3.314 on 8 July. Attacks began on 14 July and were heaviest from 18 to 25 August, about six weeks after the fix.</li>
                        <li><strong>Elementor Pro</strong> (CVE-2026-32475, scored 9.0 on its CVE record and 9.8 by Wordfence): fixed in 4.2.2 on 19 August and attacked the same day. It affects sites with a published Form widget that has an optional file upload field, which is the default.</li>
                    </ul>
                    <BlogText>
                        Both flaws were in forms that accept files from the public. If your site has an upload form, ask about that one first. A fix you haven&apos;t installed doesn&apos;t protect you.
                    </BlogText>

                    {/* 20 Oct 2026: Rank Math PRO supply-chain incident. Read from Rank Math's advisory,
                        its changelog and the CVE record (published by Wordfence 19 Oct 2026). Rank Math has
                        not said how the files were replaced or how many sites received them; don't add either. */}
                    <BlogHeader id="rank-math-pro">What happened with Rank Math PRO in October 2026?</BlogHeader>
                    <BlogText>
                        Some copies of Rank Math PRO 3.0.123, the paid edition of the Rank Math SEO plugin, contained
                        malware. According to{" "}
                        <a href="https://rankmath.com/kb/pro-3-0-123-security-incident/" target="_blank" rel="noopener noreferrer" className={sourceLink}>Rank Math&apos;s security advisory</a>,
                        the affected files reached users who downloaded or updated between 15 October 2026 at 20:02 UTC
                        and 16 October at 07:12 UTC.
                    </BlogText>
                    <BlogText>
                        Rank Math removed them and released a clean version, 3.0.124. The
                        free Rank Math SEO plugin on WordPress.org was not affected. Wordfence published{" "}
                        <a href="https://nvd.nist.gov/vuln/detail/cve-2026-111862" target="_blank" rel="noopener noreferrer" className={sourceLink}>CVE-2026-111862</a>{" "}
                        for it on 19 October, scored CVSS 9.8, and describes it as a supply-chain compromise, meaning the malware came inside the plugin download itself.
                    </BlogText>
                    <BlogText>
                        This is a different failure from the summer cases. There, the risk was a published fix that
                        hadn&apos;t been applied. Here, the risk was in the package being delivered: copies obtained during
                        an eleven-hour window carried the malware. Updating promptly is still the right default; this
                        case is about knowing what you installed and when.
                    </BlogText>
                    <BlogText>
                        Version 3.0.123 had been out since 7 October, so the
                        files appear to have been swapped after release. Rank Math hasn&apos;t said how that happened, or
                        how many sites received them beyond &ldquo;a limited number of users&rdquo;. Its{" "}
                        <a href="https://rankmath.com/changelog/" target="_blank" rel="noopener noreferrer" className={sourceLink}>changelog</a>{" "}
                        lists the same two fixes for 3.0.123 and 3.0.124 and doesn&apos;t mention security, so the
                        advisory is the place to read about it.
                    </BlogText>
                    <BlogText>
                        The version number alone doesn&apos;t tell you whether a site was hit; the CVE record says so
                        directly. What matters is whether you obtained a copy during that window, and whether it was
                        ever activated. Below is a summary. For the complete steps, follow{" "}
                        <a href="https://rankmath.com/kb/pro-3-0-123-security-incident/" target="_blank" rel="noopener noreferrer" className={sourceLink}>Rank Math&apos;s full procedure</a>{" "}
                        or ask your host for help.
                    </BlogText>
                    <BlogList
                        items={[
                            "Obtained an affected copy during the download window and activated it at any time, then or later: Rank Math says to treat the site as compromised. Updating to 3.0.124 alone doesn't complete recovery. Its recommended route is to restore the files and database from a backup made before 15 October at 20:02 UTC, run a security scan, change every password and key the site could reach (including the database login and the secret keys, called salts, in its settings file), then install 3.0.124 from your Rank Math account.",
                            "Installed but never activated: delete the plugin folder, install 3.0.124 from your Rank Math account and run a security scan.",
                            "Downloaded but never installed: Rank Math says there is no sign of compromise from this incident alone.",
                            "Cleaning by hand instead of restoring: the order matters, because the malware rebuilds its backdoor when someone visits the site. Rank Math says to delete the whole rank-math-pro folder, remove the database settings it lists (a job for your developer), and block outgoing connections to rank1cdn.com where your host or firewall allows, before looking for anything else. Its procedure then covers other files, accounts, cron jobs and the server, credential changes, and checks that the site stays clean.",
                            "Signs Rank Math lists: administrator accounts named wpsupport_ followed by random characters or using @wp-mail.net addresses, and, for your host to check, a fake core file at wp-includes/class-wp-cache-util.php, .htaccess rules that run .cache files as PHP, a system cron entry tagged #ms6v46, and connections to rank1cdn.com.",
                            "Rank Math says it never sends login or download links by email. Get 3.0.124 by going to rankmath.com yourself, and treat any unsolicited password-reset or download email about this incident as suspect.",
                        ]}
                    />
                    <BlogText>
                        The advisory named the affected
                        version, and the clean release is dated 16 October. Keep a record of what you
                        installed and when, and a clean backup. Those tell you whether you were exposed and let you recover.
                    </BlogText>


                    <BlogHeader id="what-happened">The miniOrange login plugin: scanners said safe</BlogHeader>
                    <BlogText>
                        This plugin lets staff sign in to WordPress with a company account (SAML single sign-on). Attackers used two flaws in it in August 2026. The main one, <a href="https://nvd.nist.gov/vuln/detail/cve-2026-15981" target="_blank" rel="noopener noreferrer" className="text-cognac underline">CVE-2026-15981</a>, is scored 9.8 and let a stranger log in as anyone, including an administrator. The other, <a href="https://nvd.nist.gov/vuln/detail/cve-2026-61979" target="_blank" rel="noopener noreferrer" className="text-cognac underline">CVE-2026-61979</a>, is scored 8.1 on its record, though Patchstack&apos;s article calls both 9.8.
                    </BlogText>
                    <BlogText>
                        <strong>How it worked:</strong> the plugin asks PHP whether a login signature is valid. PHP answers yes, no or &quot;error&quot;, and the plugin read &quot;error&quot; as yes. An attacker only had to send a signature broken enough to cause the error.
                    </BlogText>
                    <h3 id="scanners-blind" className="mt-8 mb-3 text-xl font-bold text-charcoal">Why did scanners report vulnerable sites as safe?</h3>
                    <BlogText>
                        Because the plugin comes in {spec("wp-saml-editions").value} editions with separate version numbers, and the public warnings covered only the free one. The six paid editions were fixed without a changelog entry or a warning, so no database listed them until miniOrange supplied the full list on 18 August, as <a href="https://patchstack.com/articles/one-slug-seven-editions-the-miniorange-saml-sso-bug-that-let-anyone-log-in-as-your-wordpress-admin/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Patchstack described</a>.
                    </BlogText>
                    <BlogText>
                        Here is what that meant for a careful owner. The scanner said clean, because that edition wasn&apos;t in its database. The dashboard offered no update, because sites on Standard 16.1.9 aren&apos;t shown the fixed 17.0.6. And the warning named version numbers that looked nothing like theirs. A working attack had been public <a href="https://seclists.org/fulldisclosure/2026/Aug/33" target="_blank" rel="noopener noreferrer" className="text-cognac underline">since late July</a>, about three weeks before the first attempt was spotted on 16 August.
                    </BlogText>
                    <h3 id="what-to-do" className="mt-8 mb-3 text-xl font-bold text-charcoal">What to do if you run it</h3>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Find your edition as well as your version. Each edition has its own numbers.</li>
                        <li>On the free edition, run 5.4.7 or later. Version 5.4.5 fixed the two flaws above, and 5.4.7 fixed a third, <a href="https://nvd.nist.gov/vuln/detail/cve-2026-19842" target="_blank" rel="noopener noreferrer" className="text-cognac underline">CVE-2026-19842</a>. The current release is 6.4.1, from 14 December 2026.</li>
                        <li>On a paid edition, compare your version with the list in Patchstack&apos;s article. You may have to upload the fixed version by hand.</li>
                        <li>Look for administrator accounts and logins you don&apos;t recognise, because attacks began before anyone named the paid editions.</li>
                        <li>If you also use miniOrange&apos;s OAuth plugin, check that too. <a href="https://nvd.nist.gov/vuln/detail/cve-2026-57807" target="_blank" rel="noopener noreferrer" className="text-cognac underline">CVE-2026-57807</a> affects it up to 38.5.8.</li>
                    </ul>

                    {/* 27 Oct 2026. Exploitation wording checked against Sophos, the Canadian Cyber Centre and
                        the NSW statement: attempts observed, no confirmed compromise count. Don't write "hacked". */}
                    <BlogHeader id="php2shell">What is PHP2Shell, and does it affect WordPress sites?</BlogHeader>
                    <BlogText>
                        PHP2Shell is the name given to two critical flaws in PHP itself, the language WordPress and its
                        plugins run on. PHP disclosed them on 21 October 2026 as CVE-2026-109618 and CVE-2026-109619 and
                        released fixed versions the same day: PHP 8.5.12, 8.4.27, 8.3.36 and 8.2.35. According to{" "}
                        <a href="https://www.php.net/archive/2026.php" target="_blank" rel="noopener noreferrer" className={sourceLink}>PHP&apos;s announcement</a>,
                        together they can let an attacker run code on a server without logging in, and both are rated
                        9.2 (Critical).
                    </BlogText>
                    <BlogText>
                        Because the flaws are in PHP and not in a plugin, they apply to any site whose
                        server runs an unpatched version, WordPress or not. PHP says one way of running it on Apache servers, called mod_php, is the most at risk. Ask your host if that&apos;s yours.
                    </BlogText>
                    <BlogText>
                        The{" "}
                        <a href="https://www.nsw.gov.au/ministerial-releases/update-on-php-response" target="_blank" rel="noopener noreferrer" className={sourceLink}>NSW Government said</a>{" "}
                        on 22 October that it had temporarily taken some of its websites offline while patches were
                        applied, and that no agency had reported an information breach. 
                    </BlogText>
                    <BlogText>
                        On 22 October,{" "}
                        <a href="https://www.bankinfosecurity.com/waiting-for-php2shell-onslaught-as-pocs-proliferate-a-33190" target="_blank" rel="noopener noreferrer" className={sourceLink}>Sophos reported</a>{" "}
                        that the attempts it had observed were unsuccessful. Canada&apos;s{" "}
                        <a href="https://www.cyber.gc.ca/en/alerts-advisories/al26-026-critical-vulnerabilities-impacting-php-cve-2026-109618-cve-2026-109619" target="_blank" rel="noopener noreferrer" className={sourceLink}>Cyber Centre alert</a>{" "}
                        of 21 October, updated on 23 October, reported a public proof of concept and no active
                        exploitation identified at that time. Neither observation rules out successful attacks
                        elsewhere, and we haven&apos;t verified a worldwide count of compromised websites.
                    </BlogText>
                    <BlogList
                        items={[
                            "Find out which PHP version your server runs. Your host's control panel shows it, and so does Tools, Site Health, Info in WordPress.",
                            "If it's below the fixed release for its branch, ask your host to update it, or update it yourself if you run the server.",
                            "On PHP 8.1 or older, the PHP project no longer ships updates. PHP says some distributions provide backported fixes; otherwise, move to a supported version.",
                            "A firewall rule from your host or CDN reduces exposure while you wait, but it doesn't replace the update. Vercel's bulletin says the same about its own rules.",
                        ]}
                    />
                    <BlogText>
                        PHP has shipped two more rounds of security fixes since: <a href="https://patchstack.com/articles/php-november-2026-security-release-wordpress/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">18 flaws on 19 November</a> and <a href="https://www.php.net/archive/2026.php" target="_blank" rel="noopener noreferrer" className="text-cognac underline">15 on 17 December</a>. The December versions are 8.2.37, 8.3.38, 8.4.29, 8.5.14 and 8.6.1. Patchstack checked the five critical ones from December and found that <a href="https://patchstack.com/articles/php-8-6-1-security-release-15-vulnerabilities-default-wordpress-sites-not-exposed/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">a standard WordPress setup isn&apos;t exposed</a> to any of them. Your host should still install them.
                    </BlogText>

                    <BlogText>
                        A site that doesn&apos;t run PHP, such as a Next.js site on Vercel, isn&apos;t exposed to these two
                        flaws.{" "}
                        <a href="https://vercel.com/kb/bulletin/php2shell-security-bulletin" target="_blank" rel="noopener noreferrer" className={sourceLink}>Vercel&apos;s bulletin</a>{" "}
                        limits its PHP2Shell guidance to PHP functions and PHP backends behind Vercel.
                    </BlogText>
                    <BlogText>
                        That isn&apos;t the
                        same as being safe. A headless setup that keeps WordPress as its backend still runs PHP there,
                        and the Next.js flaw described in the next section needed patching too. Whatever the stack, someone has to be
                        watching for advisories like this one and acting on them.
                    </BlogText>


                    <BlogHeader id="short-answer">Is WordPress less secure than a custom-coded site?</BlogHeader>
                    <BlogText>
                        Not by itself. Any software gets flaws, and what protects you is how fast the fix reaches your site. WordPress sites carry more risk when they run many plugins from different authors, because someone has to watch each one. A custom site has its own list of parts to watch.
                    </BlogText>
                    <BlogText>
                        We build on both, and ours needed an urgent fix in the same month. On 25 August 2026 <a href="https://nextjs.org/blog/august-2026-security-release" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Next.js announced</a> a flaw in its image tool, scored 9.5, that affected this website. The announcement named the exact fixed versions, an automatic check flagged the problem, and one command installed the fix across the projects we maintain, live stores first.
                    </BlogText>
                    <BlogText>
                        Four questions tell you how exposed any site is, whatever it&apos;s built with:
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Does the warning name the exact version you run?</li>
                        <li>Can a vulnerability database list it?</li>
                        <li>Will your normal update deliver the fix, or does someone have to upload it by hand?</li>
                        <li>Can you confirm afterwards that the fix is in?</li>
                    </ul>
                    <BlogText>
                        Our <Link href="/blog/wordpress-vs-nextjs#security" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">WordPress and Next.js comparison</Link> covers repairs and recovery in more detail, <Link href="/blog/cloudflare-emdash-wordpress-replacement" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">the EmDash review</Link> looks at Cloudflare&apos;s attempt to fence plugins off, and <Link href="/blog/wordpress-ai-security-risk-2026" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">the AI plugin guide</Link> covers plugins that connect to AI tools.
                    </BlogText>

                    <BlogHeader id="ask-provider">What to ask a provider about their patch process</BlogHeader>
                    <BlogText>
                        A response-time promise is worth very little, because the hard part is finding out at all. Ask
                        about the sequence instead.
                    </BlogText>
                    <BlogList
                        items={[
                            "How would you find out a dependency in my site had a critical vulnerability? Name the mechanism, not the intention.",
                            "Which of my dependencies are covered by automated advisories, and which are not? Paid plugins and closed-source add-ons are the usual blind spot.",
                            "What did you patch most recently, and how long did it take from advisory to deploy?",
                            "If a fix requires a manual upgrade rather than an automatic one, who does it and when?",
                            "How do you verify a patch actually landed in production rather than assuming it did?",
                        ]}
                    />

                    <BlogQuote>
                        Ask what someone patched last month, not how fast they promise to patch next time.
                    </BlogQuote>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <h2 className="mb-3 font-serif text-3xl">Not sure what your site is running?</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            If you&apos;d like someone to check your plugins and take over updates, our{" "}
                            <Link href="/services/wordpress" className="font-semibold text-orange-300 underline underline-offset-4">
                                WordPress development services
                            </Link>{" "}
                            cover repairs and ongoing care, and the written quote names who handles updates, backups and
                            security patches. Our{" "}
                            <Link href="/free-audit" className="font-semibold text-orange-300 underline underline-offset-4">
                                free technical audit
                            </Link>{" "}
                            scans a URL and reports what it finds, with no signup.
                        </p>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            It is not a vulnerability scan and it
                            will not tell you which plugin editions you run, so if security is the question, the honest
                            next step is a look at the actual install rather than a score.
                        </p>
                        <CalModalButton className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
                            Book a 15-minute review <ArrowRight className="h-4 w-4" />
                        </CalModalButton>
                    </section>

                    <BlogFaq faqs={postFAQs} />

                    <BlogText>
                        Related reading:{" "}
                        <Link href="/blog/wordpress-ai-security-risk-2026" className={inlineLink}>
                            WordPress AI plugin security advisories
                        </Link>{" "}
                        applies the same dated, evidence-led method to AI Engine and MCP, and{" "}
                        <Link href="/blog/wordpress-vs-nextjs" className={inlineLink}>
                            WordPress compared with Next.js
                        </Link>{" "}
                        sets out the wider trade-off without treating either as a security guarantee.
                    </BlogText>

                    <TopicUpLink postId={postId} />

                    <RelatedPosts currentPostId={postId} />
                </article>
            </main>
        </>
    );
}
