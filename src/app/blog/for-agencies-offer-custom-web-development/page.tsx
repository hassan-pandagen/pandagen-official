import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { SIGNED_SCOPE_REFUND } from "@/data/company-facts";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CheckCircle2 } from "@/components/ui/EditorialIcons";
import Link from "next/link";
import dynamicImport from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogList, BlogText, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";

const RelatedPosts = dynamicImport(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = dynamicImport(() => import("@/components/ui/CalModalButton"));

const postId = "for-agencies-offer-custom-web-development";
const postFAQs = blogPosts.find((post) => post.id === postId)?.faqs ?? [];
const canonicalUrl = "https://www.pandacodegen.com/blog/for-agencies-offer-custom-web-development";
const title = "White-Label Web Development Partnership: How to Structure It (2026)";
const description =
    "What white-label web development is, how an agency structures the partnership, what it costs and what to put in writing, with our published partner terms.";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: "/blog/for-agencies-offer-custom-web-development" },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    keywords: [
        "white label web development",
        "white label web design",
        "web development partnership",
        "white label development partner",
        "agency web development partner",
    ],
    openGraph: {
        title,
        description,
        type: "article",
        publishedTime: "2026-03-06",
        modifiedTime: "2026-12-19",
        authors: ["Hassan Jamal"],
        url: canonicalUrl,
        images: [ogImageForPath("/blog/for-agencies-offer-custom-web-development")],
    },
    twitter: { card: "summary_large_image", title, description },
};

const cellClass = "p-4 text-left align-top border-b border-stone-200";

const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": `${canonicalUrl}#article`,
            headline: title,
            image: ogImageUrlForPath("/blog/for-agencies-offer-custom-web-development"),
            description,
            datePublished: "2026-03-06",
            dateModified: "2026-12-19",
            author: {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                name: "Hassan Jamal",
                jobTitle: "Co-founder and Lead Engineer",
                url: "https://www.pandacodegen.com/about/hassan",
                image: { "@type": "ImageObject", url: "https://www.pandacodegen.com/team/hassan.png", width: 400, height: 400 },
                knowsAbout: ["Web development agencies", "Project scoping", "Vendor contracts", "Next.js"],
                sameAs: ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"],
            },
            publisher: { "@id": "https://www.pandacodegen.com/#organization" },
            mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
            articleSection: "Agency partnerships",
            inLanguage: "en-US",
            about: [
                { "@type": "Thing", name: "White-label product", sameAs: ["https://en.wikipedia.org/wiki/White-label_product"] },
                { "@type": "Thing", name: "Web development", sameAs: ["https://en.wikipedia.org/wiki/Web_development"] },
                { "@type": "Thing", name: "Outsourcing", sameAs: ["https://en.wikipedia.org/wiki/Outsourcing"] },
            ],
            citation: [
                { "@type": "WebPage", name: "PandaCodeGen agency partner program (read 19 December 2026)", url: "https://www.pandacodegen.com/partners" },
                { "@type": "WebPage", name: "PandaCodeGen terms (read 19 December 2026)", url: "https://www.pandacodegen.com/terms" },
            ],
            wordCount: 2600,
            timeRequired: "PT13M",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
        },
        {
            "@type": "WebPage",
            name: title,
            "@id": "https://www.pandacodegen.com/blog/for-agencies-offer-custom-web-development#webpage",
            url: "https://www.pandacodegen.com/blog/for-agencies-offer-custom-web-development",
            isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
            breadcrumb: { "@id": "https://www.pandacodegen.com/blog/for-agencies-offer-custom-web-development#breadcrumb" },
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

export default function WhiteLabelDevelopmentGuide() {
    return (
        <>
            <main className="min-h-screen bg-white pb-24 pt-28">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
                <article className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/for-agencies-offer-custom-web-development#breadcrumb"} items={postCrumbs(postId, "White-label development")} />
                    <Link href="/blog" className="mb-8 mt-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-charcoal">
                        <ArrowLeft className="h-4 w-4" /> Back to Insights
                    </Link>

                    <header data-article-hero="split" className="mb-10 border-b border-stone-200 pb-8">
                      <div data-article-hero-copy>
                        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-cognac">Agency delivery</p>
                        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight text-charcoal md:text-6xl">
                            White-Label Web Development Partnership: <span className="italic text-cognac">How to Structure It</span>
                        </h1>
                        <p className="text-lg leading-relaxed text-stone-600" data-speakable="true">
                            White-label web development means an agency sells a custom website under its own brand
                            while a development partner builds it behind the scenes. The agency owns the client and
                            sets the price. Put in writing who signs, who owns the accounts, who handles support, and
                            what the partner may say to the client. Our own offer is on the{" "}
                            <Link href="/partners" className="text-cognac hover:underline">agency partner program page</Link>.
                        </p>
                        <p className="mt-4 text-xs text-stone-500">Partner terms checked against /partners and /terms on December 19, 2026.</p>
                      </div>
                      <div data-article-hero-screen>
                        <BlogCoverFigure id="for-agencies-offer-custom-web-development" />
                      </div>
                    </header>

                    <BlogAuthor
                        name="Hassan Jamal"
                        role="Co-founder and Lead Engineer"
                        postId="for-agencies-offer-custom-web-development" published="2026-03-06"
                        readTime="13 min read"
                        bio="Hassan scopes search-sensitive migrations and partner delivery systems."
                    />

                    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
                        <h2 className="mb-4 text-2xl font-bold text-charcoal">The workable model</h2>
                        <BlogList
                            items={[
                                "Choose referral, white-label or joint delivery, and write down what the client is told.",
                                "Before you quote, find out what they have, what it connects to, who writes the content, what could go wrong in the migration, how it gets signed off, and who supports it afterwards.",
                            ]}
                        />
                    </section>

                    <BlogHeader id="what-is-a-partner">What is a white-label development partner?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            A white-label development partner is a team that builds websites or web apps for an
                            agency&apos;s clients under the agency&apos;s brand and works only through the agency, whether
                            the job is white-label web design, development or both. The agency signs the client, sets the
                            price and stays the client&apos;s contact.
                        </BlogText>
                    </div>

                    <BlogHeader id="worth-it">Is white-label web development worth it for an agency?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            It&apos;s worth it when clients ask for custom builds your team can&apos;t deliver and you&apos;d
                            rather keep the client than send them elsewhere. It needs the most paperwork of the four ways
                            to answer a custom-build request, so compare it with the other three first.
                        </BlogText>
                    </div>
                    <BlogList
                        items={[
                            "Decline the work: no delivery risk, but the client goes looking for a full-service provider and may take the rest of the account with them.",
                            "Place it with an individual freelancer: usually the lowest cost, and the least structure. Availability, scope and accountability rest on one person, so ask how each is covered, and the agency still carries the client relationship.",
                            "Hire in-house: most control and the highest fixed cost, with recruitment time and the question of what the role does between projects.",
                            "Work with a delivery partner under written terms: the agency keeps the client relationship and sets its own price, while scope, capacity and accountability are documented.",
                        ]}
                    />
                    <BlogText>
                        For a sense of freelancer pricing, we read 12 Upwork website-build listings and 12 Fiverr website
                        gigs by hand on December 1, 2026. The cheapest Upwork packages asked $90 to $100 and the largest
                        $200 to $899, and the five Fiverr Pro gigs topped out between $830 and $1,650. Those are asking
                        prices for small packaged builds (the largest Upwork packages cover 8 to 12 pages), not quotes
                        for custom work. What those listings include is compared in our{" "}
                        <Link href="/blog/cheap-web-developer" className="text-cognac hover:underline">guide to hiring a cheap web developer</Link>.
                    </BlogText>

                    <BlogHeader id="what-you-can-sell">What you can offer once you have a delivery partner</BlogHeader>
                    <BlogText>
                        Delivery partners usually take four kinds of work: platform migrations, custom or headless
                        ecommerce, CRM-connected builds (GoHighLevel included) and internal tools. Scope each one by what
                        drives the work, not by page count: distinct templates and integrations for a migration, the
                        order, tax and fulfilment backend for commerce, the field mapping and failure handling for a CRM
                        build, and the data model and logins for an internal tool. If a GoHighLevel client mainly needs
                        a better site, start with{" "}
                        <Link href="/blog/best-website-builder-for-gohighlevel-agencies" className="text-cognac hover:underline">our comparison of website builders for GoHighLevel agencies</Link>.
                        If that client hasn&apos;t chosen a platform, see{" "}
                        <Link href="/blog/gohighlevel-vs-wordpress" className="text-cognac hover:underline">how GoHighLevel and WordPress compare for a website</Link>.
                    </BlogText>

                    <BlogHeader id="models">Referral, white-label or joint venture: which model fits?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            The main difference is who signs the client. In a referral the developer contracts with the
                            client, in white-label the agency does, and in a joint venture both names are on the work.
                            These are the three models on our{" "}
                            <Link href="/partners" className="text-cognac hover:underline">agency partner program</Link>.
                        </BlogText>
                    </div>
                    <div className="my-6 overflow-x-auto rounded-xl border border-stone-200" tabIndex={0} role="region" aria-label="Partnership models compared">
                        <table className="w-full min-w-[720px] border-collapse text-left text-sm leading-relaxed">
                            <caption className="sr-only">Referral, white-label and joint venture models: who signs the client, what the agency earns and what it commits to</caption>
                            <thead className="bg-stone-100 text-charcoal">
                                <tr><th scope="col" className={cellClass}>Model</th><th scope="col" className={cellClass}>Who signs the client</th><th scope="col" className={cellClass}>What the agency earns</th><th scope="col" className={cellClass}>Commitment</th></tr>
                            </thead>
                            <tbody className="text-stone-700">
                                <tr><th scope="row" className={cellClass}>Referral</th><td className={cellClass}>PandaCodeGen</td><td className={cellClass}>15% commission on the final sale, paid net-14 after client payment</td><td className={cellClass}>No minimum leads, no contract, no quota</td></tr>
                                <tr><th scope="row" className={cellClass}>White-label</th><td className={cellClass}>The agency</td><td className={cellClass}>The agency&apos;s own markup on our fixed scope (published example: 35%)</td><td className={cellClass}>One pilot project, then no minimums</td></tr>
                                <tr><th scope="row" className={cellClass}>Joint venture</th><td className={cellClass}>Agreed in writing for each jointly sourced client</td><td className={cellClass}>50/50 revenue split on jointly sourced clients</td><td className={cellClass}>Ongoing relationship with co-branded deliverables</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <p className="mb-6 text-xs text-stone-500">Terms as published on <Link href="/partners" className="text-cognac hover:underline">/partners</Link>, read December 19, 2026.</p>
                    <BlogText>
                        Whether the client knows a partner exists is the agency&apos;s decision. On white-label work we
                        communicate only with the agency under a mutual NDA and never contact the client, but
                        procurement rules, the access the work needs or the client&apos;s own contract can require
                        disclosure, so don&apos;t promise a client they&apos;ll never know.
                    </BlogText>

                    <BlogHeader id="cost">How much does white-label web development cost?</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            On our terms, the agency pays our fixed-scope quote and adds its own markup. In the example
                            on /partners, a 35% markup turns our $3,500 into a $4,725 client price, a 25.9% gross margin on
                            that sale before the agency&apos;s own costs. That&apos;s arithmetic on one example, not a
                            promised margin.
                        </BlogText>
                    </div>
                    <BlogText>
                        Our <Link href="/pricing" className="text-cognac hover:underline">public starting prices</Link>{" "}
                        are websites from $1,500 (Starter), $3,500 (Growth) and $5,000 (Scale), and websites with
                        bookings, payments and a staff or customer portal from $10,000, with{" "}
                        <Link href="/services/custom-engineering" className="text-cognac hover:underline">larger custom engineering work</Link>{" "}
                        scoped separately. A partner quote is fixed per project. The agency sets its retail price and
                        covers its own sales, management, revisions, payment fees and support from the difference.
                    </BlogText>

                    <BlogHeader id="fit-check">Run a fit check before the agency quotes</BlogHeader>
                    <BlogText>
                        Six things need answers before a number goes out, because a quote written without them is a
                        guess with a decimal point.
                    </BlogText>
                    <BlogList
                        items={[
                            "Who currently controls the platform, domain, hosting, code, CMS, analytics, consent tool and vendor accounts.",
                            "A list of every page, template, language, piece of content, image, product, user role and integration.",
                            "URLs and search-sensitive assets that must remain stable or receive page-level redirects.",
                            "Design source, copy, accessibility level, browser and device coverage, and editor workflow.",
                            "Performance method, representative pages, mobile and desktop profiles, and acceptance remedy.",
                            "Launch, rollback, training, support, exclusions, dependencies, change control, and decision owners.",
                        ]}
                    />
                    <InsightBox variant="warning" label="Signals worth slowing down for">
                        Uncapped hourly billing. Scope that stays vague after questions. Reluctance to put disclosure and
                        client-contact rules in writing. A price or a delivery date offered before anyone has seen the
                        current site, the inventory or the integrations. Any promise about rankings, traffic or revenue.
                        Revision limits set by count alone, with no reference to whether the work met the agreed scope.
                    </InsightBox>

                    <BlogHeader id="steps">How a white-label engagement runs, step by step</BlogHeader>
                    <BlogList
                        items={[
                            "Brief: the agency sends the client type, requirements, deadlines, existing assets and platform, and a budget range if one exists.",
                            "NDA: a mutual NDA is signed before any client detail is shared.",
                            "Quote: we aim to return a fixed-scope quote within one to two business days, subject to how complete the brief is. The agency then sets its own price and signs the client.",
                            "Pilot: the first project is a single pilot, so both sides can test the working relationship.",
                            "Build and review: a staging URL and weekly check-ins. The agency reviews each stage before the client sees it, and client changes route through the agency.",
                            "Handoff: a full source-code handoff into the agency's GitHub, Vercel and domain, with documentation for whoever edits the site.",
                        ]}
                    />
                    <BlogText>
                        The offer itself, with all three models, is on our{" "}
                        <Link href="/partners" className="text-cognac hover:underline">white-label partner page</Link>.
                    </BlogText>

                    <BlogHeader id="matrix">Put this responsibility matrix in writing</BlogHeader>
                    <BlogText>
                        Each lane below needs a named owner before the project starts. Keep it in one reusable document,
                        not a fresh email thread per project, because the lane nobody claimed is the one that
                        fails at handover.
                    </BlogText>
                    <BlogList
                        items={[
                            "Sales: who makes claims, sends the proposal, signs the client, and collects payment.",
                            "Discovery: who verifies requirements and who can approve assumptions or exclusions.",
                            "Delivery: who designs, writes, develops, supplies content, configures vendors, and runs QA.",
                            "Accountability: who performs the work, and who responds when something breaks after launch.",
                            "Communication: meeting cadence, escalation path, response expectations, and whether developers attend client calls.",
                            "Acceptance: who confirms test conditions, records defects, approves launch, and signs handoff.",
                            "Aftercare and change control: which team receives incidents, which requests are support and which are billable, and who approves new scope in writing.",
                        ]}
                    />
                    <BlogText>
                        The{" "}
                        <Link href="/blog/website-developer-agency" className="text-cognac hover:underline">guide to choosing a development agency</Link>{" "}
                        sets out what a client-side buyer tends to ask for in the same paperwork.
                    </BlogText>

                    <BlogHeader id="ownership">Ownership and account control</BlogHeader>
                    <BlogText>
                        Client content, data, brand assets, and{" "}
                        <Link href="/blog/do-you-own-your-website" className="text-cognac hover:underline">client-controlled accounts</Link>{" "}
                        remain the client&apos;s.
                        Rights in paid custom deliverables transfer or are licensed only as the accepted terms state.
                        PandaCodeGen retains reusable internal tools, templates, know-how, and pre-existing code.
                        Third-party components keep their original licenses. Every partnership includes a mutual NDA and
                        a full source-code handoff.
                    </BlogText>
                    <BlogText>
                        Domain, hosting, repository, CMS, analytics, payment, CRM, and email accounts should be created
                        under client-controlled identities when that is the agreed model. If the agency manages them,
                        document access, billing, security, transfer, suspension, and exit procedures. &ldquo;No lock-in&rdquo;
                        should mean a tested handoff, not a slogan.
                    </BlogText>
                    <BlogText>
                        The agency can describe the finished build without explaining its supply chain: built to the
                        agreed scope, editable by the client within the editor and roles that were built, and with
                        hosting and vendor costs itemised in the scope.
                    </BlogText>

                    <BlogHeader id="terms">Commercial terms for a PandaCodeGen project</BlogHeader>
                    <BlogText>
                        These are the terms a partner agency is quoting on top of, checked December 19, 2026. Every line
                        is subject to the signed contract, and the full wording lives on our{" "}
                        <Link href="/terms" className="text-cognac hover:underline">terms page</Link>, which governs if
                        the two pages ever disagree.
                    </BlogText>
                    <BlogList
                        items={[
                            "Websites from $1,500 are paid 30 percent at onboarding and 70 percent at launch.",
                            "Websites with bookings, payments and a staff or customer portal, from $10,000, are paid 30 percent to start, 40 percent when the working system is ready to review, and 30 percent after the booking system passes a live test and the site launches.",
                            `This commitment applies when your agency agreement includes our standard refund policy. ${SIGNED_SCOPE_REFUND} Our terms page notes that the receiving bank or payment provider controls settlement timing, which may take up to 10 to 12 business days.`,
                            "Starter builds include 15 calendar days of post-launch support; Growth, Scale and upgraded projects include 30, starting the day the site goes live. Any bug in the work we delivered, or anything missing from the agreed scope, is fixed at no extra charge, even after that period.",
                            "New features and out-of-scope work use written change control and an agreed fixed, hourly, or other billing model.",
                        ]}
                    />
                    <BlogText>
                        The agency&apos;s own retail number and dates sit on top of those terms. Two references help when
                        that number is set:{" "}
                        <Link href="/blog/how-much-does-a-website-cost" className="text-cognac hover:underline">what shapes the cost of a custom website</Link>{" "}
                        and{" "}
                        <Link href="/blog/how-long-does-a-custom-website-take" className="text-cognac hover:underline">how long a custom build takes</Link>.
                    </BlogText>

                    <BlogHeader id="after-launch">The part most partnerships get wrong: what happens after launch</BlogHeader>
                    <div data-speakable="true">
                        <BlogText>
                            Build scope gets negotiated carefully and the month after launch usually gets a sentence.
                            That is the wrong way round, because the build ends and the relationship does not. A client
                            who emails at nine in the evening about a broken contact form is emailing{" "}
                            <strong>the agency</strong>, not the delivery partner they have never heard of.
                        </BlogText>
                        <BlogText>
                            Ongoing maintenance is also where a reseller relationship becomes worth having. A one-off
                            build is a one-off margin; a monthly retainer covering hosting oversight, dependency and
                            security updates, content changes and small improvements is recurring revenue the agency
                            owns. Agree three things in writing before launch, not after the first incident.
                        </BlogText>
                        <BlogList
                            items={[
                                "Who triages, and who fixes. These are different jobs. An agency can reasonably own first response (reproduce it, establish urgency, tell the client something true within an hour) while the partner owns the code fix. Agreeing that split is most of the value, because it decides what the agency has to be able to do itself.",
                                "What counts as a defect versus a change. A form that never worked is a defect. A form that now needs a new field is a change, and it is billable. Without that line written down, every request arrives as a warranty claim and the margin disappears.",
                                "Response expectations, in hours, and who is on the hook outside working days. Publish something you can actually meet rather than something that sounds reassuring, because the first missed response is what a client remembers.",
                            ]}
                        />
                        <InsightBox variant="info">
                            The support included with a build is a defined window, not an open-ended arrangement, and it
                            is stated in the project terms rather than assumed. <strong>Decide before launch what happens
                            the day after it ends</strong>: whether the agency sells its own retainer and calls on the partner for
                            code work, whether ongoing work is quoted separately each time, or whether the client is
                            handed over entirely. All three are legitimate. Not choosing is the one that damages the
                            client relationship the agency spent the project protecting.
                        </InsightBox>
                    </div>

                    <BlogHeader id="acceptance">Quality acceptance without universal guarantees</BlogHeader>
                    <BlogText>
                        Where the signed scope includes PandaCodeGen&apos;s 90+ <Link href="/blog/how-to-achieve-100-pagespeed" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">Lighthouse</Link> target, name the representative
                        pages, mobile and desktop profiles, environment, exclusions, three-run method, acceptance
                        threshold, and remedy. A lab score is not a ranking, traffic, conversion, or revenue guarantee.
                    </BlogText>
                    <BlogList
                        items={[
                            "Crawl and compare the approved old and new URL inventories.",
                            "Test forms, CRM writes, calendars, payments, analytics, consent states, errors, and notifications.",
                            "Verify responsive behavior, keyboard paths, labels, focus, contrast, and content states.",
                            "Record releases, versions, environment, test evidence, known limitations, and rollback steps.",
                        ]}
                    />
                    <BlogText>
                        Two explainers are worth attaching when acceptance is drafted:{" "}
                        <Link href="/blog/core-web-vitals-explained" className="text-cognac hover:underline">Core Web Vitals explained</Link>{" "}
                        for how lab and field measurement differ, and{" "}
                        <Link href="/blog/will-migrating-hurt-my-seo" className="text-cognac hover:underline">what happens to search visibility during a migration</Link>{" "}
                        for the URL-level checks that belong in the test plan.
                    </BlogText>

                    <BlogHeader id="start">How to start without overselling</BlogHeader>
                    <BlogText>
                        Bring one real opportunity to a{" "}
                        <Link href="/partners" className="text-cognac hover:underline">partner fit audit</Link>. PandaCodeGen can
                        return a{" "}
                        <Link href="/services/wordpress-migration" className="text-cognac hover:underline">migration plan</Link>,
                        assumptions, exclusions, evidence needed, proposed acceptance method, and a project-specific
                        quote. The agency can then decide whether to refer, propose a joint venture, or run a
                        documented white-label engagement.
                    </BlogText>
                    <BlogText>
                        If you&apos;re still comparing partners, our{" "}
                        <Link href="/blog/top-custom-web-development-agencies-usa-2026" className="text-cognac hover:underline">shortlist of US custom development agencies</Link>{" "}
                        shows how other teams describe scope and fit. When a live opportunity is ready, the{" "}
                        <Link href="/contact" className="text-cognac hover:underline">contact form</Link> is the fastest route in.
                    </BlogText>

                    <section className="my-12 rounded-2xl bg-charcoal p-8 text-white">
                        <CheckCircle2 className="mb-5 h-11 w-11 text-cognac" />
                        <h2 className="mb-3 font-serif text-3xl">Scope a real partner opportunity</h2>
                        <p className="mb-6 leading-relaxed text-stone-300">
                            We will review the current site, client requirements, migration risks, responsibility split,
                            acceptance method, and handoff before either party promises price or timing.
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
