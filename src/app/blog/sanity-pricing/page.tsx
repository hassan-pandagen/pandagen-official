import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CheckCircle2 } from "@/components/ui/EditorialIcons";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogList, BlogText, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import { amount, asOf, spec } from "@/data/spec-facts";
import { startingPrice } from "@/data/company-facts";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = dynamicImport(() => import("@/components/ui/CalModalButton"));

const postId = "sanity-pricing";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "Sanity Pricing: Free vs Growth and What You'll Pay (2026)";
const description =
    "Sanity Growth costs $15 per seat a month. Compare the free plan limits, Growth overage rates and Enterprise pricing options with usage from our sites.";

const free = spec("sanity-free-plan");
const freeQuotas = spec("sanity-free-quotas");
const freeLimit = spec("sanity-free-limit-behavior");
const growth = spec("sanity-growth-price");
const seats = spec("sanity-seat-counting");
const overage = spec("sanity-growth-overage");
const addons = spec("sanity-addons");
const enterprise = spec("sanity-enterprise");
const billing = spec("sanity-billing-terms");
const cdn = spec("sanity-apicdn-counting");
const seatPrice = amount("sanity-growth-price", "seat");

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    keywords: [
        "Sanity pricing",
        "Sanity CMS pricing",
        "Sanity io pricing",
        "is Sanity free",
        "Sanity Growth plan",
        "Sanity free plan limits",
        "Sanity API CDN requests",
        "Sanity Enterprise pricing",
    ],
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-12-17",
        modifiedTime: "2026-12-17",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath(`/blog/${postId}`)],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "Sanity: pricing", url: free.source },
    { name: "Sanity docs: plans and payments", url: freeLimit.source },
    { name: "Sanity docs: the API CDN", url: cdn.source },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            description,
            datePublished: "2026-12-17",
            dateModified: "2026-12-17",
            image: ogImageUrlForPath(`/blog/${postId}`),
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                knowsAbout: ["Sanity", "Next.js", "Headless CMS", "Content modeling"],
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Development",
            inLanguage: "en-US",
            wordCount: 1600,
            timeRequired: "PT8M",
            about: [
                { "@type": "SoftwareApplication", name: "Sanity", url: "https://www.sanity.io", applicationCategory: "Content management system" },
                { "@type": "Thing", name: "Headless content management system" },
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
            datePublished: "2026-12-17",
            dateModified: "2026-12-17",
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

const sourceLinkClass = "font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac";

// Read from each project's Sanity usage dashboard on December 17, 2026 (month to date).
const usageRows: [string, string, string, string, string][] = [
    ["API CDN requests", "165,700 (17%)", "86,300 (9%)", "3,900", "1 million a month"],
    ["API requests", "261 (0%)", "11,200 (4%)", "0", "250,000 a month"],
    ["Bandwidth", "737.6 MB (1%)", "4.8 GB (5%)", "148.8 MB", "100 GB a month"],
    ["Asset storage", "267 MB", "1.7 GB (2%)", "19.4 MB", "100 GB"],
    ["Documents", "368", "316", "25", "10,000"],
    ["User seats", "2", "3", "3", "20"],
    ["Webhooks", "2 (the limit)", "1", "0", "2"],
];

const planRows: [string, string, string, string][] = [
    ["Price", "$0, forever", growth.value, "Custom"],
    ["Seats", "Up to 20", "Up to 50", "Custom"],
    ["Documents", "10,000", "25,000", "Custom"],
    ["API CDN requests a month", "1 million", "1 million, then $1 per 250,000", "Custom"],
    ["API requests a month", "250,000", "250,000, then $1 per 25,000", "Custom"],
    ["Bandwidth a month", "100 GB", "100 GB, then $0.30 per GB", "Custom"],
    ["Asset storage", "100 GB", "100 GB, then $0.50 per GB", "Custom"],
    ["Datasets", "2, public only", "2, private or public", "Custom"],
    ["Roles", "2 (Administrator, Viewer)", "5 (adds Editor, Developer, Contributor)", "Custom roles"],
    ["Draft history", "3 days", "90 days", "365 days"],
    ["Over a limit", "Blocked until next month", "Billed as overage", "By contract"],
];

export default function SanityPricingPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "Sanity pricing")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Sanity CMS</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Sanity Pricing: <span className="italic text-cognac">Free, Growth and What You&apos;ll Actually Pay</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            Sanity pricing starts at $0. The Free plan has no time limit and includes 20 users, 10,000
                            documents and 1 million API CDN requests a month. Growth costs {growth.value}, so three
                            editors pay ${3 * seatPrice}. Enterprise is custom. At a Free limit, Sanity blocks the affected
                            feature instead of billing you.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Checked {asOf("sanity-free-quotas")} against sanity.io/pricing and Sanity&apos;s documentation, plus the
                            usage dashboards of three sites we run.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id={postId} />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="sanity-pricing" published="2026-12-17" readTime="8 min read" linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/" />

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">How much does Sanity CMS cost?</h2>
                        <BlogList
                            items={[
                                `Free: $0 a month, forever. Up to 20 users and ${freeQuotas.value} a month.`,
                                `Growth: ${growth.value}. Viewers are free; only people who edit count as seats.`,
                                "Enterprise: custom pricing, sold through Sanity's sales team.",
                                "All three of our Sanity sites run on Free. The busiest had used 17% of its monthly API CDN requests by December 17, 2026.",
                            ]}
                        />
                    </section>

                    <BlogHeader>Is Sanity free?</BlogHeader>
                    <BlogText>
                        Yes. Sanity&apos;s Free plan costs $0 and Sanity&apos;s pricing page marks it &ldquo;forever&rdquo;,
                        not a trial. Sanity Studio, the headless CMS editor your team works in, doesn&apos;t use your
                        allowance: Sanity doesn&apos;t bill requests from the Studio. It includes up to 20 user seats and {freeQuotas.value} a month. What Free
                        leaves out: private datasets, the Editor and Developer roles (Free has only Administrator and
                        Viewer), and more than 3 days of draft history.
                    </BlogText>

                    <BlogHeader>What happens when a Free project hits a limit?</BlogHeader>
                    <BlogText>
                        A Free project stops instead of billing you. {freeLimit.value.charAt(0).toUpperCase() + freeLimit.value.slice(1)}.
                        For a live website, pages that fetch content from Sanity when a visitor loads them stop getting
                        it; pages built ahead of time keep showing what they already have. Sanity
                        emails project admins at 80% and 100% of the request and bandwidth quotas, so watch for the 80%
                        email and upgrade before the block, not after.
                    </BlogText>
                    <BlogText>
                        The Studio, where your team edits, keeps working when an API quota is hit, and images already
                        uploaded keep being served. At the document quota you can&apos;t create new documents or drafts.
                    </BlogText>

                    <BlogHeader>How much does the Sanity Growth plan cost?</BlogHeader>
                    <BlogText>
                        Sanity Growth costs {growth.value}. A seat is {seats.value}. So a business with three
                        people editing and five people who only read pays ${3 * seatPrice} a month, not ${8 * seatPrice}. Five
                        editors pay ${5 * seatPrice}.
                        Growth adds private datasets, the Editor, Developer and Contributor roles, 90 days of draft
                        history and pay-as-you-go overage. It includes the same monthly request, bandwidth and asset
                        allowances as Free, so you don&apos;t upgrade to get more traffic, you upgrade to keep running
                        past the allowance.
                    </BlogText>
                    <div className="my-8 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: How much does the Sanity Growth plan cost?">
                        <table className="w-full min-w-[720px] text-left text-sm">
                            <caption className="sr-only">Sanity Free, Growth and Enterprise plans compared, December 2026</caption>
                            <thead className="bg-stone-50 text-stone-700">
                                <tr>
                                    <th className="p-4">Sanity, {asOf("sanity-free-quotas")}</th>
                                    <th className="p-4">Free</th>
                                    <th className="p-4">Growth</th>
                                    <th className="p-4">Enterprise</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                {planRows.map(([row, f, g, e]) => (
                                    <tr key={row}>
                                        <th scope="row" className="row-head p-4 font-semibold">{row}</th>
                                        <td className="p-4">{f}</td>
                                        <td className="p-4">{g}</td>
                                        <td className="p-4">{e}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Paying monthly is the only option on Free and Growth: {billing.value}. Enterprise has {enterprise.value.replace(/^custom pricing, with /, "")}.
                    </BlogText>

                    <BlogHeader>What counts as an API request in Sanity?</BlogHeader>
                    <BlogText>
                        An API CDN request is any request to Sanity&apos;s API CDN that returns a status below 400,
                        cached or not. Studio requests and failed requests aren&apos;t billed. API requests are the
                        uncached kind, sent to your
                        project&apos;s api.sanity.io address, and the allowance there is four times smaller: 250,000 a
                        month against 1 million. A private dataset still counts.
                    </BlogText>
                    <BlogText>
                        What drives your usage is how many requests one visitor causes. A site that asks Sanity for
                        content on every page view uses its allowance far faster than one that builds pages ahead of
                        time and asks Sanity again only when an editor publishes. That&apos;s a choice made when the
                        site is built, not a Sanity setting.
                    </BlogText>

                    <BlogHeader>What do Sanity overage and add-ons cost?</BlogHeader>
                    <BlogText>
                        On Growth, usage past the allowance costs {overage.value}. As of {asOf("sanity-free-quotas")}, the fixed-price
                        add-ons are: {addons.value}.
                    </BlogText>

                    <BlogHeader>How much of the Free plan do real sites use?</BlogHeader>
                    <BlogText>
                        Less than you&apos;d think. All three of these sites run on Sanity&apos;s Free plan and pay $0. We read
                        their usage dashboards on December 17, 2026, about halfway through the month:{" "}
                        <Link href="/work/a-step-above-medical" className={sourceLinkClass}>A Step Above Medical</Link>,
                        a medical training school whose public course website reads from Sanity, and{" "}
                        <Link href="/work/panda-patches" className={sourceLinkClass}>Panda Patches</Link>, a store owned
                        by our founders, and{" "}
                        <Link href="/work/ladies-4-jesus" className={sourceLinkClass}>Ladies 4 Jesus</Link>, a community
                        website.
                    </BlogText>
                    <div className="my-8 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: How much of the Free plan do real sites use?">
                        <table className="w-full min-w-[640px] text-left text-sm">
                            <caption className="sr-only">Sanity Free plan usage on three live sites, December 1 to 17, 2026</caption>
                            <thead className="bg-stone-50 text-stone-700">
                                <tr>
                                    <th className="p-4">Month to date, Dec 17, 2026</th>
                                    <th className="p-4">A Step Above Medical</th>
                                    <th className="p-4">Panda Patches</th>
                                    <th className="p-4">Ladies 4 Jesus</th>
                                    <th className="p-4">Free plan limit</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                {usageRows.map(([row, asam, panda, l4j, limit]) => (
                                    <tr key={row}>
                                        <th scope="row" className="row-head p-4 font-semibold">{row}</th>
                                        <td className="p-4">{asam}</td>
                                        <td className="p-4">{panda}</td>
                                        <td className="p-4">{l4j}</td>
                                        <td className="p-4">{limit}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        At its December pace of 7,000 to 15,000 API CDN requests a day, A Step Above Medical is on track
                        for roughly 300,000 this month, about 30% of the allowance. Requests and bandwidth aren&apos;t where these sites
                        meet a limit. The one we&apos;ve hit is webhooks: our December 17 dashboards show a cap of 2 per project on Free, and A Step Above
                        Medical uses both, so adding a third automation would mean Growth or a different design. Three
                        sites isn&apos;t a survey, and a news site or an app with thousands of daily users is a
                        different case.
                    </BlogText>

                    <BlogHeader>Sanity or Payload: which costs less?</BlogHeader>
                    <BlogText>
                        It depends on your traffic and who runs the servers. Payload&apos;s software is free, but you pay
                        for hosting and a database. Sanity hosts the content and charges by plan and usage, from $0. Our{" "}
                        <Link href="/blog/payload-cms-pricing" className={sourceLinkClass}>Payload CMS pricing guide</Link>{" "}
                        has the hosting costs, and{" "}
                        <Link href="/blog/sanity-vs-wordpress" className={sourceLinkClass}>Sanity vs WordPress</Link>{" "}
                        compares the editing.
                    </BlogText>

                    <BlogHeader>What does a Sanity website cost to build?</BlogHeader>
                    <BlogText>
                        The build usually costs more than the plan: our Sanity websites start at {startingPrice("Starter")},
                        with the editor set up for your content and training included. See the{" "}
                        <Link href="/pricing" className={sourceLinkClass}>pricing page</Link> for each tier, and{" "}
                        <Link href="/blog/website-monthly-running-cost" className={sourceLinkClass}>what a website costs each month</Link>{" "}
                        covers the running bill beyond Sanity. Whether Sanity fits your site at all is covered in <Link href="/blog/nextjs-sanity-stack" className={sourceLinkClass}>our Next.js and Sanity guide</Link>.
                    </BlogText>

                    <InsightBox variant="info" label="What this page doesn't claim">
                        Sanity changes its plans and quotas. Every figure here comes from Sanity&apos;s own pages as read
                        on December 17, 2026. Check your project&apos;s usage page in Sanity&apos;s dashboard for your own
                        numbers.
                    </InsightBox>

                    <BlogHeader>Primary sources</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 text-stone-700">
                        {sources.map((source) => (
                            <li key={source.url}>
                                <a href={source.url} target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>
                                    {source.name}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <CheckCircle2 className="mb-5 h-11 w-11 text-cognac" />
                        <h2 className="mb-3 text-3xl font-bold">Planning a site on Sanity?</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            Talk to the founders. We&apos;ll tell you which Sanity plan fits, how to keep requests low,
                            and what the build costs, in writing.
                        </p>
                        <CalModalButton className="inline-flex items-center gap-2 rounded-full bg-cognac px-6 py-3 font-bold text-white transition hover:bg-cognac/90">
                            Book a 15-min call <ArrowRight className="h-5 w-5" />
                        </CalModalButton>
                    </section>

                    <BlogFaq faqs={postFAQs} heading="Frequently asked questions" id="faq" />
                    <TopicUpLink postId={postId} />

                    <RelatedPosts currentPostId={postId} />
                </article>
            </main>
        </>
    );
}
