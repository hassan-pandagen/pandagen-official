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
// Later on 15 Dec 2026: shortened to 51 characters so search results don't cut it.
const pilotTitle = "Lighthouse Agentic Browsing Score: 0 of 3 Explained";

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
        modifiedTime: "2026-12-23T00:00:00-05:00",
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
            "dateModified": "2026-12-23T00:00:00-05:00",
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
            "dateModified": "2026-12-23T00:00:00-05:00",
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
                            Lighthouse Agentic Browsing Score: <span className="font-serif italic text-cognac">0 of 3 Explained</span>
                        </h1>
                        <p className="text-lg text-stone-600 leading-relaxed mb-6" data-speakable="true">
                            Agentic browsing is software using a website for a person: reading, clicking and filling in forms. PageSpeed Insights, Google&apos;s free page tester, now shows how ready a page is for that, as a fraction next to Performance. 0 of 3 means the page failed all three main checks. It doesn&apos;t measure rankings, AI answers or sales. Here&apos;s what each check tests and how to fix it.
                        </p>
                        <BlogAuthor
                            postId="agentic-browsing-pagespeed-score" published="2026-06-19"
                            readTime="8 min read"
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
                            <li className="flex items-start gap-2"><Sparkles className="w-4 h-4 text-cognac mt-0.5 shrink-0" /> Fix button names and form labels first. That&apos;s the accessibility tree check, which asks whether software can read your buttons and fields. It failed on 17 of the 30 live sites we tested. The same fix helps people who use screen readers.</li>
                            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" /> Then check that the page doesn&apos;t jump while it loads, and that your llms.txt file, a short text file that summarises your site for AI tools, follows the format if you have one.</li>
                            <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-cognac mt-0.5 shrink-0" /> Your score may be out of 2 or 4 instead. Without an llms.txt file, PageSpeed skips that check. Half the sites we tested got a score out of two.</li>
                            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" /> You can ignore anything marked &ldquo;not applicable&rdquo;. It doesn&apos;t count against you. To see your score, open pagespeed.web.dev, choose Mobile and look next to Performance.</li>
                            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" /> <span>Not doing it yourself? Copy <a href="#developer-brief" className="text-cognac underline">the brief for your developer</a>, or <a href="/contact" className="text-cognac underline">send us your address</a>.</span></li>
                        </ul>
                    </div>

                    <BlogHeader id="what-is-agentic-browsing">What is Agentic Browsing in Lighthouse?</BlogHeader>
                    <BlogText>
                        It&apos;s a set of checks that asks whether a page is built so that software acting for a person can read and use it. That&apos;s different from an AI crawler, which only collects pages. Lighthouse is Google&apos;s free page tester, and PageSpeed Insights runs it for you.
                    </BlogText>
                    <BlogText>
                        Chrome calls the category experimental and doesn&apos;t describe it as a Google ranking signal. A pass doesn&apos;t prove that an AI assistant finished a task on your site.
                    </BlogText>
                    <BlogText>
                        Is it worth fixing? Yes, when the accessibility tree fails. The fix changes the code underneath, not how the page looks. Button names, form labels and image sizes are often settings you can change yourself. Controls made by your theme or builder need a template change, and some builders won&apos;t allow one. Rebuild only when the platform blocks the fix.
                    </BlogText>

                    <BlogHeader id="the-three-checks">Which three checks make up the score?</BlogHeader>
                    <BlogText>
                        The three main ones are the accessibility tree, layout shift and llms.txt, though many sites are scored on only two. Lighthouse has seven checks in this category, and it skips any that don&apos;t apply to your page, and skipped checks don&apos;t count for or against you. So one site can show 1 of 2 and another 3 of 4, and both are normal.
                    </BlogText>

                    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Table: Which three checks make up the score?">
                        <table className="w-full border-collapse text-left text-sm">
                            <caption className="mb-3 text-left text-sm text-stone-500">
                                The seven checks PageSpeed Insights returns, December 2026 (Lighthouse 13.9.0). The names in code type are Google&apos;s own.
                            </caption>
                            <thead>
                                <tr className="border-b border-stone-300">
                                    <th scope="col" className="p-3 font-semibold text-charcoal">Audit</th>
                                    <th scope="col" className="p-3 font-semibold text-charcoal">When it counts</th>
                                    <th scope="col" className="p-3 font-semibold text-charcoal">What it looks at</th>
                                </tr>
                            </thead>
                            <tbody className="text-stone-600">
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head p-3 font-normal"><code>agent-accessibility-tree</code></th><td className="p-3">Always</td><td className="p-3">Whether software can read your buttons, links and form fields</td></tr>
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head p-3 font-normal"><code>cumulative-layout-shift</code></th><td className="p-3">Always</td><td className="p-3">Whether the layout stays still while it loads</td></tr>
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head p-3 font-normal"><code>llms-txt</code></th><td className="p-3">If you have the file</td><td className="p-3">Whether the file follows the expected format</td></tr>
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head p-3 font-normal"><code>webmcp-form-coverage</code></th><td className="p-3">If you use WebMCP</td><td className="p-3">Whether your forms are offered to AI assistants as ready-made actions</td></tr>
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head p-3 font-normal"><code>webmcp-registered-tools</code></th><td className="p-3">If you use WebMCP</td><td className="p-3">Which actions the page offers. Almost nobody has these yet</td></tr>
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head p-3 font-normal"><code>webmcp-schema-validity</code></th><td className="p-3">If you use WebMCP</td><td className="p-3">Whether each action is described in a valid way</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-normal"><code>ard-schema</code></th><td className="p-3">If you have an ARD file</td><td className="p-3">Whether /.well-known/ard.json, a list of what AI software can use on your site, is valid</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogText>
                        ARD (Agentic Resource Discovery) is an optional file that lists what AI software can use on your site. You may have the file without knowing it: all four Wix sites in our December test had one, and none of them did in November. 
                    </BlogText>

                    <h3 className="mt-8 mb-3 text-xl font-bold text-charcoal">What 30 live sites scored</h3>
                    <BlogText>
                        The accessibility tree is where sites fail. In our test, 17 of the 30 failed it and 5 failed layout shift.
                    </BlogText>

                    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Table: What 30 live sites scored">
                        <table className="w-full border-collapse text-left text-sm">
                            <caption className="mb-3 text-left text-sm text-stone-500">
                                How many sites passed each check. PageSpeed Insights, mobile, one run per site, 22 December 2026, Lighthouse 13.9.0. No site is named. The Next.js group are larger organisations, and eight of the ten WordPress sites are small medical practices, so this doesn&apos;t rank the platforms.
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
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head p-3 font-normal">WordPress (10)</th><td className="p-3">1 of 10</td><td className="p-3">7 of 10</td><td className="p-3">5 of 7</td><td className="p-3">1 of 10</td></tr>
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head p-3 font-normal">Wix, Squarespace, Webflow (10)</th><td className="p-3">6 of 10</td><td className="p-3">10 of 10</td><td className="p-3">4 of 4</td><td className="p-3">6 of 10</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-normal">Next.js, Astro, Nuxt (10)</th><td className="p-3">6 of 10</td><td className="p-3">8 of 10</td><td className="p-3">4 of 4</td><td className="p-3">5 of 10</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogText>
                        Only 12 of the 30 passed everything they were scored on. Half the sites had two checks that applied, ten had three and five had four.
                    </BlogText>
                    <BlogText>
                        We ran the same 30 sites on 30 November (Lighthouse 13.6.0). Every accessibility result was the same. Layout shift changed on five sites, so run that one more than once before you act on it. If your site is on a builder and fails, ask the builder&apos;s support whether you can edit the control before you pay for a rebuild.
                    </BlogText>
                    <BlogText>
                        Correction, 23 December 2026: our November table counted near-perfect layout shift scores as failures. It said 9 sites failed. By Lighthouse&apos;s own pass mark it was 4.
                    </BlogText>

                    <BlogHighlight>
                        0 of 3 doesn&apos;t mean assistants can&apos;t see your site or that you&apos;re losing customers. It means three checks failed on one page.
                    </BlogHighlight>

                    <BlogHeader id="what-well-formed-means">What does &ldquo;well-formed&rdquo; actually mean?</BlogHeader>
                    <BlogText>
                        It means the page breaks none of 33 rules about names, labels and structure. The accessibility tree is the version of your page that the browser gives to screen readers, and software agents can read it too. If a button is only an icon, the tree has no name for it, so nobody using the tree knows what it does. Our <Link href="/blog/web-accessibility-statistics-2026" className="text-cognac hover:underline">web accessibility statistics</Link> show how common these faults are.
                    </BlogText>
                    <BlogText>
                        One broken rule fails the whole check. A site with a single unnamed icon link fails the same way as a site where nothing is labelled. Open the check in the report to see which rule failed. It shows one example per rule, so there may be more of the same.
                    </BlogText>
                    <BlogText>
                        For developers: the rules are in <code>agent-accessibility-tree.js</code> in the Lighthouse source. They include <code>button-name</code>, <code>link-name</code>, <code>label</code> and the <code>aria-*</code> family, and they come from the axe-core results Lighthouse already collects.
                    </BlogText>

                    <BlogHeader id="fix-each-check">How do you fix each of the three?</BlogHeader>
                    <BlogText>
                        Open the report, see which check failed, and find it in this table. Do them in this order:
                        accessibility tree, layout shift, llms.txt.
                    </BlogText>

                    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Table: How do you fix each of the three?">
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
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head p-3 font-normal">Accessibility tree fails on button-name or link-name</th><td className="p-3">Icon buttons or links with no text</td><td className="p-3">Give the button or link a visible name, or ask your developer to add a hidden one (an aria-label)</td><td className="p-3">Re-run, then inspect the element in the DevTools Accessibility pane</td></tr>
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head p-3 font-normal">Fails on label</th><td className="p-3">A placeholder used as the only label</td><td className="p-3">Add a real label element</td><td className="p-3">Click the label: the field should take focus</td></tr>
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head p-3 font-normal">Fails on an aria-* rule</th><td className="p-3">The builder or a plugin adding faulty accessibility code (ARIA)</td><td className="p-3">Remove the ARIA, or fix the template</td><td className="p-3">Re-run the report</td></tr>
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head p-3 font-normal">The page jumps more than Google&apos;s limit (layout shift above 0.1)</th><td className="p-3">Images with no set size, late banners, fonts that change after loading</td><td className="p-3">Set width and height, and leave a gap for anything that loads late</td><td className="p-3">The layout-shift list in PageSpeed Insights</td></tr>
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head p-3 font-normal">llms.txt fails</th><td className="p-3">A file that breaks the format, or a fetch that times out</td><td className="p-3">Publish a short file at the root</td><td className="p-3">Open /llms.txt in a browser</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-normal">WebMCP or ARD &ldquo;not applicable&rdquo;</th><td className="p-3">Not set up, which is normal</td><td className="p-3">Nothing</td><td className="p-3">Ignore for now</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <h3 className="mt-8 mb-3 text-xl font-bold text-charcoal">Accessibility tree is well-formed</h3>
                    <BlogText>
                        This fails when a control has no accessible name, a form field has no label, or ARIA is used
                        wrongly. The fix is ordinary semantic HTML: real buttons and links, labelled form fields and
                        alt text that describes the image. There&apos;s no AI-specific markup to add.
                    </BlogText>
                    <BlogText>
                        A page-builder
                        site can fail because the builder outputs plain boxes that react to clicks where real buttons and links should be, so the fix is sometimes the template, not the page.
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
                        This is a voluntary text file that summarises your site for AI tools. If you don&apos;t have one, PageSpeed skips the check. If you have one that breaks the format, it fails: 2 of the 15 sites with a scored file did. A pass only proves the format is right. It doesn&apos;t show that any assistant reads the file, and Google says Search doesn&apos;t use it. Our <Link href="/blog/what-is-llms-txt" className="text-cognac hover:underline font-medium">llms.txt guide</Link> covers the format.
                    </BlogText>

                    <BlogHeader id="check-yours">How to audit your own site</BlogHeader>
                    <BlogList items={[
                        "Open pagespeed.web.dev, enter the page address and choose Mobile. It's free and needs no account.",
                        "Read the Agentic Browsing figure next to Performance, and open any check that failed.",
                        "Repeat it for the pages that bring enquiries, bookings or orders. Each page has its own score, so a good home page tells you nothing about them.",
                        "Write down the page, the date and the Lighthouse version. Google changes the checks between versions.",
                        "Fix, then run it again. Run it two or three times if layout shift failed, because that result moves between runs.",
                    ]} />
                    <BlogText>
                        If you use the tester built into Chrome instead, update Chrome first: the category needs version 150 or later.
                    </BlogText>

                    <BlogHeader id="test-with-an-agent">Test with a real agent (20 minutes a time)</BlogHeader>
                    <BlogText>
                        Give an AI assistant that can use a browser three ordinary tasks on your site and write down
                        what happens. The report tells you which checks fail. This shows whether that stops anyone.
                        Use a test enquiry, and don&apos;t let it pay for anything.
                    </BlogText>
                    <BlogList items={[
                        "Pick three tasks: find a price, start a booking, send an enquiry.",
                        "Give each task to the assistant, word for word the same each time.",
                        "Log each one as completed, stuck (and where) or wrong result.",
                        "Repeat on three different days, then compare the stuck points with the Lighthouse failures.",
                    ]} />

                    <BlogHeader id="client-before-after">A client example: 3 of 3 after a rebuild</BlogHeader>
                    <BlogText data-speakable="true">
                        A Step Above Medical went from 1 of 2 on its old WordPress site to 3 of 3 after a rebuild. The PageSpeed Insights mobile report from 19 November 2026 shows Agentic
                        Browsing at 3/3, with Performance 94, Accessibility 100, Best Practices 100 and SEO 100. Real-user
                        Core Web Vitals for the site passed: Largest Contentful Paint 1.7 s, Interaction to Next Paint
                        70 ms and Cumulative Layout Shift 0.
                    </BlogText>
                    <BlogText>
                        The home page passed all three checks again on
                        23 December 2026 (Lighthouse 13.9.0). The screenshot below is the 19 November report.
                    </BlogText>
                    <BlogText>
                        A Step Above Medical is a school that teaches phlebotomy and IV therapy classes. It ran on
                        WordPress until October 2026, and the old site passed one of the two checks that applied to
                        it, 1/2, because it had no llms.txt file to score.
                    </BlogText>
                    <BlogText>
                        We rebuilt it with Next.js, a content editor and a booking system, and it went live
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
                        Our own home page, pandacodegen.com, also passed 3 of 3 on 23 December 2026.
                    </BlogText>

                    <BlogHeader id="what-is-webmcp">What is WebMCP, and why is it &ldquo;not applicable&rdquo;?</BlogHeader>
                    <BlogText>
                        WebMCP is a proposed browser feature that lets a site offer ready-made actions to an AI assistant, such as "book a class", so it doesn&apos;t have to guess from the page. It&apos;s still a trial: sites have to register with Chrome to use it. If you haven&apos;t, PageSpeed skips the three WebMCP checks and your score doesn&apos;t drop.
                    </BlogText>
                    <BlogText>
                        Most sites can leave it for now. If you have a booking or quote form, it&apos;s worth one question to your developer: Chrome lets your developer mark a normal form as an action an AI assistant can use, <a href="https://developer.chrome.com/docs/ai/webmcp/declarative-api" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline font-medium">by adding a name and a description to it</a> (read 23 December 2026). If a plugin builds the form, ask its maker.
                    </BlogText>
                    <BlogText>
                        That feature, called WebMCP, isn&apos;t the same as the Model Context Protocol (MCP), which connects AI apps to outside tools. Our <Link href="/blog/aeo-web-performance-glossary" className="text-cognac hover:underline font-medium">AEO and web performance glossary</Link> defines the other terms used here.
                    </BlogText>

                    <div className="my-6 rounded-r-xl border-l-4 border-cognac bg-stone-50 p-6">
                        <h3 id="developer-brief" className="scroll-mt-28 font-bold text-charcoal">What to hand your developer</h3>
                        <p className="mt-2 text-sm text-stone-700 leading-relaxed">
                            &ldquo;Fix every failing Agentic Browsing check on [URL] using semantic HTML. Don&apos;t
                            change the visual design. Every interactive control needs an accessible name. Quote a fixed price first. Send me the before and after reports and a list of the elements you changed.&rdquo;
                        </p>
                    </div>

                    <BlogText>
                        We build sites that pass these checks as part of normal delivery, and ongoing work sits
                        under our <Link href="/services/ai-seo" className="text-cognac hover:underline font-medium">AI SEO services</Link>.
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
                            <li><a className="text-cognac underline underline-offset-4" href="https://developer.chrome.com/docs/lighthouse/agentic-browsing/scoring" target="_blank" rel="noreferrer">Chrome: Lighthouse Agentic Browsing scoring</a></li>
                            <li><a className="text-cognac underline underline-offset-4" href="https://github.com/GoogleChrome/lighthouse/blob/main/core/audits/agentic/agent-accessibility-tree.js" target="_blank" rel="noreferrer">Lighthouse source: agent-accessibility-tree audit</a> and the <a className="text-cognac underline underline-offset-4" href="https://github.com/GoogleChrome/lighthouse/blob/main/core/config/default-config.js" target="_blank" rel="noreferrer">category config</a></li>
                            <li><a className="text-cognac underline underline-offset-4" href="https://github.com/GoogleChrome/lighthouse/blob/main/core/audits/agentic/ard-schema.js" target="_blank" rel="noreferrer">Lighthouse source: ard-schema audit</a></li>
                            <li><a className="text-cognac underline underline-offset-4" href="https://github.com/GoogleChrome/lighthouse/releases/tag/v13.9.0" target="_blank" rel="noreferrer">Lighthouse 13.9.0 release</a> (December 17, 2026)</li>
                            <li><a className="text-cognac underline underline-offset-4" href="https://www.w3.org/TR/wai-aria-1.2/" target="_blank" rel="noreferrer">W3C: WAI-ARIA 1.2</a> and <a className="text-cognac underline underline-offset-4" href="https://www.w3.org/WAI/ARIA/apg/" target="_blank" rel="noreferrer">WAI-ARIA Authoring Practices</a></li>
                            <li><a className="text-cognac underline underline-offset-4" href="https://github.com/hassan-pandagen/pandagen-official/tree/main/docs/research/datasets/agentic-30-sites-2026-12" target="_blank" rel="noreferrer">Our 30-site results, per site</a></li>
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
