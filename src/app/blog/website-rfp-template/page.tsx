import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight, Download } from "lucide-react";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogList, BlogText } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import rfpSections from "@/data/website-rfp-template.json";
import rfpExample from "@/data/website-rfp-example.json";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const QuoteModalButton = dynamicImport(() => import("@/components/ui/QuoteModalButton"));

const postId = "website-rfp-template";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
// 18 Dec 2026: template page from the Search Console gap scan. The sections live in
// src/data/website-rfp-template.json; public/resources/website-rfp-template.docx is generated
// from the same file, so regenerate the Word file whenever the JSON changes.
// The advice section is first-hand from the bidder's side; it names no RFP issuer.
// 19 Dec 2026: filled-in example added (src/data/website-rfp-example.json, a fictional nonprofit).
// Both Word files come from scripts/make_rfp_docx.py (template | example).
const title = "Website RFP Template and Example: Free Web Design RFP (Word)";
const description =
    "A free website RFP template in Word, a filled-in example for a fictional nonprofit redesign, and what we see from the bidder's side that gets better proposals.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: ["website RFP template", "website RFP example", "web design RFP template", "website redesign RFP template", "request for proposal website", "website RFP"],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-12-18",
        modifiedTime: "2026-12-19",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath(`/blog/${postId}`)],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "W3C: Web Content Accessibility Guidelines (WCAG) 2.2", url: "https://www.w3.org/TR/WCAG22/" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            image: ogImageUrlForPath(`/blog/${postId}`),
            description,
            datePublished: "2026-12-18",
            dateModified: "2026-12-19",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["Request for proposal", "Website development", "Website redesign", "Web accessibility"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Hiring a web developer",
            inLanguage: "en-US",
            about: [
                { "@type": "Thing", name: "Request for proposal", sameAs: ["https://en.wikipedia.org/wiki/Request_for_proposal"] },
                { "@type": "Thing", name: "Web design", sameAs: ["https://en.wikipedia.org/wiki/Web_design"] },
            ],
            timeRequired: "PT9M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: sources.map((source) => ({ "@type": "CreativeWork", ...source })),
        },
        {
            "@type": "WebPage",
            name: title,
            "@id": `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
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

const exampleHighlights = rfpExample.sections
    .filter((section) => section.tip && section.says)
    .map((section) => ({ section: section.h.replace(/^\d+\.\s*/, ""), says: section.says, why: section.tip }));

const inlineLinkClass =
    "font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac";

export default function WebsiteRfpTemplatePage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "Website RFP template")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Free template</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Website RFP Template: <span className="italic text-cognac">A Free Web Design Request for Proposal</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            A website RFP (request for proposal) tells agencies what you need, by when and for roughly
                            how much, so their proposals can be compared side by side. This template has the 10
                            sections a good one covers: key dates, about you, the current site, goals, scope, technical
                            requirements, budget, what to include in a proposal, how you&apos;ll choose, and a contact.
                            Download it as a Word file, copy it from this page, or start from the filled-in example below.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">Written December 18, 2026, example added December 19, from the bidder&apos;s side: we answer website RFPs from nonprofits, public bodies and businesses in the US, Canada and Europe.</p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id={postId} />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId={postId} published="2026-12-18" readTime="9 min read" />

                    <section id="download" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-3 text-2xl font-bold text-charcoal">Download the website RFP template and example</h2>
                        <p className="mb-5 leading-relaxed text-stone-700">
                            Two Word files, free, with no email needed. Both open in Word or Google Docs. In the template,
                            replace everything in [square brackets], delete what doesn&apos;t apply, and send it as a PDF.
                            The example shows the same template filled in for a made-up nonprofit.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <a href="/resources/website-rfp-template.docx" download className="inline-flex items-center gap-2 rounded-full bg-charcoal px-5 py-3 text-sm font-bold text-white hover:bg-black">
                                <Download className="h-4 w-4" aria-hidden="true" /> Website RFP template (Word)
                            </a>
                            <a href="/resources/website-rfp-example.docx" download className="inline-flex items-center gap-2 rounded-full border border-charcoal/30 bg-white px-5 py-3 text-sm font-bold text-charcoal hover:border-charcoal">
                                <Download className="h-4 w-4" aria-hidden="true" /> Filled-in example (Word)
                            </a>
                        </div>
                    </section>

                    <BlogHeader id="template">The website RFP template</BlogHeader>
                    <BlogText>
                        Here is the full template. Section 5 is the one that decides whether proposals are comparable:
                        split it into must-haves, nice-to-haves and out of scope, so every agency prices the same thing.
                    </BlogText>
                    <div className="my-6 rounded-2xl border border-stone-200 bg-stone-50 p-6 md:p-8">
                        <p className="mb-6 font-serif text-2xl text-charcoal">Request for Proposal: Website [Redesign / New Build] for [Organization name]</p>
                        {rfpSections.map((section) => (
                            <div key={section.h} className="mb-6 last:mb-0">
                                <h3 className="mb-2 text-lg font-bold text-charcoal">{section.h}</h3>
                                <ul className="list-disc space-y-1 pl-6 text-stone-700">
                                    {section.items.map((item) => <li key={item}>{item}</li>)}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <BlogHeader id="example">Website RFP example: the template filled in</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Here is the template filled in for Alder Creek Literacy Council, a made-up nonprofit replacing
                            a 2019 WordPress site. It needs online class sign-ups, donations, two languages and an
                            accessible design, which covers most of what a redesign RFP has to say. Every name, address,
                            date and figure in it is invented to show the format, so set your own scope and budget.
                        </BlogText>
                    </div>
                    <div className="my-8 overflow-x-auto rounded-xl border border-stone-200">
                        <table className="w-full min-w-[640px] text-left text-sm">
                            <caption className="sr-only">Five lines from the website RFP example and why each is written that way</caption>
                            <thead className="bg-stone-100 text-charcoal">
                                <tr>
                                    <th scope="col" className="p-4">Section</th>
                                    <th scope="col" className="p-4">What the example says</th>
                                    <th scope="col" className="p-4">Why it&apos;s written this way</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                {exampleHighlights.map((row) => (
                                    <tr key={row.section}>
                                        <th scope="row" className="p-4 font-bold">{row.section}</th>
                                        <td className="p-4">{row.says}</td>
                                        <td className="p-4">{row.why}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <details className="group my-6 rounded-2xl border border-stone-200 bg-white p-6 md:p-8">
                        <summary className="cursor-pointer font-bold text-charcoal">Read the full example ({rfpExample.sections.length} sections)</summary>
                        <p className="mt-6 mb-2 font-serif text-2xl text-charcoal">{rfpExample.title}</p>
                        <p className="mb-6 rounded-xl bg-cognac/5 p-4 text-sm text-stone-700"><strong className="text-cognac">Example.</strong> {rfpExample.note}</p>
                        {rfpExample.sections.map((section) => (
                            <div key={section.h} className="mb-6 last:mb-0">
                                <h3 className="mb-2 text-lg font-bold text-charcoal">{section.h}</h3>
                                <ul className="list-disc space-y-1 pl-6 text-stone-700">
                                    {section.items.map((item) => <li key={item}>{item}</li>)}
                                </ul>
                                {section.tip && (
                                    <p className="mt-3 rounded-lg bg-stone-100 p-3 text-sm italic text-stone-600">
                                        <span className="font-bold not-italic text-cognac">Why it&apos;s written this way:</span> {section.tip}
                                    </p>
                                )}
                            </div>
                        ))}
                    </details>
                    <BlogText>
                        The example is also a{" "}
                        <a href="/resources/website-rfp-example.docx" download className={inlineLinkClass}>Word file</a>, with
                        the same notes, if you&apos;d rather edit it than start from the blank template.
                    </BlogText>

                    <BlogHeader id="better-proposals">How to get better proposals: what we see from the bidder&apos;s side</BlogHeader>
                    <BlogText>
                        We read RFPs to decide whether to bid, so these are the things that, in our experience, decide
                        how many good agencies answer yours and how comparable their prices are.
                    </BlogText>
                    <BlogList
                        items={[
                            "Give a budget range. Without one, one agency prices a template site and another a custom platform, and the numbers can't be compared.",
                            "Say whether you prefer a platform, or ask agencies to recommend one with their reasons. Both work; leaving it unsaid gets you proposals on three different systems.",
                            "Ask for ongoing costs, not only the build price: hosting, maintenance, licences and support can cost more over three years than the build.",
                            "Only ask for insurance, registrations or certifications you actually need. Each one cuts the number of small agencies that can bid, and we have passed on RFPs for that reason.",
                            "Run a written questions round and share every answer with every bidder. It's the cheapest way to fix gaps in the scope before prices come in.",
                            "Ask for the domain, hosting, code and content accounts in your organization's name, with a full handover. Write it into the RFP so it's in the contract.",
                        ]}
                    />

                    <BlogHeader id="redesign">Website redesign RFP: what to add</BlogHeader>
                    <BlogText>
                        If you&apos;re replacing a site, give bidders what a migration needs: the current platform and
                        how many pages, posts and products it has; which pages bring in search traffic and enquiries;
                        what content moves, what gets rewritten and what gets cut; and a requirement that every old
                        address redirects to its closest new page. Our{" "}
                        <Link href="/blog/website-migration-checklist" className={inlineLinkClass}>website migration checklist</Link>{" "}
                        lists the steps a bidder should plan for, and{" "}
                        <Link href="/blog/website-redesign-cost" className={inlineLinkClass}>what a website redesign costs</Link>{" "}
                        helps you set the budget range.
                    </BlogText>

                    <BlogHeader id="budget">What to budget, and how to check the quotes</BlogHeader>
                    <BlogText>
                        For build prices by site size, see{" "}
                        <Link href="/blog/how-much-does-a-website-cost" className={inlineLinkClass}>how much a website costs</Link>.
                        When the proposals come back,{" "}
                        <Link href="/tools/website-quote-check" className={inlineLinkClass}>our website quote checker</Link>{" "}
                        puts each price beside listed prices from marketplaces and agencies, and{" "}
                        <Link href="/blog/cheap-web-developer" className={inlineLinkClass}>how to compare two quotes</Link>{" "}
                        lists what to check line by line. If you send this RFP to us, our website tiers are Starter
                        from $1,500 (up to 7 pages), Growth from $3,500 (8 to 20 pages) and Scale from $5,000 (more than
                        20 pages or a complex store), paid 30 percent at onboarding and 70 percent at launch. Builds with
                        bookings, payments and a portal start at $10,000, paid 30/40/30. If we fail to deliver the
                        signed scope, we refund 100% of the fees paid for it and start the refund within 4 to 5 business
                        days. Full details are on our{" "}
                        <Link href="/pricing" className={inlineLinkClass}>pricing page</Link>.
                    </BlogText>

                    {postFAQs.length > 0 && <BlogFaq faqs={postFAQs} heading="Frequently asked questions" id="faq" />}

                    <BlogHeader>Primary sources</BlogHeader>
                    <ul className="mb-12 space-y-3 text-sm text-stone-600">
                        {sources.map((source) => (
                            <li key={source.url}>
                                <a href={source.url} target="_blank" rel="noopener noreferrer" className={inlineLinkClass}>
                                    {source.name}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <h2 className="mb-3 font-serif text-3xl">Want us to read your RFP before it goes out?</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            Send us the draft. We&apos;ll point out anything that will make proposals hard to compare,
                            and you&apos;re free to send it to anyone you like afterwards.
                        </p>
                        <QuoteModalButton cta="rfp_template_review" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
                            Ask us to read your draft <ArrowRight className="h-4 w-4" />
                        </QuoteModalButton>
                    </section>

                    <TopicUpLink postId={postId} />

                    <RelatedPosts currentPostId={postId} />
                </article>
            </main>
        </>
    );
}
