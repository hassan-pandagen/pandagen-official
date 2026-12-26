import Image from "next/image";
import Link from "next/link";
import StackGuide, { GuideTable, stackGuideMetadata } from "@/components/blog/StackGuide";
import { amount, asOf, spec } from "@/data/spec-facts";

const id = "sanity-vs-supabase";
export const metadata = stackGuideMetadata(id);

export default function Page() {
  const sanityFree = spec("sanity-free-plan");
  const sanityGrowth = spec("sanity-growth-price");
  const supabaseFree = spec("supabase-free-plan");
  const supabasePro = spec("supabase-pro-price");
  // Monthly totals: Supabase Pro plus Sanity Growth seats. Both come from spec-facts, so a price change updates the table.
  const seat = amount("sanity-growth-price", "seat");
  const pro = Number(supabasePro.value.match(/\$(\d+)/)?.[1]);
  const both = [1, 5, 10].map(n => [n === 1 ? "1 editor" : `${n} editors`, `$${pro}`, `$${pro + n * seat}`]);
  return <StackGuide id={id}>
    <p><strong>Sanity and Supabase aren&apos;t competitors. Sanity is a content management system (CMS): your team uses it to edit the words and images on your website. Supabase is a backend: a database (Postgres, a widely used kind) with sign-in, file storage and server functions for an app, portal or CRM.</strong> A marketing website usually needs only Sanity. A customer portal or internal tool needs a backend like Supabase. Many projects use both, Sanity for the public website and Supabase for the private side. If you already use Supabase, you need a CMS only when staff who don&apos;t code have to publish pages.</p>
    <h2>Which one does your project need?</h2>
    <p>Choose Sanity if your staff need to publish pages, articles and photos. Choose Supabase if customers or staff sign in and create records such as bookings, orders or payments. If you need both jobs done, you can use both, or put one editing screen on top of one database.</p>
    <p>You can also start with one and add the other later. A website can launch on Sanity alone, and a portal can join it when you need one. Decide early which system holds each piece of information, so a course price or a customer&apos;s phone number lives in one place.</p>
    <h2>Do I need a CMS if I&apos;m using Supabase?</h2>
    <p>Only if people who don&apos;t code will be editing the website. Supabase stores the content, but its <a href="https://supabase.com/docs/guides/database/tables">Table Editor</a> is a tool for working with database tables. Its documentation describes adding tables, columns and rows, and doesn&apos;t mention drafts, page previews or approvals. You have four ways to give staff somewhere to edit:</p>
    <GuideTable caption="Ways to edit website content when your data is in Supabase" headers={["Option", "What staff get", "Suits"]} rows={[
      ["Supabase's own Table Editor", "Rows and columns, like a spreadsheet, inside the developer dashboard.", "A developer or one careful owner changing a few values."],
      ["A custom admin screen", "Only the forms you ask for. Someone has to build and maintain it.", "Records tied to the business, such as classes, bookings or stock."],
      ["A CMS on the same database, such as Payload", <>An editor with <a key="d" href="https://payloadcms.com/docs/versions/drafts">drafts and previews</a>. Payload runs on Postgres, and its site has a <a key="g" href="https://payloadcms.com/posts/guides/setting-up-payload-with-supabase-for-your-nextjs-app-a-step-by-step-guide">community guide to using it with Supabase</a>.</>, "Teams that want one database for pages and records."],
      ["A separate CMS, such as Sanity", "An editor made for pages, images and articles, with draft history.", "Marketing teams who publish often and shouldn't see customer data."],
    ]} />
    <p>We compare what Payload costs to run in <Link href="/blog/payload-cms-pricing">Payload CMS pricing</Link>.</p>
    <GuideTable caption="Which tool does which job" headers={["Job", "What we usually use", "What you decide"]} rows={[
      ["The public website", "Next.js", "Pages, layouts and forms."],
      ["Editing content", "Sanity Studio", "Which pages, images, search titles and descriptions your team can edit, and who approves them."],
      ["Customer and business data", "Supabase (Postgres)", "The records, who signs in, and who can see what."],
      ["Hosting", "Vercel", "Where the website lives and runs, and whose account it is."],
      ["The code", "GitHub", "Who can change the code, and the history of every change."],
    ]} />
    <p>We usually build on Supabase because it&apos;s quick to set up and uses Postgres. That helps with database portability, but moving an app also means migrating its authentication, files, functions and configuration. Supabase&apos;s <a href="https://supabase.com/docs/guides/platform/migrating-within-supabase/backup-restore">backup and restore guide</a> separates those jobs. Leaving Sanity is a job too: you can <a href="https://www.sanity.io/docs/content-lake/importing-data">export your content as a file</a>, but the new system needs its own editor and the pages have to be connected again. If a project needs MongoDB, another database or an API your business already runs, we build around that instead.</p>
    <h2>A project that uses both: A Step Above Medical</h2>
    <p><Link href="/work/a-step-above-medical">A Step Above Medical</Link> launched its new Next.js site with more than 180 pages. Staff use Sanity to update public course and location details. When a student calls about a certificate, staff open the portal built on Supabase to check that student&apos;s attendance, payments and signed paperwork. The portal runs on the client&apos;s own Supabase account. The project is live, as confirmed by the owner on 20 October 2026. We build the same setup for other <Link href="/services/training-business-websites">training businesses</Link>.</p>
    <figure><Image src="/work/a-step-above-medical-portal-classes.png" alt="The A Step Above Medical operations portal's Classes view: upcoming classes, students enrolled, outstanding balances and certificates awaiting sign-off, above a class schedule table" width={1912} height={914} sizes="(min-width: 1000px) 960px, 100vw" /><figcaption>The operations portal for A Step Above Medical, an independent client project that is now live. This screenshot was captured before launch and illustrates the interface; its figures are not production results.</figcaption></figure>
    <p>This is the backend package we build most often: the database plus a custom CRM on top, in the same build. The team runs the business from its own admin screens, the same way it edits the website in Sanity.</p>
    <h2>What do Sanity and Supabase cost?</h2>
    <GuideTable caption={`Sanity and Supabase plans as of ${asOf("supabase-pro-price")}`} headers={["Plan", "Price", "What's included"]} rows={[
      ["Sanity Free", sanityFree.value, sanityFree.qualifier],
      ["Sanity Growth", sanityGrowth.value, sanityGrowth.qualifier],
      ["Supabase Free", supabaseFree.value, supabaseFree.qualifier],
      ["Supabase Pro", supabasePro.value, supabasePro.qualifier?.replace(/^with /, "")],
    ]} />
    <p>Sanity charges for each person who edits on its Growth plan. Supabase doesn&apos;t charge by editor. So count the people who will edit, not the people who visit.</p>
    <GuideTable caption={`What Sanity and Supabase cost together each month, from the plan prices above (${asOf("supabase-pro-price")})`} headers={["People editing the website", "Sanity Free + Supabase Pro, from", "Sanity Growth + Supabase Pro, from"]} rows={both} />
    <p>These totals leave out hosting, tax and any use above the plan limits. Sanity Free allows up to 20 people, so you&apos;d move to Growth for private datasets, more permission roles or longer draft history, not for a fifth editor.</p>
    <p>We build on Supabase&apos;s Free plan and move the project to Pro when it goes live, so you don&apos;t pay for the database during the build. The project can sit in a Supabase account in your name, so agree before work starts whose account it is. For client production apps we use Pro, because free projects pause after a week of inactivity and have no included automatic backups. Prices are from <a href={sanityGrowth.source}>Sanity&apos;s pricing page</a> and <a href={supabasePro.source}>Supabase&apos;s pricing page</a>. For the whole monthly bill, including hosting, see <Link href="/blog/website-monthly-running-cost">what a website costs to run each month</Link>. For the database and hosting side, see <Link href="/blog/supabase-vercel-cost">what Supabase and Vercel cost together</Link>.</p>
    <h2>Signing in isn&apos;t the same as permission</h2>
    <p>Signing someone in tells your app who they are. It doesn&apos;t decide which records they can see. In Supabase, that second job belongs to row-level security (RLS): rules on each table, such as &quot;a customer can read only their own bookings&quot;. Every table the browser can reach needs those rules, and admin keys stay on the server, never in browser code. See <a href="https://supabase.com/docs/guides/database/postgres/row-level-security">Supabase&apos;s row-level security guide</a>.</p>
    <p>Supabase also changed a default in 2026. New tables no longer open to its public data connection by themselves; a developer has to allow each one. Since <a href="https://supabase.com/changelog/45329-breaking-change-tables-not-exposed-to-data-and-graphql-api-automatically">30 October 2026</a> that also goes for new tables in older projects. Tables made earlier keep the access they had, so if your app is older, ask your developer to check them.</p>
    <p>Test it before launch. Sign in as one customer and try to load another customer&apos;s record. Remove a staff member and check they lose access. Send the same payment notification twice and check you get one payment. Also agree who restores the database from a backup if something goes wrong.</p>
    <h2>Can Google and AI tools read content from Sanity or Supabase?</h2>
    <p>Yes, if the text is already in the page when the server sends it. If the page arrives empty and a script fetches the words afterwards, some readers will miss them. Google can run scripts, but its <a href="https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics">own guide</a> still recommends sending finished pages because &quot;not all bots can run JavaScript&quot;. To check, open a page, choose View page source and search for a sentence from it. Test one page of each type. This depends on how the website is built, not on which of the two you pick.</p>
    <h2>Database backups do not cover uploaded files</h2>
    <p>Supabase&apos;s <a href="https://supabase.com/docs/guides/platform/backups">backup documentation</a> says a database backup holds only the details of uploaded files, not the files. Restoring one won&apos;t bring back a deleted certificate or photo, so set up a separate file backup and test it.</p>
    <h2>Where do Vercel and GitHub fit?</h2>
    <p>In this setup, Vercel hosts the website and runs server code while Supabase holds application records. That&apos;s our choice, not a limit of Vercel, which has <a href="https://vercel.com/docs/storage">storage options</a> of its own. GitHub holds the code and its change history. At handover, you should get a list of who owns each account and written steps for releasing a change and undoing one.</p>
    <h2>What to ask for in a proposal</h2>
    <ul><li>The public pages, the content your team edits, and the private screens.</li><li>Who can see and change each kind of record.</li><li>What staff will edit in, and who fixes it if the developer leaves.</li><li>A check that each type of page shows its text in the page source.</li><li>Tests for publishing, permissions and failed payments or integrations.</li><li>Separate prices for the build, moving your existing data, vendor plans and maintenance.</li><li>Who owns the code, hosting, CMS and database accounts.</li></ul>
    <p>Our <Link href="/services/cms-development">Sanity service</Link> covers the website and its editor. Our <Link href="/services/backend-development">backend development service</Link> covers databases, portals and custom CRMs. Comparing editors instead? Read <Link href="/blog/sanity-vs-wordpress">Sanity vs WordPress</Link>.</p>
  </StackGuide>;
}
