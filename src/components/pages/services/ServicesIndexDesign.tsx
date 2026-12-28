import { QuotedIn } from "@/components/redesign/QuotedIn";
import HeadingEmphasis from "@/components/redesign/HeadingEmphasis";
import EditorScreenshot from "./EditorScreenshot";
import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";
import QuoteModalButton from "@/components/ui/QuoteModalButton";
import PreviewShell from "@/components/redesign/PreviewShell";
import ServicePreviewEnlarge from "./ServicePreviewEnlarge";
import { CLIENT_REVIEWS } from "@/data/reviews";
import s from "@/components/redesign/CommercialPreview.module.css";
import v from "./ServicesPreview.module.css";
import ArrowLabel from "@/components/ui/ArrowLabel";


const serviceGroups = [
  {
    title: "Build a website or store",
    services: [
      ["small-business-website-design", "Small business websites", "An editable site for your services, content and enquiries."],
      ["nextjs-development", "Next.js development", "Websites, stores and portals built with Next.js."],
      ["wordpress", "WordPress websites", "Design, build or redesign a site your staff can update."],
      ["ecommerce", "Ecommerce websites", "Build or move an online store, including Shopify projects."],
      ["training-business-websites", "Training business websites", "Connect class bookings, payments, reminders and certificates."],
      ["medical-website-design", "Medical websites", "Help patients find services, locations and the right way to book."],
      ["nonprofit-website-design", "Nonprofit websites", "A clear site your staff and volunteers can update, at a reduced rate."],
      ["landing-page-design", "Landing pages", "One page for an ad or an offer, built around one action."],
    ],
  },
  {
    title: "Improve or move your site",
    services: [
      ["website-redesign", "Website redesign", "A website redesign with a redirect plan for your old URLs."],
      ["website-maintenance", "Website maintenance", "Updates, fixes, support and content each month, for any site."],
      ["website-takeover", "Website rescue and takeover", "Take over a site someone else built, then finish, fix or run it."],
      ["website-accessibility", "Website accessibility", "Test your site with a keyboard and screen reader, then fix it."],
      ["wordpress-migration", "WordPress to Next.js migration", "Plan how your content, links and integrations carry across."],
      ["wix", "Wix websites", "Fix layout issues, redesign the site or plan a migration."],
      ["squarespace", "Squarespace websites", "Improve the site and its forms, scheduling or content."],
      ["webflow", "Webflow websites", "Redesign your site, simplify editing or move platforms."],
      ["shopify", "Shopify stores", "Set up a store, redesign the theme, speed it up or move in."],
      ["woocommerce", "WooCommerce stores", "Investigate checkout, improve the store or plan a move."],
      ["gohighlevel", "GoHighLevel websites", "Replace your website and keep the GoHighLevel CRM."],
    ],
  },
  {
    title: "Connect your tools and improve search",
    services: [
      ["custom-engineering", "Custom software and CRM", "Build portals, dashboards and automations around your team."],
      ["ai-automation", "AI automation and chatbots", "Add a chatbot, an assistant or workflows that run on their own."],
      ["backend-development", "Backend development", "Set up the database, sign-in and tools your staff use."],
      ["cms-development", "Content management systems", "Give your staff an editor built around what they publish."],
      ["ai-seo", "AI search visibility", "Help search engines and AI assistants find and understand your pages."],
    ],
  },
];

export default function ServicesPreviewIndex() {
  const review = CLIENT_REVIEWS.find(item => item.id === "emblematic-studio");
  if (!review) throw new Error("Missing Emblematic Studio review");
  return <PreviewShell condensed><div className={`${s.page} ${v.servicePage}`}>
    {/* 8 Oct 2026, owner: the headline on two lines like /pricing, copy on the left and
        real client work on the right, instead of a four-line headline and no image. */}
    <header className={v.hubHero}><div className={`${s.wrap} ${v.hubHeroGrid}`}><div><p className={`${s.eyebrow} ${v.eyebrow}`} style={{ color: "#E8763A" }}>PandaCodeGen / Services</p><h1 className={v.hubTitle}>Websites, online stores<br /> and business systems</h1><p className={v.hubLead}>Website design and development for small businesses, custom sites and online stores. Build a new website, redesign what you have, fix a specific problem or plan a platform move. We agree the work and price before starting.</p><div className={s.heroActions}><a href="#choose" className={s.buttonLight}><ArrowLabel arrow="↓">Explore the services</ArrowLabel></a><QuoteModalButton cta="services_preview_hero" location="services" className={s.buttonLight}><ArrowLabel>Talk to the founders</ArrowLabel></QuoteModalButton></div></div><figure className={`${v.heroVisual} ${v.hubVisual}`}><div className={v.imageBar}><span className={v.dots} aria-hidden="true"><i/><i/><i/></span></div><EditorScreenshot notes={false} src="/work/emblematic-studio-home.png" alt="Emblematic Studio homepage, a custom brand and product site" width={1440} height={900} sizes="(min-width: 1051px) 46vw, 100vw" priority /><figcaption>Independent client / Emblematic Studio. <Link href="/work/emblematic-studio"><ArrowLabel>See the project</ArrowLabel></Link></figcaption><ServicePreviewEnlarge src="/work/emblematic-studio-home.png" alt="Emblematic Studio homepage, a custom brand and product site" /></figure></div></header>

    <section id="choose" className={`${s.section} ${v.serviceChoose}`}><div className={s.wrap}>
      <FadeIn className={`${s.sectionHead} ${v.sectionHead}`}><div><p className={`${s.eyebrow} ${v.eyebrow}`}>01 / Find your route</p><h2 className={v.storyTitle}>What do you need to build or improve?</h2></div><p>A simple WordPress site is welcome here. So is a store, a custom build or an existing site that needs attention. Talk directly with the founders, compare the options and get the scope and cost before work starts.</p></FadeIn>
      <div className={v.serviceGroups}>
        {serviceGroups.map(({ title, services }) => (
          <div className={v.serviceGroup} key={title}>
            <h3>{title}</h3>
            <ul>
              {services.map(([slug, name, description]) => (
                <li key={slug}>
                  <Link href={`/services/${slug}`}>{name}</Link>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div></section>

    <QuotedIn />

    <section className={`${s.section} ${s.sectionAlt}`}><div className={s.wrap}>
      <FadeIn className={v.hubFeature}>
        <div className={v.hubFeatureMedia}>
          <Link href="/work/emblematic-studio" className={v.hubFeatureImage}>
            <EditorScreenshot notes={false} src="/work/emblematic-studio.png" alt="Emblematic Studio custom website" width={1912} height={914} sizes="(min-width: 761px) 55vw, calc(100vw - 48px)" />
          </Link>
          <div className={v.hubFeatureControls}>
            <ServicePreviewEnlarge src="/work/emblematic-studio.png" alt="Emblematic Studio custom website" />
          </div>
        </div><div><p className={`${s.eyebrow} ${v.eyebrow}`}>02 / Client work you can inspect</p><h2 className={v.storyTitle}>The work is the proof.</h2><blockquote>“{review.quote}”</blockquote><p>{review.name} · <a href={review.href} target="_blank" rel="noopener noreferrer"><ArrowLabel>{review.platform} review</ArrowLabel></a></p><Link href="/work/emblematic-studio" className={s.textLink}><ArrowLabel>Explore Emblematic Studio</ArrowLabel></Link></div></FadeIn>
    </div></section>

    <section className={`${s.section} ${s.sectionDark}`}><div className={s.wrap}>
      <p className={`${s.eyebrow} ${v.eyebrow}`}>03 / A clear agreement</p><h2 className={s.heading}>You know the work{" "}<br />before it starts.</h2><p className={s.darkIntro}>WordPress and custom websites start at $1,500. We price WordPress repairs after a free audit. Monthly AI SEO starts at $500. The final price, content, integrations, checks and handover responsibilities go into a written scope.</p><div className={s.heroActions}><Link href="/pricing" className={s.buttonLight}><ArrowLabel>Explore starting prices</ArrowLabel></Link><QuoteModalButton cta="services_preview_close" location="services" className={s.buttonLight}><ArrowLabel>Talk to the founders</ArrowLabel></QuoteModalButton></div>
    </div></section>
  </div></PreviewShell>;
}
