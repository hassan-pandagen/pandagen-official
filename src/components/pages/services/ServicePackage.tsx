import Link from "next/link";
import WrittenCheckButton from "@/components/ui/WrittenCheckButton";
import s from "@/components/redesign/CommercialPreview.module.css";

// 21 Nov 2026, Hassan, Imran and the board's service-page plan: every service page
// carries the whole package and the terms, after its own platform-specific content.
// Facts match the homepage and company-facts.ts (prices, payments, refund, support).
const PARTS: readonly [string, string][] = [
  ["A content editor you use yourself", "Change your pages, posts and photos in an editor built into your site, without waiting for a developer."],
  ["Backend and client portal", "Customer logins, staff roles and records, built around how your business already works."],
  ["Bookings and payments", "Live times, online payment, confirmations and reminders, where your business needs them."],
  // Google's guide to its AI features (May 2026) says no special schema or AI files are needed; clear, crawlable answers are what count.
  ["AI-search setup", "Clear answers to the questions your customers ask, on fast pages search engines and AI tools can crawl, so ChatGPT and Google's AI answers can find and quote them. We can't promise any AI tool will quote you."],
  ["Care & SEO, if you want it", "Hosting, fixes, support, 4 blog posts a month and on-page SEO, from $500 a month. Optional; the site keeps working without it."],
];

// 4 Dec 2026 (tothbot review): store pages swap the booking-system cards for store ones.
const STORE_PARTS: Readonly<Record<string, [string, string]>> = {
  "Backend and client portal": ["Customer accounts and order records", "Customer logins, order history and staff roles, in the store system or database your proposal names."],
  "Bookings and payments": ["Checkout and order emails", "Online payment, order confirmations and shipping emails, set up and tested before launch."],
};

// 14 Dec 2026 (tothbot review): the nonprofit page swaps the same two cards for nonprofit ones.
const NONPROFIT_PARTS: Readonly<Record<string, [string, string]>> = {
  "Backend and client portal": ["Events and volunteer sign-up", "An events calendar and sign-up forms that reach the right inbox, where your organization needs them."],
  "Bookings and payments": ["Newsletter and online giving", "Newsletter sign-up, and online giving through a provider such as Stripe or Donorbox. The provider holds the card details."],
};

// 14 Dec 2026 (tothbot review): the WordPress page swaps them for the work it sells.
const WORDPRESS_PARTS: Readonly<Record<string, [string, string]>> = {
  "Backend and client portal": ["Speed repair", "A free audit of your WordPress site first, then the repair quoted to scope and tested against your own starting numbers."],
  "Bookings and payments": ["Safe host moves and redesigns", "Every URL, title and SEO-plugin setting saved before the change, and a redirect for each address that moves."],
};

// 14 Dec 2026 (tothbot review): the redesign page swaps them for what a redesign protects.
const REDESIGN_PARTS: Readonly<Record<string, [string, string]>> = {
  "Backend and client portal": ["Redirects for changed URLs", "Every URL listed first, working addresses kept, and a tested redirect for each one that changes."],
  "Bookings and payments": ["A free written check first", "We review the current site and say whether to redesign it where it is or rebuild it, before you pay anything."],
};

// 14 Dec 2026 (tothbot review): pages about leaving a site builder swap them for what the move protects.
const PLATFORM_MOVE_PARTS: Readonly<Record<string, [string, string]>> = {
  "Backend and client portal": ["Your pages, posts and images moved", "Everything on the current site listed first, then rebuilt or copied across and checked against that list."],
  "Bookings and payments": ["Redirects for changed URLs", "Working addresses kept where possible, and a tested redirect for each one that changes."],
};

const SWAPS: Readonly<Record<string, Readonly<Record<string, [string, string]>>>> = {
  ecommerce: STORE_PARTS, shopify: STORE_PARTS, woocommerce: STORE_PARTS, "nonprofit-website-design": NONPROFIT_PARTS, wordpress: WORDPRESS_PARTS, "website-redesign": REDESIGN_PARTS,
  wix: PLATFORM_MOVE_PARTS, squarespace: PLATFORM_MOVE_PARTS,
};

export default function ServicePackage({ slug }: { slug: string }) {
  const swap = SWAPS[slug];
  const parts = swap ? PARTS.map(([title, body]) => swap[title] ?? [title, body]) : PARTS;
  return (
    <section aria-labelledby="package-title" className={`${s.section} ${s.sectionAlt}`}>
      <div className={s.wrap}>
        <p className={s.eyebrow}>What your project can include</p>
        <h2 id="package-title" className={s.heading}>What’s included</h2>
        <ul style={{ display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", marginTop: 32, padding: 0, listStyle: "none" }}>
          {parts.map(([title, body]) => (
            <li key={title} style={{ borderTop: "1px solid rgba(28,25,23,.16)", paddingTop: 16 }}>
              <h3 style={{ fontSize: 19, fontWeight: 650, margin: 0 }}>{title}</h3>
              <p style={{ marginTop: 8, fontSize: 16, lineHeight: 1.6, color: "#44403c" }}>{body}</p>
            </li>
          ))}
        </ul>
        <p style={{ marginTop: 28, maxWidth: 820, fontSize: 16, lineHeight: 1.65, color: "#44403c" }}>
          {/* 14 Dec 2026 (owner): a website alone does not cost $10,000; the portal, bookings and payments are what make it a system.
              15 Dec 2026: reworded so one payment link or one change does not read as a $10,000 job. */}
          Websites start at $1,500. A full system that connects bookings, payments and automatic emails with a staff or customer
          portal starts at $10,000. If you only need one change to your current site, tell us what it is and we&apos;ll price that
          work separately. Fixed
          price in writing before work starts. Websites are paid 30 / 70; business systems 30 / 40 / 30, with the last 30% after a live
          test. If we fail to deliver your signed scope, we refund 100% of the fees paid for it and start the refund within 4 to 5 business days. Free support after launch: 15 days on the $1,500 website, 30 days on
          everything else. Your accounts are in your name.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 24 }}>
          <WrittenCheckButton className={s.button} location="service_package">Get your free written check</WrittenCheckButton>
          <Link href="/pricing" className={s.textLink}>See prices</Link>
        </div>
      </div>
    </section>
  );
}
