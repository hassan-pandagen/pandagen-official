import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { datasetSchemas } from "@/data/datasets";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowRight, CheckCircle2, AlertTriangle, Bot, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import lazyLoad from "next/dynamic";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogHeader, BlogText, BlogList, BlogHighlight, BlogAuthor } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import type { Metadata } from "next";

export const dynamic = "force-static";

const postFAQs = blogPosts.find(p => p.id === "agentic-browsing-pagespeed-score")?.faqs ?? [];

const RelatedPosts = lazyLoad(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = lazyLoad(() => import("@/components/ui/CalModalButton"));

// 30 Nov 2026: the 4 Oct title pilot is closed (TITLE_PILOT.md). The JSON-LD headline, WebPage name,
// H1 and blog card use this title too.
// 15 Dec 2026: "Lighthouse" moved to the front. The page's top Search Console queries all include it
// ("lighthouse agentic browsing", "agentic browsing lighthouse"), and the H1 now matches the title.
const pilotTitle = "Lighthouse Agentic Browsing Score: What 0 of 3 Means and How to Fix It";

export const metadata: Metadata = {
    title: pilotTitle,
    description: "Seeing 0 of 3 for Agentic Browsing in PageSpeed Insights? What each Lighthouse check tests, how to fix it, and what the score can't tell you.",
    alternates: { canonical: "/blog/agentic-browsing-pagespeed-score" },
    keywords: [
        "agentic browsing",
        "webmcp",
        "agentic browsing 0 of 3",
        "how to fix agentic browsing",
        "agentic browsing pagespeed insights",
        "google agentic browsing score",
        "is my website ready for ai agents",
        "agent ready website",
        "llms.txt google",
        "lighthouse agentic browsing",
        "lighthouse agentic browsing score",
        "agentic commerce readiness",
        "ai agent website optimization",
    ],
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    openGraph: {
        title: pilotTitle,
        description: "Seeing 0 of 3 for Agentic Browsing in PageSpeed Insights? What each Lighthouse check tests, how to fix it, and what the score can't tell you.",
        type: "article",
        publishedTime: "2026-06-19T00:00:00-05:00",
        modifiedTime: "2026-12-15T00:00:00-05:00",
        authors: ["Hassan Jamal"],
        url: "https://www.pandacodegen.com/blog/agentic-browsing-pagespeed-score",
        images: [ogImageForPath("/blog/agentic-browsing-pagespeed-score")],
    },
    twitter: {
        card: "summary_large_image",
        title: pilotTitle,
        description: "Seeing 0 of 3 for Agentic Browsing in PageSpeed Insights? What each Lighthouse check tests, how to fix it, and what the score can't tell you.",
    },
};

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        ...datasetSchemas("agentic-browsing-pagespeed-score"),
        {
            "@type": "Article",
            "@id": "https://www.pandacodegen.com/blog/agentic-browsing-pagespeed-score#article",
            "headline": pilotTitle,
            "description": "What Lighthouse's Agentic Browsing score checks, what 0 of 3 means, how to fix each of the three checks, and what the score can't tell you.",
            "image": ogImageUrlForPath("/blog/agentic-browsing-pagespeed-score"),
            "datePublished": "2026-06-19T00:00:00-05:00",
            "dateModified": "2026-12-15T00:00:00-05:00",
            "author": {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                "name": "Hassan Jamal",
                "jobTitle": "Co-founder and Lead Engineer",
                "url": "https://www.pandacodegen.com/about/hassan",
                "knowsAbout": ["Web performance", "Core Web Vitals", "Lighthouse", "Rendering strategies", "Next.js"],
                "image": { "@type": "ImageObject", "url": "https://www.pandacodegen.com/team/hassan.png", "width": 400, "height": 400 },
                "sameAs": ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"]
            },
            "publisher": { "@id": "https://www.pandacodegen.com/#organization" },
            "mainEntityOfPage": { "@type": "WebPage", "@id": "https://www.pandacodegen.com/blog/agentic-browsing-pagespeed-score#webpage" },
            "articleSection": "AEO",
            "keywords": ["agentic browsing", "webmcp", "agent ready website", "llms.txt", "agentic commerce readiness"],
            "inLanguage": "en-US",
            "wordCount": 3170,
            "timeRequired": "PT13M",
            "about": [
                { "@type": "Thing", "name": "Agentic Browsing" },
                { "@type": "Thing", "name": "WebMCP" },
                { "@type": "Thing", "name": "Google PageSpeed Insights", "sameAs": ["https://pagespeed.web.dev/"] },
                { "@type": "Thing", "name": "Agentic Commerce" },
                { "@type": "Thing", "name": "AI Agents", "sameAs": ["https://en.wikipedia.org/wiki/Intelligent_agent"] }
            ],
            "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["h1", "h2", "[data-speakable='true']"] },
            "citation": [
                { "@type": "CreativeWork", "name": "Lighthouse Agentic Browsing Scoring", "url": "https://developer.chrome.com/docs/lighthouse/agentic-browsing/scoring" },
                { "@type": "CreativeWork", "name": "OpenAI Publishers and Developers FAQ", "url": "https://help.openai.com/en/articles/12627856-publishers-and-developers-faq" },
                { "@type": "CreativeWork", "name": "WAI-ARIA Authoring Practices", "url": "https://www.w3.org/WAI/ARIA/apg/" },
                { "@type": "CreativeWork", "name": "Lighthouse source: agent-accessibility-tree audit", "url": "https://github.com/GoogleChrome/lighthouse/blob/main/core/audits/agentic/agent-accessibility-tree.js" },
                { "@type": "CreativeWork", "name": "Lighthouse source: ard-schema audit", "url": "https://github.com/GoogleChrome/lighthouse/blob/main/core/audits/agentic/ard-schema.js" }
            ]
        },
        {
            "@type": "FAQPage",
            "@id": "https://www.pandacodegen.com/blog/agentic-browsing-pagespeed-score#faq",
            "mainEntity": postFAQs.map(faq => ({
                "@type": "Question",
                "name": faq.question,
                "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
            }))
        },
        {
            "@type": "WebPage",
            "@id": "https://www.pandacodegen.com/blog/agentic-browsing-pagespeed-score#webpage",
            "url": "https://www.pandacodegen.com/blog/agentic-browsing-pagespeed-score",
            "name": pilotTitle,
            "description": "What Lighthouse's Agentic Browsing score checks, what 0 of 3 means, and how to fix each of the three checks.",
            "isPartOf": { "@id": "https://www.pandacodegen.com/#website" },
            "datePublished": "2026-06-19T00:00:00-05:00",
            "dateModified": "2026-12-15T00:00:00-05:00",
            "inLanguage": "en-US"
        },
    ]
};

export default function AgenticBrowsingPage() {
    return (
        <main className="bg-paper min-h-screen overflow-x-hidden">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

            <section className="relative pt-24 md:pt-40 pb-10 px-6">
                <div className="max-w-3xl mx-auto">
                    <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/agentic-browsing-pagespeed-score#breadcrumb"} items={postCrumbs("agentic-browsing-pagespeed-score", "Lighthouse agentic browsing score")} />
                    <div className="mb-10">
                        <div data-article-hero="split" data-article-hero-variant="nested">
                          <div data-article-hero-copy>
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-50 text-cognac border border-cognac/20 rounded-full text-xs font-semibold mb-4">
                            <Bot className="w-3 h-3" /> AI Search
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-charcoal leading-tight mb-4">
                            Lighthouse Agentic Browsing Score:{" "}
                            <span className="font-serif italic text-cognac">What 0 of 3 Means and How to Fix It</span>
                        </h1>
                        <p className="text-lg text-stone-600 leading-relaxed mb-6" data-speakable="true">
                            Lighthouse&apos;s Agentic Browsing score counts how many of its checks a page passes. Most sites are scored on three: a well-formed accessibility tree, a layout that holds still and an llms.txt file. So 0 of 3 means all three failed on that page. It doesn&apos;t measure rankings, AI answers or sales. Here&apos;s what each check tests and how to fix it.
                        </p>
                        <BlogAuthor
                            postId="agentic-browsing-pagespeed-score" published="2026-06-19"
                            readTime="13 min read"
                            bio="Hassan builds and migrates Next.js sites, and writes down how rendering, accessibility, layout stability and performance get signed off."
                            linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/"
                        />
                          </div>
                          <div data-article-hero-screen>
                        <BlogCoverFigure id="agentic-browsing-pagespeed-score" />
                          </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="px-6 pb-20">
                <article className="max-w-3xl mx-auto bg-white rounded-2xl border border-stone-200 shadow-xs px-8 py-10 md:px-14">

                    {/* Short Answer box */}
                    <div className="mb-10 p-6 bg-stone-50 border border-stone-200 rounded-2xl" data-speakable="true">
                        <p className="font-bold text-charcoal mb-3 text-sm uppercase tracking-wide">The Short Answer</p>
                        <ul className="space-y-2 text-sm text-stone-700">
                            <li className="flex items-start gap-2"><Sparkles className="w-4 h-4 text-cognac mt-0.5 shrink-0" /> Agentic Browsing is an experimental Lighthouse category. PageSpeed Insights shows it as a fraction, such as 2 of 3, not a 0-to-100 score.</li>
                            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" /> Seven audits sit in the category. Three count for most sites: the accessibility tree, layout shift and llms.txt. The three WebMCP audits and the ARD audit show &ldquo;not applicable&rdquo; until you set them up.</li>
                            <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-cognac mt-0.5 shrink-0" /> The accessibility tree is the common failure. In our 30 November 2026 test of 30 live sites, 17 failed it. The fix is in the markup: real buttons, labels and names.</li>
                            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" /> It&apos;s worth fixing a failed accessibility tree, because the same fix helps people who use screen readers. WebMCP and ARD can wait.</li>
                            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" /> Rechecked on 15 December 2026: PageSpeed Insights runs Lighthouse 13.8.0, and the category holds the same seven audits.</li>
                        </ul>
                    </div>

                    <BlogHeader id="what-is-agentic-browsing">What is Agentic Browsing in Lighthouse?</BlogHeader>
                    <BlogText>
                        Agentic browsing means software using a website for a person: reading the page, clicking
                        and filling in forms. That&apos;s different from an AI crawler, which fetches pages to index
                        them or train a model. Lighthouse&apos;s Agentic Browsing category checks whether a page is
                        built so that kind of software can read and use it.
                    </BlogText>
                    <BlogText>
                        Chrome doesn&apos;t describe it as a Google ranking signal. Its documentation calls the
                        category experimental and says the aim is to gather data and give actionable signals rather
                        than a definitive ranking. A pass doesn&apos;t certify your site for every agent, and it
                        doesn&apos;t show that an agent finished a task. Each result belongs to one page, one date and
                        one Lighthouse version, so write all three down.
                    </BlogText>
                    <BlogText>
                        Is it worth fixing? Yes, when the accessibility tree fails. That fix helps people using
                        screen readers today as well as software agents, and it changes the code underneath, not how
                        the page looks. Names on your own buttons, labels on your forms and image sizes are usually
                        content or settings changes. Controls your theme or builder generates need a template change,
                        and some builders won&apos;t allow one. Fix the failing elements first, and rebuild only when
                        the platform blocks the fix.
                    </BlogText>

                    <BlogHeader id="the-three-checks">Which three checks make up the score?</BlogHeader>
                    <BlogText>
                        {/* 8 Oct 2026: Lighthouse 13.5.0 (18 Sep 2026) added ard-schema as a seventh audit.
                            15 Dec 2026: PSI API runs on pandacodegen.com and astepabovemed.com report Lighthouse 13.8.0, same seven audits. */}
                        Seven audits sit in the category, and most sites are scored on three of them: the
                        accessibility tree, layout shift and llms.txt. The other four, three WebMCP audits and an
                        Agentic Resource Discovery (ARD) audit, report &ldquo;not applicable&rdquo; on any site that
                        hasn&apos;t set them up, which today is nearly every site, so they drop out of the count.
                    </BlogText>

                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left text-sm">
                            <caption className="mb-3 text-left text-sm text-stone-500">
                                Audits returned by the PageSpeed Insights API under the agentic-browsing category,
                                first verified 29 August 2026 and rechecked 8 October, 30 November and 15 December 2026
                                (Lighthouse 13.8.0). Audit identifiers are Google&apos;s own.
                            </caption>
                            <thead>
                                <tr className="border-b border-stone-300">
                                    <th scope="col" className="p-3 font-semibold text-charcoal">Audit</th>
                                    <th scope="col" className="p-3 font-semibold text-charcoal">Counts for most sites</th>
                                    <th scope="col" className="p-3 font-semibold text-charcoal">What it looks at</th>
                                </tr>
                            </thead>
                            <tbody className="text-stone-600">
                                <tr className="border-b border-stone-200"><td className="p-3"><code>agent-accessibility-tree</code></td><td className="p-3">Yes</td><td className="p-3">Whether the accessibility tree is well-formed: names, labels, structure</td></tr>
                                <tr className="border-b border-stone-200"><td className="p-3"><code>cumulative-layout-shift</code></td><td className="p-3">Yes</td><td className="p-3">Whether the layout stays still while it loads</td></tr>
                                <tr className="border-b border-stone-200"><td className="p-3"><code>llms-txt</code></td><td className="p-3">Yes</td><td className="p-3">Whether an llms.txt file follows the recommendations</td></tr>
                                <tr className="border-b border-stone-200"><td className="p-3"><code>webmcp-form-coverage</code></td><td className="p-3">No</td><td className="p-3">Not applicable without WebMCP</td></tr>
                                <tr className="border-b border-stone-200"><td className="p-3"><code>webmcp-registered-tools</code></td><td className="p-3">No</td><td className="p-3">Not applicable without WebMCP</td></tr>
                                <tr className="border-b border-stone-200"><td className="p-3"><code>webmcp-schema-validity</code></td><td className="p-3">No</td><td className="p-3">Not applicable without WebMCP</td></tr>
                                <tr><td className="p-3"><code>ard-schema</code></td><td className="p-3">No</td><td className="p-3">Whether an ARD manifest (/.well-known/ard.json) is valid. Not applicable if you don&apos;t publish one</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogText>
                        This is why two sites can show different denominators and neither is broken. Set up WebMCP
                        or publish an ARD manifest and the count grows. Skip both, as almost everyone has, and
                        you&apos;re scored out of three.
                    </BlogText>
                    <BlogText>
                        Lighthouse 13.5.0, released September 18, 2026, added the ARD audit. Lighthouse 13.6.0,
                        released October 27, 2026, looks for the manifest at /.well-known/ard.json or a
                        rel=&quot;ard&quot; link. Chrome&apos;s scoring page didn&apos;t mention ARD when we read it on
                        15 December 2026. The audit is in the Lighthouse source and in the API results.
                    </BlogText>

                    <h3 className="mt-8 mb-3 text-xl font-bold text-charcoal">What 30 live sites scored</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left text-sm">
                            <caption className="mb-3 text-left text-sm text-stone-500">
                                How many of the sites we tested passed each check. PageSpeed Insights API, mobile,
                                30 November 2026, Lighthouse 13.6.0, 30 live sites, 10 per group. We haven&apos;t rerun
                                this sample on 13.8.0. No site is named. The framework group came from a public
                                top-sites list, so those are larger organisations than the other two groups, and eight
                                of the ten WordPress sites are small medical practices. A small sample; it doesn&apos;t
                                generalise to every site on a platform.
                            </caption>
                            <thead>
                                <tr className="border-b border-stone-300">
                                    <th scope="col" className="p-3 font-semibold text-charcoal">Group</th>
                                    <th scope="col" className="p-3 font-semibold text-charcoal">Accessibility tree</th>
                                    <th scope="col" className="p-3 font-semibold text-charcoal">Layout shift</th>
                                    <th scope="col" className="p-3 font-semibold text-charcoal">llms.txt (where scored)</th>
                                    <th scope="col" className="p-3 font-semibold text-charcoal">Every scored check</th>
                                </tr>
                            </thead>
                            <tbody className="text-stone-600">
                                <tr className="border-b border-stone-200"><td className="p-3">WordPress (10)</td><td className="p-3">1 of 10</td><td className="p-3">4 of 10</td><td className="p-3">5 of 7</td><td className="p-3">1 of 10</td></tr>
                                <tr className="border-b border-stone-200"><td className="p-3">Wix, Squarespace, Webflow (10)</td><td className="p-3">6 of 10</td><td className="p-3">8 of 10</td><td className="p-3">4 of 4</td><td className="p-3">4 of 10</td></tr>
                                <tr><td className="p-3">Next.js, Astro, Nuxt (10)</td><td className="p-3">6 of 10</td><td className="p-3">9 of 10</td><td className="p-3">5 of 6</td><td className="p-3">4 of 10</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogText>
                        The accessibility tree is where sites fail: 17 of the 30 failed it, against 9 that failed
                        layout shift. Only 9 of the 30 passed every check that was scored. Sites without an
                        llms.txt file were marked not applicable for that check, so a missing file didn&apos;t count
                        against them; 3 of the 17 sites with a file failed it. The common failure isn&apos;t a missing
                        AI file. It&apos;s page structure software can&apos;t read, and no file fixes that.
                    </BlogText>

                    <BlogHighlight>
                        What 0 of 3 doesn&apos;t mean. It doesn&apos;t mean assistants can&apos;t see your site, that
                        you&apos;re missing from AI answers, or that you&apos;re losing customers. None of those are
                        measured here. It means three specific checks failed on one URL.
                    </BlogHighlight>

                    <BlogHeader id="what-well-formed-means">What does &ldquo;well-formed&rdquo; actually mean?</BlogHeader>
                    <BlogText>
                        It means no violation of thirty-three named rules. We read the audit&apos;s source:{" "}
                        <code>core/audits/agentic/agent-accessibility-tree.js</code> on the Lighthouse main branch,
                        checked 4 September, 30 November and 15 December 2026. On the last read the branch was at
                        version 13.8.0 and the list still had thirty-three rules. The audit takes the axe-core
                        violations already collected for the accessibility category and filters them to that list.
                    </BlogText>
                    <BlogText>
                        The list runs from <code>button-name</code>, <code>link-name</code> and <code>label</code>{" "}
                        through the ARIA family, such as <code>aria-required-attr</code> and{" "}
                        <code>aria-valid-attr-value</code>, to <code>tabindex</code>,{" "}
                        <code>autocomplete-valid</code> and <code>svg-img-alt</code>. You can count them yourself in
                        the file.
                    </BlogText>
                    <BlogHighlight>
                        Scoring is binary. The line is <code>score: Number(items.length === 0)</code>, so one violation
                        of any one of the thirty-three scores the audit zero.
                    </BlogHighlight>
                    <BlogText>
                        So a site with a single unnamed icon link and an otherwise clean structure fails exactly
                        like a site built from unlabelled divs. If you&apos;re looking at a failing audit, open the
                        table. It lists the failing rule, and Lighthouse shows only the first offending element per
                        rule, so the visible list is shorter than the real one.
                    </BlogText>

                    <BlogHeader id="why-the-accessibility-tree-matters">Why does the accessibility tree matter to an agent?</BlogHeader>
                    <BlogText>
                        An agent reads your page through much the same structure a screen reader uses: the headings,
                        the roles, the names on your controls and the labels on your form fields. OpenAI says its
                        Atlas agent uses ARIA labels and roles to work out structure and controls. Semantic markup
                        used to be filed under accessibility. It&apos;s now also how a machine reads the page, which
                        is why this check sits in the category.
                    </BlogText>
                    <BlogText>
                        The phrase &ldquo;well-formed accessibility tree&rdquo; is Lighthouse&apos;s own. WAI-ARIA 1.2,
                        a W3C Recommendation since 6 June 2023, defines the tree itself as a{" "}
                        <a
                            href="https://www.w3.org/TR/wai-aria-1.2/#dfn-accessibility-tree"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-cognac hover:underline"
                        >
                            &ldquo;tree of accessible objects that represents the structure of the user interface&rdquo;
                        </a>
                        . The same specification names six kinds of assistive technology, and five of them aren&apos;t
                        screen readers: magnifiers, text-to-speech, speech recognition, alternate input devices and
                        alternate pointing devices. The tree has always been the way to use a page without looking at
                        it. Agents are one more reader.
                    </BlogText>

                    <BlogHeader id="fix-each-check">How do you fix each of the three?</BlogHeader>
                    <BlogText>
                        Read which audit failed before touching anything. The three checks have nothing in common,
                        so the wrong fix wastes the work. The table shows what each failure means and where the fix
                        sits.
                    </BlogText>

                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left text-sm">
                            <caption className="mb-3 text-left text-sm text-stone-500">Triage: read the report in this order.</caption>
                            <thead>
                                <tr className="border-b border-stone-300">
                                    <th scope="col" className="p-3 font-semibold text-charcoal">What the report shows</th>
                                    <th scope="col" className="p-3 font-semibold text-charcoal">Likely cause</th>
                                    <th scope="col" className="p-3 font-semibold text-charcoal">Fix</th>
                                    <th scope="col" className="p-3 font-semibold text-charcoal">How to check</th>
                                </tr>
                            </thead>
                            <tbody className="text-stone-600">
                                <tr className="border-b border-stone-200"><td className="p-3">Accessibility tree fails on button-name or link-name</td><td className="p-3">Icon buttons or links with no text</td><td className="p-3">Add visible text or an aria-label</td><td className="p-3">Re-run, then inspect the element in the DevTools Accessibility pane</td></tr>
                                <tr className="border-b border-stone-200"><td className="p-3">Fails on label</td><td className="p-3">A placeholder used as the only label</td><td className="p-3">Add a real label element</td><td className="p-3">Click the label: the field should take focus</td></tr>
                                <tr className="border-b border-stone-200"><td className="p-3">Fails on an aria-* rule</td><td className="p-3">The builder or a plugin adding invalid ARIA</td><td className="p-3">Remove the ARIA, or fix the template</td><td className="p-3">Re-run the report</td></tr>
                                <tr className="border-b border-stone-200"><td className="p-3">Layout shift above 0.1</td><td className="p-3">Images without dimensions, late banners, font swap</td><td className="p-3">Set width and height, reserve space</td><td className="p-3">The layout-shift list in PageSpeed Insights</td></tr>
                                <tr className="border-b border-stone-200"><td className="p-3">llms.txt fails</td><td className="p-3">A file that breaks the format, or a fetch that times out</td><td className="p-3">Publish a short file at the root</td><td className="p-3">Open /llms.txt in a browser</td></tr>
                                <tr><td className="p-3">WebMCP or ARD &ldquo;not applicable&rdquo;</td><td className="p-3">Not set up, which is normal</td><td className="p-3">Nothing</td><td className="p-3">Ignore for now</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <h3 className="mt-8 mb-3 text-xl font-bold text-charcoal">Accessibility tree is well-formed</h3>
                    <BlogText>
                        This fails when a control has no accessible name, a form field has no label, or ARIA is used
                        wrongly. The fix is ordinary semantic HTML: real buttons and links, labelled form fields and
                        alt text that describes the image. There&apos;s no AI-specific markup to add. A page-builder
                        site can fail because the builder outputs nested divs with click handlers where buttons and
                        links should be, so the fix is sometimes the template, not the page.
                    </BlogText>

                    <h3 className="mt-8 mb-3 text-xl font-bold text-charcoal">Cumulative Layout Shift</h3>
                    <BlogText>
                        The threshold is 0.1 or below. Layout shift comes from images and embeds without dimensions,
                        fonts that swap after paint, cookie banners and chat widgets injected late, and ads that
                        reserve no space. Set a width and height on media, reserve space for anything injected, and
                        load fonts so they don&apos;t reflow the page.
                    </BlogText>

                    <h3 className="mt-8 mb-3 text-xl font-bold text-charcoal">llms.txt follows recommendations</h3>
                    <BlogText>
                        This is one file at the root of your domain. In our 30 November 2026 run, sites with no file
                        were marked not applicable, so the check failed only where a file existed and broke the
                        format: 3 of the 17 sites that had one. On one site in our August run the fetch timed out,
                        which also counted as a fail. Our{" "}
                        <Link href="/blog/what-is-llms-txt" className="text-cognac hover:underline font-medium">llms.txt guide</Link>{" "}
                        covers the format.
                    </BlogText>

                    <BlogHeader id="check-yours">How do you check your own score?</BlogHeader>
                    <BlogText>
                        Open pagespeed.web.dev, enter your URL, choose Mobile, and read the Agentic Browsing figure
                        next to Performance. It takes about a minute and needs no account. If you run Lighthouse
                        yourself, Chrome&apos;s documentation says the category needs Chrome 150 or later.
                    </BlogText>
                    <BlogText>
                        Run it on the page you&apos;d want an assistant to describe, which is usually a service or
                        product page, not the home page. The audits run per URL, so a good home page score tells you
                        nothing about the page that sells. You can run the same test on a competitor&apos;s page. It
                        shows whether their page passes checks yours fails. It doesn&apos;t show who gets recommended
                        or how often either page is quoted.
                    </BlogText>

                    <BlogHeader id="test-with-an-agent">Test with a real agent in 20 minutes</BlogHeader>
                    <BlogText>
                        Test with a real agent by giving it three ordinary tasks on your site and logging what
                        happens. The Lighthouse report tells you which checks fail; an agent test shows whether
                        that stops a task. Treat it as a sample, not a measurement: results change with the tool,
                        its version and the wording you use.
                    </BlogText>
                    <BlogList items={[
                        "Pick three tasks: find a price, start a booking, send an enquiry.",
                        "Give each task to an agent-capable browser or assistant, word for word the same each time.",
                        "Log each one as completed, stuck (and where) or wrong result.",
                        "Repeat on three different days, then compare the stuck points with the Lighthouse failures.",
                    ]} />

                    <BlogHeader id="client-before-after">A client example: 3 of 3 after a rebuild</BlogHeader>
                    <BlogText data-speakable="true">
                        The PageSpeed Insights mobile report for astepabovemed.com from 19 November 2026 shows Agentic
                        Browsing at 3/3, with Performance 94, Accessibility 100, Best Practices 100 and SEO 100. Real-user
                        Core Web Vitals for the site passed: Largest Contentful Paint 1.7 s, Interaction to Next Paint
                        70 ms and Cumulative Layout Shift 0. We ran the Agentic Browsing checks again on 15 December
                        2026, on Lighthouse 13.8.0, and the home page still passed all three.
                    </BlogText>
                    <BlogText>
                        A Step Above Medical is a school that teaches phlebotomy and IV therapy classes. It ran on
                        WordPress until October 2026, and the old site passed one of the two checks that applied to
                        it, 1/2. We rebuilt it with Next.js, a content editor and a booking system, and it went live
                        on 20 October 2026. The full project is in the{" "}
                        <Link href="/work/a-step-above-medical" className="text-cognac hover:underline font-medium">A Step Above Medical case study</Link>.
                    </BlogText>
                    <figure className="my-8">
                        <Image
                            src="/proof/asam-agentic-browsing-2026-11-19.png"
                            alt="PageSpeed Insights mobile report for astepabovemed.com from November 19, 2026, showing Core Web Vitals passed and Agentic Browsing 3/3, with Performance 94, Accessibility 100, Best Practices 100 and SEO 100"
                            width={735}
                            height={727}
                            sizes="(max-width: 768px) 100vw, 735px"
                            loading="lazy"
                            className="mx-auto w-full max-w-[735px] h-auto rounded-xl border border-stone-200"
                        />
                        <figcaption className="text-xs text-stone-500 mt-2 text-center">
                            PageSpeed Insights, mobile, report from November 19, 2026, 6:37 PM, for an independent client
                            site published with the owner&apos;s permission. The earlier 1/2 result on the WordPress site
                            was not captured as a screenshot. Agentic Browsing measures whether an agent can read and use
                            the page; it is not evidence of AI citations or bookings.
                        </figcaption>
                    </figure>
                    <BlogText>
                        Our own home page, pandacodegen.com, also passed 3 of 3 on 15 December 2026. The screenshot
                        below is older and is kept as a record of that run only.
                    </BlogText>
                    <figure className="my-8">
                        <Image
                            src="/blog-images/agentic-browsing-3-of-3.png"
                            alt="Historical PageSpeed Insights screenshot for pandacodegen.com dated June 20, 2026, showing an Agentic Browsing ratio of 3 out of 3"
                            width={1920}
                            height={945}
                            sizes="(max-width: 768px) 100vw, 768px"
                            loading="lazy"
                            className="w-full h-auto rounded-xl border border-stone-200"
                        />
                        <figcaption className="text-xs text-stone-500 mt-2 text-center">
                            Historical PageSpeed Insights snapshot for pandacodegen.com, captured June 20, 2026 at 12:58 AM GMT+5 with Lighthouse 13.4.0 and HeadlessChromium 146.0.7680.177. It shows 3/3 and no field data.
                        </figcaption>
                    </figure>

                    <BlogHeader id="what-is-webmcp">What is WebMCP, and why is it &ldquo;not applicable&rdquo;?</BlogHeader>
                    <BlogText>
                        WebMCP is a proposed browser API that lets a site declare tools an agent can call, instead
                        of leaving the agent to guess from the page. It isn&apos;t the same thing as the Model Context
                        Protocol (MCP) that AI apps use to connect to outside tools, though the idea is similar.
                    </BlogText>
                    <BlogText>
                        Chrome&apos;s documentation, read on 15 December 2026, says the category needs Chrome 150 or
                        later and that WebMCP audits need registration for the WebMCP origin trial. Most sites
                        haven&apos;t registered, so the three WebMCP audits show not applicable and drop out of the
                        count.
                    </BlogText>
                    <BlogText>
                        For most sites the answer is to wait. An API behind an origin trial is still changing.
                        Prototype it only if you have a named journey and a specific agent in mind, with a security
                        review and someone who owns it. The sign to watch for is the WebMCP audits being scored on
                        ordinary sites.
                    </BlogText>

                    <BlogHeader id="llms-txt-truth">Does llms.txt help beyond the score?</BlogHeader>
                    <BlogText>
                        An llms.txt file is a voluntary summary of your site for AI tools. Lighthouse checks the
                        file&apos;s format when one exists, and that&apos;s all the check proves. It doesn&apos;t make
                        the file a Google Search requirement, and it doesn&apos;t show that any assistant reads it.
                        Publish one if you like, keep it short and factual, and check your server logs for requests
                        to it. The{" "}
                        <Link href="/blog/what-is-llms-txt" className="text-cognac hover:underline font-medium">llms.txt guide</Link>{" "}
                        has the detail, and the{" "}
                        <Link href="/blog/aeo-web-performance-glossary" className="text-cognac hover:underline font-medium">AEO and web performance glossary</Link>{" "}
                        defines the other terms used here.
                    </BlogText>

                    <BlogHeader id="what-to-do-now">What to do now</BlogHeader>
                    <BlogList items={[
                        "Run the report on the pages that take enquiries, bookings or orders, and note the date and Lighthouse version.",
                        "Fix accessibility-tree failures first. They affect people as well as agents.",
                        "Fix layout shift next: image dimensions, reserved space, font loading.",
                        "Add or correct llms.txt last. It's quick, and it's the check with the least effect outside the report.",
                        "Leave WebMCP and ARD until those audits are scored on ordinary sites.",
                        "Measure agent task completion, referrals and sales separately. The score doesn't show any of them.",
                    ]} />

                    <div className="my-6 rounded-r-xl border-l-4 border-cognac bg-stone-50 p-6">
                        <h3 className="font-bold text-charcoal">What to hand your developer</h3>
                        <p className="mt-2 text-sm text-stone-700 leading-relaxed">
                            &ldquo;Fix every failing Agentic Browsing check on [URL] using semantic HTML. Don&apos;t
                            change the visual design. Every interactive control needs an accessible name. Send me
                            the before and after reports and a list of the elements you changed.&rdquo;
                        </p>
                    </div>

                    <BlogText>
                        We build sites that pass these checks as part of normal delivery, and ongoing work sits
                        under our <Link href="/services/ai-seo" className="text-cognac hover:underline font-medium">AI SEO services</Link>.
                        If you&apos;d rather we fixed the failing checks, book a call.
                    </BlogText>

                    <div className="my-8 p-6 bg-stone-50 border border-stone-200 rounded-2xl text-center">
                        <CalModalButton className="inline-flex items-center gap-2 px-8 py-3 bg-cognac text-white font-bold rounded-full text-sm hover:bg-orange-600 transition-all">
                            Book a 15-min call <ArrowRight className="w-4 h-4" />
                        </CalModalButton>
                        <p className="text-xs text-stone-600 mt-3">Share your URL and the pages that matter. We&apos;ll scope the failing checks and what they can and can&apos;t show.</p>
                    </div>

                    <section className="mb-10 rounded-2xl border border-stone-200 bg-stone-50 p-6">
                        <h2 className="text-xl font-bold text-charcoal mb-3">Primary references</h2>
                        <ul className="space-y-2 text-sm">
                            <li><a className="text-cognac underline underline-offset-4" href="https://developer.chrome.com/docs/lighthouse/agentic-browsing/scoring" target="_blank" rel="noreferrer">Chrome: Lighthouse Agentic Browsing scoring</a> (checked December 15, 2026)</li>
                            <li><a className="text-cognac underline underline-offset-4" href="https://github.com/GoogleChrome/lighthouse/blob/main/core/audits/agentic/agent-accessibility-tree.js" target="_blank" rel="noreferrer">Lighthouse source: agent-accessibility-tree audit</a> and the <a className="text-cognac underline underline-offset-4" href="https://github.com/GoogleChrome/lighthouse/blob/main/core/config/default-config.js" target="_blank" rel="noreferrer">category config</a> (checked December 15, 2026, version 13.8.0)</li>
                            <li><a className="text-cognac underline underline-offset-4" href="https://github.com/GoogleChrome/lighthouse/blob/main/core/audits/agentic/ard-schema.js" target="_blank" rel="noreferrer">Lighthouse source: ard-schema audit</a> (checked November 30, 2026)</li>
                            <li><a className="text-cognac underline underline-offset-4" href="https://github.com/GoogleChrome/lighthouse/releases/tag/v13.6.0" target="_blank" rel="noreferrer">Lighthouse 13.6.0 release</a> (October 27, 2026)</li>
                            <li><a className="text-cognac underline underline-offset-4" href="https://www.w3.org/TR/wai-aria-1.2/" target="_blank" rel="noreferrer">W3C: WAI-ARIA 1.2</a> and <a className="text-cognac underline underline-offset-4" href="https://www.w3.org/WAI/ARIA/apg/" target="_blank" rel="noreferrer">WAI-ARIA Authoring Practices</a> (checked July 31, 2026)</li>
                            <li><a className="text-cognac underline underline-offset-4" href="https://help.openai.com/en/articles/12627856-publishers-and-developers-faq" target="_blank" rel="noreferrer">OpenAI: publishers and developers FAQ</a> (checked July 31, 2026)</li>
                        </ul>
                    </section>

                    <BlogFaq faqs={postFAQs} heading="Frequently Asked Questions" id="faq" />

                    <section className="mb-10 mt-8 md:mt-10">
                        <h2 className="text-xl font-bold text-stone-900 mb-3">Related Reading</h2>
                        <p className="text-stone-700 leading-relaxed mb-3">
                            For an adjacent commerce protocol, see our review of <Link href="/blog/google-universal-commerce-protocol-what-it-means-for-your-store" className="text-cognac hover:underline font-medium">Google&apos;s Universal Commerce Protocol</Link>. For a separate measurement problem, read <Link href="/blog/fix-meta-ad-tracking-2026" className="text-cognac hover:underline font-medium">how to investigate ad-tracking gaps</Link>. And for our bounded approach to AI-search eligibility, see <Link href="/ai-info" className="text-cognac hover:underline font-medium">how PandaCodeGen approaches AI search</Link>.
                        </p>
                    </section>

                    <TopicUpLink postId="agentic-browsing-pagespeed-score" />

                    <RelatedPosts currentPostId="agentic-browsing-pagespeed-score" />

                </article>
            </section>

        </main>
    );
}
