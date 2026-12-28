import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowRight, CheckCircle2, AlertTriangle, Bot, FileText } from "lucide-react";
import Link from "next/link";
import lazyLoad from "next/dynamic";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogHeader, BlogText, BlogList, BlogAuthor, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import type { Metadata } from "next";

export const dynamic = "force-static";

const postFAQs = blogPosts.find(p => p.id === "what-is-llms-txt")?.faqs ?? [];

const RelatedPosts = lazyLoad(() => import("@/components/ui/RelatedPosts"));

const TITLE = "What Is llms.txt? Here Is Ours, and Who Actually Reads It";
const DESC =
    "llms.txt explained with our real, live file: the format, who actually reads it in 2026, and the two vendor claims everyone repeats that have no source.";
const URL_PATH = "/blog/what-is-llms-txt";
const CANONICAL = `https://www.pandacodegen.com${URL_PATH}`;

export const metadata: Metadata = {
    title: "What Is llms.txt? Real Example + Who Reads It (2026)",
    description: DESC,
    alternates: { canonical: URL_PATH },
    keywords: [
        "what is llms.txt",
        "llms.txt example",
        "llms.txt file",
        "llms-full.txt",
        "llms.txt vs robots.txt",
        "does google use llms.txt",
        "how to create llms.txt",
        "llms.txt ai search",
    ],
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    openGraph: {
        title: TITLE,
        description: DESC,
        type: "article",
        publishedTime: "2026-09-13T00:00:00-05:00",
        modifiedTime: "2026-12-22T00:00:00-05:00",
        authors: ["Hassan Jamal"],
        url: CANONICAL,
        images: [ogImageForPath(URL_PATH)],
    },
    twitter: {
        card: "summary_large_image",
        title: TITLE,
        description: "What llms.txt is, our real live file, and which of the widely repeated vendor claims actually hold up.",
    },
};

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${CANONICAL}#article`,
            "headline": TITLE,
            "description": DESC,
            "image": ogImageUrlForPath(URL_PATH),
            "datePublished": "2026-09-13T00:00:00-05:00",
            "dateModified": "2026-12-22T00:00:00-05:00",
            "author": {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                "name": "Hassan Jamal",
                "jobTitle": "Co-founder and Lead Engineer",
                "url": "https://www.pandacodegen.com/about/hassan",
                "knowsAbout": ["Answer engine optimization", "AI crawlers", "Next.js", "Structured data", "Technical SEO"],
                "image": { "@type": "ImageObject", "url": "https://www.pandacodegen.com/team/hassan.png", "width": 400, "height": 400 },
                "sameAs": ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"]
            },
            "publisher": { "@id": "https://www.pandacodegen.com/#organization" },
            "mainEntityOfPage": { "@type": "WebPage", "@id": `${CANONICAL}#webpage` },
            "articleSection": "AEO",
            "keywords": ["llms.txt", "llms-full.txt", "AI crawlers", "answer engine optimization", "robots.txt"],
            "inLanguage": "en-US",
            "timeRequired": "PT9M",
            "about": [
                { "@type": "Thing", "name": "llms.txt" },
                { "@type": "Thing", "name": "Answer Engine Optimization" },
                { "@type": "Thing", "name": "Google Search", "sameAs": ["https://www.google.com"] },
                { "@type": "Thing", "name": "Web crawler", "sameAs": ["https://en.wikipedia.org/wiki/Web_crawler"] }
            ],
            "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["h1", "h2", "[data-speakable='true']"] },
            "citation": [
                { "@type": "CreativeWork", "name": "The llms.txt proposal", "url": "https://llmstxt.org" },
                { "@type": "CreativeWork", "name": "Google guidance on generative AI features", "url": "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" },
                { "@type": "CreativeWork", "name": "Ahrefs: We Analyzed 137K Sites: 97% of llms.txt Files Never Get Read", "url": "https://ahrefs.com/blog/llmstxt-study/" }
            ]
        },
        {
            "@type": "FAQPage",
            "@id": `${CANONICAL}#faq`,
            "mainEntity": postFAQs.map(faq => ({
                "@type": "Question",
                "name": faq.question,
                "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
            }))
        },
        {
            "@type": "WebPage",
            "@id": `${CANONICAL}#webpage`,
            "url": CANONICAL,
            "name": TITLE,
            "description": DESC,
            "isPartOf": { "@id": "https://www.pandacodegen.com/#website" },
            "datePublished": "2026-09-13T00:00:00-05:00",
            "dateModified": "2026-12-22T00:00:00-05:00",
            "inLanguage": "en-US"
        },
    ]
};

const linkClass =
    "font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac";

export default function WhatIsLlmsTxtPage() {
    return (
        <main className="bg-paper min-h-screen overflow-x-hidden">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

            <section className="relative pt-24 md:pt-40 pb-10 px-6">
                <div className="max-w-3xl mx-auto">
                    <Breadcrumb schemaId={`${CANONICAL}#breadcrumb`} items={postCrumbs("what-is-llms-txt", "What is llms.txt")} />
                    <div className="mb-10">
                        <div data-article-hero="split" data-article-hero-variant="nested">
                          <div data-article-hero-copy>
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-50 text-cognac border border-cognac/20 rounded-full text-xs font-semibold mb-5">
                            <Bot className="w-3 h-3" /> AI Search
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-charcoal leading-tight mb-4">
                            What Is llms.txt? <span className="font-serif italic text-cognac">Here Is Ours, and Who Actually Reads It</span>
                        </h1>
                        <p className="text-lg text-stone-600 leading-relaxed mb-6" data-speakable="true">
                            llms.txt is a plain text file that tells AI tools who you are and which of your pages
                            matter. Google Search doesn&apos;t use it, and most of these files are never opened. This
                            page helps you decide whether to bother, shows our real one, and gives the steps for
                            Shopify, Wix, Squarespace, Webflow, WordPress and Next.js.
                        </p>
                        <BlogAuthor
                            postId="what-is-llms-txt" published="2026-09-13"
                            readTime="9 min read"
                            bio="Hassan builds and migrates Next.js sites, and writes down what actually moves machine readability rather than what sounds like it should."
                            linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/"
                        />
                          </div>
                          <div data-article-hero-screen>
                        <BlogCoverFigure id="what-is-llms-txt" />
                          </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="px-6 pb-20">
                <article className="max-w-3xl mx-auto bg-white rounded-2xl border border-stone-200 shadow-xs px-8 py-10 md:px-14">

                    <div className="mb-10 p-6 bg-stone-50 border border-stone-200 rounded-2xl" data-speakable="true">
                        <p className="font-bold text-charcoal mb-3 text-sm uppercase tracking-wide">The Short Answer</p>
                        <ul className="space-y-2 text-sm text-stone-700">
                            <li className="flex items-start gap-2"><FileText className="w-4 h-4 text-cognac mt-0.5 shrink-0" /> llms.txt is a plain Markdown file at yoursite.com/llms.txt. It gives AI systems a short summary of who you are and where your important pages live.</li>
                            <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" /> Google Search doesn&apos;t use it, and says so in its own documentation.</li>
                            <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" /> Most files are never opened. Of the llms.txt files Ahrefs tracked, 97% got no requests at all in May 2026.</li>
                            {/* Lighthouse core/audits/agentic/llms-txt.js marks a missing file (4xx) not applicable, so it checks a file you publish; it does not reward having one. Re-read 22 Dec 2026. */}
                            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" /> It&apos;s cheap if you keep it accurate, but an outdated one can repeat the wrong answer. Publish it after your pages are readable, and don&apos;t expect traffic from it.</li>
                        </ul>
                    </div>

                    <BlogHeader id="do-i-need-one">Do I need an llms.txt file?</BlogHeader>
                    <BlogText>
                        No website needs one. You won&apos;t lose Google rankings without it, and Lighthouse marks a
                        missing file as not applicable, not failed. It&apos;s worth about twenty minutes if your facts
                        are settled and someone will keep them current. Skip it for now if either of those isn&apos;t true.
                    </BlogText>
                    <BlogList items={[
                        "Worth it if you publish documentation, an API or a product that people use through AI coding tools. Claude Code was the second-biggest AI fetcher of these files in Ahrefs' study, covered below.",
                        "Worth it if your business is easy to describe wrongly: a shared name, a recent change of offer, or prices that old articles get wrong. The file gives you one short, correct page to point any tool at.",
                        "Skip it if your main pages can't be read without JavaScript, if robots.txt blocks the crawlers you want, or if nobody will update the file when a price changes. Fix those first, because an outdated file repeats the wrong answer.",
                    ]} />

                    <BlogHeader id="what-is-it">What is llms.txt, exactly?</BlogHeader>
                    <BlogText>
                        llms.txt is a Markdown file at yoursite.com/llms.txt that tells AI systems what your site is
                        about and which pages matter. Jeremy Howard of Answer.AI proposed it in September 2024. The
                        format is simple, so a language model can read it in one pass.
                    </BlogText>
                    <BlogText>
                        {/* llmstxt.org v2.1 re-read 22 Dec 2026: H1 is "the only required section"; blockquote, optional detail, then zero or more H2 file lists. No size limit is given. */}
                        The <a href="https://llmstxt.org" target="_blank" rel="noopener noreferrer" className={linkClass}>llmstxt.org specification</a>{" "}
                        describes four parts: an H1 with your name (the only required one), a blockquote summary, any
                        optional detail, then H2 sections containing annotated links. This is a complete, valid file:
                    </BlogText>
                    <pre className="my-6 overflow-x-auto rounded-xl border border-stone-200 bg-stone-50 p-5 text-sm leading-relaxed text-stone-700" tabIndex={0} role="region" aria-label="Example llms.txt file"><code>{`# Your Business Name

> One paragraph: what you do, who it's for and where you work.

- Prices start at: the same figure as your pricing page
- Last checked: the date you last compared this with your site

## Main pages

- [Services](https://yoursite.com/services): what you offer
- [Pricing](https://yoursite.com/pricing): current prices
- [Contact](https://yoursite.com/contact): how to reach you`}</code></pre>
                    <BlogText>
                        Why keep a separate file when the same facts are on your pages? It&apos;s much smaller. On 22
                        December 2026 our homepage was 378 KB of HTML before compression, most of it layout and scripts.
                        Our llms.txt was 53 KB, and nearly all of it is facts and links. A tool that opens the file
                        gets to the facts sooner.
                    </BlogText>

                    <h3 id="llms-full" className="mt-8 mb-3 text-xl font-bold text-charcoal">Do you need llms-full.txt as well?</h3>
                    <BlogText>
                        {/* 22 Dec 2026: llmstxt.org still does not define llms-full.txt. platform.claude.com and docs.perplexity.ai both return 200 as text/plain. Ours has existed since 28 Nov 2026 and is built from the /ai-info sections. */}
                        Usually not. llms.txt is an index, while <strong>llms-full.txt</strong> puts the full text into
                        one file so a tool can read everything in a single request. The specification doesn&apos;t
                        define it, but it&apos;s common for documentation.{" "}
                        <a href="https://platform.claude.com/llms-full.txt" target="_blank" rel="noopener noreferrer" className={linkClass}>Anthropic</a>{" "}
                        and{" "}
                        <a href="https://docs.perplexity.ai/llms-full.txt" target="_blank" rel="noopener noreferrer" className={linkClass}>Perplexity</a>{" "}
                        both publish one for their developer docs. We publish{" "}
                        <a href="https://www.pandacodegen.com/llms-full.txt" className={linkClass}>our own</a> too, because
                        it&apos;s built automatically from our{" "}
                        <Link href="/ai-info" className={linkClass}>company facts page</Link> and takes no extra work. If
                        you&apos;d have to maintain a second file by hand, skip it.
                    </BlogText>

                    <BlogHeader id="vs-robots">llms.txt vs robots.txt vs sitemap.xml</BlogHeader>
                    <BlogText>
                        robots.txt sets crawl rules, sitemap.xml lists your URLs, and llms.txt explains what your site
                        means. None of them replaces the others. Set up robots.txt and sitemap.xml first, because
                        search engines do use those.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="robots.txt, sitemap.xml and llms.txt compared">
                        <table className="w-full min-w-[560px] text-left text-sm">
                            <thead>
                                <tr className="border-b border-stone-300">
                                    <th scope="col" className="p-3 font-semibold text-charcoal">File</th>
                                    <th scope="col" className="p-3 font-semibold text-charcoal">What it answers</th>
                                    <th scope="col" className="p-3 font-semibold text-charcoal">Does Google Search use it?</th>
                                </tr>
                            </thead>
                            <tbody className="text-stone-600">
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head p-3 font-semibold">robots.txt</th><td className="p-3">Which parts of the site may a crawler request?</td><td className="p-3">Yes</td></tr>
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head p-3 font-semibold">sitemap.xml</th><td className="p-3">Which pages exist, and when did they change?</td><td className="p-3">Yes</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-semibold">llms.txt</th><td className="p-3">Who are you, and which pages matter most?</td><td className="p-3">No</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader id="who-reads-it">Who actually reads llms.txt in 2026?</BlogHeader>
                    <BlogText>
                        Few systems are confirmed readers. Google Search doesn&apos;t use llms.txt, and we found no
                        official statement that ChatGPT, Claude or Perplexity look for it when answering a question.
                        The best public evidence is server logs, and they show that most files are never requested.
                    </BlogText>
                    {/* 22 Dec 2026: "Cursor, GitHub Copilot and RAG frameworks read llms.txt when present" removed, because no official source says so. Replaced with what Ahrefs' logs show. */}
                    <BlogList items={[
                        <>{"Google Search: no. Google's "}<a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" target="_blank" rel="noopener noreferrer" className={linkClass}>AI optimization guide</a>{" says you don't need to create machine readable files, AI text files or Markdown to appear in Google Search, including its generative AI features, because Search doesn't use them. It also says it's fine to keep an llms.txt for other systems."}</>,
                        <>{"Google Lighthouse: it checks the format. The Agentic Browsing category, shown inside PageSpeed Insights, tests an llms.txt you publish and skips sites without one. In "}<Link href="/blog/agentic-browsing-pagespeed-score" className={linkClass}>our 30-site test</Link>{" on 30 November 2026, 17 sites had a file and 3 of those failed the check."}</>,
                        "OpenAI: we found no commitment to use it. Its GPTBot crawler did fetch more llms.txt files than any other AI bot in Ahrefs' study.",
                        "AI coding tools: some do fetch it. Claude Code came second among AI bots in the same study. Ahrefs' explanation is that AI tools open the file when a link, an index or the user's own instruction points them to it.",
                        "Perplexity and Anthropic: both publish an llms.txt for their own documentation. That often gets repeated as proof that their assistants read yours. Publishing a file and reading other people's are different things, and we found no official statement of the second.",
                    ]} />
                    <InsightBox variant="warning" label="97% of the files got no requests">
                        Ahrefs&apos;{" "}
                        <a href="https://ahrefs.com/blog/llmstxt-study/" target="_blank" rel="noopener noreferrer" className={linkClass}>study of 137,210 domains</a>,
                        published 15 June 2026, found that 28% of them had an llms.txt. They all use Ahrefs&apos;
                        analytics, so the figure for the whole web is probably lower. Of the files it found, <strong>97% received no requests of any kind in May 2026</strong>. OAI-SearchBot,
                        PerplexityBot and Claude&apos;s search crawler together made what Ahrefs calls &ldquo;a couple
                        of hundred&rdquo; requests.
                    </InsightBox>
                    <BlogText>
                        So why bother? Because it costs about twenty minutes, and it gives you one accurate page to hand
                        to any tool. You can paste the link into ChatGPT or Claude yourself, or give it to a supplier who
                        works with AI tools. That&apos;s the use you control. Being discovered through the file is
                        possible, but don&apos;t plan around it.
                    </BlogText>

                    <BlogHeader id="ours">Our real llms.txt, section by section</BlogHeader>
                    <BlogText>
                        <a href="https://www.pandacodegen.com/llms.txt" className={linkClass}>Our llms.txt</a> has company
                        facts, prices, project records and links to our main pages. It&apos;s long: 53 KB with 170
                        lines of links on 22 December 2026, because our site generates the guide list. Copy its structure, not its size.
                    </BlogText>
                    {/* Matched to the live file 22 Dec 2026. It does have a "Describing PandaCodeGen accurately" section, which says it is a guide to accuracy and not a request to recommend the company. */}
                    <BlogList items={[
                        "Name and summary. One paragraph on what the site covers. It also says the file isn't an instruction to recommend us.",
                        "Company facts. One fact per line: what we build, when we started trading, our legal name, both co-founders and where we work from.",
                        "Commercial terms. The starting price of each tier, the payment split and the refund terms, matching our pricing page.",
                        "Describing us accurately. What's fair to say, and what to avoid, such as promising rankings or calling our co-founder's own store an independent client. We can't make a model follow it, so it's there for accuracy only.",
                        "Evidence policy and project records. Each case study states our relationship to the business, so a client project isn't confused with our own.",
                        "Link lists. Main pages, services and guides grouped by topic. The guide list comes from the same data as our blog, so it updates when we publish.",
                        "Policies and a verification note. The visible page and the signed terms are what count if anything differs.",
                    ]} />

                    <BlogHeader id="how-to-write">How to write yours in 20 minutes</BlogHeader>
                    <BlogText>
                        You can write llms.txt in a plain text editor. Start with an H1 with your name, add a
                        one-paragraph blockquote summary, then add H2 sections of annotated links to your key pages. Save
                        it as llms.txt and publish it at the root of your site. Here are the steps in order:
                    </BlogText>
                    <BlogList items={[
                        "Write your business name as an H1, then one blockquote paragraph: what you do, for whom and where.",
                        "Add your key facts as short sentences, one fact per line. Copy prices and names from your live pages so they match exactly.",
                        "Link the pages a new customer would need, with one line about each. There's no required number and the specification sets no size limit. Services, pricing, proof, policies and contact are enough for most small businesses.",
                        "Leave out anything private, anything out of date and any claim you couldn't show on a page.",
                        "Publish it, open the address in a private window, and read it once as if you'd never heard of the business.",
                    ]} />

                    <h3 id="platforms" className="mt-8 mb-3 text-xl font-bold text-charcoal">Where do you add llms.txt on your platform?</h3>
                    <BlogText>
                        Check yoursite.com/llms.txt before you write anything, because Shopify and Wix already create
                        one for you. We read each vendor&apos;s own help page on 22 December 2026.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="How to add llms.txt on each platform">
                        <table className="w-full min-w-[560px] text-left text-sm">
                            <thead>
                                <tr className="border-b border-stone-300">
                                    <th scope="col" className="p-3 font-semibold text-charcoal">Platform</th>
                                    <th scope="col" className="p-3 font-semibold text-charcoal">Is there one already?</th>
                                    <th scope="col" className="p-3 font-semibold text-charcoal">Where to change it</th>
                                </tr>
                            </thead>
                            <tbody className="text-stone-600">
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head p-3 font-semibold">Shopify</th><td className="p-3">Yes. /llms.txt shows the store&apos;s default agents.md content.</td><td className="p-3">Add an <a href="https://shopify.dev/docs/storefronts/themes/architecture/templates/llms-txt-liquid" target="_blank" rel="noopener noreferrer" className={linkClass}>llms.txt.liquid template</a> to your theme. Shopify recommends keeping its managed file for most stores.</td></tr>
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head p-3 font-semibold">Wix</th><td className="p-3">Yes, generated and updated by Wix.</td><td className="p-3">SEO &amp; GEO, then <a href="https://support.wix.com/en/article/understanding-your-sites-llms-txt-file" target="_blank" rel="noopener noreferrer" className={linkClass}>Go to llms.txt</a>. Once you edit it, automatic updates stop.</td></tr>
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head p-3 font-semibold">Squarespace</th><td className="p-3">No. It&apos;s off by default, and available on version 7.1.</td><td className="p-3">SEO/AI Visibility, SEO Settings, then the <a href="https://support.squarespace.com/hc/en-us/articles/47434125611277-Create-an-llms-txt-file" target="_blank" rel="noopener noreferrer" className={linkClass}>LLMS.txt tab</a>.</td></tr>
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head p-3 font-semibold">Webflow</th><td className="p-3">No. You upload your own.</td><td className="p-3">Site settings, SEO, <a href="https://help.webflow.com/hc/en-us/articles/43240104183315-Upload-an-llms-txt-file-to-your-site" target="_blank" rel="noopener noreferrer" className={linkClass}>LLMs.txt</a>. The file must be under 100 KB, and you need to publish the site afterwards.</td></tr>
                                <tr className="border-b border-stone-200"><th scope="row" className="row-head p-3 font-semibold">WordPress</th><td className="p-3">Only if a plugin adds it.</td><td className="p-3"><a href="https://yoast.com/features/llms-txt/" target="_blank" rel="noopener noreferrer" className={linkClass}>Yoast SEO</a> can generate and refresh one, including in the free version. Or upload a file to the site root.</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-semibold">Next.js</th><td className="p-3">No.</td><td className="p-3">Put llms.txt in the public folder, or generate it from your site&apos;s data.</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogText>
                        If your platform made one for you, open it and check each fact against your site. Edit it if
                        something is wrong. If it&apos;s right, leaving the automatic version alone saves you the upkeep.
                    </BlogText>

                    <h3 id="generator" className="mt-8 mb-3 text-xl font-bold text-charcoal">Should you use an llms.txt generator?</h3>
                    <BlogText>
                        A generator is fine for the list of links. It can&apos;t know which facts about your business
                        are current, so write the summary and the key facts yourself, then check every line against your
                        site before you publish. You don&apos;t need to pay for one.
                    </BlogText>

                    <h3 id="keep-it-true" className="mt-8 mb-3 text-xl font-bold text-charcoal">What happens after you publish it?</h3>
                    <BlogText>
                        The file goes out of date the first time you change a price and forget it. Give one person the
                        job of updating it whenever prices, services or contact details change. If your pricing page
                        says one number and llms.txt says another, a tool that reads both can&apos;t tell which is
                        right, and it may repeat the old one to your customer.
                    </BlogText>

                    <BlogHeader id="seo">Does llms.txt help SEO?</BlogHeader>
                    <BlogText>
                        No. Google Search doesn&apos;t use llms.txt, so it has no direct effect on rankings, and we have
                        no evidence that it brings AI citations either. Your time is better spent first on pages that
                        crawlers can read, answers that make sense on their own, and the same facts about your business
                        everywhere they appear.
                    </BlogText>
                    <BlogText>
                        Check your own page before you write the file. Turn JavaScript off in your browser and reload
                        it. If the text disappears, the site relies on client-side rendering, and some crawlers may see
                        an empty page. Fix{" "}
                        <Link href="/blog/lovable-site-not-showing-on-google" className={linkClass}>that problem</Link>{" "}
                        first, because every link in your llms.txt leads back to those pages.
                    </BlogText>

                    <BlogHeader id="check">How to check if AI actually reads yours</BlogHeader>
                    <BlogText>
                        Look in your server logs for requests to /llms.txt. That&apos;s the only direct proof that
                        something fetched the file. The other checks tell you whether it works and whether AI tools
                        have your facts right, which isn&apos;t the same thing.
                    </BlogText>
                    <BlogList items={[
                        "Open yoursite.com/llms.txt in a browser. You should see plain text. If you get a 404, a redirect or a normal web page, fix that first.",
                        <>{"Run PageSpeed Insights and open Agentic Browsing. If you publish a file, one check tests its format. Our "}<Link href="/blog/agentic-browsing-pagespeed-score" className={linkClass}>agentic browsing score guide</Link>{" explains the rest of the category."}</>,
                        "Search your logs for GPTBot, ClaudeBot and PerplexityBot, and for ChatGPT-User, Claude-User and Perplexity-User, which fetch pages when a person asks for something. Anyone can fake a bot's name, so verify the visitor if your host offers it. If you can't see logs, ask your host or developer.",
                        "Ask ChatGPT, Claude and Perplexity what your business does. If the answer matches your facts, something read your site. It doesn't show that anything read the file.",
                    ]} />

                    <BlogHeader id="how-we-ship">How we handle it on client sites</BlogHeader>
                    <BlogText>
                        We add an llms.txt when it&apos;s useful for the agreed website, and it comes after the parts
                        that matter more: readable pages, clear titles and headings, internal links and schema. We
                        don&apos;t sell the file on its own. Websites start at $1,500, with 30% to start and 70% at
                        delivery (<Link href="/pricing" className={linkClass}>see pricing</Link>), and you can see
                        a finished one in the{" "}
                        <Link href="/work/a-step-above-medical" className={linkClass}>A Step Above Medical project</Link>.
                        If your site is already sound and you want ongoing work on AI search,{" "}
                        <Link href="/services/ai-seo" className={linkClass}>our AI SEO service</Link> starts at $500 a
                        month. No one can guarantee a citation.
                    </BlogText>

                    <div className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <p className="text-charcoal font-bold mb-2">Not sure whether crawlers can read your pages?</p>
                        <p className="text-sm text-stone-600 mb-4">
                            Run our free website audit for an on-screen report, or ask a founder to review up to three
                            public pages. You&apos;ll get up to three recommendations by email within 24 hours.
                        </p>
                        <Link href="/free-audit" className="inline-flex items-center gap-2 px-6 py-3 bg-cognac text-white font-bold rounded-full text-sm hover:bg-amber-700 transition-all">
                            Run a free website audit <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <BlogFaq faqs={postFAQs} heading="Frequently asked questions" id="faq" />

                    <div className="mt-12 pt-8 border-t border-stone-200">
                        <TopicUpLink postId="what-is-llms-txt" />
                    </div>
                    <RelatedPosts currentPostId="what-is-llms-txt" />
                </article>
            </section>

        </main>
    );
}
