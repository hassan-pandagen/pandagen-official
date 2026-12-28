import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { datasetSchemas } from "@/data/datasets";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AlertTriangle } from "@/components/ui/EditorialIcons";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogText } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const QuoteModalButton = dynamicImport(() => import("@/components/ui/QuoteModalButton"));

const postId = "wordpress-ai-security-risk-2026";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "Is It Safe to Connect AI to WordPress? AI Plugin and MCP Security";
const description =
    "Is it safe to connect AI to WordPress? What to turn off, what access to give, what gets sent to the AI company, and the 16 AI Engine flaws fixed since October.";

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
        modifiedTime: "2026-12-23",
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
            dateModified: "2026-12-23",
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
            timeRequired: "PT8M",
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
                            Yes, if you keep the AI plugin updated, turn on only the features you use, and give the AI
                            the lowest level of access that does the job. The risk is real: researchers published 16 security flaws in the AI Engine plugin between October 9 and December 10, 2026. AI Engine adds chatbots and AI tools to WordPress. To check yours, open Plugins, find AI Engine and update it to the current version. 3.9.9 is the oldest version with all 16 fixes.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Security records and plugin version read December 23, 2026.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="wordpress-ai-security-risk-2026" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="wordpress-ai-security-risk-2026" published="2026-06-23" readTime="8 min read" />

                    <BlogHeader id="how-risky">How risky is the AI you&apos;ve connected?</BlogHeader>
                    <BlogText>
                        The risk grows with what the AI is allowed to do. A chatbot that only answers questions can say something wrong. An AI that can edit posts, read orders or manage users can do real damage if someone tricks it or steals its access.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: How risky is the AI you've connected?">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">What the AI can do</th><th scope="col" className="p-4">Main risk</th><th scope="col" className="p-4">What to set up</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Help you write drafts</th><td className="p-4 align-top">Private text goes to the AI company</td><td className="p-4 align-top">Keep customer and staff details out of it</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Answer visitors in a chat box</th><td className="p-4 align-top">It repeats something it shouldn&apos;t, or runs up your AI bill</td><td className="p-4 align-top">Give it public information only, and set a spending limit</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Edit posts or pages</th><td className="p-4 align-top">Bad content goes live</td><td className="p-4 align-top">Drafts only, with a person who publishes</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Read orders or customers</th><td className="p-4 align-top">Personal data leaks</td><td className="p-4 align-top">Avoid it unless you need it, and limit which records it can see</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Add users, plugins or code</th><td className="p-4 align-top">Someone takes over the site</td><td className="p-4 align-top">We wouldn&apos;t allow it on the live site</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader id="secure-wordpress-ai">How to secure WordPress when you use AI</BlogHeader>
                    <BlogText>
                        Seven steps cover it, and most owners can do them without a developer.
                    </BlogText>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>List what&apos;s connected.</strong> Write down each AI plugin, its version, which features are on, and which AI accounts it uses. If yours isn&apos;t AI Engine, look its version up in a free database of known flaws. Our plugin security guide below lists three.</li>
                        <li><strong>Update the plugin.</strong> In WordPress, open Plugins. If you use AI Engine and it&apos;s below 3.9.9, update it today. If you don&apos;t use it, delete it. Test on a copy of the site first if you can. If you think someone has already broken in, read <a href="#incident" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">the section on that</a> before you update.</li>
                        <li><strong>Turn off what you don&apos;t use.</strong> That includes MCP, which lets outside AI apps read or change parts of your site, and any public access setting.</li>
                        <li><strong>Give the AI its own login with the lowest role that works. A role sets what a login may do.</strong> Don&apos;t connect it through your administrator account.</li>
                        <li><strong>Protect the keys.</strong> A key is the secret that lets the plugin use your AI account. Use a separate key for the website, set a monthly spending limit in your AI company&apos;s account settings, and replace the key if it may have leaked or someone leaves.</li>
                        <li><strong>Keep a person in charge.</strong> Have you, your developer or your care plan supplier approve anything that publishes, deletes, refunds or emails customers.</li>
                        <li><strong>Check the activity log.</strong> Look for new administrators, changed plugins and unusual AI bills.</li>
                    </ol>

                    <BlogText>
                        Want someone else to check? <Link href="/contact" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Send us your plugin list</Link> with versions, and say which AI accounts they use. We&apos;ll tell you what to turn off and what to update.
                    </BlogText>

                    <BlogHeader id="advisories">AI Engine security flaws in 2026</BlogHeader>
                    <BlogText>
                        Researchers published 16 security flaws in AI Engine between 9 October and 10 December 2026. Version 3.9.9 or later fixes all 16. The plugin had more than 90,000 active installs on 23 December. The current version on 23 December was 4.0.4.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: AI Engine security flaws in 2026">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Type of flaw</th><th scope="col" className="p-4">How many</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">The plugin didn&apos;t check whether the person was allowed</th><td className="p-4 align-top">7</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Attackers could slip harmful code into your pages</th><td className="p-4 align-top">5</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Tricking a logged-in user into an action (the most severe, scored 8.8 out of 10, fixed in 3.8.9)</th><td className="p-4 align-top">1</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Reaching files outside the allowed folder</th><td className="p-4 align-top">1</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Uploading files that should be blocked</th><td className="p-4 align-top">1</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Exposing files in the site&apos;s AI account, which an editor could read or delete</th><td className="p-4 align-top">1</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        The newest, <a href="https://www.cve.org/CVERecord?id=CVE-2026-141386" target="_blank" rel="noopener noreferrer" className="text-cognac underline">CVE-2026-141386</a>, let any user with the Editor role read and delete files in the site&apos;s OpenAI account. That&apos;s a good reason to give the website its own AI key.
                    </BlogText>
                    <BlogText>
                        Researchers found these flaws and the makers fixed them. They aren&apos;t a count of hacked sites. The list and the script that counts it are in <a href="https://github.com/hassan-pandagen/pandagen-official/tree/main/docs/research/datasets/ai-engine-advisories-2026-12" target="_blank" rel="noopener noreferrer" className="text-cognac underline">our public dataset</a>.
                    </BlogText>
                    <h3 id="older-advisories" className="mt-8 mb-3 text-xl font-bold text-charcoal">Older AI Engine flaws to know about</h3>
                    <BlogText>
                        All five are fixed in version 3.5.0 or later. If the No-Auth URL setting was on, updating isn&apos;t enough: replace the access token and check your user list too. A CVE number is the public ID of a flaw.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Older AI Engine flaws to know about">
                        <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Advisory</th><th className="p-4">Affected version</th><th className="p-4">What an attacker needed</th><th className="p-4">What to do</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr>
                                    <th scope="row" className="row-head p-4 font-bold"><a href="https://nvd.nist.gov/vuln/detail/cve-2025-11749" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">CVE-2025-11749</a></th>
                                    <td className="p-4">3.1.3 and earlier</td>
                                    <td className="p-4">The No-Auth URL setting switched on. It&apos;s off by default</td>
                                    <td className="p-4">Update to 3.1.4 or later, and replace the access token if that setting was ever on</td>
                                </tr>
                                <tr>
                                    <th scope="row" className="row-head p-4 font-bold"><a href="https://nvd.nist.gov/vuln/detail/cve-2026-8719" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">CVE-2026-8719</a></th>
                                    <td className="p-4">3.4.9</td>
                                    <td className="p-4">A subscriber login and a valid access token</td>
                                    <td className="p-4">Update to 3.5.0 or later</td>
                                </tr>
                                <tr>
                                    <th scope="row" className="row-head p-4 font-bold"><a href="https://nvd.nist.gov/vuln/detail/cve-2026-27407" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">CVE-2026-27407</a></th>
                                    <td className="p-4">3.4.9 and earlier</td>
                                    <td className="p-4">An editor login</td>
                                    <td className="p-4">Update to 3.5.0 or later</td>
                                </tr>
                                <tr>
                                    <th scope="row" className="row-head p-4 font-bold"><a href="https://nvd.nist.gov/vuln/detail/cve-2026-23802" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">CVE-2026-23802</a></th>
                                    <td className="p-4">3.3.2 and earlier</td>
                                    <td className="p-4">An editor login</td>
                                    <td className="p-4">Update to 3.3.3 or later</td>
                                </tr>
                                <tr>
                                    <th scope="row" className="row-head p-4 font-bold"><a href="https://nvd.nist.gov/vuln/detail/cve-2026-0746" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">CVE-2026-0746</a></th>
                                    <td className="p-4">3.3.2 and earlier</td>
                                    <td className="p-4">A basic subscriber login, the plugin&apos;s Public API switched on, and one server setting your host controls (allow_url_fopen)</td>
                                    <td className="p-4">Update to 3.3.3 or later</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        When the first of these was reported, headlines said 100,000 sites were affected. That was the number of sites with the plugin installed at the time. <a href="https://www.wordfence.com/blog/2025/11/100000-wordpress-sites-affected-by-privilege-escalation-vulnerability-in-ai-engine-wordpress-plugin/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Wordfence&apos;s report</a> said the serious risk was only to sites with the No-Auth URL setting on.
                    </BlogText>

                    <BlogHeader id="security-plugin">Do you need an AI security plugin?</BlogHeader>
                    <BlogText>
                        A security plugin can help, but it can&apos;t make a badly set up AI connection safe. A database lists known flaws, and a security plugin watches your own site. It may block some known attacks and tell you when a plugin is out of date. It won&apos;t know that your chatbot has more access than it needs, or that a key was pasted into a support ticket.
                    </BlogText>
                    <BlogText>
                        Do the seven steps above first. Then add a security plugin for alerts, if you don&apos;t already have one. Our <Link href="/blog/wordpress-plugin-security-2026" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">plugin security guide</Link> shows how to check every plugin you run, including that one.
                    </BlogText>

                    <BlogHeader id="privacy">What gets sent to the AI company?</BlogHeader>
                    <BlogText>
                        Usually everything the AI needs to answer: the question, the page or document it&apos;s working on, and anything a visitor types into the chat box. The AI company then stores it under its own terms.
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Find out which company receives it and how long it&apos;s kept.</li>
                        <li>Check whether the AI company can train on your account&apos;s data, and turn that off if you can.</li>
                        <li>Tell visitors they&apos;re talking to an AI and what happens to their messages.</li>
                        <li>Don&apos;t connect health, payment or staff records just because the plugin makes it easy. Ask a lawyer who knows your industry first.</li>
                    </ul>

                    <BlogHeader id="prompt-injection">Can someone trick your AI into breaking the rules?</BlogHeader>
                    <BlogText>
                        Yes. A visitor can type instructions into the chat box, or hide them in a file or a web page the AI reads. The AI may follow them. This is called <a href="https://genai.owasp.org/llmrisk/llm01-prompt-injection/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">prompt injection</a>.
                    </BlogText>
                    <BlogText>
                        Telling the AI &quot;don&apos;t do that&quot; isn&apos;t enough protection. The website itself has to refuse. WordPress&apos;s <a href="https://developer.wordpress.org/news/2026/02/from-abilities-to-ai-agents-introducing-the-wordpress-mcp-adapter/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">guide to its MCP adapter</a> shows developers how to make each action ask whether this person is allowed. So never give a public chatbot access you wouldn&apos;t give the visitor. Our <Link href="/services/ai-automation" className="text-cognac underline">AI chatbot and automation page</Link> covers what we build.
                    </BlogText>

                    <BlogHeader id="incident">What to do if you think you&apos;ve been hacked</BlogHeader>
                    <BlogText>
                        Stop the damage, save a copy of the site, then work out what happened.
                    </BlogText>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Call your host. They can see traffic and file changes that you can&apos;t.</li>
                        <li>Put the site in maintenance mode, and turn off the AI connection and its keys.</li>
                        <li>Save a full copy of the files and the database before you clean anything.</li>
                        <li>Check for administrators you don&apos;t recognise, changed files and scheduled tasks you didn&apos;t add.</li>
                        <li>Restore from a backup made before the first sign of trouble. The newest backup may already carry the infection.</li>
                        <li>Update everything, then change every password and key.</li>
                        <li>Get professional help if customer data may be involved. Ask a lawyer whether you have to tell anyone.</li>
                    </ol>

                    <BlogHeader id="architecture">Does this mean WordPress is unsafe?</BlogHeader>
                    <BlogText>
                        Not by itself. Any website that connects to AI needs the same care, including a custom one. What matters is how much the AI can reach and who keeps the site updated. We build both WordPress and custom sites, and sell moves off WordPress, so weigh our view with that in mind.
                    </BlogText>
                    <BlogText>
                        Moving makes sense when your site needs tighter control than plugins allow, not because of one fixed flaw. <Link href="/blog/wordpress-vs-nextjs" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">WordPress compared with Next.js</Link> covers the differences, and our <Link href="/services/wordpress" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">WordPress developers</Link> can fix and look after the site you have. If you&apos;re not sure who holds your logins and keys, start with <Link href="/blog/do-you-own-your-website" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">do you own your website</Link>.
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
                        <h2 className="mb-3 font-serif text-3xl">Want someone to check your AI setup?</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            Tell us which AI plugins you use and what they can do. We&apos;ll tell you what to turn off,
                            what to update, and whether WordPress is still the right place for it.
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
