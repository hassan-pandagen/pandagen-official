import Image from "next/image";
import HeadingEmphasis from "@/components/redesign/HeadingEmphasis";
import PriceAmount from "@/components/redesign/PriceAmount";
import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
import PreviewShell from "@/components/redesign/PreviewShell";
import QuoteModalButton from "@/components/ui/QuoteModalButton";
import CalModalButton from "@/components/ui/CalModalButton";
import { CAL_BOOKING_URL } from "@/lib/booking";
import FaqRows from "@/components/ui/FaqRows";
import { COMMERCIAL } from "@/data/company-facts";
import { pricingFaqs } from "@/data/pricing-faqs";
import { CLIENT_REVIEWS } from "@/data/reviews";
import s from "@/components/redesign/CommercialPreview.module.css";
import v from "./PricingPreview.module.css";


function fact(label: string) {
  const value = COMMERCIAL.find(item => item.label === label)?.value;
  if (!value) throw new Error(`Missing commercial fact: ${label}`);
  return value;
}

const tiers = [
  { name: "Starter", number: "01", note: "A focused first website", detail: fact("Starter"), timing: fact("Delivery, Starter") },
  { name: "Growth", number: "02", note: "More content or a full move", detail: fact("Growth"), timing: fact("Delivery, Growth") },
  { name: "Scale", number: "03", note: "A larger or connected build", detail: fact("Scale"), timing: fact("Delivery, Scale") },
];
// 14 Dec 2026, owner: a landing page on a site the client already has, from $500.
const landingOffer = fact("Landing page");
const systemOffer = fact("Website + operations system");
const systemPriceMatch = systemOffer.match(/^From (\$[\d,]+)\./)?.[1];
if (!systemPriceMatch) throw new Error("Missing website and operations system starting price.");
const systemPrice: string = systemPriceMatch;

const questions = [
  "Which package should I start with?",
  "What can I change myself, and what still needs you?",
  "When do I pay?",
  "What support is included?",
  "How is the 90+ performance target checked?",
  "What if the honest answer is that we should not migrate?",
  "Who will actually build my project?",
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
      <div><p className={s.eyebrow} style={{ color: "#E8763A" }}>PandaCodeGen / Example scopes</p><h1 className={v.heroTitle}>A better site.{" "}<br /><span style={{ color: "#ebe9e4" }}><HeadingEmphasis text="A clear price." phrase="clear price" onDark /></span></h1><p className={v.heroCopy}>Custom website builds start at <strong><PriceAmount value="$1,500" onDark /></strong>. WordPress builds are quoted to their own scope. We agree the pages, features, handover checks and final price in writing before work begins.</p><div className={s.heroActions}><a href="#find-your-fit" className={s.buttonLight}>Find your starting point ↓</a><QuoteModalButton cta="pricing_preview_hero" location="pricing" className={s.buttonLight}>Talk to the founders ↗</QuoteModalButton></div></div>
      <div className={v.proposal} aria-label="Illustration of the three parts of a written proposal"><div className={v.proposalTop}><span>Example custom build</span><span>01 / 03</span></div><p className={v.proposalPrice}><PriceAmount value="$1,500" /></p><p className={v.proposalLabel}>Published starting price for a focused custom website. Your quote sets the final amount.</p><div style={{ marginTop: 34 }}><div className={v.proposalRow}><span>What gets built</span><span>Named</span></div><div className={v.proposalRow}><span>How it is checked</span><span>Named</span></div><div className={v.proposalRow}><span>What you own</span><span>Named</span></div></div></div>
    </div></header>

    <section id="find-your-fit" className={`${s.section} ${s.sectionAlt}`}><div className={s.wrap}>
      <FadeIn className={s.sectionHead}><div><p className={s.eyebrow}>01 / Your starting point</p><h2 className={s.heading}>What are you{" "}<br /><span className={v.sectionAccent}>building?</span></h2></div><p>You do not need to know your page count yet. Start with the kind of work; we will identify the closest published scope after seeing what the site needs to do.</p></FadeIn>
      <div className={v.pathGrid}>
        <FadeIn delay={1}><a href="#starter" className={v.pathCard}><div><span className={s.eyebrow}>A first or smaller site</span><strong>A focused website.</strong><p>Core pages and an editor for the words and images your team changes.</p></div><span>Explore Starter ↗</span></a></FadeIn>
        <FadeIn delay={2}><a href="#growth" className={v.pathCard}><div><span className={s.eyebrow}>A fuller website or migration</span><strong>More to connect.</strong><p>More content, a tailored editor, or an existing site with URLs to move.</p></div><span>Explore Growth ↗</span></a></FadeIn>
        <FadeIn delay={3}><a href="#scale" className={v.pathCard}><div><span className={s.eyebrow}>Commerce or complexity</span><strong>A bigger system.</strong><p>Large catalogues, subscriptions, multiple languages or custom logic.</p></div><span>Explore Scale ↗</span></a></FadeIn>
      </div>
    </div></section>

    <section id="scopes" className={s.section}><div className={s.wrap}>
      <div className={s.sectionHead}><div><p className={s.eyebrow}>01 / Starting points</p><h2 className={s.heading}>Find the shape{" "}<br /><HeadingEmphasis text="of your project." /></h2></div><p>These are custom-build starting prices, not instant quotes. Page count helps place a project; content, integrations, approvals and migration risk set its actual scope. WordPress work is quoted separately.</p></div>
      <div className={s.tierList}>
        <FadeIn className={`${s.tier} ${v.tierAnchor}`} id="landing-page">
          <div><span className={s.tag}>A smaller job / One page</span><h3 className={s.tierName}>Landing page</h3></div>
          <div><p className={s.tierBody}>{landingOffer.replace("From $500. ", "")}</p><p className={s.tierMeta}><Link href="/services/landing-page-design" className={s.textLink}>What a landing page includes ↗</Link></p></div>
          <div><p className={s.tierPrice}><PriceAmount value="$500" /></p><p className={s.tierMeta}>Starting price{" "}<br />Final amount in your written quote</p></div>
        </FadeIn>
        {tiers.map(tier => {
        const price = tier.detail.match(/From \$[\d,]+/)?.[0];
        if (!price) throw new Error(`Missing price in ${tier.name} fact`);
        return <FadeIn className={`${s.tier} ${v.tierAnchor}`} id={tier.name.toLowerCase()} key={tier.name}>
          <div><span className={s.tag}>{tier.number} / {tier.note}</span><h3 className={s.tierName}>{tier.name}</h3></div>
          <div><p className={s.tierBody}>{tier.detail.replace(`${price}. `, "")}</p><p className={s.tierMeta}>Planning delivery range: {tier.timing}</p></div>
          <div><p className={s.tierPrice}><PriceAmount value={price.replace("From ", "")} /></p><p className={s.tierMeta}>Starting price{" "}<br />Final amount in your written quote</p></div>
        </FadeIn>;
      })}</div>
      {/* 14 Nov 2026, Imran's brief: a fourth option, set apart from the website tiers.
          21 Nov 2026, Imran's decisions: from $10,000. */}
      <FadeIn className={`${s.tier} ${v.tierAnchor}`} id="systems" style={{ marginTop: 28, border: "1px solid #1C1917", backgroundColor: "#F4F2EE", padding: "28px 24px" }}>
        <div><span className={s.tag}>04 / Beyond the website tiers</span><h3 className={s.tierName}>Website + operations system</h3></div>
        <div><p className={s.tierBody}>{systemOffer.replace(`From ${systemPrice}. `, "")} Pay 30 / 40 / 30, with the last 30% after a live booking test.</p><p className={s.tierMeta}><Link href="/work/a-step-above-medical" className={s.textLink}>See the training system we built ↗</Link></p></div>
        <div><p className={s.tierPrice}><PriceAmount value={systemPrice} /></p><p className={s.tierMeta}>Starting price{" "}<br />Final amount in your written quote</p><CalModalButton fallbackHref={CAL_BOOKING_URL} className={s.button}>Book a workflow call</CalModalButton></div>
      </FadeIn>
      <p style={{ maxWidth: 760, marginTop: 28, fontSize: 15, lineHeight: 1.65, color: "#5E5B55" }}>{fact("Above that range")} Delivery ranges overlap; the accepted written terms set your project&apos;s dates. <Link href="/services/wordpress" className={s.textLink}>Explore WordPress website builds ↗</Link></p>
      <div className={s.rail}><a href="#quote">How quotes work ↓</a><a href="#questions" className={s.questionJump}>Common questions ↓</a><Link href="/services/wordpress-migration">WordPress migration example ↗</Link></div>
    </div></section>

    <section className={`${s.section} ${s.sectionAlt}`}><div className={s.wrap}>
      <FadeIn className={v.caseBand}><div><Image src="/work/emblematic-studio.png" alt="Emblematic Studio product website built by PandaCodeGen" width={1912} height={914} sizes="(min-width: 900px) 54vw, 100vw" className={v.caseImage} /></div><div><p className={s.eyebrow}>A client project / Emblematic Studio</p><blockquote className={v.caseQuote}>“{review.quote}”</blockquote><p className={v.caseAttribution}>{review.name} · <a href={review.href} target="_blank" rel="noopener noreferrer" className={s.textLink}>{review.platform} review ↗</a></p><Link href="/work/emblematic-studio" className={s.textLink}>See the project ↗</Link></div></FadeIn>
    </div></section>

    <section id="quote" className={`${s.section} ${s.sectionAlt}`}><div className={s.wrap}>
      <div className={s.sectionHead}><div><p className={s.eyebrow}>02 / The agreement</p><h2 className={s.heading}>The useful detail{" "}<br /><span className={v.sectionAccent}>is in writing.</span></h2></div><p>The starting price starts a conversation. The approved proposal is where the deliverables, exclusions, payment dates, third-party fees and acceptance checks become specific. Comparing a cheaper quote? <Link href="/blog/cheap-web-developer" className="underline">Ask these 11 questions before you pay a deposit</Link>.</p></div>
      <div className={s.numberGrid}>
        <div className={s.numberItem}><span className={s.eyebrow}>Before work</span><strong>Scope.</strong><p>We list pages, content, integrations, responsibilities and what is outside the build.</p></div>
        <div className={s.numberItem}><span className={s.eyebrow}>Before handover</span><strong>Checks.</strong><p>We test the agreed pages, forms and connections, and record the speed checks before handover.</p><details className={v.measurement}><summary>How we measure performance</summary><p>{fact("Performance acceptance")}</p></details></div>
        <div className={s.numberItem}><span className={s.eyebrow}>After launch</span><strong>Control.</strong><p>{fact("Ownership on handover")} Support and hosting are agreed separately.</p></div>
      </div>
      <div className={v.costComparison} aria-label="Build costs, monthly plans and provider bills">
        <div className={v.costRow}><div><span className={s.eyebrow}>One-time</span><h3>Your build</h3></div><p>Landing pages from <PriceAmount value="$500" />. Custom websites from <PriceAmount value="$1,500" />. Website and operations systems from <PriceAmount value="$10,000" />. Your written proposal sets the fixed price, inclusions and payment stages.</p></div>
        <div className={v.costRow}><div><span className={s.eyebrow}>Optional monthly plan</span><h3>Care and growth</h3></div><div><p>Website Care &amp; SEO from <PriceAmount value="$500" /> a month. SEO + Google Ads from <PriceAmount value="$1,300" /> a month.</p><details className={v.measurement}><summary>What the plans include</summary><p>{fact("Ongoing services")}</p></details></div></div>
        <div className={v.costRow}><div><span className={s.eyebrow}>Provider bills</span><h3>Hosting and other services</h3></div><div><p>{fact("Hosting")}</p><p>Any database, email, paid software or other provider charges are itemised in your proposal. Google Ads spend is paid directly to Google, separately from our plan fee.</p></div></div>
      </div>
    </div></section>

    <section id="questions" className={s.section} style={{ scrollMarginTop: 110 }}><div className={s.wrap}>
      <div className={s.sectionHead}><div><p className={s.eyebrow}>03 / Questions</p><h2 className={s.heading}>Before you{" "}<br />commit.</h2></div><p>Open a question to read the details behind the starting prices.</p></div>
      <FaqRows faqs={pricingPageFaqs().map(({ q, a }) => ({ question: q, answer: a }))} />
      <div className={s.heroActions} style={{ marginTop: 30 }}><QuoteModalButton cta="pricing_preview_close" location="pricing" className={s.button}>Talk to the founders ↗</QuoteModalButton><a className={s.textLink} href="#questions">Read all pricing questions ↓</a></div>
    </div></section>
  </div></PreviewShell>;
}
