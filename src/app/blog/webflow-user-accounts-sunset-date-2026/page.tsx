import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { DatabaseBackup, KeyRound, ShieldCheck, Workflow } from "@/components/ui/EditorialIcons";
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

const postId = "webflow-user-accounts-sunset-date-2026";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "Webflow User Accounts Discontinued: How to Replace Memberships";
const description =
    "Webflow discontinued User Accounts (Memberships) on January 29, 2026. What to check now: logins, gates, redirects and Stripe, and how to replace it.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "Webflow User Accounts sunset",
        "Webflow User Accounts discontinued",
        "Webflow Memberships discontinued",
        "Webflow membership",
        "Webflow membership site",
        "Memberstack Webflow",
        "Webflow member migration",
        "Webflow User Accounts January 29 2026",
        "replace Webflow User Accounts",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-04-22",
        modifiedTime: "2026-12-18",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/webflow-user-accounts-sunset-date-2026")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const sources = [
    { name: "Webflow: User Accounts sunset (updated November 25, 2026)", url: "https://help.webflow.com/hc/en-us/articles/36046006227731-User-Accounts-sunset" },
    { name: "Webflow: deprecating Logic and User Accounts (December 11, 2024)", url: "https://webflow.com/updates/deprecating-logic-and-user-accounts" },
    { name: "Outseta: Webflow User Accounts migration offer, read December 18, 2026", url: "https://www.outseta.com/webflow-user-accounts-migration" },
    { name: "Memberstack: migrate from Webflow User Accounts, read December 18, 2026", url: "https://www.memberstack.com/migrate-from-webflow-user-accounts" },
    { name: "Historical Webflow user-account export instructions", url: "https://help.webflow.com/hc/en-us/articles/33961370848275-Import-export-user-accounts" },
    { name: "Webflow Logic sunset", url: "https://help.webflow.com/hc/en-us/articles/36045959707667-Logic-sunset" },
    { name: "Webflow code export limitations", url: "https://help.webflow.com/hc/en-us/articles/33961386739347-How-do-I-export-my-Webflow-site-code" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            image: ogImageUrlForPath("/blog/webflow-user-accounts-sunset-date-2026"),
            description,
            datePublished: "2026-04-22",
            dateModified: "2026-12-18",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["Webflow", "Website migration", "Content management systems", "Technical SEO", "Next.js"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Webflow migration",
            inLanguage: "en-US",
            about: [
                { "@type": "Thing", name: "Webflow", sameAs: ["https://en.wikipedia.org/wiki/Webflow"] },
                { "@type": "Thing", name: "Content management system", sameAs: ["https://en.wikipedia.org/wiki/Content_management_system"] },
                { "@type": "Thing", name: "Website migration", sameAs: ["https://en.wikipedia.org/wiki/Data_migration"] },
            ],
            timeRequired: "PT12M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
            citation: sources.map((source) => ({ "@type": "CreativeWork", ...source })),
        },
        {
            "@type": "WebPage",
            "@id": "https://www.pandacodegen.com/blog/webflow-user-accounts-sunset-date-2026#webpage",
            url: "https://www.pandacodegen.com/blog/webflow-user-accounts-sunset-date-2026",
            name: title,
            description,
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            primaryImageOfPage: { "@type": "ImageObject", url: ogImageUrlForPath(`/blog/${postId}`) },
            datePublished: "2026-04-22",
            dateModified: "2026-12-18",
            breadcrumb: { "@id": "https://www.pandacodegen.com/blog/webflow-user-accounts-sunset-date-2026#breadcrumb" },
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

export default function WebflowUserAccountsSunsetPage() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/webflow-user-accounts-sunset-date-2026#breadcrumb"} items={postCrumbs(postId, "Webflow User Accounts sunset")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Webflow migration</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            Webflow User Accounts Discontinued: <span className="italic text-cognac">What to Check and How to Replace Memberships</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            Yes, Webflow discontinued User Accounts, its built-in membership feature, on January 29,
                            2026. Members can no longer log in, visitors can&apos;t sign up, and Webflow didn&apos;t move the
                            account data into the CMS. For memberships, Webflow points to partner apps such as Outseta
                            and Memberstack. If you&apos;re still cleaning up, check your login pages, your gates and your
                            Stripe subscriptions.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">
                            Reviewed December 18, 2026 against Webflow&apos;s User Accounts sunset article (updated November 25, 2026), Webflow&apos;s December 11, 2024 announcement, and the Outseta and Memberstack migration pages.
                        </p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="webflow-user-accounts-sunset-date-2026" />
                      </div>
                    </header>

                    <BlogAuthor name="Hassan Jamal" role="Co-founder and Lead Engineer" postId="webflow-user-accounts-sunset-date-2026" published="2026-04-22" readTime="14 min read" />

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">Key dates</h2>
                        <BlogList
                            items={[
                                "December 11, 2024: Webflow announced the sunset, in the same update as Webflow Logic.",
                                "January 31, 2025: the last day Webflow customers could enable User Accounts on a site.",
                                "June 27, 2025: Webflow Logic, the native automation tool, ended.",
                                "January 29, 2026: User Accounts, originally called Memberships, ended, along with its APIs and webhooks.",
                            ]}
                        />
                    </section>

                    <BlogHeader id="check-first">What to check first</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Six things changed on sites that still used User Accounts. The middle column is what
                            Webflow&apos;s sunset article says (updated November 25, 2026, read December 18, 2026). The
                            last column is what to test on your own site.
                        </BlogText>
                    </div>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="What to check after the Webflow User Accounts sunset">
                        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                            <caption className="sr-only">What changed when Webflow retired User Accounts, and what to check on your site</caption>
                            <thead className="bg-stone-100 text-charcoal">
                                <tr>
                                    <th scope="col" className="p-3 font-bold">Area</th>
                                    <th scope="col" className="p-3 font-bold">What Webflow says</th>
                                    <th scope="col" className="p-3 font-bold">What to check</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-3 font-semibold">Login and sign-up</th><td className="p-3">Site visitors can no longer sign up or log in</td><td className="p-3">Where /log-in and /sign-up send people today</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-semibold">Account data</th><td className="p-3">No longer accessible, and not migrated to the CMS</td><td className="p-3">Old CSV exports, Stripe, your CRM and your email platform</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-semibold">Gates</th><td className="p-3">Existing gates may still restrict content on the published site</td><td className="p-3">Every formerly gated page, opened logged out on the live site</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-semibold">User pages</th><td className="p-3">Stay in the Pages panel; can&apos;t be deleted, only redirected</td><td className="p-3">A 301 redirect for each one (steps below)</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-semibold">Stripe</th><td className="p-3">Paid subscriptions (Webflow Ecommerce) stay in your Stripe account and subscribers keep being charged</td><td className="p-3">Each active subscriber against working access</td></tr>
                                <tr><th scope="row" className="row-head p-3 font-semibold">APIs and webhooks</th><td className="p-3">No longer available</td><td className="p-3">Every integration that read member data or received member events</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <BlogText>
                        To match Stripe subscribers to access, use our{" "}
                        <a href="/resources/webflow-member-reconciliation.csv" download className={sourceLinkClass}>member reconciliation worksheet (CSV)</a>:
                        one row per subscriber, with what they pay for, whether they can get in today, where you found
                        the record and what you&apos;ll do about it.
                    </BlogText>

                    <div className="my-8 grid gap-4 sm:grid-cols-4">
                        {[
                            { icon: DatabaseBackup, title: "Evidence", body: "Exports, CRM, email, Stripe and historical records." },
                            { icon: KeyRound, title: "Access", body: "Who someone is, how they log in, and how they get back in." },
                            { icon: Workflow, title: "Business", body: "Gates, subscriptions, entitlements and support flows." },
                            { icon: ShieldCheck, title: "Control", body: "Consent, security, retention, ownership and incident response." },
                        ].map(({ icon: Icon, title: cardTitle, body }) => (
                            <div key={cardTitle} className="rounded-xl border border-stone-200 bg-stone-50 p-5">
                                <Icon className="mb-3 h-11 w-11 text-cognac" />
                                <h3 className="mb-2 font-bold text-charcoal">{cardTitle}</h3>
                                <p className="text-sm leading-relaxed text-stone-600">{body}</p>
                            </div>
                        ))}
                    </div>

                    <BlogHeader id="discontinued">Are Webflow User Accounts discontinued?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Yes. Webflow&apos;s{" "}
                            <a href="https://help.webflow.com/hc/en-us/articles/36046006227731-User-Accounts-sunset" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>sunset article</a>{" "}
                            says it retired User Accounts on January 29, 2026: you can&apos;t add it to a site or manage
                            accounts in the Designer, visitors can&apos;t sign up or log in, and the User Accounts APIs and
                            webhooks are retired. It also says there&apos;s no way to fully remove User Accounts from a site
                            that used it, which is why the old User pages are still in the Pages panel.
                        </BlogText>
                    </div>

                    <BlogText>
                        User Accounts wasn&apos;t the only feature Webflow retired in this cycle. Webflow Logic, its native
                        automation tool, ended on June 27, 2025, so any form routing, notifications or CRM sync built on
                        it stopped earlier. If your site used both, list the two gaps separately. We cover the wider
                        picture in{" "}
                        <Link href="/blog/leaving-webflow-2026" className={sourceLinkClass}>why teams are leaving Webflow in 2026</Link>.
                    </BlogText>

                    <BlogQuote>
                        Check access, account records and billing separately. A working homepage does not prove that membership still works.
                    </BlogQuote>

                    <BlogHeader>The three failure modes, in practice</BlogHeader>
                    <BlogText>
                        An unmigrated site can have several failures together. Check each one instead of treating a repaired login screen as proof that records, content protection and billing are also correct.
                    </BlogText>

                    <h3 className="mt-6 text-xl font-bold text-charcoal">One: login stopped working</h3>
                    <BlogText>
                        Visitors can no longer sign up or log in, but the /log-in and /sign-up pages are still in the
                        Pages panel and can&apos;t be deleted. Members who bookmarked the login page land on a page that no
                        longer logs them in. This is the failure customers notice first, and the one that fills the
                        support inbox.
                    </BlogText>

                    <h3 className="mt-6 text-xl font-bold text-charcoal">Two: member records were not carried over</h3>
                    <BlogText>
                        Webflow did not migrate User Accounts records into the CMS. If nobody exported the member CSV
                        before the sunset, that list no longer exists inside Webflow. Some businesses reconstruct it from
                        Stripe customer records, an email platform sync, or a CRM that received data through webhooks
                        before the cut-off. Whether that is possible for you is an evidence question, not a general one. Check each of
                        those systems before assuming either recovery or total loss. This is the practical
                        edge of the question we set out in{" "}
                        <Link href="/blog/do-you-own-your-website" className={sourceLinkClass}>do you actually own your website</Link>.
                    </BlogText>

                    <h3 className="mt-6 text-xl font-bold text-charcoal">Three: gates that may still lock content</h3>
                    <BlogText>
                        Webflow says existing User pages and content gates may still be present, and those gates may
                        still restrict access to content on the published site. With sign-in gone, that can leave paying
                        members locked out of what they pay for. Open every formerly gated page logged out on the live
                        site, note what a visitor sees, and decide page by page whether it should be public, redirected
                        or moved behind the new system.
                    </BlogText>

                    <BlogHeader id="stripe">What happens to my Stripe subscriptions?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            They keep charging. Webflow says that for Webflow Ecommerce customers using paid
                            subscriptions, the subscriptions are still in your Stripe account and subscribers continue
                            to be charged. That leaves the worst pairing: customers billed for access they can no longer
                            log in to. Reconcile billing against working access before you pick a replacement.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "List active Stripe products, prices, subscriptions and customer status.",
                            "Map each paid state to the access or entitlement the customer should receive.",
                            "Identify customers charged without working access and apply the business's legal and support process.",
                            "Write down what you tell customers about cancelling, refunds and the move itself.",
                        ]}
                    />

                    <BlogHeader id="memberships">Can Webflow still do memberships?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Webflow no longer offers built-in memberships. Its sunset article says to use a third-party
                            membership tool for gated content. It names Outseta and Memberstack, and points to its app marketplace and certified
                            agency partners for other options. Most Webflow membership sites end up on one of the three
                            routes below.
                        </BlogText>
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-charcoal">Option one: a Webflow membership app</h3>
                    <BlogText>
                        Webflow&apos;s article (updated November 25, 2026) says Outseta offers 50% off any plan for 12
                        months with free VIP migration, and Memberstack an unlimited free trial with 50% off any plan for
                        6 months. The vendors&apos; own migration pages, read on December 18, 2026, didn&apos;t show a 50%
                        discount or an expiry date: Outseta offers free migration of subscribers, payments and customer
                        records on every paid plan, and Memberstack offers an unlimited free trial and a 30-day
                        money-back guarantee. These are vendor-stated offers, so check the terms with the vendor before
                        you plan around them.
                    </BlogText>
                    <BlogText>
                        Beyond the offer, compare current pricing, how it scales with member count, data processing,
                        billing, support and the exit path. Memberstack&apos;s migration page also notes that passwords
                        don&apos;t transfer, so plan for every member to set a new one.
                    </BlogText>

                    <h3 className="mt-6 text-xl font-bold text-charcoal">Option two: another managed identity service</h3>
                    <BlogText>
                        A dedicated identity or membership provider can support login, sessions, password reset,
                        social sign-in, multifactor authentication and organization features. The website still needs
                        authorization, entitlements, content gating, billing reconciliation, webhooks, consent,
                        monitoring and support. Confirm which responsibilities belong to the vendor and which belong to
                        the implementation team.
                    </BlogText>

                    <h3 className="mt-6 text-xl font-bold text-charcoal">Option three: custom application code</h3>
                    <BlogText>
                        Custom does not mean building cryptography or authentication primitives from scratch. A typical
                        implementation uses a maintained identity provider or library and customizes the application&apos;s
                        authorization and business workflows. It creates more control and more responsibility. Require
                        threat modeling, secure sessions, account recovery, rate limits, logging, privacy controls,
                        dependency updates and incident ownership.
                    </BlogText>
                    <BlogText>
                        A managed identity service can handle sign-in and account recovery, while your application controls which member can access which content. A self-hosted identity library gives your team more operating responsibility, including sessions, recovery and abuse prevention. Even where the library has no per-user license fee, database, email, hosting and maintenance costs remain. Choose by required flows, security capability and a tested export path, not just where a user table lives. Our <Link href="/services/custom-engineering" className={sourceLinkClass}>custom engineering service</Link> covers the application and handover work around identity.
                    </BlogText>
                    <BlogText>
                        One build of ours, as an example and not a Webflow recovery:{" "}
                        <Link href="/work/a-step-above-medical" className={sourceLinkClass}>A Step Above Medical</Link>, a
                        phlebotomy and IV therapy school whose WordPress site we rebuilt with Next.js. Students book
                        classes and pay through Stripe, and staff run classes, enrolments, attendance and exports from an
                        admin portal.
                    </BlogText>

                    <h3 className="mt-6 text-xl font-bold text-charcoal">Which option fits</h3>
                    <BlogText>
                        A managed provider fixes the outage now, but it moves the next deprecation decision onto that
                        provider&apos;s roadmap. Match the choice to what membership is in your business:
                    </BlogText>
                    <BlogList
                        items={[
                            "In our view, if membership is a supporting feature, start by evaluating a managed provider. Your team still owns configuration, access rules, integrations and testing. Keep member and entitlement exports usable.",
                            "If membership is central to the business, consider owning the entitlement and billing logic while using a maintained identity component. Custom code gives control over that application, but its libraries and providers still change.",
                            "For either choice, test the exit path before committing: member identifiers, entitlement records, payment references and account recovery need a documented transfer plan.",
                        ]}
                    />
                    <InsightBox variant="info" label="What to check before signing with any provider">
                        Current pricing and how it scales with member count, what happens to your data if you leave, whether
                        entitlements are exportable in a usable form, who is responsible for security incidents, and what
                        notice period applies to feature changes. Introductory migration discounts are time-limited by
                        design; price the engagement on the standard rate you will pay in year two.
                    </InsightBox>
                    <BlogText>
                        If you&apos;re weighing the platform itself and not only the membership layer, our{" "}
                        <Link href="/blog/webflow-vs-custom-website" className={sourceLinkClass}>Webflow versus custom website comparison</Link>{" "}
                        and the{" "}
                        <Link href="/blog/webflow-true-cost" className={sourceLinkClass}>breakdown of what Webflow costs over time</Link>{" "}
                        set out the trade-offs.
                    </BlogText>

                    <BlogHeader>Build a like-for-like requirement matrix</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Replace what the old system did, not what the new vendor sells. Five areas cover it, and each needs acceptance evidence rather than a feature tick, because &ldquo;supports login&rdquo; and &ldquo;handles your reset, verification, MFA and session rules correctly&rdquo; are different claims. Fill the middle column from your own site before you read anybody&apos;s feature list.
                        </BlogText>
                    </div>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: Build a like-for-like requirement matrix">
                        <table className="w-full min-w-[920px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th className="p-4">Area</th><th className="p-4">Inventory</th><th className="p-4">Acceptance evidence</th></tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-bold">Identity</th><td className="p-4">Registration, login, reset, verification, MFA and sessions</td><td className="p-4">Role-based test cases including abuse and error states</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Authorization</th><td className="p-4">Roles, plans, content gates and admin actions</td><td className="p-4">Allowed and denied route and data tests</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Billing</th><td className="p-4">Products, subscriptions, trials, cancellation and refunds</td><td className="p-4">Webhook, entitlement and reconciliation tests</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Data</th><td className="p-4">Profiles, consent, history, retention and deletion</td><td className="p-4">Migration counts, exceptions and deletion tests</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-bold">Operations</th><td className="p-4">Support, monitoring, incidents and provider changes</td><td className="p-4">Runbooks, alerts, owners and recovery exercise</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader id="pages-and-redirects">How do I redirect /sign-up and /log-in?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Add a 301 redirect for each User page, and put a % symbol before the hyphen in the old path,
                            for example <code className="mx-1 rounded bg-stone-100 px-1.5 py-0.5 text-[0.9em]">/sign%-up</code>.
                            Without it, Webflow shows an error and doesn&apos;t add the redirect. Webflow says User pages
                            can&apos;t be deleted, so a redirect is the only way to stop people landing on them.
                        </BlogText>
                    </div>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Go to Site settings, Publishing, 301 redirects, and click Add.</li>
                        <li>Enter the old path with a % before the hyphen, such as /sign%-up.</li>
                        <li>Enter the new path, such as your new member login or join page.</li>
                        <li>Click Add redirect path, and repeat for each User page.</li>
                        <li>Publish the site, then open each old URL to confirm it redirects.</li>
                    </ol>
                    <BlogText>
                        Point /log-in at your new member login, or at a page that tells members how they get in now.
                        Point /sign-up at your join or pricing page. Members bookmarked these URLs and other sites linked
                        to them, so check them in Search Console in the weeks after the change.
                    </BlogText>

                    <BlogHeader>Recovery playbook for an affected site</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Ten steps, ordered to protect evidence before uptime. Freeze first, inventory second, and choose the target only after that, because a replacement picked before the data audit gets picked from a demo rather than from what you can actually recover. Step six is the one that gets skipped under pressure, and it is the one your customers experience.
                        </BlogText>
                    </div>
                    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-stone-700">
                        <li>Freeze destructive changes and capture the current site and account state.</li>
                        <li>Inventory broken login, gated routes, API calls, webhooks and customer journeys.</li>
                        <li>Collect lawful exports and records from prior CSV files, CRM, email, Stripe, backups and integrations.</li>
                        <li>Reconcile identities with subscriptions and entitlements without guessing matches.</li>
                        <li>Choose a target only after documenting requirements, data roles and operating ownership.</li>
                        <li>Design customer communication, support, refund and account-recovery procedures.</li>
                        <li>Build and test identity, authorization, billing, data and error states in a non-production environment.</li>
                        <li>
                            Map or redirect former sign-up, login and account URLs and verify search behavior. See{" "}
                            <Link href="/blog/will-migrating-hurt-my-seo" className={sourceLinkClass}>what happens to your rankings when you migrate</Link>{" "}
                            for the checks that matter here.
                        </li>
                        <li>Cut over with monitoring, rollback criteria and named incident owners.</li>
                        <li>Retain evidence, delete unnecessary data and close obsolete credentials and integrations.</li>
                    </ol>
                    <BlogText>
                        There is no standard recovery duration. Scope yours from data availability, user count, billing,
                        workflows, security, review and the selected provider, then commit to dates once those are
                        known. For how we phase a build once scope is settled, see{" "}
                        <Link href="/blog/how-long-does-a-custom-website-take" className={sourceLinkClass}>how long a custom website takes to build</Link>.
                    </BlogText>

                    <BlogHeader>How much does replacement cost?</BlogHeader>
                    <BlogText>
                        Price the whole membership system, not only the sign-in screen: data recovery, migration,
                        access rules, billing, testing, customer messages, cutover and the provider&apos;s own fees. Our
                        websites start at $1,500 (Starter), $3,500 (Growth) and $5,000 (Scale). Websites with bookings,
                        payments and a staff or customer portal start at $10,000. Details are on the{" "}
                        <Link href="/pricing" className={sourceLinkClass}>pricing page</Link>, and{" "}
                        <Link href="/blog/webflow-migration-cost" className={sourceLinkClass}>our Webflow migration cost breakdown</Link>{" "}
                        covers what changes the scope on a Webflow move.
                    </BlogText>

                    <BlogHeader>PandaCodeGen terms that go into the signed agreement</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            These terms go in the signed agreement. We publish them here so you can hold any proposal,
                            ours included, against them.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Websites: 30% to start and 70% on delivery. Systems from $10,000: 30% to start, 40% when you can review the working system, and 30% after a live test.",
                            "If we fail to deliver the signed scope, we refund 100% of the fees paid for it and start the refund within 4 to 5 business days.",
                            "15 calendar days of free post-launch support on Starter, and 30 calendar days on Growth, Scale and larger projects.",
                            "Custom-deliverable transfer after full payment; client content remains the client's.",
                            "Reusable PandaCodeGen tools and pre-existing code remain PandaCodeGen property; third-party licenses apply.",
                        ]}
                    />

                    <BlogHeader>Plan the exit before you pick the next tool</BlogHeader>
                    <BlogText>
                        Any managed feature can change, as Shopify merchants found when{" "}
                        <Link href="/blog/shopify-stocky-sunset-date-2026" className={sourceLinkClass}>Stocky shut down</Link>, and custom systems change too, through libraries,
                        infrastructure and the people who maintain them. Separate publishing, identity and paid access
                        in your inventory, and keep an exit plan for each: documented accounts, exportable data and a
                        tested recovery path. That&apos;s the principle behind our{" "}
                        <Link href="/services/webflow" className={sourceLinkClass}>Webflow migration service</Link>, and you can
                        see how it plays out on live builds in our{" "}
                        <Link href="/work" className={sourceLinkClass}>client work</Link>.
                    </BlogText>

                    {postFAQs.length > 0 && (
                        <>
                            <BlogFaq faqs={postFAQs} heading="Frequently asked questions" />
                        </>
                    )}

                    <BlogHeader>Primary sources</BlogHeader>
                    <ul className="mb-12 space-y-3 text-sm text-stone-600">
                        {sources.map((source) => (
                            <li key={source.url}>
                                <a href={source.url} target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>
                                    {source.name}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <h2 className="mb-3 font-serif text-3xl">Get a recovery and migration plan</h2>
                        <p className="mb-6 max-w-2xl leading-relaxed text-stone-300">
                            We will inventory the affected accounts, gates, billing, data and routes before selecting
                            an implementation. Recovery, price and schedule will be scoped from the evidence available.
                            You can also{" "}
                            <Link href="/contact" className="font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">talk to the team directly</Link>.
                        </p>
                        <QuoteModalButton cta="webflow_user_accounts_recovery_plan" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-charcoal hover:bg-stone-100">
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
