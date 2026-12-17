import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight, Scale } from "lucide-react";
import { asOf } from "@/data/spec-facts";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogList, BlogQuote, BlogText, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const QuoteModalButton = dynamicImport(() => import("@/components/ui/QuoteModalButton"));

const postId = "wordpress-vs-custom-code-real-cost-3-years";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "WordPress vs Custom Website Cost (2026): A 3-Year Model";
const description =
    "Compare WordPress and custom code over three years with editable inputs for build, migration, hosting, software, labor, maintenance and exit.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "WordPress vs custom code cost",
        "WordPress three year cost",
        "custom website total cost",
        "WordPress vs custom website",
        "website TCO model",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-02-20",
        modifiedTime: "2026-12-18",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/wordpress-vs-custom-code-real-cost-3-years")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "WordPress maintenance documentation", url: "https://wordpress.org/documentation/article/wordpress-site-maintenance/" },
    { name: "WordPress hardening guide", url: "https://developer.wordpress.org/advanced-administration/security/hardening/" },
    { name: "WordPress export documentation", url: "https://wordpress.org/documentation/article/tools-export-screen/" },
    { name: "Next.js deployment documentation", url: "https://nextjs.org/docs/app/getting-started/deploying" },
    { name: "Vercel current pricing", url: "https://vercel.com/pricing" },
    { name: "Vercel Pro plan", url: "https://vercel.com/docs/plans/pro-plan" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            image: ogImageUrlForPath("/blog/wordpress-vs-custom-code-real-cost-3-years"),
            description,
            datePublished: "2026-02-20",
            dateModified: "2026-12-18",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["WordPress", "Website migration", "Technical SEO", "Web performance", "Next.js"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Website economics",
            inLanguage: "en-US",
            about: [
                { "@type": "Thing", name: "WordPress", sameAs: ["https://en.wikipedia.org/wiki/WordPress"] },
                { "@type": "Thing", name: "Content management system", sameAs: ["https://en.wikipedia.org/wiki/Content_management_system"] },
                { "@type": "Thing", name: "Website migration", sameAs: ["https://en.wikipedia.org/wiki/Data_migration"] },
            ],
            wordCount: 3184,
            timeRequired: "PT15M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: sources.map((source) => ({ "@type": "CreativeWork", ...source })),
        },
        {
            "@type": "WebPage",
            name: title,
            "@id": "https://www.pandacodegen.com/blog/wordpress-vs-custom-code-real-cost-3-years#webpage",
            url: "https://www.pandacodegen.com/blog/wordpress-vs-custom-code-real-cost-3-years",
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            breadcrumb: { "@id": "https://www.pandacodegen.com/blog/wordpress-vs-custom-code-real-cost-3-years#breadcrumb" },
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

export default function WordPressVsCustomCostPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/wordpress-vs-custom-code-real-cost-3-years#breadcrumb"} items={postCrumbs(postId, "WordPress vs custom cost")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Three-year economics</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            WordPress vs Custom Code: <span className="italic text-cognac">Model Both Honestly</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            The main difference between WordPress and a custom website over three years is who does the upkeep, not the build price. In our worked example for a 15-page site, WordPress totals $4,550 to $12,600 and a custom build $7,820 to $13,100, so the ranges overlap. Your own invoices and hours decide which is cheaper.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">Worked example and our prices updated December 18, 2026; Vercel prices from our register, checked {asOf("vercel-pro-price")}.</p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="wordpress-vs-custom-code-real-cost-3-years" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="wordpress-vs-custom-code-real-cost-3-years" published="2026-02-20" readTime="13 min read" />

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">The short answer</h2>
                        <p className="mb-4 leading-relaxed text-stone-700">
                            Compare keeping and repairing WordPress with a custom website that does the same jobs, over the
                            same three years. Include the build, provider bills and the hours somebody spends running each.
                            Choosing a platform rather than pricing one? See our comparisons of{" "}
                            <Link href="/blog/shopify-vs-custom-website" className="text-cognac hover:underline">Shopify vs a custom website</Link>,{" "}
                            <Link href="/blog/woocommerce-vs-custom-website" className="text-cognac hover:underline">WooCommerce vs custom</Link>,{" "}
                            <Link href="/blog/squarespace-vs-custom-website" className="text-cognac hover:underline">Squarespace vs custom</Link>,{" "}
                            <Link href="/blog/webflow-vs-custom-website" className="text-cognac hover:underline">Webflow vs custom</Link> and{" "}
                            <Link href="/blog/wix-vs-custom-website" className="text-cognac hover:underline">Wix vs custom</Link>.
                        </p>
                        <BlogList
                            items={[
                                "Compare the same features, provider bills and staff tasks on both sides.",
                                "Custom code still costs you hosting, software, dependencies, maintenance, security and support.",
                                "WordPress plugin and maintenance cost must come from the site's current invoices and work records.",
                                "Payback and lost-revenue claims require approved inputs and first-party evidence.",
                                "Choose architecture after capability and risk fit, not from a universal three-year winner.",
                            ]}
                        />
                    </section>

                    <InsightBox variant="info" label="Our recommendation">
                        Keep a working WordPress site unless the alternative removes a measured cost or enables work
                        the business needs. If the case is financial, the saving must survive realistic maintenance
                        and internal time on both sides. If the case is new capability, budget for that capability openly.
                    </InsightBox>

                    <BlogHeader id="define">Define both options</BlogHeader>
                    <BlogText>
                        WordPress may mean shared or managed hosting, a custom theme or builder, a set of plugins and
                        internal or retained support. Custom code may mean Next.js or another framework with a CMS,
                        database, search, email, analytics and hosting providers. Name the actual components, accounts,
                        licenses and owners. Otherwise the comparison hides cost inside vague labels. For the
                        architectural version of this comparison, see{" "}
                        <Link href="/blog/wordpress-vs-nextjs" className="text-cognac hover:underline">WordPress compared with Next.js</Link>{" "}
                        and{" "}
                        <Link href="/blog/cloudflare-emdash-wordpress-replacement" className="text-cognac hover:underline">whether Cloudflare EmDash replaces WordPress</Link>.
                    </BlogText>

                    <BlogHeader id="requirements">Freeze a shared capability baseline</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Fix what both options have to deliver before you price either one, so the two quotes are for the same thing. Six areas make up the baseline. If a custom scope drops a capability a WordPress plugin supplies today, the lower number is a smaller project, not a saving. If WordPress includes features the business no longer needs, remove them from both.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Page templates, content types, preview, approval and localization",
                            "Forms, search, customer accounts, the store, payments and subscriptions",
                            "CRM, email, analytics, consent and operational integrations",
                            "Sign-off on search, accessibility, privacy, security and speed",
                            "Environments, monitoring, backups, recovery and response time",
                            "Repository, data, domain, provider and documentation handoff",
                        ]}
                    />

                    <BlogQuote>
                        There is no single three-year total for either option. There is only your invoices, your internal hours, and the service level you actually need.
                    </BlogQuote>

                    <BlogHeader id="model">The three-year model</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                        We use three years as a planning window so the upfront build and recurring work appear together. Use a longer or shorter window if that matches your contracts. Every input needs a source for each option and the same accounting rule; label estimates where no quote or invoice exists.
                    </BlogText>
                    </div>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[1080px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Input</th><th className="p-4">WordPress source</th><th className="p-4">Custom source</th><th className="p-4">Model rule</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><td className="p-4 font-bold">Initial work</td><td className="p-4">Repair or rebuild quote</td><td className="p-4">Discovery, build and migration quote</td><td className="p-4">Same capabilities and acceptance</td></tr>
                                <tr><td className="p-4 font-bold">Providers</td><td className="p-4">Hosting, CDN, backup and services invoices</td><td className="p-4">Hosting, CMS, database, search and services quotes</td><td className="p-4">Current plan and expected usage</td></tr>
                                <tr><td className="p-4 font-bold">Software</td><td className="p-4">Theme and plugin renewals</td><td className="p-4">Paid packages and provider licenses</td><td className="p-4">Contracted renewal, tax and currency</td></tr>
                                <tr><td className="p-4 font-bold">Labor</td><td className="p-4">Updates, QA, content and support hours</td><td className="p-4">Releases, dependency work, content and support hours</td><td className="p-4">Same fully loaded rate</td></tr>
                                <tr><td className="p-4 font-bold">Roadmap</td><td className="p-4">Configure, extend or replace</td><td className="p-4">Build or integrate</td><td className="p-4">Same approved future features</td></tr>
                                <tr><td className="p-4 font-bold">Risk</td><td className="p-4">Evidence-led contingency</td><td className="p-4">Evidence-led contingency</td><td className="p-4">Same method, separate risk profile</td></tr>
                                <tr><td className="p-4 font-bold">Exit</td><td className="p-4">Export and handoff</td><td className="p-4">Data, code, accounts and documentation</td><td className="p-4">Include work expected within period</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader id="formula">Use visible formulas</BlogHeader>
                    <BlogText>
                        The arithmetic is shown here instead of the result, because the result is yours and depends on
                        six inputs only you hold. A three-year total published without those six terms cannot be
                        checked by the reader, which is what makes most of the ones you will find useless. Fill these
                        in from your own invoices and your own time records.
                    </BlogText>
                    <div className="my-6 rounded-xl border border-stone-200 bg-stone-50 p-6 font-mono text-sm leading-7 text-stone-700">
                        Three-year cost = initial work
                        {" "}<br />+ recurring providers and software
                        {" "}<br />+ internal and external operating labor
                        {" "}<br />+ planned roadmap changes
                        {" "}<br />+ evidence-led contingency
                        {" "}<br />+ exit work inside the period
                    </div>
                    <BlogText>
                        Store quantity, unit cost, frequency, start date, inflation or renewal rule, source, confidence
                        and owner for each input. A total without these fields is not an auditable model.
                    </BlogText>

                    <BlogHeader id="wordpress-inputs">WordPress inputs</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                        The WordPress column contains both bills and staff time. Hosting and software renewals arrive as invoices; update reviews, release checks and recovery preparation may be done internally or by a paid provider. Record who does each task so labor is neither omitted nor counted twice.
                    </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Hosting, the CDN, backups, a staging site, domains and email",
                            "Theme, builder, plugin and extension renewals",
                            "Update review, staging, regression testing and releases",
                            "Content, product, user and integration operations",
                            "Work on speed, accessibility, security and being able to recover",
                            "Expected theme, runtime, plugin or workflow replacement",
                        ]}
                    />
                    <BlogText>
                        Two of those lines are easy to underestimate. Our notes on{" "}
                        <Link href="/blog/how-to-fix-slow-wordpress" className="text-cognac hover:underline">diagnosing a slow WordPress site</Link>{" "}
                        show where the hours usually go.
                    </BlogText>

                    <BlogHeader id="invoices">How much does WordPress maintenance cost?</BlogHeader>
                    <BlogText>
                        Your WordPress maintenance cost is what the last twelve months of invoices add up to, plus the
                        hours someone spends on updates and fixes; the number people quote from memory is usually lower. Pull the last twelve months of invoices and renewal notices and sort
                        them into six groups. Work from what was billed, not from the list of installed plugins: the
                        lines that get forgotten are the annual renewals and the support retainer that has been
                        running since launch.
                    </BlogText>
                    <BlogList
                        items={[
                            "Hosting, the CDN, storage, backups, a staging site and your domain",
                            "Your theme, the page builder, and the plugins doing forms, SEO, security, caching and media",
                            "Commerce, subscriptions, bookings, memberships and payment-related extensions",
                            "Search, email sending, analytics, the consent banner, chat, monitoring, and anything wiring them together",
                            "Agency, freelancer, care-plan and emergency-support retainers",
                            "Taxes, currency, overages, seats and annual renewal changes",
                        ]}
                    />
                    <BlogText>
                        Public list prices can differ from what you pay on a contracted, grandfathered, promotional or
                        usage-based plan, so the invoice wins. For every line, note who is billed, when it renews, how
                        much of it you actually use, what depends on it, and what breaks if you cancel it.
                    </BlogText>

                    <p className="mb-2 mt-6 font-bold text-charcoal">Cost lines people forget</p>
                    <div className="my-4 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Line</th><th className="p-4">Who pays</th><th className="p-4">What to check</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><td className="p-4 font-bold">Annual theme and plugin renewals</td><td className="p-4">Whoever bought the licence, often on a personal card</td><td className="p-4">The licence is in the business&apos;s name</td></tr>
                                <tr><td className="p-4 font-bold">Support retainer running since launch</td><td className="p-4">Monthly, to an agency or freelancer</td><td className="p-4">What it still covers</td></tr>
                                <tr><td className="p-4 font-bold">Staging site and backups</td><td className="p-4">Bundled with hosting, or a plugin</td><td className="p-4">Someone has tested a restore</td></tr>
                                <tr><td className="p-4 font-bold">Domain and email</td><td className="p-4">The registrar and the email provider</td><td className="p-4">The domain is registered to the business</td></tr>
                                <tr><td className="p-4 font-bold">Custom side: framework and package upgrades</td><td className="p-4">Developer hours or a care plan</td><td className="p-4">Who runs them, and how often</td></tr>
                                <tr><td className="p-4 font-bold">Custom side: email sending, search, monitoring</td><td className="p-4">Each provider</td><td className="p-4">The accounts are in your name</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader id="custom-inputs">Custom-code inputs</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Six inputs make up the custom column and the build is only the first. Framework updates, provider API changes and the handoff to a future developer run for as long as the site does, which is what an optimistic custom estimate tends to leave out. Price the maintenance, not only the delivery.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Discovery, design, build, content and data migration",
                            "Hosting, bandwidth, builds, the CMS, a database and storage",
                            "Search, email, analytics, monitoring, backup and security services",
                            "Framework and package updates, QA and deployment",
                            "Custom integration maintenance and provider API changes",
                            "Documentation, repository, account and future-developer handoff",
                        ]}
                    />
                    <BlogText>
                        Anything on that list that goes past a marketing site sits under{" "}
                        <Link href="/services/custom-engineering" className="text-cognac hover:underline">custom engineering</Link>, and
                        the build variables behind the first line are unpacked in{" "}
                        <Link href="/blog/how-much-does-a-website-cost" className="text-cognac hover:underline">what a website costs</Link>.
                    </BlogText>
                    <InsightBox variant="info" label="Free allowances are not a zero-cost model">
                        A current provider may offer an allowance, but eligibility, commercial-use terms, limits and
                        pricing can change. Use the plan that matches the business, expected usage and current terms,
                        with a sensitivity for overage or plan movement.
                    </InsightBox>

                    <BlogHeader id="labor">Internal labor belongs in both columns</BlogHeader>
                    <BlogText>
                        WordPress can require update and compatibility work. Custom code can require dependency,
                        deployment and integration work. Both need content operations, access, vendor management,
                        monitoring and recovery. Measure or sample the work using the same fully loaded labor rate.
                    </BlogText>

                    <BlogHeader id="worked-model">A worked three-year model, with the numbers filled in</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            A method you cannot see run is hard to trust, so here is the model above with figures in it.
                            <strong> These are constructed inputs for one scenario, not observed market ranges or a quote</strong>, and the whole
                            point of the exercise is that you replace them with yours. The scenario: a 15-page marketing
                            site for a small business, a CMS the team edits themselves, no ecommerce, and someone
                            in-house spending a couple of hours a month on the site either way.
                        </BlogText>
                        <BlogText>
                        This scenario uses Vercel Pro for the custom site, $20 a month (checked {asOf("vercel-pro-price")}): $720 over 36 months before overages, additional paid seats or taxes. Vercel Hobby is restricted to personal, non-commercial use. That is a Vercel plan rule, not a minimum price for every custom website or hosting provider. See <a href="https://vercel.com/pricing" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">Vercel pricing</a> and its <a href="https://vercel.com/docs/plans/hobby" target="_blank" rel="noopener noreferrer" className="text-cognac hover:underline">Hobby terms</a>.
                    </BlogText>

                        <BlogText>
                            The WordPress build, hosting and plugin ranges are our constructed inputs, not market data.
                            The custom column assumes $0 for plugins and licences, a CMS on a free allowance and no paid
                            email, search or monitoring services; add those if your build uses them. A 15-page site sits
                            inside our Growth tier (8 to 20 pages).
                        </BlogText>
                        <div className="my-8 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                            <table className="w-full min-w-[34rem] border-collapse text-sm">
                                <caption className="sr-only">
                                    Illustrative three-year cost model for a 15-page marketing site: managed WordPress
                                    compared with a custom build, including internal labour on both sides.
                                </caption>
                                <thead>
                                    <tr className="bg-stone-100 text-left">
                                        <th scope="col" className="px-4 py-3 font-bold text-charcoal">Line</th>
                                        <th scope="col" className="px-4 py-3 font-bold text-charcoal">WordPress</th>
                                        <th scope="col" className="px-4 py-3 font-bold text-charcoal">Custom build</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        ["Build or setup", "$500 to $3,000", "$3,500 (our Growth package)"],
                                        ["Hosting, 3 years", "$300 to $900", "$720 to $1,500"],
                                        ["Plugins, themes, licences, 3 years", "$150 to $600", "$0"],
                                        ["Outsourced maintenance, 3 years", "$0 self-managed, or $1,500 to $4,500", "$0 self-managed, or $1,500 to $4,500"],
                                        ["Internal time, 2 hrs/month at $50", "$3,600", "$3,600"],
                                        ["Three-year total", "$4,550 to $12,600", "$7,820 to $13,100"],
                                    ].map(([line, wp, custom], idx, arr) => (
                                        <tr key={line} className={`border-t border-stone-200 align-top ${idx === arr.length - 1 ? "bg-stone-50 font-bold text-charcoal" : ""}`}>
                                            <td className="px-4 py-3">{line}</td>
                                            <td className="px-4 py-3">{wp}</td>
                                            <td className="px-4 py-3">{custom}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <BlogText>
                            Two things fall out of that, and neither is the answer people expect. <strong>The ranges
                            overlap.</strong> Over three years these are not obviously different purchases, which is
                            why published comparisons reach opposite conclusions so easily: pick the bottom of one
                            column and the top of the other and you can prove whichever you already believed.
                        </BlogText>

                        <BlogText>
                        Internal time alone totals <strong>$3,600</strong>: 2 hours each month, at $50 an hour, for 36 months. That is more than the illustrative custom build fee. Each hour a month adds $1,800 over three years. At 1 hour a month the totals are $2,750 to $10,800 for WordPress and $6,020 to $11,300 for custom; at 4 hours they are $8,150 to $16,200 and $11,420 to $16,700. The upper external-maintenance allowance is $4,500 for either platform; replace it with actual quotes for the same tasks. Track the actual hours before comparing totals, and separate content work from technical maintenance so the same work appears once in each column.
                    </BlogText>

                        <InsightBox variant="info" label="What this example assumes">
                            These USD figures illustrate the calculation; they are not market averages or maintenance
                            quotes. The custom build uses our $3,500 Growth starting price and assumes its CMS fits a
                            free allowance, with no paid add-ons. The two internal hours cover content and routine
                            administration. Technical maintenance must be assigned separately: a $0 external bill means
                            someone owns that work internally and their time must be added if it exceeds this allowance.
                            Taxes, new features and a later exit are outside these totals; add them where applicable.
                        </InsightBox>

                        <BlogText>
                            Why does outsourced maintenance show $1,500 to $4,500 when our Website Care &amp; SEO Plan
                            starts at $500 a month ($18,000 over 36 months)? They aren&apos;t the same purchase. The table
                            line is updates and fixes only; the plan also includes hosting, support, 2 developer hours, 4
                            blog posts a month and on-page SEO. Compare it with what you pay separately for those today.
                        </BlogText>
                        <BlogText>
                            Run it with your own numbers before deciding. The inputs that move the answer most are the
                            build price, the internal hourly rate and how many hours the site really takes each month.
                            If you have never measured that last one, it is the first thing to go and measure, because
                            every conclusion on this page rests on it.
                        </BlogText>
                    </div>

                    <BlogHeader id="incidents">Security and incident scenarios</BlogHeader>
                    <BlogText>
                        Custom code still has dependencies, data and an attack surface, so compare actual components and
                        who patches them, and base incident costs on your own history. For the WordPress side, read our
                        review of{" "}
                        <Link href="/blog/wordpress-ai-security-risk-2026" className="text-cognac hover:underline">WordPress security risk in 2026</Link>.
                    </BlogText>

                    <BlogHeader id="performance">Performance and business effect</BlogHeader>
                    <BlogText>
                        Test the same pages on both options under the same conditions, using field{" "}
                        <Link href="/blog/core-web-vitals-explained" className="text-cognac hover:underline">Core Web Vitals</Link>{" "}
                        where available. Don&apos;t count a public conversion statistic as your site&apos;s lost revenue.
                    </BlogText>

                    <BlogHeader id="payback">Payback and break-even</BlogHeader>
                    <BlogText>
                        Payback is not a number anyone can hand you. It is the incremental investment divided by the
                        annual savings you have actually verified, which means it does not exist until you have
                        verified a saving. If your verified annual saving is zero or negative, there is no payback
                        period to compute, and any published month number you have read was computed from someone
                        else&apos;s inputs.
                    </BlogText>
                    <div className="my-6 rounded-xl border border-stone-200 bg-stone-50 p-6 font-mono text-sm leading-7 text-stone-700">
                        Incremental investment = custom three-year initial and transition cost
                        {" "}<br />- WordPress work avoided during transition
                        {" "}<br />
                        {" "}<br />Annual verified savings = removed direct and labor cost
                        {" "}<br />- new direct and labor cost
                        {" "}<br />
                        {" "}<br />Simple payback = incremental investment / annual verified savings
                    </div>
                    <BlogText>
                        If annual verified savings are not positive, a savings-based payback does not exist. Capability,
                        risk or strategic reasons may still justify the work. Keep those reasons separate from the
                        financial output.
                    </BlogText>

                    <BlogHeader id="scenarios">Run low, expected and high scenarios</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Run four scenarios rather than one number, because a single figure hides which assumption the decision is really resting on. Low uses contracted costs, expected uses approved growth, high uses documented capacity and contingency, and stress asks what happens if a critical vendor or maintainer disappears. Apply the same confidence rules to both columns.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Low: contracted costs, stable usage and only committed roadmap work",
                            "Expected: approved growth, likely renewals and historically observed operating work",
                            "High: documented capacity, replacement and contingency assumptions",
                            "Stress: loss of a critical vendor, integration or maintainer when relevant",
                        ]}
                    />
                    <BlogText>
                        Do not use a pessimistic WordPress column and optimistic custom column. Apply the same confidence
                        and evidence rules, then show which inputs change the decision.
                    </BlogText>

                    <BlogHeader id="sensitivity">Find the decision-sensitive inputs</BlogHeader>
                    <BlogText>
                        Change one input at a time: traffic, content volume, internal labor rate, provider usage,
                        maintenance hours, roadmap scope or migration price. If a small change reverses the answer, the
                        business case is fragile and should not be marketed as a certain saving.
                    </BlogText>

                    <BlogHeader id="nonfinancial">Non-financial decision criteria</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Some of what decides this never enters the model at all. Six criteria carry weight a spreadsheet cannot hold: how fast your editors can publish, whether the workflow fits, what the regulations require, what recovery has to look like, who you can hire, and how hard it would be to leave. Weigh these alongside the number rather than after it.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Editorial usability and time to publish",
                            "Feature fit and differentiated workflows",
                            "Data control, privacy and regulatory requirements",
                            "Security, availability and recovery objectives",
                            "Hiring, vendor and internal operating capability",
                            "Portability, documentation and exit risk",
                        ]}
                    />
                    <BlogText>
                        The last of those deserves its own answer before the model is signed off, which we give in{" "}
                        <Link href="/blog/do-you-own-your-website" className="text-cognac hover:underline">do you own your website</Link>.
                    </BlogText>

                    <BlogHeader id="three-options">WordPress vs custom code: which should you pay for?</BlogHeader>
                    <BlogText>
                        Pay for the option that fixes the measured problem. Maintain WordPress properly if the site
                        works, rebuild within WordPress if the theme or plugins are the problem, and move to custom code
                        when WordPress can&apos;t do what the business needs. Put all three through the same model.
                    </BlogText>
                    <BlogList
                        items={[
                            "Maintain: keep the current build but fund it properly. Update supported software, retire unused or overlapping plugins, pay for routine QA, security, backups and incident readiness, and replace fragile integrations only where the evidence says to.",
                            "Optimize or rebuild within WordPress: a new theme or template system, a hosting change, database repair or plugin consolidation can fix measured problems while your content and editors stay where they are. Price the staging, QA, launch and retraining too.",
                            "Migrate to a custom stack: discovery, design, build, content and data migration, replacing what the plugins did, search continuity, testing, cutover and support, plus the hosting, CMS and engineering time to run it afterwards.",
                        ]}
                    />
                    <BlogText>
                        Page-builder debt is often what decides between the second and third options, so test it
                        directly with{" "}
                        <Link href="/blog/elementor-kills-seo" className="text-cognac hover:underline">how Elementor affects SEO</Link>{" "}
                        and{" "}
                        <Link href="/blog/divi-theme-slow" className="text-cognac hover:underline">why Divi sites load slowly</Link>{" "}
                        before you price a rebuild.
                    </BlogText>

                    <BlogHeader id="choose-wordpress">Is WordPress good?</BlogHeader>
                    <BlogText>
                        Yes, for many sites. WordPress is the lower-risk and lower-cost choice when the current workflows fit, maintained
                        extensions cover required capability, the team is effective with the editor and measured
                        problems can be repaired. Mature niche features may be expensive to reproduce responsibly.
                    </BlogText>

                    <BlogHeader id="choose-custom">What are the disadvantages of WordPress?</BlogHeader>
                    <BlogText>
                        The main disadvantages of WordPress show up as upkeep: plugin updates and renewals, compatibility checks after each update, and plugins that can&apos;t follow your business rules. A custom build can make sense when staff keep copying information between systems, plugins cannot follow your business rules, or recurring workarounds cost more than fixing the underlying problem. Include moving your content, training, hosting and ongoing maintenance in the comparison. The transition line item is broken down in{" "}
                        <Link href="/blog/wordpress-migration-cost" className="text-cognac hover:underline">WordPress migration cost</Link>{" "}
                        and{" "}
                        <Link href="/blog/website-migration-cost-2026" className="text-cognac hover:underline">what drives migration cost</Link>, and
                        the scope itself is described under our{" "}
                        <Link href="/services/wordpress-migration" className="text-cognac hover:underline">WordPress migration service</Link>.
                    </BlogText>

                    <BlogHeader id="terms">What a custom website costs with us</BlogHeader>
                    <BlogText>
                        PandaCodeGen&apos;s website tiers are Starter from $1,500 (up to 7 pages), Growth from $3,500 (8
                        to 20 pages) and Scale from $5,000 (more than 20 pages or a complex store), paid 30 percent at
                        onboarding and 70 percent at launch. Builds with bookings, payments and a portal start at
                        $10,000 and are paid 30/40/30, with the last 30 percent after a live booking test. If we fail to
                        deliver the signed scope, we refund 100% of the fees paid for it and start the refund within 4 to
                        5 business days. Use your written quote as the input, compared with a WordPress option covering
                        the same work. The tier detail is on our{" "}
                        <Link href="/pricing" className="text-cognac hover:underline">pricing page</Link>, and{" "}
                        <Link href="/work" className="text-cognac hover:underline">our project work</Link>{" "}
                        shows the kind of scope those tiers describe.
                    </BlogText>

                    {postFAQs.length > 0 && (
                        <>
                            <BlogFaq faqs={postFAQs} heading="Frequently asked questions" id="faq" />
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
                        <Scale className="mb-4 h-7 w-7 text-cognac" />
                        <h2 className="mb-3 font-serif text-3xl">Compare both options from the same brief</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            Show us what your WordPress site does, what it costs and which tasks still take staff time. We will explain what a custom build could replace and give you a written price to compare.
                        </p>
                        <QuoteModalButton cta="wordpress_custom_tco_plan" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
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
