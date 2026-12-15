import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import LocaleSwitcher from "@/components/i18n/LocaleSwitcher";
import QuoteModalButton from "@/components/ui/QuoteModalButton";
import CookieSettingsButton from "@/components/consent/CookieSettingsButton";
import { DISPLAY, MONO, T } from "@/components/redesign/tokens";
import { PHONE } from "@/data/company-facts";
import SocialLinks from "@/components/ui/SocialLinks";

// ─────────────────────────────────────────────────────────────────────────────
// Closing block and footer. Redesign candidate, 24 Sep 2026.
// ─────────────────────────────────────────────────────────────────────────────
// Keep fallbackToHome so every page links to the locale roots.
// ─────────────────────────────────────────────────────────────────────────────

const services = [
  { href: "/services/wordpress", text: "WordPress Websites" },
  { href: "/services/wordpress-migration", text: "WordPress Migration" },
  { href: "/services/custom-engineering", text: "Custom software" },
  { href: "/services/ai-automation", text: "AI Automation & Chatbots" },
  { href: "/services/cms-development", text: "CMS Development" },
  { href: "/services/backend-development", text: "Backend Development" },
  { href: "/services/ai-seo", text: "AI SEO & GEO" },
  { href: "/services/ecommerce", text: "E-Commerce" },
  { href: "/services/wix", text: "Wix Migration" },
  { href: "/services/squarespace", text: "Squarespace Migration" },
  { href: "/services/webflow", text: "Webflow Migration" },
  { href: "/services/shopify", text: "Shopify Developer" },
  { href: "/services/woocommerce", text: "WooCommerce Migration" },
  { href: "/services/gohighlevel", text: "GoHighLevel" },
];

const company = [
  { href: "/work", title: "Project Evidence" },
  { href: "/partners", title: "Agency Pilot" },
  { href: "/about", title: "About" },
  { href: "/about/hassan", title: "Hassan Jamal" },
  { href: "/about/imran", title: "Imran Raza Ladhani" },
  { href: "/blog", title: "Engineering Blog" },
  { href: "/manifesto", title: "Delivery Principles" },
  { href: "/contact", title: "Contact" },
];

const resources = [
  { href: "/pricing", title: "Pricing" },
  { href: "/services", title: "Services" },
  { href: "/tools", title: "Free Tools" },
  { href: "/ai-info", title: "Facts and Figures" },
  { href: "/security", title: "Security" },
  { href: "/editorial-policy", title: "Editorial Policy" },
  { href: "/privacy", title: "Privacy" },
  { href: "/cookies", title: "Cookie Choices" },
  { href: "/privacy/do-not-share", title: "Do Not Sell or Share" },
  { href: "/terms", title: "Website Terms" },
];

function Heading({ children }: { children: ReactNode }) {
  return (
    <h3 className="mb-5 text-[12px] uppercase tracking-[0.14em]" style={{ fontFamily: MONO, color: T.onDarkQuiet }}>
      {children}
    </h3>
  );
}

export default function SiteFooter({ compactTop = false, linksOnly = false }: { compactTop?: boolean; linksOnly?: boolean }) {
  return (
    <footer style={{ backgroundColor: T.dark, color: T.onDark }}>
      {!linksOnly && <section aria-labelledby="closing-title" className={`px-6 pb-10 md:px-10 md:pb-12 ${compactTop ? "pt-8" : "pt-10 md:pt-12"}`}>
        <div className="mx-auto max-w-[1440px] text-center">
          <h2
            id="closing-title"
            className="mx-auto"
            style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: "clamp(2.7rem, 5vw, 5rem)", lineHeight: 0.92, letterSpacing: "-0.03em" }}
          >
            Talk through your project
          </h2>
          <p className="mx-auto mt-4 max-w-[36rem] text-[18px] leading-[1.6]" style={{ color: T.onDarkQuiet }}>
            A new website, a store to improve, or a workflow to simplify. Tell Hassan or Imran what you need, even if you
            are still figuring it out.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <QuoteModalButton
              cta="footer_talk"
              location="footer"
              className="cta-solid inline-flex items-center gap-3 bg-[#EBE9E4] px-7 py-4 text-[17px] font-medium text-[#1C1917]"
            >
              <span className="flex -space-x-2" aria-hidden="true">
                <Image src="/team/hassan.png" alt="" width={28} height={28} className="h-7 w-7 shrink-0 rounded-full object-cover ring-2 ring-[#1C1917]" />
                <Image src="/team/imran-editorial.png" alt="" width={28} height={28} className="h-7 w-7 shrink-0 rounded-full object-cover ring-2 ring-[#1C1917]" />
              </span>
              Talk to the founders
            </QuoteModalButton>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 border px-7 py-4 text-[17px] font-medium"
              style={{ borderColor: T.onDarkRule, color: T.onDark }}
            >
              Explore pricing <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/work" className="foot-link px-4 py-3 font-medium">See our work <span aria-hidden="true">↗</span></Link>
          </div>
          <p className="mx-auto mt-4 max-w-lg text-[14px]" style={{ color: T.onDarkQuiet }}>
            A founder replies by email, usually within one business day. No obligation to start a project.
          </p>
        </div>
      </section>}

      {/* Links. */}
      <div data-footer-links className={`border-t px-6 pb-10 md:px-10 pt-8 md:pt-10`} style={{ borderColor: T.onDarkRule }}>
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-6 md:gap-8 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-3">
            <Link href="/" className="text-[22px]" style={{ fontFamily: DISPLAY, fontWeight: 700, color: T.onDark, textDecoration: "none" }}>
              PandaCodeGen<span style={{ color: T.onDarkAccent }}>.</span>
            </Link>
            <p className="mt-4 max-w-[22rem] text-[15px] leading-[1.6]" style={{ color: T.onDarkQuiet }}>
              Custom websites, online stores and software. New builds, redesigns and migrations, with founders involved
              from the first conversation.
            </p>
            <ul className="mt-6 space-y-2 text-[15px]">
              <li>
                <a href="mailto:info@pandacodegen.com" className="text-[#EBE9E4] transition-colors hover:text-[#E8763A]">
                  info@pandacodegen.com
                </a>
              </li>
              <li>
                <a href={`tel:${PHONE.e164}`} className="text-[#EBE9E4] transition-colors hover:text-[#E8763A]">
                  {PHONE.display}
                </a>
              </li>
              <li>
                <Link href="/contact" className="text-[#EBE9E4] transition-colors hover:text-[#E8763A]">
                  Contact form
                </Link>
              </li>
              <li>
                <address className="not-italic" style={{ color: T.onDarkQuiet }}>
                  12250 S Kirkwood Rd, Apt 1128
                  {" "}<br />
                  Stafford, TX 77477, United States
                </address>
              </li>
            </ul>
            {/* 23 Oct 2026, owner: social links as icons. The list lives in src/data/social-links.ts. */}
            <SocialLinks tone="dark" className="mt-6" />
            {/* Keep fallbackToHome: it links the locale roots from every page. */}
            <div className="foot-lang mt-8 text-[14px]">
              <LocaleSwitcher label="Language" className="normal-case tracking-normal" fallbackToHome />
            </div>
          </div>

          <nav aria-label="Services" className="col-span-2 lg:col-span-3">
            <Heading>Services</Heading>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-2 text-[15px] lg:grid-cols-1">
              {services.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="foot-link" style={{ color: T.onDark }}>
                    {s.text}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {[
            { label: "Company", links: company },
            { label: "Resources", links: resources },
          ].map((col) => (
            <nav key={col.label} aria-label={col.label} className="lg:col-span-3">
              <Heading>{col.label}</Heading>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.href + l.title}>
                    <Link href={l.href} className="foot-link block" style={{ color: T.onDark, textDecoration: "none" }}>
                      <span className="text-[15px] font-medium">{l.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

      </div>

      <div className="px-6 pb-8 md:px-10">
        <div
          className="mx-auto flex max-w-[1440px] flex-col gap-4 border-t pt-6 text-[13px] md:flex-row md:items-center md:justify-between"
          style={{ borderColor: T.onDarkRule, color: T.onDarkQuiet }}
        >
          <p>
            &copy; 2026 <strong className="font-semibold" style={{ color: T.onDark }}>Panda Group Ventures L.L.C.</strong>, trading as
            PandaCodeGen &middot; 12250 S Kirkwood Rd, Apt 1128, Stafford, TX 77477, United States
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {[
              ["/privacy", "Privacy"],
              ["/terms", "Terms"],
              ["/cookies", "Cookies"],
              ["/security", "Security"],
              ["/editorial-policy", "Editorial"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} style={{ color: T.onDarkQuiet }}>
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton style={{ color: T.onDarkQuiet }} />
            </li>
            <li>
              <a href="mailto:info@pandacodegen.com?subject=Security%20report" style={{ color: T.onDarkQuiet }}>
                Report a security issue
              </a>
            </li>
          </ul>
        </div>
      </div>

      <style>{`
        .foot-link { transition: color .25s ease; }
        .foot-link:hover, .foot-link:focus-visible { color: ${T.onDarkAccent} !important; }
        .foot-lang li, .foot-lang a { color: ${T.onDark} !important; }
        .foot-lang li:first-child { color: ${T.onDarkQuiet} !important; }
        .foot-lang a:hover, .foot-lang a:focus-visible { color: ${T.onDarkAccent} !important; }
        .foot-lang [aria-hidden="true"] { color: ${T.onDarkRule} !important; }
        .cta-solid { transition: background-color .3s ease, color .3s ease; }
        .cta-solid:hover, .cta-solid:focus-visible { background-color: ${T.accent} !important; color: #FFFFFF !important; }
        @media (prefers-reduced-motion: reduce) { .cta-solid { transition: none; } }
      `}</style>
    </footer>
  );
}
