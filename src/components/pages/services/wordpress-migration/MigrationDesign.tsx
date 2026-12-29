import { QuotedIn } from "@/components/redesign/QuotedIn";
import Image from "next/image";
import EditorScreenshot from "../EditorScreenshot";
import HeadingEmphasis from "@/components/redesign/HeadingEmphasis";
import PriceAmount from "@/components/redesign/PriceAmount";
import Link from "next/link";
import ServiceSearchFoundations from "../ServiceSearchFoundations";
import AsamServiceEvidence from "../AsamServiceEvidence";
import ServiceHeroActions from "../ServiceHeroActions";
import ServicePreviewEnlarge from "../ServicePreviewEnlarge";
import type { ReactNode } from "react";
import FadeIn from "@/components/ui/FadeIn";
import PreviewShell from "@/components/redesign/PreviewShell";
import OwnershipCompare from "@/components/redesign/OwnershipCompare";
import { SERVICE_PORTABILITY } from "@/data/platform-portability";
import QuoteModalButton from "@/components/ui/QuoteModalButton";
import FaqRows from "@/components/ui/FaqRows";
import { migrationFaqs } from "@/data/wordpress-migration-faqs";
export { migrationFaqs } from "@/data/wordpress-migration-faqs";
import { startingPrice } from "@/data/company-facts";
import { datasetFolderUrl, wordpressMovePrices as prices } from "@/data/datasets";
import { requiredMetric } from "@/data/case-study-facts";
import { CLIENT_REVIEWS } from "@/data/reviews";
import { asOf, spec } from "@/data/spec-facts";
import s from "@/components/redesign/CommercialPreview.module.css";
import v from "./MigrationPreview.module.css";
import t from "../DataTable.module.css";
import ArrowLabel from "@/components/ui/ArrowLabel";


const stages = [
  { title: "List every URL and plugin", body: "We crawl the live site and pull the WordPress export: pages, posts, images, forms, titles, descriptions and every URL Google has indexed. Each plugin gets a line saying what replaces it. That list is the scope you sign." },
  { title: "Build while the current site stays live", body: "We build the new site on a private address while your current one keeps running. Your team checks the words, tries the editor and tests the forms before anything changes in public." },
  { title: "Test every redirect and form", body: "We run every old URL against the new site and check it lands on the right page in one hop. On A Step Above Medical's move, all 123 old addresses Google had listed reached a live page, and none took more than one redirect (tested 10 December 2026). We also check HTTP and www versions, canonical tags, internal links, structured data, forms, bookings and analytics against the signed scope." },
  { title: "Switch over, then watch", body: "The plan names who makes the switch, who watches it, and how to go back if something breaks. Afterwards we check the live site and Search Console for errors. No agency controls what Google does next." },
];

// 3 Oct 2026: carried over from the earlier live page, which asked owners to total
// these from their own billing. Its old claims ("No monthly fees", "Full code
// ownership on day one") are not carried over; hosting is named with its price.
const costLines = [
  ["Hosting", "Your host's invoice"],
  ["Plugin and theme licences", "Renewal emails"],
  ["Security and backup tools", "Card statement"],
  ["Maintenance retainer", "Your agency or developer"],
  ["Fixes and downtime", "Your own records"],
] as const;

// 3 Oct 2026: owner quotes carried over from the earlier live page, but only
// sentences confirmed word for word against Reddit through Firecrawl search
// excerpts that day. The old page had drifted: it dropped words ("swears that"),
// changed others ("monthly/yearly subscriptions etc."), and spliced two of
// corey_brown's sentences so the warning "nearly everything you want will need
// to be custom coded" disappeared. The original poster's username could not be
// confirmed, so it is not given.
const THREAD = "https://www.reddit.com/r/nextjs/comments/18pyr4p/would_love_to_upgrade_from_wordpress_but_need/";
const ownerQuotes = [
  { text: "For almost a decade I have been \u201csuffering from WordPressitis\u201d, experimenting with various plugins, themes and suspicious developers.", who: "Original poster, r/nextjs" },
] as const;

const paths = [
  { label: "Start", title: "Build the WordPress site you need.", body: "If you need plain pages, a form and an editor you already know, we build the site in WordPress. You don't have to move.", note: "Explore WordPress website builds", href: "/services/wordpress" },
  { label: "Improve", title: "Fix the part slowing you down.", body: "The cause may be an oversized image, a slow connected tool or a few plugins you don't need. We find it first and quote that repair.", note: "See WordPress speed repair and monthly care", href: "/services/wordpress" },
  { label: "Migrate", title: "Move when the structure holds you back.", body: "If publishing, checkout or daily work depends on fragile plugins and copying things by hand, we can plan a replacement around the way you work.", note: "See how the move works", href: "#process" },
] as const;

export function WordPressMigrationPreview() {
  const review = CLIENT_REVIEWS.find(item => item.id === "mycustompatches");
  const ladiesReview = CLIENT_REVIEWS.find(item => item.id === "ladies-4-jesus");
  if (!review || !ladiesReview) throw new Error("Missing migration client review");

  // Match the homepage's nested sticky rows so all three release together.
  function renderPath(index: number): ReactNode {
    const path = paths[index];
    if (!path) return null;
    return <div className={`${v.pathItem} ${index > 0 ? v.pathItemInner : ""}`} key={path.label}>
      <div className={v.pathHead} style={{ top: `${96 + index * 82}px`, zIndex: 6 - index }}>
        <span>0{index + 1}.</span><h3>{path.title}</h3><span className={v.pathArrow} aria-hidden="true">↙</span>
      </div>
      <div className={v.pathBody}><div><p className={v.pathLabel}>Path {String.fromCharCode(65 + index)} / {path.label}</p><p>{path.body}</p><Link href={path.href} className={v.pathLink}><ArrowLabel>{path.note}</ArrowLabel></Link></div></div>
      {renderPath(index + 1)}
      {index === paths.length - 1 && <div className={v.pathTail} aria-hidden="true" />}
    </div>;
  }

  return <PreviewShell condensed><div className={`${s.page} ${v.migrationPage}`}>
    <header className={v.hero}><div className={s.wrap}>
      {/* 4 Oct 2026: this page owns "WordPress to Next.js migration" (indexed, and every
          WordPress post links up to it). Building or fixing a WordPress site belongs to
          /services/wordpress, which the "Start" path below links to.
          4 Dec 2026, owner: the headline runs full width (about 3 lines) with the intro and the
          screenshot side by side below it; replaces the 8 Oct left-column heading. */}
      <p className={`${s.eyebrow} ${v.eyebrow}`}>WordPress to Next.js migration services</p><h1 className={`${v.heroTitle} ${v.heroTitleWide}`}><span className={v.heroTitleFirst}>Move from WordPress to Next.js.</span>{" "}<span style={{ color: "#1c1917" }}><HeadingEmphasis text="Keep your links, posts and leads." phrase="Keep" /></span></h1>
      <div className={v.heroGrid}>
        <div><p className={v.heroLead}>PandaCodeGen is a WordPress to Next.js migration agency. We move your site to custom code you own, from {startingPrice("Starter")} for up to 7 pages. We list every old URL, redirect each one that changes, and bring your titles, posts and internal links across. Forms are rebuilt and tested before launch. The new site gets the AI-search setup: clear answers to customer questions, structured data and an llms.txt file for AI tools. If you want to stay on WordPress or only change host, see <Link href="/services/wordpress">WordPress websites</Link>.</p><ServiceHeroActions
          cta="wp_preview_hero"
          location="wordpress_migration"
          enquiryLabel="Talk to the founders"
          workHref="#client-work"
        />
          <div className="mt-6 max-w-xl border-l-2 border-cognac pl-4">
            <p className="text-sm font-semibold text-charcoal">Example redirect</p>
            <p className="my-1 flex flex-wrap gap-x-2 gap-y-1 text-sm text-charcoal">
              <code>/blog/spring-classes/</code> to <code>/courses/spring-classes</code>
            </p>
            <Link href="/blog/how-to-migrate-wordpress-to-nextjs#redirect-map" className="mt-1 inline-block text-sm font-semibold text-cognac underline underline-offset-4 hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cognac">
              See how we map redirects
            </Link>
          </div>
        </div>
        <div className={v.browser}><div className={v.browserBar}><span className={v.dots} aria-hidden="true"><i/><i/><i/></span><span>Completed client work / Ladies 4 Jesus</span></div><EditorScreenshot notes={false} src="/work/ladies-4-jesus.png" alt="Ladies 4 Jesus community homepage after its WordPress rebuild" width={1912} height={914} sizes="(min-width: 901px) 50vw, 100vw" priority /><p className={v.browserCaption}>A WordPress community site rebuilt for owner-managed publishing and moderated submissions. <Link href="/work/ladies-4-jesus"><ArrowLabel>See the case study</ArrowLabel></Link></p><ServicePreviewEnlarge src="/work/ladies-4-jesus.png" alt="Ladies 4 Jesus community homepage after its WordPress rebuild" /></div>
      </div>
    </div></header>

    <section id="client-work" className={`${s.section} ${v.clientWork}`}><div className={s.wrap}>
      <FadeIn className={`${s.sectionHead} ${v.sectionHead}`}><div><p className={`${s.eyebrow} ${v.eyebrow}`}>01 / See the work</p><h2 className={v.narrativeTitle}>MyCustomPatches moved off WordPress in about 22 days.</h2></div><p>MyCustomPatches moved from an older WordPress site to a custom quote-request site (customers ask for a quote; there is no online checkout). The owner, Matt Conner, put it this way on Clutch: &ldquo;I&apos;ve had issues with wordpress and now everything is fixed.&rdquo; The changeover had no recorded downtime.</p></FadeIn>
      <div className={v.proofGrid}>
        <FadeIn><EditorScreenshot enlargeUnannotated src="/work/mycustompatches-product-template.png" alt="MyCustomPatches product template on the completed site" width={1912} height={914} sizes="(min-width: 900px) 54vw, 100vw" className={v.proofImage} /><div className={v.proofFacts}><div><strong>{requiredMetric("mycustompatches", "delivery-days")}</strong><span>Recorded delivery</span></div><div><strong>{requiredMetric("mycustompatches", "templates")}</strong><span>Distinct templates rebuilt</span></div><div><strong>{requiredMetric("mycustompatches", "downtime")}</strong><span>Recorded downtime at launch</span></div></div><Link href="/work/mycustompatches" className={v.imageLink}><ArrowLabel>Explore the complete project record</ArrowLabel></Link></FadeIn>
        <FadeIn delay={2}><figure className={v.review}><p className={v.reviewLabel}>In the client&apos;s words</p><blockquote>“{review.snippet}”</blockquote><figcaption><p>{review.name}{" "}<br /><a href={review.href} target="_blank" rel="noopener noreferrer"><ArrowLabel>Read the verified Clutch review</ArrowLabel></a></p></figcaption></figure><p className={v.proofNote}>That delivery time and cutover result describe this project. Your site gets its own written scope and launch plan.</p></FadeIn>
      </div>
      <FadeIn className={v.ladiesReview}><div><p className={`${s.eyebrow} ${v.eyebrow}`}>Ladies 4 Jesus / Client review excerpt</p><blockquote>“I am so glad I chose to work with them.”</blockquote></div><div className={v.ladiesAttribution}><Link href="/work/ladies-4-jesus" className={v.ladiesImage}><Image src="/work/ladies-4-jesus-devotionals.png" alt="Ladies 4 Jesus devotional publishing page" width={640} height={306} sizes="(min-width: 900px) 300px, 90vw" /></Link><strong>{ladiesReview.name}</strong><span>Trustpilot, {ladiesReview.date}</span><a href={ladiesReview.href} target="_blank" rel="noopener noreferrer"><ArrowLabel>Read the full review</ArrowLabel></a><Link href="/work/ladies-4-jesus"><ArrowLabel>See the Ladies 4 Jesus project</ArrowLabel></Link></div></FadeIn>
      <FadeIn className={v.related}><Image src="/work/panda-patches.png" alt="Panda Patches storefront" width={640} height={306} sizes="200px" /><div><span className={`${s.eyebrow} ${v.eyebrow}`}>Another WordPress rebuild / Founder-affiliated</span><h3>Panda Patches</h3><p>A storefront, content editor and operations system. Panda Patches shares an owner with PandaCodeGen, so this is first-party work rather than independent client proof.</p></div><Link href="/work/panda-patches" className={s.textLink}><ArrowLabel>See the build</ArrowLabel></Link></FadeIn>
    </div></section>

    <QuotedIn />

    <section id="decision" className={`${s.section} ${v.decision}`}><div className={s.wrap}>
      <div className={v.decisionIntro}><div><p className={`${s.eyebrow} ${v.eyebrow}`}>02 / Decide what the site needs</p><h2>Fix WordPress,{" "}<br /><span>or move off it.</span></h2></div><p>Tell us what works and what gets in the way. We&apos;ll say which of these fits and what it costs before you choose a platform.</p></div>
      <div className={v.pathStack}>{renderPath(0)}</div><div className={v.pathSpacer} aria-hidden="true" />
      <p className={v.decisionNote}>We test the move and measure the new site. Your rankings and traffic are still up to Google.</p>
    </div></section>

    <ServiceSearchFoundations slug="wordpress-migration" />
    <AsamServiceEvidence />

    <section id="owner-voices" className={`${s.section} ${v.voices}`}><div className={s.wrap}>
      <FadeIn className={`${s.sectionHead} ${v.sectionHead}`}><div><p className={`${s.eyebrow} ${v.eyebrow}`}>From owners on Reddit</p><h2 className={v.narrativeTitle}>One WordPress owner on a decade of plugins.</h2></div><p>One line from an r/nextjs thread, where a WordPress owner asked how to move on. They are a Reddit user, not our client, quoted word for word as checked on 3 October 2026.</p></FadeIn>
      <div className={v.voiceGrid}>{ownerQuotes.map((quote) => <FadeIn key={quote.text}><figure className={v.voice}><blockquote>{quote.text}</blockquote><figcaption><span>{quote.who}</span><a href={THREAD} target="_blank" rel="noopener noreferrer"><ArrowLabel>Read the thread</ArrowLabel></a></figcaption></figure></FadeIn>)}</div>
    </div></section>

    <section id="running-costs" className={`${s.section} ${s.sectionAlt}`}><div className={s.wrap}>
      <div className={v.costGrid}>
        <div><p className={`${s.eyebrow} ${v.eyebrow}`}>03 / What you pay today</p><h2 className={v.costTitle}>Add up what{" "}<br />the site costs.</h2><p className={v.processLead}>Hosting, plugin licences and maintenance usually arrive as separate bills. We add them up with you and compare the total with what a new site costs to build and run.</p></div>
        <div>
          <div className={v.costList}>{costLines.map(([label, source], index) => <div key={label}><b aria-hidden="true">0{index + 1}</b><p>{label}</p><span>{source}</span></div>)}</div>
          <div className={v.costNote}><h3>What changes after a rebuild</h3><p>A small custom site usually costs about $20 a month to run, plus your yearly domain renewal. That&apos;s Vercel&apos;s Pro plan at {spec("vercel-pro-price").value}, with one seat and the same amount of usage included (read {asOf("vercel-pro-price")}), and the Sanity editor on its free plan for up to 20 people. More seats or heavy use cost extra. The plugin licences and plugin updates go. The site&apos;s code still needs updates. Our Website Care &amp; SEO Plan does that from $500 a month, hosting included, or you can use a developer you choose. If you stay on WordPress, the bills in the list stay too. If you keep it only as the editor, you still pay for its hosting and updates.</p></div>
          <div className={v.costAction}><QuoteModalButton cta="wp_preview_costs" location="wordpress_migration" className={s.textLink}><ArrowLabel>Send us your renewal list and we&apos;ll total it</ArrowLabel></QuoteModalButton></div>
        </div>
      </div>
    </div></section>

    <section id="process" className={s.section}><div className={s.wrap}>
      <div className={v.processGrid}><div className={v.processIntro}><p className={`${s.eyebrow} ${v.eyebrow}`}>04 / The move</p><h2 className={v.processTitle}>What moves from WordPress, and what we rebuild.</h2><p className={v.processLead}>WordPress&apos;s own export file carries posts, pages, comments, categories, tags and users. It doesn&apos;t carry your theme&apos;s design or what your plugins do, so the plan names how each form, slider, booking tool and SEO plugin setting is rebuilt in Next.js before we quote.</p><p className={v.processLead}>The search side gets the same care: every old URL, title, description and canonical tag is listed, each changed address gets a permanent redirect, and the redirects stay live for at least a year, as Google asks. Rankings can fluctuate during a move. We test the old links and monitor Search Console for errors. <Link href="/blog/will-migrating-hurt-my-seo#migration-seo-checklist" className="underline">See the full migration checklist</Link>.</p></div><div className={v.processList}>{stages.map((stage, index) => <div className={v.processStep} key={stage.title}><b>0{index + 1}</b><div><h3>{stage.title}</h3><p>{stage.body}</p></div></div>)}</div></div>
    </div></section>

    <section className={`${s.section} ${s.sectionDark}`}><div className={s.wrap}>
      <div className={v.scopeGrid}><div><p className={`${s.eyebrow} ${v.eyebrow}`}>05 / Starting price</p><p className={v.scopePrice}><PriceAmount value="$1,500" onDark /></p><p className={v.scopeQualifier}>Starter, up to 7 pages. Growth covers 8 to 20 pages from $3,500, and Scale starts at $5,000. Each one includes moving your content and redirecting your old addresses. Paid 30% to start and 70% at launch.</p></div><div><h2 className={v.scopeTitle}>What a WordPress{" "}<br /><span><HeadingEmphasis text="migration costs." phrase="costs" onDark /></span></h2><p className={v.scopeCopy}>You get one fixed price in writing before work begins. It names the pages, redirects, checks and third-party costs. If we fail to deliver the signed scope, we refund 100% of the fees paid for it and start the refund within 4 to 5 business days. Free support runs 15 days after launch on a site of up to 7 pages and 30 days on a larger one. The domain and editor are in your name. So is the hosting, unless you take it with our care plan.</p><div className={s.heroActions}><Link href="/pricing" className={s.buttonLight}><ArrowLabel>Explore all starting scopes</ArrowLabel></Link><QuoteModalButton cta="wp_preview_scope" location="wordpress_migration" className={s.buttonLight}><ArrowLabel>Talk to the founders</ArrowLabel></QuoteModalButton></div></div></div>
      <div className={v.scopeList}><div><b>01 / Written scope</b><p>What we build, what moves and what isn&apos;t included.</p></div><div><b>02 / Handover check</b><p>We aim for 90 or more in Google&apos;s Lighthouse speed test, on mobile and desktop, for the pages named in your quote. We run it three times before handover. It&apos;s a lab test, so it doesn&apos;t promise rankings or sales.</p></div><div><b>03 / Your control</b><p>The code and design files are yours once you&apos;ve paid in full, and the accounts are in your name. The ownership table further down goes through each part.</p></div></div>
    </div></section>

    {/* 28 Dec 2026: our own count of published prices (docs/research/datasets/wordpress-move-prices-2026-12). Never name the companies. */}
    <section id="market-prices" className={`${s.section} ${s.sectionAlt}`}><div className={s.wrap}>
      <FadeIn className={`${s.sectionHead} ${v.sectionHead}`}><div><p className={`${s.eyebrow} ${v.eyebrow}`}>Prices we found / 28 December 2026</p><h2 className={v.narrativeTitle}>What do other companies charge to move a WordPress site?</h2></div><p>About ${prices.middle.toLocaleString("en-US")} is the middle starting price. We ran 20 US Google searches, read the websites of {prices.read} companies and found {prices.publish} that publish their own price for moving a WordPress site to custom code, such as Next.js or Astro.</p></FadeIn>
      <table role="table" className={t.table}>
        <thead role="rowgroup"><tr role="row">{["Lowest price for the move", "Companies"].map((h) => <th key={h} role="columnheader" scope="col">{h}</th>)}</tr></thead>
        <tbody role="rowgroup">{prices.bands.map(([band, n]) => <tr key={band} role="row"><th role="rowheader" scope="row" style={{ width: "auto" }}>{band}</th><td role="cell" data-label="Companies">{n} of {prices.publish}</td></tr>)}</tbody>
      </table>
      <p className={v.marketNote}>Only {prices.sayPages} of the {prices.publish} say how many pages the price covers. For {prices.eightOrFewer} of those it&apos;s eight pages or fewer, with a middle price of ${prices.eightOrFewerMiddle.toLocaleString("en-US")}. Ours starts at {startingPrice("Starter")} for up to 7 pages. And {prices.keepWordPress} of the {prices.publish} keep WordPress as the editor, so you still pay to host and update it. Ask every company for the page count and the yearly running cost. These companies aren&apos;t an average of the whole market, and we don&apos;t name them. <a href={datasetFolderUrl("wordpress-move-prices-2026-12")} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">See the prices and how we collected them<span className="sr-only"> (opens in a new tab)</span></a></p>
    </div></section>

    <OwnershipCompare platforms={SERVICE_PORTABILITY["wordpress-migration"]} serviceSlug="wordpress-migration" number="06" alt={false} />

    <section id="questions" className={`${s.section} ${s.sectionAlt}`}><div className={s.wrap}>
      <FadeIn className={`${s.sectionHead} ${v.sectionHead}`}><div><p className={`${s.eyebrow} ${v.eyebrow}`}>07 / Before you decide</p><h2 className={v.narrativeTitle}>WordPress migration questions: cost, search and timing.</h2></div><p>We answer these against your real website and put the project-specific answers into the quote.</p></FadeIn>
      <FaqRows faqs={migrationFaqs().map(({ q, a }) => ({ question: q, answer: a }))} />
      <nav className={v.guides} aria-label="WordPress migration guides">
        <Link href="/blog/when-to-rebuild-an-aging-system">When to fix or rebuild a business system</Link>
        <Link href="/blog/wordpress-migration-cost"><ArrowLabel>What affects a WordPress migration quote</ArrowLabel></Link>
        <Link href="/blog/how-to-migrate-wordpress-to-nextjs"><ArrowLabel>The WordPress to Next.js migration steps</ArrowLabel></Link>
        <Link href="/blog/will-migrating-hurt-my-seo"><ArrowLabel>What a website move means for SEO</ArrowLabel></Link>
        <Link href="/blog/wordpress-vs-nextjs"><ArrowLabel>WordPress or Next.js: requirements and cost</ArrowLabel></Link>
        <Link href="/blog/wordpress-vs-custom-code-real-cost-3-years"><ArrowLabel>What WordPress costs over three years</ArrowLabel></Link>
        <Link href="/blog/how-to-fix-slow-wordpress"><ArrowLabel>How to fix a slow WordPress site</ArrowLabel></Link>
        <Link href="/blog/elementor-kills-seo"><ArrowLabel>Does Elementor hurt SEO?</ArrowLabel></Link>
        <Link href="/blog/wordpress-traffic-drop-speed"><ArrowLabel>Why WordPress traffic drops</ArrowLabel></Link>
        <Link href="/blog/wordpress-ai-security-risk-2026"><ArrowLabel>WordPress AI plugin security</ArrowLabel></Link>
      </nav>
      <div style={{ marginTop: 30 }}><QuoteModalButton cta="wp_preview_close" location="wordpress_migration" className={s.button}><ArrowLabel>Talk to the founders</ArrowLabel></QuoteModalButton></div>
    </div></section>
  </div></PreviewShell>;
}
