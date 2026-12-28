import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { FOUNDING_DATE } from "@/data/company-facts";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowRight, Zap } from "lucide-react";
import Link from "next/link";
import lazyLoad from "next/dynamic";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogHeader, BlogText, BlogAuthor } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import type { Metadata } from "next";
import ArticleContents from "@/components/blog/ArticleContents";

const aeoPlaybookFAQs = blogPosts.find(p => p.id === "aeo-playbook-built-into-every-website")?.faqs ?? [];

const RelatedPosts = lazyLoad(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = lazyLoad(() => import("@/components/ui/CalModalButton"));

export const dynamic = "force-static";

export const metadata: Metadata = {
    title: { absolute: "AEO Playbook: How to Get Your Site Quoted by AI Search" },
    description: "A practical, evidence-led AEO playbook for crawlability, useful content, structured data, measurement, and AI-search eligibility without citation guarantees.",
    alternates: {
        canonical: "/blog/aeo-playbook-built-into-every-website",
    },
    keywords: [
        "aeo playbook",
        "answer engine optimization",
        "ai citations new website",
        "ai-info page",
        "schema markup for ai",
        "new domain seo alternative",
        "aeo service",
        "ai search optimization 2026"
    ],
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    openGraph: {
        title: "AEO Playbook: How to Get Your Site Quoted by AI Search",
        description: "Eleven practical controls for AI-search eligibility, measurement, and useful content without promising inclusion, ranking, or citation.",
        type: "article",
        publishedTime: "2026-05-18T00:00:00-05:00",
        modifiedTime: "2026-12-23T00:00:00-05:00",
        authors: ["Hassan Jamal"],
        url: "https://www.pandacodegen.com/blog/aeo-playbook-built-into-every-website",
        images: [ogImageForPath("/blog/aeo-playbook-built-into-every-website")],
    },
    twitter: {
        card: "summary_large_image",
        title: "AEO Playbook: How to Get Your Site Quoted by AI Search",
        description: "An evidence-led playbook for crawlability, structured data, useful content, and AI-search measurement.",
    },
};

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": "https://www.pandacodegen.com/blog/aeo-playbook-built-into-every-website#article",
            "headline": "AEO Playbook: Improve Eligibility for AI Search Citations",
            "description": "An evidence-led AEO playbook covering crawlability, useful content, structured data, measurement, and AI-search eligibility without citation guarantees.",
            "image": ogImageUrlForPath("/blog/aeo-playbook-built-into-every-website"),
            "datePublished": "2026-05-18T00:00:00-05:00",
            "dateModified": "2026-12-23T00:00:00-05:00",
            "author": {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                "name": "Hassan Jamal",
                "jobTitle": "Co-founder and Lead Engineer",
                "url": "https://www.pandacodegen.com/about/hassan",
                "knowsAbout": ["Answer engine optimization", "Structured data", "Technical SEO", "AI crawlers"],
                "image": { "@type": "ImageObject", "url": "https://www.pandacodegen.com/team/hassan.png", "width": 400, "height": 400 },
                "sameAs": ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"]
            },
            "publisher": { "@id": "https://www.pandacodegen.com/#organization" },
            "mainEntityOfPage": { "@type": "WebPage", "@id": "https://www.pandacodegen.com/blog/aeo-playbook-built-into-every-website#webpage" },
            "articleSection": "AEO",
            "keywords": ["aeo playbook", "answer engine optimization", "ai citations new website", "ai-info page", "schema markup", "aeo service"],
            "inLanguage": "en-US",
            "wordCount": 1500,
            "timeRequired": "PT8M",
            "about": [
                { "@type": "Thing", "name": "Answer Engine Optimization" },
                { "@type": "Thing", "name": "AI Citations" },
                { "@type": "Thing", "name": "New Domain SEO" },
                { "@type": "Thing", "name": "Answer engine optimization" },
                { "@type": "Thing", "name": "Structured data" },
                { "@type": "Thing", "name": "Google AI Overview" }
            ],
            "speakable": {
                "@type": "SpeakableSpecification",
                "cssSelector": ["h1", "h2", "[data-speakable='true']"]
            },
            "citation": [
                { "@type": "CreativeWork", "name": "Google guide to optimizing for generative AI features", "url": "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" },
                { "@type": "CreativeWork", "name": "Google Search generative AI performance reports", "url": "https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports" },
                { "@type": "CreativeWork", "name": "OpenAI crawler guidance", "url": "https://help.openai.com/en/articles/20001243-advertiser-guidance-for-allowing-openai-web-crawlers" },
                { "@type": "CreativeWork", "name": "Schema.org Organization", "url": "https://schema.org/Organization" }
            ]
        },
        {
            "@type": "FAQPage",
            "@id": "https://www.pandacodegen.com/blog/aeo-playbook-built-into-every-website#faq",
            "mainEntity": aeoPlaybookFAQs.map(faq => ({
                "@type": "Question",
                "name": faq.question,
                "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
            }))
        },
        {
            "@type": "WebPage",
            "@id": "https://www.pandacodegen.com/blog/aeo-playbook-built-into-every-website#webpage",
            "url": "https://www.pandacodegen.com/blog/aeo-playbook-built-into-every-website",
            "name": "AEO Playbook: How to Get Your Site Quoted by AI Search",
            "description": "An evidence-led playbook for crawlability, useful content, structured data, and AI-search measurement.",
            "isPartOf": { "@id": "https://www.pandacodegen.com/#website" },
            "datePublished": "2026-05-18T00:00:00-05:00",
            "dateModified": "2026-12-23T00:00:00-05:00",
            "inLanguage": "en-US"
        },
        {
            "@type": "Organization",
            "@id": "https://www.pandacodegen.com/#organization",
            "name": "PandaCodeGen",
            "alternateName": "Panda Code Gen",
            "url": "https://www.pandacodegen.com",
            "logo": { "@type": "ImageObject", "url": "https://www.pandacodegen.com/logo.png", "width": 655, "height": 113 },
            "foundingDate": FOUNDING_DATE,
            "email": "info@pandacodegen.com",
            "areaServed": "Worldwide",
            "sameAs": [
                "https://www.linkedin.com/company/pandacodegen",
                "https://www.linkedin.com/in/hassan-jamal-713ba6228/",
                "https://twitter.com/pandacodegen"
            ]
        }
    ]
};

export default function AEOPlaybookPage() {
    return (
        <main className="bg-paper min-h-screen overflow-x-hidden">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />

            <article>
            <section className="relative pt-24 md:pt-40 pb-10 px-6">
                <div className="max-w-3xl mx-auto">
                    <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/aeo-playbook-built-into-every-website#breadcrumb"} items={postCrumbs("aeo-playbook-built-into-every-website", "AEO Playbook")} />
                    <div className="mb-10">
                        <div data-article-hero="split" data-article-hero-variant="nested">
                          <div data-article-hero-copy>
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-cognac/10 text-cognac rounded-full text-xs font-semibold mb-4">
                            <Zap className="w-3 h-3" /> AEO
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-charcoal leading-tight mb-4">
                            AEO Playbook: Build Eligibility for{" "}
                            <span className="font-serif italic text-cognac">AI Search and Citations</span>
                        </h1>
                        <p className="text-lg text-stone-600 leading-relaxed mb-6" data-speakable="true">
                            An AEO playbook is the set of jobs that make your website easy for ChatGPT, Perplexity, Copilot and Google&apos;s AI Overviews and AI Mode to read, understand and quote. AEO stands for answer engine optimization. Ours has eleven steps. You can do most of the writing yourself, but the first two need your developer. They improve your chances, but nobody can guarantee an AI tool will mention you.
                        </p>
                        <BlogAuthor
                            name="Hassan Jamal"
                            postId="aeo-playbook-built-into-every-website" published="2026-05-18"
                            readTime="8 min read"
                            bio="Hassan is PandaCodeGen's Co-founder and Lead Engineer. He works on making sure search engines and AI assistants can read a site."
                            linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/"
                        />
                          </div>
                          <div data-article-hero-screen>
                        <BlogCoverFigure id="aeo-playbook-built-into-every-website" />
                          </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="px-6 pb-6">
                <div className="max-w-3xl mx-auto">
                </div>
            </section>

            <section className="px-6 pb-12 md:pb-16">
                <div className="max-w-3xl mx-auto bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-stone-100">


                    <BlogHeader id="the-10-tactics">The eleven steps at a glance</BlogHeader>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: The eleven steps at a glance">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Step</th><th scope="col" className="p-4">What to do</th><th scope="col" className="p-4">Who does it</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">1. Access</th><td className="p-4 align-top">Let the bots that read pages for search and AI tools reach your public pages</td><td className="p-4 align-top">Developer</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">2. Readable pages</th><td className="p-4 align-top">Make sure your words show up even if the page&apos;s extra code (scripts) doesn&apos;t run</td><td className="p-4 align-top">Developer</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">3. Real questions</th><td className="p-4 align-top">List what customers ask before they buy, and what they ask next</td><td className="p-4 align-top">You</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">4. Direct answers</th><td className="p-4 align-top">Answer each question in the first two or three sentences</td><td className="p-4 align-top">Writer</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">5. Clear headings</th><td className="p-4 align-top">One topic under each heading</td><td className="p-4 align-top">Writer</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">6. Facts and numbers</th><td className="p-4 align-top">Add prices, dates, limits and how you know</td><td className="p-4 align-top">You</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">7. Fair comparisons</th><td className="p-4 align-top">Compare real options in a table, including when you&apos;re the wrong choice</td><td className="p-4 align-top">Writer</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">8. Matching company facts</th><td className="p-4 align-top">Same name, address, phone, hours, prices and services everywhere</td><td className="p-4 align-top">You</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">9. Structured data</th><td className="p-4 align-top">Add labels in the page&apos;s code that match what visitors read</td><td className="p-4 align-top">Developer</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">10. Mentions elsewhere</th><td className="p-4 align-top">Reviews, directories, interviews and useful replies</td><td className="p-4 align-top">You</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">11. Measurement</th><td className="p-4 align-top">Check the same questions every month</td><td className="p-4 align-top">You or your agency</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Start with steps 1 to 4. A page that crawlers can&apos;t read, or that never answers the question, won&apos;t be helped by anything further down. Your first job this week: ask your web host or developer whether anything on your site blocks AI crawlers, the programs that collect pages for AI tools.
                    </BlogText>

                    <BlogHeader id="the-receipt">Does AEO work?</BlogHeader>
                    <BlogText>
                        Sometimes. Panda Patches, an online store owned by our co-founder Imran, recorded <Link href="/blog/ai-referral-revenue-2026" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">63 orders worth $16,783.76 from AI assistants</Link> between March 1 and August 18, 2026. That was 6.2% of its revenue, read on August 18. Normal Google search earned several times more. That&apos;s one store, so a service business may see something different, and we can&apos;t show which step caused those orders.
                    </BlogText>

                    <BlogHeader id="aeo-wins-for-new-domains">AEO and SEO: what&apos;s the difference?</BlogHeader>
                    <BlogText>
                        They share most of the work. <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Google says</a> the usual search basics still apply to its AI features, and meeting them doesn&apos;t guarantee you&apos;ll appear.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: AEO and SEO: what's the difference?">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><td className="p-4"></td><th scope="col" className="p-4">SEO</th><th scope="col" className="p-4">AEO</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Goal</th><td className="p-4 align-top">A place in search results</td><td className="p-4 align-top">Being linked as a source (a citation) or named (a mention) in an AI answer</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Content</th><td className="p-4 align-top">Pages that satisfy a search</td><td className="p-4 align-top">Paragraphs that make sense on their own</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Access</th><td className="p-4 align-top">Google and Bing crawlers</td><td className="p-4 align-top">Those, plus AI crawlers such as OAI-SearchBot, Claude-SearchBot and PerplexityBot</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">How you measure it</th><td className="p-4 align-top">Positions, clicks, enquiries</td><td className="p-4 align-top">Mentions, cited pages, visits and enquiries from assistants</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader id="js-myth">Steps 1 and 2: can AI tools read your site?</BlogHeader>
                    <BlogText>
                        Not always. A blanket &quot;block bots&quot; setting can shut AI crawlers out without anyone noticing. Check robots.txt (the file that tells bots what they may read), your firewall (security filter) and any security plugin. OpenAI, for example, says sites that block <a href="https://developers.openai.com/api/docs/bots" target="_blank" rel="noopener noreferrer" className="text-cognac underline">OAI-SearchBot</a> won&apos;t be shown in ChatGPT search answers. Some website builders limit these settings, so check yours lets you change them.
                    </BlogText>
                    <BlogText>
                        Then check what your server sends. Google can run a page&apos;s scripts, but some AI crawlers download them without running them. If your page is blank until scripts run, those crawlers may see nothing. Our <Link href="/blog/lovable-site-not-showing-on-google" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">60-second test</Link> shows what they get.
                    </BlogText>

                    <BlogHeader id="passage-shape">Steps 3 to 5: write answers that can be quoted</BlogHeader>
                    <BlogText>
                        Collect questions from your emails, calls and quote requests. Give each one a heading, then answer it straight away. A good answer still makes sense when somebody copies only that paragraph.
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>Weak:</strong> &quot;We offer competitive pricing tailored to your needs.&quot;</li>
                        <li><strong>Better:</strong> &quot;PandaCodeGen builds websites from $1,500 for up to 7 pages. You pay 30% to start and 70% on delivery.&quot;</li>
                    </ul>
                    <BlogText>
                        The second one names the company, the price, the size and the terms. If a passage says &quot;we&quot; or &quot;this service&quot; and gets quoted alone, nobody knows who it means.
                                </BlogText>
                                <BlogText>
                                    Then add the questions that come next: what it costs, how long it takes, who it isn&apos;t for and how it compares. Google says its AI features send out{" "}
                                    <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" target="_blank" rel="noopener noreferrer" className="text-cognac underline">several related searches for one question</a>, which it calls query fan-out. A page that answers the follow-ups can match more of them.
                    </BlogText>

                    <BlogHeader>Steps 6 to 8: give facts others don&apos;t have</BlogHeader>
                    <BlogText>
                        Publish what you know first-hand: what a job really costs, how long it takes, what goes wrong, who shouldn&apos;t buy from you. Say where a number came from and when you checked it.
                    </BlogText>
                    <BlogText>
                        Then keep your basic facts the same on your site, Google Business Profile and directories. We keep ours on one page, <Link href="/ai-info" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">our AI info page</Link>. You don&apos;t need a separate page if your About and Pricing pages are already clear and current.
                    </BlogText>

                    <BlogHeader>Step 9: does structured data help?</BlogHeader>
                    <BlogText>
                        A little. Structured data is labelled information in the page code that people don&apos;t see. Google says it isn&apos;t required for its AI answers, but it can make you eligible for some search features. Label your business (Organization) and your posts (Article), and make sure the labels match what visitors see. <a href="https://developers.google.com/search/docs/appearance/structured-data/sd-policies" target="_blank" rel="noopener noreferrer" className="text-cognac underline">Google&apos;s rules</a> require that.
                    </BlogText>
                    <BlogText>
                        An llms.txt file is optional, and <Link href="/blog/what-is-llms-txt" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">our llms.txt guide</Link> explains who benefits.
                    </BlogText>

                    <BlogHeader>Step 10: get mentioned in other places</BlogHeader>
                    <BlogText>
                        An assistant can use what other sites say about you. Ask happy customers for reviews, fill in two or three directories your customers really use, and answer questions in communities where you have something to add. Say that you work for the business when you do. Fake reviews and undisclosed paid mentions break many sites&apos; rules, and they mislead the people you want as customers.
                    </BlogText>
                    <h3 id="can-you-pay" className="mt-8 mb-3 text-xl font-bold text-charcoal">Can you pay ChatGPT to recommend your business?</h3>
                    <BlogText>
                        No. You can&apos;t buy a place inside the answer itself. <a href="https://openai.com/index/our-approach-to-advertising-and-expanding-access/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">OpenAI says</a> ads in ChatGPT are labelled, kept separate and don&apos;t influence the answers. Walk away from anyone selling a guaranteed mention.
                    </BlogText>

                    <BlogHeader id="gsc-receipts">Step 11: how to measure it</BlogHeader>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Write down ten questions a buyer would ask.</li>
                        <li>Ask each one in ChatGPT, Google and one other assistant once a month. Save the date, the answer and the pages it cites. Answers change each time you ask, so judge the pattern over several months and not one answer.</li>
                        <li>Open the generative AI performance report in Search Console, Google&apos;s free tool for site owners. It shows how often your pages appeared in Google&apos;s AI answers. Google opened it to <a href="https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports" target="_blank" rel="noopener noreferrer" className="text-cognac underline">all websites on August 31, 2026</a>.</li>
                        <li>Add &quot;How did you find us?&quot; to your enquiry form.</li>
                    </ol>
                    <BlogText>
                        In the first month, expect to fix access problems and get a starting record. New citations may take longer, or not come at all. Impressions count how often your page was shown. They aren&apos;t visits or sales, so count enquiries too. <Link href="/blog/ai-search-visibility-tracking#measure-ai-search-visibility" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Our tracking guide</Link> covers each report.
                    </BlogText>

                    <BlogHeader id="pandacodegen-aeo-service">What we include, and what it costs</BlogHeader>
                    <BlogText>
                        Every website we build comes with answer-first FAQ pages and structured data. We add an llms.txt file when it&apos;s in the scope. <Link href="/pricing" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Websites start at $1,500</Link>. For a site you already have, our <Link href="/services/ai-seo" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">AI SEO plan</Link> starts at $500 a month: we test ten buyer questions, improve pages and report what changed. For a small site with good content, doing the steps yourself may be all you need.
                                </BlogText>
                                <BlogText>
                                    Whoever you hire, expect three things each month: the same buyer questions tested again, a list of the pages they improved, and a report of what changed, including enquiries.
                    </BlogText>
                    <BlogHeader id="agencies">An AEO service playbook for agencies</BlogHeader>
                    <BlogText>
                        If you run a marketing agency and want to sell this, keep the first month small and the promises smaller:
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>Week 1:</strong> agree ten buyer questions and record today&apos;s answers.</li>
                        <li><strong>Week 2:</strong> fix access problems and check what the server sends.</li>
                        <li><strong>Weeks 3 and 4:</strong> improve two or three pages that should answer those questions.</li>
                        <li><strong>Each month after:</strong> repeat the ten questions, improve more pages and report what changed.</li>
                    </ul>
                    <BlogText>
                        Write in the agreement that you&apos;re selling the work and the reporting. Citations are outside your control, so don&apos;t sell those. If you&apos;d like a team behind you for the technical part, see <Link href="/blog/for-agencies-offer-custom-web-development" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">how we work with agencies</Link>.
                    </BlogText>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <h2 className="mb-3 font-serif text-3xl">See what AI tools can read on your site</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            Run the free audit for an instant report, or ask one of the founders to look at up to three public pages.
                            If you&apos;d rather talk it through, book a 15-minute call.
                        </p>
                        <div className="flex flex-wrap items-center gap-5">
                            <Link href="/free-audit" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
                                Run the free audit <ArrowRight className="h-4 w-4" />
                            </Link>
                            <CalModalButton className="font-semibold text-orange-300 underline underline-offset-4">Book a call</CalModalButton>
                        </div>
                    </section>

                    <BlogText>
                        If any of the terminology above is unfamiliar, the{" "}
                        <Link href="/blog/aeo-web-performance-glossary" className="text-cognac hover:underline font-medium">AEO and web performance glossary</Link>{" "}
                        defines the metrics and acronyms used throughout this playbook in plain language.
                    </BlogText>

                    <BlogFaq faqs={aeoPlaybookFAQs} heading="Frequently Asked Questions About AEO" id="faqs" />

                </div>
            </section>

            <TopicUpLink postId="aeo-playbook-built-into-every-website" />

            <RelatedPosts currentPostId="aeo-playbook-built-into-every-website" />
            </article>

        </main>
    );
}
