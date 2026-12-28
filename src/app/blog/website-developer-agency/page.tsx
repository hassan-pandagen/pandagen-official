import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";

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

const postId = "website-developer-agency";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "Website Developer Agency: Services, Costs and Selection in 2026";
const description =
    "What a website development agency should deliver, how agencies compare with freelancers and in-house teams, and which scope and ownership terms to check.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    keywords: [
        "website developer agency",
        "web development agency services",
        "hire website development agency",
        "website agency cost",
        "custom web development company",
        "what does a web development agency do",
        "agency vs freelancer website",
        "questions to ask a web agency",
        "website agency red flags",
    ],
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-05-12",
        modifiedTime: "2026-12-23",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/website-developer-agency")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "U.S. Copyright Office work made for hire", url: "https://www.copyright.gov/circs/circ30.pdf" },
    { name: "U.S. Copyright Office transfers", url: "https://www.copyright.gov/circs/circ01.pdf" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            image: ogImageUrlForPath("/blog/website-developer-agency"),
            description,
            datePublished: "2026-05-12",
            dateModified: "2026-12-23",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                knowsAbout: ["Web development agencies", "Project scoping", "Vendor contracts", "Next.js"],
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Agency selection",
            inLanguage: "en-US",
            wordCount: 1450,
            timeRequired: "PT7M",
            about: [
                { "@type": "Thing", name: "Web development", sameAs: ["https://en.wikipedia.org/wiki/Web_development"] },
                { "@type": "Thing", name: "Web design", sameAs: ["https://en.wikipedia.org/wiki/Web_design"] },
                { "@type": "Thing", name: "Outsourcing", sameAs: ["https://en.wikipedia.org/wiki/Outsourcing"] },
                { "@type": "Thing", name: "Vendor selection" },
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
            datePublished: "2026-05-12",
            dateModified: "2026-12-23",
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

export default function WebsiteDeveloperAgencyPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "Website developer agency")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Agency selection</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Website Developer Agency: <span className="italic text-cognac">What to Buy and Verify</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            A web development agency (or website developer agency) is a company that designs, builds, launches and supports websites for other businesses. You get a team, such as a designer, a developer and someone running the project, and one company responsible for the result. Hire one when the job needs several skills and nobody on your side can manage them. For a small, clear job, a good freelancer is often enough. We&apos;re an agency ourselves, so use the checks below on us too.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Checked December 23, 2026. Our prices and terms are the ones on our pricing page.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="website-developer-agency" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="website-developer-agency" published="2026-05-12" readTime="7 min read" linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/" />


                    <BlogHeader>Agency, freelancer or in-house?</BlogHeader>
                    <BlogText>
                        Choose an agency when the job needs design, code and content together. Choose a freelancer for one clear job, and hire in-house for work that never stops.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Agency, freelancer or in-house?">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Choice</th><th scope="col" className="p-4">Good for</th><th scope="col" className="p-4">What you still handle</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Freelancer</th><td className="p-4 align-top">One clear job, such as a landing page or a fix</td><td className="p-4 align-top">Direction, checking the work, and cover when they&apos;re away</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Agency</th><td className="p-4 align-top">A new site, a move or anything needing design, code and content together</td><td className="p-4 align-top">Agreeing the scope and giving feedback on time</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">In-house</th><td className="p-4 align-top">Work that never stops</td><td className="p-4 align-top">Hiring, training and the skills one person doesn&apos;t have</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        If you already have someone to plan the work and check it, we&apos;d expect a freelancer to cost you less. If you don&apos;t, that&apos;s what you&apos;re paying an agency for. <Link href="/blog/cheap-web-developer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">What a low-cost developer leaves you to cover</Link> goes further into that trade.
                    </BlogText>

                    <BlogHeader>What does a web development agency do?</BlogHeader>
                    <BlogText>
                        An agency builds new websites, moves sites between systems, builds online stores, makes tools such as bookings or portals, and looks after sites after launch. In more detail:
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>A new website:</strong> planning, design, build and a way for you to edit it afterwards.</li>
                        <li><strong>A move:</strong> taking your site from one system to another, such as Wix to WordPress, with each old address redirected (forwarded automatically) to its new one.</li>
                        <li><strong>An online store:</strong> products, payments, delivery and email.</li>
                        <li><strong>Something custom:</strong> bookings, a customer portal, a calculator or a link between two systems.</li>
                        <li><strong>Ongoing care:</strong> updates, backups, small changes and help when something breaks.</li>
                    </ul>
                    <BlogText>
                        Say which one you need before you ask for quotes. It makes the prices you get back much easier to compare.
                    </BlogText>

                    <BlogHeader id="process">The web development process, step by step</BlogHeader>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>Agree the scope.</strong> You list what the site must do, the agency asks questions, and both sides sign a list of what&apos;s included, what isn&apos;t and how it will be checked. This document is called the scope.</li>
                        <li><strong>Design.</strong> You see page layouts before the build starts. Changes are cheaper here than later.</li>
                        <li><strong>Build and test.</strong> You get a private link and see progress along the way. Forms, payments, phone screens and speed are tested on that link.</li>
                        <li><strong>Launch.</strong> The titles and short descriptions Google can show for each page are copied across, old addresses are redirected, the site goes live, and someone watches for errors.</li>
                        <li><strong>Handover and support.</strong> You receive the logins, a walkthrough and a clear answer on who fixes what from now on.</li>
                    </ol>
                    <BlogText>
                        Have three things ready: your text, your photos and one person who can approve each step. Missing content and slow feedback are the usual delays. Our own times are 1 to 2 weeks for a site of up to 7 pages, 2 to 4 weeks for 8 to 20 pages, and 3 to 6 weeks for larger ones. <Link href="/blog/how-long-does-a-custom-website-take" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">How long a custom website takes</Link> covers the schedule.
                    </BlogText>
                    <BlogText>
                        For a real example, we rebuilt MyCustomPatches, a WordPress site that had been running for ten years, in about 22 days. It has 13 page layouts, and it stayed online through the switch. <Link href="/work/mycustompatches" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">The case study</Link> has the scope and the client&apos;s review.
                    </BlogText>

                    <BlogHeader id="cost">How much does a website agency cost?</BlogHeader>
                    <BlogText>
                        Our <Link href="/pricing" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">published prices</Link> start at $1,500 for a site of up to 7 pages, $3,500 for 8 to 20 pages and $5,000 or more for larger ones, paid 30% to start and 70% on delivery. Websites with bookings, payments and a portal start at $10,000, paid 30/40/30. Those are our terms, not a market average. Pages, content and connections to other systems move the price, so send every agency the same written brief. Ask whether each quote is a fixed price or hourly. With hourly, you pay for the time it takes. <Link href="/blog/how-much-does-a-website-cost" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Our website cost guide</Link> covers other options, including doing it yourself.
                    </BlogText>
                    <BlogText>
                        You also pay something every month after launch. Without a support plan, a typical small site we build costs about $20 a month for hosting, plus your yearly domain renewal. Our guide to <Link href="/blog/website-monthly-running-cost" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">what a small site costs to keep running</Link> explains that figure. Our Website Care &amp; SEO Plan starts at $500 a month and covers hosting, maintenance, fixes, support and SEO work. Ask any agency for the same two figures: with their plan and without it.
                    </BlogText>
                    <BlogText>
                        You&apos;ll probably have to ask for prices. On December 22, 2026 we checked 13 sites of agencies and developer-hiring companies named in our comparison posts. Twelve loaded, and only one linked from its home page to a pricing page with a figure on it. It&apos;s a small group we already knew, not a survey.
                    </BlogText>

                    <BlogHeader id="verify">How to check an agency before you hire it</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>Open their past projects.</strong> Does each link still work, and does the live site still look like the case study? A site that was rebuilt since is worth asking about.</li>
                        <li><strong>Test one yourself.</strong> Put a live project through <a href="https://pagespeed.web.dev/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">PageSpeed Insights</a> instead of trusting a screenshot of a score.</li>
                        <li><strong>Read the middle reviews.</strong> They can show you delays and arguments over what was included.</li>
                        <li><strong>Talk to a past client.</strong> Ask what went wrong and how it was handled.</li>
                        <li><strong>Meet whoever will do the work.</strong> Not just the person selling it.</li>
                    </ul>
                    <BlogText>
                        Our own <Link href="/work" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">projects</Link> and <Link href="/about" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">team</Link> are public, so you can run the same checks. For a longer list, see <Link href="/blog/top-custom-web-development-agencies-usa-2026" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">our review of US custom development agencies</Link>.
                    </BlogText>

                    <BlogHeader>Seven questions to ask before you sign</BlogHeader>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Seven questions to ask before you sign">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Ask this</th><th scope="col" className="p-4">A good answer</th><th scope="col" className="p-4">Be wary if you hear</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Who will do the work?</th><td className="p-4 align-top">Names, one main contact, where they work and their hours, with similar projects you can open</td><td className="p-4 align-top">&quot;Our team handles that&quot;</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">What isn&apos;t included?</th><td className="p-4 align-top">A written list</td><td className="p-4 align-top">&quot;Everything&apos;s covered&quot;</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">How do we check it&apos;s finished?</th><td className="p-4 align-top">Named pages, a test method and what happens if it fails</td><td className="p-4 align-top">&quot;You&apos;ll love it&quot;</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">What counts as an extra charge?</th><td className="p-4 align-top">A written step you approve before work starts</td><td className="p-4 align-top">&quot;We&apos;ll sort it out as we go&quot;</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Whose name are the accounts in?</th><td className="p-4 align-top">Yours: domain (your web address), hosting (where the site is kept online), code, analytics and payments</td><td className="p-4 align-top">&quot;We keep those safe for you&quot;</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">What will it cost each month?</th><td className="p-4 align-top">One line per provider</td><td className="p-4 align-top">&quot;We&apos;ll work that out after launch&quot;</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">What happens if we stop halfway?</th><td className="p-4 align-top">What you keep, and what&apos;s refunded</td><td className="p-4 align-top">&quot;That never happens&quot;</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Ask every agency the same seven, including us.
                    </BlogText>

                    <BlogHeader>What should the contract say?</BlogHeader>
                    <BlogText>
                        The contract should put the accounts in your name, list old and new addresses, say how the site is approved as finished, and say what you get if the project stops early:
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>Accounts.</strong> Your domain, hosting, code, analytics and payment accounts should be registered to you. If hosting comes inside a monthly support plan, ask how the site moves to your own account when the plan ends.</li>
                        <li><strong>Redirects.</strong> If any page address changes, the contract should include a list mapping old addresses to new ones.</li>
                        <li><strong>How it&apos;s approved as finished.</strong> &quot;A fast site&quot; can&apos;t be checked. &quot;These five pages score 90 or more on phone and computer, in three tests each&quot; can. PageSpeed Insights is Google&apos;s free test, and it scores a page out of 100.</li>
                        <li><strong>Stopping early.</strong> Agree what you receive if the project ends in the middle.</li>
                    </ul>
                    <BlogText>
                        Paying for a website doesn&apos;t automatically make you the legal owner of its code. In the US that generally takes a signed document handing over the copyright, so ask for one, and have a lawyer check it if the code matters to your business. <Link href="/blog/do-you-own-your-website" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Do you own your website?</Link> explains what to look for. With us, the site is yours once you&apos;ve paid in full. We keep the tools we use across clients&apos; sites, and plugins, fonts or photos from other companies keep their own licences. If we fail to deliver the signed scope, we refund 100% of the fees paid for it and start the refund within 4 to 5 business days.
                    </BlogText>

                    <BlogHeader>Should they recommend WordPress, Shopify or custom?</BlogHeader>
                    <BlogText>
                        They should recommend what fits your work and your staff, and explain why. What can your staff edit? How do bookings and payments connect? What does it cost to run, and could another developer take over? Our pages on <Link href="/services/wordpress-migration" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">WordPress migration</Link>, <Link href="/services/ecommerce" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">online stores</Link>, <Link href="/services/webflow" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Webflow migration</Link> and <Link href="/services/custom-engineering" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">custom work</Link> show how we&apos;d answer. If you already have a site, the <Link href="/blog/website-redesign-cost" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">redesign cost guide</Link> may be the better place to start.
                    </BlogText>
                    {postFAQs.length > 0 && (
                        <>
                            <BlogFaq faqs={postFAQs} heading="Frequently asked questions" />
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
                        <h2 className="mb-3 font-serif text-3xl">Get a written scope you can compare</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            Tell us what the site has to do. We&apos;ll write down what&apos;s included, what isn&apos;t and the price, and you can use it to compare us with anyone else.
                        </p>
                        <ol className="mb-6 max-w-2xl list-decimal space-y-2 pl-6 leading-relaxed text-stone-300">
                            <li>You send your needs, and your current web address if you have one.</li>
                            <li>We ask questions, then write the scope.</li>
                            <li>You get a fixed price. Nothing starts until you agree to it.</li>
                        </ol>
                        <QuoteModalButton cta="website_developer_agency_plan" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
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
