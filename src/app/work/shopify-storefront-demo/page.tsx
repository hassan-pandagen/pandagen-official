import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import QuoteModalButton from "@/components/ui/QuoteModalButton";
import RelationshipDisclosure from "@/components/work/RelationshipDisclosure";
import PreviewShell from "@/components/redesign/PreviewShell";
import CaseStudyFaqs, { type CaseStudyFaq } from "@/components/redesign/case-study/CaseStudyFaqs";
import CaseStudyWalkthrough, { type WalkthroughChapter } from "@/components/redesign/case-study/CaseStudyWalkthrough";
import WorkCaseFacts from "@/components/redesign/case-study/WorkCaseFacts";
import WorkCaseOpening from "@/components/redesign/case-study/WorkCaseOpening";
import WorkCasePreview from "@/components/redesign/case-study/WorkCasePreview";
import WorkCaseTitle from "@/components/redesign/case-study/WorkCaseTitle";
import { BODY, DISPLAY, MONO, T } from "@/components/redesign/tokens";
import { caseStudy, disclosure } from "@/data/case-study-facts";
import { ogImageForPath } from "@/lib/seo/og";

// 23 Dec 2026. A demo, not client work: code in C:\Projects\shopify-demo-store. Names, options,
// prices, stock and the cart come from Shopify's public sample store (mock.shop). The product
// pictures are our own Blender renders, because Shopify states no licence for its sample photos.
// Add a "Visit the demo" link here only once the store is deployed.
const path = "/work/shopify-storefront-demo";
const url = `https://www.pandacodegen.com${path}`;
const title = "Shopify Storefront Demo: Custom Design on Shopify";
const description = "A custom storefront demo with Shopify running the products, stock and cart. See the homepage, filters, product options and cart, and what your own store adds.";
const updated = "2026-12-23";

export const metadata: Metadata = {
  title: { absolute: `${title} | PandaCodeGen` },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, type: "article", url, images: [ogImageForPath(path)] },
  twitter: { card: "summary_large_image", title, description },
};

const shot = (name: string) => ({ src: `/work/shopify-storefront-demo-${name}.jpg`, width: 1600, height: 900 });
const chapters: WalkthroughChapter[] = [
  {
    id: "homepage", label: "Homepage", title: "Shop by the hour.",
    description: "House Hours has no departments. You shop by when you'd reach for something: breakfast, home from work, supper or bed.",
    detail: "Each hour gets its own light. The bowl sits in cool morning sun and the soap dispenser in a dim blue evening. We modeled all 14 products in 3D to get that.",
    note: "Your store might group products by job, room, team size or occasion. We'd start from what your customers ask for.",
    shots: [
      { key: "home", ...shot("home"), alt: "House Hours homepage: the headline Things for the house, by the hour, a list of four times of day and a wall clock at seven o'clock.", label: "Homepage", body: "Four times of day lead into the shop." },
      { key: "hour", ...shot("hour"), alt: "The breakfast section: 7:00 am beside a sage bowl, a charcoal mug and a trivet with names and prices.", label: "7:00 am, breakfast", body: "Three products for that hour, with prices and sizes." },
    ],
  },
  {
    id: "browse", label: "Browsing", title: "Filter by color, sort by price.",
    description: "One page lists everything, with color filters and price sorting.",
    detail: "The page address changes with each choice, so a shopper can send a friend the filtered page and they'll see the same products.",
    note: "A larger catalog would add search and more filters, such as size or material.",
    shots: [{ key: "all", ...shot("collection"), alt: "The Everything page with color filters, price sorting and a grid of four product pictures.", label: "Everything", body: "Color filters and price sorting, on phones too." }],
  },
  {
    id: "buying", label: "Buying", title: "Pick a size, change your mind.",
    description: "The product page asks only for the choices that exist. A mug comes in two sizes, so it asks. A bowl comes in one, so it doesn't.",
    detail: "Shopify holds the cart. Close the page, come back, and the items are still there. The quantity stops at the stock Shopify reports.",
    note: "The Check out button stops with a message here. On your store it would open Shopify's own checkout, which takes the payment.",
    shots: [
      { key: "product", ...shot("product"), alt: "Product page for a charcoal mug with two capacity choices, a quantity box and an Add to cart button.", label: "Product page", body: "Price, sizes and one clear button." },
      { key: "cart", ...shot("cart"), alt: "The cart open beside the product page, with two mugs, quantity controls and a subtotal.", label: "Cart", body: "Change the quantity or remove a product without leaving the page." },
    ],
  },
];

const faqs: CaseStudyFaq[] = [
  { question: "Is House Hours a real shop?", answer: "No. It's a demo we designed and built. Product names, options, prices, stock and the cart come from Shopify's public sample store, and we made the product pictures in 3D. The Check out button stops with a message, so nobody can place an order." },
  { question: "Do I need a custom storefront, or is a Shopify theme enough?", answer: "A theme is enough for most stores, and it costs less to build and look after. A custom storefront makes sense when your theme can't show products the way your customers shop, or when the shop is part of a bigger website. Send us your store and we'll tell you which one fits." },
  { question: "Can my staff still use the Shopify admin?", answer: "Yes. Products, stock, discounts and orders stay in the Shopify admin. The storefront reads products and prices from Shopify, so your staff keep one place to update them." },
  { question: "How much does a custom Shopify storefront cost?", answer: "Ours start at $5,000. A store with its own content editor, search, customer accounts and migration usually costs more, and we quote it in writing after a call. Shopify and app fees are separate.", link: { href: "/blog/shopify-headless", text: "See headless Shopify costs line by line" } },
];

const adds = [
  ["Products", "14 sample products", "Your own catalog, photos and descriptions"],
  ["Checkout", "Stops with a message", "Shopify's checkout, with your payments, shipping and taxes set up"],
  ["Old links", "None to keep", "Every current product and collection address listed, then kept or redirected"],
  ["Tracking", "None", "Your analytics and ad tracking, checked with a test order"],
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: title, description, inLanguage: "en-US", isPartOf: { "@id": "https://www.pandacodegen.com/#website" }, breadcrumb: { "@id": `${url}#breadcrumb` }, about: { "@id": `${url}#demo` }, publisher: { "@id": "https://www.pandacodegen.com/#organization" }, dateModified: updated },
    { "@type": "CreativeWork", "@id": `${url}#demo`, name: caseStudy("shopify-storefront-demo").name, genre: "Portfolio demo", creativeWorkStatus: caseStudy("shopify-storefront-demo").relationship, description: disclosure("shopify-storefront-demo"), dateModified: updated, creator: { "@id": "https://www.pandacodegen.com/#organization" } },
    { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
    { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [["Home", "https://www.pandacodegen.com"], ["Work", "https://www.pandacodegen.com/work"], ["Shopify storefront demo", url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
  ],
};

const cell = { padding: "12px", borderBottom: `1px solid ${T.rule}`, verticalAlign: "top" } as const;

export default function ShopifyStorefrontDemo() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <PreviewShell condensed footerLinksOnly>
      <WorkCaseOpening>
        <p className="mb-6 text-[12px] uppercase tracking-[0.12em]" style={{ fontFamily: MONO, color: T.quiet }}><Link href="/work" style={{ color: T.quiet }}>Work</Link> / House Hours / Concept build</p>
        <WorkCaseTitle>Shopify storefront demo</WorkCaseTitle>
        <p className="mt-3 max-w-[38rem]" style={{ fontFamily: BODY, fontWeight: 700, color: T.ink, fontSize: "1.4rem", lineHeight: 1.3 }}>Our design on the front. Shopify behind it.</p>
        <p className="mt-6 max-w-[40rem] text-[17px] leading-[1.65]" style={{ color: T.body }}>
          House Hours is a made-up home goods shop. We designed and coded it to show what a custom Shopify store can look like once you&apos;ve outgrown a theme. Shopify&apos;s sample store supplies the products, prices, stock and cart. Nothing is for sale.
        </p>
        <WorkCasePreview {...shot("home")} alt="House Hours demo storefront homepage with a wall clock at seven o'clock and a list of four times of day" caption="The demo homepage / Concept build, nothing for sale" />
        <WorkCaseFacts items={[
          { label: "Project", value: "Home goods storefront demo" },
          { label: "Status", value: "Concept build, not a client" },
          { label: "Built with", value: "Next.js and Shopify's Storefront API" },
        ]} />
        <RelationshipDisclosure slug="shopify-storefront-demo" variant="editorial" />
      </WorkCaseOpening>

      <CaseStudyWalkthrough slug="shopify-storefront-demo" projectName="House Hours" eyebrow="A Shopify storefront, as a demo."
        heading={<>From the front door{" "}<br />to the <em>cart.</em></>}
        lead={<>The <strong>pages</strong> a shopper sees, and the <strong>cart</strong> Shopify runs behind them.</>}
        navAriaLabel="Explore the House Hours demo" chapters={chapters}
        handoff="On your store, we place test orders from cart to confirmation before launch." />

      <section className="px-6 py-8 md:px-10 md:py-12" style={{ backgroundColor: T.paperHi }} aria-labelledby="your-store">
        <div className="mx-auto max-w-[1100px] border-t pt-8" style={{ borderColor: T.rule }}>
          <h2 id="your-store" className="text-[22px] font-semibold" style={{ color: T.ink }}>What your own store adds</h2>
          <div tabIndex={0} role="region" aria-label="Table: what your own store adds" className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-[16px] leading-[1.55]" style={{ color: T.body }}>
              <thead><tr>{["Part", "In this demo", "On your store"].map((h) => <th key={h} scope="col" style={{ ...cell, color: T.ink }}>{h}</th>)}</tr></thead>
              <tbody>{adds.map(([part, demo, yours]) => <tr key={part}><th scope="row" style={{ ...cell, color: T.ink }}>{part}</th><td style={cell}>{demo}</td><td style={cell}>{yours}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="mt-6 max-w-[48rem] text-[16px] leading-[1.65]" style={{ color: T.body }}>
            For client work, see <Link href="/work/mycustompatches" className="underline underline-offset-4" style={{ color: T.accentText }}>MyCustomPatches</Link>, a product catalog we moved off WordPress. If you&apos;re weighing up a custom build, <Link href="/blog/shopify-headless" className="underline underline-offset-4" style={{ color: T.accentText }}>read what headless Shopify costs</Link> first.
          </p>
        </div>
      </section>

      <CaseStudyFaqs faqs={faqs} />

      <section className="px-6 py-10 md:px-10 md:py-20" style={{ backgroundColor: T.dark, color: T.onDark }}>
        <div className="mx-auto max-w-[1100px]">
          <h2 style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: "clamp(2rem, 3.6vw, 2.8rem)", lineHeight: 1.05 }}>Fix your theme, or build something new?</h2>
          <p className="mt-4 max-w-[34rem] text-[16px] leading-[1.6]" style={{ color: T.onDarkQuiet }}>Send us your store address. We&apos;ll tell you whether a theme fix would do the job.</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <QuoteModalButton cta="case_study_shopify_demo" location="work_shopify_demo" className="cta-solid inline-flex items-center justify-center gap-2 bg-[#EBE9E4] px-6 py-3.5 text-[15px] font-medium text-[#1C1917]">
              Talk to the founders <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </QuoteModalButton>
            <Link href="/services/shopify" className="text-[14px] font-medium underline underline-offset-4" style={{ color: T.onDarkQuiet }}>Shopify store setup, redesign and speed</Link>
            <Link href="/tools/shopify-speed-check" className="text-[14px] font-medium underline underline-offset-4" style={{ color: T.onDarkQuiet }}>Test your store&apos;s speed</Link>
          </div>
        </div>
      </section>
    </PreviewShell>
  </>;
}
