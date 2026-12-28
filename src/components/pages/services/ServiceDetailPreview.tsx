import { QuotedIn } from "@/components/redesign/QuotedIn";
import AskAssistantButton from "@/components/assistant/AskAssistantButton";
import Image from "next/image";
import SearchConsoleChartPreview from "./SearchConsoleChartPreview";
import GoogleAiVisibilityProof from "./GoogleAiVisibilityProof";
import MedicalServiceProof from "./MedicalServiceProof";
import AsamServiceEvidence from "./AsamServiceEvidence";
import ServicePackage from "./ServicePackage";
import ServiceSearchFoundations from "./ServiceSearchFoundations";
import ServiceHeroActions from "./ServiceHeroActions";
import ServiceRules from "./ServiceRules";
import { monthly, usd, window_ } from "@/data/ai-referral-facts";
import { spec } from "@/data/spec-facts";
import ServicePreviewEnlarge from "./ServicePreviewEnlarge";
import { CmsPreviewLegend, CmsPreviewMarkers } from "./CmsPreviewAnnotations";
import annotations from "./CmsPreviewAnnotations.module.css";
import { editorPreviewFor } from "./editor-preview-data";
import EditorScreenshot, { EditorPreviewNotes } from "./EditorScreenshot";
import HeadingEmphasis from "@/components/redesign/HeadingEmphasis";
import PriceAmount from "@/components/redesign/PriceAmount";
import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
import SlidingActions from "@/components/ui/SlidingActions";
import QuoteModalButton from "@/components/ui/QuoteModalButton";
import FaqRows from "@/components/ui/FaqRows";
import PreviewShell from "@/components/redesign/PreviewShell";
import OwnershipCompare from "@/components/redesign/OwnershipCompare";
import { SERVICE_PORTABILITY } from "@/data/platform-portability";
import { CLIENT_REVIEWS } from "@/data/reviews";

/** Services whose process includes moving an existing site; they link the migration checklist. */
const MIGRATION_SERVICES = new Set(["woocommerce", "wix", "squarespace", "webflow", "cms-development", "medical-website-design"]);
import { serviceGuides } from "@/data/service-guides";
import type { ServicePreview } from "./service-data";
import { previewFaqs } from "./preview-faqs";
import s from "@/components/redesign/CommercialPreview.module.css";
import v from "./ServicesPreview.module.css";
import t from "./DataTable.module.css";
import ArrowLabel from "@/components/ui/ArrowLabel";

// 4 Dec 2026 template pass (tothbot): section headings name the page topic, not "Questions people ask."
const TOPIC: Record<string, string> = {
  wordpress: "WordPress website", "custom-engineering": "Custom software", "ai-automation": "AI automation", ecommerce: "Online store", shopify: "Shopify store", woocommerce: "WooCommerce store",
  wix: "Wix website", squarespace: "Squarespace website", webflow: "Webflow website", gohighlevel: "GoHighLevel website",
  "ai-seo": "AI SEO", "cms-development": "CMS", "backend-development": "Backend", "small-business-website-design": "Small business website",
  "medical-website-design": "Medical website", "training-business-websites": "Class booking system", "website-maintenance": "Website maintenance", "website-redesign": "Website redesign", "nextjs-development": "Next.js", "nonprofit-website-design": "Nonprofit website", "landing-page-design": "Landing page", "website-accessibility": "Website accessibility", "website-takeover": "Website takeover",
};
// Owner, 3 Dec 2026: not locked to one stack.
const STACK_LINE = "Our usual stack is Next.js, Sanity and Supabase, and we also build on the platform or cloud you already use when it fits better.";

// Pages where the stack sentence does not belong: no build is being chosen there.
const NO_STACK_LINE = new Set(["training-business-websites", "medical-website-design", "website-maintenance", "ai-seo", "nextjs-development", "website-accessibility", "website-takeover"]);

const HERO_PROOF: Partial<Record<string, { text: string; href: string; label: string }>> = {
  "training-business-websites": {
    text: "At A Step Above Medical, students book and pay online. Reminders go out automatically, and staff approve course completion before certificates are sent.",
    href: "/work/a-step-above-medical",
    label: "See the class booking system",
  },
  "cms-development": {
    text: "The owner of Ladies 4 Jesus publishes devotionals and reviews community submissions in Sanity without calling a developer.",
    href: "/work/ladies-4-jesus",
    label: "See how the Ladies 4 Jesus editor works",
  },
  "ai-seo": {
    text: `From ${window_.label}, Panda Patches recorded ${usd(monthly.repullOfStudyWindow.aiRevenueUsd)} in sales from AI assistants such as ChatGPT. Our co-founder owns the store.`,
    href: "/blog/ai-referral-revenue-2026",
    label: "See how we counted them",
  },
  "website-accessibility": {
    text: `Do you take Medicare or Medicaid? Your website and any mobile app have to meet WCAG 2.1 AA by ${spec("hhs-web-date-15-plus").value} with 15 or more employees, or by ${spec("hhs-web-date-under-15").value} with fewer.`,
    href: "/services/website-accessibility#rules",
    label: "See your date and the official text",
  },
  "website-takeover": {
    text: `Check one thing today: whose name your domain is registered in. If it's a .com in your name, ICANN's rules give the registrar ${spec("icann-transfer-code").value} to send you its transfer code once you ask.`,
    href: "/services/website-takeover#accounts",
    label: "See which accounts you can get back yourself",
  },
};

const heroFocus: Record<string, string> = {
  wordpress: "Redesign", "custom-engineering": "follow-ups", "ai-automation": "your own", ecommerce: "custom",
  shopify: "speed", woocommerce: "Keep", wix: "without losing", squarespace: "Redesign it", webflow: "safely",
  gohighlevel: "CRM", "ai-seo": "AEO", "cms-development": "without a developer",
  "backend-development": "portals", "small-business-website-design": "founders",
  "medical-website-design": "clinics", "training-business-websites": "less admin", "website-maintenance": "fixes", "website-redesign": "redirect plan", "nextjs-development": "portals", "nonprofit-website-design": "without", "landing-page-design": "single offers", "website-accessibility": "fix it", "website-takeover": "someone else built",
};

export default function ServiceDetailPreview({ service }: { service: ServicePreview }) {
  const heroProof = HERO_PROOF[service.slug];
  const isMedical = service.slug === "medical-website-design";
  const review = CLIENT_REVIEWS.find(item => item.id === (service.reviewId ?? "marshall-james"));
  if (!review) throw new Error(`Missing review for ${service.slug}`);
  const reviewMatchesProject = Boolean(service.reviewId);
  const reviewCard = <figure className={v.review}><p className={`${s.eyebrow} ${v.eyebrow}`}>{!reviewMatchesProject ? "A separate client review" : service.secondWork ? `${service.workName}, in the client's own words` : "The client, in their own words"}</p><blockquote>“{review.quote}”</blockquote><figcaption><strong>{review.name}</strong><span>{review.platform} · {review.date}</span><a href={review.href} target="_blank" rel="noopener noreferrer"><ArrowLabel>Read the source</ArrowLabel></a></figcaption>{reviewMatchesProject && review.outcomes && <p className={v.reviewNote}>{review.outcomes}</p>}</figure>;
  const questions = previewFaqs[service.slug] ?? [];
  const related = service.relatedService;
  // 4 Oct 2026: which platforms the "what you keep" comparison covers on this page.
  const keeps = SERVICE_PORTABILITY[service.slug];
  const imageAnnotation = editorPreviewFor(service.image);

  const details = (<>
      <div className={v.detail}>
        <FadeIn className={v.detailHead}><div><h3>{service.detailsTitle}</h3></div><p>{service.detailsIntro}</p></FadeIn>
        <div className={v.detailRows}>{service.details.map(([title, body]) => <div className={v.detailRow} key={title}><h4>{title}</h4><p>{body}</p></div>)}</div>
      </div>
  </>);

  return <PreviewShell condensed><div className={`${s.page} ${v.servicePage}`}>
    <header className={v.hero}><div className={s.wrap}>
      {/* 4 Dec 2026, owner: the headline runs full width (about 3 lines); the intro and the
          work screenshot sit side by side below it. Replaces the 8 Oct left-column layout,
          which wrapped long headlines to 6 lines. */}
      <p className={`${s.eyebrow} ${v.eyebrow}`}>PandaCodeGen / {service.category}</p><h1 className={`${v.heroTitle} ${v.heroTitleWide}`}><span className={v.heroTitleFirst}>{service.title}</span>{" "}<span style={{ color: "#1c1917" }}><HeadingEmphasis text={service.accent} phrase={heroFocus[service.slug]} /></span></h1>
      <div className={v.heroGrid}>
        <div className={v.heroCopy}><p className={v.lead}>{service.lead}</p><ServiceHeroActions
          cta={`preview_${service.slug}_hero`}
          location={service.slug}
          workHref={service.slug === "ai-seo" ? "#visibility" : "#work"}
          workLabel={service.slug === "ai-seo" ? "See the visibility report" : service.slug === "shopify" ? "See our Shopify demo" : undefined}
          bookCall={service.bookCall}
        />
          {service.slug === "shopify" && <Link href="/tools/shopify-speed-check" className={`mt-4 inline-block ${s.textLink}`}>Check your store speed</Link>}
          {heroProof && (
            <div className="mt-6 max-w-xl border-l-2 border-cognac pl-4">
              <p className="text-sm leading-relaxed text-charcoal">{heroProof.text}</p>
              <Link href={heroProof.href} className="mt-2 inline-block text-sm font-semibold text-cognac underline underline-offset-4 hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cognac">
                {heroProof.label}
              </Link>
            </div>
          )}
        </div>
        {service.slug === "ai-automation" ? (
          <figure className={v.assistantPreview}>
            <Image src={service.image} alt={service.imageAlt} width={840} height={882} sizes="(max-width: 480px) calc(100vw - 40px), 420px" priority />
            <figcaption className={v.assistantPreviewCaption}>
              <AskAssistantButton className={s.button} />
              <p>{service.imageCaption}</p>
            </figcaption>
          </figure>
        ) : (
          <figure className={v.heroVisual}><div className={v.imageBar}><span className={v.dots} aria-hidden="true"><i/><i/><i/></span>{service.slug === "ai-seo" && <span>Panda Patches / Search Console</span>}</div><div className={annotations.imageFrame}>{service.slug === "ai-seo" ? <SearchConsoleChartPreview priority summary /> : <Image src={service.image} alt={service.imageAlt} width={1912} height={914} sizes="(min-width: 1051px) 50vw, 100vw" priority />}{imageAnnotation && <CmsPreviewMarkers src={service.image} annotation={imageAnnotation} />}</div><figcaption>{service.imageCaption}{imageAnnotation && <CmsPreviewLegend src={service.image} annotation={imageAnnotation} />}</figcaption><ServicePreviewEnlarge src={service.image} alt={service.imageAlt} /></figure>
        )}
      </div>
    </div></header>

    {isMedical && <MedicalServiceProof />}

    {service.slug === "ai-seo" && <AsamServiceEvidence />}

    {service.slug === "ai-seo" && <section aria-labelledby="ai-measurement" className={s.section}><div className={s.wrap}>
      <h2 id="ai-measurement" className={v.storyTitle}>Is AI search bringing your business enquiries?</h2>
      <p className="mt-5 max-w-3xl text-base leading-relaxed">We track four separate signals: citations, mentions of your business, website visits and enquiries or sales. Reports show the dates, questions and platforms checked. For earned media, we record the publication, its topic and any link. We compare those placements with identifiable visits and enquiries over time, and leave visits with no known source unassigned.</p>
      <dl className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Can buyers find you?", "We check whether relevant AI answers cite your pages or name your business."],
          ["Do they visit your website?", "We measure identifiable visits from AI platforms, separately from appearances in answers."],
          ["Do they get in touch or buy?", "We track agreed actions such as enquiries, bookings and purchases where tracking is available."],
          ["What should improve next?", "We use the findings to prioritise clearer answers, stronger evidence and easier next steps for buyers."],
        ].map(([title, body]) => <div key={title} className="border-t border-stone-300 pt-5"><dt className="text-lg font-semibold">{title}</dt><dd className="mt-3 text-base leading-relaxed">{body}</dd></div>)}
      </dl>
      <div className="mt-5 flex flex-wrap gap-6">
        <Link href="/blog/ai-search-visibility-tracking#measure-ai-search-visibility" className={s.textLink}>How we measure AI visibility</Link>
        <Link href="/work/a-step-above-medical#search-visibility" className={s.textLink}>See A Step Above Medical&apos;s search visibility</Link>
        <Link href="/blog/ai-referral-revenue-2026" className={s.textLink}>How Panda Patches tracks sales from AI referrals</Link>
      </div>
    </div></section>}

    {service.slug === "ai-seo" && <GoogleAiVisibilityProof />}

    <section id="work" className={`${s.section} ${s.sectionAlt} ${v.workSection}`}><div className={s.wrap}>
      <FadeIn className={`${s.sectionHead} ${v.sectionHead}`}><div><h2 className={v.storyTitle}><HeadingEmphasis text={service.workTitle} /></h2></div>{service.workIntro.includes("\n\n") ? <div className={v.introParas}>{service.workIntro.split("\n\n").map((para) => <p key={para}>{para}</p>)}</div> : <p>{service.workIntro}</p>}</FadeIn>
      <div className={`${v.workGrid} ${service.secondWork ? v.workPair : ""}`}>
        <FadeIn><Link href={service.workHref} className={v.workImageLink}><EditorScreenshot notes={false} src={service.workImage} alt={service.workAlt} width={1912} height={914} sizes="(min-width: 900px) 56vw, 100vw" /></Link><div className={v.workCaption}><div><p className={`${s.eyebrow} ${v.eyebrow}`}>{"Project"} / {service.workName}</p><p>{service.workDescription}</p></div><Link href={service.workHref} className={s.textLink}><ArrowLabel>Explore {service.workName}</ArrowLabel></Link>{service.workExtraLink && <a href={service.workExtraLink.href} className={s.textLink}><ArrowLabel>{service.workExtraLink.label}</ArrowLabel></a>}</div><EditorPreviewNotes enlargeUnannotated src={service.workImage} alt={service.workAlt} /><p className={v.caveat}>{service.workCaveat}</p></FadeIn>
        {service.secondWork ? <FadeIn delay={2}>
          <Link href={service.secondWork.href} className={v.workImageLink}><EditorScreenshot notes={false} src={service.secondWork.image} alt={service.secondWork.alt} width={1912} height={914} sizes="(min-width: 900px) 40vw, 100vw" /></Link>
          <div className={v.workCaption}><div><p className={`${s.eyebrow} ${v.eyebrow}`}>Project / {service.secondWork.name}</p><p>{service.secondWork.description}</p></div><Link href={service.secondWork.href} className={s.textLink}><ArrowLabel>Explore {service.secondWork.name}</ArrowLabel></Link>{service.secondWork.related && <Link href={service.secondWork.related.href} className={s.textLink}><ArrowLabel>{service.secondWork.related.label}</ArrowLabel></Link>}</div>
          <EditorPreviewNotes enlargeUnannotated src={service.secondWork.image} alt={service.secondWork.alt} /><p className={v.caveat}>{service.secondWork.caveat}</p>
        </FadeIn> : <><FadeIn delay={2}>{reviewCard}{!reviewMatchesProject && <p className={v.reviewNote}>This review describes the client&apos;s experience working with us. It is separate from the featured project and does not verify its technical outcomes.</p>}</FadeIn></>}

      </div>
      {/* 28 Dec 2026: with two projects in the grid, the client's own review goes below them. */}
      {service.secondWork && reviewMatchesProject && <FadeIn className={v.pairReview}>{reviewCard}</FadeIn>}
      {service.changes && <FadeIn>
        <h3 style={{ fontSize: 22, fontWeight: 650, margin: "48px 0 8px" }}>{service.changes.title}</h3>
        {/* Rows stack on phones, so "After" is never off screen. The roles keep it a table for screen readers once CSS changes the display. */}
        <table role="table" className={t.table}>
          <thead role="rowgroup"><tr role="row">{["What", "Before", "After"].map((h) => <th key={h} role="columnheader" scope="col">{h}</th>)}</tr></thead>
          <tbody role="rowgroup">{service.changes.rows.map(([what, before, after]) => <tr key={what} role="row"><th role="rowheader" scope="row">{what}</th><td role="cell" data-label="Before">{before}</td><td role="cell" data-label="After">{after}</td></tr>)}</tbody>
        </table>
        <p className={v.caveat}>{service.changes.note}</p>
      </FadeIn>}
    </div></section>

    {/* 15 Dec 2026, owner: press mentions sit below the client project and review. */}
    <QuotedIn />

    <section id="review" className={`${s.section} ${v.reviewSection}`}><div className={s.wrap}>
      <FadeIn className={`${s.sectionHead} ${v.sectionHead}`}><div><h2 className={v.storyTitle}><HeadingEmphasis text={service.problemTitle} /></h2></div><p>{service.problemIntro}</p></FadeIn>
      <div className={`${v.checkGrid} ${isMedical ? v.medicalChecks : ""}`}>{service.checks.map(([title, body]) => <div className={v.check} key={title}><h3>{title}</h3><p>{body}</p></div>)}</div>
      {service.finding && <FadeIn>
        <h3 id={service.finding.id} style={{ fontSize: 22, fontWeight: 650, margin: "56px 0 8px" }}>{service.finding.title}</h3>
        <p style={{ maxWidth: 760, marginBottom: 14, fontSize: 17, lineHeight: 1.65, color: "#3a3733" }}>{service.finding.intro}</p>
        <table role="table" className={t.table}>
          <thead role="rowgroup"><tr role="row">{service.finding.head.map((h) => <th key={h} role="columnheader" scope="col">{h}</th>)}</tr></thead>
          <tbody role="rowgroup">{service.finding.rows.map(([what, pages]) => <tr key={what} role="row"><th role="rowheader" scope="row" style={{ width: "auto" }}>{what}</th><td role="cell" data-label={service.finding?.head[1]}>{pages}</td></tr>)}</tbody>
        </table>
        <p className={v.caveat}>{service.finding.note} {service.finding.link.href.startsWith("/") ? <Link href={service.finding.link.href} className="underline underline-offset-4">{service.finding.link.label}</Link> : <a href={service.finding.link.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{service.finding.link.label}<span className="sr-only"> (opens in a new tab)</span></a>}</p>
      </FadeIn>}
      {!isMedical && details}
    </div></section>

    {service.rules && <ServiceRules rules={service.rules} />}

    {!isMedical && <ServiceSearchFoundations slug={service.slug} />}


    {service.paths.length > 0 && <section id="approach" className={s.section}><div className={s.wrap}>
      <FadeIn className={`${s.sectionHead} ${v.sectionHead}`}><div><h2 className={v.storyTitle}><HeadingEmphasis text={service.pathTitle} /></h2></div><p>{service.slug === "ai-seo" && !service.pathIntro ? "Answer engine optimization (AEO) makes a page easy to quote when someone asks a question. Generative engine optimization (GEO) makes your business easy for AI tools to find and describe. The work overlaps, so we plan both in one monthly service. We're a web agency, so we make the page changes ourselves." : `${service.pathIntro ?? "We recommend the scope that addresses the evidence from your site and team, then put the work and boundaries in writing."}${NO_STACK_LINE.has(service.slug) ? "" : ` ${STACK_LINE}`}`}</p></FadeIn>
      <div className={v.pathGrid}>{service.paths.map(([label, title, body]) => <div className={v.path} key={title}><span className={`${s.eyebrow} ${v.eyebrow}`}>{label}</span><h3>{title}</h3><p>{body}</p></div>)}</div>
    </div></section>}

    <section className={`${s.section} ${s.sectionAlt}`}><div className={s.wrap}>
      <div className={v.processGrid}><div className={v.processIntro}><p className={`${s.eyebrow} ${v.eyebrow}`}>{service.process?.label.replace(/^\d+ \/ /, "") ?? "The process"}</p><h2 className={s.heading}>{service.process?.title ?? <>{TOPIC[service.slug] ?? "Project"} steps,{" "}<br /><HeadingEmphasis text="from first call to handover." /></>}</h2><p>{service.process?.intro ?? "Each stage creates something you can review. Your proposal names the deliverables and the point where you accept them."}</p>{MIGRATION_SERVICES.has(service.slug) ? <p>Before launch, we check that Google can open every page you want found, that your old links still work, and that images and downloads still open. <Link href="/blog/will-migrating-hurt-my-seo#migration-seo-checklist" className="underline">See the full migration checklist</Link>.</p> : null}</div><div className={v.processList}>{service.steps.map(([title, body], index) => <div className={v.processStep} key={title}><b>0{index + 1}</b><div><h3>{title}</h3><p>{body}</p></div></div>)}</div></div>
    </div></section>

    <section id="scope" className={`${s.section} ${s.sectionDark}`}><div className={s.wrap}>
      <div className={v.scopeGrid}><div><p className={`${s.eyebrow} ${v.eyebrow}`}>{!service.price.startsWith("From") ? "Project pricing" : "Starting price"}</p><p className={v.price}><PriceAmount value={service.price} onDark /></p><p className={v.priceNote}>{!service.price.startsWith("From") ? "The price is agreed before work starts." : "Starting point, not an instant quote."}</p></div><div><h2 className={s.heading}><HeadingEmphasis text={service.priceTitle} onDark /></h2>{service.priceCopy.split("\n\n").map(text => <p key={text.slice(0, 40)} className={v.scopeCopy}>{text}</p>)}<SlidingActions variant="line" className={s.heroActions}><QuoteModalButton cta={`preview_${service.slug}_scope`} location={service.slug} className={s.buttonLight}>Talk to the founders <span aria-hidden="true">↗</span></QuoteModalButton><Link href="/pricing" className={v.darkLink}>See pricing <span aria-hidden="true">↗</span></Link></SlidingActions></div></div>
      <div className={v.scopeNotes}>{service.scopeNotes.map(([title, body]) => <div key={title}><b>{title}</b><p>{body}</p></div>)}</div>
      {service.costs && <div id="running-costs" className={v.runCosts}><div><p className={`${s.eyebrow} ${v.eyebrow}`}>After launch</p><h3 className={v.runTitle}><HeadingEmphasis text={service.costs.title} onDark /></h3><p className={v.runIntro}>{service.costs.intro ?? "The build is a one-off. These are the bills that continue, so add them up before you compare quotes."}</p></div><div><div className={v.runList}>{service.costs.lines.map(([label, detail]) => <div key={label}><p>{label}</p><span>{detail}</span></div>)}</div>{service.costs.note && <p className={v.runNote}>{service.costs.note}</p>}{service.costs.links && <div className={v.runLinks}>{service.costs.links.map((link) => <Link key={link.href} href={link.href} className={v.darkLink}><ArrowLabel>{link.label}</ArrowLabel></Link>)}</div>}</div></div>}
    </div></section>

    {isMedical && <section aria-label="Website editing and technical setup" className={s.section}><div className={s.wrap}>{details}</div></section>}
    {isMedical && <ServiceSearchFoundations slug={service.slug} />}

    {service.slug !== "training-business-websites" && service.slug !== "website-maintenance" && service.slug !== "ai-seo" && service.slug !== "ai-automation" && service.slug !== "landing-page-design" && service.slug !== "backend-development" && service.slug !== "website-accessibility" && service.slug !== "website-takeover" && !isMedical && <ServicePackage slug={service.slug} />}

    {keeps && <OwnershipCompare platforms={keeps} serviceSlug={service.slug} number="06" />}

    <section id="questions" className={s.section}><div className={s.wrap}>
      <FadeIn className={`${s.sectionHead} ${v.sectionHead}`}><div><h2 className={v.storyTitle}>{service.faqTitle ?? `${TOPIC[service.slug] ?? "Project"} questions people ask before hiring us.`}</h2></div><p>{service.faqIntro ?? "These are starting answers. Project-specific details belong in the written proposal."}</p></FadeIn>
      <FaqRows faqs={questions.map(([question, answer]) => ({ question, answer }))} />
      {serviceGuides[service.slug]?.length > 0 && <nav className={v.guides} aria-label="Related service guides">{serviceGuides[service.slug].map(guide => <Link key={guide.href} href={guide.href} className={s.textLink}><ArrowLabel>{guide.title}</ArrowLabel></Link>)}</nav>}
      <div className={v.next}><div><p className={`${s.eyebrow} ${v.eyebrow}`}>Keep exploring</p><Link href="/services" className={s.textLink}><ArrowLabel>All services</ArrowLabel></Link></div><div><p className={`${s.eyebrow} ${v.eyebrow}`}>Related service</p><Link href={related.href} className={s.textLink}><ArrowLabel>{related.name}</ArrowLabel></Link></div></div>
    </div></section>
    {isMedical && <section className={`${s.section} ${s.sectionDark}`} aria-labelledby="medical-next-step"><div className={s.wrap}><p className={s.eyebrow}>Your next step</p><h2 id="medical-next-step" className={s.heading}>Tell us what your practice needs.</h2><p className={v.scopeCopy}>Send your website and the one thing you most want to improve. Hassan or Imran will explain the options in a free written check.</p><div className={s.heroActions}><QuoteModalButton cta="medical_closing" location={service.slug} className={s.buttonLight}>Get your free written check</QuoteModalButton><Link href="/contact" className={v.darkLink}>Contact the founders</Link></div></div></section>}
  </div></PreviewShell>;
}
