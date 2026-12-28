import Image from "next/image";
import PriceAmount from "@/components/redesign/PriceAmount";
import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
import PreviewShell from "@/components/redesign/PreviewShell";
import QuoteModalButton from "@/components/ui/QuoteModalButton";
import CalModalButton from "@/components/ui/CalModalButton";
import { CAL_BOOKING_URL } from "@/lib/booking";
import FaqRows from "@/components/ui/FaqRows";
import { COMMERCIAL, startingPrice } from "@/data/company-facts";
import { pricingFaqs } from "@/data/pricing-faqs";
import { CLIENT_REVIEWS } from "@/data/reviews";
import s from "@/components/redesign/CommercialPreview.module.css";
import v from "./PricingPreview.module.css";
import ArrowLabel from "@/components/ui/ArrowLabel";


function fact(label: string) {
  const value = COMMERCIAL.find(item => item.label === label)?.value;
  if (!value) throw new Error(`Missing commercial fact: ${label}`);
  return value;
}

const tiers = [
  { name: "Starter", summary: "Custom website, up to 7 pages", note: "A focused first website", detail: fact("Starter"), timing: fact("Delivery, Starter") },
  { name: "Growth", summary: "Custom website, 8 to 20 pages", note: "More pages and content", detail: fact("Growth"), timing: fact("Delivery, Growth") },
  { name: "Scale", summary: "21+ pages or a complex store", note: "A larger or connected build", detail: fact("Scale"), timing: fact("Delivery, Scale") },
] as const;
// Single jobs on a site or system the client already has. Landing page: owner, 14 Dec 2026; the other
// five: owner, 28 Dec 2026. They sit below the website packages, in smaller type, so a buyer who
// needs a website isn't pulled towards a $500 job. Prices and terms are read from COMMERCIAL.
const smallJobs = ([
  ["landing-page", "Landing page", "/services/landing-page-design", "What a landing page includes"],
  ["code-check", "Code check", "/services/website-takeover#code-check", "What the code check covers"],
  ["accessibility-test", "Accessibility test", "/services/website-accessibility", "How we test a website"],
  ["quickbooks-connection", "QuickBooks connection", "/blog/quickbooks-api-integration", "How a QuickBooks connection works"],
  ["automated-workflow", "Automated workflow", "/services/ai-automation", "What we can automate"],
  ["ai-chatbot", "AI chatbot", "/services/ai-automation#questions", "Questions about AI chatbots"],
] as const).map(([id, name, href, link]) => {
  const price = startingPrice(name);
  const from = fact(name).startsWith("From ");
  return { id, name, href, link, price, from, terms: fact(name).replace(from ? `From ${price}. ` : `${price}, fixed. `, "") };
});
const systemOffer = fact("Website + operations system");
const systemPriceMatch = systemOffer.match(/^From (\$[\d,]+)\./)?.[1];
if (!systemPriceMatch) throw new Error("Missing website and operations system starting price.");
const systemPrice: string = systemPriceMatch;

const questions = [
  "Which package should I start with?",
  "What does it cost to take over a website someone else built?",
  "What can I change myself, and what still needs you?",
  "When do I pay?",
  "Can I pay for my website in monthly installments?",
  "Will we sign a contract, and do you sign NDAs?",
  "What support is included?",
  "How is the 90+ performance target checked?",
  "What if the honest answer is that we should not migrate?",
  "Who will actually build my project?",
  "Who finishes my project if one of the founders is unavailable?",
  "Can I ask you not to use AI tools on my project?",
  "Can the hosting move into my own account?",
];

/**
 * The pricing FAQs this page shows, in order. The live /pricing builds its
 * FAQPage data from this (30 Sep 2026), so it lists only visible questions.
 */
export function pricingPageFaqs() {
  return questions.map((q) => {
    const faq = pricingFaqs.find((item) => item.q === q);
    if (!faq) throw new Error(`Missing pricing FAQ: ${q}`);
    return faq;
  });
}

export function PricingPreview() {
  const review = CLIENT_REVIEWS.find(item => item.id === "emblematic-studio");
  if (!review) throw new Error("Missing Emblematic Studio review");
  return <PreviewShell condensed><div className={s.page}>
    <header className={v.hero}><div className={`${s.wrap} ${v.heroGrid}`}>
      <div>
        <h1 className={v.heroTitle}>Website and system pricing</h1>
        <p className={v.heroCopy}>These are starting prices. Before work begins, you get a written quote listing what we’ll build, how you’ll test it and the final price.</p>
      </div>
      <nav className={v.startingPrices} aria-label="Starting prices">
        {tiers.map(tier => (
          <a key={tier.name} href={`#${tier.name.toLowerCase()}`}>
            <span>{tier.summary}</span>
            <strong>From <PriceAmount value={startingPrice(tier.name)} onDark /></strong>
          </a>
        ))}
        <a href="#systems"><span>Website + operations system</span><strong>From <PriceAmount value={systemPrice} onDark /></strong></a>
        <a href="#smaller-jobs"><span>A smaller job on your current site</span><strong>From <PriceAmount value={smallJobs[0].price} onDark /></strong></a>
      </nav>
    </div></header>

    <section id="find-your-fit" className={`${s.section} ${s.sectionAlt}`}><div className={s.wrap}>
      <FadeIn className={s.sectionHead}><div><h2 className={s.heading}>What are you building?</h2></div><p>You do not need to know your page count yet. Start with the kind of work; we will identify the closest published scope after seeing what the site needs to do. Only need one job on your current site? See the <a href="#smaller-jobs" className="underline underline-offset-4">smaller jobs</a>.</p></FadeIn>
      <div className={v.pathGrid}>
        <FadeIn delay={1}><a href="#starter" className={v.pathCard}><div><span className={s.eyebrow}>A first or smaller site</span><strong>A focused website.</strong><p>Core pages, and a blog if you want one, with an editor for your words and images. New, or moved from your old site.</p></div><span><ArrowLabel>Explore Starter</ArrowLabel></span></a></FadeIn>
        <FadeIn delay={2}><a href="#growth" className={v.pathCard}><div><span className={s.eyebrow}>A fuller website</span><strong>More to connect.</strong><p>More pages and content, with a tailored editor. New, or moved from your old site.</p></div><span><ArrowLabel>Explore Growth</ArrowLabel></span></a></FadeIn>
        <FadeIn delay={3}><a href="#scale" className={v.pathCard}><div><span className={s.eyebrow}>Commerce or complexity</span><strong>A bigger system.</strong><p>More than 500 products, subscriptions, multiple languages or custom logic.</p></div><span><ArrowLabel>Explore Scale</ArrowLabel></span></a></FadeIn>
      </div>
    </div></section>

    <section id="scopes" className={s.section}><div className={s.wrap}>
      <div className={s.sectionHead}><div><h2 className={s.heading}>Starting prices and scope</h2></div><p>These are starting prices, not instant quotes. Page count helps place a project; content, integrations, approvals and migration risk set its actual scope. WordPress sites start from the same prices; repairs are quoted separately.</p></div>
      <div className={s.tierList}>
        {tiers.map(tier => {
        const price = startingPrice(tier.name);
        return <FadeIn className={`${s.tier} ${v.tierAnchor}`} id={tier.name.toLowerCase()} key={tier.name}>
          <div><span className={s.tag}>{tier.note}</span><h3 className={s.tierName}>{tier.name}</h3></div>
          <div><p className={s.tierBody}>{tier.detail.replace(`From ${price}. `, "")}</p><p className={s.tierMeta}>Planning delivery range: {tier.timing}</p></div>
          <div><p className={s.tierPrice}><PriceAmount value={price} /></p><p className={s.tierMeta}>Starting price{" "}<br />Final amount in your written quote</p></div>
        </FadeIn>;
      })}</div>
      {/* 14 Nov 2026, Imran's brief: a fourth option, set apart from the website tiers.
          21 Nov 2026, Imran's decisions: from $10,000. */}
      <FadeIn className={`${s.tier} ${v.tierAnchor} ${v.systemCard}`} id="systems" style={{ marginTop: 28, padding: "28px 24px" }}>
        <div><span className={s.tag}>Custom workflows and portals</span><h3 className={s.tierName}>Website + operations system</h3></div>
        <div><p className={s.tierBody}>{systemOffer.replace(`From ${systemPrice}. `, "")} Pay 30 / 40 / 30, with the last 30% after a live booking test.</p><p className={s.tierBody} style={{ marginTop: 14 }}><strong>Only need a CRM or a portal?</strong>{` ${fact("CRM or portal on its own")}`}</p><p className={s.tierMeta}><Link href="/work/a-step-above-medical" className={s.textLink}><ArrowLabel>See the training system we built</ArrowLabel></Link></p></div>
        <div><p className={s.tierPrice}><PriceAmount value={systemPrice} /></p><p className={s.tierMeta}>Starting price{" "}<br />Final amount in your written quote</p><CalModalButton fallbackHref={CAL_BOOKING_URL} className={s.button}>Book a workflow call</CalModalButton></div>
      </FadeIn>
      <p style={{ maxWidth: 760, marginTop: 28, fontSize: 15, lineHeight: 1.65, color: "#5E5B55" }}>{fact("Above that range")} Delivery ranges overlap; the accepted written terms set your project&apos;s dates, and <Link href="/blog/how-long-does-a-custom-website-take" className={s.textLink}>our timeline guide</Link> shows what moves them. {fact("Payment structure")} <Link href="/services/wordpress" className={s.textLink}><ArrowLabel>Explore WordPress website builds</ArrowLabel></Link></p>
      <div className={s.rail}><a href="#quote"><ArrowLabel arrow="↓">How quotes work</ArrowLabel></a><a href="#questions" className={s.questionJump}><ArrowLabel arrow="↓">Common questions</ArrowLabel></a><Link href="/services/wordpress-migration"><ArrowLabel>WordPress migration example</ArrowLabel></Link></div>
      <div id="smaller-jobs" className={v.jobsHead}><h2>Smaller jobs on the site you have</h2><p>You don&apos;t need a new website for any of these. Each one gets its price in writing before you pay.</p></div>
      <div className={v.jobs}>{smallJobs.map(job => <article key={job.id} id={job.id} className={v.job}>
        <h3>{job.name}</h3>
        <p className={v.jobPrice}>{job.from ? "From " : ""}<PriceAmount value={job.price} />{job.from ? "" : " fixed"}</p>
        <p>{job.terms}</p>
        <Link href={job.href} className={s.textLink}>{job.link} <span aria-hidden="true">↗</span></Link>
      </article>)}</div>
    </div></section>

    <section id="quote" className={`${s.section} ${s.sectionAlt}`}><div className={s.wrap}>
      <div className={s.sectionHead}><div><h2 className={s.heading}>What goes in your quote</h2></div><p>Your proposal lists the deliverables, exclusions, payment dates, third-party fees and the tests you'll use to sign off the work. Comparing a cheaper quote? <Link href="/blog/cheap-web-developer" className="underline">Ask these 11 questions before you pay a deposit</Link>. Planning a redesign? See <Link href="/blog/website-redesign-cost" className="underline">what changes the price of a redesign</Link>.</p></div>
      <div className={s.numberGrid}>
        <div className={s.numberItem}><span className={s.eyebrow}>Before work</span><strong>Scope.</strong><p>We list pages, content, integrations, responsibilities and what is outside the build.</p></div>
        <div className={s.numberItem}><span className={s.eyebrow}>Before handover</span><strong>Checks.</strong><p>We test the agreed pages, forms and connections, and record the speed checks before handover.</p><details className={v.measurement}><summary>How we measure performance</summary><p>{fact("Performance acceptance")}</p></details></div>
        <div className={s.numberItem}><span className={s.eyebrow}>After launch</span><strong>Control.</strong><p>{fact("Ownership on handover")} Hosting, and support after the free days, are agreed separately.</p></div>
      </div>
      <div className={v.costComparison} role="group" aria-label="Build costs, monthly plans and provider bills">
        <div className={v.costRow}><div><span className={s.eyebrow}>One-time</span><h3>Your build</h3></div><p>Smaller jobs from <PriceAmount value={smallJobs[0].price} />. Custom websites from <PriceAmount value="$1,500" />. Website and operations systems from <PriceAmount value="$10,000" />. Your written proposal sets the fixed price, inclusions and payment stages.</p></div>
        <div className={v.costRow}><div><span className={s.eyebrow}>Optional monthly plan</span><h3>Care and growth</h3></div><div><p>This is not what your site costs to run. The plan pays for ongoing growth work: keyword research and on-page SEO, 4 blog posts a month, updates, fixes and 2 developer hours, with hosting included. Website Care &amp; SEO from <PriceAmount value="$500" /> a month. SEO + Google Ads from <PriceAmount value="$1,300" /> a month.</p><details className={v.measurement}><summary>What the plans include</summary><p>{fact("Ongoing services")}</p></details></div></div>
        <div className={v.costRow}><div><span className={s.eyebrow}>Provider bills</span><h3>What the site costs to run</h3></div><div><p>{fact("Hosting")}</p><p>Any database, email, paid software or other provider charges are itemised in your proposal. Google Ads spend is paid directly to Google, separately from our plan fee. <Link href="/blog/website-monthly-running-cost" className="underline">What you&apos;ll pay each month after launch</Link> goes through each bill.</p></div></div>
      </div>
    </div></section>

    <section className={`${s.section} ${s.sectionAlt}`}><div className={s.wrap}>
      <FadeIn className={v.caseBand}><div><Image src="/work/emblematic-studio.png" alt="Emblematic Studio product website built by PandaCodeGen" width={1912} height={914} sizes="(min-width: 900px) 54vw, 100vw" className={v.caseImage} /></div><div><p className={s.eyebrow}>A client project / Emblematic Studio</p><blockquote className={v.caseQuote}>“{review.quote}”</blockquote><p className={v.caseAttribution}>{review.name} · <a href={review.href} target="_blank" rel="noopener noreferrer" className={s.textLink}><ArrowLabel>{review.platform} review</ArrowLabel></a></p><Link href="/work/emblematic-studio" className={s.textLink}><ArrowLabel>See the project</ArrowLabel></Link></div></FadeIn>
    </div></section>

    <section id="questions" className={s.section} style={{ scrollMarginTop: 110 }}><div className={s.wrap}>
      <div className={s.sectionHead}><div><h2 className={s.heading}>Pricing questions</h2></div><p>Open a question to read the details behind the starting prices.</p></div>
      <FaqRows faqs={pricingPageFaqs().map(({ q, a }) => ({ question: q, answer: a }))} />
      <div className={s.heroActions}><QuoteModalButton cta="pricing_preview_close" location="pricing" className={s.button}><ArrowLabel>Talk to the founders</ArrowLabel></QuoteModalButton></div>
    </div></section>
  </div></PreviewShell>;
}
