import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { datasetSchemas } from "@/data/datasets";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AlertTriangle, Bot, KeyRound, ListChecks, ShieldCheck } from "@/components/ui/EditorialIcons";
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

const postId = "wordpress-ai-security-risk-2026";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "Is It Safe to Connect AI to WordPress? AI Plugin and MCP Security";
const description =
    "Is WordPress AI safe? What 15 AI Engine advisories in two months show, how to check your version and settings, and how to lock down AI and MCP access.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "WordPress AI security",
        "AI Engine vulnerability",
        "WordPress MCP security",
        "CVE-2026-8719",
        "CVE-2025-11749",
        "WordPress AI plugin security",
        "is it safe to connect AI to WordPress",
        "WordPress AI privacy",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-06-23",
        modifiedTime: "2026-12-11",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/wordpress-ai-security-risk-2026")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "WordPress 7.1.4 security release", url: "https://wordpress.org/news/2026/10/wordpress-7-1-4/" },
    {
        name: "AI Engine plugin listing and changelog",
        url: "https://wordpress.org/plugins/ai-engine/",
    },
    {
        name: "Wordfence AI Engine vulnerability records",
        url: "https://www.wordfence.com/threat-intel/vulnerabilities/wordpress-plugins/ai-engine?sort=desc&sortby=cvss_score",
    },
    {
        name: "CVE-2026-8719 advisory",
        url: "https://www.wordfence.com/threat-intel/vulnerabilities/wordpress-plugins/ai-engine/ai-engine-349-authenticated-subscriber-privilege-escalation-via-missing-authorization-in-mcp-oauth-bearer-token",
    },
    {
        name: "CVE-2025-11749 technical analysis",
        url: "https://www.wordfence.com/blog/2025/11/100000-wordpress-sites-affected-by-privilege-escalation-vulnerability-in-ai-engine-wordpress-plugin/",
    },
    {
        name: "WordPress MCP Adapter guide",
        url: "https://developer.wordpress.org/news/2026/02/from-abilities-to-ai-agents-introducing-the-wordpress-mcp-adapter/",
    },
    {
        name: "WordPress hardening guide",
        url: "https://developer.wordpress.org/advanced-administration/security/hardening/",
    },
    {
        name: "OWASP API Security Top 10",
        url: "https://owasp.org/API-Security/editions/2023/en/0x11-t10",
    },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        ...datasetSchemas("wordpress-ai-security-risk-2026"),
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            image: ogImageUrlForPath("/blog/wordpress-ai-security-risk-2026"),
            description,
            datePublished: "2026-06-23",
            dateModified: "2026-12-11",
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
            articleSection: "WordPress security",
            inLanguage: "en-US",
            about: [
                { "@type": "Thing", name: "WordPress", sameAs: ["https://en.wikipedia.org/wiki/WordPress"] },
                { "@type": "Thing", name: "Content management system", sameAs: ["https://en.wikipedia.org/wiki/Content_management_system"] },
                { "@type": "Thing", name: "Website migration", sameAs: ["https://en.wikipedia.org/wiki/Data_migration"] },
            ],
            timeRequired: "PT12M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: sources.map((source) => ({ "@type": "CreativeWork", ...source })),
        },
        {
            "@type": "WebPage",
            name: title,
            "@id": "https://www.pandacodegen.com/blog/wordpress-ai-security-risk-2026#webpage",
            url: "https://www.pandacodegen.com/blog/wordpress-ai-security-risk-2026",
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            breadcrumb: { "@id": "https://www.pandacodegen.com/blog/wordpress-ai-security-risk-2026#breadcrumb" },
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

export default function WordPressAiSecurityRiskPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/wordpress-ai-security-risk-2026#breadcrumb"} items={postCrumbs(postId, "WordPress AI security")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">WordPress security</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Is it safe to connect <span className="italic text-cognac">AI to WordPress?</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            Yes, if you keep the AI plugin updated, switch on only the AI and MCP features you use, and
                            give AI tools the lowest role that does the job. The risk is real: AI Engine had 15 security
                            advisories published between October 9 and December 5, 2026, all fixed by version 3.9.8. The
                            most common flaw (7 of the 15) was a missing permission check, which let a logged-in user do
                            more than their role allowed.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Advisory and plugin-directory records rechecked December 11, 2026. Security records can change after publication.
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-stone-600">
                            Disclosure: PandaCodeGen sells migrations off WordPress, so we have a commercial interest
                            in how you read this page. Weigh it accordingly, and weigh this too: a custom stack does
                            not remove the problem, it relocates it into your dependencies, your packages and your
                            build pipeline. Anyone telling you a rebuilt site cannot be compromised is selling
                            something. Both models need someone who owns patching.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="wordpress-ai-security-risk-2026" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="wordpress-ai-security-risk-2026" published="2026-06-23" readTime="12 min read" />

                    <BlogText>
                        Two WooCommerce developers reacting to the April 2026 Essential Plugin backdoor, quoted word for word from r/woocommerce with a link to the thread.
                    </BlogText>
                    <BlogQuote>
                        And truth be told the backdoor was introduced long before it was triggered, so it was a calculated move to slide it under the radar. Beyond reading all the plugin code and vetting it yourself it&apos;s going to be difficult to avoid{" "}<br />The other step is trying to rely less on plugins wherever possible
                    </BlogQuote>
                    <p className="text-xs text-stone-500 mt-1 mb-4">u/BNfreelance · r/woocommerce · Apr 13, 2026 · on Essential Plugin backdoor thread · <a href="https://www.reddit.com/r/woocommerce/comments/1skaoxn/someone_bought_30_wordpress_plugins_and_planted_a/ofzj6uj/" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Verify source</a></p>
                    <BlogQuote>
                        It&apos;s big time alarming and according to the article this is the second time this has happened. The guy paid 6 figures for the plugins.
                    </BlogQuote>
                    <p className="text-xs text-stone-500 mt-1 mb-4">u/shiftification · r/woocommerce · Apr 13, 2026 · 53-upvote thread · <a href="https://www.reddit.com/r/woocommerce/comments/1skaoxn/someone_bought_30_wordpress_plugins_and_planted_a/ofxuktg/" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Verify source</a></p>

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">What site owners should do</h2>
                        <p className="mb-4 leading-relaxed text-stone-700">
                            Run these five in order, because each one depends on the one before it. You cannot patch
                            what you have not inventoried, you cannot judge exposure without knowing which features
                            are switched on, and rotating a token before you have closed the path that leaked it just
                            gives away a second token. The last step is the one people skip: deciding whether what you
                            found is a maintenance task or an incident.
                        </p>
                        <BlogList
                            items={[
                                "Write down what you actually have: which version of AI Engine, which version of WordPress, which AI features are switched on, which MCP endpoints are reachable, who has an account, and which credentials are sitting somewhere they should not be.",
                                "Update AI Engine to a supported patched version, and test it somewhere that looks like production before you touch the live site.",
                                "Switch off the AI, MCP, remote URL, upload and REST capabilities your business does not use.",
                                "Rotate your tokens and read the logs if the advisory says a secret could have leaked.",
                                "Call it an incident if you find administrators you do not recognise, files that changed on their own, or actions nobody can account for.",
                            ]}
                        />
                    </section>

                    {/* 11 Dec 2026: this box said 3.8.4 (Oct 8) and five advisories since July 24. Rechecked with docs/research/datasets/ai-engine-advisories-2026-12. */}
                    <InsightBox variant="warning" label="This is not a compromise count">
                        The <a href="https://wordpress.org/plugins/ai-engine/" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline">WordPress.org directory listing</a> showed
                        AI Engine version 4.0.0, released December 10, 2026, and 90,000-plus active installations when
                        read on December 11, 2026. That installation figure is not the number of vulnerable, exposed or
                        compromised sites. Between October 9 and December 5, 2026, 15 new advisories were published for
                        the plugin: 7 missing permission checks, 5 cross-site scripting, 1 path traversal, 1 limited file
                        upload and 1 cross-site request forgery. That cross-site request forgery flaw had the highest
                        score of the 15 (CVSS 8.8) and was fixed in 3.8.9. All 15
                        are fixed in 3.9.8 or earlier, so a site on 4.0.0 has every published fix. The count and script
                        are in our{" "}
                        <a href="https://github.com/hassan-pandagen/pandagen-official/tree/main/docs/research/datasets/ai-engine-advisories-2026-12" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">public dataset</a>.
                        Updating closes the addressed paths but doesn&apos;t prove a previously exposed site was never
                        compromised.
                    </InsightBox>

                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200">
                        <table className="w-full border-collapse text-left text-sm">
                            <caption className="px-3 pt-3 text-left text-xs text-stone-500">AI Engine advisories published October 9 to December 5, 2026, by weakness type</caption>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><td className="p-3">Missing authorization (permission check)</td><td className="p-3 font-semibold">7</td></tr>
                                <tr><td className="p-3">Cross-site scripting</td><td className="p-3 font-semibold">5</td></tr>
                                <tr><td className="p-3">Cross-site request forgery (highest score, CVSS 8.8)</td><td className="p-3 font-semibold">1</td></tr>
                                <tr><td className="p-3">Path traversal</td><td className="p-3 font-semibold">1</td></tr>
                                <tr><td className="p-3">Limited file upload</td><td className="p-3 font-semibold">1</td></tr>
                                <tr><td className="p-3">Total, all fixed in 3.9.8 or earlier</td><td className="p-3 font-semibold">15</td></tr>
                            </tbody>
                        </table>
                    </div>


                    <div className="my-8 grid gap-4 sm:grid-cols-4">
                        {[
                            { icon: Bot, title: "Ability", body: "What an AI client or plugin tool is allowed to do." },
                            { icon: KeyRound, title: "Identity", body: "How the caller authenticates and which role it receives." },
                            { icon: ListChecks, title: "Boundary", body: "Endpoint, configuration and version conditions in the advisory." },
                            { icon: ShieldCheck, title: "Response", body: "Patch, rotate, investigate and reduce unnecessary access." },
                        ].map(({ icon: Icon, title: cardTitle, body }) => (
                            <div key={cardTitle} className="rounded-xl border border-stone-200 bg-stone-50 p-5">
                                <Icon className="mb-3 h-11 w-11 text-cognac" />
                                <h3 className="mb-2 font-bold text-charcoal">{cardTitle}</h3>
                                <p className="text-sm leading-relaxed text-stone-600">{body}</p>
                            </div>
                        ))}
                    </div>

                    <BlogHeader id="anthropic-core-reports">Anthropic credited for two WordPress core reports</BlogHeader>
                    <BlogText>
                        WordPress credits Anthropic for two reports in its{' '}
                        <a href="https://wordpress.org/news/2026/10/wordpress-7-1-4/" className="text-cognac hover:underline">28 October 2026 security release</a>.
                        These concern core privacy-removal requests and user logins, rather than the AI Engine plugin,
                        and the fixes are in WordPress 7.1.4 and every later release, including 7.1.5 (18 November)
                        and 7.2 (8 December).
                        The announcement names the reporter but does not describe the tools used or the time taken
                        to find the issues. Our{' '}
                        <Link href="/blog/wordpress-plugin-security-2026#wordpress-7-1-4" className="text-cognac hover:underline">core security update and checklist</Link>{' '}
                        explains the maintenance action for site owners.
                    </BlogText>

                    <BlogHeader id="what-changed">What AI and MCP change in WordPress</BlogHeader>
                    <BlogText>
                        An AI chatbot that only returns generated text has a different risk profile from an agent that
                        can edit posts, manage media, inspect orders or administer users. WordPress&apos;s official MCP
                        Adapter documentation describes exposing registered abilities as MCP tools and supports local
                        and remote connections. The guide also calls out authentication and security considerations.
                        For every ability you expose, three things should be true: you checked the caller is allowed to
                        call it, you checked what they sent, and you wrote down that they called it. If there is no
                        business reason for it to be exposed, do not expose it.
                    </BlogText>

                    <BlogHeader id="advisories">What the dated AI Engine advisories actually say</BlogHeader>
                    <BlogText>
                        The following entries are a July 24, 2026 snapshot of public Wordfence records, with fixed versions confirmed against the December 11 dataset. They are examples,
                        not a complete replacement for a current vulnerability scan, and newer advisories have been
                        published since (see the box above). All five below are fixed in 3.6.2 or earlier, so any
                        site on 3.9.8 or later has those fixes, and the{" "}
                        <a href="https://github.com/hassan-pandagen/pandagen-official/tree/main/docs/research/datasets/ai-engine-advisories-2026-12" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">December 11 dataset</a>{" "}
                        lists the 15 published since. Read the authoritative record before acting because affected
                        versions, conditions and remediation can differ.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[1100px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Advisory</th><th className="p-4">Affected version</th><th className="p-4">Prerequisite in the record</th><th className="p-4">Published remediation</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr>
                                    <td className="p-4 font-bold"><a href="https://nvd.nist.gov/vuln/detail/cve-2025-11749" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">CVE-2025-11749</a></td>
                                    <td className="p-4">3.1.3 and earlier</td>
                                    <td className="p-4">No-Auth URL enabled, which Wordfence reported was disabled by default</td>
                                    <td className="p-4">Update to 3.1.4 or later and rotate an exposed bearer token</td>
                                </tr>
                                <tr>
                                    <td className="p-4 font-bold"><a href="https://nvd.nist.gov/vuln/detail/cve-2026-8719" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">CVE-2026-8719</a></td>
                                    <td className="p-4">3.4.9</td>
                                    <td className="p-4">Authenticated Subscriber or higher with a valid OAuth token</td>
                                    <td className="p-4">Update to 3.5.0 or a newer patched version</td>
                                </tr>
                                <tr>
                                    <td className="p-4 font-bold"><a href="https://nvd.nist.gov/vuln/detail/cve-2026-27407" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">CVE-2026-27407</a></td>
                                    <td className="p-4">3.4.9 and earlier</td>
                                    <td className="p-4">Authenticated Editor or higher</td>
                                    <td className="p-4">Update to 3.5.0 or later</td>
                                </tr>
                                <tr>
                                    <td className="p-4 font-bold"><a href="https://nvd.nist.gov/vuln/detail/cve-2026-23802" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">CVE-2026-23802</a></td>
                                    <td className="p-4">3.3.2 and earlier</td>
                                    <td className="p-4">Authenticated Editor or higher</td>
                                    <td className="p-4">Update to 3.3.3 or later</td>
                                </tr>
                                <tr>
                                    <td className="p-4 font-bold"><a href="https://nvd.nist.gov/vuln/detail/cve-2026-0746" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">CVE-2026-0746</a></td>
                                    <td className="p-4">3.3.2 and earlier</td>
                                    <td className="p-4">Authenticated Subscriber or higher, with the plugin&apos;s Public API enabled and allow_url_fopen on at the server</td>
                                    <td className="p-4">Update to 3.3.3 or later</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogQuote>
                        The risk is not that you run WordPress. It is which version, which features, and whether anyone turned them on.
                    </BlogQuote>

                    <BlogHeader id="headline">Why the old 100,000-sites headline was misleading</BlogHeader>
                    <BlogText>
                        A vulnerability article may use the plugin&apos;s active-installation count to describe potential
                        reach. For CVE-2025-11749, Wordfence said the critical path depended on the No-Auth URL setting
                        being enabled and that the setting was disabled by default. Therefore, the directory count
                        cannot be reported as the number exposed or hacked. Confirm version, configuration, reachability
                        and evidence for each site.
                    </BlogText>

                    <BlogHeader id="cve-2025-11749">CVE-2025-11749 response</BlogHeader>
                    <BlogText>
                        Wordfence reported that affected versions could expose a bearer token in the REST API index when
                        No-Auth URL was enabled. It reported version 3.1.4 as patched and said the patch prevented further
                        exposure. If a token may already have been listed, updating alone does not make the old secret
                        unknown. Rotate it, invalidate related sessions where supported and review access and change
                        history for the exposure period.
                    </BlogText>

                    <BlogHeader id="cve-2026-8719">CVE-2026-8719 response</BlogHeader>
                    <BlogText>
                        The Wordfence record describes missing capability enforcement in AI Engine 3.4.9&apos;s MCP OAuth
                        bearer-token authorization path. It says an authenticated Subscriber or higher with a valid
                        OAuth token could invoke administrator-level MCP tools, and names 3.5.0 as the patched version.
                        Sites on the affected release should move to a newer supported patched release and review OAuth
                        clients, tokens, roles and privileged actions.
                    </BlogText>

                    <BlogHeader id="version">How to check version and configuration</BlogHeader>
                    <BlogText>
                        Applicability is decided by three things together: which version you run, which features are switched on, and whether the endpoint is reachable. An advisory that names a version range tells you nothing until you have all three. Six checks establish them, and the last one matters most if something already looks wrong: capture evidence before you touch a system you suspect is compromised.
                    </BlogText>
                    <BlogList
                        items={[
                            "Record the plugin version from the WordPress plugin screen and deployment inventory.",
                            "Compare it with the live vendor changelog and at least one maintained vulnerability database.",
                            "Inventory AI Engine modules, MCP servers, REST routes, remote URL features and upload capabilities.",
                            "List WordPress users, application passwords, OAuth clients, bearer tokens and API keys with their owners.",
                            "Confirm whether the endpoint is public, authenticated, network-restricted or disabled.",
                            "Capture evidence before changing a suspected compromised system, following the incident plan.",
                        ]}
                    />
                    <BlogText>
                        The same inventory is useful outside security work. Our notes on{" "}
                        <Link href="/blog/how-to-fix-slow-wordpress" className="text-cognac hover:underline">how plugins affect front-end performance</Link>{" "}
                        and on{" "}
                        <Link href="/blog/how-to-fix-slow-wordpress" className="text-cognac hover:underline">diagnosing a slow WordPress site</Link>{" "}
                        use the same starting list of installed software, versions and owners.
                    </BlogText>

                    <BlogHeader id="permissions">Treat agent permissions as privileged access</BlogHeader>
                    <BlogText>
                        Give each tool the smallest WordPress capability that lets it do its job, and nothing more. Keep
                        reading separate from writing, editing content separate from managing users, and development
                        separate from production. Nobody should be sharing an administrator login. Use short-lived or revocable credentials where the integration
                        supports them, require human approval for high-impact actions and log the caller, tool,
                        parameters, result and time without logging secrets.
                    </BlogText>

                    <BlogHeader id="secrets">Protect tokens and provider keys</BlogHeader>
                    <BlogText>
                        A token is the thing that survives the patch. Updating closes the software issue; it does not revoke a credential that was already disclosed. Keep secrets out of URLs, source control, analytics and screenshots, hold them in a server-side store with restricted read, separate them per environment, and rotate on confirmed or plausible exposure. Document revocation so the team does not have to wait for whoever built it.
                    </BlogText>
                    <BlogList
                        items={[
                            "Check where the key is actually stored. WordPress plugins commonly persist third-party provider keys in the wp_options table, and a value written there in plain text is readable by anything that reaches the database. That is what makes an ordinary SQL injection elsewhere on the site a credential disclosure rather than a data read.",
                            "Do not place secrets in public URLs, source control, analytics, chat transcripts or support screenshots.",
                            "Store secrets in an appropriate server-side secret mechanism and limit who can read them.",
                            "Use separate credentials for development, staging and production.",
                            "Set provider budgets and usage alerts where available.",
                            "Rotate a credential after confirmed or plausible exposure, staff departure or environment transfer.",
                            "Document revocation so the team can act without waiting for the original implementer.",
                        ]}
                    />

                    <BlogHeader id="inputs">AI does not remove ordinary API security work</BlogHeader>
                    <BlogText>
                        Validate URLs, files, content types, sizes and destinations. Protect outbound fetches against
                        server-side request forgery. Enforce authorization at the server for every action. Rate-limit
                        expensive or abuse-prone operations, constrain file handling, encode output for its context and
                        design safe failure behavior. Model instructions are not an authorization boundary.
                    </BlogText>
                    <BlogText>
                        That last sentence has a name worth knowing, because it is how the failure is reported when it
                        happens. <strong>Prompt injection</strong> is the class where text a model reads is treated as
                        instruction rather than data, so a visitor-supplied message, an uploaded document or a fetched
                        page can talk the model out of the rules it was given. It sits at the top of the OWASP list for
                        LLM applications, and it matters most on anything public-facing: a chatbot or content tool that
                        reads untrusted input and holds a capability worth abusing.
                    </BlogText>
                    <BlogText>
                        There is no prompt that fixes it. <strong>The control is that the model never holds an
                        authority you would not hand the visitor directly.</strong> Enforce permissions at the server
                        for every action the model can trigger, scope its credentials to the minimum, and treat any
                        output it produces as untrusted input to the next step. A system prompt asking the model to
                        refuse is a preference, not a boundary.
                    </BlogText>

                    <BlogHeader id="privacy">Content, privacy and model providers</BlogHeader>
                    <BlogText>
                        Write down exactly what leaves your site: the prompts, the documents, what users typed, customer
                        records, and the metadata that travels with them. Note which provider receives each one and how
                        long they keep it. Do not send regulated,
                        confidential or personal data merely because a plugin makes the connection easy. Apply consent,
                        minimization, access, deletion and vendor-review requirements appropriate to the business and
                        jurisdictions.
                    </BlogText>

                    <BlogHeader id="monitor">Logging and detection</BlogHeader>
                    <BlogText>
                        Logging cannot prove safety by itself. What it does is make an abuse of an AI or MCP ability visible while it is happening, across six signal classes. Protect the logs from tampering, synchronize time, define retention, and test that an alert actually reaches a person who can respond, because a log nobody reads is not a control.
                    </BlogText>
                    <BlogList
                        items={[
                            "New or changed administrator accounts, roles and application passwords",
                            "Plugin, theme, file and configuration changes",
                            "MCP, REST, OAuth and AI-tool authentication and authorization events",
                            "Unexpected outbound requests, file uploads, scheduled tasks and database changes",
                            "Model-provider usage, cost, rate spikes and unfamiliar API clients",
                            "Disabled logging, security tooling or backup jobs",
                        ]}
                    />
                    <BlogText>
                        Logging cannot prove safety by itself. Protect logs from tampering, synchronize time, define
                        retention and test that alerts reach a person who can respond.
                    </BlogText>

                    <BlogHeader id="incident">If you suspect exploitation</BlogHeader>
                    <BlogText>
                        The first move is to stop making the situation harder to investigate. Do not reinstall over the
                        site, do not delete the suspicious files, and do not update the plugin as your first action:
                        each of those destroys the evidence that tells you what happened and how far it went. Contain
                        first, preserve second, then investigate. This is an outline of the sequence, not a substitute
                        for professional incident response, and anything touching customer data warrants a qualified
                        responder from the start.
                    </BlogText>
                    <BlogList
                        items={[
                            "Follow the incident plan and involve a qualified responder for material risk. Tell your host as well; they can see traffic and file changes you cannot.",
                            "Preserve relevant evidence before cleanup where legal and operational requirements permit. Take a full copy of files and database first, and keep it separate from your backups.",
                            "Contain exposed endpoints and credentials without destroying the information needed to investigate. Taking the site offline or behind maintenance mode is usually safer than leaving a live compromised system reachable.",
                            "Go through the accounts, the active sessions, the tokens, the files, the plugins, the themes, what changed in the database, and what the site has been sending out. Check scheduled tasks and must-use plugins too, because that is where persistence usually hides.",
                            "Restore from a backup that predates the earliest evidence of access, not merely the most recent one. A backup taken after the initial compromise carries the same backdoor. Close the access path before returning to service.",
                            "Assess notification, contractual, insurer and regulatory duties with appropriate advisers.",
                        ]}
                    />
                    <InsightBox variant="danger" label="Do not treat an update as a forensic conclusion">
                        Updating closes a known software issue. It does not prove that an earlier vulnerable site was or
                        was not exploited, and it may not revoke a credential that was already disclosed.
                    </InsightBox>

                    <BlogHeader id="architecture">Does this mean WordPress is unsafe?</BlogHeader>
                    <BlogText>
                        No single advisory proves that every WordPress site is unsafe or that custom software is
                        automatically secure. What decides your risk is what the software can do, how much of it is
                        reachable from outside, whether anyone patches it, who is allowed in, and how it is run day to
                        day.{" "}
                        <Link href="/blog/wordpress-plugin-security-2026" className="text-cognac hover:underline">Our write-up of the 2026 SSO plugin flaw</Link>{" "}
                        shows how long a working exploit can sit in public before a patch is applied. A custom
                        application still uses frameworks, packages and service providers. Compare
                        concrete requirements and the team&apos;s ability to maintain each option. We set the two
                        architectures side by side in{" "}
                        <Link href="/blog/wordpress-vs-nextjs" className="text-cognac hover:underline">WordPress compared with Next.js</Link>{" "}
                        and examine the wider replacement question in{" "}
                        <Link href="/blog/cloudflare-emdash-wordpress-replacement" className="text-cognac hover:underline">our review of EmDash and its sandboxed-plugin pitch</Link>. Where
                        repair is the better answer, our{" "}
                        <Link href="/services/wordpress" className="text-cognac hover:underline">WordPress developers</Link>{" "}
                        cover that path.
                    </BlogText>

                    <BlogHeader id="migrate">When migration belongs in the discussion</BlogHeader>
                    <BlogText>
                        Consider repair first when the required features fit WordPress and the team can patch, restrict
                        and monitor them. Consider migrating when the plugin model keeps fighting the boundaries you need: what it can
                        reach, how it handles data, how fast it has to be, or who owns it. Migrating brings its own
                        risks to your data, your search traffic, who has access, and the switchover itself, so it needs
                        a signed scope and an agreed way to sign it off. It is
                        not an automatic response to one patched CVE. The technical steps are in{" "}
                        <Link href="/blog/how-to-migrate-wordpress-to-nextjs" className="text-cognac hover:underline">how to migrate WordPress to Next.js</Link>.
                    </BlogText>

                    <BlogHeader id="checklist">WordPress AI security review checklist</BlogHeader>
                    <BlogText>
                        This is the whole article as nine checkable items. Nothing here is new; it is the inventory, the advisory review, the access model, the secret handling, the input and egress controls, the data destinations, the logging, the update process and the incident ownership. If a review cannot produce evidence for all nine, it is not finished.
                    </BlogText>
                    <BlogList
                        items={[
                            "Current asset, version, feature and endpoint inventory",
                            "Live advisory review with applicability documented",
                            "Every user, agent, ability and provider credential has the least access it can do the job with",
                            "You know where secrets are stored, how they get rotated, and how to kill one quickly",
                            "You check what comes in, which URLs can be fetched, what can be uploaded, what goes out, how often, and what it can cost you",
                            "You know where data goes, what you have consent for, how long it is kept, and who you reviewed the provider with",
                            "Logs an attacker cannot wipe, alerts that reach someone, backups that exist, and a restore you have actually tested",
                            "Staging update process and production change approval",
                            "Incident ownership and external notification contacts",
                        ]}
                    />
                    <BlogText>
                        Access and control belong in the same review, which we cover in{" "}
                        <Link href="/blog/do-you-own-your-website" className="text-cognac hover:underline">do you own your website</Link>. If
                        the checklist points toward engineering work, our{" "}
                        <Link href="/pricing" className="text-cognac hover:underline">pricing page</Link>{" "}
                        sets out the tiers and you can{" "}
                        <Link href="/contact" className="text-cognac hover:underline">talk to us about a review</Link>.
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
                        <AlertTriangle className="mb-4 h-11 w-11 text-cognac" />
                        <h2 className="mb-3 font-serif text-3xl">Need the architecture reviewed before a migration?</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            We can inventory the current WordPress features, integrations and ownership boundaries, then
                            scope repair or migration without claiming that a framework eliminates security risk.
                        </p>
                        <QuoteModalButton cta="wordpress_ai_security_plan" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
                            Ask us about your site <ArrowRight className="h-4 w-4" />
                        </QuoteModalButton>
                    </section>

                    <BlogText>
                        For how we weigh security reporting of this kind before acting on it, see{" "}
                        <Link href="/blog/wordpress-april-2026-evidence" className="text-cognac hover:underline font-medium">what the April 2026 WordPress record actually supports</Link>,
                        which separates vendor advisories from research and from public discussion.
                    </BlogText>

                    <TopicUpLink postId={postId} />

                    <RelatedPosts currentPostId={postId} />
                </article>
            </main>
        </>
    );
}
