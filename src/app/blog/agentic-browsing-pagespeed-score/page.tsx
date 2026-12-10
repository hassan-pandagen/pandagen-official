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
import { BlogHeader, BlogText, BlogList, BlogHighlight, BlogQuote, BlogAuthor, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import type { Metadata } from "next";

export const dynamic = "force-static";

const postFAQs = blogPosts.find(p => p.id === "agentic-browsing-pagespeed-score")?.faqs ?? [];

const RelatedPosts = lazyLoad(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = lazyLoad(() => import("@/components/ui/CalModalButton"));

// 30 Nov 2026: the 4 Oct title pilot is closed (TITLE_PILOT.md). New title from the second tothbot
// review; the JSON-LD headline, WebPage name and blog card use it too.
const pilotTitle = "Agentic Browsing Score: What 0 of 3 Means and How to Fix It";

export const metadata: Metadata = {
    title: pilotTitle,
    description: "Seeing 0 of 3 in PageSpeed Insights? What each Agentic Browsing check tests, how to fix it, and what it can't prove.",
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
        "agentic commerce readiness",
        "ai agent website optimization",
    ],
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    openGraph: {
        title: pilotTitle,
        description: "Seeing 0 of 3 in PageSpeed Insights? What each Agentic Browsing check tests, how to fix it, and what it can't prove.",
        type: "article",
        publishedTime: "2026-06-19T00:00:00-05:00",
        modifiedTime: "2026-11-30T00:00:00-05:00",
        authors: ["Hassan Jamal"],
        url: "https://www.pandacodegen.com/blog/agentic-browsing-pagespeed-score",
        images: [ogImageForPath("/blog/agentic-browsing-pagespeed-score")],
    },
    twitter: {
        card: "summary_large_image",
        title: pilotTitle,
        description: "Seeing 0 of 3 in PageSpeed Insights? What each Agentic Browsing check tests, how to fix it, and what it can't prove.",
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
            "description": "A source-linked guide to Lighthouse's experimental Agentic Browsing category, its pass ratio, WebMCP requirements, and a dated PandaCodeGen snapshot.",
            "image": ogImageUrlForPath("/blog/agentic-browsing-pagespeed-score"),
            "datePublished": "2026-06-19T00:00:00-05:00",
            "dateModified": "2026-11-30T00:00:00-05:00",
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
            "wordCount": 1886,
            "timeRequired": "PT9M",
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
            "description": "What Lighthouse's experimental Agentic Browsing category checks, what its pass ratio does not prove, and a dated PandaCodeGen snapshot.",
            "isPartOf": { "@id": "https://www.pandacodegen.com/#website" },
            "datePublished": "2026-06-19T00:00:00-05:00",
            "dateModified": "2026-11-30T00:00:00-05:00",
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
                    <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/agentic-browsing-pagespeed-score#breadcrumb"} items={postCrumbs("agentic-browsing-pagespeed-score", "Lighthouse agentic browsing checks")} />
                    <div className="mb-10">
                        <div data-article-hero="split" data-article-hero-variant="nested">
                          <div data-article-hero-copy>
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-50 text-cognac border border-cognac/20 rounded-full text-xs font-semibold mb-4">
                            <Bot className="w-3 h-3" /> AI Search
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-charcoal leading-tight mb-4">
                            Lighthouse Agentic Browsing Checks:{" "}
                            <span className="font-serif italic text-cognac">What They Actually Prove</span>
                        </h1>
                        <p className="text-lg text-stone-600 leading-relaxed mb-6" data-speakable="true">
                            Lighthouse&apos;s Agentic Browsing category checks whether an AI agent can read and use your page: a well-formed accessibility tree, a layout that holds still and an llms.txt file, plus WebMCP checks most sites haven&apos;t set up. It reports checks passed, such as 2 of 3, not a 0-to-100 score. It doesn&apos;t measure rankings, AI recommendations or sales. Here&apos;s what each check proves, and what it can&apos;t.
                        </p>
                        <BlogAuthor
                            postId="agentic-browsing-pagespeed-score" published="2026-06-19"
                            readTime="9 min read"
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
                            <li className="flex items-start gap-2"><Sparkles className="w-4 h-4 text-cognac mt-0.5 shrink-0" /> Chrome documents Agentic Browsing as an experimental Lighthouse category based on proposed standards.</li>
                            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" /> It reports a pass ratio and individual results for WebMCP, agent-relevant accessibility, layout stability, and discoverability through llms.txt and, since Lighthouse 13.5.0, an Agentic Resource Discovery (ARD) manifest.</li>
                            <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-cognac mt-0.5 shrink-0" /> Chrome&apos;s current documentation requires Chrome 150 or later; WebMCP audits also require the WebMCP origin trial.</li>
                            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" /> A June 20, 2026 PandaCodeGen screenshot recorded 3/3 under Lighthouse 13.4.0 and HeadlessChromium 146.0.7680.177. That is a historical snapshot, not a current universal result.</li>
                            <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" /> In our 30 November 2026 test of 30 live sites, 17 failed the accessibility-tree check. That is the most common failure, and it is fixed in the markup, not with an AI file.</li>
                        </ul>
                    </div>

                    <BlogText>
                        Agentic browsing describes software navigating or acting on a website for a user. The Lighthouse category is a developer diagnostic for selected machine-interaction conditions. Chrome doesn&apos;t present it as a Google Search ranking signal: its documentation calls the category experimental and says the aim is to gather data and give actionable signals rather than a definitive ranking. It is also not a certification across agents or evidence that an agent completed a business task. An agentic browser is different from an AI crawler: a crawler fetches pages to index them or train a model, while an agentic browser acts on a page for a person. Use it alongside browser-specific task tests, accessibility checks, security review, and real outcome measurement.
                    </BlogText>

                    <div className="my-6 p-5 bg-stone-50 border-l-4 border-cognac rounded-r-xl">
                        <p className="text-xs font-bold text-cognac uppercase tracking-wide mb-2">About PandaCodeGen</p>
                        <p className="text-sm text-stone-700 leading-relaxed">
                            Our migrations can include recorded checks on what actually renders, whether the HTML is semantic, whether controls have accessible names, whether the layout holds still, and the Lighthouse profiles you agreed. Experimental results are dated with their browser and tool versions and do not create a ranking, citation, transaction, or revenue promise. The sites PandaCodeGen builds to pass these checks start at $1,500 at a fixed price, with no minimum project size, and you own the code.
                        </p>
                    </div>

                    <BlogHeader id="what-is-agentic-browsing">What Is Agentic Browsing?</BlogHeader>

                    <div className="my-4 p-4 bg-stone-50 border-l-4 border-cognac rounded-r-xl">
                        <p className="text-xs font-bold text-cognac uppercase tracking-wide mb-1">Quick Answer</p>
                        <p className="text-sm text-stone-700 leading-relaxed">Agentic Browsing is an experimental Lighthouse category for deterministic machine-interaction checks. It reports a fraction and individual pass, warning, or error results rather than a weighted score. Chrome explicitly says the standards are still emerging, so record the date, page state, browser, and Lighthouse version.</p>
                    </div>

                    <BlogText>
                        It is useful as an engineering signal. If controls have proper names, relationships are valid, the layout holds still and tools are declared, software has less to guess at. The official documentation does not call it a search ranking factor and does not forecast adoption or commerce volume. Business investment should follow a named user journey and measurable demand, not a market projection alone.
                    </BlogText>

                    <BlogHeader id="worth-fixing">Is this worth fixing, or just hype?</BlogHeader>
                    <BlogText>
                        It&apos;s worth fixing when the failing check is the accessibility tree, because that fix
                        helps people using screen readers today as well as software agents. It&apos;s safe to ignore
                        the WebMCP and ARD audits for now: they mark themselves not applicable on almost every site.
                        The fixes are semantic markup, so they don&apos;t change how your pages look.
                    </BlogText>
                    <BlogList items={[
                        "Your builder may not let you fix it. Accessible names on your own buttons, labels on your forms and image dimensions are usually content or settings changes. Controls the theme or builder generates for you need a template change, and some builders won't allow one.",
                        "A repair is usually cheaper than a rebuild. Fix the failing elements first; rebuild only when the platform blocks the fix. Our build prices are on the pricing page, and a repair is quoted from your list of failing checks.",
                        "It won't break your design or your rankings. Swapping a div for a real button or adding a label changes the code underneath, not what visitors see.",
                    ]} />
                    <BlogText>
                        Build tiers are listed on our <Link href="/pricing" className="text-cognac hover:underline font-medium">pricing page</Link>.
                    </BlogText>

                    <BlogHeader id="what-google-scores">What Google Actually Scores Today</BlogHeader>

                    <div className="my-4 p-4 bg-stone-50 border-l-4 border-cognac rounded-r-xl">
                        <p className="text-xs font-bold text-cognac uppercase tracking-wide mb-1">Quick Answer</p>
                        <p className="text-sm text-stone-700 leading-relaxed">Chrome groups the current audits under WebMCP integration, agent-centric accessibility, stability, and discoverability. The category may report accessibility checks, CLS, llms.txt presence, and registered WebMCP tool conditions. Read the individual audit output; neither a framework nor a platform determines the result automatically.</p>
                    </div>

                    <BlogText>
                        The accessibility tree is one machine-readable view of interactive content. OpenAI also says its Atlas agent uses ARIA labels and roles to interpret structure and controls. Correct semantic HTML and accessible names therefore help people and supported agents, but do not guarantee that every agent uses the same model or that search systems quote the page.
                    </BlogText>
                    <BlogText>
                        There is a point buried in that worth saying plainly. An agent reads your page through much the same structure a screen reader uses for a blind visitor: the headings, the roles, the accessible names on your controls, the labels on your form fields. Semantic markup used to be filed under accessibility, and treated by plenty of teams as a compliance chore. It is now also the interface a machine reads your page through. That&apos;s why these checks exist, and why the work overlaps so heavily with things you should have been doing anyway.
                    </BlogText>
                    <BlogText>
                        It also helps to keep two different questions apart. The first is whether an agent can <BlogHighlight>read and navigate</BlogHighlight> your page. That is what the accessibility, layout-stability and discoverability audits look at, and those run today. The second is whether an agent can <BlogHighlight>reliably act</BlogHighlight> on it, submit the form, complete the purchase, change the booking. That is what WebMCP is for, and it is the part that is not settled. Almost all the confusion about this category comes from treating those two as one question.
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
                            Historical PageSpeed Insights snapshot for pandacodegen.com, captured June 20, 2026 at 12:58 AM GMT+5 with Lighthouse 13.4.0 and HeadlessChromium 146.0.7680.177. It shows 3/3 and no field data. Current Chrome documentation now says Chrome 150 or later is required, so this image is evidence of that run only.
                        </figcaption>
                    </figure>

                    <BlogQuote>
                        A dated audit result proves only what that tool checked on that page, under that recorded environment. It certifies nothing about your other pages, other browsers, other agents, other tasks, or the next version.
                    </BlogQuote>

                    <BlogHeader id="client-before-after">A client site: 1/2 on WordPress, 3/3 after the rebuild</BlogHeader>
                    <BlogText>
                        A Step Above Medical, a school that teaches phlebotomy and IV therapy classes, ran on WordPress
                        until October 2026. Its old site passed one of the two Agentic Browsing checks that applied to it,
                        1/2. We rebuilt it with Next.js, a content editor and a booking system, and it went live on
                        20 October 2026.
                    </BlogText>
                    <BlogText data-speakable="true">
                        The PageSpeed Insights mobile report for astepabovemed.com from 19 November 2026 shows Agentic
                        Browsing at 3/3, with Performance 94, Accessibility 100, Best Practices 100 and SEO 100. Real-user
                        Core Web Vitals for the site passed: Largest Contentful Paint 1.7 s, Interaction to Next Paint
                        70 ms and Cumulative Layout Shift 0.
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
                        For a business, the point is the pages that matter: the course pages and the booking flow are
                        the ones an assistant would need to read to recommend a class or start a booking. The full
                        project, including the booking results, is in the{" "}
                        <Link href="/work/a-step-above-medical" className="text-cognac hover:underline font-medium">A Step Above Medical case study</Link>.
                    </BlogText>

                    <BlogHeader id="does-it-lead-to-sales">Does Being AI-Readable Actually Lead to Sales?</BlogHeader>

                    <div className="my-4 p-4 bg-stone-50 border-l-4 border-cognac rounded-r-xl">
                        <p className="text-xs font-bold text-cognac uppercase tracking-wide mb-1">Quick Answer</p>
                        <p className="text-sm text-stone-700 leading-relaxed">No. No Lighthouse result proves an AI recommendation or a sale. The category checks whether software can read and use a page. Whether that leads to recommendations, bookings or orders has to be measured separately, with referral data and a documented attribution method.</p>
                    </div>


                    <InsightBox variant="tip">Use the Lighthouse category to find specific technical issues. Measure referrals and completed tasks separately, with a documented attribution method. Do not use one as proof of the other.</InsightBox>

                    <BlogHeader id="what-is-webmcp">What Is WebMCP, and Why Is It &ldquo;Not Applicable&rdquo;?</BlogHeader>

                    <div className="my-4 p-4 bg-stone-50 border-l-4 border-cognac rounded-r-xl">
                        <p className="text-xs font-bold text-cognac uppercase tracking-wide mb-1">Quick Answer</p>
                        <p className="text-sm text-stone-700 leading-relaxed">WebMCP is a proposed browser API for exposing site tools to agents. Chrome&apos;s current Agentic Browsing documentation says the category requires Chrome 150 or later and WebMCP audits require registration for the WebMCP origin trial. A Not Applicable result must be interpreted from that run&apos;s audit detail, not assigned one universal cause.</p>
                    </div>

                    <BlogText>
                        WebMCP is a browser API. It isn&apos;t the same thing as the Model Context Protocol (MCP)
                        that AI apps use to connect to outside tools, though the idea is similar: give software a
                        declared way to call your site&apos;s functions instead of guessing from the page.
                    </BlogText>

                    <BlogText>
                        It is useful to separate <BlogHighlight>interpreting the interface</BlogHighlight> from <BlogHighlight>calling an explicitly registered tool</BlogHighlight>. Accessibility-tree quality and layout stability can help the first. WebMCP experiments address the second. Neither alone proves that a specific agent can safely complete a form, purchase, or account action; those journeys also need authentication, authorization, validation, confirmation, error, privacy, and abuse testing.
                    </BlogText>

                    <BlogText>
                        Before you ship this, say which browser or agent you support, which journey it covers, what the origin trial requires, what data is exposed, who reviewed the security, what happens when it fails, who maintains it, and what acceptance test it has to pass.
                    </BlogText>
                    <BlogText>
                        For most sites, though, the answer is to wait, and the requirement itself is the reason. Those audits only run on Chrome 150 or later and only for origins registered in the WebMCP origin trial. A capability gated behind an origin trial is a capability that is still being changed, and building production integration against it means committing engineering time to a moving specification that almost nothing consumes yet. That is a real cost with a speculative return. Prototype it if you have a specific journey and a specific agent in mind. Otherwise the browsability layer is where the same effort pays off today, for people as well as for software.
                    </BlogText>

                    <BlogHeader id="llms-txt-truth">What llms.txt Does and Doesn&apos;t Do</BlogHeader>

                    <div className="my-4 p-4 bg-stone-50 border-l-4 border-cognac rounded-r-xl">
                        <p className="text-xs font-bold text-cognac uppercase tracking-wide mb-1">Quick Answer</p>
                        <p className="text-sm text-stone-700 leading-relaxed">An llms.txt file is a voluntary discovery document, not a Google Search requirement or a guaranteed AI input. Product behavior is mutable and should be checked against each provider&apos;s current primary documentation and observed requests. Keep the file concise and factual, and do not assign it ranking, citation, or scoring value without evidence.</p>
                    </div>

                    <BlogText>
                        Chrome&apos;s experimental audit checks llms.txt presence, but that check does not make the file a Google Search requirement or prove that another product consumes it. Add and maintain the file only when it serves a named consumer or test. Crawlable, useful, source-linked content remains important, but no structure or opening-sentence pattern guarantees retrieval or quotation.
                    </BlogText>

                    <BlogHeader id="check-yours">How do you check your own score, and your competitor&apos;s?</BlogHeader>

                    <div className="my-4 p-4 bg-stone-50 border-l-4 border-cognac rounded-r-xl">
                        <p className="text-xs font-bold text-cognac uppercase tracking-wide mb-1">Quick Answer</p>
                        <p className="text-sm text-stone-700 leading-relaxed">Open pagespeed.web.dev, enter your URL, choose Mobile, and read the Agentic Browsing figure next to Performance. Then do the same for the two or three competitors you lose work to. It takes about a minute each and needs no account, no tool and no access to their site.</p>
                    </div>

                    <BlogText>
                        Run it on the page you would want an assistant to describe, which is usually a service or
                        product page rather than the home page. The audits run per URL, so a good home page score
                        tells you nothing about the page that actually sells.
                    </BlogText>
                    <BlogText>
                        Then run the same test on a competitor. This is the part most people skip and it is the only
                        part that gives the number meaning. A 1 of 3 in a field where everyone scores 1 of 3 isn&apos;t the same as a 1 of 3 where two rivals score 3 of 3. You are looking for a gap,
                        not a grade.
                    </BlogText>
                    <BlogText>
                        What the comparison can tell you is narrow and worth stating plainly. It shows whether an
                        assistant reading your page finds a well-formed structure, a stable layout and a
                        machine-readable summary, and whether your competitor&apos;s page does. It does not tell you
                        who gets recommended, how often either page is quoted, or what any of it is worth. Those are
                        separate questions and this score answers none of them.
                    </BlogText>

                    <BlogHeader id="test-with-an-agent">Test with a real agent in 20 minutes</BlogHeader>
                    <BlogText>
                        Test with a real agent by giving it three ordinary tasks on your site and logging what
                        happens. The Lighthouse report tells you which checks fail; an agent test shows whether
                        that actually stops a task. Treat it as a sample, not a measurement: results change with
                        the tool, its version and the wording you use.
                    </BlogText>
                    <BlogList items={[
                        "Pick three tasks: find a price, start a booking, send an enquiry.",
                        "Give each task to an agent-capable browser or assistant, word for word the same each time.",
                        "Log each one as completed, stuck (and where) or wrong result.",
                        "Repeat on three different days, then compare the stuck points with the Lighthouse failures. They often match unlabelled controls.",
                    ]} />


                    <BlogHeader id="why-this-one-first">Why fix this one before the performance score?</BlogHeader>

                    <BlogText>
                        Because it is the only score on the report where a competitor can be measurably ahead of you
                        on something you can close in weeks. Performance is a spectrum and everyone argues about it.
                        Agentic Browsing is close to binary: you pass a check or you do not, the same three checks
                        apply to your rival, and the category is new enough that most of any given field has not
                        looked at it yet.
                    </BlogText>

                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left text-sm">
                            <caption className="mb-3 text-left text-sm text-stone-500">
                                How many of the sites we tested passed each check. PageSpeed Insights API, mobile,
                                30 November 2026, Lighthouse 13.6.0, 30 live sites, 10 per group. No site is named. The
                                framework group came from a public top-sites list, so those are larger organisations than
                                the other two groups, and eight of the ten WordPress sites are small medical practices. A small
                                sample; it doesn&apos;t generalise to every site on a platform.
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
                    <BlogText>
                        An earlier run of nine sites on 29 August 2026 pointed the same way: eight of the nine
                        failed the accessibility-tree check. We didn&apos;t keep that run&apos;s raw output. This one
                        is kept, with the script, so it can be re-run.
                    </BlogText>

                    <BlogHighlight>
                        What a 0 of 3 does not mean. It does not mean assistants cannot see your site, that you are
                        absent from AI answers, or that you are losing customers. None of those are measured here.
                        It means three specific checks failed on one URL. Anyone telling you a low score makes your
                        business invisible is selling from a number that does not say that, and the accurate version is strong enough without it: your competitor passes checks you fail, on a report you can both
                        run in a minute.
                    </BlogHighlight>

                    <BlogHeader id="the-three-checks">Which three checks make up the score?</BlogHeader>

                    <BlogText>
                        {/* 8 Oct 2026: Lighthouse 13.5.0 (18 Sep 2026) added ard-schema as a seventh audit.
                            30 Nov 2026: PSI API run on pandacodegen.com reports Lighthouse 13.6.0, same seven audits. */}
                        Seven audits sit in the category, and most sites are scored on three of them: the
                        accessibility tree, layout shift and llms.txt. The other four, three WebMCP audits and an
                        Agentic Resource Discovery (ARD) audit, report &ldquo;not applicable&rdquo; on any site that
                        hasn&apos;t set them up, which today is nearly every site, so they drop out of the count.
                    </BlogText>
                    <BlogText>
                        Lighthouse 13.5.0, released September 18, 2026, added the ARD audit. Lighthouse 13.6.0,
                        released October 27, 2026, looks for the manifest at /.well-known/ard.json or a
                        rel=&quot;ard&quot; link, and treats the older ai-catalog.json location as legacy. We confirmed the
                        count ourselves against the PageSpeed Insights API on 29 August, 8 October and 30 November
                        2026; several write-ups disagree about whether the denominator is three or four.
                    </BlogText>

                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left text-sm">
                            <caption className="mb-3 text-left text-sm text-stone-500">
                                Audits returned by the PageSpeed Insights API under the agentic-browsing category,
                                verified 29 August 2026, rechecked 8 October and 30 November 2026 (Lighthouse 13.6.0). Audit identifiers are Google&apos;s own.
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
                                <tr className="border-b border-stone-200"><td className="p-3"><code>llms-txt</code></td><td className="p-3">Yes</td><td className="p-3">Whether an llms.txt file exists and follows the recommendations</td></tr>
                                <tr className="border-b border-stone-200"><td className="p-3"><code>webmcp-form-coverage</code></td><td className="p-3">No</td><td className="p-3">Not applicable without WebMCP</td></tr>
                                <tr className="border-b border-stone-200"><td className="p-3"><code>webmcp-registered-tools</code></td><td className="p-3">No</td><td className="p-3">Not applicable without WebMCP</td></tr>
                                <tr className="border-b border-stone-200"><td className="p-3"><code>webmcp-schema-validity</code></td><td className="p-3">No</td><td className="p-3">Not applicable without WebMCP</td></tr>
                                <tr><td className="p-3"><code>ard-schema</code></td><td className="p-3">No</td><td className="p-3">Whether an ARD manifest (/.well-known/ard.json) is valid. Not applicable if you don&apos;t publish one (added in Lighthouse 13.5.0, updated in 13.6.0)</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogText>
                        This is why two sites can show different denominators and neither is broken. Implement WebMCP
                        or publish an ARD manifest and the count grows; skip both, as almost everyone has, and
                        you are scored out of three.
                    </BlogText>

                    <BlogHeader id="what-well-formed-means">What does &ldquo;well-formed&rdquo; actually mean?</BlogHeader>

                    <BlogText>
                        It means no violation of thirty-three named rules. We read the audit&apos;s source rather than
                        anyone&apos;s description of it: <code>core/audits/agentic/agent-accessibility-tree.js</code> on
                        the Lighthouse main branch, checked 4 September 2026 and again on 30 November 2026, when the
                        list still had thirty-three rules. The audit takes the axe-core violations
                        already collected for the accessibility category and filters them to a hard-coded list.
                    </BlogText>

                    <BlogText>
                        The list runs from <code>button-name</code>, <code>link-name</code> and <code>label</code>
                        through the ARIA family, <code>aria-required-attr</code>, <code>aria-valid-attr-value</code>,
                        <code>aria-required-children</code> and the rest, to <code>tabindex</code>,
                        <code>autocomplete-valid</code> and <code>svg-img-alt</code>. Thirty-three identifiers, and you
                        can count them yourself in the file.
                    </BlogText>

                    <BlogHighlight>
                        Scoring is binary. The line is <code>score: Number(items.length === 0)</code>, so one violation
                        of any one of the thirty-three scores the audit zero.
                    </BlogHighlight>

                    <BlogText>
                        That changes how a failure should be read. A site with a single unnamed icon link and an
                        otherwise clean structure fails identically to a site built entirely from unlabelled divs.
                        Nothing in the score distinguishes them. If you are looking at a failing audit, open the table:
                        it lists the failing rule, and Lighthouse shows only the first offending element per rule, so
                        the visible list is shorter than the real one.
                    </BlogText>
                    <BlogText>
                        Worth pinning the version if you quote the count. We read the main branch on 4 September 2026;
                        write-ups elsewhere say thirty-eight, and the build running inside PageSpeed Insights on the day
                        you test may not match either.
                    </BlogText>

                    <BlogHeader id="w3c-definition">What the standard says, as opposed to the audit</BlogHeader>

                    <BlogText>
                        The phrase &ldquo;well-formed accessibility tree&rdquo; is Lighthouse&apos;s own. It is the
                        audit&apos;s title string, sitting in that same file as
                        <code>title: &apos;Accessibility tree is well-formed&apos;</code>. WAI-ARIA defines the tree
                        itself without ever using the word.
                    </BlogText>
                    <BlogText>
                        WAI-ARIA 1.2, a W3C Recommendation since 6 June 2023, defines an accessibility tree in its
                        glossary as a{" "}
                        <a
                            href="https://www.w3.org/TR/wai-aria-1.2/#dfn-accessibility-tree"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-cognac hover:underline"
                        >
                            &ldquo;tree of accessible objects that represents the structure of the user interface&rdquo;
                        </a>
                        . Each node is an element as exposed through a platform accessibility API. That definition sits
                        in a section marked non-normative; the requirements about which elements must and must not
                        become accessible objects are in Section 7.
                    </BlogText>

                    <BlogHeader id="not-just-screen-readers">Who reads the tree, besides screen readers?</BlogHeader>

                    <BlogText>
                        Five of the six assistive technologies the specification names are not screen readers. WAI-ARIA
                        1.2 lists screen magnifiers, screen readers, text-to-speech software, speech recognition
                        software, alternate input technologies such as head pointers, on-screen keyboards, single
                        switches and sip-and-puff devices, and alternate pointing devices.
                    </BlogText>
                    <BlogText>
                        Section 3.3 is normative and it is the part that matters here. It states that speech recognition
                        systems and alternate input devices require the ability to control a web application
                        device-independently, and that user agents must provide a way to notify the application when a
                        state or property changes through the accessibility API. Microsoft&apos;s own UI Automation
                        documentation says the same API lets automated test scripts interact with an interface, and its
                        Win32 accessibility page lists the expected clients as screen readers, magnifiers, speech
                        recognisers and eye trackers.
                    </BlogText>
                    <BlogHighlight>
                        The tree was never a screen reader feature that agents happen to borrow. It is the general
                        interface for anything driving a page without eyes, and the specification said so years before
                        anyone scored a site on agentic browsing.
                    </BlogHighlight>

                    <BlogHeader id="fix-each-check">How do you fix each of the three?</BlogHeader>

                    <BlogText>
                        Read which audit failed before touching anything, because the three have nothing in common and
                        the wrong fix costs a week. Below is what each failure means and where the work actually sits.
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
                        This fails when controls have no accessible name, headings skip levels, landmarks are missing,
                        or interactive elements are built from divs with click handlers rather than buttons and links.
                        An assistant reads your page through roughly the structure a screen reader uses, so the fix is
                        ordinary semantic HTML, which gives each control an accessible name and the right ARIA role: real buttons, labelled form fields, headings in order, alt text that
                        describes the image. There is no AI-specific markup to add. A page-builder site fails this
                        most often because the builder emits nested divs where elements should be. So the fix is sometimes the template, not the page.
                    </BlogText>

                    <h3 className="mt-8 mb-3 text-xl font-bold text-charcoal">Cumulative Layout Shift</h3>
                    <BlogText>
                        The threshold is 0.1 or below. One site we measured on 29 August 2026 returned 0.906, roughly nine times over.
                        Layout shift comes from images and embeds without dimensions, fonts that swap after paint,
                        cookie banners and chat widgets injected late, and ads that reserve no space. It is the most
                        mechanical of the three to fix and the most commonly ignored, because it looks like a design
                        nuisance, not a machine-readability problem. Set explicit width and height on media,
                        reserve space for anything injected, and load fonts so they do not reflow the page.
                    </BlogText>

                    <h3 className="mt-8 mb-3 text-xl font-bold text-charcoal">llms.txt follows recommendations</h3>
                    <BlogText>
                        This one is a single file at the root of your domain, and it is the cheapest point on the
                        board. In our 30 November 2026 run, sites with no file were marked not applicable, so the
                        check failed only where a file existed and broke the format, 3 of the 17 sites that had one.
                        On one site in our earlier run, the fetch timed out, which also counts as a fail.
                    </BlogText>
                    <BlogText>
                        Be clear about what you are buying, though. We have written separately about how rarely
                        answer engines request this file. Passing this audit earns a Lighthouse point and does not,
                        on the evidence we have, meaningfully change whether an assistant quotes you. Add it because
                        it is ten minutes of work and a check on a report someone will run, not because it is the
                        thing that gets you cited. Anyone selling llms.txt as an AI visibility strategy is selling
                        you the easiest third of an experimental score.
                    </BlogText>

                    <BlogHeader id="how-to-pass">How to Test and Resolve the Current Checks</BlogHeader>

                    <div className="my-4 p-4 bg-stone-50 border-l-4 border-cognac rounded-r-xl">
                        <p className="text-xs font-bold text-cognac uppercase tracking-wide mb-1">Quick Answer</p>
                        <p className="text-sm text-stone-700 leading-relaxed">Run the current category in its required Chrome version, save the report, and resolve each reported failure on the named page. Platform labels do not determine the outcome. Test semantic names and relationships, layout stability, llms.txt only where intended, and any registered WebMCP tools under their actual conditions.</p>
                    </div>

                    <BlogText>
                        Diagnose before choosing a fix. A missing accessible name may be a component defect; layout movement may come from dimensions, fonts, ads, consent tools, or injected content; a tool-registration failure may be configuration or timing. Some sites need targeted repairs. A migration is appropriate when the current platform or architecture blocks the agreed controls, not just because one experimental audit failed.
                    </BlogText>

                    <div className="my-6 rounded-r-xl border-l-4 border-cognac bg-stone-50 p-6">
                        <h3 className="font-bold text-charcoal">What to hand your developer</h3>
                        <p className="mt-2 text-sm text-stone-700 leading-relaxed">
                            &ldquo;Fix every failing Agentic Browsing check on [URL] using semantic HTML. Don&apos;t
                            change the visual design. Every interactive control needs an accessible name. Send me
                            the before and after reports and a list of the elements you changed.&rdquo;
                        </p>
                        <p className="mt-2 text-sm text-stone-600">If you&apos;d rather we did it, book a call below.</p>
                    </div>


                    <div className="my-8 p-6 bg-stone-50 border border-stone-200 rounded-2xl text-center">
                        <CalModalButton className="inline-flex items-center gap-2 px-8 py-3 bg-cognac text-white font-bold rounded-full text-sm hover:bg-orange-600 transition-all">
                            Book a 15-min call <ArrowRight className="w-4 h-4" />
                        </CalModalButton>
                        <p className="text-xs text-stone-600 mt-3">Share your URL, platform, and target journey. We will scope the current checks and their limits.</p>
                    </div>

                    <BlogHeader id="what-to-do-now">What to Do Now</BlogHeader>
                    <BlogText>
                        The trap with anything labeled &ldquo;the future of the web&rdquo; is overbuilding for a standard that has not landed. So here is the sequence, in order.
                    </BlogText>
                    <BlogList items={[
                        <>{"Record the current Chrome and "}<Link href="/blog/how-to-achieve-100-pagespeed" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Lighthouse</Link>{" versions, URL, page state, consent state, viewport, and individual audit output."}</>,
                        "Fix semantic and accessibility defects because they affect people and supported agents, then regression-test the actual controls.",
                        "Treat llms.txt as a maintainable discovery file for named consumers, not a ranking or citation lever.",
                        "Prototype WebMCP only for a defined journey with security, privacy, fallback, origin-trial, and acceptance requirements.",
                        "Measure agent task completion, referrals, and sales separately from the Lighthouse pass ratio.",
                        "Watch for one specific trigger: the point at which the WebMCP audits stop reporting Not Applicable for ordinary sites and start being scored. That is the signal that the action layer is worth building, and it costs nothing to wait for.",
                    ]} />

                    <BlogText>
                        Start with the pages that take enquiries, bookings or orders, because a failed check there is a lost customer rather than a lower score. We build sites that pass these checks as part of normal delivery; ongoing work is under <Link href="/services/ai-seo" className="text-cognac hover:underline font-medium">AI SEO services</Link>.
                    </BlogText>
                    <BlogHeader id="bottom-line">The Bottom Line</BlogHeader>
                    <BlogText>
                        Treat Lighthouse&apos;s experimental category as a versioned diagnostic. It highlights selected accessibility, stability, discoverability, and tool-registration conditions. It does not rank your site, certify every agent, or forecast business results.
                    </BlogText>
                    <BlogText>
                        If these checks are relevant to a migration, we can put the supported pages, environment, audit version, pass criteria, and exclusions into the accepted scope. The primary deliverable is a tested migration plan, not an open-ended promise that every future audit or agent will pass.
                    </BlogText>

                    <section className="mb-10 rounded-2xl border border-stone-200 bg-stone-50 p-6">
                        <h2 className="text-xl font-bold text-charcoal mb-3">Primary references</h2>
                        <ul className="space-y-2 text-sm">
                            <li><a className="text-cognac underline underline-offset-4" href="https://developer.chrome.com/docs/lighthouse/agentic-browsing/scoring" target="_blank" rel="noreferrer">Chrome: Lighthouse Agentic Browsing scoring</a> (checked November 30, 2026)</li>
                            <li><a className="text-cognac underline underline-offset-4" href="https://github.com/GoogleChrome/lighthouse/blob/main/core/audits/agentic/agent-accessibility-tree.js" target="_blank" rel="noreferrer">Lighthouse source: agent-accessibility-tree audit</a> and <a className="text-cognac underline underline-offset-4" href="https://github.com/GoogleChrome/lighthouse/blob/main/core/audits/agentic/ard-schema.js" target="_blank" rel="noreferrer">ard-schema audit</a> (checked November 30, 2026)</li>
                            <li><a className="text-cognac underline underline-offset-4" href="https://github.com/GoogleChrome/lighthouse/releases/tag/v13.6.0" target="_blank" rel="noreferrer">Lighthouse 13.6.0 release</a> (October 27, 2026)</li>
                            <li><a className="text-cognac underline underline-offset-4" href="https://help.openai.com/en/articles/12627856-publishers-and-developers-faq" target="_blank" rel="noreferrer">OpenAI: publishers and developers FAQ</a> (checked July 31, 2026)</li>
                            <li><a className="text-cognac underline underline-offset-4" href="https://www.w3.org/WAI/ARIA/apg/" target="_blank" rel="noreferrer">W3C: WAI-ARIA Authoring Practices</a> (checked July 31, 2026)</li>
                        </ul>
                    </section>

                    <BlogFaq faqs={postFAQs} heading="Frequently Asked Questions" id="faq" />

                    <section className="mb-10 mt-8 md:mt-10">
                        <h2 className="text-xl font-bold text-stone-900 mb-3">Related Reading</h2>
                        <p className="text-stone-700 leading-relaxed mb-3">
                            For an adjacent commerce protocol, see our review of <Link href="/blog/google-universal-commerce-protocol-what-it-means-for-your-store" className="text-cognac hover:underline font-medium">Google&apos;s Universal Commerce Protocol</Link>. For a separate measurement problem, read <Link href="/blog/fix-meta-ad-tracking-2026" className="text-cognac hover:underline font-medium">how to investigate ad-tracking gaps</Link>. For the terminology used across these pieces, see the <Link href="/blog/aeo-web-performance-glossary" className="text-cognac hover:underline font-medium">AEO and web performance glossary</Link>. And for our bounded approach to AI-search eligibility, see <Link href="/ai-info" className="text-cognac hover:underline font-medium">how PandaCodeGen approaches AI search</Link>.
                        </p>
                    </section>

                    <TopicUpLink postId="agentic-browsing-pagespeed-score" />

                    <RelatedPosts currentPostId="agentic-browsing-pagespeed-score" />

                </article>
            </section>

        </main>
    );
}
