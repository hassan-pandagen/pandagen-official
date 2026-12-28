import { SIGNED_SCOPE_REFUND } from "@/data/company-facts";
import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight, Package } from "lucide-react";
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

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = dynamicImport(() => import("@/components/ui/CalModalButton"));

const postId = "custom-website-5000-whats-included";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = "https://www.pandacodegen.com/blog/custom-website-5000-whats-included";
// 30 Nov 2026: checkpoint pass (crawled, not indexed since 5 Jul). Answer-first opening, the
// unsourced "published answers say ten to fifteen pages" claim removed, refund wording matched
// to /terms (100%, started within 4-5 business days), duplicate comparison paragraph cut.
const pageTitle = "What a $5,000 Custom Website Includes, and What Costs More";
const pageDescription =
    "What does a $5,000 custom website include? See how our Scale package covers larger sites, subscriptions and multiple languages, and how to compare quotes.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    alternates: { canonical: "/blog/custom-website-5000-whats-included" },
    keywords: [
        "custom website cost",
        "custom website 5000",
        "what does a custom website include",
        "website migration scope",
        "custom website price 2026",
        "Next.js website cost",
        "what do you get for a custom website",
        "custom website what is included",
        "fixed price web development",
        "custom website vs agency quote",
    ],
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    openGraph: {
        title: pageTitle,
        description: pageDescription,
        type: "article",
        publishedTime: "2026-06-14",
        modifiedTime: "2026-12-23",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/custom-website-5000-whats-included")],
    },
    twitter: {
        card: "summary_large_image",
        title: pageTitle,
        description: pageDescription,
    },
};

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: pageTitle,
            description: pageDescription,
            image: ogImageUrlForPath("/blog/custom-website-5000-whats-included"),
            datePublished: "2026-06-14",
            dateModified: "2026-12-23",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                knowsAbout: ["Next.js", "Website migration", "Web performance", "Technical SEO", "Content management systems"],
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Pricing",
            inLanguage: "en-US",
            wordCount: 1400,
            timeRequired: "PT6M",
            keywords: ["custom website cost", "website migration", "project scope", "Next.js development"],
            about: [
                { "@type": "Thing", name: "Web development", sameAs: ["https://en.wikipedia.org/wiki/Web_development"] },
                { "@type": "Thing", name: "Next.js", sameAs: ["https://nextjs.org/", "https://en.wikipedia.org/wiki/Next.js"] },
                { "@type": "Thing", name: "Website Migration" },
            ],
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
        },
        {
            "@type": "WebPage",
            "@id": `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: pageTitle,
            description: pageDescription,
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            datePublished: "2026-06-14",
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

export default function CustomWebsite5000Page() {
    return (
        <>
            <main className="min-h-screen overflow-x-hidden bg-paper pb-10 pt-16 text-charcoal md:pb-20 md:pt-32">
                <article className="mx-auto max-w-3xl rounded-2xl border border-stone-200 bg-white px-8 py-10 shadow-xs md:px-14">
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
                    />

                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "Custom Website Starting at $5,000")} />

                    <Link
                        href="/blog"
                        className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 transition-colors hover:text-charcoal"
                    >
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cognac/20 bg-cognac/5 px-3 py-1 text-xs font-semibold text-cognac">
                            <Package className="h-3.5 w-3.5" /> Pricing and scope
                        </div>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            What a Custom Website <span className="italic text-cognac">Starting at $5,000</span> Includes
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            A $5,000 website from us is a site with more than 20 pages, more than 500 products, subscriptions
                            or more than one language. You get the design and build, a way to edit it yourself, redirects from your old
                            pages, testing, launch and 30 days of free support. With a smaller budget, $1,500
                            starts a site of up to 7 pages and $3,500 starts one of 8 to 20. Your own booking system with payments and a staff portal costs more, from $10,000.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="custom-website-5000-whats-included" />
                      </div>
                    </header>

                    <BlogAuthor
                        name="Hassan Jamal"
                        role="Co-founder and Lead Engineer"
                        postId="custom-website-5000-whats-included" published="2026-06-14"
                        readTime="6 min read"
                        bio="Hassan builds websites and booking systems for small businesses."
                        linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/"
                    />

                    <BlogHeader id="tiers">What does each budget get you?</BlogHeader>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: What does each budget get you?">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Budget</th><th scope="col" className="p-4">What you get from us</th><th scope="col" className="p-4">Time</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold"><strong>From $500</strong></th><td className="p-4 align-top">One landing page added to a site you already have</td><td className="p-4 align-top">5 business days</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold"><strong>From $1,500</strong> (Starter)</th><td className="p-4 align-top">A small site of up to 7 pages with an editor for your words, images and blog posts, or <Link href="/blog/product-catalog-website-without-cart" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">a simple catalogue</Link> of up to 50 products</td><td className="p-4 align-top">1 to 2 weeks</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold"><strong>From $3,500</strong> (Growth)</th><td className="p-4 align-top">8 to 20 pages, with an editor set up around your own kinds of content, such as services or projects</td><td className="p-4 align-top">2 to 4 weeks</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold"><strong>From $5,000</strong> (Scale)</th><td className="p-4 align-top">More than 20 pages, more than 500 products, subscriptions, custom pricing or shipping rules, or more than one language</td><td className="p-4 align-top">3 to 6 weeks</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold"><strong>From $10,000</strong></th><td className="p-4 align-top">A website with booking, payments, automatic emails and a staff or customer portal</td><td className="p-4 align-top">Quoted with the scope</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        These are starting prices. We build on WordPress or as a custom-coded site (in Next.js), whichever suits the job. Your price is fixed in writing before we start. For prices beyond ours, see <Link href="/blog/how-much-does-a-website-cost" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">how much a website costs</Link>. The <Link href="/pricing" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">pricing page</Link> has the details.
                    </BlogText>
                    <BlogText>
                        A ready-made booking tool like Calendly fits in any of these. Your own booking system, with payments and a staff portal, doesn&apos;t fit in $5,000. <Link href="/work/a-step-above-medical" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">A Step Above Medical</Link> is an example of that bigger job: website, class booking, payments and a staff portal in one project. If you run classes, check first <Link href="/blog/class-registration-software-vs-custom-booking-system" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">whether ready-made class registration software is enough</Link>.
                    </BlogText>

                    <BlogHeader id="included">What&apos;s included in the $5,000?</BlogHeader>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: What's included in the $5,000?">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Part</th><th scope="col" className="p-4">What we do</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold"><strong>Design and build</strong></th><td className="p-4 align-top">Page layouts for phone and computer, built with the words and photos you send us</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold"><strong>Editing</strong></th><td className="p-4 align-top">Your team can change words and photos without a developer</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold"><strong>Old addresses</strong></th><td className="p-4 align-top">Every old page address sends visitors to the right new page</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold"><strong>Forms and tools</strong></th><td className="p-4 align-top">Each form, email, calendar and link to your customer system (CRM) is listed by name</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold"><strong>Accessibility</strong></th><td className="p-4 align-top">Built to a recognised accessibility standard, <Link href="/blog/web-accessibility-glossary" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">WCAG 2.2 AA</Link>, so people who use a screen reader or only a keyboard can use the site</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold"><strong>Speed</strong></th><td className="p-4 align-top">The pages named in the scope must score 90 or more out of 100 in Lighthouse, Google&apos;s free lab test, before handover. Ask for the real-visitor numbers (Core Web Vitals) once the site has enough traffic</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold"><strong>Launch</strong></th><td className="p-4 align-top">We test everything on a private copy first, then switch over. If something breaks, we can go back to the old site</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold"><strong>Handover</strong></th><td className="p-4 align-top">Training for your team, plus the code, design files and accounts once you&apos;ve paid in full</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Your written scope lists the exact pages and connections. If something isn&apos;t in it, ask before you sign. From you, we need the words, the photos, access to your current site and domain, and one person who can approve each step. The times above depend on how fast those arrive.
                    </BlogText>

                    <BlogHeader id="costs-more">What costs more?</BlogHeader>
                    <BlogText>
                        These usually need their own line and price:
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>writing, photography and a new logo</li>
                        <li>cleaning up a messy product list or old records</li>
                        <li>connecting accounting, stock or other business software</li>
                        <li>customer accounts with different rights for different people</li>
                        <li>telling Google or Meta about each sale directly from your website. See <Link href="/blog/meta-conversions-api-setup-cost" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">what that setup costs</Link></li>
                        <li>paid apps and tools</li>
                        <li>ongoing SEO and running your ads</li>
                    </ul>
                    <BlogText>
                        You can add a page or a feature later. We&apos;ll give you a written price before we start it. For an existing site, compare <Link href="/blog/website-rebuild-cost-2026" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">the cost of a rebuild</Link> with <Link href="/blog/website-redesign-cost" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">the cost of a redesign</Link>.
                    </BlogText>

                    <BlogHeader id="how-many-pages">How many pages do you get for $5,000?</BlogHeader>
                    <BlogText>
                        More than 20, as a guide and not a limit. The number of different layouts matters more. Fifty service pages can share one layout. Twelve pages that are each designed from scratch can take longer.
                    </BlogText>
                    <BlogText>
                        A layout is a page design. Before you ask for quotes, list the types you need, such as home, service, product, article and contact.
                    </BlogText>

                    <BlogHeader id="under-5000">Can you get a good website for under $5,000?</BlogHeader>
                    <BlogText>
                        Yes, if the site is small. Up to 7 pages starts at $1,500 with us, and 8 to 20 pages starts at $3,500. We don&apos;t have a minimum project size, and we&apos;d suggest most small businesses start with the smaller site. If a quote is far lower than the others, check <Link href="/blog/cheap-web-developer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">what a cheap quote leaves out</Link>.
                    </BlogText>
                    <BlogText>
                        For $500 we can add <Link href="/services/landing-page-design" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">one landing page</Link> to a site you already have. We wouldn&apos;t promise a full custom website for that. We&apos;d suggest spending it on a website builder you run yourself.
                    </BlogText>

                    <BlogHeader id="monthly">What will it cost each month?</BlogHeader>
                    <BlogText>
                        You&apos;ll pay for your domain, your email and any paid apps. Hosting is included with our maintenance or SEO plan, which starts at $500 a month. On a plan, the site can run on our hosting account; if the plan ends, we move it to one in your name. If you don&apos;t want a plan, the site runs on hosting in your own name and you pay the provider. See <Link href="/blog/website-monthly-running-cost" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">what a website costs to run</Link>.
                    </BlogText>

                    <BlogHeader id="payment">How do payment and refunds work?</BlogHeader>
                    <BlogText>
                        For a $5,000 website you pay 30% to start and 70% on delivery. Systems from $10,000 are paid 30%, 40% and 30%. On projects from $5,000 you can choose to spread it instead: 30% to start, 20% before launch, and 50% in up to six monthly payments after launch. The total stays the same, with no interest.
                    </BlogText>
                    <BlogText>
                        {SIGNED_SCOPE_REFUND} It isn&apos;t a refund for a change of mind. Your agreement says how delivery is
                        checked.
                    </BlogText>

                    <BlogHeader id="support">What happens after launch?</BlogHeader>
                    <BlogText>
                        You get 30 days of free support from the day the site goes live. After the 30 days, we still fix bugs in what we built for free. New pages and features get a written price first.
                    </BlogText>
                    <BlogText>
                        You own the code, the design files and the accounts once you&apos;ve paid in full. After that, another developer can take over whenever you like. Use <Link href="/blog/do-you-own-your-website" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">this ownership checklist</Link> with any company you hire.
                    </BlogText>

                    <BlogHeader id="compare">How to compare a $5,000 quote with others</BlogHeader>
                    <BlogText>
                        Ask each company to answer these in writing:
                    </BlogText>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Which pages, layouts and connections are included?</li>
                        <li>What isn&apos;t included?</li>
                        <li>What happens to our old page addresses?</li>
                        <li>How will you prove the site works before we pay the last part?</li>
                        <li>Who owns the code, the domain and the accounts?</li>
                        <li>What does it cost each month after launch?</li>
                        <li>How long is free support, and what does it cover?</li>
                        <li>What does an extra page cost?</li>
                    </ol>
                    <BlogText>
                        We checked what companies publish. On 23 December 2026 we read 22 pages where a web company lists its own small-business packages:
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: How to compare a $5,000 quote with others">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">What the page says</th><th scope="col" className="p-4">Pages out of 22</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">A price</th><td className="p-4 align-top">21</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Who owns the site</th><td className="p-4 align-top">9</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">How long support lasts after launch</th><td className="p-4 align-top">6</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">What happens to your old page addresses</th><td className="p-4 align-top">1</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        So the price is easy to find, and the other three are the ones to ask about. The answer may be in the contract even when it isn&apos;t on the page.
                    </BlogText>
                    <BlogText>
                        A cheaper quote that doesn&apos;t answer these may cost you more later. Our guide to <Link href="/blog/website-developer-agency" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">choosing a website developer or agency</Link> covers the rest.
                    </BlogText>
                    <h3 id="agent-checks" className="mt-8 mb-3 text-xl font-bold text-charcoal">One newer check to ask for</h3>
                    <BlogText>
                        Lighthouse has an experimental set of checks for how well AI assistants can read and use a page. In our December 2026 test of 30 sites, 17 failed the part that checks buttons, links and labels. Ask for this test on your main pages before handover. <Link href="/blog/agentic-browsing-pagespeed-score" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Our guide</Link> explains each check.
                    </BlogText>


                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <CheckCircle2 className="mb-5 h-11 w-11 text-cognac" />
                        <h2 className="mb-3 font-serif text-3xl">Not sure which price fits?</h2>
                        <p className="mb-6 leading-relaxed text-stone-300">
                            Send us your current site or your list of pages. We&apos;ll tell you which price fits and what
                            you can leave out.
                        </p>
                        <CalModalButton className="inline-flex items-center gap-2 rounded-full bg-cognac px-6 py-3 font-semibold text-white transition-colors hover:bg-cognac/90">
                            Book a 15-min call <ArrowRight className="h-4 w-4" />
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
