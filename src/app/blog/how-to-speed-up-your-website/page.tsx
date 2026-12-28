import Image from "next/image";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowRight } from "lucide-react";
import { CheckCircle2 } from "@/components/ui/EditorialIcons";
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
const CalModalButton = dynamicImport(() => import("@/components/ui/CalModalButton"));

const postId = "how-to-speed-up-your-website";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "How to Speed Up Your Website in 2026: 12 Checks";
const description =
    "Find what slows a page down, understand your PageSpeed result and choose the right fix before changing platforms.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    keywords: [
        "how to speed up website",
        "website speed optimization",
        "slow website fixes",
        "PageSpeed optimization",
        "Core Web Vitals",
        "improve website loading speed",
        "how to make my website faster",
        "reduce page load time",
        "website speed test",
    ],
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-04-30",
        modifiedTime: "2026-12-22",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/how-to-speed-up-your-website")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "Google Search Central: Core Web Vitals", url: "https://developers.google.com/search/docs/appearance/core-web-vitals" },
    { name: "Chrome: Lighthouse performance scoring", url: "https://developer.chrome.com/docs/lighthouse/performance/performance-scoring" },
    { name: "web.dev: field data and lab data", url: "https://web.dev/articles/lab-and-field-data-differences" },
    { name: "PageSpeed Insights: about the data", url: "https://developers.google.com/speed/docs/insights/v5/about" },
    { name: "Chrome: Lighthouse overview", url: "https://developer.chrome.com/docs/lighthouse/overview" },
    { name: "web.dev: optimize Largest Contentful Paint", url: "https://web.dev/articles/optimize-lcp" },
    { name: "web.dev: HTTP cache", url: "https://web.dev/articles/http-cache" },
    { name: "Chrome UX Report methodology", url: "https://developer.chrome.com/docs/crux/methodology" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            description,
            datePublished: "2026-04-30",
            dateModified: "2026-12-22",
            image: ogImageUrlForPath(`/blog/${postId}`),
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                knowsAbout: ["Web performance", "Core Web Vitals", "Lighthouse", "Rendering strategies", "Next.js"],
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Performance",
            inLanguage: "en-US",
            timeRequired: "PT12M",
            about: [
                { "@type": "Thing", name: "Web performance", sameAs: ["https://en.wikipedia.org/wiki/Web_performance"] },
                { "@type": "Thing", name: "Core Web Vitals" },
                { "@type": "Thing", name: "Content delivery network", sameAs: ["https://en.wikipedia.org/wiki/Content_delivery_network"] },
                { "@type": "Thing", name: "Website speed optimization" },
            ],
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: sources.map((source) => ({ "@type": "CreativeWork", ...source })),
        },
        {
            "@type": "WebPage",
            "@id": `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            datePublished: "2026-04-30",
            dateModified: "2026-12-22",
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


function WebsiteSpeedGuideContent({ preview = false }: { preview?: boolean }) {
    const Container = preview ? "div" : "main";
    return (
        <>
            <Container className={preview ? "article-preview-main" : "min-h-screen bg-white pb-24 pt-28"}>
                {!preview && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />}
                <article className={preview ? "article-preview-content" : "mx-auto max-w-4xl px-5 sm:px-8"}>
                    {!preview && <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "Speed up your website")} />}
                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                        <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Website performance</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            How to Speed Up Your Website. <span className="italic text-cognac">Find the slow part first.</span>
                        </h1>
                        <p className="mt-5 text-base leading-7"><Link href="/free-audit" className="underline underline-offset-4">Want us to check your page? Run a free website audit.</Link></p>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            To speed up your website, pick one page that feels slow, find where the wait happens, make
                            one useful change, then test that same page again. Fixing the slowest part first improves
                            the page sooner than working down a list of tips, and the second test shows whether it worked.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Last reviewed December 22, 2026, against Google&apos;s PageSpeed Insights, Lighthouse and web.dev documentation. We re-tested this page the same day.
                        </p>
                        </div>
                        <div data-article-hero-screen data-website-example>
                            <figure>
                                <Image src="/blog-covers/how-to-speed-up-your-website.webp?v=20261001" alt="Developer inspecting a website and its network requests on a desktop monitor" width={1200} height={750} sizes="(min-width: 900px) 480px, 90vw" unoptimized />
                            </figure>
                        </div>
                    </header>

                    {preview ? <div data-article-byline className="flex items-center gap-3"><Image src="/team/hassan.png" alt="Hassan Jamal" width={56} height={56} className="h-14 w-14 object-cover" /><p><Link href="/about/hassan" className="font-semibold underline underline-offset-4">Hassan Jamal</Link><span className="block text-sm">Co-founder and Lead Engineer · April 30, 2026 · 12 min read</span></p></div> : <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="how-to-speed-up-your-website" published="2026-04-30" readTime="12 min read" linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/" />}
                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">Key takeaways</h2>
                        <BlogList
                            items={[
                                "Pick one page that feels slow, find where the wait happens, make one useful change, then test that same page again.",
                                "When PageSpeed Insights field data and the lab score disagree, start with the field data, because it describes what real visitors experienced.",
                                "Measure the server's response time before you pay for new hosting. If the first byte arrives quickly, the delay comes later and a new host won't fix it.",
                            ]}
                        />
                    </section>
                    <BlogHeader id="where-to-start">Start with the page that feels slow</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            You improve website speed by testing one page that matters to your visitors and fixing the
                            part causing the wait. You don&apos;t need all twelve checks. Name what feels slow first,
                            because a blank screen and a frozen form need different fixes.
                        </BlogText>

                        <ArticleContents initiallyOpen={false} />

                        <BlogText>
                            <strong>If you do not have a result yet:</strong> run{" "}
                            <a href="https://pagespeed.web.dev/" target="_blank" rel="noopener noreferrer" className="text-charcoal underline underline-offset-2 hover:text-stone-600 transition-colors">PageSpeed Insights</a>{" "}
                            on one specific URL. The top panel is field data from the Chrome User Experience Report
                            (CrUX), Google&apos;s record of real Chrome visits over the previous 28 days. The score
                            below comes from one simulated load, called a lab test.
                            If the two disagree, start with what real visitors experienced, then use the lab details
                            to investigate the cause.
                        </BlogText>

                        {preview && <p aria-hidden="true" className="mb-2 text-xs text-stone-500 sm:hidden">Swipe the table sideways to see every column.</p>}
                        <div className="my-8 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Start with the page that feels slow">
                            <table className="w-full min-w-[32rem] border-collapse text-sm">
                                <caption className="sr-only">
                                    Which of the twelve diagnostics to start with, by current PageSpeed Insights result.
                                </caption>
                                <thead>
                                    <tr className="bg-stone-100 text-left">
                                        <th scope="col" className="px-4 py-3 font-bold text-charcoal">Where you are</th>
                                        <th scope="col" className="px-4 py-3 font-bold text-charcoal">What this tells you</th>
                                        <th scope="col" className="px-4 py-3 font-bold text-charcoal whitespace-nowrap">Start at</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        ["Below 50", "There is room to improve, but the score alone will not tell you what caused the delay. Open the details for this page.", "Checks 5 to 10"],
                                        ["50 to 89", "Some changes may help. Start with the issues affecting this page.", "Checks 5 to 10"],
                                        ["90 or above", "This test looks good. Check whether real visitors and important actions have the same experience.", "Checks 2 and 9"],
                                        ["Not enough visitor data", "Google does not have enough Chrome visits to this page. It may show figures for your whole site instead, so check which one you are reading.", "Check 2"],
                                        ["Fast for you, slow for visitors", "Their phone, connection, location or page may differ from yours. Compare those conditions first.", "Checks 1 and 2"],
                                    ].map(([where, means, start]) => (
                                        <tr key={where} className="border-t border-stone-200 align-top">
                                            <th scope="row" className="row-head px-4 py-3 font-semibold text-charcoal">{where}</th>
                                            <td className="px-4 py-3 text-stone-600">{means}</td>
                                            <td className="px-4 py-3 text-stone-600 whitespace-nowrap">{start}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <BlogText>
                            You&apos;ve probably read the usual website speed optimization tips: compress images to WebP
                            or AVIF, minify CSS and JavaScript, enable caching, defer non-critical scripts, and use a
                            content delivery network (CDN) such as Cloudflare, which keeps copies of your files closer
                            to visitors. All of it can help. None of it tells you which one your page needs. Minifying
                            files saves a few kilobytes on a page whose real problem is a 2 MB hero image.
                        </BlogText>

                        <InsightBox variant="warning">
                            <strong>Shared hosting</strong> and <strong>plugins</strong> often get the blame before
                            anyone measures them. Check the server&apos;s response time before you move host, and
                            compare the page with a plugin on and off, on a staging copy, before you remove it. Make one
                            change at a time and retest the page, its forms and its checkout after each one, so if
                            something breaks you know what to undo.
                        </InsightBox>
                    </div>

                    <BlogHeader id="why-slow">Why is my website slow?</BlogHeader>
                    <BlogText>
                        A website is slow when one part of the page keeps the rest waiting: the server, a large image, a
                        script or an outside service. What you see on screen narrows it down. Find your symptom
                        here and go to that check first.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Symptoms of a slow website and the check to start with">
                        <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">What you see</th><th scope="col" className="p-4">Likely cause</th><th scope="col" className="p-4">Start at</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">Blank screen for a second or more</th><td className="p-4">Slow server response, redirects, or scripts and styles that block the page</td><td className="p-4"><a href="#origin-time" className="text-cognac hover:underline">Check 4</a>, then <a href="#javascript-long-tasks" className="text-cognac hover:underline">check 8</a></td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Text appears, main image arrives late</th><td className="p-4">The image is too large, or the browser finds it late</td><td className="p-4"><a href="#lcp-element" className="text-cognac hover:underline">Checks 5</a> and <a href="#images-video" className="text-cognac hover:underline">6</a></td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Page looks ready but taps do nothing</th><td className="p-4">JavaScript is keeping the phone busy</td><td className="p-4"><a href="#javascript-long-tasks" className="text-cognac hover:underline">Check 8</a>, then <a href="#third-parties" className="text-cognac hover:underline">check 10</a></td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Page jumps while you read</th><td className="p-4">Images, banners or fonts load without reserved space</td><td className="p-4"><a href="#stabilize-layout" className="text-cognac hover:underline">Check 9</a></td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Fast the second time, slow the first</th><td className="p-4">Your browser is reusing files a new visitor has to download</td><td className="p-4"><a href="#fast-for-you" className="text-cognac hover:underline">Why it seems fast to you</a>, then <a href="#cache-cdn" className="text-cognac hover:underline">check 11</a></td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Only product, cart or booking pages are slow</th><td className="p-4">That page has its own scripts, database work or outside services</td><td className="p-4"><a href="#confirm-route" className="text-cognac hover:underline">Check 1</a></td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader id="worked-example">A worked example, measured on this page</BlogHeader>
                    <BlogText>
                        We ran this page through PageSpeed Insights on December 22, 2026: three mobile runs and three desktop
                        runs with Lighthouse 13.9.0. The table shows the middle result of each three. It scored 98 on
                        mobile, and the main content appeared after 1.7 seconds on Google&apos;s simulated phone.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="PageSpeed Insights results for this page on December 22, 2026">
                        <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Measurement</th><th scope="col" className="p-4">Mobile</th><th scope="col" className="p-4">Desktop</th><th scope="col" className="p-4">What it tells you</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">Performance score</th><td className="p-4">98</td><td className="p-4">100</td><td className="p-4">A lab score from a simulated visit</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Largest Contentful Paint (LCP)</th><td className="p-4">1.7 s</td><td className="p-4">0.6 s</td><td className="p-4">When the main content appeared. Google&apos;s good threshold is 2.5 s</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Total Blocking Time</th><td className="p-4">66 ms</td><td className="p-4">19 ms</td><td className="p-4">How long scripts kept the page from responding while it loaded</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Cumulative Layout Shift</th><td className="p-4">0</td><td className="p-4">0.005</td><td className="p-4">How much the page moved while loading</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Total transferred</th><td className="p-4">819 KB</td><td className="p-4">877 KB</td><td className="p-4">Everything the browser downloaded</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">JavaScript</th><td className="p-4">331 KB</td><td className="p-4">355 KB</td><td className="p-4">About 40% of the download, on a page that is mostly text</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        The score hides something we&apos;d want to know. In August we measured this page in our own Chrome
                        setup at 427 KB, with 235 KB of JavaScript. The two setups differ, so the figures aren&apos;t an
                        exact before and after, but the page looks heavier than it was. Lighthouse also estimates that 78 KB of
                        the JavaScript isn&apos;t used on this page. It&apos;s fast enough today, and that script is
                        where we&apos;d look first if the next test came back slower.
                    </BlogText>
                    <BlogText>
                        That&apos;s the decision to make on your own page. If LCP is above 2.5 seconds, find out what is
                        holding it up. If it&apos;s already good, write the numbers down and spend your time elsewhere.
                        Our{" "}
                        <a href="https://github.com/hassan-pandagen/pandagen-official/tree/main/docs/research/datasets/speed-guide-pagespeed-2026-12" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">six results and the script</a>{" "}
                        are published so you can rerun the test.
                    </BlogText>
                    <InsightBox variant="warning" label="What this test does not show">
                        These are simulated visits. Google had no field data for this page on the day, so we can&apos;t say
                        what real visitors experienced. Field data in PageSpeed Insights or Search Console is the better
                        view of your visitors when you have it.
                    </InsightBox>
                    <BlogText>
                        Speed is a separate question from whether search engines can read the page. If your text only appears
                        after JavaScript runs, a faster server won&apos;t fix that. We cover it in{" "}
                        <Link href="/blog/lovable-site-not-showing-on-google" className="text-cognac hover:underline">why a site built with AI tools may not show on Google</Link>.
                    </BlogText>

                    <BlogQuote>
                        The platform label never diagnoses the problem. Following the request from DNS to render does.
                    </BlogQuote>

                    <BlogHeader id="confirm-route">1. Confirm the page and template</BlogHeader>
                    <BlogText>
                        Test the page people complain about, then one page of each other type: home, article, product or
                        service, form, cart and account. Each type loads different images and scripts, so a fast
                        homepage doesn&apos;t mean a fast checkout. Write down the address, date and result, so you have
                        something to compare with after the fix.
                    </BlogText>

                    <BlogHeader id="field-vs-lab">2. Separate field and lab data</BlogHeader>
                    <BlogText>
                        Use field data to decide whether real visitors have a problem, and lab data to find the cause. In{" "}
                        <a href="https://developers.google.com/speed/docs/insights/v5/about" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">PageSpeed Insights</a>,
                        field data covers the previous 28 days of real Chrome visits, and the lab test simulates a
                        mid-range phone on a mobile network. If your page has too little data, Google shows figures for
                        your whole site, so check the label before you read them as this page&apos;s result.
                    </BlogText>
                    <BlogText>
                        Google&apos;s good thresholds are LCP at or under 2.5 seconds, Interaction to Next Paint (INP) at or
                        under 200 milliseconds and Cumulative Layout Shift (CLS) at or under 0.1, each judged at the{" "}
                        <a href="https://web.dev/articles/defining-core-web-vitals-thresholds" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">75th percentile of visits</a>.
                        Once a page meets all three in field data, move on to other work and retest after each update. Our{" "}
                        <Link href="/blog/core-web-vitals-explained" className="text-cognac hover:underline">Core Web Vitals explainer</Link>{" "}
                        covers what each one measures, and the{" "}
                        <Link href="/blog/how-to-achieve-100-pagespeed" className="text-cognac hover:underline">100 PageSpeed guide</Link>{" "}
                        covers the score.
                    </BlogText>

                    <BlogHeader id="fast-for-you">Why it seems fast to you and slow to everyone else</BlogHeader>
                    <BlogText>
                        Your browser has already saved your site&apos;s images and files, and you&apos;re probably on a good
                        phone and a good connection. A first-time visitor on a mid-range Android over mobile data
                        downloads everything from scratch. To see what they see, open the page in a private window with
                        mobile throttling switched on in Chrome DevTools.
                    </BlogText>
                    <BlogText>
                        Google&apos;s 75th percentile adds to the gap: a page passes only when at least three quarters of its
                        visits meet the threshold. Your own quick visits don&apos;t cancel out the slow ones.
                    </BlogText>

                    <BlogHeader id="which-tool">Which tool answers which question</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Start with PageSpeed Insights, because it shows field and lab data for one page without installing anything. Move to another tool when you have a question it can&apos;t answer.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "PageSpeed Insights: eligible field data and a Lighthouse lab run for one URL in one place. Use it for the headline diagnosis and the shareable record.",
                            "Chrome DevTools: the Performance panel for main-thread traces and long tasks, the Network panel for request order and sizes, the Coverage panel for unused CSS and JavaScript, and Lighthouse for local runs before you push.",
                            "WebPageTest: repeat runs from chosen locations with chosen connection profiles. Use it when geography or network conditions are part of the complaint.",
                            "A waterfall tool such as GTmetrix: request-by-request timing when you need to see exactly which file blocks which.",
                            "Search Console Core Web Vitals report: which URL groups fail in the field across the whole property, so you test the right templates rather than the homepage.",
                        ]}
                    />
                    <BlogText>
                        PageSpeed Insights needs a public address, so it can&apos;t test a site on localhost or behind a
                        password. Use Lighthouse inside Chrome DevTools for that. Google&apos;s{" "}
                        <a href="https://developer.chrome.com/docs/lighthouse/overview" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">Lighthouse documentation</a>{" "}
                        says the DevTools version can test local sites and pages that need a login. Test the live page
                        again after launch, because your own computer has no real network delay.
                    </BlogText>

                    <BlogHeader id="trace-connection">3. Trace DNS, redirects and connection setup</BlogHeader>
                    <BlogText>
                        Remove redirects and slow lookups first if the wait happens before the page starts loading. The browser
                        has to find your server, follow any redirects and open a secure connection before it receives
                        anything, so no work on images or scripts will shorten this part.
                    </BlogText>
                    <BlogList
                        items={[
                            "Look for redirect chains, such as http to https to www. Each hop is another round trip.",
                            "Point menus, ads and email links at the final address, so visitors reach the page sooner.",
                            "Keep redirects that do a job, such as sign-in, language or campaign tracking.",
                        ]}
                    />

                    <BlogHeader id="origin-time">4. Measure how long your server takes to respond</BlogHeader>
                    <BlogText>
                        Time to first byte (TTFB) sets the floor for everything after it, because the browser can&apos;t start
                        until the page&apos;s HTML begins to arrive. If the first byte is slow, front-end work won&apos;t
                        help until the server, the cache or the network path is fixed.
                    </BlogText>
                    <BlogText>
                        In Chrome DevTools, open the Network panel, click the first request and read &ldquo;Waiting for server
                        response&rdquo;. Test twice, because the first visit after a cache clears is often slower. If the
                        wait is short next to the total load time on both, hosting isn&apos;t the main problem, so go to
                        the next check. If many of your visitors live far from your server, run a test from their region
                        in WebPageTest too.
                    </BlogText>

                    <BlogHeader id="lcp-element">5. Find the element that holds up the page</BlogHeader>
                    <BlogText>
                        Largest Contentful Paint (LCP) usually measures your hero image or main heading. PageSpeed Insights
                        names the element in its diagnostics. If it&apos;s an image, make sure it isn&apos;t lazy-loaded
                        and give it <code>fetchpriority=&quot;high&quot;</code>. If it&apos;s text, look at your fonts and
                        at styles that block the page.
                    </BlogText>
                    <BlogText>
                        Google&apos;s{" "}
                        <a href="https://web.dev/articles/optimize-lcp" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">LCP guide</a>{" "}
                        says never to lazy-load the LCP image, because that always delays it. Many image plugins
                        lazy-load everything by default, so check your settings.
                    </BlogText>

                    <BlogHeader id="images-video">6. Right-size images and video</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Serve images close to the size they appear on screen. A photo sized for a large desktop display costs a phone visitor the full download even in a small slot. Resizing it is often the biggest saving in this step, and visitors won&apos;t see a difference.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Provide several sizes of each image, so the browser can pick the right one.",
                            "Use WebP or AVIF, and compare the result with the original by eye.",
                            "Lazy-load images further down the page, but not the main one at the top.",
                            "For video, show a still image and load the player when someone presses play.",
                        ]}
                    />

                    <BlogHeader id="css-fonts">7. Trim CSS and fonts</BlogHeader>
                    <BlogText>
                        Cut the styles and font files the page doesn&apos;t use, so text can appear sooner. Keep to one or two
                        font families and only the weights you use. Set fonts to show a fallback while they load
                        (<code>font-display: swap</code>), then check the text doesn&apos;t jump when the real font
                        arrives. Test menus and forms after removing any CSS, because they break most easily.
                    </BlogText>

                    <BlogHeader id="javascript-long-tasks">8. Reduce JavaScript and long tasks</BlogHeader>
                    <BlogText>
                        Find the scripts this page loads and doesn&apos;t need, then remove or delay them. A visitor pays for
                        JavaScript twice, once to download it and again while the phone runs it. That&apos;s why
                        deleting a small script can help more than compressing a large image.
                    </BlogText>
                    <BlogList
                        items={[
                            "Open the Coverage panel in Chrome DevTools to see how much of each script the page uses.",
                            "Load booking, chat, map and review widgets only on the pages that use them.",
                            "Tap through your real menus, forms, filters and cart on a phone, and note anything that lags.",
                        ]}
                    />
                    <BlogText>
                        Scripts in the page head can hold back everything below them, which is one cause of a blank first
                        screen. Adding <code>defer</code> lets the page appear while the script downloads, and deferred
                        scripts still run in order. Use <code>async</code> only for a script that doesn&apos;t depend on
                        any other. Ask your developer to test forms and tracking after the change.
                    </BlogText>

                    <BlogHeader id="stabilize-layout">9. Stop the page from jumping</BlogHeader>
                    <BlogText>
                        Reserve space for anything that loads late, so visitors don&apos;t tap the wrong button. Give images,
                        videos and embeds a width and height, and don&apos;t insert banners above text people are
                        already reading. Check the cookie notice, form errors and success messages too, since a single
                        clean page load won&apos;t trigger them.
                    </BlogText>

                    <BlogHeader id="third-parties">10. Review outside scripts</BlogHeader>
                    <BlogText>
                        List every outside service the page loads and remove the ones nobody uses. Common ones are Google Tag
                        Manager, Google Analytics 4, a Meta Pixel, chat, heatmaps, maps, reviews and booking calendars.
                        For each one, write down who needs it and what happens if it fails to load.
                    </BlogText>
                    <BlogText>
                        Old tags often stay in Google Tag Manager after a campaign or supplier has gone. Ask whoever runs your
                        ads before you remove anything, and keep what your cookie consent setup depends on.
                    </BlogText>

                    <BlogHeader id="cache-cdn">11. Verify cache and CDN behavior</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Caching lets returning visitors and nearby servers reuse files, so pages load faster without rebuilding them each time. Test the first visit as well as the second, then check that price changes appear and that signed-in customers see their own information.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Keep carts, accounts and personal details out of any cache shared between visitors.",
                            "Change a price or a line of text and confirm visitors see the new version.",
                            "Test once with an empty cache and once with a full one, and note which result you're reading.",
                        ]}
                    />
                    <BlogText>
                        The setting to ask your developer or host about is the <code>Cache-Control</code> header.{" "}
                        <a href="https://web.dev/articles/http-cache" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">Google&apos;s guidance</a>{" "}
                        is one year for files whose name changes whenever their contents do, and <code>no-cache</code> for anything the browser should check with the server first, which suits
                        most HTML pages. Don&apos;t set a long lifetime on files that keep the same name, or visitors
                        can be stuck with the old version.
                    </BlogText>

                    <BlogHeader id="release-controls">12. Add release and regression controls</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Save today&apos;s results and repeat the same test after each update, so you notice when a new plugin, theme or campaign tag slows the site down.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Test the same pages three times and compare the middle result.",
                            "Write down the date, the tool version and what changed.",
                            "Check forms, checkout, tracking and cookie consent as well as the score.",
                            "Look at the Core Web Vitals report in Search Console a month later.",
                        ]}
                    />

                    <BlogHeader id="first-steps">What should you do first?</BlogHeader>
                    <BlogList
                        items={[
                            "Today: run PageSpeed Insights on the page that matters most and write down the LCP and what it blames.",
                            "This week: fix the largest item it names, or send the report to whoever looks after your site.",
                            "After the change: test the same page three times, then check field data once 28 days have passed.",
                        ]}
                    />
                    <BlogText>
                        If you know your platform, go straight to its guide:{" "}
                        <Link href="/blog/how-to-fix-slow-wordpress" className="text-cognac hover:underline">slow WordPress sites</Link>,{" "}
                        <Link href="/blog/shopify-store-speed-optimization" className="text-cognac hover:underline">Shopify storefronts</Link>,{" "}
                        <Link href="/blog/woocommerce-too-slow" className="text-cognac hover:underline">WooCommerce stores</Link>,{" "}
                        <Link href="/blog/wix-too-slow" className="text-cognac hover:underline">Wix sites</Link>,{" "}
                        <Link href="/blog/squarespace-too-slow" className="text-cognac hover:underline">Squarespace sites</Link> and{" "}
                        <Link href="/blog/gohighlevel-website-speed" className="text-cognac hover:underline">GoHighLevel pages</Link>.
                    </BlogText>

                    <BlogHeader id="optimize-or-rebuild">When to optimize and when to rebuild</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Repair first. Optimize unless the platform itself blocks
                            something you need. Your test results decide this, and the age of the site or a dislike of its
                            editor doesn&apos;t.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Optimize when the slow part is something you can change, such as images, scripts or caching, and the current site still suits you.",
                            "Rebuild on the same platform when the theme or template is the slow part and you're happy with how you run the site.",
                            "Migrate when the platform blocks something you need and the full cost over a few years supports moving.",
                        ]}
                    />
                    <BlogText>
                        If you do rebuild, get the speed target in writing. PandaCodeGen&apos;s handover target is 90 or
                        better in mobile and desktop Lighthouse for the pages named in the scope, shown with three
                        recorded runs per page. For example,{" "}
                        <Link href="/work/a-step-above-medical" className="text-cognac hover:underline">A Step Above Medical&apos;s</Link>{" "}
                        old home page scored 62 on a phone test on October 17, 2026, and the rebuilt one scored 99 on
                        December 13 (one run each). That is a lab result. We don&apos;t promise rankings, traffic or
                        revenue from it.
                    </BlogText>
                    <BlogText>
                        We quote repairs to their own scope. New websites start at $1,500 for up to 7 pages, $3,500 for
                        Growth and $5,000 for Scale, paid 30% to start and 70% at delivery. If we fail to deliver the
                        signed scope, we refund 100% of the fees paid for it and start the refund within 4 to 5 business
                        days. You don&apos;t have to move hosting or take a monthly plan to have a site repaired.
                    </BlogText>
                    <BlogText>
                        Our{" "}
                        <Link href="/blog/website-migration-cost-2026" className="text-cognac hover:underline">website migration cost breakdown</Link>{" "}
                        covers what changes the price of a move, and{" "}
                        <Link href="/blog/how-website-speed-affects-seo" className="text-cognac hover:underline">how website speed affects SEO</Link>{" "}
                        covers what speed can and can&apos;t do for your rankings.
                    </BlogText>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <CheckCircle2 className="mb-5 h-11 w-11 text-cognac" />
                        <h2 className="mb-3 font-serif text-3xl">Send us the page that feels slow</h2>
                        <p className="mb-6 leading-relaxed text-stone-300">
                            The free audit gives you a report on screen. You can also ask us there for a written review of up to three public pages.
                            We&apos;ll email up to three prioritized recommendations within 24 hours, and tell you if you
                            don&apos;t need a developer.
                        </p>
                        <div className="flex flex-wrap items-center gap-4">
                            <Link href="/free-audit" className="inline-flex items-center gap-2 rounded-full bg-cognac px-6 py-3 font-semibold text-white hover:bg-cognac/90">
                                Run the free audit <ArrowRight className="h-4 w-4" />
                            </Link>
                            <CalModalButton className="font-semibold text-white underline underline-offset-4">
                                Or book a 15-minute call
                            </CalModalButton>
                        </div>
                    </section>

                    {postFAQs.length > 0 && <BlogFaq faqs={postFAQs} />}
                    <TopicUpLink postId={postId} />

                    <RelatedPosts currentPostId={postId} />
                </article>
            </Container>
        </>
    );
}

export default function WebsiteSpeedGuide() {
    return <WebsiteSpeedGuideContent />;
}
