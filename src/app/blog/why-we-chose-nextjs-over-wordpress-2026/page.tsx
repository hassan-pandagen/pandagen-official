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

const postId = "why-we-chose-nextjs-over-wordpress-2026";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "Why We Choose Next.js for Some WordPress Migrations in 2026";
const description =
    "Our requirements-led reason for choosing Next.js on selected WordPress migrations, including performance, editing, security, cost, ownership and SEO tradeoffs.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "Next.js vs WordPress 2026",
        "why migrate WordPress to Next.js",
        "WordPress Next.js migration",
        "Next.js website agency",
        "SEO safe WordPress migration",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-03-04",
        modifiedTime: "2026-12-23",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/why-we-chose-nextjs-over-wordpress-2026")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "Next.js: how pages are built", url: "https://nextjs.org/docs/app/getting-started/server-and-client-components" },
    { name: "Next.js: how pages are stored for speed", url: "https://nextjs.org/docs/app/getting-started/caching" },
    { name: "WordPress: making a site harder to break into", url: "https://developer.wordpress.org/advanced-administration/security/hardening/" },
    { name: "WordPress plugins", url: "https://wordpress.org/documentation/article/manage-plugins/" },
    { name: "WordPress performance", url: "https://make.wordpress.org/performance/handbook/measuring-performance/" },
    { name: "Google: JavaScript SEO basics", url: "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics" },
    { name: "Vercel pricing", url: "https://vercel.com/pricing" },
    { name: "Sanity Visual Editing", url: "https://www.sanity.io/docs/visual-editing" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            image: ogImageUrlForPath("/blog/why-we-chose-nextjs-over-wordpress-2026"),
            description,
            datePublished: "2026-03-04",
            dateModified: "2026-12-23",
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
            articleSection: "Platform strategy",
            inLanguage: "en-US",
            about: [
                { "@type": "Thing", name: "WordPress", sameAs: ["https://en.wikipedia.org/wiki/WordPress"] },
                { "@type": "Thing", name: "Content management system", sameAs: ["https://en.wikipedia.org/wiki/Content_management_system"] },
                { "@type": "Thing", name: "Website migration", sameAs: ["https://en.wikipedia.org/wiki/Data_migration"] },
            ],
            timeRequired: "PT7M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: sources.map((source) => ({ "@type": "CreativeWork", ...source })),
        },
        {
            "@type": "WebPage",
            name: title,
            "@id": "https://www.pandacodegen.com/blog/why-we-chose-nextjs-over-wordpress-2026#webpage",
            url: "https://www.pandacodegen.com/blog/why-we-chose-nextjs-over-wordpress-2026",
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            breadcrumb: { "@id": "https://www.pandacodegen.com/blog/why-we-chose-nextjs-over-wordpress-2026#breadcrumb" },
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

export default function WhyWeChooseNextJsPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/why-we-chose-nextjs-over-wordpress-2026#breadcrumb"} items={postCrumbs(postId, "Why we choose Next.js")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Platform strategy</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Why We Choose Next.js <span className="italic text-cognac">for Some WordPress Migrations</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            We choose Next.js when a site has to do something WordPress and its plugins struggle with, or
                            when it still breaks after a proper repair. We suggest staying on WordPress when your team likes the editor
                            and the site does its job. WordPress is a ready-made system for managing a website. Next.js is a toolkit developers use to build a custom site, usually with a separate editing screen (a headless CMS) where you change the text and photos. Moving means bringing your pages, posts and images to the new site.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Checked December 23, 2026. We build on both, so either answer can be right for you.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="why-we-chose-nextjs-over-wordpress-2026" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="why-we-chose-nextjs-over-wordpress-2026" published="2026-03-04" readTime="7 min read" />


                    <BlogHeader id="compare">WordPress or Next.js: side by side</BlogHeader>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: WordPress or Next.js: side by side">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><td className="p-4"></td><th scope="col" className="p-4">WordPress</th><th scope="col" className="p-4">Next.js with an editor</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Editing pages</th><td className="p-4 align-top">Familiar, with layouts you can change yourself</td><td className="p-4 align-top">You change text and photos in fixed boxes. New layouts may need a developer</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Adding a feature</th><td className="p-4 align-top">Install a plugin (an add-on for WordPress), often the same day</td><td className="p-4 align-top">A developer builds or connects it</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Speed</th><td className="p-4 align-top">Depends on theme, plugins and hosting</td><td className="p-4 align-top">Depends on how well it&apos;s built. The developer chooses what each page loads</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Updates</th><td className="p-4 align-top">WordPress, theme and plugins, often every month</td><td className="p-4 align-top">Next.js and the software pieces the site is built from, updated by a developer</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Security</th><td className="p-4 align-top">More plugins mean more to keep patched</td><td className="p-4 align-top">No plugins on the site, but logins, code and hosting still need protecting</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Finding help</th><td className="p-4 align-top">Easy. Many people know it</td><td className="p-4 align-top">You need someone who knows Next.js</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Can search and AI tools read it?</th><td className="p-4 align-top">Usually, because the text is sent with the page. Check anything a plugin loads later</td><td className="p-4 align-top">Yes, if the developer sends the text with the page and doesn&apos;t load it afterwards</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Cost</th><td className="p-4 align-top">Lower to start. Plugins and upkeep add up</td><td className="p-4 align-top">More to build. Then hosting, the editing tool if you outgrow its free plan, and a developer&apos;s time</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Neither one is automatically faster, safer or better for Google. The <Link href="/blog/wordpress-vs-nextjs" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">full WordPress and Next.js comparison</Link> goes through each row. To check whether search and AI tools can read a page, open one page of each type, choose &quot;View page source&quot; and search for a sentence you can see on the page.
                    </BlogText>
                    <BlogText>
                        <strong>Price and time if we build it:</strong> our websites start at $1,500, whichever you choose. Up to 7 pages costs $1,500 and takes 1 to 2 weeks, 8 to 20 pages costs $3,500 and takes 2 to 4, and larger sites cost $5,000 or more and take 3 to 6.
                    </BlogText>

                    <BlogHeader>How to decide this week</BlogHeader>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Write down the three things your site does badly.</li>
                        <li>Ask a WordPress developer whether each can be fixed, and for how much.</li>
                        <li>If two or more can&apos;t, ask for a rebuild quote with the same list.</li>
                        <li>Compare the total over three years, including upkeep.</li>
                    </ol>
                    <BlogText>
                        You should end up with two prices for the same problems, which is a far better basis than a debate about platforms. The code, design files and accounts we make for you are yours once you&apos;ve paid in full. <Link href="/blog/do-you-own-your-website" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Our ownership guide</Link> explains what to ask other developers.
                    </BlogText>

                    <BlogHeader id="when-wordpress-fits">Stay on WordPress if</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Your team publishes often and knows the editor.</li>
                        <li>Someone reliable already handles updates and backups.</li>
                        <li>The site is fast enough, or a repair would make it so. Start with <Link href="/blog/how-to-fix-slow-wordpress" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">how to fix a slow WordPress site</Link>.</li>
                        <li>The plugins you use do exactly what you need.</li>
                        <li>You need a fix this month, not a project.</li>
                    </ul>
                    <BlogText>
                        We build and repair WordPress sites too, so this isn&apos;t a consolation prize. In our judgment, one or two of these is often reason enough to stay.
                    </BlogText>

                    <BlogHeader id="when-nextjs-fits">Consider Next.js if</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>You need bookings, quotes, accounts or tools that no plugin handles well.</li>
                        <li>Updates keep breaking the site, even after someone has cleaned it up.</li>
                        <li>You run several sites or apps from the same content.</li>
                        <li>Speed matters to your ads or sales, and the theme and plugins can&apos;t be trimmed any further.</li>
                        <li>You have a developer to look after it, or a plan that covers it. Our Website Care &amp; SEO Plan starts at $500 a month and includes hosting, updates and fixes.</li>
                    </ul>
                    <BlogText>
                        We&apos;d put the last point first. A custom site without someone to maintain it becomes a problem later.
                    </BlogText>

                    <BlogHeader id="trade-offs">What we gave up by leaving WordPress</BlogHeader>
                    <BlogText>
                        With Next.js we can choose what each page loads, so a visitor needn&apos;t download code for features that page doesn&apos;t use. It cost us some things too:
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>Quick plugins.</strong> In our experience, a feature that took ten minutes to install can take a day to build.</li>
                        <li><strong>Layout freedom for editors.</strong> Clients change text, photos and prices easily, but a new kind of section is usually our job.</li>
                        <li><strong>A large pool of helpers.</strong> Fewer people can step in at short notice, so clear handover notes matter more.</li>
                    </ul>
                    <BlogText>
                        For the sites we rebuild, we think that&apos;s a fair trade. For a blog or a simple company site, it often isn&apos;t.
                    </BlogText>
                    <BlogText>
                        If you later leave us, you aren&apos;t starting again. The code, design files and accounts are yours once you&apos;ve paid in full, and a developer who knows Next.js should be able to take over. If the site runs on our hosting under the care plan, it can move to your own account.
                    </BlogText>

                    <BlogHeader id="security">Is Next.js more secure?</BlogHeader>
                    <BlogText>
                        Partly. A Next.js site has no WordPress plugins to patch, but the editing screen, the place the code is stored and the hosting account still need strong passwords, two-step sign-in (a code from your phone) and regular updates. Ask any developer who applies the updates and how quickly. Our <Link href="/blog/wordpress-plugin-security-2026" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">WordPress plugin security report</Link> shows why speed matters.
                    </BlogText>

                    <BlogHeader id="hosting">What does each cost over time?</BlogHeader>
                    <BlogText>
                        A small Next.js site we build usually runs on Vercel Pro (its hosting, where the site is kept online) at about $20 a month in the client&apos;s own account, plus the domain and any developer time. For WordPress, count hosting, paid plugins, updates and repairs. The <Link href="/blog/wordpress-vs-custom-code-real-cost-3-years" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">three-year cost comparison</Link> puts both side by side.
                    </BlogText>
                    <BlogText>
                        The <Link href="/pricing" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">pricing page</Link> has our prices, and <Link href="/blog/wordpress-migration-cost" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">WordPress migration cost</Link> covers moving an existing site.
                    </BlogText>

                    <BlogHeader id="first-party-example">What a real move looked like</BlogHeader>
                    <BlogText>
                        MyCustomPatches, an independent client, moved from WordPress to Next.js in about 22 days. The job had 13 page layouts, quote forms and a way for customers to upload artwork. The old site stayed live while the new one was tested. A larger site or slower feedback would take longer. The <Link href="/work/mycustompatches" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">project page</Link> shows what we built.
                    </BlogText>

                    <BlogHeader id="seo">Will you lose Google rankings if you switch?</BlogHeader>
                    <BlogText>
                        Possibly, and no one can promise otherwise. Keep page addresses the same or redirect each old one (forward it to its new page), bring the useful content across, and watch Search Console page by page for several weeks. <Link href="/blog/will-migrating-hurt-my-seo" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Will migrating hurt my SEO?</Link> explains each step, and <Link href="/blog/how-to-migrate-wordpress-to-nextjs" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">how to migrate WordPress to Next.js</Link> is the technical version. If you&apos;d like us to do it, see our <Link href="/services/wordpress-migration" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">WordPress to Next.js migration service</Link>.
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
                        <h2 className="mb-3 font-serif text-3xl">Not sure which way to go?</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            Send your web address and the three things your site does badly. A founder will tell you whether we&apos;d repair WordPress or rebuild, why, and what each would cost.
                        </p>
                        <QuoteModalButton cta="why_nextjs_wordpress_fit_audit" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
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
