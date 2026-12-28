import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CheckCircle2, ClipboardList, GitPullRequest, Rocket } from "@/components/ui/EditorialIcons";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogList, BlogQuote, BlogText, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import { startingPrice } from "@/data/company-facts";
import { MIGRATION_PROJECT_DETAILS } from "@/data/migration-projects";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = dynamicImport(() => import("@/components/ui/CalModalButton"));

const postId = "how-long-does-a-custom-website-take";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = `https://www.pandacodegen.com/blog/${postId}`;
const title = "How Long Does It Take to Build a Website? Custom Timeline (2026)";
const description =
    "Once content is ready, allow 1 to 2 weeks for up to 7 pages, 2 to 4 weeks for 8 to 20 pages and 3 to 6 weeks for larger sites. See what affects timing.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: `/blog/${postId}` },
    keywords: [
        "how long does it take to build a website",
        "how long does a custom website take",
        "website development timeline",
        "website design timeline",
        "website build timeline",
        "website development schedule",
        "website migration timeline",
        "how fast can a website be built",
        "custom website timeline",
        "can a website be built in a week",
        "website redesign timeline",
    ],
    robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-06-03",
        modifiedTime: "2026-12-28",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/how-long-does-a-custom-website-take")],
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
            image: ogImageUrlForPath("/blog/how-long-does-a-custom-website-take"),
            description,
            datePublished: "2026-06-03",
            dateModified: "2026-12-28",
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
            articleSection: "Project planning",
            inLanguage: "en-US",
            wordCount: 2107,
            timeRequired: "PT11M",
            about: [
                { "@type": "Thing", name: "Web development", sameAs: ["https://en.wikipedia.org/wiki/Web_development"] },
                { "@type": "Thing", name: "Project planning", sameAs: ["https://en.wikipedia.org/wiki/Project_planning"] },
                { "@type": "Thing", name: "Website build timeline" },
                { "@type": "Thing", name: "Content readiness" },
            ],
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
        },
        {
            "@type": "WebPage",
            "@id": `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            datePublished: "2026-06-03",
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

export default function WebsiteTimelineGuide() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={`${canonicalUrl}#breadcrumb`} items={postCrumbs(postId, "Website timeline")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Project planning</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            How Long Does a Custom Website Take? <span className="italic text-cognac">1 to 6 Weeks for Most Sites</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            A custom website takes about 1 to 2 weeks for up to 7 pages, 2 to 4 weeks for 8 to 20
                            pages, and 3 to 6 weeks for larger sites or stores, counted from signed scope to launch
                            with the content ready. Migrations and sites with bookings, payments or a portal take
                            longer and are scoped individually. The signed scope sets the actual date.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">Schedule and offer reviewed December 17, 2026.</p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="how-long-does-a-custom-website-take" />
                      </div>
                    </header>

                    <BlogAuthor
                        name="Hassan Jamal"
                        role="Co-founder and Lead Engineer"
                        postId="how-long-does-a-custom-website-take" published="2026-06-03"
                        readTime="11 min read"
                        bio="Hassan scopes the migrations, the integrations, and what has to be true before a release is accepted."
                        linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/"
                    />

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">The useful short answer</h2>
                        <BlogList
                            items={[
                                "Content readiness and review speed decide much of the date, alongside the build itself.",
                                "A migration adds work: listing every URL, mapping redirects, checking the new pages match the old, fixing analytics, the switchover itself, and watching it afterwards.",
                                "Selling online or building an application adds more: the data, payments, who is allowed to do what, integrations, security, and every state the thing can be in.",
                                "The contract should state dependencies, review windows, change control, acceptance and what moves the date.",
                                "PandaCodeGen confirms the actual schedule only after the fit audit and accepted scope.",
                            ]}
                        />
                    </section>

                    <div className="my-8 grid gap-4 sm:grid-cols-3">
                        {[
                            { icon: ClipboardList, title: "Define", body: "What you have, what you need, who owns each part, and what is not included." },
                            { icon: GitPullRequest, title: "Build and review", body: "Design, content, implementation, integrations and controlled approvals." },
                            { icon: Rocket, title: "Prove and release", body: "Testing, sign-off, the switchover, monitoring, handover, and how to reverse it." },
                        ].map(({ icon: Icon, title: cardTitle, body }) => (
                            <div key={cardTitle} className="rounded-xl border border-stone-200 bg-stone-50 p-5">
                                <Icon className="mb-3 h-11 w-11 text-cognac" />
                                <h3 className="mb-2 font-bold text-charcoal">{cardTitle}</h3>
                                <p className="text-sm leading-relaxed text-stone-600">{body}</p>
                            </div>
                        ))}
                    </div>

                    <BlogHeader>How many hours does it take to build a website?</BlogHeader>
                    <BlogText>
                        Hours don&apos;t predict a launch date, so we quote a fixed price and a calendar range, not an
                        hourly estimate. Calendar duration is not developer hours divided by eight. A project quoted at several months
                        is rarely that many months of building. The gaps are where the time goes: a queue in front of
                        you, a review that takes four days to come back, an export nobody has requested from the old
                        platform, a decision waiting on someone who is in meetings all week. The schedule has to
                        include active work, dependency lead time, review windows, vendor response, rework, release
                        constraints and agreed contingency. Some work can overlap; dependencies on the critical path
                        cannot.
                    </BlogText>
                    <BlogList
                        items={[
                            "The work itself: discovery, design, content, development, migration, integrations, testing and documentation.",
                            "What you are waiting on: logins, accounts, exports from the old system, copy, images, legal review, vendor access, and decisions from people who are busy.",
                            "Review: named approver, response window, consolidated feedback and permitted revision rounds.",
                            "Release day: freeze changes, take backups, switch DNS, turn on redirects, load the production credentials, run the checks, keep the rollback ready, and watch it.",
                            "Change: how a new feature, page, integration or approval round changes price and schedule.",
                        ]}
                    />

                    <BlogQuote>
                        A brochure site and a commerce rebuild do not share one honest duration. The schedule follows the dependencies, not the project type.
                    </BlogQuote>

                    <BlogHeader>Typical timelines by project size</BlogHeader>
                    <BlogText>
                        These are the website development timelines we plan around for a custom site built by our
                        team, not commitments. Building it yourself on a template builder is a different job, so
                        these ranges don&apos;t apply to it. The dates that bind either side are the ones
                        written into the accepted project terms after scoping, because the drivers in the right-hand column
                        vary enormously between projects. The same tier names appear on our{" "}
                        <Link href="/pricing" className="text-cognac hover:underline font-medium">pricing page</Link>, with the
                        deliverable side described in{" "}
                        <Link href="/blog/custom-website-5000-whats-included" className="text-cognac hover:underline font-medium">what a Scale statement of work can include</Link>{" "}
                        and the cost inputs in our{" "}
                        <Link href="/blog/how-much-does-a-website-cost" className="text-cognac hover:underline font-medium">website cost guide</Link>.
                        Commerce scope is set out on our{" "}
                        <Link href="/services/ecommerce" className="text-cognac hover:underline font-medium">ecommerce engineering</Link> page.
                    </BlogText>
                    <div className="my-6 overflow-x-auto" tabIndex={0} role="region" aria-label="Table: Typical timelines by project size">
                        <table className="w-full min-w-[560px] border-collapse text-sm">
                            <thead>
                                <tr className="bg-stone-100 text-left">
                                    <th className="border border-stone-300 px-4 py-3 font-bold text-charcoal">Project</th>
                                    <th className="border border-stone-300 px-4 py-3 font-bold text-charcoal">Typical planning range</th>
                                    <th className="border border-stone-300 px-4 py-3 font-bold text-charcoal">What drives it</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <th scope="row" className="row-head border border-stone-300 px-4 py-3 font-medium">Landing page on a site you already have (from {startingPrice('Landing page')})</th>
                                    <td className="border border-stone-300 px-4 py-3">5 business days</td>
                                    <td className="border border-stone-300 px-4 py-3">Your design and words being ready</td>
                                </tr>
                                <tr>
                                    <th scope="row" className="row-head border border-stone-300 px-4 py-3 font-medium">Starter, up to 7 pages (from {startingPrice('Starter')})</th>
                                    <td className="border border-stone-300 px-4 py-3">1 to 2 weeks</td>
                                    <td className="border border-stone-300 px-4 py-3">Design back and forth</td>
                                </tr>
                                <tr className="bg-stone-50">
                                    <th scope="row" className="row-head border border-stone-300 px-4 py-3 font-medium">Growth, 8 to 20 pages or 51 to 500 products (from {startingPrice('Growth')})</th>
                                    <td className="border border-stone-300 px-4 py-3">2 to 4 weeks</td>
                                    <td className="border border-stone-300 px-4 py-3">Content readiness</td>
                                </tr>
                                <tr>
                                    <th scope="row" className="row-head border border-stone-300 px-4 py-3 font-medium">Scale, more than 20 pages or more than 500 products (from {startingPrice('Scale')})</th>
                                    <td className="border border-stone-300 px-4 py-3">3 to 6 weeks</td>
                                    <td className="border border-stone-300 px-4 py-3">Catalog, integrations, content</td>
                                </tr>
                                <tr className="bg-stone-50">
                                    <th scope="row" className="row-head border border-stone-300 px-4 py-3 font-medium">Complex migration</th>
                                    <td className="border border-stone-300 px-4 py-3">Scoped individually; may exceed 6 weeks</td>
                                    <td className="border border-stone-300 px-4 py-3">Content volume, redirects</td>
                                </tr>
                                <tr>
                                    <th scope="row" className="row-head border border-stone-300 px-4 py-3 font-medium">Website with bookings, payments and a portal (from $10,000)</th>
                                    <td className="border border-stone-300 px-4 py-3">Scoped individually</td>
                                    <td className="border border-stone-300 px-4 py-3">Integrations, payment tests, a live booking test</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader>Is $1,500 a good price for a website?</BlogHeader>
                    <BlogText>
                        For a custom site of up to 7 pages, {startingPrice('Starter')} is our Starter price, and it
                        takes 1 to 2 weeks with ready content. It includes a content editor for your words, images,
                        business details and blog posts, set up and documented, with training. More pages, more than 50 products or more
                        than one language move a site into Growth or Scale. Our breakdown of{" "}
                        <Link href="/blog/custom-website-5000-whats-included" className="text-cognac hover:underline font-medium">what a $5,000 custom website includes</Link>{" "}
                        shows the next step up.
                    </BlogText>

                    <BlogHeader>What does a $10,000 website look like?</BlogHeader>
                    <BlogText>
                        At {"$10,000"} and up, the website comes with a business system: a staff or customer portal,
                        online bookings and payments, and automatic confirmation, reminder and follow-up emails. It&apos;s
                        paid 30 percent to start, 40 percent when the working system is ready to review, and the last
                        30 percent after the booking system passes a live booking test and the site launches. The
                        timeline is scoped individually. {MIGRATION_PROJECT_DETAILS.aStepAboveMedical.buildTime} The accounts stay in your name; our guide to{" "}
                        <Link href="/blog/do-you-own-your-website" className="text-cognac hover:underline font-medium">what website ownership covers</Link>{" "}
                        lists what you should hold at handover.
                    </BlogText>

                    <BlogHeader>How long does a small business website take?</BlogHeader>
                    <BlogText>
                        A small business website with up to 7 pages and ready content usually takes 1 to 2 weeks with
                        us. Design rounds and your review decide where in that range you land. With 8 to 20 pages it&apos;s
                        2 to 4 weeks, and the date depends on how fast the copy and images arrive and how quickly
                        someone can approve them.
                    </BlogText>

                    <BlogHeader>How long does a redesign or migration take?</BlogHeader>
                    <BlogText>
                        A <Link href="/services/website-redesign" className="text-cognac hover:underline">redesign that keeps your URLs and content</Link> can fit the same ranges as a new site. A migration adds
                        a URL inventory, redirect mapping, content moves, analytics checks and monitoring after the
                        switch, so we scope it individually, and a large one can run past 6 weeks. The MyCustomPatches
                        rebuild below, a decade-old WordPress store moved to Next.js, is one example.
                    </BlogText>

                    <BlogHeader>What makes a website take longer?</BlogHeader>
                    <BlogText>
                        Page count gives you the range. Unique templates and states move the date inside it, and after that it&apos;s how soon your content is ready. Seven signals are worth pricing separately. The two most often left out of a first estimate are redirect mapping and search continuity, and both get discovered late enough to hurt.
                    </BlogText>
                    <BlogList
                        items={[
                            "Unique templates and states, not only raw page count.",
                            "Writing new content, moving the old, cleaning it up, translating it, setting who can edit what, and getting someone who knows the subject to check it.",
                            "Setting up the content types, preview, the publishing flow, roles, the import, and training whoever will use it.",
                            "Forms, CRM, calendars, search, maps, authentication, payments, tax, shipping and external APIs.",
                            "Accessibility target, browser and device matrix, security review and performance acceptance.",
                            "URL changes, redirect mapping, structured data, analytics continuity and search monitoring.",
                            "Legacy data quality, undocumented behavior, rate limits and vendor approval or certification.",
                        ]}
                    />
                    <BlogText>
                        The redirect and search-continuity items in that list are the ones most often left out of a
                        first estimate. Our{" "}
                        <Link href="/blog/website-migration-cost-2026" className="text-cognac hover:underline font-medium">migration cost assessment</Link>{" "}
                        breaks that work down, our article on{" "}
                        <Link href="/blog/will-migrating-hurt-my-seo" className="text-cognac hover:underline font-medium">what happens to search visibility during a migration</Link>{" "}
                        covers the monitoring it needs, and our{" "}
                        <Link href="/services/wordpress-migration" className="text-cognac hover:underline font-medium">WordPress migration service</Link>{" "}
                        page describes how we run it.
                    </BlogText>

                    <BlogHeader>A phase-based estimate is safer than one headline number</BlogHeader>
                    <BlogText>
                        Five phases, each with the evidence that closes it and the dependency that usually blocks it. A schedule that names its dependencies and their owners describes real work. Read the third column first, because that is where your own schedule will slip.
                    </BlogText>
                    <div className="my-8 overflow-x-auto rounded-2xl border border-stone-200" tabIndex={0} role="region" aria-label="Table: A phase-based estimate is safer than one headline number">
                        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                            <thead className="bg-stone-100 text-charcoal">
                                <tr>
                                    <th className="p-4 font-bold">Phase</th>
                                    <th className="p-4 font-bold">Exit evidence</th>
                                    <th className="p-4 font-bold">Common dependency</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-200 text-stone-700">
                                <tr><th scope="row" className="row-head p-4 font-semibold">Discovery</th><td className="p-4">Approved inventory, risks, requirements and acceptance method</td><td className="p-4">Access and decision owners</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-semibold">Content and design</th><td className="p-4">Approved components, routes, states and content</td><td className="p-4">Copy, assets and consolidated review</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-semibold">Implementation</th><td className="p-4">Testable release matching the accepted scope</td><td className="p-4">Credentials, vendors and data</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-semibold">QA and acceptance</th><td className="p-4">Recorded functional, responsive, accessibility, security and performance results</td><td className="p-4">Stable scope and test environment</td></tr>
                                <tr><th scope="row" className="row-head p-4 font-semibold">Cutover and handoff</th><td className="p-4">Production checks, monitoring, documentation and transfer</td><td className="p-4">Launch authority and rollback owners</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <BlogHeader>What the MyCustomPatches example does and does not show</BlogHeader>
                    <BlogText>
                        The owner of MyCustomPatches, an independent client, confirmed a delivery time of about 22 days on July 21, 2026. That rebuild moved a decade-old WordPress store to Next.js and involved 13 templates, with zero downtime recorded at cutover. Our record doesn&apos;t say whether those were calendar or business days. To estimate your own timeline, compare how many layouts you need, which content is ready and who can sign off on the work. See the{" "}
                        <Link href="/work/mycustompatches" className="text-cognac hover:underline font-medium">MyCustomPatches project page</Link>, and the
                        rest of our{" "}
                        <Link href="/work" className="text-cognac hover:underline font-medium">delivered projects</Link>{" "}
                        show how differently the same phase list plays out.
                    </BlogText>
                    <InsightBox variant="info" label="How to make an example comparable">
                        Compare inventory, unique templates, content readiness, integrations, data migration, review
                        rounds, acceptance, calendar versus business days, pauses and launch definition. A number
                        without those fields is a story, not an estimate.
                    </InsightBox>

                    <BlogHeader>Client delays are not the only source of delay</BlogHeader>
                    <BlogText>
                        Content and approvals can be critical dependencies, but it is unfair and inaccurate to say most
                        waiting is always the client&apos;s fault. An agency can delay discovery, design, implementation,
                        QA, communication or rework. A vendor can delay access or approval. The schedule should expose
                        every dependency and owner instead of assigning blame in advance.
                    </BlogText>

                    <BlogHeader>An example of a project that is slow for good reasons</BlogHeader>
                    <BlogText>
                        Not every long timeline is a failure of process, and it would be dishonest to imply otherwise on
                        a page selling speed. One current build, <Link href="/services/medical-website-design" className="text-cognac hover:underline">a site for a medical practice</Link>, is
                        taking a while, and every reason for it is a good one. We cannot use stock photography, because
                        the whole proposition rests on this practitioner&apos;s own work and their own results. The owner
                        sees patients all day, so each round of feedback realistically comes back the next day rather
                        than the same afternoon. The copy is medically sensitive and has to be correct, which means it
                        gets checked properly rather than quickly.
                    </BlogText>
                    <BlogText>
                        That project should be slow. Compressing it would mean using someone else&apos;s photographs,
                        accepting less review on clinical wording, or pretending an owner with a full clinic can turn
                        feedback around in an hour. The useful question is never how fast a site can be built in the
                        abstract. It is which parts of your particular project genuinely cannot be hurried, and whether
                        the schedule in front of you is honest about them.
                    </BlogText>

                    <BlogHeader>What “content ready” means</BlogHeader>
                    <BlogText>
                        Content readiness is a common reason a Growth-tier date moves, more often than anything on the engineering side. Ready means an approved page inventory, copy that is final or clearly staged with a named approver, licensed media, structured business data, decided SEO choices, and an agreed plan for what is still missing. The named approver is the part that is usually skipped and always needed.
                    </BlogText>
                    <BlogList
                        items={[
                            "Approved page inventory, navigation and target audience.",
                            "Final or clearly staged copy with a named subject-matter approver.",
                            "Licensed images, video, logos, icons, testimonials and attribution.",
                            "Product, service, team, location, policy and contact data in an agreed format.",
                            "SEO decisions for titles, descriptions, headings, URLs, redirects and structured data.",
                            "A plan for missing content, including whether placeholders can reach production.",
                        ]}
                    />

                    <BlogHeader>You do not need a finished design to start</BlogHeader>
                    <BlogText>
                        You need your content and a direction, and the direction can be loose: a clear vision, a few
                        reference sites or &quot;surprise us&quot; all work, and none of them change the price. A finished
                        design isn&apos;t what sets your website design timeline; whether the words and images exist and
                        someone can approve them is. Waiting until the design is settled in your head just moves the
                        waiting earlier, where nobody tracks it.
                    </BlogText>

                    <BlogHeader>Can I speed up my website project?</BlogHeader>
                    <BlogText>
                        Yes. Send final copy and images before design starts, name one person who approves each page,
                        put each round of feedback in one reply, and decide on integrations early. Those four steps
                        save more time than anything on our side. Don&apos;t shrink testing: the quality checks below
                        stay in every rush plan.
                    </BlogText>

                    <BlogHeader>Can a site launch in one week?</BlogHeader>
                    <BlogText>
                        Yes, at the fast end of Starter, with ready content. If you have a deadline next week, send us your content, the pages you need and the name of the person who can approve them. We’ll tell you what we can launch in time, what can follow later and what any extra hours cost. We include time to test forms, links and the mobile layout before launch.
                    </BlogText>

                    <BlogHeader>Quality gates that should not be removed to save time</BlogHeader>
                    <BlogText>
                        We take on rush projects when the schedule leaves room for testing. For a campaign launch, for example, we can put the offer and booking form live first and add the resource library later. These six checks still belong in the launch plan.
                    </BlogText>
                    <BlogList
                        items={[
                            "Try a booking, a failed payment and a form submission. Check which messages reach the customer and your team.",
                            "Use the site on a phone and with a keyboard. Check labels, contrast and where the focus moves.",
                            "Review account permissions, software updates and how the site protects private information.",
                            "Follow old links, test redirects and check which pages search engines can find.",
                            "Measure the agreed pages on mobile and desktop using the same test settings.",
                            "Confirm backups, launch steps, monitoring, account access and how to restore the previous version."
                        ]}
                    />
                    <BlogText>
                        Allow time to fix a slow page and run the same test again. Our guide to{" "}
                        <Link href="/blog/how-to-speed-up-your-website" className="text-cognac hover:underline font-medium">speeding up a website</Link>{" "}
                        and our explainer on{" "}
                        <Link href="/blog/core-web-vitals-explained" className="text-cognac hover:underline font-medium">Core Web Vitals</Link>{" "}
                        explain what to measure.
                    </BlogText>

                    <BlogHeader>What PandaCodeGen puts into the schedule</BlogHeader>
                    <BlogText>
                        The signed scope should state the project start condition, milestones, deliverables,
                        dependencies, business-day definition, review windows, change control, acceptance, launch,
                        support start, pause conditions and remedies. Websites are paid 30 percent at onboarding and 70
                        percent at launch. Websites with bookings, payments and a portal are paid 30 percent to start,
                        40 percent when the working system is ready to review, and 30 percent after a live booking test
                        and launch. The accepted contract controls each project.
                    </BlogText>
                    <BlogText>
                        Starter and landing page support is 15 calendar days and Growth or Scale support is 30 calendar days under the
                        agreed coverage and start date. Support does not silently add new features or third-party
                        changes to the original schedule. Our{" "}
                        <Link href="/services/custom-engineering" className="text-cognac hover:underline font-medium">custom engineering service</Link>{" "}
                        page describes the delivery process those clauses sit on, and our article on{" "}
                        <Link href="/blog/do-you-own-your-website" className="text-cognac hover:underline font-medium">what website ownership actually covers</Link>{" "}
                        explains what the handoff at the end should transfer.
                    </BlogText>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <CheckCircle2 className="mb-5 h-11 w-11 text-cognac" />
                        <h2 className="mb-3 font-serif text-3xl">Get a schedule for your project</h2>
                        <p className="mb-6 leading-relaxed text-stone-300">
                            We will agree the work, what we need from you, review dates, testing, launch and handover, then give you a schedule for your project.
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
