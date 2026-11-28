import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight, BellRing, CalendarClock, CheckCircle2, ReceiptText } from "lucide-react";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogList, BlogQuote, BlogText } from "@/components/ui/BlogStyles";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { blogPosts } from "@/data/blog";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = dynamicImport(() => import("@/components/ui/CalModalButton"));

const postId = "saas-price-increases-2026-tracker";
const post = blogPosts.find((post) => post.id === postId);
const postFAQs = post?.faqs ?? [];
const lastModified = post?.lastModified;
const reviewDate = "November 27, 2026";
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "SaaS Price Changes in 2026: A Verified Watchlist";
const description =
    "See old and new Microsoft 365 and Webflow prices, dollar and percentage changes by plan, and how Klaviyo's billing rules can affect your invoice.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    keywords: [
        "SaaS price increases 2026",
        "software price changes 2026",
        "Microsoft 365 price increase 2026",
        "Webflow pricing 2026",
        "Klaviyo active profiles billing",
        "Microsoft 365 July 2026 price change",
        "Webflow plan restructure 2026",
        "SaaS renewal price check",
        "software billing unit change",
    ],
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-05-31",
        modifiedTime: lastModified,
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/saas-price-increases-2026-tracker")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = {
    microsoft: {
        name: "Microsoft 365 pricing and packaging updates",
        url: "https://www.microsoft.com/en-us/licensing/news/2026-m365-packaging-pricing-updates",
    },
    webflowUpdate: {
        name: "Webflow May 2026 plan update",
        url: "https://help.webflow.com/hc/en-us/articles/51059955082387-Updated-pricing-and-simplified-plans-for-May-2026",
    },
    webflowPrior: { name: "Webflow prior Site plan list prices", url: "https://webflow.com/blog/updates-to-webflows-pricing-and-plans" },
    klaviyoBilling: {
        name: "Klaviyo February 18 billing-change FAQ",
        url: "https://help.klaviyo.com/hc/en-us/articles/33136281415451",
    },
    klaviyoExample: { name: "Klaviyo's example of the legacy customer discount", url: "https://help.klaviyo.com/hc/en-us/articles/33734334633627" },
    klaviyoPricing: { name: "Klaviyo current pricing in USD", url: "https://www.klaviyo.com/pricing/?currency=USD" },
};

// Historical list-price comparisons from the vendor notices linked below the table.
const priceChanges = [
    { section: "microsoft-365-prices", plan: "Microsoft 365 Business Basic", unit: "With Teams, per user", before: 6, after: 7 },
    { section: "microsoft-365-prices", plan: "Microsoft 365 Business Standard", unit: "With Teams, per user", before: 12.5, after: 14 },
    { section: "microsoft-365-prices", plan: "Microsoft 365 Business Premium", unit: "With Teams, per user", before: 22, after: 22 },
    { section: "webflow-prices", plan: "Webflow Basic", unit: "Billed yearly", before: 14, after: 15 },
    { section: "webflow-prices", plan: "Webflow Basic", unit: "Billed monthly", before: 18, after: 25 },
    { section: "webflow-prices", plan: "Webflow CMS to Premium", unit: "Billed yearly", before: 23, after: 25 },
    { section: "webflow-prices", plan: "Webflow CMS to Premium", unit: "Billed monthly", before: 29, after: 39 },
    { section: "webflow-prices", plan: "Webflow Business to Premium", unit: "Billed yearly", before: 39, after: 25 },
    { section: "webflow-prices", plan: "Webflow Business to Premium", unit: "Billed monthly", before: 49, after: 39 },
];

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const percent = new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 1, signDisplay: "exceptZero" });

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            image: ogImageUrlForPath("/blog/saas-price-increases-2026-tracker"),
            description,
            datePublished: "2026-05-31",
            dateModified: lastModified,
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                knowsAbout: ["SaaS cost management", "Software procurement", "Vendor contracts", "Subscription auditing"],
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Software procurement",
            inLanguage: "en-US",
            timeRequired: "PT11M",
            about: [
                { "@type": "Thing", name: "Software as a service", sameAs: ["https://en.wikipedia.org/wiki/Software_as_a_service"] },
                { "@type": "Thing", name: "Microsoft 365", sameAs: ["https://www.microsoft.com/microsoft-365"] },
                { "@type": "Thing", name: "Webflow", sameAs: ["https://webflow.com/"] },
                { "@type": "Thing", name: "Klaviyo", sameAs: ["https://www.klaviyo.com/"] },
            ],
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: Object.values(sources).map((source) => ({ "@type": "CreativeWork", ...source })),
        },
        {
            "@type": "WebPage",
            "@id": `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            datePublished: "2026-05-31",
            dateModified: lastModified,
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

const sourceLinkClass =
    "font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac";

export default function SaasPriceIncreases2026TrackerPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "2026 SaaS price changes")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Software procurement</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            SaaS Price Changes in 2026: <span className="italic text-cognac">Verified Watchlist</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            See what Microsoft 365 and Webflow plans cost before and after their 2026 pricing updates,
                            when the changes reach existing customers, and how Klaviyo&apos;s billing rules can affect your bill.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Vendor sources checked {reviewDate}. For your own bill, check your renewal quote, contract and usage.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="saas-price-increases-2026-tracker" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="saas-price-increases-2026-tracker" published="2026-05-31" readTime="11 min read" linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/" />

                    <section id="price-change-table" aria-labelledby="price-change-heading" className="my-10 scroll-mt-28">
                        <h2 id="price-change-heading" className="mb-3 text-2xl font-bold text-charcoal">How much did the published prices change?</h2>
                        <p className="mb-5 text-sm leading-relaxed text-stone-700">
                            Prices are in US dollars per month, before taxes, discounts and add-ons. Webflow prices are per site.
                            A yearly Webflow price shows the monthly equivalent of the annual bill.
                        </p>
                        <div className="overflow-hidden rounded-xl border border-stone-900/15">
                            <table className="w-full border-collapse text-left text-sm text-charcoal">
                                <caption className="sr-only">Published monthly list prices before and after the 2026 updates</caption>
                                <thead className="bg-cognac/10">
                                    <tr>
                                        <th scope="col" className="px-2 py-3 sm:px-4">Plan</th>
                                        <th scope="col" className="px-2 py-3 text-right sm:px-4">Before</th>
                                        <th scope="col" className="px-2 py-3 text-right sm:px-4">After</th>
                                        <th scope="col" className="px-2 py-3 text-right sm:px-4">Change</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-stone-900/10">
                                    {priceChanges.map(({ section, plan, unit, before, after }) => {
                                        const difference = after - before;
                                        return (
                                            <tr key={`${plan}-${unit}`} className="even:bg-stone-900/[.025]">
                                                <th scope="row" className="px-2 py-3 font-semibold sm:px-4">
                                                    <a href={`#${section}`} className={sourceLinkClass}>{plan}</a>
                                                    <span className="block text-xs font-normal text-stone-600">{unit}</span>
                                                </th>
                                                <td className="px-2 py-3 text-right tabular-nums sm:px-4">{usd.format(before)}</td>
                                                <td className="px-2 py-3 text-right tabular-nums sm:px-4">{usd.format(after)}</td>
                                                <td className="whitespace-nowrap px-2 py-3 text-right tabular-nums sm:px-4">
                                                    <strong>{difference > 0 ? "+" : ""}{usd.format(difference)}</strong>
                                                    <span className="block text-xs text-stone-600">{percent.format(difference / before)}</span>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-stone-700">
                            We calculate each percentage from the old list price and round to one decimal place where needed.
                            The Webflow comparison uses the standard prior prices. Legacy and discounted accounts may have a different starting point.{" "}
                            <a href={sources.microsoft.url} className={sourceLinkClass}>Microsoft price notice</a>{" · "}
                            <a href={sources.webflowPrior.url} className={sourceLinkClass}>Prior Webflow prices</a>{" · "}
                            <a href={sources.webflowUpdate.url} className={sourceLinkClass}>Webflow 2026 update</a>
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-stone-700">
                            Klaviyo&apos;s policy requires affected customers to pay for a tier that covers their active profiles.{" "}
                            <a href="#klaviyo-billing" className={sourceLinkClass}>See Klaviyo&apos;s billing example</a>.
                        </p>
                    </section>

                    <div className="my-8 grid gap-4 sm:grid-cols-3">
                        {[
                            { icon: CalendarClock, title: "Effective date", body: "Announcement, new purchase, renewal and migration dates can differ." },
                            { icon: ReceiptText, title: "Billing unit", body: "Whatever they meter you on." },
                            { icon: BellRing, title: "Account notice", body: "Dashboard, invoice, message center, renewal quote and contract amendments." },
                        ].map(({ icon: Icon, title: cardTitle, body }) => (
                            <div key={cardTitle} className="rounded-xl border border-stone-200 bg-stone-50 p-5">
                                <Icon className="mb-3 h-5 w-5 text-cognac" />
                                <h3 className="mb-2 font-bold text-charcoal">{cardTitle}</h3>
                                <p className="text-sm leading-relaxed text-stone-600">{body}</p>
                            </div>
                        ))}
                    </div>

                    <BlogHeader id="industry-numbers">How do you measure what changed on your own bill?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Start with last year&apos;s invoice and this year&apos;s renewal quote. Compare the same plan,
                            billing term and number of users or sites. Then check which part of the bill changed because
                            of extra users, higher usage, add-ons or an expiring discount. That gives you the amount to
                            budget for and a clear question to take to the vendor.
                        </BlogText>
                    </div>

                    <BlogHeader id="microsoft-365-prices">Microsoft 365 price changes from July 1, 2026</BlogHeader>
                    <BlogText>
                        Microsoft&apos;s new commercial list prices took effect July 1, 2026. Existing customers move to
                        the new price at renewal. For 10 users on Business Basic with Teams, the new list price adds
                        $120 over 12 months. For 10 users on Business Standard with Teams, it adds $180. Microsoft
                        also lists separate prices for plans without Teams, Enterprise and Frontline plans.{" "}
                        <a href={sources.microsoft.url} className={sourceLinkClass}>Microsoft&apos;s licensing update</a>
                    </BlogText>
                    <BlogText>
                        When you compare your renewal quote, match the plan name and check whether it includes Teams
                        or Copilot. Microsoft displays some Business plans bundled with Copilot in its store. Those
                        bundles have their own prices.{" "}
                        <a href="https://www.microsoft.com/en-us/microsoft-365/business/microsoft-365-plans-and-pricing" className={sourceLinkClass}>Microsoft&apos;s plan comparison</a>
                    </BlogText>
                    <BlogText>
                        Do not apply one percentage to every Microsoft invoice. Export assigned licenses, identify the
                        exact SKU and Teams configuration, remove or reassign unused seats through the supported admin
                        process, and compare the renewal quote with the official table and contract. The full method for
                        that reconciliation is in our{" "}
                        <Link href="/blog/saas-software-pricing-audit-2026" className="text-cognac hover:underline font-medium">software pricing audit walkthrough</Link>.
                    </BlogText>

                    <BlogQuote>
                        A pricing tracker only earns trust when every row carries a source, a date and a billed unit.
                    </BlogQuote>

                    <BlogHeader id="webflow-prices">Webflow Site plan changes from May 13, 2026</BlogHeader>
                    <BlogText>
                        Webflow combined the CMS and Business Site plans into Premium. New purchases changed on May 13, 2026.
                        Existing sites move at their next renewal or billable change on or after June 29, or on or after
                        November 16 for sites in Freelancer or Agency Workspaces and sites on qualifying legacy prices.{" "}
                        <a href={sources.webflowUpdate.url} className={sourceLinkClass}>Webflow&apos;s rollout schedule</a>
                    </BlogText>
                    <BlogText>
                        Premium includes 50 GB of bandwidth, down from 100 GB on Business. In Webflow&apos;s yearly-billing
                        example for a 150 GB site, the monthly equivalent rises from $59 to $65 after bandwidth add-ons.
                        That&apos;s $6 more per month (+10.2%) even though the base plan costs less.{" "}
                        <a href={sources.webflowUpdate.url} className={sourceLinkClass}>Webflow&apos;s bandwidth examples</a>
                    </BlogText>
                    <BlogText>
                        Check your last two months of bandwidth, renewal date and add-ons before comparing plans. We itemize
                        those lines in our{" "}
                        <Link href="/blog/webflow-true-cost" className="text-cognac hover:underline font-medium">Webflow cost breakdown</Link>. If the
                        review turns into a departure, our notes on{" "}
                        <Link href="/blog/leaving-webflow-2026" className="text-cognac hover:underline font-medium">leaving Webflow</Link>,{" "}
                        <Link href="/blog/webflow-migration-cost" className="text-cognac hover:underline font-medium">what a Webflow migration involves</Link>{" "}
                        and{" "}
                        <Link href="/blog/webflow-vs-custom-website" className="text-cognac hover:underline font-medium">Webflow compared with a custom build</Link>{" "}
                        cover the work that follows.
                    </BlogText>

                    <BlogHeader id="klaviyo-billing">How Klaviyo&apos;s active-profile rule affects email bills</BlogHeader>
                    <BlogText>
                        Since February 18, 2025, Klaviyo customers who pay by credit card have needed an email plan that
                        covers the number of active profiles on their account. The amount a customer pays depends on
                        which tier their account requires and which discounts apply.{" "}
                        <a href={sources.klaviyoBilling.url} className={sourceLinkClass}>Klaviyo&apos;s billing rules</a>
                    </BlogText>
                    <BlogText>
                        In Klaviyo&apos;s example for an eligible legacy customer, a $100 monthly email plan moved to a tier
                        listed at $200. A $75 discount brought the initial bill to $125 per month, an increase of $25
                        (+25%) for that example. Compare your active-profile count and any discount shown on your invoice
                        with the current email plan tiers.{" "}
                        <a href={sources.klaviyoExample.url} className={sourceLinkClass}>Klaviyo&apos;s discount example</a>{" · "}
                        <a href={sources.klaviyoPricing.url} className={sourceLinkClass}>Klaviyo&apos;s current pricing</a>
                    </BlogText>
                    <BlogText>
                        Storefront owners tracking this alongside app subscriptions can use our
                        walkthrough of{" "}
                        <Link href="/blog/shopify-app-costs-real-monthly-bill" className="text-cognac hover:underline font-medium">how Shopify app charges land on a monthly bill</Link>.
                    </BlogText>

                    <BlogHeader>How to maintain a defensible internal tracker</BlogHeader>
                    <BlogText>
                        A tracker survives scrutiny at renewal only if each row carries its own evidence. Six field groups do that: the contract identity, the money as actually billed, the four dates each with its primary-source URL, the definition of the billed unit, the termination and notice obligations, and the invoice that proves what you paid rather than what you were quoted.
                    </BlogText>
                    <BlogList
                        items={[
                            "The vendor, the product, the exact SKU, your region, the currency, how you are billed, and who owns the contract.",
                            "The unit price today, how many you are billed for, discounts, credits, tax, and the invoice total.",
                            "Announcement, effective, renewal and notice dates with the primary-source URL.",
                            "Definition of the billed unit and any threshold, overage or auto-upgrade behavior.",
                            "Termination, downgrade, export, deletion and renewal-notice requirements.",
                            "Evidence captured from the dashboard, renewal quote and paid invoice.",
                        ]}
                    />
                    <BlogText>
                        Once the tracker holds those fields, it feeds directly into the review steps in our{" "}
                        <Link href="/blog/saas-software-pricing-audit-2026" className="text-cognac hover:underline font-medium">eight-step SaaS pricing audit</Link>.
                    </BlogText>

                    <BlogHeader>Match the response to the type of change</BlogHeader>
                    <BlogText>
                        Not every billing change calls for the same move. Four patterns come up often enough to decide
                        in advance how each one will be handled.
                    </BlogText>
                    <BlogList
                        items={[
                            "A published list-price rise: confirm assigned seats and actual use first, then remove or right-size before accepting the new rate at renewal.",
                            "A redefined billing unit: read the new definition against your own counts. A tier price can stay still while the invoice moves, so check what is being counted, not only what is being charged per unit.",
                            "A forced plan restructure or migration: treat it as a scheduled review point. Configuration work you were deferring is happening anyway, so this is the moment to compare staying, right-sizing and moving on the same set of numbers.",
                            "A single workflow carrying a large share of the bill: scope it properly through a build-versus-buy comparison rather than reacting to the renewal notice.",
                        ]}
                    />

                    <BlogHeader>Respond with usage evidence, not a migration reflex</BlogHeader>
                    <BlogText>
                        A price rise is not by itself a reason to leave. Strip duplicate and inactive seats through the supported process, right-size only after confirming which features and permissions you actually need, and check what your negotiated terms and notice periods already oblige. Alternatives get compared on migration, integration, security, support, training and exit cost, not on sticker price.
                    </BlogText>
                    <BlogList
                        items={[
                            "Remove duplicate, inactive or incorrectly assigned seats using the vendor's supported process.",
                            "Right-size the plan only after confirming the features, permissions and data needed.",
                            "Check negotiated discounts, committed usage, renewal notice and termination obligations.",
                            "Compare alternatives on migration, integration, security, support, training and exit costs.",
                            "Consider custom software only when requirements and total cost support it; custom code still needs hosting, maintenance and ownership.",
                        ]}
                    />
                    <BlogText>
                        Work the last point through properly rather than by instinct. Our{" "}
                        <Link href="/blog/build-vs-buy-software-2026-cost-comparison" className="text-cognac hover:underline font-medium">build versus buy comparison</Link>{" "}
                        sets out the inputs, our{" "}
                        <Link href="/blog/website-migration-cost-2026" className="text-cognac hover:underline font-medium">migration cost assessment</Link>{" "}
                        covers what moving off a platform involves, and our{" "}
                        <Link href="/work" className="text-cognac hover:underline font-medium">delivered project write-ups</Link>{" "}
                        show what the finished work looks like. Where a replacement is worth scoping, our{" "}
                        <Link href="/services/custom-engineering" className="text-cognac hover:underline font-medium">custom engineering service</Link>{" "}
                        and <Link href="/pricing" className="text-cognac hover:underline font-medium">engagement tiers</Link> describe how we work.
                    </BlogText>

                    <BlogHeader>Primary sources</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 text-stone-700">
                        {Object.values(sources).map((source) => (
                            <li key={source.url}>
                                <a href={source.url} target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>
                                    {source.name}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <BlogHeader id="watchlist-updates">Watchlist updates</BlogHeader>
                    <BlogText>
                        <strong>{reviewDate}.</strong> Added before-and-after plan prices, Webflow&apos;s bandwidth example
                        and Klaviyo&apos;s legacy discount example. The dates in each section show when the vendor changes took effect.
                    </BlogText>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <CheckCircle2 className="mb-5 h-8 w-8 text-cognac" />
                        <h2 className="mb-3 text-3xl font-bold">Book a call with the founders</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            Bring the current invoices, renewal dates, usage exports and workflow requirements. We will
                            separate seats to remove, plans to right-size, tools to retain and workflows worth scoping
                            as a replacement.
                        </p>
                        <CalModalButton className="inline-flex items-center gap-2 rounded-full bg-cognac px-6 py-3 font-bold text-white transition hover:bg-cognac/90">
                            Book a 15-min call <ArrowRight className="h-5 w-5" />
                        </CalModalButton>
                    </section>

                    <BlogHeader>Frequently asked questions</BlogHeader>
                    <FAQAccordion faqs={postFAQs} showHeading={false} />
                    <TopicUpLink postId={postId} />

                    <RelatedPosts currentPostId={postId} />
                </article>
            </main>
        </>
    );
}
