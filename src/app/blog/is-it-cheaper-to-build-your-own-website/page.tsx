import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight, Wallet } from "lucide-react";
import Link from "next/link";
import lazyLoad from "next/dynamic";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogHeader, BlogText, BlogAuthor } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";

import type { Metadata } from "next";

export const dynamic = "force-static";

const postId = "is-it-cheaper-to-build-your-own-website";
const postFAQs = blogPosts.find(p => p.id === postId)?.faqs ?? [];
const RelatedPosts = lazyLoad(() => import("@/components/ui/RelatedPosts"));
const TITLE = "Is It Cheaper to Build Your Own Website? DIY vs Hiring";
const DESC = "Compare DIY website costs with hiring a developer: subscriptions, owner time, a one- and three-year example, and when paying for help makes sense.";
const URL_PATH = `/blog/${postId}`;
const CANONICAL = `https://www.pandacodegen.com${URL_PATH}`;

export const metadata: Metadata = {
    title: TITLE,
    description: DESC,
    alternates: { canonical: URL_PATH },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    openGraph: {
        title: TITLE, description: DESC, type: "article",
        publishedTime: "2026-09-13T00:00:00-05:00",
        modifiedTime: "2026-12-23T00:00:00+05:00",
        authors: ["Hassan Jamal"], url: CANONICAL, images: [ogImageForPath(URL_PATH)],
    },
    twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article", "@id": `${CANONICAL}#article`,
            "headline": TITLE, "description": DESC, "image": ogImageUrlForPath(URL_PATH),
            "datePublished": "2026-09-13T00:00:00-05:00", "dateModified": "2026-12-23T00:00:00+05:00",
            "author": {
                "@type": "Person", "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                "name": "Hassan Jamal", "url": "https://www.pandacodegen.com/about/hassan",
            },
            "publisher": { "@id": "https://www.pandacodegen.com/#organization" },
            "mainEntityOfPage": { "@type": "WebPage", "@id": `${CANONICAL}#webpage` },
            "articleSection": "Pricing", "inLanguage": "en-US", "timeRequired": "PT10M",
        },
        {
            "@type": "FAQPage", "@id": `${CANONICAL}#faq`,
            "mainEntity": postFAQs.map(faq => ({
                "@type": "Question", "name": faq.question,
                "acceptedAnswer": { "@type": "Answer", "text": faq.answer },
            })),
        },
        {
            "@type": "WebPage", "@id": `${CANONICAL}#webpage`, "url": CANONICAL,
            "name": TITLE, "description": DESC, "isPartOf": { "@id": "https://www.pandacodegen.com/#website" },
            "datePublished": "2026-09-13T00:00:00-05:00", "dateModified": "2026-12-23T00:00:00+05:00", "inLanguage": "en-US",
        },
    ],
};

// Shared labels keep the server-rendered contents and section headings aligned.
const linkClass = "font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac";
const cellClass = "p-4 text-left align-top border-b border-stone-200";

export default function IsItCheaperPage() {
    return (
        <main className="bg-paper min-h-screen overflow-x-hidden">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
            <section className="relative pt-24 md:pt-40 pb-10 px-5 md:px-6">
                <div className="max-w-3xl mx-auto">
                    <Breadcrumb items={postCrumbs(postId, "Is it cheaper to build your own website")} />
                    <Link href="/blog" className="inline-flex items-center gap-2 text-stone-500 hover:text-charcoal text-sm mb-8">
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to Blog
                    </Link>
                    <div data-article-hero="split" data-article-hero-variant="nested">
                      <div data-article-hero-copy>
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-50 text-cognac border border-cognac/20 rounded-full text-xs font-semibold mb-5">
                        <Wallet className="w-3 h-3" aria-hidden="true" /> Pricing
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-charcoal leading-tight mb-5">
                        Is It Cheaper to Build Your Own Website?{" "}
                        <span className="font-serif italic text-cognac">DIY vs Hiring</span>
                    </h1>
                    <p className="text-lg text-stone-600 leading-relaxed mb-6">
                        Yes, in cash. In our example below, building it yourself on a website builder (a service where you pick a template and edit it) costs $380 in the first year. Hiring someone to set it up costs $1,500 more and saves you 32 hours. So in that example,
                        hiring wins once an hour of your time is worth more than about $47.
                    </p>
                    <BlogAuthor postId="is-it-cheaper-to-build-your-own-website" published="2026-09-13" readTime="6 min read"
                        bio="Hassan builds websites, online stores and custom software at PandaCodeGen. We sell development services; this comparison includes situations where DIY is the better fit."
                        linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/" />
                      </div>
                      <div data-article-hero-screen>
                    <BlogCoverFigure id="is-it-cheaper-to-build-your-own-website" />
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-stone-500">Updated <time dateTime="2026-12-23">December 23, 2026</time> · Prices and sources checked on that date.</p>
                </div>
            </section>
            <section className="px-4 md:px-6 pb-20">
                <article className="max-w-3xl mx-auto bg-white rounded-2xl border border-stone-200 shadow-xs px-5 py-8 sm:px-8 md:px-12">

                    <BlogHeader id="options">Which option fits you?</BlogHeader>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Which option fits you?">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Your situation</th><th scope="col" className="p-4">Best place to start</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">You&apos;re testing an idea or have more time than money</th><td className="p-4 align-top">Build it yourself</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">You need a few pages and a contact form, and enjoy this kind of work</th><td className="p-4 align-top">Build it yourself</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">You like the builder but the site looks wrong or something won&apos;t connect</th><td className="p-4 align-top">Pay for that one job</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">You&apos;re busy with paying customers and need it live soon</th><td className="p-4 align-top">Hire someone</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">You need online bookings, customer logins or several connected systems</th><td className="p-4 align-top">Hire someone, or use a booking tool such as an online scheduling app</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">You sell a few products with ordinary shipping</th><td className="p-4 align-top">A store builder such as Shopify</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        These aren&apos;t opposites. Plenty of owners write the text, build the first version and then pay someone to finish it.
                    </BlogText>

                    <BlogHeader id="what-it-costs">What does it cost to build your own website?</BlogHeader>
                    <BlogText>
                        WordPress.com Personal costs $48 for the first year, and Wix Light costs $204 a year. Neither figure includes business email or paid extras. Checked on December 23, 2026:
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>WordPress.com Personal</strong> is <a href="https://wordpress.com/pricing/?currency=USD" target="_blank" rel="noopener noreferrer" className="text-cognac underline">$4 a month, paid yearly</a>. That&apos;s $48 for the first year, then it renews at $5 a month, or $60 a year. Hosting (where your site is kept online) is included, and so is a domain (your web address) for the first year.</li>
                        <li><strong>Wix Light</strong> is <a href="https://www.wix.com/blog/how-much-is-a-wix-website" target="_blank" rel="noopener noreferrer" className="text-cognac underline">$17 a month, paid yearly</a>, or $204 a year. It doesn&apos;t take payments. The cheapest Wix plan that does is Core, at $29 a month paid yearly, or $348 a year.</li>
                    </ul>
                    <BlogText>
                        Look at the renewal price (what you pay after the first-year discount) as well as the first bill. Then add what your site needs: the domain after year one, business email at your own address, a booking app, or the fee charged on each sale. If you choose WordPress on your own hosting, you pay for hosting and any paid designs and add-ons separately.
                    </BlogText>

                    <BlogHeader id="cost-example">A worked example: DIY or hiring</BlogHeader>
                    <BlogText>
                        Over three years, building it yourself comes to $3,040 in this example, counting your time, against $3,740 for hiring. Take a small site with an enquiry form. Both owners use the same builder, and one pays someone $1,500 to set it up. <strong>These are example numbers, not averages.</strong> The 40 hours for doing it yourself is our assumption, so replace it with your own.
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Both pay $20 a month for the builder (a rounded figure between Wix Light at $17 and Core at $29), $10 for extra tools and $20 a year for the domain.</li>
                        <li>Building it yourself takes 40 hours. Hiring takes 8 hours of your time for the brief, text and approvals.</li>
                        <li>Both spend an hour a month on updates. Your time is worth $25 an hour.</li>
                    </ul>
                    <div className="overflow-x-auto rounded-xl border border-stone-200 mb-6" tabIndex={0} role="region" aria-label="Illustrative website costs at one and three years">
                        <table className="w-full text-sm leading-relaxed tabular-nums">
                            <caption className="p-4 text-left font-semibold bg-stone-50">Example totals in US dollars, assuming prices stay the same</caption>
                            <thead><tr><th scope="col" className={cellClass}>Cost</th><th scope="col" className={cellClass}>DIY</th><th scope="col" className={cellClass}>Hired setup</th></tr></thead>
                            <tbody>
                                <tr><th scope="row" className={cellClass}>Year 1 cash spending</th><td className={cellClass}>$380</td><td className={cellClass}>$1,880</td></tr>
                                <tr><th scope="row" className={cellClass}>Year 1 owner time</th><td className={cellClass}>52 hours / $1,300</td><td className={cellClass}>20 hours / $500</td></tr>
                                <tr className="bg-stone-50 font-semibold"><th scope="row" className={cellClass}>Year 1 cash plus the value of your time</th><td className={cellClass}>$1,680</td><td className={cellClass}>$2,380</td></tr>
                                <tr><th scope="row" className={cellClass}>3-year cash spending</th><td className={cellClass}>$1,140</td><td className={cellClass}>$2,640</td></tr>
                                <tr><th scope="row" className={cellClass}>3-year owner time</th><td className={cellClass}>76 hours / $1,900</td><td className={cellClass}>44 hours / $1,100</td></tr>
                                <tr className="bg-stone-50 font-semibold"><th scope="row" className={cellClass}>3-year cash plus the value of your time</th><td className={cellClass}>$3,040</td><td className={cellClass}>$3,740</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Doing it yourself wins in this example, even after counting your time. Hiring saves 32 hours for $1,500, which is $46.88 an hour. That&apos;s the break-even point, where both cost the same: if an hour of your time is worth more than that, hiring costs you less overall. If the build takes you 80 hours instead of 40, the break-even falls to about $21.
                    </BlogText>
                    <BlogText>
                        Taxes, card fees and later <Link href="/blog/saas-price-increases-2026-tracker" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">software price rises</Link> aren&apos;t included.
                    </BlogText>

                    <BlogHeader id="four-things">What will it cost after launch?</BlogHeader>
                    <BlogText>
                        About $380 a year in the example above, for the plan, tools and domain, whoever builds it. Someone also has to look after:
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>The plan or hosting, and the domain.</strong> First-year discounts end.</li>
                        <li><strong>Connected tools,</strong> such as bookings, email and payments.</li>
                        <li><strong>Changes</strong> to prices, photos and pages.</li>
                        <li><strong>Repairs, backups and security.</strong> A builder&apos;s support team usually looks after the platform, not your page design.</li>
                    </ul>
                    <BlogText>
                        The <Link href="/blog/how-much-does-a-website-cost" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">website cost guide</Link> has a full first-year table, including custom sites.
                    </BlogText>

                    <BlogHeader id="build-it-yourself">When should you build it yourself?</BlogHeader>
                    <BlogText>
                        Build it yourself if a ready-made template covers what you need, you can write the text, and you have a few free weekends. In our view, having real customers isn&apos;t a reason to hire by itself. Being short of time is. A simple builder site that brings in enquiries is doing its job.
                    </BlogText>
                    <BlogText>
                        Before you launch, send a test enquiry and check that it reaches you. Then open every page on your phone. If you take payments, run a test order. Give every page its own title and short description, which Google can show in results, and find the setting that decides which search and AI programs may read the site.
                    </BlogText>

                    <BlogHeader id="stops-being-cheaper">When is it worth paying someone?</BlogHeader>
                    <BlogText>
                        Pay for help when you&apos;ve been &quot;nearly finished&quot; for a month, when visitors arrive but don&apos;t get in touch, or when something has to connect to your other systems. Buy the smallest job that solves it. A few hours of design or setup help can be enough. For scale, we charge from $500 for one landing page on a site you already have, and from $1,500 for a custom site of up to 7 pages, which takes 1 to 2 weeks.
                    </BlogText>
                    <BlogText>
                        If you&apos;re stuck halfway, keep your text and photos, and the domain if it&apos;s in your name. The design usually has to be rebuilt when you leave a builder. If you already have a site, compare fixing it with replacing it. Our <Link href="/blog/website-redesign-cost" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">redesign cost guide</Link> helps with that.
                    </BlogText>

                    <BlogHeader id="builders">Do AI website builders make it cheaper?</BlogHeader>
                    <BlogText>
                        They can cut the time it takes to get a first version. You still have to check the text, test the forms and fix what&apos;s wrong, and some charge each time you use a feature. Our <Link href="/blog/ai-built-website-checklist" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">AI-built website checklist</Link> covers what to test before launch.
                    </BlogText>

                    <BlogHeader id="compare-quotes">If you do hire, what should the quote say?</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>The pages, features and number of revision rounds (changes after the first design).</li>
                        <li>Who writes the text and adds the photos.</li>
                        <li>What you&apos;ll pay each month after launch, and to whom.</li>
                        <li>Who fixes faults, and for how long.</li>
                        <li>Which accounts, files and rights are yours at the end. <Link href="/blog/do-you-own-your-website" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Do you own your website?</Link> explains what to ask.</li>
                    </ul>
                    <BlogText>
                        The $1,500 in our example is a one-time fee for setting up your site on a builder. For a custom site of up to 7 pages, our price also starts at $1,500, paid 30% to start and 70% on delivery. You pay for hosting in an account in your own name. If you take our Website Care &amp; SEO Plan, from $500 a month, hosting is included, and the site can move to your own account later. Our <Link href="/pricing" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">prices</Link> list each size, and <Link href="/work" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">our work</Link> shows finished sites.
                    </BlogText>

                    <span id="faq" />
                    <BlogFaq faqs={postFAQs} />
                    <section id="summary" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-6">
                        <h2 className="text-2xl text-charcoal font-bold mb-3">Deciding whether to DIY or get help?</h2>
                        <p className="text-stone-700 leading-relaxed mb-5">Tell us what the site must do, your budget, what you want to handle yourself and your current web address if you have one. A founder will reply and say if doing it yourself makes more sense. Any paid work gets a fixed price in writing before it starts.</p>
                        <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-charcoal text-white font-bold rounded-full text-sm hover:bg-cognac transition-colors">
                            Ask a founder about your site <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </Link>
                    </section>
                    <p className="text-sm text-stone-500 leading-relaxed">Prices checked December 23, 2026. The cost example is ours, and the sources are linked beside each price. <Link href="/editorial-policy" className={linkClass}>How we publish and correct information</Link>.</p>
                    <div className="mt-12 pt-8 border-t border-stone-200"><TopicUpLink postId={postId} /></div>
                    <RelatedPosts currentPostId={postId} />
                </article>
            </section>
        </main>
    );
}
