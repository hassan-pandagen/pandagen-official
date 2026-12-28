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
import rfpForms from "@/data/website-rfp-forms.json";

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
// 19 Dec 2026, later: response form, pricing schedule, scoring sheet and a sample proposal added.
// The Word files and the scoring sheet come from scripts/make_rfp_files.py (template | example | scoring | all),
// which reads src/data/website-rfp-forms.json too. The sample proposal PDF is built from
// C:/Projects/proposals/_SAMPLES/alder-creek/deck/ac.mjs (outside the repo); its page refs match the forms JSON.
// The RFP counts are aggregates from 27 RFPs we reviewed (docs/research/datasets/website-rfps-reviewed);
// never publish rows or issuer names.
const title = "Website RFP Template and Example: Free Web Design RFP (Word)";
const description =
    "A free website RFP template with a response form, pricing schedule, filled-in example, scoring sheet and sample proposal, plus what 27 real RFPs asked for.";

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
        modifiedTime: "2026-12-21",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath(`/blog/${postId}`)],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "Oregon Department of Administrative Services: Proposal evaluation guidance", url: "https://www.oregon.gov/das/opm/pages/evaluation.aspx" },
    { name: "Hawaii State Procurement Office: Develop proposal evaluation strategy (cost normalization)", url: "https://spo.hawaii.gov/procurement-wizard/?p=371" },
    { name: "2 CFR 200.320: Procurement methods (evaluation factors and their relative importance)", url: "https://www.law.cornell.edu/cfr/text/2/200.320" },
    { name: "2 CFR 200.318: General procurement standards (conflicts of interest)", url: "https://www.law.cornell.edu/cfr/text/2/200.318" },
    { name: "2 CFR 200.319: Competition (unnecessary experience requirements)", url: "https://www.law.cornell.edu/cfr/text/2/200.319" },
    { name: "UK Government: Procurement Act 2023 guidance, Assessing competitive tenders", url: "https://www.gov.uk/government/publications/procurement-act-2023-guidance-documents-procure-phase/assessing-competitive-tenders-html" },
    { name: "UK Cabinet Office: Bid Evaluation Guidance Note (May 2021)", url: "https://assets.publishing.service.gov.uk/media/60a387e48fa8f56a3e32fa9a/Bid_evaluation_guidance_note_May_2021.pdf" },
    { name: "Partners for Public Good: Request for Proposals (RFP) Template (2025)", url: "https://partnersforpublicgood.org/procurement-excellence-network/wp-content/uploads/sites/2/2025/03/Request-for-Proposals-RFP-Template.pdf" },
    { name: "NASCIO and US Digital Response: Improving RFPs (February 2025)", url: "https://digitalgovernmenthub.org/wp-content/uploads/2025/03/NASCIO_USDR_Improving-RFPs_2025.pdf" },
    { name: "Arizona State University: Supplier-submitted RFP questions", url: "https://tech.asu.edu/supplier-submitted-rfp-questions" },
    { name: "Minnesota Office of State Procurement: Policy 26-02, vendor selection and best value", url: "https://mn.gov/admin/assets/OSP%20Policy%2026-02%20PT%20Vendor%20Selection%20and%20Consideration%20of%20Best%20Value_tcm36-762020.pdf" },
    { name: "W3C: Web Content Accessibility Guidelines (WCAG) 2.2", url: "https://www.w3.org/TR/WCAG22/" },
];

// What the 27 RFPs we reviewed asked for. Aggregates only; the method and limits are on the page.
const rfpCounts = [
    { what: "Asked for running costs (hosting, maintenance or support), not only the build", count: "23 of 27" },
    { what: "Mentioned accessibility", count: "24 of 27" },
    { what: "Named a WCAG level", count: "15 of 27 (2.1 AA in 10, 2.2 AA in 5)" },
    { what: "Published how proposals would be scored", count: "22 of 27" },
    { what: "Gave each scoring criterion a weight", count: "12 of 27" },
    { what: "Mentioned ownership of the site or a handover", count: "20 of 27" },
    { what: "Included content migration", count: "18 of 27" },
    { what: "Mentioned redirects or keeping search rankings, of those 18", count: "7 of 18" },
    { what: "Ran a written questions round", count: "16 of 27" },
    { what: "Shared the answers with every bidder", count: "11 of 27" },
    { what: "Had an interview or demo stage", count: "15 of 27" },
    { what: "Left the platform (CMS) to the bidder", count: "15 of 27" },
    { what: "Stated a budget", count: "9 of 27" },
    { what: "Supplied a pricing form or response form", count: "4 of 27" },
    { what: "Days to respond, issue date to deadline (where both were given)", count: "Median 29 (19 RFPs; 9 to 60)" },
    { what: "Price weight, where criteria were weighted", count: "Median 20% (12 RFPs; 15% to 60%)" },
];

// Worked scoring example, computed from the forms JSON and the example RFP's weights (section 9).
const exampleWeights = rfpExample.sections[8].items
    .map((item) => item.match(/^(.*): (\d+)%$/))
    .filter((m): m is RegExpMatchArray => m !== null)
    .map((m) => ({ name: m[1], weight: Number(m[2]) }));
const priceWeight = exampleWeights.find((w) => w.name.startsWith("Price"))?.weight ?? 0;
const qualityWeights = exampleWeights.filter((w) => !w.name.startsWith("Price"));
const threeYear = (bid: { build: number; monthly: number }) => bid.build + bid.monthly * 36;
const lowestThreeYear = Math.min(...rfpForms.exampleBids.map(threeYear));
const lowestBuild = Math.min(...rfpForms.exampleBids.map((bid) => bid.build));
const consensus = rfpForms.exampleConsensus as Record<string, number[]>;
const scoredBids = rfpForms.exampleBids.map((bid) => {
    const quality = consensus[bid.name].reduce((sum, score, i) => sum + (score / 5) * qualityWeights[i].weight, 0);
    const pricePoints = (lowestThreeYear / threeYear(bid)) * priceWeight;
    return {
        ...bid,
        total3: threeYear(bid),
        quality,
        pricePoints,
        buildPoints: (lowestBuild / bid.build) * priceWeight,
        total: quality + pricePoints,
    };
});
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
const pts = (n: number) => n.toFixed(2);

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
            dateModified: "2026-12-21",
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
            timeRequired: "PT15M",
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
                            A website RFP (request for proposal) tells agencies what your web design or website development
                            project needs, by when and for roughly how much, so their proposals can be compared side by
                            side. This template has the 10 sections a good one covers: key dates, about you, the current
                            site, goals, the scope of work, technical requirements, budget, what to include in a proposal,
                            your evaluation criteria, and a contact.
                            It also has a response form and a pricing schedule, so every bidder answers the same rows and
                            prices the same three years. Download it as a Word file with a filled-in example, a scoring
                            sheet and a sample proposal.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">Written December 18, 2026; updated December 19 with the example, scoring sheet, sample proposal and counts from 27 RFPs, and December 21 with the RFP steps and interview questions. Written from the bidder&apos;s side: we answer website RFPs from nonprofits, public bodies and businesses in the US, Canada and Europe, so we gain from clear ones. That&apos;s why the advice leans on rules that protect the buyer: published weights, prices kept from the panel, declared conflicts and accounts in your name.</p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id={postId} />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="website-rfp-template" published="2026-12-18" readTime="15 min read" />

                    <section id="download" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-3 text-2xl font-bold text-charcoal">Download the website RFP template, example, scoring sheet and sample proposal</h2>
                        <p className="mb-5 leading-relaxed text-stone-700">
                            Four files, free, with no email needed. In the template, replace everything in [square
                            brackets], delete what doesn&apos;t apply, and send it as a PDF. The example shows it filled in
                            for a made-up nonprofit. The scoring sheet (Excel or Google Sheets) scores the proposals you
                            get back, and the sample proposal shows how a bidder might answer the example. Your
                            organization&apos;s procurement rules come first, so check them before you issue it; the federal
                            rules quoted here apply only to US federal grant money. The example&apos;s names and budget are
                            invented, so replace all of them before you send anything to bidders.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <a href="/resources/website-rfp-template.docx" download className="inline-flex items-center gap-2 rounded-full bg-charcoal px-5 py-3 text-sm font-bold text-white hover:bg-black">
                                <Download className="h-4 w-4" aria-hidden="true" /> Website RFP template (Word)
                            </a>
                            <a href="/resources/website-rfp-example.docx" download className="inline-flex items-center gap-2 rounded-full border border-charcoal/30 bg-white px-5 py-3 text-sm font-bold text-charcoal hover:border-charcoal">
                                <Download className="h-4 w-4" aria-hidden="true" /> Filled-in example (Word)
                            </a>
                            <a href="/resources/website-rfp-scoring-sheet.xlsx" download className="inline-flex items-center gap-2 rounded-full border border-charcoal/30 bg-white px-5 py-3 text-sm font-bold text-charcoal hover:border-charcoal">
                                <Download className="h-4 w-4" aria-hidden="true" /> Scoring sheet (Excel)
                            </a>
                            <a href="/resources/website-rfp-sample-proposal.pdf" download className="inline-flex items-center gap-2 rounded-full border border-charcoal/30 bg-white px-5 py-3 text-sm font-bold text-charcoal hover:border-charcoal">
                                <Download className="h-4 w-4" aria-hidden="true" /> Sample proposal (PDF)
                            </a>
                        </div>
                    </section>

                    <BlogHeader id="steps">The 7 steps of a website RFP</BlogHeader>
                    <ol className="my-6 list-decimal space-y-2 pl-6 text-lg leading-relaxed text-stone-700">
                        <li><a href="#template" className={inlineLinkClass}>Write the RFP</a> from the template, with the scope of work split into must-haves, nice-to-haves and out of scope.</li>
                        <li><a href="#better-proposals" className={inlineLinkClass}>Issue it</a> with at least four weeks to respond.</li>
                        <li><a href="#better-proposals" className={inlineLinkClass}>Run a written questions round</a> and share every answer with every bidder.</li>
                        <li><a href="#response-form" className={inlineLinkClass}>Receive proposals</a> on the response form and pricing schedule.</li>
                        <li><a href="#scoring" className={inlineLinkClass}>Score each proposal</a> on your own, then agree one score per criterion as a panel.</li>
                        <li><a href="#interviews" className={inlineLinkClass}>Interview the shortlist.</a></li>
                        <li><a href="#sample-proposal" className={inlineLinkClass}>Decide</a>, and write the scope, the three-year price and account ownership into the contract.</li>
                    </ol>

                    <BlogHeader id="template">The website RFP template</BlogHeader>
                    <BlogText>
                        Here is the full template. Section 5, the scope of work, is the one that decides whether proposals
                        are comparable: split it into must-haves, nice-to-haves and out of scope, so every bidder prices
                        the same thing.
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
                        <p className="mt-6 text-sm text-stone-600">
                            The Word file adds two annexes: Annex A, a response form with one row per scope item, and
                            Annex B, a pricing schedule. Both are explained <a href="#response-form" className={inlineLinkClass}>below</a>.
                        </p>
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
                    <div className="my-8 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Website RFP example: the template filled in">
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
                        <p className="mb-6 rounded-xl bg-cognac/5 p-4 text-sm text-stone-700"><strong className="text-cognac">Example.</strong>{` ${rfpExample.note}`}</p>
                        {rfpExample.sections.map((section) => (
                            <div key={section.h} className="mb-6 last:mb-0">
                                <h3 className="mb-2 text-lg font-bold text-charcoal">{section.h}</h3>
                                <ul className="list-disc space-y-1 pl-6 text-stone-700 wrap-break-word">
                                    {section.items.map((item) => <li key={item}>{item}</li>)}
                                </ul>
                                {section.tip && (
                                    <p className="mt-3 rounded-lg bg-stone-100 p-3 text-sm italic text-stone-600">
                                        <span className="font-bold not-italic text-cognac">Why it&apos;s written this way:</span>{` ${section.tip}`}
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

                    <BlogHeader id="what-rfps-ask">What 27 real website RFPs asked for</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Most of the 27 website RFPs we reviewed asked for running costs as well as the build (23) and
                            mentioned accessibility (24). Only 9 stated a budget, and only 4 supplied a form for prices or
                            answers, so in the rest each bidder chose its own format. It&apos;s a small sample, so read it as
                            a pattern. Here is what the 27 included.
                        </BlogText>
                    </div>
                    <div className="my-8 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: What 27 real website RFPs asked for">
                        <table className="w-full min-w-[560px] text-left text-sm">
                            <caption className="sr-only">What 27 website RFPs reviewed from October to December 2026 included</caption>
                            <thead className="bg-stone-100 text-charcoal">
                                <tr>
                                    <th scope="col" className="p-4">What the RFP included</th>
                                    <th scope="col" className="p-4">How many</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                {rfpCounts.map((row) => (
                                    <tr key={row.what}>
                                        <th scope="row" className="p-4 font-normal">{row.what}</th>
                                        <td className="p-4 font-semibold text-charcoal">{row.count}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        How we counted: these are the website RFPs we received or found and considered bidding on between
                        mid-October and mid-December 2026. 13 came from public bodies, 10 from nonprofits and 4 from
                        associations; 18 were in the US, 3 in Canada, 3 in the UK, and one each in Austria, Sri Lanka and
                        Switzerland. 18 included a content move (2 of them as an option). It&apos;s a small sample that leans toward
                        projects a small agency can bid on, and RFPs we turned down early aren&apos;t in it, so read the
                        counts as a pattern, not a national rate. We don&apos;t name the issuers.
                    </BlogText>

                    <BlogHeader id="response-form">Make proposals comparable: a response form and a pricing schedule</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            A response form lists your requirements as rows, and each bidder answers every row. A pricing
                            schedule fixes the cost lines and the three years they cover. The template includes both,
                            as Annex A and Annex B. Partners for Public Good&apos;s 2025 RFP template recommends the same
                            idea: &ldquo;Using a response workbook can help to standardize proposals for review by the
                            evaluation team.&rdquo;
                        </BlogText>
                    </div>
                    <BlogText>
                        We&apos;ve seen the difference from the bidder&apos;s side. When one evaluation panel explained
                        why another bidder beat us, the reason was a concept that was more detailed, easier to follow, and
                        mapped each requirement to the planned work more clearly. A response form makes every bidder do
                        that, so the panel compares answers instead of writing styles. The{" "}
                        <a href="#sample-proposal" className={inlineLinkClass}>sample proposal</a> further down is a full
                        15-page answer built on these columns. Annex A has these columns:
                    </BlogText>
                    <BlogList items={rfpForms.responseColumns} />
                    <BlogText>
                        Here are five rows as a bidder might fill them in for the Alder Creek example. The &ldquo;Partly&rdquo;
                        and &ldquo;Alternative&rdquo; answers are the useful ones: they show exactly where a proposal
                        differs from what you asked for.
                    </BlogText>
                    <div className="my-8 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Make proposals comparable: a response form and a pricing schedule">
                        <table className="w-full min-w-[760px] text-left text-sm">
                            <caption className="sr-only">Five example rows from a filled-in Annex A response form</caption>
                            <thead className="bg-stone-100 text-charcoal">
                                <tr>
                                    <th scope="col" className="p-4">Ref</th>
                                    <th scope="col" className="p-4">Requirement</th>
                                    <th scope="col" className="p-4">Meets?</th>
                                    <th scope="col" className="p-4">How it will be delivered</th>
                                    <th scope="col" className="p-4">In the fixed price?</th>
                                    <th scope="col" className="p-4">Assumptions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                {rfpForms.responseExample.map((row) => (
                                    <tr key={row.ref}>
                                        <th scope="row" className="p-4 font-bold">{row.ref}</th>
                                        <td className="p-4">{row.requirement} ({row.priority.toLowerCase()})</td>
                                        <td className="p-4 font-semibold text-charcoal">{row.meets}</td>
                                        <td className="p-4">{row.how}</td>
                                        <td className="p-4">{row.inPrice}</td>
                                        <td className="p-4">{row.assumptions}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Annex B, the pricing schedule, asks for one-off costs in {rfpForms.oneOffLines.length} phases
                        ({rfpForms.oneOffLines.join("; ").toLowerCase()}), running costs for years 1 to 3 (hosting;
                        maintenance and support; licences and paid services; anything else), and a three-year total.
                        Optional extras go on a separate line, so they stay out of the comparison. Without a fixed layout
                        the totals rarely line up: 23 of the 27 RFPs we reviewed asked for running costs, but only 4
                        supplied a form for them. The template uses three years; use the term that matches your own
                        contract.
                    </BlogText>

                    <BlogHeader id="scoring">How do you score website proposals?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Publish your evaluation criteria and their weights in the RFP, as a simple scoring matrix. Then
                            have each panel member score every proposal from 0 to 5 on their own, agree one score per
                            criterion as a panel, and score price on the three-year total (the total cost of ownership)
                            instead of the build alone. For US federal grant money the first step is a
                            rule: under 2 CFR 200.320, &ldquo;all evaluation factors and their relative importance must be
                            identified.&rdquo; Of the 27 RFPs we reviewed, 22 published criteria and 12 gave weights.
                        </BlogText>
                    </div>
                    <BlogText>
                        This 0 to 5 scale is adapted from the Oregon Department of Administrative Services&apos;
                        evaluation guidance:
                    </BlogText>
                    <div className="my-8 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: a 0 to 5 scale for scoring proposals">
                        <table className="w-full min-w-[520px] text-left text-sm">
                            <caption className="sr-only">A 0 to 5 scale for scoring each criterion</caption>
                            <thead className="bg-stone-100 text-charcoal">
                                <tr>
                                    <th scope="col" className="p-4">Score</th>
                                    <th scope="col" className="p-4">Label</th>
                                    <th scope="col" className="p-4">What it means</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                {rfpForms.scoreScale.map((level) => (
                                    <tr key={level.score}>
                                        <th scope="row" className="p-4 font-bold">{level.score}</th>
                                        <td className="p-4">{level.label}</td>
                                        <td className="p-4">{level.meaning}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        For price, Oregon&apos;s guidance gives a formula: &ldquo;Cost Score = (Lowest Cost Proposal /
                        Proposal Cost) x Total Points&rdquo;. Hawaii&apos;s State Procurement Office uses the same ratio,
                        &ldquo;(Low Bid / Offeror Bid) x Total Points&rdquo;, so the lowest bid gets every price point. Apply it to the three-year total from Annex B, not the build
                        price. UK guidance under the Procurement Act 2023 makes the same point: &ldquo;it should be the
                        life-cycle cost that is used in the assessment of tenders&rdquo;. Here is why, with three made-up
                        bids for the Alder Creek example (price worth {priceWeight} points, quality {100 - priceWeight}):
                    </BlogText>
                    <div className="my-8 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: three example bids, scored">
                        <table className="w-full min-w-[760px] text-left text-sm">
                            <caption className="sr-only">Worked example: three bids scored on three-year cost and on build price alone</caption>
                            <thead className="bg-stone-100 text-charcoal">
                                <tr>
                                    <th scope="col" className="p-4">Bidder</th>
                                    <th scope="col" className="p-4">Build</th>
                                    <th scope="col" className="p-4">Running costs</th>
                                    <th scope="col" className="p-4">Three-year total</th>
                                    <th scope="col" className="p-4">Price points, three years</th>
                                    <th scope="col" className="p-4">Price points, build only</th>
                                    <th scope="col" className="p-4">Quality points</th>
                                    <th scope="col" className="p-4">Total</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                {scoredBids.map((bid) => (
                                    <tr key={bid.name}>
                                        <th scope="row" className="p-4 font-bold">{bid.name}</th>
                                        <td className="p-4">{usd(bid.build)}</td>
                                        <td className="p-4">{usd(bid.monthly)} a month</td>
                                        <td className="p-4">{usd(bid.total3)}</td>
                                        <td className="p-4">{pts(bid.pricePoints)}</td>
                                        <td className="p-4">{pts(bid.buildPoints)}</td>
                                        <td className="p-4">{pts(bid.quality)}</td>
                                        <td className="p-4 font-semibold text-charcoal">{pts(bid.total)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Bidder A has the cheapest build and the most expensive three years: {usd(scoredBids[0].total3 - lowestThreeYear)} more
                        than Bidder B. Scored on the build alone, A takes all {priceWeight} price points and comes second
                        overall; scored on three years, it comes last. Its {usd(scoredBids[0].monthly)} a month is also over
                        the example RFP&apos;s $250-a-month running budget, which a three-year score shows and a
                        build-only score hides. Bidder C wins either way, on quality. Whether an over-budget bid is scored
                        or ruled out is your call, so say which in the RFP. The bids are made up, so the table shows the
                        arithmetic, not evidence about real bids.
                    </BlogText>
                    <BlogText>
                        How much should price weigh? In the 12 RFPs we reviewed that weighted their criteria, the median
                        price weight was 20%, and all 22 that published criteria listed cost or value among them. Minnesota sets a floor for
                        its state professional and technical contracts: &ldquo;price must comprise a minimum of 30
                        percent of the total available points&rdquo;. The example uses {priceWeight}%.
                    </BlogText>
                    <BlogText>Four rules keep the scoring fair:</BlogText>
                    <ol className="my-6 list-decimal space-y-3 pl-6 text-lg leading-relaxed text-stone-700">
                        <li>
                            Score on your own first. Oregon&apos;s guidance says &ldquo;Rate each proposal
                            independently&rdquo;, so one strong voice doesn&apos;t set everyone&apos;s scores.
                        </li>
                        <li>
                            Agree one score per criterion, and don&apos;t just average. The UK Cabinet Office&apos;s
                            2021 bid evaluation note asks panels to &ldquo;agree a single justifiable consensus score
                            (which should not simply be an average)&rdquo;. The scoring sheet flags every criterion where
                            two scorers are 2 or more points apart, so the panel discusses the gap instead of hiding it in
                            an average.
                        </li>
                        <li>
                            Keep prices from the panel until quality is scored, as Oregon&apos;s guidance does: &ldquo;At no time should the
                            evaluation committee ever see or be informed of the cost proposals&rdquo;. Someone outside
                            the panel enters prices on the sheet&apos;s price tab, so price doesn&apos;t colour the quality
                            scores.
                        </li>
                        <li>
                            Declare conflicts before anyone reads a proposal. Under 2 CFR 200.318, no one with &ldquo;a
                            real or apparent conflict of interest may participate in the selection, award, or
                            administration&rdquo; of a federally funded contract. The sheet has a declaration for each
                            panel member, so a challenged award has a record.
                        </li>
                    </ol>
                    <BlogText>
                        The{" "}
                        <a href="/resources/website-rfp-scoring-sheet.xlsx" download className={inlineLinkClass}>scoring sheet</a>{" "}
                        does the arithmetic: criteria and weights, three-year price points, a tab for each of three
                        scorers, and a consensus tab that ranks the bidders. It opens filled in with the three bids
                        above and gives the same totals ({scoredBids.map((bid) => pts(bid.total)).join(", ")}), so you can
                        see it work before you clear it.
                    </BlogText>

                    <BlogHeader id="interviews">What to ask shortlisted bidders in the interview</BlogHeader>
                    <BlogText>
                        15 of the 27 RFPs we reviewed had an interview or demo stage. Use it for what a written proposal
                        can&apos;t show, and score it against the same criteria, on your own first:
                    </BlogText>
                    <BlogList
                        items={[
                            "Walk through the Partly and Alternative rows in your Annex A, and what each one costs.",
                            "Meet the people who will do the work, not only the person presenting.",
                            "Show the editor on a similar site doing a task your staff do every week, such as updating a class schedule.",
                            "Explain how they would meet a fixed launch date, and what they need from you to hit it.",
                        ]}
                    />

                    <BlogHeader id="sample-proposal">A sample proposal that answers the example RFP</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            The{" "}
                            <a href="/resources/website-rfp-sample-proposal.pdf" download className={inlineLinkClass}>sample proposal</a>{" "}
                            is how we&apos;d answer the Alder Creek RFP: 15 pages that follow its section 5 refs and the
                            Annex A columns, with a timeline, the team, support terms and the Annex B price layout. We
                            left the prices blank on purpose, because the Council and its budget are made up.
                        </BlogText>
                    </div>
                    <BlogText>When real proposals come back, look for the same five things in each one:</BlogText>
                    <BlogList
                        items={[
                            "Every requirement answered by its ref, with Partly or Alternative where it doesn't fully meet it.",
                            "What's outside the fixed price, priced separately as an optional extra.",
                            "Running costs for all three years, line by line, not only the build.",
                            "Who answers when something breaks, in which hours, and how fast.",
                            "The domain, hosting, code and content accounts in your organization's name.",
                        ]}
                    />

                    <BlogHeader id="better-proposals">Common website RFP mistakes, from the bidder&apos;s side</BlogHeader>
                    <BlogText>
                        We read RFPs to decide whether to bid. These mistakes cut how many good bidders answer yours and
                        how comparable their prices are. Each line is the fix, with the counts from the 27 we reviewed.
                    </BlogText>
                    <BlogList
                        items={[
                            "Give a budget range. Only 9 of the 27 RFPs we reviewed stated one. A 2025 report from NASCIO and US Digital Response says that publishing an RFP without its key details, budget among them, \"is asking vendors to price for that uncertainty, which will drive up bids.\"",
                            "Say whether you prefer a platform, or ask agencies to recommend one with their reasons. 15 of the 27 left it to the bidder and 6 named WordPress. Leaving it unsaid gets you proposals on three different systems.",
                            "Ask for running costs in a fixed format, not only the build price. 23 of the 27 asked for them, but only 4 supplied a form, so the totals rarely lined up. Annex B fixes that.",
                            "Only ask for insurance, registrations, certifications or years of experience you actually need. Each one cuts the number of small agencies that can bid, and we've passed on RFPs for that reason. For US federal grant money, 2 CFR 200.319 lists \"Requiring unnecessary experience and excessive bonding\" as a restriction on competition.",
                            "Give bidders time. Partners for Public Good recommends \"4-6 weeks as the minimum time the RFP is open\". The median in our sample was 29 days, and the shortest was 9.",
                            "Run a written questions round and share every answer with every bidder. 16 of the 27 had one, 14 of those set a question deadline, and 11 shared the answers. Arizona State University sets its question deadline \"at 2 weeks prior to the close of the RFP\"; in our 14, the median was 15.5 days before proposals were due.",
                            "Ask for the domain, hosting, code and content accounts in your organization's name, with a full handover. 20 of the 27 mentioned ownership or a handover; write it into yours so it's in the contract.",
                        ]}
                    />

                    <BlogHeader id="redesign">Website redesign RFP: what to add</BlogHeader>
                    <BlogText>
                        If you&apos;re replacing a site, give bidders what a migration needs: the current platform and
                        how many pages, posts and products it has (a sitemap export or a short site audit lists them);
                        which pages bring in search traffic and enquiries; what content moves, what gets rewritten and
                        what gets cut; and a requirement that every old address gets a 301 redirect to its closest new
                        page. Of the 18 RFPs in our sample that included a content
                        move, only 7 mentioned redirects or keeping search rankings. Our{" "}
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
                        lists what to check line by line. If you send this RFP to us, our websites start at $1,500 for up
                        to 7 pages, and builds with bookings, payments and a portal start at $10,000. If we fail to deliver the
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
                            and you&apos;re free to send it to anyone you like afterwards. We&apos;ll review a draft for
                            anyone, whether or not we later bid, and we never use it to gain an advantage in the bidding.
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
