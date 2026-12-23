import Link from "next/link";
import StackGuide, { GuideTable, stackGuideMetadata } from "@/components/blog/StackGuide";
import { asOf, spec } from "@/data/spec-facts";

// 24 Oct 2026, all five re-read 23 Dec 2026 (three prices had changed). Every competitor figure comes from that agency's own page and sits in
// spec-facts.json (competitor-*), so it carries its source and review date. Webvello's
// $3,500 on its homepage is "website development", not migration, so it is deliberately not
// quoted here. Say who each option fits; never criticise a named agency.
const id = "wordpress-to-nextjs-migration-agencies";
export const metadata = stackGuideMetadata(id);

const link = (key: string, text: string) => <a href={spec(key).source} target="_blank" rel="noopener noreferrer">{text}</a>;

export default function Page() {
  const read = asOf("competitor-socialanimal-migration");
  return <StackGuide id={id}>
    <p><strong>Four of the five agencies we checked publish a starting price for this move: eSEOspace from $3,000, INSYNC at €4,900 before tax, Social Animal from $8,000 and Lucky Media from $25,000. Webvello doesn&apos;t publish one. Ours, PandaCodeGen, starts at $1,500 for up to 7 pages.</strong> These prices cover different amounts of work, so compare what each one includes before you compare totals. A common risk in any of them is losing Google traffic, so check that every old address will forward to its new one.</p>
    <p>We&apos;re one of the agencies on this page, and you can read what <Link href="/services/wordpress-migration">our WordPress to Next.js migration service</Link> includes. Everything about the others comes from their own pages, read in {read}. Two of these prices dropped and one appeared since we first read them in October, so check the source before you rely on one.</p>

    <h2>Who migrates WordPress to Next.js, and what do they say it costs?</h2>
    <GuideTable caption={`WordPress to Next.js migration, from each agency's own page, ${read}`} headers={["Agency", "Published starting price", "Time to launch", "Editing tool afterwards", "After launch"]} rows={[
      [link("competitor-eseospace-migration", "eSEOspace"), "Custom projects typically from $3,000", "A couple of weeks for a small brochure site, longer for a large one", "A separate editing screen (headless CMS), or WordPress kept as the editor", "Checks how Google reads the site and where it ranks, for the first weeks"],
      [link("competitor-insync-migration", "INSYNC (Germany)"), "€4,900 before tax for its fixed package; large projects quoted", "3 to 6 weeks for 10 to 30 pages", "Sanity", "Two weeks of monitoring"],
      [link("competitor-socialanimal-migration", "Social Animal"), "From $8,000, or $15,000 for online stores", "6 to 8 weeks, or 10 to 12 for stores and 1,000+ pages", "Sanity or Payload; WordPress can stay as an option", "60 days of monitoring"],
      [link("competitor-luckymedia-migration", "Lucky Media (Dallas, Texas)"), "From $25,000", "6 to 12 weeks for a marketing site", "Contentful or Sanity", "Trains your team and stays on hand"],
      [link("competitor-webvello-migration", "Webvello (Roseville, California)"), "Not published", "Not published; gives a dated plan after listing your pages", "Sanity for most editorial sites", "Weekly checks for a month"],
      [<Link key="pcg" href="/pricing">PandaCodeGen (Stafford, Texas)</Link>, "From $1,500 (up to 7 pages), $3,500 (8 to 20 pages) or $5,000 (more pages or a large catalogue)", "1 to 2, 2 to 4 or 3 to 6 weeks", "Usually Sanity or Payload", "15 days of free support on Starter, 30 on the others; bugs in our own work are still fixed free after that"],
    ]} />
    <p>A headless CMS is a separate editing screen that sends your words and images to the website. A redirect, also called a 301, forwards an old address to its new one. All five agencies say on the pages linked above that they set up redirects for old addresses that change.</p>

    <h2>Why are the prices so far apart?</h2>
    <p>Mostly because the work isn&apos;t the same. These four things change a quote the most:</p>
    <ul>
      <li><strong>Pages and layouts.</strong> Seven pages on two layouts is a different job from 400 posts and a store. INSYNC says its price follows the number of page types, not pages.</li>
      <li><strong>Redirects and search data.</strong> Titles, descriptions and old addresses all have to move. <a href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes">Google&apos;s site move guide</a> asks for a list of old and new addresses with a redirect for each. Ask whether that&apos;s in the price.</li>
      <li><strong>Plugins.</strong> Forms, WooCommerce, memberships and booking plugins don&apos;t come across. Each one is rebuilt, replaced or dropped.</li>
      <li><strong>Care after launch.</strong> Monitoring runs from two weeks to 60 days in the table above. Ask who pays for a fix after that.</li>
    </ul>

    <h2>Which one fits which buyer?</h2>
    <p>A small site on a fixed budget fits our Starter or Growth package, or eSEOspace. A large content library or a store may suit an agency priced from $8,000 or more. This is our opinion from the pages above, not a ranking.</p>
    <ul>
      <li><strong>Under about 20 pages:</strong> look at the lower prices first. Social Animal&apos;s own page says it&apos;s the wrong choice for a site under 20 pages with little traffic.</li>
      <li><strong>An online store or 1,000+ pages:</strong> Social Animal publishes a separate price and timeline for these. Our Scale package covers large catalogues, quoted to scope.</li>
      <li><strong>You want Contentful as your editor:</strong> Lucky Media names it as one of its two.</li>
      <li><strong>You&apos;re in Europe:</strong> INSYNC is a German agency that prices in euros. It builds with a simpler website tool called Astro and uses Next.js when a site needs a login or changes for each visitor.</li>
      <li><strong>You want to keep the WordPress editor:</strong> eSEOspace and Social Animal both say WordPress can stay behind the new site.</li>
    </ul>
    <p>Not sure you need to leave at all? Read <Link href="/blog/wordpress-vs-nextjs">WordPress vs Next.js</Link> first. If the site works and your only complaint is speed, get a price for repairing it before you price a move.</p>

    <h2>What a move like this looks like: MyCustomPatches</h2>
    <p>MyCustomPatches had been on WordPress for ten years. We rebuilt it in Next.js in about 22 days, with 13 page layouts and no downtime when it switched over. We matched old addresses to new pages, added redirects for the links that changed and watched Google Search Console for 30 days. We recorded no ranking losses in that time. That&apos;s one project, not a promise about yours. The <Link href="/work/mycustompatches">full case study</Link> has the scope and the client&apos;s review.</p>

    <h2>What to ask every agency, including us</h2>
    <ul>
      <li>Will you list every page first, and let me test the new site on a private copy before the switch?</li>
      <li>Does the price include a redirect for every old address, and a check of titles and descriptions after launch?</li>
      <li>After launch, will you check that Google and AI assistants can still open our pages? New hosting can block them by mistake.</li>
      <li>Which of my pages, forms and plugins are rebuilt, replaced or dropped?</li>
      <li>What do hosting (such as Vercel), the editor and other tools cost each month, and whose name are the accounts in?</li>
      <li>Do I own the code and design files at handover, and can another developer take over?</li>
      <li>What isn&apos;t in the price, and how do you charge for changes?</li>
      <li>If something breaks on launch day, how do you switch back?</li>
    </ul>

    <h2>What happens if you ask us</h2>
    <p>Send us your website address. We look at your pages, forms and plugins, tell you if staying on WordPress makes more sense, and send a written scope with a fixed price. You pay 30% to start and 70% at launch on any package, or you can spread a project of $5,000 or more <Link href="/pricing">over up to six months</Link>. The site is yours once you&apos;ve paid in full.</p>
    <p>Redirects for old links are part of Growth and Scale. On a Starter site we agree in the scope which old addresses need one. See what moves in <Link href="/services/wordpress-migration">our WordPress to Next.js migration service</Link> and what changes the bill in the <Link href="/blog/website-migration-cost-2026">migration cost guide</Link>, or <Link href="/contact">send us your address</Link>.</p>
  </StackGuide>;
}
