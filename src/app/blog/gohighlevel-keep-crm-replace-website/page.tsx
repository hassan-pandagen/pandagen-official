import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { datasetSchemas } from "@/data/datasets";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight, CheckCircle2, Database, Globe2, Workflow } from "lucide-react";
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
const CalModalButton = dynamicImport(() => import("@/components/ui/CalModalButton"));

const postId = "gohighlevel-keep-crm-replace-website";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = "https://www.pandacodegen.com/blog/gohighlevel-keep-crm-replace-website";
// 30 Nov 2026: checkpoint pass. Google crawled this and chose not to index it. Duplicated
// paragraphs cut, answer-first openers, lead-source (UTM) step added, year out of the title.
const title = "Keep GoHighLevel as Your CRM and Replace Only the Website";
const description =
    "Yes, you can keep GoHighLevel for contacts, workflows and calendars and replace only the website. How the hybrid works, our tests of the lead handoff, and when to stay native.";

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
        modifiedTime: "2026-12-08",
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
    { name: "HighLevel MCP server", url: "https://marketplace.gohighlevel.com/docs/other/mcp" },
    { name: "HighLevel API rate limits", url: "https://marketplace.gohighlevel.com/docs/other/rate-limits" },
    { name: "Vercel: The rise of the AI crawler (Dec 17, 2024)", url: "https://vercel.com/blog/the-rise-of-the-ai-crawler" },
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
            dateModified: "2026-12-08",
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
            wordCount: 2635,
            timeRequired: "PT13M",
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
            dateModified: "2026-12-08",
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
                            Yes, you can keep GoHighLevel as your CRM and replace only the website it builds. Your
                            contacts, workflows, calendars and pipeline stay in HighLevel. Only the pages customers and
                            search engines see move to a faster site, which sends each lead into HighLevel through a
                            secure server connection. In our tests, a lead reached HighLevel&apos;s workflows within
                            seconds. It&apos;s worth it when the
                            current site is costing you leads and someone will own the connection after launch.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Updated December 8, 2026. HighLevel&apos;s developer docs (webhooks, rate limits, MCP) and Vercel&apos;s crawler study rechecked December 8, 2026; HighLevel support articles on API keys last checked October 8, 2026.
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
                        readTime="13 min read"
                        linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/"
                        bio="Hassan designs CRM-connected websites and search-sensitive migrations."
                    />

                    <BlogText>
                        Agency owners and developers have been describing the same website-builder problem on the HighLevel Ideas board and r/gohighlevel since 2024. Two of them, in their own words, with a link to each post. More in the same vein:{" "}
                        <a href="https://ideas.gohighlevel.com/website/p/extremely-slow-mobile-website-load-speed" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>slow mobile loads on the Ideas board</a>,{" "}
                        <a href="https://www.reddit.com/r/gohighlevel/comments/1ef21su/mobile_page_speed_debacle_please_help/" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>a stripped-down page that stayed slow</a> and{" "}
                        <a href="https://www.reddit.com/r/gohighlevel/comments/1kz7por/ghl_is_the_worst_possible_website_builder_for/" target="_blank" rel="nofollow noopener noreferrer" className={sourceLinkClass}>an agency that avoids the builder for SEO work</a>.
                    </BlogText>

                    {/* 8 Dec 2026: trimmed from five quotes to two (tothbot); the other three are linked above. */}
                    <BlogQuote>
                        I&apos;m not sure if this was ever fixed or not but the issue still exists! Best I can get on any highlevel site is 47 on mobile performance!
                    </BlogQuote>
                    <p className="text-xs text-stone-500 mt-1 mb-4">Jeffrey Lemoine, GHL Ideas Board, November 27, 2024. HighLevel has since marked this request complete. · <a href="https://ideas.gohighlevel.com/website/p/fix-mobile-page-speed" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Verify source</a></p>

                    <BlogQuote>
                        …ghl api is way too slow for your frontend to rely on api calls to render or post - you would need a database layer in the middle and duplicate all fields and match schema exactly and still ghl sends webhooks one way and needs to be spoken to in api another way - not to mention their trailing slash nightmare.
                    </BlogQuote>
                    <p className="text-xs text-stone-500 mt-1 mb-4">u/darkmaneckz, r/gohighlevel, April 17, 2026. Two days later they added: “i kinda take this back if u set up through oauth but you still need ur own state management.” Our own test below found a median 0.73 seconds for the API call that saves a lead, on a trial account with the limits we list. · <a href="https://www.reddit.com/r/gohighlevel/comments/1sgjok7/anyone_running_a_headless_ghl_setup_nextjs/ognr9ag/" target="_blank" rel="nofollow noopener noreferrer" className="text-cognac hover:underline font-medium">Verify source</a></p>

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">The architecture in one minute</h2>
                        <BlogList
                            items={[
                                "The public site: the pages, navigation, content, metadata, forms and how consent works.",
                                "Integration layer: server endpoints that validate input, apply abuse controls and call HighLevel under scoped credentials.",
                                "HighLevel keeps your contacts, calendars, workflows, pipeline and conversations, plus whatever else you agreed it handles.",
                                "Webhooks: signed event notifications for the approved synchronization paths.",
                                "Spot and recover from failures: reference numbers for enquiries, logs that protect personal data, alerts, checks against CRM records and a recovery procedure.",
                            ]}
                        />
                    </section>

                    <div className="my-8 grid gap-4 sm:grid-cols-3">
                        {[
                            { icon: Globe2, title: "Public site", body: "Owns the visitor experience and only the data collection approved for that journey." },
                            { icon: Workflow, title: "Integration", body: "Authenticates, validates, retries and maps approved events between systems." },
                            { icon: Database, title: "HighLevel", body: "Remains the CRM for the resources and workflows actually covered by the scope." },
                        ].map(({ icon: Icon, title: cardTitle, body }) => (
                            <div key={cardTitle} className="rounded-xl border border-stone-200 bg-stone-50 p-5">
                                <Icon className="mb-3 h-5 w-5 text-cognac" />
                                <h3 className="mb-2 font-bold text-charcoal">{cardTitle}</h3>
                                <p className="text-sm leading-relaxed text-stone-600">{body}</p>
                            </div>
                        ))}
                    </div>

                    <BlogHeader>What stays in GoHighLevel and what moves to a custom site</BlogHeader>
                    <BlogText>
                        Everything that runs the business stays in GoHighLevel, and everything visitors and search
                        engines see moves to the new site. Anything that crosses between the two, such as a form or a
                        booking, is a connection somebody has to own after launch. The new site can be Next.js,
                        WordPress or Webflow; the connection questions are the same for all three.
                    </BlogText>
                    <BlogText>
                        If you are choosing between HighLevel&apos;s own builder and
                        WordPress for that frontend, our{" "}
                        <Link href="/blog/gohighlevel-vs-wordpress" className={sourceLinkClass}>GoHighLevel vs WordPress comparison</Link>{" "}
                        sets the two side by side.
                    </BlogText>
                    <div className="my-8 grid gap-5 md:grid-cols-2">
                        <div className="rounded-2xl border border-stone-200 bg-stone-50 p-6">
                            <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-stone-500">Stays in HighLevel</p>
                            <ul className="space-y-2.5 text-sm leading-relaxed text-stone-700">
                                <li>Contacts, custom fields and custom objects</li>
                                <li>Pipelines, opportunities and deal stages</li>
                                <li>Workflows, triggers and conditional logic</li>
                                <li>Email and SMS sending, plus two-way conversations</li>
                                <li>Calendars, reminders and no-show handling</li>
                                <li>Reputation and review request flows</li>
                                <li>Sub-accounts, snapshots and agency reporting</li>
                                <li>White-label and rebilling arrangements where used. Check the billing unit before you model this: several HighLevel add-ons are priced per sub-account rather than per agency, so the line grows with the number of clients you onboard</li>
                                <li>Membership areas that remain hosted in HighLevel</li>
                            </ul>
                        </div>
                        <div className="rounded-2xl border border-cognac/20 bg-cognac/5 p-6">
                            <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-cognac">Moves to the new frontend</p>
                            <ul className="space-y-2.5 text-sm leading-relaxed text-stone-700">
                                <li>Homepage, service pages and location pages</li>
                                <li>Blog and long-form content</li>
                                <li>Case studies, testimonials and team pages</li>
                                <li>The booking page a visitor sees, which still writes into HighLevel</li>
                                <li>The forms visitors complete, with server-side validation and abuse controls</li>
                                <li>Any route whose rendered HTML, metadata or structured data has to be controlled directly</li>
                            </ul>
                        </div>
                    </div>
                    <InsightBox variant="warning" label="The split is a commitment, not a diagram">
                        Every line that crosses the boundary becomes something to monitor, re-test after vendor changes
                        and repair during an outage. Count those crossings before agreeing the architecture, because
                        they are the real cost of the hybrid, not the frontend build.
                    </InsightBox>

                    <BlogHeader>Keeping HighLevel keeps its AI assistant connection</BlogHeader>
                    <BlogText>
                        Keeping HighLevel as your CRM also keeps its AI connection. HighLevel&apos;s MCP server lets an
                        AI assistant find contacts, book appointments, send messages and update deals in your account.
                        Its documentation lists &ldquo;more than 700 actions across 38 HighLevel features&rdquo; (717 in its
                        table), connected with your HighLevel login instead of an API key (checked 8 December 2026).
                    </BlogText>
                    <BlogText>
                        Replacing only the website doesn&apos;t touch that, because the contacts, calendars and
                        pipelines stay in HighLevel. The new site&apos;s forms just need to keep landing leads there.
                    </BlogText>

                    <BlogHeader>When is a GoHighLevel hybrid build worth it?</BlogHeader>
                    <BlogText>
                        A GoHighLevel hybrid is worth it when you&apos;ve fixed what you can inside HighLevel, real pages
                        still miss your targets for speed, search or design, and your team still runs on HighLevel for
                        contacts, workflows and calendars. Stay with HighLevel&apos;s own builder when the current site
                        does its job. Preferring a different framework isn&apos;t a reason on its own.
                    </BlogText>
                    <BlogList
                        items={[
                            "You fixed what you realistically could inside HighLevel, and real example pages still miss what you agreed on speed, accessibility, content, design or search.",
                            "Your team still runs on HighLevel for contacts, workflows, calendars, pipelines, conversations or sub-accounts.",
                            "The organization accepts the added integration ownership, monitoring, vendor-change work, and incident surface.",
                            "A documented total-cost and risk comparison supports replacement instead of another native-site optimization pass.",
                        ]}
                    />
                    <BlogText>
                        Work through the measured version of that decision before committing. Our guide to{" "}
                        <Link href="/blog/gohighlevel-website-speed" className={sourceLinkClass}>diagnosing a slow HighLevel site</Link>{" "}
                        covers the in-platform fixes worth trying first, and the{" "}
                        <Link href="/blog/best-website-builder-for-gohighlevel-agencies" className={sourceLinkClass}>builder comparison for HighLevel agencies</Link>{" "}
                        sets out what each option asks of the team. Our{" "}
                        <Link href="/services/gohighlevel" className={sourceLinkClass}>HighLevel engineering service</Link>{" "}
                        page describes how we scope the hybrid version.
                    </BlogText>

                    <BlogHeader>Should you keep GoHighLevel or replace it entirely?</BlogHeader>
                    <BlogText>
                        Keep GoHighLevel&apos;s own website when work comes through referrals, the account is new, or nobody
                        can own a connection. Look at a hybrid when search, paid landing pages or many location pages
                        drive your leads. These are the situations we see most often, and where each one points.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[820px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Situation</th><th className="p-4">Where the evidence usually points</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><td className="p-4 font-bold">Work arrives through referral and repeat business</td><td className="p-4">Stay native. The constraint you would be paying to remove is not the one limiting the business.</td></tr>
                                <tr><td className="p-4 font-bold">The account is new, with no traffic or content yet</td><td className="p-4">Stay native and publish. There is nothing to preserve or measure yet, so a frontend rebuild is premature.</td></tr>
                                <tr><td className="p-4 font-bold">No capacity to own an integration, monitoring and vendor changes</td><td className="p-4">Stay native. A hybrid adds responsibility the organization has to carry every month, not just at launch.</td></tr>
                                <tr><td className="p-4 font-bold">Organic search or AI answer surfaces are a main acquisition route</td><td className="p-4">Investigate a hybrid, and confirm it by crawling the rendered output of the current pages rather than assuming.</td></tr>
                                <tr><td className="p-4 font-bold">Paid traffic lands on pages you need full control over</td><td className="p-4">Investigate a hybrid using your own account data on landing-page behavior, not a general claim about the platform. Google lists landing page experience as one of three Quality Score components, so the evidence you need is your own Quality Score diagnostics, not a platform reputation.</td></tr>
                                <tr><td className="p-4 font-bold">Many location or service pages need distinct URLs, metadata and schema</td><td className="p-4">Investigate a hybrid, and price the content model and editorial workflow, not just the templates.</td></tr>
                                <tr><td className="p-4 font-bold">An agency wants control of its own marketing site</td><td className="p-4">Consider a hybrid for the agency site while keeping sub-account builds native, where standardization is worth more than control.</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader>What GoHighLevel officially supports for external sites</BlogHeader>
                    <BlogText>
                        GoHighLevel officially supports external sites through its API: contacts, conversations,
                        calendars, appointments, payments and webhooks. A custom site connects with a Private Integration
                        Token, scoped when you create it, or with OAuth 2.0 for a marketplace app. Never use an old API
                        key.
                    </BlogText>
                    <BlogText>
                        Private Integration Tokens are sent as a bearer token with a Version header such as 2021-07-28.
                        HighLevel&apos;s support documentation states that legacy API keys run on
                        {/* 8 Oct 2026: was "keys unused for 90 days are deleted automatically". HighLevel's Private Integrations article now says they "may be marked as Expired". */}
                        API v1.0, which has reached end-of-life, that new v1 key creation is no longer supported, and
                        that keys unused for more than 90 days may be marked as expired. If a tutorial tells you to paste an
                        API key into your website, that instruction is out of date. HighLevel&apos;s rate-limits page
                        (read 8 December 2026) gives default limits of 100 requests per 10 seconds and 200,000 per day,
                        and says Private Integration tokens get the same defaults but are counted per token per location for
                        the burst limit, with one shared daily counter per location. The Private Integration token on our
                        own trial account reported lower limits in its headers on the same day: 25 requests per 10 seconds
                        and 10,000 per day. That is one trial account&apos;s token, so your limits may differ by plan or
                        token type; read the headers on your own account. The API returns X-RateLimit-Max, X-RateLimit-Remaining,
                        X-RateLimit-Limit-Daily and X-RateLimit-Daily-Remaining headers so you can see where you
                        stand. Available resources, versions, scopes and limits must still be checked for the target
                        account when the project is scoped, because these numbers are the vendor&apos;s to change.
                    </BlogText>
                    <BlogText>
                        HighLevel&apos;s support documentation also shows its website builder includes SEO metadata,
                        mobile editing, tracking code and custom CSS. This is an
                        architecture choice, not proof that every native HighLevel site is broken.
                    </BlogText>

                    <BlogHeader>How do you send forms into GoHighLevel from a custom site?</BlogHeader>
                    <BlogText>
                        Send custom-site forms into GoHighLevel from your server, not the browser. The server checks the
                        fields, creates or updates the contact under a scoped token, and records a reference so a lost
                        submission can be traced. Pass the page address and any UTM campaign tags into contact fields
                        too, so HighLevel still shows where each lead came from.
                    </BlogText>
                    <BlogList
                        items={[
                            "Collect only approved fields and show accurate notice and consent behavior before submission.",
                            "Validate and normalize data on the server. Rate-limit, apply bot controls, and reject unexpected fields.",
                            "Use the current approved HighLevel endpoint, integration type, scope, and duplicate-contact policy.",
                            "Show the visitor a clear result and record a reference number so support can trace the submission and check whether it reached the CRM.",
                            "Test that a contact is created with the right source, tags and custom fields, that duplicates are handled, that the workflow fires, and that errors, retries and notifications all behave.",
                        ]}
                    />
                    <InsightBox variant="warning" label="Do not promise that every workflow remains untouched">
                        A workflow continues only if its real trigger and required fields still occur. Inventory each
                        dependency and run accepted end-to-end tests. A contact write, a form submission, an appointment,
                        and a tag change are not interchangeable events.
                    </InsightBox>

                    <BlogHeader id="lead-path">What happens when someone fills in the form</BlogHeader>
                    <BlogText>
                        When someone fills in the form, the lead lands in HighLevel exactly as before. A visitor
                        completes the contact form on the new site. The
                        form is yours, so it looks how you want and is not a slow embedded widget. When they submit, a
                        spam check runs invisibly, your server validates what was sent, and the lead is written into
                        HighLevel under scoped credentials.
                    </BlogText>
                    <BlogText>
                        HighLevel then does what it always did. The workflow you already built fires, the same message
                        goes out, the same pipeline stage gets set, and the lead appears in the same place your team
                        already looks. Nobody has to be retrained and no automation is rebuilt. The front door changes and the
                        building behind it doesn&apos;t.
                    </BlogText>
                    <BlogText>
                        One caveat, from the box above: this holds only for the events you actually
                        mapped and tested. A workflow triggered by something the new form no longer produces will stop
                        firing silently, and nobody notices until a month of leads has gone cold.
                    </BlogText>

                    <BlogHeader id="handoff-test">How fast does HighLevel handle a lead from a custom site? We tested it</BlogHeader>
                    <BlogText>
                        A lead sent from a custom site reached HighLevel&apos;s workflows within seconds in our tests. On
                        8 December 2026 we sent test leads into our own HighLevel trial account the way a custom form
                        backend does, through the contacts upsert API, and timed every step, 60 runs per test. The API
                        answered in a median 0.73 seconds, the workflow tagged the lead in 2.8 seconds and created the
                        pipeline opportunity in 6.8 seconds.
                    </BlogText>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Scrollable table">
                        <table className="w-full min-w-[820px] border-collapse text-left text-sm">
                            <caption className="caption-bottom p-3 text-left text-xs text-stone-500">
                                Our HighLevel trial account, 8 December 2026. Timings run from the moment our server sent the request.
                            </caption>
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Test</th><th className="p-4">Runs</th><th className="p-4">Result</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><td className="p-4 font-bold">Lead saved through the API</td><td className="p-4">60</td><td className="p-4">Median 0.73 s, slowest 2.0 s</td></tr>
                                <tr><td className="p-4 font-bold">Workflow adds a tag</td><td className="p-4">60</td><td className="p-4">Median 2.8 s, slowest 8.3 s</td></tr>
                                <tr><td className="p-4 font-bold">Workflow updates a contact field</td><td className="p-4">60</td><td className="p-4">Median 4.2 s; one run took 115 s</td></tr>
                                <tr><td className="p-4 font-bold">Workflow creates the pipeline opportunity</td><td className="p-4">60</td><td className="p-4">Median 6.8 s; one run took 119 s</td></tr>
                                <tr><td className="p-4 font-bold">A second workflow, triggered by the first</td><td className="p-4">60</td><td className="p-4">Median 4.4 s, slowest 19 s</td></tr>
                                <tr><td className="p-4 font-bold">50 leads sent at once, in two waves of 25</td><td className="p-4">50</td><td className="p-4">Workflow finished in a median 3.9 s in both waves, slowest 8.5 s</td></tr>
                                <tr><td className="p-4 font-bold">Same email sent twice, 5 seconds apart</td><td className="p-4">60</td><td className="p-4">One contact and one opportunity every time; the first name from the second submission replaced the first one (the only field we changed)</td></tr>
                                <tr><td className="p-4 font-bold">Same phone number, different email</td><td className="p-4">60</td><td className="p-4">Merged into one contact every time</td></tr>
                                <tr><td className="p-4 font-bold">Two identical submissions at the same moment</td><td className="p-4">60</td><td className="p-4">One contact and one opportunity every time; in 2 runs the opportunity took longer than our 15-second check to appear</td></tr>
                                <tr><td className="p-4 font-bold">Accents, emoji, other scripts and a 2,000-character note</td><td className="p-4">60</td><td className="p-4">Every value read back exactly as sent</td></tr>
                                <tr><td className="p-4 font-bold">Invalid email, or no email and no phone</td><td className="p-4">10</td><td className="p-4">Rejected every time (errors 422 and 400); a 300-character first name was accepted in full</td></tr>
                                <tr><td className="p-4 font-bold">Workflow wait step of 5 minutes</td><td className="p-4">59 of 60</td><td className="p-4">Median 303 s, never early, latest 347 s (one call was lost while we restarted our test server)</td></tr>
                                <tr><td className="p-4 font-bold">Workflow wait step of 1 hour</td><td className="p-4">60</td><td className="p-4">Median 3,603 s, never early, latest 3,606 s</td></tr>
                                <tr><td className="p-4 font-bold">Workflow webhook to a server that returns an error</td><td className="p-4">10</td><td className="p-4">5 attempts, at about 0 s, 5, 15, 30 and 50 minutes, then no more</td></tr>
                                <tr><td className="p-4 font-bold">Two bookings for the same calendar slot at the same moment</td><td className="p-4">60 pairs</td><td className="p-4">Exactly one accepted every time (one confirmation webhook was lost in the same restart)</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        For a custom site, the handoff itself is fast and safe against double submits. The risks are
                        elsewhere. A workflow step can occasionally take two minutes, so show the visitor their
                        confirmation as soon as the API answers, not when the workflow finishes. A second form
                        submission with the same email replaces the first name with the new one; we didn&apos;t test other fields. And HighLevel stops retrying a
                        failed webhook after about 50 minutes, so if the receiving server is down longer than that, the
                        event is gone unless something reconciles it later.
                    </BlogText>
                    <BlogText>
                        Limits: one 14-day trial of HighLevel&apos;s Starter plan and one day of tests; the API path only,
                        not HighLevel&apos;s own form widget; no email or SMS steps; and we tested a failing webhook
                        receiver, not HighLevel&apos;s own API being down. The first five rows were timed by checking the contact every
                        second, so they are accurate to about a second. The webhook rows are timed by HighLevel&apos;s own
                        calls to our test server, and the two calls lost while we restarted that server are left out.
                        Vendor behaviour changes, so treat these as December 8, 2026 results. The
                        results are in a{" "}
                        <a href="/resources/highlevel-handoff-tests.csv" className={sourceLinkClass}>CSV, one row per measurement</a>, with{" "}
                        <a href="https://github.com/hassan-pandagen/pandagen-official/tree/main/docs/research/datasets/highlevel-handoff" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>the scripts we used</a>.
                    </BlogText>

                    <BlogHeader>Can you use GoHighLevel calendars on your own site?</BlogHeader>
                    <BlogText>
                        Yes. The simplest option is HighLevel&apos;s own calendar embed, which HighLevel keeps working;
                        check how it looks and loads on a phone before you rely on it. A{" "}
                        <Link href="/services/custom-engineering" className={sourceLinkClass}>custom booking interface</Link>{" "}
                        can use supported calendar and appointment APIs where the account and scopes permit it, but it
                        adds availability, time-zone, conflict, cancellation, rescheduling, retry, and accessibility
                        responsibilities.
                    </BlogText>
                    <BlogText>
                        Treat the embed as the default and make the custom interface earn its place. The embed is a
                        paste-in that HighLevel keeps working. The custom build buys you design control and a faster
                        booking interaction, and in exchange you inherit every edge case the embed was quietly handling
                        for free. That is a reasonable trade for a brand where booking is the experience, and a poor one
                        almost everywhere else.
                    </BlogText>

                    <BlogHeader>How do GoHighLevel webhooks fail, and what catches it?</BlogHeader>
                    <BlogText>
                        GoHighLevel webhooks fail quietly when the signature check is wrong or slow work blocks the
                        reply, so verify every webhook and acknowledge it at once.
                    </BlogText>
                    <BlogText>
                        {/* 8 Dec 2026: reread. The guide no longer mentions X-WH-Signature (RSA) at all; it now announces a signing-key rotation on 21 Dec 2026. */}
                        HighLevel&apos;s webhook guide, read December 8, 2026, names only one signature header,{" "}
                        <code className="rounded bg-stone-100 px-1.5 py-0.5 text-sm">X-GHL-Signature</code>, an Ed25519
                        signature of the raw request body. The older RSA header,{" "}
                        <code className="rounded bg-stone-100 px-1.5 py-0.5 text-sm">X-WH-Signature</code>, is no longer
                        in the guide. The guide also announces a signing-key rotation: from December 21, 2026, 07:30
                        UTC, webhooks are signed only with the new key. If you have inherited a HighLevel integration,
                        check that it verifies X-GHL-Signature and has the new public key before that date. We read this
                        on December 8, 2026 and will recheck the guide after December 21 to confirm the change happened.
                    </BlogText>
                    <BlogText>
                        Retries differ by source. For app webhooks, the guide (read December 8, 2026) says
                        &ldquo;we retry up to 12 times, excluding the original attempt,&rdquo; using exponential backoff with
                        random jitter. In our test, a workflow&apos;s Webhook action pointed at a server
                        that always failed got 5 attempts over about 50 minutes and then stopped. Either way, a receiver
                        that stays down long enough loses the event unless something reconciles it later.
                    </BlogText>
                    <BlogList
                        items={[
                            "Verify the signature against the unmodified request body before processing.",
                            "HighLevel's webhook guide says to return 200 OK immediately and process asynchronously, so acknowledge first and move slow work to a durable queue.",
                            "Make repeated delivery safe (idempotency), so retrying a failed request does not create duplicate contacts or send the same message twice.",
                            "Record a safe event identifier, type, result and retry state without leaking secrets or unnecessary personal data.",
                            "Alert on failures and reconcile missed events; do not treat a 2xx response as business completion.",
                        ]}
                    />

                    <BlogHeader>Who owns privacy and security in a GoHighLevel hybrid?</BlogHeader>
                    <BlogText>
                        You do, together with your developer: a new website doesn&apos;t change who is responsible for the
                        personal data you collect. Write down which fields each form collects, where they go, who can see
                        them and how long you keep them. Keep your privacy notice and consent wording in step with
                        HighLevel&apos;s settings, and get legal advice where the law requires it.
                    </BlogText>
                    <BlogList
                        items={[
                            "Keep credentials server-side, scoped, rotated, inventoried, and separated by environment.",
                            "Do not expose private integration tokens in browser code or static configuration.",
                            "Validate redirect URIs and OAuth state where OAuth is used.",
                            "Protect public endpoints from enumeration, replay, injection, oversized payloads, and abuse.",
                            "Document vendor outages, token expiry, API changes, manual fallback, and data-correction procedures.",
                        ]}
                    />

                    <BlogHeader>Will replacing your GoHighLevel site hurt SEO?</BlogHeader>
                    <BlogText>
                        Replacing your GoHighLevel site can hurt SEO only if page addresses or content change without a
                        plan. Give every old address a planned destination, its new page or the closest relevant one,
                        never a blanket redirect to the homepage. A new site gives you more control over what search
                        engines read, but it doesn&apos;t guarantee rankings or leads.
                    </BlogText>
                    <BlogText>
                        Google can render JavaScript. AI crawlers are a different case: Vercel&apos;s crawler analysis,
                        published December 17, 2024 and rechecked December 8, 2026, found that GPTBot and Claude&apos;s crawler
                        fetch JavaScript files but don&apos;t execute them. That&apos;s a dated finding about specific bots, and one more
                        reason to serve the main content in the page itself.
                    </BlogText>
                    <BlogList
                        items={[
                            "Inventory URLs, statuses, canonicals, metadata, headings, content, internal links, media and structured data.",
                            "Keep valuable URLs stable where practical and test page-level redirects for every approved change.",
                            "Crawl staging and production, compare rendered outputs, submit sitemaps and preserve a rollback path.",
                            "Annotate launch and monitor Search Console by page, query, country, device and search type.",
                        ]}
                    />
                    <BlogText>
                        The same controls apply to any platform change, so the longer write-up on{" "}
                        <Link href="/blog/will-migrating-hurt-my-seo" className={sourceLinkClass}>what a migration does to search visibility</Link>{" "}
                        is worth reading alongside this list. If a team is still choosing who does the work, the{" "}
                        <Link href="/blog/website-developer-agency" className={sourceLinkClass}>guide to selecting a development agency</Link>{" "}
                        covers what to ask for in writing.
                    </BlogText>

                    <BlogHeader>What speed should a GoHighLevel replacement hit?</BlogHeader>
                    <BlogText>
                        A GoHighLevel replacement should hit the speed target you agree in writing, measured on your real
                        pages. There&apos;s no single score for HighLevel or Next.js, so test the same pages the same way
                        before and after.
                        Use{" "}
                        <Link href="/blog/core-web-vitals-explained" className={sourceLinkClass}>field Core Web Vitals</Link>{" "}
                        where eligible data exists and repeat lab tests for diagnosis.
                    </BlogText>
                    <BlogText>
                        We work to a 90+ <Link href="/blog/how-to-achieve-100-pagespeed" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Lighthouse</Link> target on the pages named in the signed scope, on mobile and desktop,
                        checked across three runs. It&apos;s a speed target, not a promise of rankings or sales.
                    </BlogText>

                    <BlogHeader>How to cut over from a GoHighLevel site safely</BlogHeader>
                    <BlogText>
                        Cut over from a GoHighLevel site by testing every form, workflow and booking with test records
                        before the domain moves, then checking real submissions after launch. Your HighLevel account keeps
                        running throughout. Five steps:
                    </BlogText>
                    <BlogList
                        items={[
                            "Freeze the approved inventory and record DNS, certificates, redirects, vendors and rollback owners.",
                            "Run contact, workflow, calendar, notification, analytics and consent tests with disposable records.",
                            "Verify errors, retries, rate limits, webhook signatures, token refresh and vendor-outage behavior.",
                            "Transfer the agreed repository, deployment, documentation and business accounts under the accepted terms.",
                            "After launch, check the public pages and key actions such as form submissions. Finish the migration only when the records match and the agreed checks pass.",
                        ]}
                    />
                    <BlogText>
                        The account-transfer step is the one teams tend to leave vague, and it matters six months later.{" "}
                        <Link href="/blog/do-you-own-your-website" className={sourceLinkClass}>Our checklist on website and account ownership</Link>{" "}
                        lists what should be in a client-controlled name before sign-off. For budget planning, the{" "}
                        <Link href="/pricing" className={sourceLinkClass}>published planning tiers</Link> and the{" "}
                        <Link href="/blog/how-much-does-a-website-cost" className={sourceLinkClass}>breakdown of what shapes a custom website cost</Link>{" "}
                        give a starting range. Our hybrid builds start at $1,500 for a small site with one form sending
                        leads into HighLevel; each extra form, booking or other connection adds to that, and a{" "}
                        <Link href="/contact" className={sourceLinkClass}>scoping conversation</Link> turns it into a number for the actual account.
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
                        <CheckCircle2 className="mb-5 h-8 w-8 text-cognac" />
                        <h2 className="mb-3 font-serif text-3xl">Get your HighLevel migration plan</h2>
                        <p className="mb-6 leading-relaxed text-stone-300">
                            We will inventory the public routes, CRM dependencies, data flow, test conditions, risks,
                            cutover and support before recommending native optimization or a hybrid frontend.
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
