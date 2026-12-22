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

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = dynamicImport(() => import("@/components/ui/CalModalButton"));

const postId = "do-you-own-your-website";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = "https://www.pandacodegen.com/blog/do-you-own-your-website";
const title = "Do You Own Your Website? A Contract and Control Checklist";
const description =
    "Owning your website means more than the code: check copyright, licenses, domain, hosting, repository, accounts, data, access and handover terms.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: "/blog/do-you-own-your-website" },
    keywords: [
        "do I own my website",
        "who owns my website",
        "website source code ownership",
        "website copyright transfer",
        "domain and hosting ownership",
        "website handover checklist",
        "does my developer own my website",
        "developer holding website hostage",
        "what happens if my web developer disappears",
        "website source code transfer contract",
    ],
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-06-03",
        modifiedTime: "2026-12-22",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/do-you-own-your-website")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            description,
            image: ogImageUrlForPath("/blog/do-you-own-your-website"),
            datePublished: "2026-06-03",
            dateModified: "2026-12-22",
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
            articleSection: "Guide",
            inLanguage: "en-US",
            wordCount: 1350,
            timeRequired: "PT7M",
            about: [
                { "@type": "Thing", name: "Copyright", sameAs: ["https://en.wikipedia.org/wiki/Copyright"] },
                { "@type": "Thing", name: "Work for hire", sameAs: ["https://en.wikipedia.org/wiki/Work_for_hire"] },
                { "@type": "Thing", name: "Domain name", sameAs: ["https://en.wikipedia.org/wiki/Domain_name"] },
                { "@type": "Thing", name: "Website ownership" },
            ],
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: [
                {
                    "@type": "CreativeWork",
                    name: "U.S. Copyright Office: Copyright Basics, Circular 1",
                    url: "https://www.copyright.gov/circs/circ01.pdf",
                },
                {
                    "@type": "CreativeWork",
                    name: "U.S. Copyright Office: Works Made for Hire, Circular 30",
                    url: "https://www.copyright.gov/circs/circ30.pdf",
                },
                {
                    "@type": "CreativeWork",
                    name: "17 U.S.C. 101: Definitions, including work made for hire",
                    url: "https://www.law.cornell.edu/uscode/text/17/101",
                },
                {
                    "@type": "CreativeWork",
                    name: "17 U.S.C. 204: Execution of transfers of copyright ownership",
                    url: "https://www.law.cornell.edu/uscode/text/17/204",
                },
            ],
        },
        {
            "@type": "WebPage",
            "@id": `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            datePublished: "2026-06-03",
            dateModified: "2026-12-22",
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

const sourceLinkClass = "font-medium text-cognac underline underline-offset-4 hover:text-charcoal";

export default function DoYouOwnYourWebsitePage() {
    return (
        <>
            <main className="min-h-screen overflow-x-hidden bg-paper pb-10 pt-16 text-charcoal md:pb-20 md:pt-32">
                <article className="mx-auto max-w-3xl rounded-2xl border border-stone-200 bg-white px-8 py-10 shadow-xs md:px-14">
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
                    />

                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "Do You Own Your Website?")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Ownership and handover</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Do You Own Your Website? <span className="italic text-cognac">Check the Contract and the Controls</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            Not always. You normally own the text, photos and logo you supplied. Paying a developer
                            doesn&apos;t automatically give you the copyright in the code they wrote, because in the US that
                            generally takes a signed written transfer. Your domain and hosting are controlled by whoever is
                            named on the account, whoever paid. The table below is a first check you can do yourself.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Checked December 22, 2026. This is general US information, not legal advice. Ask a lawyer about your own contract.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="do-you-own-your-website" />
                      </div>
                    </header>

                    <BlogAuthor
                        name="Hassan Jamal"
                        role="Co-founder and Lead Engineer"
                        postId="do-you-own-your-website" published="2026-06-03"
                        readTime="7 min read"
                        bio="Hassan leads PandaCodeGen's engineering handover, account-control, and migration planning work."
                        linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/"
                    />


                    <BlogHeader id="check">Check what you own today</BlogHeader>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">What</th><th scope="col" className="p-4">How to check</th><th scope="col" className="p-4">You&apos;re in control if</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Domain</th><td className="p-4 align-top">Sign in to the company where it&apos;s registered</td><td className="p-4 align-top">Your business is the registrant (the name it&apos;s registered under) and the recovery email is yours</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Hosting</th><td className="p-4 align-top">Look at who gets the bill and who can sign in</td><td className="p-4 align-top">The account is yours, or you can have the site moved to one that is</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Website code</th><td className="p-4 align-top">Look for a repository (the place code is stored, such as GitHub) or a full copy of the files</td><td className="p-4 align-top">You have the files and another developer can run them</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Code copyright</th><td className="p-4 align-top">Search your contract for &quot;assign&quot; or &quot;assignment&quot;</td><td className="p-4 align-top">There&apos;s a signed clause transferring it to you</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Text and photos</th><td className="p-4 align-top">Check who made them, and any stock licences</td><td className="p-4 align-top">You supplied them, or the rights were transferred</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Analytics, email, payments</th><td className="p-4 align-top">Check the user list in each account</td><td className="p-4 align-top">You&apos;re the owner and can remove anyone else</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        If any answer is &quot;I don&apos;t know&quot;, ask your developer now, while everyone is on good terms.
                    </BlogText>

                    <BlogHeader id="work-for-hire">Do I own my website code?</BlogHeader>
                    <BlogText>
                        It depends on what you signed. If an employee wrote the code as part of their job, the employer normally owns it. If you hired a freelancer or an agency, don&apos;t assume it&apos;s yours just because you paid the invoice.
                    </BlogText>
                    <BlogText>
                        Many contracts say the website is a &quot;work made for hire&quot;. For outside contractors that phrase only works when the work also fits one of the categories listed in <a href="https://www.law.cornell.edu/uscode/text/17/101" target="_blank" rel="noopener noreferrer" className="text-cognac underline">US copyright law</a>, and website code isn&apos;t named there. Some code may still qualify, which is why it&apos;s a question for a lawyer.
                    </BlogText>
                    <BlogText>
                        The safer word to look for is <strong>assignment</strong>. An assignment is a signed statement that transfers the copyright to you. <a href="https://www.law.cornell.edu/uscode/text/17/204" target="_blank" rel="noopener noreferrer" className="text-cognac underline">The law</a> requires a transfer to be in writing and signed by the owner of the rights. A <strong>licence</strong> is different: it lets you use the code while someone else still owns it.
                    </BlogText>

                    <BlogHeader id="silent">What if your contract says nothing?</BlogHeader>
                    <BlogText>
                        Don&apos;t assume the code is yours. Without a signed written transfer, the developer may still hold the copyright. Do this:
                    </BlogText>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Ask your developer in writing which files, accounts and rights are yours.</li>
                        <li>Ask them to sign a short assignment for the custom work, and to list anything they&apos;re keeping.</li>
                        <li>Have a lawyer read it if the site matters to your income.</li>
                        <li>If they refuse or don&apos;t answer, keep every message and invoice and show them to a lawyer. Meanwhile, get the domain and hosting accounts into your name.</li>
                    </ol>
                    <BlogText>
                        If your developer has disappeared, start with the domain. Contact the registrar with proof that the business is yours, then the hosting company. Save a copy of every public page and download any exports you can reach.
                    </BlogText>

                    <BlogHeader>What a developer can fairly keep</BlogHeader>
                    <BlogText>
                        No agency writes everything from scratch. Most sites also include:
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>The agency&apos;s own reusable tools,</strong> which they use for other clients.</li>
                        <li><strong>Open-source software,</strong> which has its own licence.</li>
                        <li><strong>Fonts, stock photos and plugins,</strong> which you may only have the right to use.</li>
                    </ul>
                    <BlogText>
                        That&apos;s normal, as long as the contract gives you the right to keep running, changing and moving your site with those parts in it. Ask for that in one sentence.
                    </BlogText>
                    <BlogText>
                        Our own terms work like this: you keep your content, data, brand and accounts. After full payment, the custom work we made for you transfers to you. We keep our reusable tools and older code, and third-party parts keep their licences.
                    </BlogText>

                    <BlogHeader id="builders">Do you own a site made with Wix, Squarespace or Webflow?</BlogHeader>
                    <BlogText>
                        You own your content, but not the system that displays it. The question that matters is what you can take away. Some builders let you export text or products, but that isn&apos;t the same as moving a working site to another host. We compared the rules in <Link href="/blog/website-portability" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">what eight platforms let you export</Link>.
                    </BlogText>
                    <BlogText>
                        We don&apos;t think that makes a subscription a bad deal. Just know that leaving usually means rebuilding, and include that in the price when you compare. <Link href="/blog/website-migration-cost-2026" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Our website migration cost guide</Link> shows what a move involves.
                    </BlogText>

                    <BlogHeader id="accounts">How to set up accounts so you stay in control</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Register the domain in your business name, with an email address you&apos;ll still have in five years.</li>
                        <li>Give your developer their own login. Don&apos;t share your password.</li>
                        <li>Turn on two-step sign-in, and keep the recovery codes (the backup codes for a lost phone) yourself.</li>
                        <li>Make sure you can see the renewal dates and the bills.</li>
                        <li>When the work ends, remove their access and check the site still runs.</li>
                    </ul>
                    <BlogText>
                        Getting the code isn&apos;t enough by itself. Ask for the setup instructions and a list of the services it needs. A useful test is whether another developer could make a small change from what you&apos;ve been given.
                    </BlogText>

                    <BlogHeader id="contract">What to put in the contract</BlogHeader>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Which files and designs are yours, and when the rights transfer.</li>
                        <li>What the developer keeps, and your right to go on using it.</li>
                        <li>Who the account holder is for each of these: domain, hosting, code, email, analytics and payments.</li>
                        <li>What you receive at the end, including logins and instructions.</li>
                        <li>What happens if either side stops halfway, including refunds and unfinished work.</li>
                    </ol>
                    <BlogText>
                        <strong>If you ask only one question before you sign,</strong> ask this: &quot;Which files, accounts and rights will be ours, from what date, and will that be in the contract?&quot; A good provider answers plainly.
                    </BlogText>
                    <BlogText>
                        For the wider hiring checks, see <Link href="/blog/website-developer-agency" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">how to choose a web development agency</Link> and <Link href="/blog/cheap-web-developer" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">what a low quote can leave out</Link>. Our <Link href="/services/custom-engineering" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">custom work page</Link> and <Link href="/pricing" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">prices</Link> show how we handle handover.
                    </BlogText>

                    <BlogHeader>Primary legal references</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 text-stone-700">
                        <li><a href="https://www.copyright.gov/circs/circ01.pdf" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>U.S. Copyright Office Circular 1: Copyright Basics</a></li>
                        <li><a href="https://www.copyright.gov/circs/circ30.pdf" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>U.S. Copyright Office Circular 30: Works Made for Hire</a></li>
                        <li><a href="https://www.law.cornell.edu/uscode/text/17/101" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>17 U.S.C. 101: definitions, including work made for hire</a></li>
                        <li><a href="https://www.law.cornell.edu/uscode/text/17/204" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>17 U.S.C. 204: execution of copyright transfers</a></li>
                    </ul>
                    <BlogText>
                        This guide is general information for a U.S.-first audience. Copyright, contract, employment,
                        consumer, data, domain, and other legal questions can change with your state or country and the facts.
                        Use qualified legal counsel for the actual agreement.
                    </BlogText>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <CheckCircle2 className="mb-5 h-11 w-11 text-cognac" />
                        <h2 className="mb-3 font-serif text-3xl">Book a call with the founders</h2>
                        <p className="mb-6 leading-relaxed text-stone-300">
                            We&apos;ll go through your domain, hosting, code and contract with you, and write down what you control and what to ask for.
                        </p>
                        <CalModalButton className="inline-flex items-center gap-2 rounded-full bg-cognac px-6 py-3 font-semibold text-white hover:bg-cognac/90">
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
