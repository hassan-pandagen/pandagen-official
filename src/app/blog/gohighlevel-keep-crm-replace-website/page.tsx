import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { datasetSchemas } from "@/data/datasets";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CheckCircle2, Workflow } from "@/components/ui/EditorialIcons";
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

const postId = "gohighlevel-keep-crm-replace-website";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = "https://www.pandacodegen.com/blog/gohighlevel-keep-crm-replace-website";
// 30 Nov 2026: checkpoint pass. Google crawled this and chose not to index it. Duplicated
// paragraphs cut, answer-first openers, lead-source (UTM) step added, year out of the title.
const title = "Keep GoHighLevel as Your CRM and Replace Only the Website";
const description =
    "Keep GoHighLevel for contacts, workflows and calendars while replacing your website. See how we tested form submissions and when to keep the built-in site.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: "/blog/gohighlevel-keep-crm-replace-website" },
    keywords: [
        "keep GoHighLevel CRM replace website",
        "GoHighLevel Next.js integration",
        "HighLevel API website",
        "GoHighLevel hybrid website",
        "GoHighLevel webhook integration",
        "GoHighLevel headless website",
        "replace GoHighLevel website builder",
        "GoHighLevel custom frontend",
    ],
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-05-04",
        modifiedTime: "2026-12-23",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/gohighlevel-keep-crm-replace-website")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "HighLevel API introduction", url: "https://marketplace.gohighlevel.com/docs/intro/index.html" },
    { name: "HighLevel authentication", url: "https://marketplace.gohighlevel.com/docs/Authorization/OAuth2.0/" },
    { name: "HighLevel webhook integration guide", url: "https://marketplace.gohighlevel.com/docs/webhook/WebhookIntegrationGuide/" },
    { name: "HighLevel website builder overview", url: "https://help.gohighlevel.com/support/solutions/articles/155000001633" },
    { name: "HighLevel API rate limits", url: "https://marketplace.gohighlevel.com/docs/other/rate-limits" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        ...datasetSchemas("gohighlevel-keep-crm-replace-website"),
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            description,
            datePublished: "2026-05-04",
            dateModified: "2026-12-23",
            image: ogImageUrlForPath(`/blog/${postId}`),
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                knowsAbout: ["GoHighLevel", "HighLevel API", "CRM integration", "Landing page performance", "Next.js"],
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "GoHighLevel",
            inLanguage: "en-US",
            wordCount: 1800,
            timeRequired: "PT8M",
            about: [
                { "@type": "Thing", name: "GoHighLevel" },
                { "@type": "Thing", name: "Customer relationship management", sameAs: ["https://en.wikipedia.org/wiki/Customer_relationship_management"] },
                { "@type": "Thing", name: "Next.js", sameAs: ["https://nextjs.org"] },
                { "@type": "Thing", name: "Webhook", sameAs: ["https://en.wikipedia.org/wiki/Webhook"] },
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
            datePublished: "2026-05-04",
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

const sourceLinkClass = "font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac";

export default function KeepHighLevelReplaceWebsiteGuide() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "Keep HighLevel, replace website")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">GoHighLevel migration</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Keep Your GoHighLevel CRM. <span className="italic text-cognac">Replace Just the Website.</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            Yes, you can keep GoHighLevel (also called HighLevel) as your CRM, the system that stores your contacts and deals, and replace only the website. Your workflows, calendars and pipeline stay where they are too. The new site sends each lead into HighLevel, and
                            in our tests that usually took seconds. It&apos;s worth doing when the current site costs you
                            leads and someone will look after the connection.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            HighLevel&apos;s developer pages read on December 23, 2026. Our tests ran on December 8, 2026.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="gohighlevel-keep-crm-replace-website" />
                      </div>
                    </header>

                    <BlogAuthor
                        name="Hassan Jamal"
                        role="Co-founder and Lead Engineer"
                        postId="gohighlevel-keep-crm-replace-website" published="2026-05-04"
                        readTime="8 min read"
                        linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/"
                        bio="Hassan builds websites that send leads into HighLevel and other CRMs."
                    />

                    <BlogHeader id="what-moves">What stays in GoHighLevel and what moves</BlogHeader>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: What stays in GoHighLevel and what moves">
                        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className="p-4">Stays in HighLevel</th><th scope="col" className="p-4">Moves to the new site</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="p-4 align-top font-bold">Contacts, deals and pipelines</th><td className="p-4 align-top">Home, service and location pages</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Workflows, emails and texts</th><td className="p-4 align-top">Blog and case studies</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Calendars and reminders</th><td className="p-4 align-top">The forms people fill in</td></tr>
                                <tr><th scope="row" className="p-4 align-top font-bold">Review requests and conversations</th><td className="p-4 align-top">The booking page, which still books into HighLevel</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        Your team keeps working in HighLevel. The new site can be built in WordPress, Webflow or Next.js, and each can send leads to HighLevel. Workflows that start on HighLevel&apos;s own form need <a href="#lead-path" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">a new trigger</a>, and it helps to know <a href="#what-breaks" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">what can break after launch</a>.
                    </BlogText>

                    <BlogHeader id="worth-it">Is it worth replacing the website?</BlogHeader>
                    <BlogText>
                        Yes, if the site costs you customers and the cheaper speed fixes haven&apos;t worked. If most of your work comes from referrals, probably not.
                    </BlogText>
                    <BlogText>
                        <strong>Keep HighLevel&apos;s own site if</strong> most work comes from referrals, the account is new, or nobody will look after a connection. First try <Link href="/blog/gohighlevel-website-speed" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">the speed fixes inside HighLevel</Link>. They&apos;re cheaper than a new site.
                    </BlogText>
                    <BlogText>
                        <strong>Replace it if</strong> you&apos;ve tried those fixes and one of these is true:
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Google search brings you customers, and your pages are slow or hard to control.</li>
                        <li>You pay for ads that land on those pages.</li>
                        <li>You need many location or service pages.</li>
                        <li>The design you want can&apos;t be built in HighLevel&apos;s editor.</li>
                    </ul>
                    <BlogText>
                        If you run an agency, <Link href="/blog/best-website-builder-for-gohighlevel-agencies" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">compare the builders side by side</Link>.
                    </BlogText>

                    <BlogHeader id="lead-path">How does a form on the new site reach HighLevel?</BlogHeader>
                    <BlogText>
                        Your website&apos;s server sends each lead to HighLevel, and HighLevel then creates or updates the contact and starts your workflow. It takes four steps:
                    </BlogText>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Someone fills in the form on your new site.</li>
                        <li>A small program behind your website checks the details and blocks spam.</li>
                        <li>The server sends the lead to HighLevel using a private access token, which works like a password for the connection.</li>
                        <li>HighLevel creates or updates the contact, and your workflow starts.</li>
                    </ol>
                    <BlogText>
                        The access token stays on the server. If it&apos;s in the page&apos;s code, anyone can copy it. HighLevel calls it a Private Integration Token. Create it in your own HighLevel account, and give it only the access the site needs. HighLevel says the version its old API keys belong to <a href="https://marketplace.gohighlevel.com/docs/Authorization/PrivateIntegrationsToken" target="_blank" rel="noopener noreferrer" className="text-cognac underline">has reached end of life</a>, so ignore tutorials that ask for one.
                    </BlogText>
                    <BlogText>
                        Also send the page address and the ad campaign with each lead. Then HighLevel can still show where it came from.
                    </BlogText>
                    <BlogText>
                        <strong>Test every workflow before launch.</strong> A workflow only starts if its trigger (the event that sets it off) still happens. If yours starts on &quot;form submitted&quot; in HighLevel&apos;s own form, a contact created by the new site won&apos;t start it. Change the trigger, or you&apos;ll lose follow-ups without noticing.
                    </BlogText>
                    <h3 id="php" className="mt-8 mb-3 text-xl font-bold text-charcoal">Can you connect with PHP or WordPress?</h3>
                    <BlogText>
                        Yes. HighLevel has an <a href="https://marketplace.gohighlevel.com/docs/sdk/php/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">official PHP library</a>, so a WordPress or other PHP site can send leads from its own server. We compare the two in <Link href="/blog/gohighlevel-vs-wordpress" className="text-cognac underline">GoHighLevel vs WordPress</Link>. If you don&apos;t have a developer, you can embed HighLevel&apos;s form, which means pasting a piece of code that shows it inside your page, but you get less control over speed and design.
                    </BlogText>

                    <BlogHeader id="handoff-test">How fast does a lead reach HighLevel? We tested it</BlogHeader>
                    <BlogText>
                        Usually within seconds. On 8 December 2026 we sent test leads into our own HighLevel trial account, the way a website would. HighLevel saved a typical lead in 0.73 seconds, and the workflow created the deal in 6.8 seconds. Two of the 60-run tests each had one run that took about two minutes.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: How fast does a lead reach HighLevel? We tested it">
                        <table className="w-full min-w-[820px] border-collapse text-left text-sm">
                            <caption className="caption-bottom p-3 text-left text-xs text-stone-500">
                                Our HighLevel trial account, 8 December 2026. Timings run from the moment our server sent the request.
                            </caption>
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Test</th><th className="p-4">Runs</th><th className="p-4">Result</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">Lead saved through a direct connection (the API)</th><td className="p-4">60</td><td className="p-4">Median 0.73 s, slowest 2.0 s</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Workflow adds a tag</th><td className="p-4">60</td><td className="p-4">Median 2.8 s, slowest 8.3 s</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Workflow updates a contact field</th><td className="p-4">60</td><td className="p-4">Median 4.2 s; one run took 115 s</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Workflow creates the deal (HighLevel calls it an opportunity)</th><td className="p-4">60</td><td className="p-4">Median 6.8 s; one run took 119 s</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">A second workflow, triggered by the first</th><td className="p-4">60</td><td className="p-4">Median 4.4 s, slowest 19 s</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">50 leads sent at once, in two waves of 25</th><td className="p-4">50</td><td className="p-4">Workflow finished in a median 3.9 s in both waves, slowest 8.5 s</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Same email sent twice, 5 seconds apart</th><td className="p-4">60</td><td className="p-4">One contact and one opportunity every time; the first name from the second submission replaced the first one (the only field we changed)</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Same phone number, different email</th><td className="p-4">60</td><td className="p-4">Merged into one contact every time</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Two identical submissions at the same moment</th><td className="p-4">60</td><td className="p-4">One contact and one opportunity every time; in 2 runs the opportunity took longer than our 15-second check to appear</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Accents, emoji, other scripts and a 2,000-character note</th><td className="p-4">60</td><td className="p-4">Every value read back exactly as sent</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Invalid email, or no email and no phone</th><td className="p-4">10</td><td className="p-4">Rejected every time (errors 422 and 400); a 300-character first name was accepted in full</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Workflow wait step of 5 minutes</th><td className="p-4">59 of 60</td><td className="p-4">Median 303 s, never early, latest 347 s (one call was lost while we restarted our test server)</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Workflow wait step of 1 hour</th><td className="p-4">60</td><td className="p-4">Median 3,603 s, never early, latest 3,606 s</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Workflow message (a webhook) sent to a system that refused it</th><td className="p-4">10</td><td className="p-4">5 attempts, at about 0 s, 5, 15, 30 and 50 minutes, then no more</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Two bookings for the same calendar slot at the same moment</th><td className="p-4">60 pairs</td><td className="p-4">Exactly one accepted every time (one confirmation webhook was lost in the same restart)</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        What this means for your site:
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>Show the thank-you message as soon as HighLevel has the lead.</strong> Don&apos;t wait for the follow-up emails to send.</li>
                        <li><strong>Double clicks were safe in our test.</strong> Two identical forms made one contact and one deal.</li>
                        <li><strong>A second form with the same email replaces the first name.</strong> We didn&apos;t test other fields.</li>
                    </ul>
                    <BlogText>
                        This was one trial account on one day, with no emails or texts. Our <Link href="/resources/highlevel-handoff-tests.csv" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">results are in a CSV</Link>, with <a href="https://github.com/hassan-pandagen/pandagen-official/tree/main/docs/research/datasets/highlevel-handoff" target="_blank" rel="noopener noreferrer" className="text-cognac underline">the scripts we used</a>.
                    </BlogText>

                    <BlogHeader id="calendars">Can you keep using HighLevel calendars?</BlogHeader>
                    <BlogText>
                        Yes. Embed HighLevel&apos;s calendar in the new page, and HighLevel looks after time zones, cancellations and double bookings. Double bookings held in our test; we didn&apos;t test the other two. A custom booking screen can look better, but then you have to look after all of that. We&apos;d use the embed for most businesses. Check how it looks on a phone first.
                    </BlogText>

                    <BlogHeader id="what-breaks">What can break after launch?</BlogHeader>
                    <BlogText>
                        Five things: HighLevel being briefly unavailable, an expired access token, too many requests at once, rejected messages and your own server being down. All five can be watched for.
                    </BlogText>
                    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li><strong>HighLevel is briefly unavailable.</strong> The site should save the lead, try again and alert someone.</li>
                        <li><strong>An access token expires or is deleted.</strong> Have someone send a test lead every week.</li>
                        <li><strong>Too many requests at once.</strong> The <a href="https://marketplace.gohighlevel.com/docs/other/rate-limits" target="_blank" rel="noopener noreferrer" className="text-cognac underline">default limit</a> is 100 requests every 10 seconds, but it can be lower. Our trial account&apos;s was 25 requests in the same time.</li>
                        <li><strong>Messages from HighLevel are rejected.</strong> If HighLevel sends updates back to your site, it stamps each one so your site knows it&apos;s real. HighLevel&apos;s guide says <a href="https://marketplace.gohighlevel.com/docs/webhook/WebhookIntegrationGuide/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">the key behind that stamp changed on December 21, 2026</a>. If those updates stopped that day, ask your developer to add the new key.</li>
                        <li><strong>Your server is down when an update arrives.</strong> <a href="https://marketplace.gohighlevel.com/docs/webhook/WebhookIntegrationGuide/" target="_blank" rel="noopener noreferrer" className="text-cognac underline">HighLevel retries</a> app updates up to 12 times. In our test, an update sent by a workflow was tried 5 times over about 50 minutes, then dropped.</li>
                    </ul>
                    <BlogText>
                        Name one person who gets the alerts. Once a month, compare the leads your site sent with the contacts in HighLevel.
                    </BlogText>

                    <BlogHeader id="seo">Will it hurt your Google rankings?</BlogHeader>
                    <BlogText>
                        It can, if page addresses change without a plan. Keep the same addresses where you can. Redirect every old address to its closest new page, not to the home page. Then watch Search Console after launch. <Link href="/blog/will-migrating-hurt-my-seo" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">What a move does to rankings</Link> has the full checklist.
                    </BlogText>

                    <BlogHeader id="switch">How to switch over safely</BlogHeader>
                    <BlogText>
                        Build and test the new site on a private address, then point your domain at it. The old site stays up until you do.
                    </BlogText>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>List every page, form, calendar and workflow on the current site.</li>
                        <li>Build the new site on a private address.</li>
                        <li>Send test leads through every form and check each workflow in HighLevel.</li>
                        <li>Set up the redirects.</li>
                        <li>Point your domain at the new site. Your HighLevel account stays live throughout.</li>
                        <li>Check real leads every day for the first two weeks.</li>
                    </ol>
                    <BlogText>
                        Keep the old HighLevel pages for at least a month after launch. While you have them, going back means pointing the domain at them again and removing the new redirects.
                    </BlogText>

                    <BlogHeader id="cost">What does it cost?</BlogHeader>
                    <BlogText>
                        Our price starts at $1,500 for a small site of up to seven pages with one form that sends leads into HighLevel. That size takes 1 to 2 weeks. More pages, forms and connections add to it, and the price is fixed in writing before we start.
                    </BlogText>
                    <BlogText>
                        You pay 30% to start and 70% at the end, and the code and accounts are yours once you&apos;ve paid in full. See <Link href="/pricing" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">our prices</Link> or <Link href="/services/gohighlevel" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">our HighLevel service</Link>.
                    </BlogText>

                    <BlogText>
                        You keep paying HighLevel for your plan. If you want us to look after the site and the connection, our Website Care & SEO Plan starts at $500 a month, with hosting included. Otherwise your own developer can do it. If we fail to deliver the signed scope, we refund 100% of the fees paid for it and start the refund within 4 to 5 business days.
                    </BlogText>

                    <BlogHeader>Primary sources</BlogHeader>
                    <ul className="my-6 list-disc space-y-3 pl-6 text-stone-700">
                        {sources.map((source) => (
                            <li key={source.url}>
                                <a href={source.url} target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>{source.name}</a>
                            </li>
                        ))}
                    </ul>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <CheckCircle2 className="mb-5 h-11 w-11 text-cognac" />
                        <h2 className="mb-3 font-serif text-3xl">Not sure if you need a new site?</h2>
                        <p className="mb-6 leading-relaxed text-stone-300">
                            Send us your site address, a list of the workflows you use and your calendar links. We&apos;ll tell you whether to fix
                            what you have or replace it, and what a replacement would cost.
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
