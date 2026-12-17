import Image from "next/image";
import Link from "next/link";
import StackGuide, { GuideTable, stackGuideMetadata } from "@/components/blog/StackGuide";
import { asOf, spec } from "@/data/spec-facts";

const id = "sanity-vs-supabase";
export const metadata = stackGuideMetadata(id);

export default function Page() {
  const sanityFree = spec("sanity-free-plan");
  const sanityGrowth = spec("sanity-growth-price");
  const supabaseFree = spec("supabase-free-plan");
  const supabasePro = spec("supabase-pro-price");
  return <StackGuide id={id}>
    <p><strong>Sanity and Supabase aren&apos;t competitors. Sanity is a content management system (CMS): your team uses it to edit the words and images on your website. Supabase is a backend: a Postgres database with sign-in (Auth), file storage and server functions (Edge Functions) for an app, portal or CRM.</strong> A marketing website usually needs only Sanity. A customer portal or internal tool needs a backend like Supabase. Many projects use both, Sanity for the public website and Supabase for the private side.</p>
    <h2>Which one does your project need?</h2>
    <p>Look at who changes the data. Staff publishing pages, articles and photos need an editing interface; customers creating bookings or orders need an application backend with permissions. Sanity and Supabase can serve those jobs together, but having both kinds of data does not require two vendors. An existing CMS or a custom admin interface over one backend may cover both. Add a separate CMS when its editing workflow is worth the extra integration, and decide which system owns each record.</p>
    <GuideTable caption="Which tool does which job" headers={["Job", "What we usually use", "What you decide"]} rows={[
      ["The public website", "Next.js", "Pages, layouts and forms."],
      ["Editing content", "Sanity Studio", "Which content types and fields your team edits."],
      ["Customer and business data", "Supabase (Postgres)", "The records, who signs in, and who can see what."],
      ["Hosting", "Vercel", "Domains, previews of changes and the server code."],
      ["The code", "GitHub", "Who can change the code, and the history of every change."],
    ]} />
    <p>We usually build on Supabase because it&apos;s quick to set up and uses Postgres. That helps with database portability, but moving an app also means migrating its authentication, files, functions and configuration. Supabase&apos;s <a href="https://supabase.com/docs/guides/platform/migrating-within-supabase/backup-restore">backup and restore guide</a> separates those jobs. If a project needs MongoDB, another database or an API your business already runs, we build around that instead.</p>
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
    <p>We build on Supabase&apos;s Free plan and move the project to Pro when it goes live, so you don&apos;t pay for the database during the build. For client production apps we use Pro, because free projects pause after a week of inactivity and have no included automatic backups. Prices are from <a href={sanityGrowth.source}>Sanity&apos;s pricing page</a> and <a href={supabasePro.source}>Supabase&apos;s pricing page</a>. For the whole monthly bill, including hosting, see <Link href="/blog/website-monthly-running-cost">what a website costs to run each month</Link>.</p>
    <h2>Signing in isn&apos;t the same as permission</h2>
    <p>Signing someone in tells your app who they are. It doesn&apos;t decide which records they can see. In Supabase, that second job belongs to row-level security (RLS): rules on each table, such as &quot;a customer can read only their own bookings&quot;. Every table the browser can reach needs those rules, and admin keys stay on the server, never in browser code. See <a href="https://supabase.com/docs/guides/database/postgres/row-level-security">Supabase&apos;s row-level security guide</a>.</p>
    <p>Test it before launch. Sign in as one customer and try to load another customer&apos;s record. Remove a staff member and check they lose access. Send the same payment notification twice and check you get one payment. Also agree who restores the database from a backup if something goes wrong.</p>
    <h2>Database backups do not cover uploaded files</h2>
    <p>Supabase&apos;s <a href="https://supabase.com/docs/guides/platform/backups">backup documentation</a> says database backups contain Storage metadata, not the uploaded objects. Restoring a database backup will not recover a file deleted from Storage. For documents, artwork or certificates, define a separate file backup, retention period and restore test alongside the database backup. Storage capacity is not a backup policy.</p>
    <h2>Where do Vercel and GitHub fit?</h2>
    <p>In this setup, Vercel hosts the website and runs server code while Supabase holds application records. That is our architecture choice, not a restriction of Vercel: its <a href="https://vercel.com/docs/storage">storage offering</a> includes Blob and database integrations. Request data can also pass through functions and logs, so document those paths when deciding where information lives. GitHub holds the code and its change history. At handover, identify each account owner and provide written release and recovery steps.</p>
    <h2>What to ask for in a proposal</h2>
    <ul><li>The public pages, the content your team edits, and the private screens.</li><li>Who can see and change each kind of record.</li><li>Tests for publishing, permissions and failed payments or integrations.</li><li>Separate prices for the build, moving your existing data, vendor plans and maintenance.</li><li>Who owns the code, hosting, CMS and database accounts.</li></ul>
    <p>Our <Link href="/services/cms-development">Sanity service</Link> covers the website and its editor. Our <Link href="/services/backend-development">backend development service</Link> covers databases, portals and custom CRMs. Comparing editors instead? Read <Link href="/blog/sanity-vs-wordpress">Sanity vs WordPress</Link>.</p>
  </StackGuide>;
}
