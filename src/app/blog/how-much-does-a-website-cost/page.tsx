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
import { BlogAuthor, BlogHeader, BlogText } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import { spec, asOf, amount } from "@/data/spec-facts";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = dynamicImport(() => import("@/components/ui/CalModalButton"));

const postId = "how-much-does-a-website-cost";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "How Much Does a Website Cost in 2026? A Scope-First Guide";
const description =
    "Work out website cost from a comparable scope, vendor quotes, delivery, running costs and exit, with PandaCodeGen's published starting tiers and payment terms.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    keywords: [
        "how much does a website cost",
        "website cost 2026",
        "website pricing",
        "custom website cost",
        "small business website cost",
        "ecommerce website cost",
        "website migration cost",
        "what is included in a website quote",
        "website cost breakdown",
        "website cost per month",
    ],
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-05-12",
        modifiedTime: "2026-12-28",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/how-much-does-a-website-cost")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const vendorSources = [
    { name: "Wix pricing", url: "https://www.wix.com/plans" },
    { name: "Squarespace pricing", url: "https://www.squarespace.com/pricing" },
    { name: "Webflow pricing", url: "https://webflow.com/pricing" },
    { name: "Shopify pricing", url: "https://www.shopify.com/pricing" },
    { name: "Vercel pricing", url: "https://vercel.com/pricing" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            description,
            image: ogImageUrlForPath(`/blog/${postId}`),
            datePublished: "2026-05-12",
            dateModified: "2026-12-28",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                knowsAbout: ["Software cost analysis", "Website project scoping", "Vendor contracts", "Next.js"],
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Pricing",
            inLanguage: "en-US",
            wordCount: 1600,
            timeRequired: "PT8M",
            about: [
                { "@type": "Thing", name: "Web development", sameAs: ["https://en.wikipedia.org/wiki/Web_development"] },
                { "@type": "Thing", name: "Total cost of ownership", sameAs: ["https://en.wikipedia.org/wiki/Total_cost_of_ownership"] },
                { "@type": "Thing", name: "Pricing", sameAs: ["https://en.wikipedia.org/wiki/Pricing"] },
                { "@type": "Thing", name: "Website development pricing" },
            ],
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: vendorSources.map((source) => ({ "@type": "CreativeWork", ...source })),
        },
        {
            "@type": "WebPage",
            "@id": `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            datePublished: "2026-05-12",
            dateModified: "2026-12-28",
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

// First-year budget example (illustrative, not a client). Build is our published Starter
// price; hosting and email are 12 months of the spec-facts.json "amounts", for two staff.
const STAFF = 2;
const BUDGET = {
    build: 1500,
    hosting: amount("vercel-pro-price", "monthly") * 12,
    email: amount("microsoft-365-business-basic-price", "monthly") * STAFF * 12,
};
const usd = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

export default function WebsiteCostGuide() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "Website cost")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Website pricing</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            How Much Does a Website Cost in 2026? <span className="italic text-cognac">Price the Scope, Not the Label</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            Our websites cost $1,500 for up to 7 pages, $3,500 for 8 to 20 pages and $5,000 or more for bigger sites. A website builder such as Wix, Squarespace or Webflow costs a monthly plan and your own time. After launch, plan for hosting (where your site is kept online), a domain (your web address), email and updates.
                            The table below shows a full first year.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            These are our own prices, not a market average. Vendor prices were read in December 2026.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="how-much-does-a-website-cost" />
                      </div>
                    </header>

                    <BlogAuthor
                        name="Hassan Jamal"
                        role="Co-founder and Lead Engineer"
                        postId="how-much-does-a-website-cost" published="2026-05-12"
                        readTime="8 min read"
                        linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/"
                        bio="Hassan plans and prices the website projects at PandaCodeGen."
                    />

                    <div className="my-10">
                    </div>


                    <BlogHeader id="first-year-budget">Website cost breakdown: the first year and after</BlogHeader>
                    <BlogText>
                        This example is a five-page business site on our Starter price, hosted by a company called Vercel in the owner&apos;s account, with email for two people. It isn&apos;t a real client.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Website cost breakdown: the first year and after">
                        <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Cost</th><th className="p-4">How it is worked out</th><th className="p-4">Year one</th><th className="p-4">Each year after</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">Build</th><td className="p-4">Starter tier, one-time, from our published price</td><td className="p-4">{usd(BUDGET.build)}</td><td className="p-4">{usd(0)}</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Hosting</th><td className="p-4">Vercel Pro hosting fee, {spec("vercel-pro-price").value} (read in {asOf("vercel-pro-price")}), twelve months</td><td className="p-4">{usd(BUDGET.hosting)}</td><td className="p-4">{usd(BUDGET.hosting)}</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Email</th><td className="p-4">Microsoft 365 Business Basic, {spec("microsoft-365-business-basic-price").value}, two people, twelve months</td><td className="p-4">{usd(BUDGET.email)}</td><td className="p-4">{usd(BUDGET.email)}</td></tr>
                                <tr className="bg-stone-50 font-bold text-charcoal"><th scope="row" className="row-head p-4 font-bold">Total</th><td className="p-4">Before the domain, tax and any extra work you ask for later</td><td className="p-4">{usd(BUDGET.build + BUDGET.hosting + BUDGET.email)}</td><td className="p-4">{usd(BUDGET.hosting + BUDGET.email)}</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        The domain, tax and later changes are extra. If you have a team, email grows with each person. If you add a store, paid apps or a database, each one adds a monthly bill. Ask every company you compare to fill in both columns: the first year, and every year after.
                    </BlogText>

                    <BlogHeader id="prices">Our website prices</BlogHeader>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Our website prices">
                        <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Plan</th><th scope="col" className="p-4">Price</th><th scope="col" className="p-4">Fits</th><th scope="col" className="p-4">Time</th><th scope="col" className="p-4">To start</th><th scope="col" className="p-4">On delivery</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Starter</th><td className="p-4 align-top">$1,500</td><td className="p-4 align-top">Up to 7 pages, with an editor for your text, photos and blog posts</td><td className="p-4 align-top">1 to 2 weeks</td><td className="p-4 align-top">$450</td><td className="p-4 align-top">$1,050</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Growth</th><td className="p-4 align-top">$3,500</td><td className="p-4 align-top">8 to 20 pages or 51 to 500 products, with an editor set up around your own kinds of content, such as services or projects</td><td className="p-4 align-top">2 to 4 weeks</td><td className="p-4 align-top">$1,050</td><td className="p-4 align-top">$2,450</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Scale</th><td className="p-4 align-top">From $5,000</td><td className="p-4 align-top">More than 20 pages, more than 500 products or several languages</td><td className="p-4 align-top">3 to 6 weeks</td><td className="p-4 align-top">From $1,500</td><td className="p-4 align-top">From $3,500</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Starter includes an editor for your own words, images, business details and blog posts. A blog doesn&apos;t add to any of these prices: we set it up, and you write the posts. We usually write a new site&apos;s first two ourselves, at no extra cost, so you can see our work before you decide on a monthly plan. Moving an old website is included in all three, and so is forwarding its old addresses to the new pages. An old blog with hundreds of posts gets its own price, because we move and check every post. You can spread a project of $5,000 or more: 30% to start, 20% by launch and the other 50% in up to six months, with no interest. If you only need one page on a website you already have, <Link href="/services/landing-page-design" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">a landing page</Link> starts at $500. A business system with <Link href="/blog/online-booking-small-business-website" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">online bookings</Link>, payments and a login area for customers or staff starts at $10,000 and is paid in three stages: 30%, 40% and 30%. An ordinary store checkout isn&apos;t that kind of system, so a small store can still fit the lower prices. The price is fixed once we agree a written list of what&apos;s included (the scope), and extra work starts only after you approve its price. The <Link href="/pricing" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">pricing page</Link> and our <Link href="/services/small-business-website-design" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">small business website page</Link> show what&apos;s included.
                    </BlogText>

                    <BlogHeader id="is-1500-good">Is $1,500 a good price for a website?</BlogHeader>
                    <BlogText>
                        It&apos;s a fair price for a small site when you know what you want. That means a few pages, text you can supply, and a contact form. A small store can fit too, with up to 50 products and a standard checkout. If customers ask for a price instead of paying online, <Link href="/blog/product-catalog-website-without-cart" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">a product catalog without a cart</Link> may be all you need.
                    </BlogText>
                    <BlogText>
                        Treat $1,500 as a warning sign if the job has grown and the price hasn&apos;t. Hundreds of products, customer logins, a connection to your customer list tool (CRM) or 200 old pages to move won&apos;t fit in that budget. Something gets left out, and it can be testing, forwarding old addresses (redirects) or handing over your accounts. Ask which of those the price includes.
                    </BlogText>

                    <BlogHeader id="who-builds-it">Which option fits your budget?</BlogHeader>
                    <BlogText>
                        Use a website builder if the job is simple and you can do the work yourself. Hire a freelancer for a small, clear job. Choose an agency when you need design, code, content and support together.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Which option fits your budget?">
                        <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Option</th><th scope="col" className="p-4">What you pay</th><th scope="col" className="p-4">Good when</th><th scope="col" className="p-4">Watch for</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Website builder</th><td className="p-4 align-top">A monthly plan and your time</td><td className="p-4 align-top">You&apos;re starting out and can do it yourself</td><td className="p-4 align-top">Extra charges for apps, email or selling</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Freelancer</th><td className="p-4 align-top">Often a lower quote than an agency</td><td className="p-4 align-top">The job is clear and small</td><td className="p-4 align-top">Who helps if they&apos;re not available later</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Agency</th><td className="p-4 align-top">More at the start</td><td className="p-4 align-top">You need design, code, content and support together</td><td className="p-4 align-top">Paying for a team you don&apos;t need</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <h3 id="builder-prices" className="mb-3 mt-8 font-serif text-2xl text-charcoal">What does a website builder cost?</h3>
                    <BlogText>
                        About $12 to $17 a month for the cheapest paid plans below, if you pay for a year up front. Selling, email and apps can add to that.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Cheapest paid website builder plans">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Builder</th><th scope="col" className="p-4">Cheapest paid plan</th><th scope="col" className="p-4">Check before you buy</th><th scope="col" className="p-4">Price read</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold"><a href="https://www.squarespace.com/pricing" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Squarespace</a></th><td className="p-4 align-top">Basic, $12 a month paid yearly or $19 paid monthly</td><td className="p-4 align-top">Adds a 2% fee on store sales</td><td className="p-4 align-top">{asOf("squarespace-plan-prices")}</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold"><a href="https://webflow.com/pricing" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Webflow</a></th><td className="p-4 align-top">Basic, $15 a month paid yearly or $25 paid monthly</td><td className="p-4 align-top">No content editor for a blog or listings (CMS)</td><td className="p-4 align-top">{asOf("webflow-basic-price")}</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold"><a href="https://www.wix.com/plans" target="_blank" rel="noopener noreferrer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Wix</a></th><td className="p-4 align-top">Light, $17 a month paid yearly</td><td className="p-4 align-top">Can&apos;t take payments</td><td className="p-4 align-top">{asOf("wix-plan-prices")}</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        <Link href="/blog/is-it-cheaper-to-build-your-own-website" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Is it cheaper to build your own website?</Link> compares the first option with hiring. If you&apos;re hiring, read <Link href="/blog/cheap-web-developer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">how to choose a low-cost developer</Link> or <Link href="/blog/website-developer-agency" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">what an agency does</Link>.
                    </BlogText>

                    <BlogHeader id="cost-drivers">What makes a website cost more?</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>Different page designs.</strong> Ten location pages that share a layout are quick. Ten pages that each work differently aren&apos;t.</li>
                        <li><strong>Writing and photos.</strong> The price is lower when you supply finished text and pictures.</li>
                        <li><strong>How much there is to move.</strong> Every old address needs a new home, or you lose visitors from Google and other sites, so 200 old pages cost more than five.</li>
                        <li><strong>Connections.</strong> Bookings, payments, a CRM or stock system each need setup and testing.</li>
                        <li><strong>Languages and legal needs.</strong> Translation, accessibility checks and data covered by special rules, such as health records, take extra time.</li>
                        <li><strong>A rushed date.</strong> Work done in a hurry can cost more. See <Link href="/blog/how-long-does-a-custom-website-take" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">how long a custom website takes</Link>.</li>
                    </ul>

                    <BlogHeader id="monthly">What does a website cost per month?</BlogHeader>
                    <BlogText>
                        About {usd((BUDGET.hosting + BUDGET.email) / 12)} a month after the first year, in the example above: $20 for hosting and $14 for email for two people. Add the yearly domain renewal, and a database (where logins and bookings are stored) from $25 a month if you need one. You pay those providers directly from accounts in your name. If you take our Website Care &amp; SEO Plan, from $500 a month, hosting is included on our account, and it can move to your own account if you leave the plan. We compare <Link href="/blog/website-monthly-running-cost" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">website costs per month by type of site</Link> in a separate guide.
                    </BlogText>
                    <BlogText>
                        Business email is separate. Microsoft 365 Business Basic was {spec("microsoft-365-business-basic-price").value} when we read the price in {asOf("microsoft-365-business-basic-price")}.
                    </BlogText>
                    <BlogText>
                        Online stores usually pay more because of apps and the card fee on each sale. Our <Link href="/work/panda-patches" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Panda Patches project page</Link> shows one store&apos;s monthly bill before and after a move.
                    </BlogText>

                    <BlogHeader id="free-website">Can you get a website for free?</BlogHeader>
                    <BlogText>
                        Yes, for a hobby or a test. For a business, check four things before you rely on a free plan: can you use your own domain, is business use allowed, are there ads or the builder&apos;s logo on your pages, and what happens when you hit the limit?
                    </BlogText>

                    <BlogHeader id="cheap-quote">What a cheap quote can leave out</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Writing, photos and moving your existing pages.</li>
                        <li>Redirects from old addresses, and the title and short description Google can show for each page.</li>
                        <li>Testing on phones and different browsers.</li>
                        <li>Connecting the contact form to your email or customer list, and checking it works.</li>
                        <li>Training, support after launch and who fixes faults.</li>
                        <li>Handing over the domain, hosting and code.</li>
                    </ul>
                    <BlogText>
                        Ask whether the quote is a fixed total or hourly, where you pay for time spent, and get a list of what isn&apos;t included. It tells you more than the list of what is.
                    </BlogText>

                    <BlogHeader id="spend-less">How to spend less</BlogHeader>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Write one page describing what you need, and send the same page to everyone who quotes. If an AI assistant gives you a price, open the page it cites and check the date.</li>
                        <li>Launch with the pages that bring in customers. Add the rest later.</li>
                        <li>Write the text yourself, even roughly.</li>
                        <li>Question every paid plugin or app. Each one is another bill to renew.</li>
                        <li>Keep the domain and accounts in your name, so you can change provider without starting again.</li>
                    </ol>
                    <BlogText>
                        If you&apos;re replacing a site, the <Link href="/blog/website-redesign-cost" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">redesign</Link>, <Link href="/blog/website-rebuild-cost-2026" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">rebuild</Link> and <Link href="/blog/website-migration-cost-2026" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">migration</Link> cost guides are closer to your situation.
                    </BlogText>

                    <BlogHeader>What protects you if it goes wrong?</BlogHeader>
                    <BlogText>
                        A written scope does. With us, if we fail to deliver the signed scope, we refund 100% of the fees paid for it and start the refund within 4 to 5 business days. Your bank can take longer to show it. The code, design files and accounts are yours once you&apos;ve paid in full. We keep the tools we use across clients&apos; sites, and software from other companies keeps its own licence. <Link href="/blog/do-you-own-your-website" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Do you own your website?</Link> explains what to check with any provider.
                    </BlogText>

                    <BlogHeader>Current vendor pricing sources</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 text-stone-700">
                        {vendorSources.map((source) => (
                            <li key={source.url}>
                                <a href={source.url} target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>{source.name}</a>
                            </li>
                        ))}
                    </ul>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <CheckCircle2 className="mb-5 h-11 w-11 text-cognac" />
                        <h2 className="mb-3 font-serif text-3xl">Get a price for your actual scope</h2>
                        <p className="mb-6 leading-relaxed text-stone-300">
                            Bring one page with what the site has to do, the pages you need and your deadline. You&apos;ll get a written list of what&apos;s included, what isn&apos;t, the price and the likely monthly costs.
                        </p>
                        <CalModalButton className="inline-flex items-center gap-2 rounded-full bg-cognac px-6 py-3 font-semibold text-white hover:bg-cognac/90">
                            Get Your Written Scope and Price <ArrowRight className="h-4 w-4" />
                        </CalModalButton>
                    </section>

                    {postFAQs.length > 0 && <BlogFaq faqs={postFAQs} />}
                    <TopicUpLink postId={postId} />

                    <RelatedPosts currentPostId={postId} />
                </article>
            </main>
        </>
    );
}
