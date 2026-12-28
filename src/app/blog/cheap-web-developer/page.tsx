import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { datasetSchemas } from "@/data/datasets";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SearchCheck, ShieldCheck } from "@/components/ui/EditorialIcons";
import Link from "next/link";
import lazyLoad from "next/dynamic";
import type { Metadata } from "next";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogAuthor, BlogHeader, BlogList, BlogQuote, BlogText, InsightBox } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";

export const dynamic = "force-static";

// 30 Nov 2026: full rewrite. Google had discovered this URL but never crawled it, and the old
// version repeated five other posts (price buckets, our tiers, ownership, agencies, migration).
// This version does one job: vetting and comparing cheap developers. Everything else links out.
// Facts: prices and page counts from /pricing, hours and references from home-content.ts,
// refund line from /terms, case-study facts from /work. No invented numbers.

const cheapDevFAQs = blogPosts.find((post) => post.id === "cheap-web-developer")?.faqs ?? [];
const RelatedPosts = lazyLoad(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = lazyLoad(() => import("@/components/ui/CalModalButton"));

const title = "Cheap Web Developer? 11 Questions to Ask Before You Pay";
const description =
  "Hiring a cheap web developer can backfire. Check ownership, deposits and red flags with these 11 questions before you pay. Custom sites start at $1,500.";
const modified = "2026-11-30T00:00:00-05:00";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/blog/cheap-web-developer" },
  keywords: [
    "cheap web developer",
    "affordable web developer",
    "hire a web developer",
    "web developer quote",
    "questions to ask a web developer",
    "web developer red flags",
    "web developer deposit",
    "freelance web developer",
  ],
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  openGraph: {
    title,
    description,
    type: "article",
    publishedTime: "2026-04-30T00:00:00-05:00",
    modifiedTime: modified,
    authors: ["Hassan Jamal"],
    url: "https://www.pandacodegen.com/blog/cheap-web-developer",
    images: [ogImageForPath("/blog/cheap-web-developer")],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: "The checks, questions and red flags to use on every cheap web developer quote.",
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@graph": [
        ...datasetSchemas("cheap-web-developer"),
    {
      "@type": "Article",
      "@id": "https://www.pandacodegen.com/blog/cheap-web-developer#article",
      headline: title,
      description,
      image: ogImageUrlForPath("/blog/cheap-web-developer"),
      datePublished: "2026-04-30T00:00:00-05:00",
      dateModified: modified,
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
      mainEntityOfPage: { "@type": "WebPage", "@id": "https://www.pandacodegen.com/blog/cheap-web-developer#webpage" },
      articleSection: "Pricing",
      inLanguage: "en-US",
      wordCount: 2400,
      timeRequired: "PT11M",
      about: [
        { "@type": "Thing", name: "Web development", sameAs: ["https://en.wikipedia.org/wiki/Web_development"] },
        { "@type": "Thing", name: "Outsourcing", sameAs: ["https://en.wikipedia.org/wiki/Outsourcing"] },
        { "@type": "Thing", name: "Due diligence", sameAs: ["https://en.wikipedia.org/wiki/Due_diligence"] },
      ],
      speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", "[data-speakable='true']"] },
      citation: [
        { "@type": "CreativeWork", name: "Google: site moves with URL changes", url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" },
        { "@type": "CreativeWork", name: "ICANN: Transfer Policy", url: "https://www.icann.org/resources/pages/transfer-policy-2024-02-21-en" },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.pandacodegen.com/blog/cheap-web-developer#faq",
      mainEntity: cheapDevFAQs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    {
      "@type": "WebPage",
      "@id": "https://www.pandacodegen.com/blog/cheap-web-developer#webpage",
      url: "https://www.pandacodegen.com/blog/cheap-web-developer",
      name: title,
      description,
      isPartOf: { "@id": "https://www.pandacodegen.com/#website" },
      datePublished: "2026-04-30T00:00:00-05:00",
      dateModified: modified,
      breadcrumb: { "@id": "https://www.pandacodegen.com/blog/cheap-web-developer#breadcrumb" },
      inLanguage: "en-US",
    },
  ],
};

const scorecard: [string, string, string][] = [
  ["Pages and features", "Lists every page, form, booking or payment flow, and what the CMS lets you edit", "\"A complete 5-page website\" with nothing else named"],
  ["Content", "Says who writes the copy and supplies the photos, and by when", "Assumes the content will appear"],
  ["Domain, hosting and code", "In your name, or moved into your name at handover, with your own admin login", "Hosted on the developer's account with no handover step"],
  ["Payments", "Each payment is tied to something you can open and check", "Most of the money before you see anything"],
  ["Revisions", "A set number of rounds and a sign-off point", "\"Unlimited revisions\""],
  ["Your existing site", "An old-URL list, with each changed address redirected to its closest relevant page", "Not mentioned, or everything sent to the homepage"],
  ["After launch", "A support period with a start date, and what it covers", "Not mentioned, or \"we're always here\""],
  ["Licences", "Names each paid theme, plugin and font, whose name the licence is in, and what it costs to renew", "Uses the developer's own licences, with no word on transfer"],
  ["Running costs", "Hosting, plugins, subscriptions and the monthly work of updates and backups, itemised", "Only the build price"],
  ["Who does the work", "Named people, and the hours you can reach them", "A company name and a chat window"],
];

export default function CheapWebDeveloperPage() {
  return (
    <main className="bg-paper min-h-screen overflow-x-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      <section className="relative pt-24 md:pt-40 pb-10 px-6">
        <div className="max-w-3xl mx-auto">
          <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/cheap-web-developer#breadcrumb"} items={postCrumbs("cheap-web-developer", "Cheap Web Developer")} />
          <Link href="/blog" className="inline-flex items-center gap-2 text-stone-500 hover:text-charcoal text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>

          <div data-article-hero="split" data-article-hero-variant="nested">
            <div data-article-hero-copy>
          <div className="inline-block px-3 py-1 text-xs font-medium bg-stone-100 text-stone-600 rounded-full mb-4">Pricing</div>
          <h1 className="text-4xl md:text-5xl font-bold text-charcoal leading-tight mb-4">
            Cheap Web Developer: <span className="font-serif italic text-cognac">How to Hire One Without Getting Burned</span>
          </h1>
          <p className="text-lg text-stone-600 leading-relaxed mb-6" data-speakable="true">
            A cheap web developer is safe to hire when four things are in writing before you pay: the exact
            pages and features, who owns the domain, hosting and code, what each payment buys, and who fixes
            problems after launch. The price tells you none of that. Use the checks below on every quote you
            get, ours included.
          </p>
          <BlogAuthor
            postId="cheap-web-developer" published="2026-04-30"
            readTime="11 min read"
            bio="Hassan scopes website builds and migrations and writes down what each payment buys before anyone starts building."
            linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/"
          />
            </div>
            <div data-article-hero-screen>
          <BlogCoverFigure id="cheap-web-developer" />
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-20">
        <article className="max-w-3xl mx-auto bg-white rounded-2xl border border-stone-200 shadow-xs px-5 py-10 sm:px-8 md:px-14">
          <div className="mb-10 p-6 bg-stone-50 border border-stone-200 rounded-2xl" data-speakable="true">
            <p className="font-bold text-charcoal mb-3 text-sm uppercase tracking-wide">The short answer</p>
            <BlogList
              items={[
                "Send every developer the same brief, so the quotes price the same job.",
                "Put the domain, hosting and admin logins in your name before any work starts.",
                "Tie each payment to something you can open and check.",
                "Get the support period, the revision rounds and the monthly running costs in writing.",
                "Walk away from guaranteed rankings, unlimited revisions or most of the money upfront.",
              ]}
            />
          </div>

          <BlogHeader id="why-quotes-differ">Why two website quotes can differ by thousands</BlogHeader>
          <BlogText>
            Two website quotes differ by thousands because they rarely price the same job. A $400 quote may
            cover a template with your logo. A $3,000 quote may include moving your old pages, redirects,
            a booking flow and training. Neither number means anything until both quotes list the same
            pages, features and handover. Fix that first by sending everyone the same brief.
          </BlogText>
          <div className="my-8 rounded-r-xl border-l-4 border-cognac bg-stone-50 p-6">
            <h3 className="font-bold text-charcoal">Copy this six-line brief when you ask for quotes</h3>
            <BlogList items={[
              "Current site: the URL and platform, or a new site with nothing to move.",
              "Pages: how many, and how many different layouts.",
              "Content: who writes the copy and supplies the photos.",
              "Connections: forms, bookings, payments, CRM, and any data to bring across.",
              "Launch: the target date, and the old page addresses you want to keep.",
              "Budget: what you can spend on the build, and on running it each month.",
            ]} />
            <p className="font-serif text-charcoal">Ask each developer to mark every line as included, excluded or still unknown.</p>
          </div>
          <BlogText>
            For what moves a quote up or down, see{" "}
            <Link href="/blog/how-much-does-a-website-cost" className="text-cognac hover:underline">how much a website costs</Link>.
            The checks below are about the developer, not the price.
          </BlogText>

          <BlogHeader id="good-low-cost-quote">What a good low-cost quote looks like</BlogHeader>
          <BlogText>
            A good cheap quote is short and specific. It doesn&apos;t promise everything; it says exactly
            what you get for the money and what you don&apos;t. A low-cost quote you can trust usually:
          </BlogText>
          <BlogList
            items={[
              "Lists each page by name and says which template or theme it uses, and who pays for that licence.",
              "Names every form and where its messages go.",
              "Sets a number of revision rounds and a sign-off point.",
              "Puts the domain and hosting in your name, or gives a handover date.",
              "Gives a support period after launch with a start date.",
              "Lists the monthly running costs.",
              "Says plainly what's excluded, such as copywriting, photos or moving an old site.",
            ]}
          />
          <BlogText>
            A short exclusions list is a good sign. It means the developer has thought about the job. A
            cheap quote with no exclusions at all usually means nobody has.
          </BlogText>

          <BlogHeader id="what-gigs-promise">What cheap website gigs actually promise: 24 Fiverr and Upwork listings we read</BlogHeader>
          <BlogText>
            Most cheap website gigs leave the important questions unanswered. We read 24 website listings by
            hand on 1 December 2026, 12 on Fiverr and 12 on Upwork: none included hosting in the price, none
            listed redirects for an existing site, and only one said who owns the code at the end. A support
            period that applied to every package appeared in 4 of the 24. Already have a quote?{" "}
            <Link href="/tools/website-quote-check" className="text-cognac hover:underline">Compare it with these listed prices</Link>.
          </BlogText>
          <div className="my-8 overflow-x-auto" tabIndex={0} role="region" aria-label="Table: what 12 Fiverr website listings promise">
            <table className="w-full min-w-[560px] border-collapse text-sm">
              <caption className="mb-3 text-left text-sm text-stone-500">
                What 12 Fiverr website listings stated, read by hand on 1 December 2026. Eight were taken in
                order from a search with paid ads skipped (one of them carried the Pro badge), and we picked 4
                more Fiverr Pro listings for a higher-price comparison. Counts show what each listing states,
                not what a seller might agree to if asked.
              </caption>
              <thead>
                <tr className="bg-stone-100">
                  <th className="p-3 text-left border border-stone-300">The listing</th>
                  <th className="p-3 text-left border border-stone-300">Regular (7)</th>
                  <th className="p-3 text-left border border-stone-300">Fiverr Pro (5)</th>
                  <th className="p-3 text-left border border-stone-300">All (12)</th>
                </tr>
              </thead>
              <tbody>
                <tr><th scope="row" className="row-head p-3 border border-stone-300 font-normal">States who owns the code at the end</th><td className="p-3 border border-stone-300">0</td><td className="p-3 border border-stone-300">1</td><td className="p-3 border border-stone-300 font-semibold">1</td></tr>
                <tr className="bg-stone-50"><th scope="row" className="row-head p-3 border border-stone-300 font-normal">Lists redirects for an existing site as a step</th><td className="p-3 border border-stone-300">0</td><td className="p-3 border border-stone-300">0</td><td className="p-3 border border-stone-300 font-semibold">0</td></tr>
                <tr><th scope="row" className="row-head p-3 border border-stone-300 font-normal">Includes hosting in the price</th><td className="p-3 border border-stone-300">0</td><td className="p-3 border border-stone-300">0</td><td className="p-3 border border-stone-300 font-semibold">0</td></tr>
                <tr className="bg-stone-50"><th scope="row" className="row-head p-3 border border-stone-300 font-normal">Gives a support period in days for every package</th><td className="p-3 border border-stone-300">2</td><td className="p-3 border border-stone-300">2</td><td className="p-3 border border-stone-300 font-semibold">4</td></tr>
                <tr><th scope="row" className="row-head p-3 border border-stone-300 font-normal">Sets a revision limit</th><td className="p-3 border border-stone-300">3</td><td className="p-3 border border-stone-300">3</td><td className="p-3 border border-stone-300 font-semibold">6</td></tr>
                <tr className="bg-stone-50"><th scope="row" className="row-head p-3 border border-stone-300 font-normal">Offers milestone payments</th><td className="p-3 border border-stone-300">0</td><td className="p-3 border border-stone-300">2</td><td className="p-3 border border-stone-300 font-semibold">2</td></tr>
                <tr><th scope="row" className="row-head p-3 border border-stone-300 font-normal">Explains who pays for licences</th><td className="p-3 border border-stone-300">1</td><td className="p-3 border border-stone-300">1</td><td className="p-3 border border-stone-300 font-semibold">2</td></tr>
                <tr className="bg-stone-50"><th scope="row" className="row-head p-3 border border-stone-300 font-normal">Contradicts itself or contains an error</th><td className="p-3 border border-stone-300">1</td><td className="p-3 border border-stone-300">2</td><td className="p-3 border border-stone-300 font-semibold">3</td></tr>
                <tr><th scope="row" className="row-head p-3 border border-stone-300 font-normal">Cheapest package is a single page</th><td className="p-3 border border-stone-300">7</td><td className="p-3 border border-stone-300">4</td><td className="p-3 border border-stone-300 font-semibold">11</td></tr>
              </tbody>
            </table>
          </div>
          <BlogList
            items={[
              "\"From $70\" means one page. The cheapest regular package started at $70 to $80, and 11 of the 12 cheapest packages covered a single page.",
              "A higher price didn't buy a clearer quote. The Pro listings started at $100 to $850, and only one of the five said who owns the code.",
              "The details you need are usually missing, not refused. Ask for ownership, redirects, support days and running costs in the order itself, because the listing rarely states them.",
              "Three listings contradicted themselves: one gave different revision counts in its FAQ and its package table, one described fewer pages than its own table listed, and one Webflow listing cited a WordPress plugin.",
            ]}
          />
          <BlogText>
            Upwork&apos;s Project Catalog looked much the same. We read 12 fixed-price website
            packages there on the same day, logged out: the first seven results for &quot;wordpress
            website&quot; and five more opened from related links. None stated who owns the site, none listed
            redirects, and none included hosting. Every cheapest package that gave a page count covered one or
            two pages.
          </BlogText>
          <div className="my-8 overflow-x-auto" tabIndex={0} role="region" aria-label="Table: what 12 Upwork website packages promise">
            <table className="w-full min-w-[420px] border-collapse text-sm">
              <caption className="mb-3 text-left text-sm text-stone-500">
                What 12 Upwork Project Catalog website packages stated, read by hand on 1 December 2026. Counts
                show what each listing states, not what a seller might agree to if asked.
              </caption>
              <thead>
                <tr className="bg-stone-100">
                  <th className="p-3 text-left border border-stone-300">The listing</th>
                  <th className="p-3 text-left border border-stone-300">Upwork (12)</th>
                </tr>
              </thead>
              <tbody>
                <tr><th scope="row" className="row-head p-3 border border-stone-300 font-normal">States who owns the code at the end</th><td className="p-3 border border-stone-300 font-semibold">0</td></tr>
                <tr className="bg-stone-50"><th scope="row" className="row-head p-3 border border-stone-300 font-normal">Lists redirects for an existing site</th><td className="p-3 border border-stone-300 font-semibold">0</td></tr>
                <tr><th scope="row" className="row-head p-3 border border-stone-300 font-normal">Includes hosting in the price</th><td className="p-3 border border-stone-300 font-semibold">0</td></tr>
                <tr className="bg-stone-50"><th scope="row" className="row-head p-3 border border-stone-300 font-normal">Gives a support period in days for every package</th><td className="p-3 border border-stone-300 font-semibold">0</td></tr>
                <tr><th scope="row" className="row-head p-3 border border-stone-300 font-normal">States refund terms beyond Upwork&apos;s own payment protection</th><td className="p-3 border border-stone-300 font-semibold">0</td></tr>
                <tr className="bg-stone-50"><th scope="row" className="row-head p-3 border border-stone-300 font-normal">Explains who pays for licences</th><td className="p-3 border border-stone-300 font-semibold">0</td></tr>
                <tr><th scope="row" className="row-head p-3 border border-stone-300 font-normal">Cheapest package is one or two pages (11 give a page count)</th><td className="p-3 border border-stone-300 font-semibold">11</td></tr>
                <tr className="bg-stone-50"><th scope="row" className="row-head p-3 border border-stone-300 font-normal">Card shows a star rating, but this project has no reviews</th><td className="p-3 border border-stone-300 font-semibold">4</td></tr>
              </tbody>
            </table>
          </div>
          <BlogList
            items={[
              "\"From $90\" means one or two pages. All 12 started at $90 to $100, and in five of the first seven results an 8-page site cost $500 to $600.",
              "The star rating on an Upwork card belongs to the seller, not the project. Four of the 12 packages had no reviews of their own, and two sellers' profiles and portfolios were in other work: social media and video, and Amazon product graphics.",
              "Price followed the listing, not the work. One seller offered 10 pages for $200 in one listing and 8 pages for $500 in another.",
              "Every package is paid through Upwork Payment Protection: you fund the project upfront and the seller is paid when you approve the work. None stated refund terms of its own.",
            ]}
          />
          <BlogText>
            For a buyer, the instruction is simple. No listing in either sample stated hosting, redirects and
            code ownership together, so put those three lines in your order message before you pay, and treat a
            seller who won&apos;t confirm them in writing as a no.
          </BlogText>
          <BlogText>
            These are small samples, read by hand, and they describe these 24 listings, not every seller on
            Fiverr or Upwork. Both sites block automated reading, so nothing was scraped. We name no seller.
            The anonymised tables, the date and the exact searches are saved in our research records so the
            counts can be rechecked.
          </BlogText>

          <BlogHeader id="compare-quotes">How to compare two quotes side by side</BlogHeader>
          <BlogText>
            Compare quotes line by line, not by the total. Put them next to this table. A cheap quote that
            matches the left column is a better risk than an expensive one that matches the right. If you
            haven&apos;t asked for quotes yet, our free{" "}
            <Link href="/blog/website-rfp-template" className="text-cognac hover:underline">website RFP template</Link>{" "}
            asks every developer for the same things, which makes this comparison much easier.
          </BlogText>
          <div className="my-8 overflow-x-auto" tabIndex={0} role="region" aria-label="Table: How to compare two quotes side by side">
            <table className="w-full min-w-[650px] border-collapse text-sm">
              <thead>
                <tr className="bg-stone-100">
                  <th className="p-3 text-left border border-stone-300">Item</th>
                  <th className="p-3 text-left border border-stone-300">A safe quote says</th>
                  <th className="p-3 text-left border border-stone-300">A risky quote says</th>
                </tr>
              </thead>
              <tbody>
                {scorecard.map(([item, safe, risky], i) => (
                  <tr key={item} className={i % 2 ? "bg-stone-50" : undefined}>
                    <th scope="row" className="row-head p-3 border border-stone-300 font-semibold">{item}</th>
                    <td className="p-3 border border-stone-300">{safe}</td>
                    <td className="p-3 border border-stone-300">{risky}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3 className="mt-8 text-xl font-bold text-charcoal">Score each quote</h3>
          <BlogText>
            Score every row 0, 1 or 2: 0 if the quote says nothing about it, 1 if it&apos;s mentioned but
            vague, and 2 if it says what the left column says. Any 0 on domain, hosting and code, or on
            payments, means stop: don&apos;t pay a deposit until that line is in writing. Otherwise, the
            higher total is the safer quote, whatever the price.
          </BlogText>
          <pre className="my-6 overflow-x-auto rounded-xl border border-stone-200 bg-stone-50 p-5 text-sm leading-relaxed text-stone-700" tabIndex={0} role="region" aria-label="Quote scorecard to copy">{`Quote from: ____________   Price: ________

Pages and features ........ 0 1 2
Content ................... 0 1 2
Domain, hosting and code .. 0 1 2   (0 = stop)
Payments .................. 0 1 2   (0 = stop)
Revisions ................. 0 1 2
Your existing site ........ 0 1 2
After launch .............. 0 1 2
Licences .................. 0 1 2
Running costs ............. 0 1 2
Who does the work ......... 0 1 2

Total: ____ / 20`}</pre>

          <BlogHeader id="questions-to-ask">Questions to ask a web developer before you pay a deposit</BlogHeader>
          <BlogText>
            Ask these eleven questions before you pay anything. A good developer answers them in writing,
            without needing to be chased. Vague answers to the first three are enough reason to stop.
          </BlogText>
          <ol className="my-6 list-decimal space-y-3 pl-6 text-stone-700 leading-relaxed">
            <li>Whose name will the domain, hosting and code be in at the end?</li>
            <li>What exactly does each payment pay for, and what will I be able to check before I pay it?</li>
            <li>Can you show me three live sites you built, and tell me which part you did on each?</li>
            <li>Can you show me a site you built over a year ago that&apos;s still fast, and test it in PageSpeed Insights with me? Look at the{" "}<Link href="/blog/agentic-browsing-pagespeed-score" className="text-cognac hover:underline">Agentic Browsing</Link>{" "}result too.</li>
            <li>Which pages and features are included, and what is excluded?</li>
            <li>How many rounds of changes are included, and how do I sign off?</li>
            <li>Will I be able to edit text, images and prices myself? Will you show me how?</li>
            <li>If I already have a site, how will changed page addresses redirect, and for how long?</li>
            <li>What will the site cost me each month after launch, item by item?</li>
            <li>How long do you support the site after launch, and what happens after that?</li>
            <li>Who will I talk to, in which hours, and how fast do you reply?</li>
          </ol>

          <BlogHeader id="secure-before-you-pay">What to secure before you pay anything</BlogHeader>
          <BlogText>
            Secure your accounts and your evidence before the project starts, because they decide what you
            can recover if a developer goes quiet. Register the domain yourself, at a registrar you log in
            to. Open the hosting account in your name, or get the handover written into the contract. Ask
            for your own admin login from day one, not a shared password.
          </BlogText>
          <BlogText>
            Then record where your current site stands: its speed in{" "}
            <Link href="/blog/how-to-achieve-100-pagespeed" className="text-cognac hover:underline">PageSpeed Insights</Link>,
            your top pages and queries in Search Console, and your monthly bill. We learned this one on our
            own project. When we moved{" "}
            <Link href="/work/ladies-4-jesus" className="text-cognac hover:underline">Ladies 4 Jesus</Link>{" "}
            off WordPress, nobody had recorded the old site&apos;s load times or hosting costs first. Once
            the old site was switched off, that &ldquo;before&rdquo; was gone for good, and there was nothing
            to compare the new site against.
          </BlogText>
          <InsightBox variant="warning" label="If a developer disappears">
            With the domain, hosting and an admin login in your name, a new developer can pick the site up.
            Without them, you may be starting again. That is the real cost of a cheap quote that skips this step.
          </InsightBox>
          <BlogText>
            If a developer won&apos;t hand over your domain, check who the registered holder is. If
            it&apos;s you, ask the registrar for the transfer code: under{" "}
            <a className="text-cognac underline underline-offset-4" href="https://www.icann.org/resources/pages/transfer-policy-2024-02-21-en" target="_blank" rel="noreferrer">ICANN&apos;s Transfer Policy</a>,
            registrars must give it to the registered holder, and you can move the domain to an account you
            control. If the developer registered it in their own name, it stays theirs until they transfer
            it, so your contract is your leverage. On a freelance marketplace, open a dispute through the
            platform. That&apos;s why the domain should be registered in your name from the start.
          </BlogText>

          <BlogHeader id="already-gone-wrong">If it has already gone wrong</BlogHeader>
          <BlogText>
            If a developer has gone quiet or won&apos;t hand over your site, secure the accounts before you
            argue about the work. Start with the domain, because whoever controls it controls where your
            site and email point. Then get into the hosting and take a backup, so a new developer has
            something to start from.
          </BlogText>
          <BlogList
            items={[
              "Check who the domain's registered holder is, and if it's you, ask the registrar for the transfer code.",
              "Ask the hosting company how to prove the account is yours if you don't have the login.",
              "Download a backup of the site and its content as soon as you can get in.",
              "Change the passwords on every account you can reach, and remove logins you don't recognise.",
              "Ask a new developer to audit what's installed, who has access, which licences are in whose name, whether backups run, and whether old page addresses still redirect.",
            ]}
          />
          <BlogText>
            If the site runs WordPress, that audit should include the plugins:{" "}
            <Link href="/blog/wordpress-april-2026-evidence" className="text-cognac hover:underline">how to check a WordPress site after a plugin supply-chain attack</Link>.
          </BlogText>

          <BlogHeader id="payments">Payments that protect you</BlogHeader>
          <BlogText>
            Protect yourself by tying every payment to something you can open and check. A deposit pays for
            the start, not the finished site. If you pay everything before there&apos;s anything to review,
            you lose your only leverage when the work stalls. On a freelance marketplace, pay through the
            platform&apos;s own order or milestone system, never in a side deal, and read its
            payment-protection terms before you start.
          </BlogText>
          <BlogText>
            For comparison, our structure is 30 percent when we start and 70 percent on delivery, under a
            signed agreement. Whatever a developer proposes, ask the same question at every payment: can I
            point at a finished piece of work and check it against what we agreed?
          </BlogText>
          <BlogText>
            Agree how changes are handled before they happen. Anything outside the signed scope should be
            quoted in writing and approved by you before work on it starts. That&apos;s how we handle new
            pages, features and integrations, and it stops a fixed price growing without your say.
          </BlogText>

          <BlogHeader id="red-flags">Red flags when hiring a cheap web developer</BlogHeader>
          <div data-speakable="true">
            <BlogText>
              Any one of these is a reason to slow down and ask. Two together is usually a reason to stop.
              None of them is about price: a cheap quote with a clear scope and checkable payments beats an
              expensive one without them.
            </BlogText>
          </div>
          <div className="grid gap-4 my-6">
            {[
              ["Guaranteed results", "The seller promises first-page rankings, more sales or a perfect speed score. Nobody controls Google's rankings, so nobody can promise them."],
              ["Vague scope", "\"A complete website\" with no list of pages, features or what you'll be able to edit."],
              ["Their account, not yours", "The domain, hosting or code sits on the developer's account with no handover step."],
              ["Most of the money upfront", "The schedule asks for most or all of the payment before there's anything to review."],
              ["Unlimited revisions", "Unlimited usually means nobody defined the job, so nobody can say when it's finished."],
              ["A portfolio you can't check", "Screenshots instead of live sites, or no clear answer about which part they built."],
              ["Shared passwords", "Your logins sent around in chat, or one account everybody uses."],
              ["No plan for launch day", "No backup, no way to roll back, and no named person to call if the site breaks."],
            ].map(([label, text]) => (
              <div key={label} className="rounded-xl border border-stone-200 p-5">
                <p className="font-bold text-charcoal mb-1">{label}</p>
                <p className="text-sm text-stone-600 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>

          <BlogHeader id="existing-site">If you already have a site, protect its search traffic</BlogHeader>
          <BlogText>
            Protect your existing search traffic by getting the redirect work into the quote. Every page
            address that changes needs a permanent 301 redirect to its closest relevant new page, not the
            homepage.
          </BlogText>
          <BlogText> Google&apos;s site-move guide says to keep
            those redirects &ldquo;for as long as possible, generally at least 1 year&rdquo; and to avoid
            chains of redirects. If a quote doesn&apos;t mention redirects, ask, because missing ones cost
            you traffic weeks after launch. For the full checklist, see{" "}
            <Link href="/blog/will-migrating-hurt-my-seo" className="text-cognac hover:underline">will migrating hurt my SEO</Link>.
            If moving the old site isn&apos;t enough, see{" "}
            <Link href="/blog/website-rebuild-cost-2026" className="text-cognac hover:underline">what a website rebuild costs</Link>; if it&apos;s on Wix, see{" "}
            <Link href="/blog/wix-migration-cost" className="text-cognac hover:underline">what moving off Wix costs</Link>.
          </BlogText>

          <BlogHeader id="builder-ai-or-developer">Freelancer, website builder or AI generator?</BlogHeader>
          <BlogText>
            Choose by who&apos;s answerable when something breaks. A website builder gives you a monthly
            subscription and an editor, and you do the assembling. An AI generator like ChatGPT, Lovable or v0
            gives you working pages in minutes, but hosting, redirects, forms and support are still yours to
            sort out. A developer is worth paying for once customer payments, bookings or existing search
            traffic depend on the site.
          </BlogText>
          <BlogText>
            For a simple brochure site you can check yourself, building it yourself is a fair choice. If a
            generated site is live but missing from Google,{" "}
            <Link href="/blog/lovable-site-not-showing-on-google" className="text-cognac hover:underline">why an AI-built site may not show on Google</Link>{" "}
            covers what to check first.
          </BlogText>

          <BlogHeader id="handover">What to check before the final payment</BlogHeader>
          <BlogText>
            Check the site yourself before you release the last payment. A summary from the developer
            isn&apos;t enough.
          </BlogText>
          <BlogList
            items={[
              "Open it on your own phone on mobile data, not only on a desktop.",
              "Send every form and test every booking or checkout, and confirm the result arrives where it should.",
              "Log in to the CMS yourself and change a line of text and an image.",
              "Confirm the domain, hosting, code and analytics are in your name, and that you have the logins.",
              "If you had an old site, open five old page addresses and check each lands on the right new page.",
            ]}
          />

          <BlogHeader id="how-we-quote">How we quote, so you can compare</BlogHeader>
          <BlogText>
            Here are our terms, so you can hold them to the same checks. Custom websites start at $1,500 for
            up to 7 pages, at a fixed price agreed in writing before we start, with no minimum project size.
            The domain, hosting, code and design files are yours at the end. If we fail to deliver the signed
            scope, we refund 100 percent of the fees paid under it. The signed terms say how delivery is
            checked and the steps to put a problem right first. Every tier is on the{" "}
            <Link href="/pricing" className="text-cognac hover:underline">pricing page</Link>, and the{" "}
            <Link href="/services/small-business-website-design" className="text-cognac hover:underline">small business website design</Link> page
            shows what a build includes.
          </BlogText>
          <BlogText>
            We work US Eastern business hours, and your named lead answers your messages the same day. Three
            past clients are available for reference calls before you sign. Starter builds include 15 days of free support
            after launch, and larger projects include 30 days.
          </BlogText>

          <div className="my-8 rounded-2xl bg-charcoal text-white p-7">
            <h2 className="text-2xl font-bold mb-3">What a clear scope looks like</h2>
            <p className="text-stone-300 leading-relaxed mb-4">
              A good quote names the jobs the site has to do, not just a page count. Two of our client projects:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/15 p-4">
                <p className="font-bold text-cognac mb-1">
                  <Link href="/work/ladies-4-jesus" className="hover:underline">Ladies 4 Jesus</Link>
                </p>
                <p className="text-sm text-stone-300">Moved from WordPress so the owner can publish and moderate submissions without a developer. A similar quote should say who trains the owner on those tasks.</p>
              </div>
              <div className="rounded-xl border border-white/15 p-4">
                <p className="font-bold text-cognac mb-1">
                  <Link href="/work/a-step-above-medical" className="hover:underline">A Step Above Medical</Link>
                </p>
                <p className="text-sm text-stone-300">Replaced a Divi WordPress site and added a portal for classes, students, payments and certificates. A booking-site quote should name each of those journeys and who tests them.</p>
              </div>
            </div>
          </div>

          <BlogQuote>
            The price tells you what you&apos;ll pay. The scope, the payment schedule and the account
            ownership tell you what you&apos;ll get.
          </BlogQuote>

          <div className="my-10 p-8 bg-charcoal text-white rounded-2xl text-center">
            <SearchCheck className="w-11 h-11 text-cognac mx-auto mb-3" />
            <p className="text-xl font-bold mb-2">Want a second opinion on a quote?</p>
            <p className="text-sm text-stone-300 max-w-xl mx-auto mb-6">
              Send us the quote you have and your current site. We&apos;ll tell you what it covers, what it
              leaves out and what to ask next, whether or not you hire us.
            </p>
            <CalModalButton className="inline-flex items-center gap-2 px-7 py-3 bg-cognac text-white font-bold rounded-full text-sm hover:bg-amber-700 transition-all">
              Book a 15-min call <ArrowRight className="w-4 h-4" />
            </CalModalButton>
          </div>

          <section className="my-10 rounded-2xl border border-stone-200 bg-stone-50 p-6">
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck className="w-5 h-5 text-cognac" />
              <h2 className="text-xl font-bold text-charcoal">Sources checked November 30, 2026</h2>
            </div>
            <ul className="space-y-2 text-sm">
              <li><a className="text-cognac underline underline-offset-4" href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" target="_blank" rel="noreferrer">Google: site moves with URL changes</a></li>
              <li><a className="text-cognac underline underline-offset-4" href="https://www.icann.org/resources/pages/transfer-policy-2024-02-21-en" target="_blank" rel="noreferrer">ICANN: Transfer Policy</a></li>
            </ul>
          </section>

          <BlogHeader>Related reading</BlogHeader>
          <BlogText>
            To check who owns what in a contract, read{" "}
            <Link href="/blog/do-you-own-your-website" className="text-cognac hover:underline">do you own your website</Link>.
            To compare agencies instead of freelancers, see{" "}
            <Link href="/blog/top-custom-web-development-agencies-usa-2026" className="text-cognac hover:underline">our shortlist of US custom web development agencies</Link>.
            To price a move off your current platform, see the{" "}
            <Link href="/blog/website-migration-cost-2026" className="text-cognac hover:underline">website migration cost breakdown</Link>.
          </BlogText>

          <BlogFaq faqs={cheapDevFAQs} />
          <TopicUpLink postId="cheap-web-developer" />

          <RelatedPosts currentPostId="cheap-web-developer" />
        </article>
      </section>

    </main>
  );
}
