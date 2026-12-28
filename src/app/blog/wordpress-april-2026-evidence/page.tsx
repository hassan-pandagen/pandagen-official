import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AlertTriangle, CalendarDays, MessageSquareText, ShieldAlert } from "@/components/ui/EditorialIcons";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogList, BlogQuote, BlogText, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const QuoteModalButton = dynamicImport(() => import("@/components/ui/QuoteModalButton"));

const postId = "wordpress-april-2026-evidence";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "WordPress Plugin Supply-Chain Attacks: How to Check Your Site";
const description =
    "Plugin supply-chain attacks reached WordPress sites through normal updates in 2026. A 15-minute check, what to do with what you find, and an update policy.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    keywords: [
        "WordPress plugin supply chain attack",
        "how to check WordPress site for compromise",
        "WordPress April 2026",
        "Smart Slider 3 Pro compromise",
        "EssentialPlugin compromise",
        "WooCommerce plugin fatigue",
        "WordPress supply chain security",
        "Smart Slider 3 Pro 3.5.1.35",
        "WordPress plugin backdoor 2026",
        "should I migrate off WordPress 2026",
        "WordPress plugin update risk",
    ],
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-04-23",
        modifiedTime: "2026-12-01",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/wordpress-april-2026-evidence")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "Patchstack Smart Slider 3 Pro analysis", url: "https://patchstack.com/articles/critical-supply-chain-compromise-in-smart-slider-3-pro-full-malware-analysis/", checked: "December 1, 2026" },
    { name: "Nextend Smart Slider 3 Pro advisory", url: "https://smartslider.helpscoutdocs.com/article/2144-wordpress-security-advisory-smart-slider-3-pro-3-5-1-35-compromise", checked: "December 1, 2026" },
    { name: "Patchstack EssentialPlugin analysis", url: "https://patchstack.com/articles/critical-supply-chain-compromise-on-20-plugins-by-essentialplugin/", checked: "December 1, 2026" },
    { name: "WordPress.org: Protect The Shire", url: "https://wordpress.org/news/2026/06/pts/", checked: "December 1, 2026" },
    { name: "Wordfence ShapedPlugin advisory", url: "https://www.wordfence.com/blog/2026/06/psa-supply-chain-compromise-targets-shapedplugin-backdoored-pro-plugins-distributed-via-official-channels/", checked: "December 1, 2026" },
    { name: "WordPress.org automated security review", url: "https://developer.wordpress.org/plugins/wordpress-org/automated-security-review/", checked: "December 1, 2026" },
    { name: "TeamUpdraft security incident statement", url: "https://teamupdraft.com/blog/security-incident-october-2026/", checked: "December 1, 2026" },
    { name: "Patchstack UpdraftCentral key compromise", url: "https://patchstack.com/articles/updraftcentral-key-compromise-wordpress-backdoors/", checked: "December 1, 2026" },
    { name: "Wordfence WP connect advisory", url: "https://www.wordfence.com/blog/2026/11/supply-chain-compromise-backdoors-six-wp-connect-plugins-blocked-by-wordpress-orgs-release-hold/", checked: "December 1, 2026" },
    { name: "Patchstack OptinMonster, TrustPulse and PushEngage CDN analysis", url: "https://patchstack.com/articles/supply-chain-attack-on-optinmonster-trustpulse-and-pushengage-tampered-cdn-scripts-auto-creating-rogue-admins/", checked: "December 1, 2026" },
    { name: "Wordfence ARVE backdoor advisory", url: "https://www.wordfence.com/blog/2026/07/wordfence-prism-detected-backdoored-wordpress-plugin-within-two-hours-of-it-being-introduced/", checked: "December 1, 2026" },
    { name: "Wordfence BdThemes supply-chain advisory", url: "https://www.wordfence.com/blog/2026/08/psa-supply-chain-compromise-in-bdthemes-ecosystem-via-poisoned-api-response/", checked: "December 1, 2026" },
    { name: "Rank Math PRO 3.0.123 security incident", url: "https://www.rankmath.com/kb/pro-3-0-123-security-incident/", checked: "December 1, 2026" },
    { name: "Patchstack Rank Math SEO PRO 3.0.123 entry", url: "https://patchstack.com/database/wordpress/plugin/seo-by-rank-math-pro/vulnerability/wordpress-rank-math-seo-pro-plugin-3-0-123-unauthenticated-embedded-malicious-code-vulnerability", checked: "December 1, 2026" },
    { name: "WordPress.org closure of Countdown Timer Ultimate (EssentialPlugin)", url: "https://wordpress.org/plugins/countdown-timer-ultimate/", checked: "December 1, 2026" },
    { name: "WordPress.org closure of Quick Page/Post Redirect", url: "https://wordpress.org/plugins/quick-pagepost-redirect-plugin/", checked: "December 1, 2026" },
    { name: "Patchstack Quick Page/Post Redirect entry", url: "https://patchstack.com/database/wordpress/plugin/quick-pagepost-redirect-plugin/vulnerability/wordpress-quick-page-post-redirect-plugin-plugin-5-2-1-5-2-3-backdoor-vulnerability", checked: "December 1, 2026" },
    { name: "WP-CLI: wp core verify-checksums", url: "https://developer.wordpress.org/cli/commands/core/verify-checksums/", checked: "December 1, 2026" },
    { name: "WP-CLI: wp plugin verify-checksums", url: "https://developer.wordpress.org/cli/commands/plugin/verify-checksums/", checked: "December 1, 2026" },
    { name: "WordPress.org plugin and theme auto-updates", url: "https://wordpress.org/documentation/article/plugins-themes-auto-updates/", checked: "December 1, 2026" },
    { name: "WordPress hardening guide", url: "https://developer.wordpress.org/advanced-administration/security/hardening/", checked: "December 1, 2026" },
    { name: "WordPress 7.0 release record", url: "https://wordpress.org/news/2026/05/armstrong/", checked: "December 1, 2026" },
    { name: "WordPress 7.1.5 security release", url: "https://wordpress.org/news/2026/11/wordpress-7-1-5-release/", checked: "December 1, 2026" },
    { name: "WooCommerce core team lead feedback thread", url: "https://www.reddit.com/r/woocommerce/comments/1sqom3t/i_am_a_woocommerce_core_team_lead_advocating_for/", checked: "July 24, 2026" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            image: ogImageUrlForPath("/blog/wordpress-april-2026-evidence"),
            description,
            datePublished: "2026-04-23",
            dateModified: "2026-12-01",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                knowsAbout: ["WordPress", "Website migration", "Technical SEO", "Web performance", "Next.js"],
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "WordPress evidence",
            inLanguage: "en-US",
            wordCount: 4880,
            timeRequired: "PT13M",
            about: [
                { "@type": "Thing", name: "WordPress", sameAs: ["https://wordpress.org/", "https://en.wikipedia.org/wiki/WordPress"] },
                { "@type": "Thing", name: "WooCommerce", sameAs: ["https://woocommerce.com/", "https://en.wikipedia.org/wiki/WooCommerce"] },
                { "@type": "Thing", name: "Supply chain attack", sameAs: ["https://en.wikipedia.org/wiki/Supply_chain_attack"] },
                { "@type": "Thing", name: "Computer security", sameAs: ["https://en.wikipedia.org/wiki/Computer_security"] },
            ],
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: sources.map((source) => ({ "@type": "CreativeWork", name: source.name, url: source.url })),
        },
        {
            "@type": "WebPage",
            "@id": `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            datePublished: "2026-04-23",
            dateModified: "2026-12-01",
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

export default function WordPressAprilEvidencePage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "WordPress April 2026")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Dated evidence review</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            WordPress Plugin Supply-Chain Attacks: <span className="italic text-cognac">How to Check Your Site</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            To check a WordPress site for a plugin supply-chain attack, compare your plugins and update
                            history with the published advisories, look for administrators nobody can name, and run a
                            file integrity check. In April 2026, compromised Smart Slider 3 Pro and EssentialPlugin
                            releases reached sites through normal updates, so updating alone doesn&apos;t prove a site is
                            clean.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Every source checked December 1, 2026, except the Reddit thread (July 24, 2026). Each
                            source and its check date is listed under Primary sources.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="wordpress-april-2026-evidence" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="wordpress-april-2026-evidence" published="2026-04-23" readTime="13 min read" linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/" />

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">What the record shows</h2>
                        <BlogList
                            items={[
                                "April 7: Smart Slider 3 Pro version 3.5.1.35 was distributed from compromised update infrastructure for an approximately six-hour window, according to Patchstack's analysis.",
                                "April 5 to 7: malicious code in plugins from EssentialPlugin was activated, and the WordPress Plugin Review team responded, according to Patchstack's vendor-wide analysis.",
                                "April 20: a person identifying themselves as a WooCommerce core team lead asked for actionable public feedback and summarized recurring themes they had observed.",
                                "WordPress 7.0 subsequently shipped on May 20, 2026, so the April snapshot should not be presented as the current release state.",
                            ]}
                        />
                    </section>

                    <InsightBox variant="info" label="Every claim here opens its own record">
                        This page records nine plugin supply-chain incidents from 2026 and one public request for
                        feedback. Each statement about a named company links to its record where it is made. Where we
                        say Patchstack or Wordfence reported something, the link goes to that analysis; where a vendor
                        published its own advisory, its wording governs. If a link and this page disagree, the source
                        is right and we want to know.
                    </InsightBox>

                    <InsightBox variant="info" label="How to weigh these three sources">
                        These records do not carry equal weight, so read each one for what it can actually support.
                        Patchstack is security research. A vendor advisory is a first-party statement about that
                        vendor&apos;s own product. A Reddit post is a public statement and a discussion, not an official
                        WooCommerce roadmap and not a representative merchant study. Where a date, a version or a scope
                        matters to your decision, take it from the source itself rather than from a summary.
                    </InsightBox>

                    <div className="my-8 grid gap-4 sm:grid-cols-3">
                        {[
                            { icon: ShieldAlert, title: "Smart Slider", body: "A compromised commercial update channel and a specific affected version." },
                            { icon: AlertTriangle, title: "EssentialPlugin", body: "A vendor acquisition followed by malicious code across multiple plugins." },
                            { icon: MessageSquareText, title: "Woo feedback", body: "Observed themes and an invitation to make public feedback actionable." },
                        ].map(({ icon: Icon, title: cardTitle, body }) => (
                            <div key={cardTitle} className="rounded-xl border border-stone-200 bg-stone-50 p-5">
                                <Icon className="mb-3 h-11 w-11 text-cognac" />
                                <h3 className="mb-2 font-bold text-charcoal">{cardTitle}</h3>
                                <p className="text-sm leading-relaxed text-stone-600">{body}</p>
                            </div>
                        ))}
                    </div>

                    <BlogHeader id="fifteen-minute-check">The 15-minute check</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            You can run a first pass from the WordPress dashboard and your host&apos;s control panel
                            without touching code. It looks for the common signs of a compromise, which security teams
                            call indicators of compromise. It finds common signs, not every compromise: a careful
                            attacker hides from simple checks, so a clean result means nothing obvious turned up, not
                            that the site is safe.
                        </BlogText>
                    </div>
                    <ol className="my-6 list-decimal space-y-3 pl-6 text-lg leading-relaxed text-stone-700">
                        <li>
                            <strong>List your plugins.</strong> Open Plugins and note each one, and whether it came from
                            WordPress.org or was bought from a vendor&apos;s own site. Compare the names and versions with
                            the advisories on this page: Smart Slider 3 Pro 3.5.1.35, the EssentialPlugin plugins and
                            the incidents in the table below.
                        </li>
                        <li>
                            <strong>Check your administrators.</strong> Open Users and filter by Administrator. An admin
                            account you can&apos;t put a name to is the clearest warning sign there is.
                        </li>
                        <li>
                            <strong>Check when plugins updated.</strong> WordPress emails the site owner after automatic
                            updates, and many hosts keep an activity log. Compare those dates with the dates in each
                            advisory.
                        </li>
                        <li>
                            <strong>Look at recent files.</strong> In your host&apos;s file manager, sort <code>wp-content/uploads</code> by date modified. Uploads should hold images and documents,
                            so a recent <code>.php</code> file there needs an explanation.
                        </li>
                        <li>
                            <strong>Ask for a file integrity check.</strong> Your host or developer can run two WP-CLI
                            commands:{" "}
                            <a href="https://developer.wordpress.org/cli/commands/core/verify-checksums/" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">wp core verify-checksums</a>{" "}
                            compares your WordPress core files with WordPress.org&apos;s checksums, and{" "}
                            <a href="https://developer.wordpress.org/cli/commands/plugin/verify-checksums/" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">wp plugin verify-checksums --all</a>{" "}
                            does the same for plugins. Both compare against WordPress.org&apos;s copies, so a plugin
                            bought from a vendor&apos;s own site has nothing to be checked against there.
                        </li>
                        <li>
                            <strong>Stop if anything turns up.</strong> Don&apos;t start deleting. Use the table below to
                            decide the next step.
                        </li>
                    </ol>

                    <BlogHeader id="triage">What to do with what you find</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Match what you found to a row below. A bad version in your update history means the site was
                            exposed, not that it was compromised. An unknown administrator, changed core files or
                            unexplained code in uploads mean you should treat it as a security incident. Finding nothing
                            is good news, but it isn&apos;t proof.
                        </BlogText>
                    </div>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: What to do with what you find">
                        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">What you found</th><th className="p-4">What it may mean</th><th className="p-4">Next step</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">An affected version in your update history, nothing else</th><td className="p-4">The site was exposed; it may or may not have been compromised</td><td className="p-4">Follow the vendor&apos;s advisory, run every check above and keep your logs</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">An administrator nobody can name</th><td className="p-4">Likely compromise</td><td className="p-4">Treat it as an incident. Don&apos;t just delete the account; get help (see below)</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Core files that fail the checksum check</th><td className="p-4">Files changed since WordPress.org released them</td><td className="p-4">Keep a copy for evidence, then get help before reinstalling</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Recent PHP files in uploads, or files you can&apos;t explain</th><td className="p-4">Possible dropped code, such as a webshell</td><td className="p-4">Treat it as an incident and get help</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Nothing found</th><td className="p-4">No common signs</td><td className="p-4">Update, keep backups, and repeat the check each quarter</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        If you suspect a compromise, start with your host’s security team or an incident response specialist. Once they’ve confirmed the site is clean, we can help you plan repairs or a rebuild. Wordfence, for example, says{" "}
                        <a href="https://www.wordfence.com/blog/2026/06/psa-supply-chain-compromise-targets-shapedplugin-backdoored-pro-plugins-distributed-via-official-channels/" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">it offers malware removal to its Care and Response customers</a>.
                        We don&apos;t endorse any provider.
                    </BlogText>

                    <BlogHeader id="event-one">Record one: Smart Slider 3 Pro</BlogHeader>
                    <BlogText>
                        <a href="https://patchstack.com/articles/critical-supply-chain-compromise-in-smart-slider-3-pro-full-malware-analysis/" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Patchstack&apos;s published analysis</a> reports that an unauthorized party
                        accessed Nextend&apos;s update infrastructure and
                        distributed Smart Slider 3 Pro version 3.5.1.35 on April 7, 2026. That analysis describes a
                        fully attacker-authored remote-access toolkit in that release and says the affected build was
                        available for approximately six hours. It identifies 3.5.1.36 as the clean release.
                    </BlogText>
                    <BlogText>
                        The scope matters. Patchstack says the commercial Pro release was affected and the free
                        WordPress.org edition was not. It also says installing the malicious build, even briefly,
                        requires compromise response rather than treating an ordinary update as sufficient cleanup.
                        Site owners should follow{" "}
                        <a href="https://smartslider.helpscoutdocs.com/article/2144-wordpress-security-advisory-smart-slider-3-pro-3-5-1-35-compromise" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Nextend&apos;s own security advisory</a>, because the vendor is the authority on what it shipped and what cleanup it requires, and
                        use qualified incident response for material systems.
                    </BlogText>

                    <BlogHeader id="smart-slider-response">What a Smart Slider owner should verify</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Check whether 3.5.1.35 was ever installed, and check that first. The reported six-hour window doesn&apos;t tell you how many sites installed it. Check update history, logs and indicators of compromise; don&apos;t assume your site was unaffected. Five checks follow, and Nextend&apos;s own advisory is the authority on what cleanup its release requires.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Whether version 3.5.1.35 was ever installed, not just which version is active today",
                            "The vendor's latest cleanup and indicators-of-compromise guidance",
                            "Administrator users, files, scheduled tasks, database changes and outbound activity",
                            "Backup provenance and whether restoration would reintroduce the affected build",
                            "Notification, insurer, contractual and regulatory duties appropriate to the incident",
                        ]}
                    />

                    <BlogQuote>
                        Two incidents and one feedback thread are useful operating evidence. They do not prove every WordPress site is compromised.
                    </BlogQuote>

                    <BlogHeader id="event-two">Record two: EssentialPlugin</BlogHeader>
                    <BlogText>
                        <a href="https://patchstack.com/articles/critical-supply-chain-compromise-on-20-plugins-by-essentialplugin/" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Patchstack&apos;s analysis of the EssentialPlugin portfolio</a> reports that the
                        vendor changed hands in 2025 and that the new owner introduced
                        malicious code across more than 20 plugins. That analysis says the backdoor was activated on
                        April 5, 2026. On April 7, the WordPress Plugin Review team confirmed the attack, closed the
                        affected directory listings and pushed a forced security update intended to remove the backdoor
                        and warn administrators.
                    </BlogText>
                    <BlogText>
                        This record highlights ownership and distribution risk in a particular vendor portfolio. It
                        does not prove that acquisition makes every plugin malicious or that all WordPress update
                        channels lack review. A useful control is to monitor ownership and maintainer changes, reduce
                        unused dependencies, verify release provenance and keep an incident plan for trusted updates
                        that later prove hostile.
                    </BlogText>

                    <BlogHeader id="supply-chain">What the two incidents establish</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Both incidents arrived through an update channel rather than through anything a site owner did wrong, which is the part worth generalising. A maintained plugin on a current version was the attack path in each case. What that supports, and what it does not, are set out below and immediately afterwards.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "A trusted software update can be an initial-access path.",
                            "Your current version may not show whether a malicious release was installed earlier.",
                            "A web application firewall is defense in depth, not proof that installed malware is absent.",
                            "Dependency inventory, update records, protected backups and response ownership are operational requirements.",
                            "Risk must be evaluated by affected product, version, distribution path and site evidence.",
                        ]}
                    />
                    <InsightBox variant="info" label="What they do not establish">
                        These incidents do not establish a platform-wide compromise rate, a universal plugin count,
                        a custom-software security guarantee or a requirement to migrate. Next.js and other custom stacks
                        also depend on packages, build systems, hosting and service providers.
                    </InsightBox>
                    <BlogText>
                        It is worth being precise about what does differ, because &ldquo;custom is more secure&rdquo; is the wrong summary. Both incidents above share a shape: a
                        third party controlled an update channel that could place code on a live site without anyone at
                        that business choosing to accept it. On a stack where dependencies are pinned in a lockfile, new
                        code arrives only when someone runs a deploy, which means there is a moment where a human could
                        look. That is a different distribution of control, not an absence of risk.
                    </BlogText>
                    <BlogText>
                        The risk does not go to zero, and pretending otherwise would be the same mistake in the opposite
                        direction. Package registries have had their own compromises, a build pipeline is itself a
                        dependency, and a pinned version nobody ever reviews is just an old vulnerability with better
                        paperwork. The honest version is that one model puts the update decision with the vendor by
                        default and the other puts it with you, and whichever you are on, the controls that matter are
                        the same: know what you depend on, know who maintains it, and be able to tell what changed.
                    </BlogText>
                    <BlogText>
                        A separate 2026 advisory covering an AI plugin is written up in{" "}
                        <Link href="/blog/wordpress-ai-security-risk-2026" className="text-cognac hover:underline">our review of WordPress AI plugin security</Link>,
                        and the dependency-count question is examined with measurements in{" "}
                        <Link href="/blog/how-to-fix-slow-wordpress" className="text-cognac hover:underline">the plugin audit guide</Link>.
                    </BlogText>

                    <BlogHeader id="already-updated">&ldquo;I already updated the plugin&rdquo; is not the same as &ldquo;I am clean&rdquo;</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Updating a plugin after an attack fixes the code, not what the code already did. When a
                            malicious release is discovered, the fix is a corrected version of the plugin. <strong>It doesn&apos;t undo anything the bad version did while it was running.</strong> If a compromised release ran on your site, whatever it set up survives the update.
                        </BlogText>
                        <BlogText>
                            That could be an added administrator, a file dropped outside the plugin directory, a
                            scheduled task or a modified core file. None of it lives in the plugin that just got
                            replaced.
                        </BlogText>
                        <BlogText>
                            So the update is necessary and it is not evidence. The question a site owner actually
                            needs answered is whether a malicious version ever ran on their install, and that is
                            answered from the site, not from the version number now showing in the dashboard.
                        </BlogText>
                        <BlogList
                            items={[
                                "Compare the update history against the dates in the disclosure. If the site pulled that plugin during the affected window, treat it as exposed until checked rather than patched.",
                                "List every administrator account and when it was created. An account you cannot attribute to a person is the single clearest indicator, and it is the first thing these attacks add.",
                                "Look for files with recent modification times outside the plugin's own directory, particularly in uploads, and for core files whose checksums no longer match the release.",
                                "Check scheduled tasks and any code that re-adds users or re-writes files, since persistence is usually what makes a cleanup fail the second time.",
                                "Review logs for the window rather than for today. The interesting activity is around the compromise, not around the moment you started looking.",
                            ]}
                        />
                        <InsightBox variant="warning">
                            If any of those turn up something, <strong>treat it as a security incident, not a plugin problem.</strong> Confirmed persistence is not reliably
                            fixed by deleting what you found, because you are working from the indicators you happened
                            to notice. Restoring from a backup taken before the affected window, or going to a specialist
                            security firm or your host’s security team, is the appropriate response. Before starting a rebuild, confirm the source is clean. <strong>Migrating a compromised site can carry the compromise across.</strong>
                        </InsightBox>
                    </div>

                    <BlogHeader id="after-april">After April: what else has happened</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Supply-chain attacks on WordPress plugins didn&apos;t stop in April. We found nine documented
                            incidents between April and November 2026, each recorded by a primary source: the
                            vendor&apos;s own advisory, Patchstack, Wordfence or WordPress.org. Six of the nine didn&apos;t
                            come through a WordPress.org plugin update. They came through vendor update channels, a sale
                            to a new owner, a tampered CDN, a poisoned data feed and stolen vendor access.
                        </BlogText>
                    </div>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: After April: what else has happened">
                        <table className="w-full min-w-[960px] border-collapse text-left text-sm">
                            <caption className="p-4 text-left text-sm text-stone-500">
                                Nine documented incidents, checked December 1, 2026. One more plugin closure, whose
                                cause no source explains, is noted below the table. Newer incidents may exist; check
                                Patchstack and the vendor&apos;s advisory before acting.
                            </caption>
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Date</th><th className="p-4">Plugin or vendor</th><th className="p-4">What happened</th><th className="p-4">Affected versions</th><th className="p-4">Source</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 align-top text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">April 7, 2026</th><td className="p-4 font-bold">Smart Slider 3 Pro (Nextend)</td><td className="p-4">Attackers released a malicious Pro update. Patchstack found hidden administrator accounts, backdoor files and remote command execution.</td><td className="p-4">3.5.1.35. Clean: 3.5.1.36. The free edition wasn&apos;t affected.</td><td className="p-4"><a href="https://smartslider.helpscoutdocs.com/article/2144-wordpress-security-advisory-smart-slider-3-pro-3-5-1-35-compromise" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Nextend</a>, <a href="https://patchstack.com/articles/critical-supply-chain-compromise-in-smart-slider-3-pro-full-malware-analysis/" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Patchstack</a></td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">April 5 to 7, 2026</th><td className="p-4 font-bold">EssentialPlugin (20+ plugins)</td><td className="p-4">The plugins were sold to a new owner in 2025. A backdoor planted months earlier was switched on April 5 and could fetch and run code from a remote server. WordPress.org closed the plugins on April 7.</td><td className="p-4">No version numbers published. Removed by a forced update.</td><td className="p-4"><a href="https://patchstack.com/articles/critical-supply-chain-compromise-on-20-plugins-by-essentialplugin/" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Patchstack</a>, <a href="https://wordpress.org/plugins/countdown-timer-ultimate/" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">WordPress.org</a></td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">May 18 to June 16, 2026</th><td className="p-4 font-bold">ShapedPlugin Pro plugins</td><td className="p-4">Attackers got into the vendor&apos;s build and release pipeline and put a backdoor into Pro releases sent through its own licensed update channel (CVE-2026-10735). The backdoor hid a fake plugin, stole logins and two-factor secrets, and gave remote file and database access. The free WordPress.org plugins weren&apos;t affected.</td><td className="p-4">Product Slider Pro before 3.5.4 and Smart Post Show Pro before 4.0.2 (both patched). Real Testimonials Pro 3.2.5 and earlier: Wordfence&apos;s record lists no patch.</td><td className="p-4"><a href="https://www.wordfence.com/blog/2026/06/psa-supply-chain-compromise-targets-shapedplugin-backdoored-pro-plugins-distributed-via-official-channels/" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Wordfence</a></td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">June 12 to 14, 2026</th><td className="p-4 font-bold">OptinMonster, TrustPulse and PushEngage</td><td className="p-4">Scripts on the vendor&apos;s CDN were tampered with. When an administrator loaded one, it created hidden administrator accounts and uploaded a backdoor plugin.</td><td className="p-4">None. Patchstack: &ldquo;No update was pushed to the plugins themselves.&rdquo;</td><td className="p-4"><a href="https://patchstack.com/articles/supply-chain-attack-on-optinmonster-trustpulse-and-pushengage-tampered-cdn-scripts-auto-creating-rogue-admins/" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Patchstack</a></td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">July 28, 2026</th><td className="p-4 font-bold">Advanced Responsive Video Embedder (ARVE)</td><td className="p-4">A backdoor was added to the plugin, which Wordfence says was likely done through the developer&apos;s account, and Wordfence caught it within two hours. A hardcoded token let anyone log in as an administrator, and the site address and admin name were sent to an outside server. WordPress.org closed the plugin and confirmed the release hadn&apos;t yet been distributed.</td><td className="p-4">10.8.7 and 10.8.8. Patched version listed: 10.9.0.</td><td className="p-4"><a href="https://www.wordfence.com/blog/2026/07/wordfence-prism-detected-backdoored-wordpress-plugin-within-two-hours-of-it-being-introduced/" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Wordfence</a></td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">August 6 to 8, 2026</th><td className="p-4 font-bold">BdThemes plugins, including Element Pack and Prime Slider</td><td className="p-4">Attackers got write access to the vendor&apos;s storage and replaced the feed that fills the plugins&apos; admin banners. A display bug let the feed run a script in an administrator&apos;s browser, which created administrator accounts, uploaded a webshell plugin and added hidden backdoors. No plugin file changed. WordPress.org closed the plugins on August 7.</td><td className="p-4">Seven plugins, various versions; no update was needed to be hit. The display bug (CVE-2026-92991) is listed as patched.</td><td className="p-4"><a href="https://www.wordfence.com/blog/2026/08/psa-supply-chain-compromise-in-bdthemes-ecosystem-via-poisoned-api-response/" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Wordfence</a></td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">October 15 to 16, 2026</th><td className="p-4 font-bold">Rank Math SEO PRO</td><td className="p-4">Malicious files were served from Rank Math&apos;s own download channel between 20:02 UTC on October 15 and 07:12 UTC on October 16. Rank Math: &ldquo;The malware can recreate its hidden backdoor whenever someone visits the website.&rdquo;</td><td className="p-4">3.0.123. Clean: 3.0.124. The free WordPress.org plugin wasn&apos;t affected.</td><td className="p-4"><a href="https://www.rankmath.com/kb/pro-3-0-123-security-incident/" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Rank Math</a>, <a href="https://patchstack.com/database/wordpress/plugin/seo-by-rank-math-pro/vulnerability/wordpress-rank-math-seo-pro-plugin-3-0-123-unauthenticated-embedded-malicious-code-vulnerability" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Patchstack</a></td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">October 16 to 19, 2026</th><td className="p-4 font-bold">UpdraftCentral (TeamUpdraft)</td><td className="p-4">An attacker took over an administrator account on teamupdraft.com and copied the customer database. Patchstack then saw stolen UpdraftCentral keys used to install backdoor plugins on connected sites.</td><td className="p-4">No plugin flaw. TeamUpdraft: &ldquo;The UpdraftPlus plugin itself and its downloads were not affected.&rdquo; The fix is to delete or revoke your UpdraftCentral keys.</td><td className="p-4"><a href="https://teamupdraft.com/blog/security-incident-october-2026/" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">TeamUpdraft</a>, <a href="https://patchstack.com/articles/updraftcentral-key-compromise-wordpress-backdoors/" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Patchstack</a></td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">November 22, 2026</th><td className="p-4 font-bold">Six WP connect plugins, including Air WP Sync</td><td className="p-4">A compromised developer account was used to push a remote-control backdoor. WordPress.org&apos;s release hold stopped it, and all six plugins were closed that evening.</td><td className="p-4">The backdoored versions were never released to sites.</td><td className="p-4"><a href="https://www.wordfence.com/blog/2026/11/supply-chain-compromise-backdoors-six-wp-connect-plugins-blocked-by-wordpress-orgs-release-hold/" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Wordfence</a></td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        The incidents share three routes in. Five came through a channel outside WordPress.org: a
                        vendor&apos;s own update server or download site, its CDN, or a data feed its plugins read. One came through a sale to a new
                        owner. Three came from stolen access: a vendor&apos;s customer keys, a developer&apos;s
                        account, and, Wordfence believes, the ARVE developer&apos;s account. Wordfence also links the
                        server used in the BdThemes attack to the group behind the ARVE and OptinMonster attacks. WordPress.org added{" "}
                        <a href="https://wordpress.org/news/2026/06/pts/" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">a release hold of up to 24 hours</a> on June 5
                        and an <a href="https://developer.wordpress.org/plugins/wordpress-org/automated-security-review/" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">automated security review</a>{" "}
                        on September 9. Those checks kept the ARVE and WP connect releases from going out to sites, but
                        they only cover releases sent through WordPress.org, not a vendor&apos;s own server or CDN.
                    </BlogText>
                    <BlogText>
                        For the 15-minute check, the plugin list and version comparison catch the Smart Slider,
                        EssentialPlugin, ARVE and Rank Math PRO cases. In the CDN, data-feed and stolen-key cases the plugin
                        itself was clean, so versions show nothing; an administrator nobody can name, or a plugin you didn&apos;t
                        install, is what shows it. WordPress.org also closed Quick Page/Post Redirect on April 14, 2026
                        for a security issue, and Patchstack lists versions 5.2.1 to 5.2.3 as containing a backdoor,
                        fixed in 5.2.4. Neither source says when or how the backdoor got in, so it isn&apos;t in the
                        table.
                    </BlogText>

                    <BlogHeader id="plugin-checklist">A plugin risk checklist</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Each plugin is code someone else can change on your site, so review them the way you&apos;d
                            review any supplier. Six questions cover most of the risk: who maintains it, whether it has
                            changed hands, where you got it, whether you still use it, who can install plugins, and
                            whether it has open vulnerabilities.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Is it still maintained? Check the last update date on its WordPress.org page or the vendor's changelog. An abandoned plugin gets no security fixes.",
                            "Has it changed hands? EssentialPlugin was sold in 2025 and the backdoor was switched on in April 2026, months later. A new author name, a rebrand or a sudden change in the changelog is worth a look.",
                            "Where did it come from? Use WordPress.org or the vendor's own site. Never install nulled plugins, the pirated copies of paid plugins passed around for free.",
                            "Do you still use it? Delete plugins you don't use. A deactivated plugin's files still sit on your server.",
                            "Who can install plugins? Apply least privilege: keep administrator accounts to the people who need them, and turn on two-factor authentication for each one.",
                            "Does it have an open CVE? Check the plugin against a public vulnerability database before you install it and at each quarterly review.",
                        ]}
                    />
                    <BlogText>
                        WordPress&apos;s own{" "}
                        <a href="https://developer.wordpress.org/advanced-administration/security/hardening/" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">hardening guide</a>{" "}
                        says to keep plugins updated, avoid untrusted sources and use two-step authentication. For
                        the longer version, read our{" "}
                        <Link href="/blog/wordpress-plugin-security-2026" className="text-cognac hover:underline">WordPress plugin security guide</Link>.
                    </BlogText>

                    <BlogHeader id="update-policy">Should plugin auto-updates be on?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            For most small sites, yes, with backups you can restore.{" "}
                            <a href="https://wordpress.org/documentation/article/plugins-themes-auto-updates/" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">WordPress.org's own guide</a>{" "}
                            says to always update plugins to stay secure, and to make sure you can roll back before
                            turning auto-updates on. The catch is that a compromised release arrives as fast as a
                            fix does, which is what happened in April.
                        </BlogText>
                    </div>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Should plugin auto-updates be on?">
                        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Your site</th><th className="p-4">Our recommended approach</th><th className="p-4">Why</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">A small brochure site with few plugins</th><td className="p-4">Auto-updates on for WordPress.org plugins, daily backups, and read the update emails</td><td className="p-4">Quick fixes are worth more than the small chance of a bad release, and WordPress.org now holds and reviews each release first</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">A business-critical site: a store, bookings or members</th><td className="p-4">Staged updates on a delay: test on a staging site, then apply. Security releases go first</td><td className="p-4">A short wait gives advisories time to appear, and staging catches updates that break checkout</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Any site with paid plugins updated from the vendor</th><td className="p-4">The same staged approach, plus the vendor&apos;s security notices</td><td className="p-4">WordPress.org&apos;s hold and review don&apos;t cover vendor update channels</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        This table is our recommendation, not a WordPress.org rule, and we haven&apos;t set day counts on
                        purpose: the right delay depends on how much a broken update or a bad release would cost you.
                    </BlogText>

                    <BlogHeader id="host-waf">What a host or firewall covers</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            A host&apos;s security tools and a web application firewall (WAF) mainly filter attacks
                            coming into the site. A malicious update is different: your site fetches it itself, from a
                            source it trusts. So ask your host what it scans for, whether it would spot new code inside
                            a plugin, and whether you can restore a backup from before a given date.
                        </BlogText>
                    </div>

                    <BlogHeader id="event-three">The WooCommerce feedback thread</BlogHeader>
                    <BlogText>
                        On April 20, 2026,{" "}
                        <a href="https://www.reddit.com/r/woocommerce/comments/1sqom3t/i_am_a_woocommerce_core_team_lead_advocating_for/" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">a Reddit poster identifying as a WooCommerce core team lead</a>{" "}
                        asked for specific public feedback, writing in a personal capacity. They listed themes
                        they&apos;d seen: plugin fatigue, fear that updates break stores, and performance complaints.
                        It was a request for detail, not an official admission or a study.
                    </BlogText>
                    <BlogText>
                        If your store is slow, start with{" "}
                        <Link href="/blog/woocommerce-too-slow" className="text-cognac hover:underline">how to diagnose a slow WooCommerce store</Link>,
                        read{" "}
                        <Link href="/blog/what-is-headless-commerce" className="text-cognac hover:underline">what headless commerce actually involves</Link>, or see how our{" "}
                        <Link href="/services/woocommerce" className="text-cognac hover:underline">WooCommerce storefront service</Link>{" "}
                        scopes repair and replatforming side by side.
                    </BlogText>

                    <BlogHeader id="release-context">Post-April release context</BlogHeader>
                    <BlogText>
                        WordPress 7.0 shipped on <a href="https://wordpress.org/news/2026/05/armstrong/" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">May 20, 2026</a>. That matters because an article about April product
                        concerns should not imply that the platform stopped shipping. At our December 1 check, the
                        latest security release was{" "}
                        <a href="https://wordpress.org/news/2026/11/wordpress-7-1-5-release/" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">WordPress 7.1.5, released on November 18, 2026</a>.
                        Current platform decisions should use the live release record, current plugin advisories and
                        your actual site inventory, not a frozen crisis narrative.
                    </BlogText>

                    <BlogHeader id="decision">How to use this evidence in a platform decision</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            These records don&apos;t decide a platform. What they can do is tell you which questions to price, and the table below pairs each with the decision it should actually inform. Read the right-hand column first: it shows where a record turns into a budget line.
                        </BlogText>
                    </div>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: How to use this evidence in a platform decision">
                        <table className="w-full min-w-[960px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Question</th><th className="p-4">Evidence to collect</th><th className="p-4">Possible response</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">Was this site affected?</th><td className="p-4">Version and update history, configuration, logs and indicators</td><td className="p-4">Patch, investigate, contain and recover</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Is dependency risk controlled?</th><td className="p-4">Inventory, owners, provenance, privileges and update process</td><td className="p-4">Remove, replace, restrict or monitor</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Does WooCommerce fit?</th><td className="p-4">Capability matrix, performance traces and operating team</td><td className="p-4">Optimize, use supported extensions, go headless or replace</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Would migration reduce risk?</th><td className="p-4">Target dependencies, data, access, lifecycle and incident model</td><td className="p-4">Compare both architectures under the same controls</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader id="stay">When staying on WordPress is reasonable</BlogHeader>
                    <BlogText>
                        Stay and improve the current platform when its editorial and commerce capabilities fit, critical
                        extensions are actively maintained, measured performance is repairable and the organization can
                        own updates, access, monitoring and recovery. A niche extension may deliver mature capability
                        that would be expensive and risky to reproduce. Price that replacement from an actual
                        capability inventory rather than using an invented universal rebuild range.
                    </BlogText>
                    <BlogText>
                        The real question is when the risk of staying exceeds the
                        cost and disruption of moving, for one specific site. Three situations regularly answer that
                        question in favor of staying.
                    </BlogText>
                    <BlogList
                        items={[
                            "Learning platforms built on a mature LMS extension, where drip content, grading, certificates and standards support represent years of accumulated feature depth.",
                            "Membership and subscription systems with tiered access, renewals and campaign logic already wired into an established extension.",
                            "Vertical integrations where the WordPress extension is the only supported connector to a required external system, such as an industry listing feed or an association directory.",
                        ]}
                    />
                    <BlogText>
                        In those cases the stronger 2026 move is usually to harden the existing install rather than
                        rebuild it: subscribe to vulnerability monitoring covering the extensions actually installed,
                        run an actively maintained firewall, stage and test updates on a fixed schedule instead of
                        applying them blind, restrict who can install a new extension and require a review before they
                        do, and confirm that backups restore cleanly. Those controls address the incidents in the table
                        above directly. Anyone giving honest advice should be willing to say when hardening is the right
                        answer and migration is not.
                    </BlogText>
                    <BlogText>
                        If the repairable problem is speed, work through{" "}
                        <Link href="/blog/how-to-fix-slow-wordpress" className="text-cognac hover:underline">the evidence-led methods for fixing a slow WordPress site</Link>{" "}
                        before pricing anything larger.
                    </BlogText>

                    <BlogHeader id="migrate">When migration deserves discovery</BlogHeader>
                    <BlogText>
                        Consider migration when unmaintained or overlapping dependencies repeatedly block required
                        security, performance, data or operating controls, and a target architecture can meet the
                        capability matrix with acceptable lifecycle ownership. Include URL, content, data, integration,
                        accessibility, analytics, security, cutover and support acceptance. Migration does not guarantee
                        rankings, revenue or elimination of supply-chain risk.
                    </BlogText>
                    <BlogText>
                        Our{" "}
                        <Link href="/services/wordpress-migration" className="text-cognac hover:underline">WordPress migration service</Link>{" "}
                        page describes how that discovery is run, the{" "}
                        <Link href="/blog/how-to-migrate-wordpress-to-nextjs" className="text-cognac hover:underline">WordPress to Next.js walkthrough</Link>{" "}
                        covers the technical sequence, and{" "}
                        <Link href="/blog/will-migrating-hurt-my-seo" className="text-cognac hover:underline">what a migration does to search visibility</Link>{" "}
                        sets out the URL and redirect controls that belong in acceptance.
                    </BlogText>

                    <BlogHeader id="review">A quarterly evidence review</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Security evidence goes stale in a way cost evidence does not, so put this on a calendar. Re-run these checks each quarter and record the date you ran them, because the value of the record is the date attached to it.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Record WordPress, WooCommerce, theme, plugin and runtime versions.",
                            "Review current vendor and vulnerability advisories for applicability.",
                            "Inspect maintainer or ownership changes and remove unused components.",
                            "Reproduce slow or broken journeys with evidence rather than plugin-count assumptions.",
                            "Test backups and incident responsibilities.",
                            "Revisit repair, headless and migration options only when material requirements change.",
                        ]}
                    />
                    <BlogText>
                        For the money side of the same review, our{" "}
                        <Link href="/blog/wordpress-vs-custom-code-real-cost-3-years" className="text-cognac hover:underline">three-year comparison of WordPress and custom code</Link>{" "}
                        shows how to build the numbers from real bills, starting with your invoices. To apply any of this to one specific site, use the{" "}
                        <Link href="/contact" className="text-cognac hover:underline">contact form</Link>.
                    </BlogText>

                    {postFAQs.length > 0 && (
                        <>
                            <BlogFaq faqs={postFAQs} heading="Frequently asked questions" id="faq" />
                        </>
                    )}

                    <BlogHeader id="sources">Primary sources</BlogHeader>
                    <BlogText>
                        Every claim on this page about a named plugin, vendor or incident comes from one of these
                        records. Open them rather than taking this page&apos;s word for any of it, and note that the
                        vendors&apos; own advisories are the authority on what they shipped and when.
                    </BlogText>
                    <ul className="mb-12 space-y-3 text-sm text-stone-600">
                        {sources.map((source) => (
                            <li key={source.url}>
                                <a href={source.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">
                                    {source.name}
                                </a>{" "}
                                <span className="text-stone-500">(checked {source.checked})</span>
                            </li>
                        ))}
                    </ul>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <CalendarDays className="mb-4 h-11 w-11 text-cognac" />
                        <h2 className="mb-3 font-serif text-3xl">Turn the incident headlines into a site-specific plan</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            We can list your plugins and requirements, then compare fixing the site with moving it, without
                            treating these incidents as a verdict on every WordPress site. If the evidence does point
                            to a rebuild, ours is a fixed price from $1,500, and the code is yours at the end.
                        </p>
                        <QuoteModalButton cta="wordpress_april_evidence_plan" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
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
