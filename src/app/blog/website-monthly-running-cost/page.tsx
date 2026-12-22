import Link from "next/link";
import StackGuide, { GuideTable, stackGuideMetadata } from "@/components/blog/StackGuide";
import { asOf, spec } from "@/data/spec-facts";
import { BlogList } from "@/components/ui/BlogStyles";

const id = "website-monthly-running-cost";
export const metadata = stackGuideMetadata(id);

// 8 Oct 2026, owner's answers: domains are bought by the client (we have never bought
// one); sites on a maintenance or SEO package can run on our Vercel account and move to
// the client's own account on request (done for a medical practice client when their
// contract ended; not named without the client's permission); Supabase starts on its Free
// plan and moves to Pro at launch. The $20 and $45 totals are sums of the spec-facts
// values used below: re-add them if a price changes.
//
// 11 Oct 2026: added the shared-hosting renewal section. Each price was read from the
// host's own pricing page that day (spec-facts.json, 30-day review). A reader pointed us to
// an affiliate dataset with the same SiteGround and Bluehost figures; the prices cite the hosts,
// and the closing paragraph credits him for the idea (owner, 11 Oct 2026).
const times = (intro: string, renewal: string) => {
  const ratio = parseFloat(renewal.replace(/[^0-9.]/g, "")) / parseFloat(intro.replace(/[^0-9.]/g, ""));
  return `${(Math.round(ratio * 10) / 10).toString()} times`;
};

export default function Page() {
  const vercelPro = spec("vercel-pro-price");
  const vercelHobby = spec("vercel-hobby-price");
  const vercelCdn = spec("vercel-pro-cdn-capacity");
  const sanityFree = spec("sanity-free-plan");
  const sanityGrowth = spec("sanity-growth-price");
  const resendFree = spec("resend-free-plan");
  const githubFree = spec("github-free-plan");
  const supabaseFree = spec("supabase-free-plan");
  const supabasePro = spec("supabase-pro-price");
  const supabaseIpv4 = spec("supabase-ipv4-addon");
  const sgIntro = spec("siteground-startup-intro");
  const sgRenewal = spec("siteground-startup-renewal");
  const bhIntro = spec("bluehost-starter-intro");
  const bhRenewal = spec("bluehost-starter-renewal");
  const hoIntro = spec("hostinger-premium-intro");
  const hoRenewal = spec("hostinger-premium-renewal");
  const wix = spec("wix-plan-prices");
  const squarespace = spec("squarespace-plan-prices");
  const shopify = spec("shopify-plan-basic");
  const webflow = spec("webflow-premium-price");
  const domain = spec("porkbun-com-price");
  return <StackGuide id={id}>
    <p><strong>Most small business websites cost $12 to $45 a month to run, plus the domain. On our usual stack, a custom website with a content editor costs about $20 a month: Vercel Pro hosting at {vercelPro.value}, with Sanity&apos;s editor and Resend&apos;s email on their free plans. If the project also needs a database and sign-in, Supabase Pro adds {supabasePro.value}, for about $45 a month in total.</strong> Your domain is extra, paid yearly to your registrar, the company you bought it from. Prices as of {asOf("vercel-pro-price")}.</p>
    <p>These are running costs, the bills you pay vendors each month. Vercel hosts the site, Sanity is where your team edits it, Resend sends the form emails, and Supabase holds data and logins. The build is a separate, one-time price, and you can <a href="#pay-monthly">spread it on larger projects</a>. Builders such as Wix and Squarespace cost about the same to run, from $12 to $39 a month paid yearly, and the table below compares them with our stack.</p>
    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
      <h2 className="mb-4 text-2xl font-bold text-charcoal">Key takeaways</h2>
      <BlogList
        items={[
          "The $20 leaves out business email, updates and file backups. At that price, you or a developer do the updates.",
          "$20 a month is $240 a year, and $45 is $540, before the domain.",
          "Buy the domain in your own name, so you can move the site whenever you like.",
          "A business website is commercial, so it goes on Vercel Pro rather than Vercel's Hobby plan.",
          `Shared WordPress hosts advertise first-term rates, and the SiteGround StartUp snapshot renews at about ${times(sgIntro.value, sgRenewal.value)} its first-term rate.`,
        ]}
      />
    </section>
    <h2 id="by-type">What does a website cost per month by type?</h2>
    <p>Most small business websites cost roughly $12 to $45 a month to run before any care plan. Paid plugins and apps are extra. What changes is who does the updates and what happens when you outgrow the plan.</p>
    <GuideTable caption="Website running costs per month by type, before tax" headers={["Type of site", "Monthly cost", "What to know"]} rows={[
      [<a key="s" href={squarespace.source}>Squarespace</a>, "$12 (Basic) or $17 (Core) paid yearly; $19 or $27 paid monthly", "Hosting included. Basic adds a 2% store fee"],
      [<a key="w" href={wix.source}>Wix</a>, "$17 (Light), $29 (Core) or $39 (Business), paid yearly", "Hosting included. Light doesn't take payments"],
      ["WordPress on shared hosting", `${sgRenewal.value.replace("/mo", "")} at SiteGround or ${bhRenewal.value.replace("/mo", "")} at Bluehost after the first term`, "Paid plugins, themes and updates are extra"],
      [<a key="f" href={webflow.source}>Webflow</a>, `${webflow.value.replace(" a month", "")} for Premium, the plan with a CMS, paid yearly`, "Extra editors can cost more"],
      [<a key="h" href={shopify.source}>Shopify</a>, `$29 for Basic paid yearly, or ${shopify.value.replace("/mo", "")} month to month`, "For online stores. Apps and card fees are extra"],
      ["Custom site with an editor, on our stack", "About $20, or $45 with a database", "Hosting, editor and form email. Someone still has to look after it"],
      ["Our Website Care & SEO Plan", "From $500", "We host, update, fix and support the site"],
    ]} />
    <p>If a builder covers what you need, its price is hard to beat. A custom site makes sense when the design, the features or owning the code matter more than doing it all yourself. Ask who will edit the site, which features it needs and who will own the code.</p>
    <p><Link href="/contact">Send us what you pay now</Link> and we&apos;ll total it against these figures.</p>
    <p>A domain is extra on most of these. A .com was {domain.value} at <a href={domain.source}>Porkbun</a> when we checked in {asOf("porkbun-com-price")}, and some builder plans include the first year.</p>
    <h2>The monthly bill, line by line</h2>
    <GuideTable caption={`Monthly running costs as of ${asOf("vercel-pro-price")}`} headers={["Job", "Service and plan", "Monthly cost", "What the plan includes"]} rows={[
      ["Hosting", "Vercel Pro", vercelPro.value, vercelPro.qualifier],
      ["Content editor", "Sanity Free", sanityFree.value, sanityFree.qualifier],
      ["Emails from forms", "Resend Free", resendFree.value, resendFree.qualifier],
      ["Code", "GitHub Free", githubFree.value, githubFree.qualifier],
      ["Database and sign-in, if you need them", "Supabase Pro", supabasePro.value, supabasePro.qualifier?.replace(/^with /, "")],
      ["Domain", "Your registrar", "Paid yearly", "You buy it in your own name."],
    ]} />
    <p>That&apos;s about $20 a month for the website and editor, and about $45 with a database. Each plan includes usage allowances, and going over them costs extra. Vercel Pro, for example, includes {vercelCdn.value} on teams created since September 2026. Check your own traffic against the allowances on <a href={vercelPro.source}>Vercel</a>, <a href={sanityFree.source}>Sanity</a>, <a href={resendFree.source}>Resend</a> and <a href={supabasePro.source}>Supabase</a> before launch.</p>
    <h2>What the under-$50 example assumes</h2>
    <p>This is a starting figure, and your bill can go higher. It assumes one Vercel deploying seat, one Supabase project on its smallest database server, which the plan&apos;s credit pays for, and Sanity and Resend usage within their free allowances. A deploying seat is one person who can publish code changes. Extra deploying seats, larger compute, paid editor seats, email volume and add-ons change the total. Domain renewal, taxes, maintenance, inboxes at your own domain and a separate file-backup service are outside this example. Resend sends the emails from your forms. It isn&apos;t an inbox.</p>
    <p>Backups need a plan of their own. Supabase Pro&apos;s included daily backups cover the database, <a href="https://supabase.com/docs/guides/platform/backups">not files uploaded to Storage</a>. Agree where copies of uploaded files live, how long they are retained and who tests restoring them before treating the hosting bill as the complete operating cost.</p>
    <p>Some tools can only reach your database at a fixed address, called a dedicated IPv4 address. Supabase&apos;s optional <a href={supabaseIpv4.source}>IPv4 add-on</a> adds {supabaseIpv4.value}, {supabaseIpv4.qualifier}.
    </p>
    <p>
        That makes Supabase Pro with the add-on about $29 per month, or about $49 including a separate Vercel Pro subscription. See <Link href="/blog/supabase-vercel-cost">how Supabase and Vercel costs rise with usage</Link> for examples of larger compute, extra projects and traffic. When hosting is included in your maintenance package, count that cost once.</p>
    <h2>Why not host on Vercel&apos;s free plan?</h2>
    <p>Vercel&apos;s Hobby plan is {vercelHobby.value}, but only {vercelHobby.qualifier}. A business website is commercial, so it goes on Pro. Our guide to <Link href="/blog/nextjs-hosting-zero-cost">hosting Next.js for free</Link> explains what the free plans allow and when you outgrow them.</p>
    <h2>What do WordPress hosts charge after the first term?</h2>
    <p>Shared hosts renew at a higher price than they advertise. SiteGround StartUp goes from {sgIntro.value} to {sgRenewal.value}, and Bluehost Starter from {bhIntro.value} to {bhRenewal.value}. The table records USD offers with a separate check date for each host. The SiteGround snapshot has a renewal rate about {times(sgIntro.value, sgRenewal.value)} its first-term rate. Promotions can vary by date, region and checkout term, so the price in your own checkout is the one that counts.</p>
    <GuideTable caption="Shared hosting first-term and renewal offers in USD, with check dates" headers={["Host and plan", "First term", "Renews at", "Commitment for the first-term price", "Checked"]} rows={[
      ["SiteGround StartUp", sgIntro.value, sgRenewal.value, sgIntro.qualifier ?? "", asOf("siteground-startup-intro")],
      ["Bluehost Starter", bhIntro.value, bhRenewal.value, bhIntro.qualifier ?? "", asOf("bluehost-starter-intro")],
      ["Hostinger Premium", hoIntro.value, hoRenewal.value, hoIntro.qualifier ?? "", asOf("hostinger-premium-intro")],
    ]} />
    <p>To compare hosts fairly, put the renewal prices side by side and note how long you have to commit to get the first-term rate. These are the hosts&apos; own published prices, and promotions change often, so check <a href={sgIntro.source}>SiteGround</a>, <a href={bhIntro.source}>Bluehost</a> and <a href={hoIntro.source}>Hostinger</a> before you buy. On our maintenance or SEO package, hosting is included, so there is no separate hosting renewal to plan for.</p>
    <p>Thanks to Randy Hilliard, whose <a href="https://bestreviewguide.co/renewal-price-shock-index-2026/">Renewal Price Shock Index</a> on BestReviewGuide.co pointed us to this gap. His index tracks intro and renewal prices across 29 plans and says openly that the tools it covers are affiliate partners. We checked every price in our own table on the host&apos;s own page.</p>
    <h2>Why we start on Supabase&apos;s free plan</h2>
    <p>We build on Supabase&apos;s Free plan and switch to Pro when the project goes live, so you don&apos;t pay for the database during the build. The Free plan is {supabaseFree.value}, with {supabaseFree.qualifier}.
    </p>
    <p>
        Those last two limits are why a live business app goes on Pro. Not every site needs Supabase at all: read <Link href="/blog/sanity-vs-supabase">Sanity vs Supabase</Link> to see whether yours does.</p>
    <h2>When does Sanity start costing money?</h2>
    <p>When you outgrow the Free plan. A small business website often fits Sanity&apos;s Free plan, which covers {sanityFree.qualifier}.
    </p>
    <p>
        You&apos;d move to Growth, at {sanityGrowth.value}, if you need {sanityGrowth.qualifier}. Growth is charged per editor, so three editors on Growth would add $45 a month.</p>
    <p><Link href="/work/ladies-4-jesus">Ladies 4 Jesus</Link>, a client site we moved from WordPress, runs on the Free plan: traffic is low and only a few people edit it. The owner can publish content and moderate visitor submissions herself. That is the workflow to price: who needs access, what they publish and which plan supports it.</p>
    <h2>Who owns each account?</h2>
    <p>You register your domain in your own name and keep the login. You can renew it or switch hosting providers without going through us. When a project needs Supabase, it goes on your own account at launch, as it does for <Link href="/work/a-step-above-medical">A Step Above Medical</Link>.</p>
    <p>Hosting depends on how you work with us. If you take our Website Care &amp; SEO Plan and want us to host it, the site runs on our Vercel account and the hosting is included in the package.
    </p>
    <p>
        If you cancel, or would rather run it yourself, we move it to a Vercel account in your name. We did this for a medical practice client when their contract ended. Our guide to <Link href="/blog/do-you-own-your-website">checking that you own your website</Link> lists what to ask any developer.</p>
    <h2>Keep the build, monthly services and ad spend as separate bills</h2>
    <p>We fix the build price once you agree the written scope. We price extra features separately and start them only after you approve in writing. Maintenance and advertising management have their own agreed scope and fee. The advertising budget pays for ad placements and is separate from the management fee. Provider subscriptions and usage charges should also be listed separately, with hosting identified as included when it is part of the package.</p>
    <p>For <Link href="/work/a-step-above-medical">A Step Above Medical</Link>, we checked what the proposed stack already included before recommending additional subscriptions. Hassan discussed that budgeting decision in his <a href="https://techbullion.com/16-keys-to-successful-resource-allocation-in-software-projects/">TechBullion contribution on software resource allocation</a>. We run the same check when we scope a <Link href="/services/training-business-websites">training business booking system</Link>.</p>
    <h2 id="pay-monthly">Can you pay for a website monthly?</h2>
    <p>Yes. Running costs are monthly, and on larger projects you can spread the build too. For a website we normally take 30 percent to start and 70 percent when the work is delivered. Booking systems and portals from $10,000 are paid 30, 40 and 30 percent.
    </p>
    <p>
        On projects from $5,000 you can choose installments instead: 30 percent to start, 20 percent before launch and the other 50 percent in up to six monthly payments after launch, with no interest or extra fee. The code and accounts are yours once the last payment is made.</p>
    <p>If you want one monthly bill after launch, our <Link href="/services/website-maintenance">Website Care & SEO Plan</Link> starts at $500 a month. Hosting is included with our maintenance or SEO plan, so the $20 Vercel line above is already inside it.</p>
    <h2>What isn&apos;t in the monthly bill</h2>
    <p>These are the vendor bills only. Building the site is a separate, one-time cost, covered in <Link href="/blog/how-much-does-a-website-cost">how much a website costs</Link>, and maintenance, SEO and new features are priced separately again. Paid tools you add later, such as a booking system, have their own plans.</p>
    <p>If your team needs to publish pages and manage content, start with our <Link href="/services/cms-development">CMS website development</Link> service. If the site also needs logins, private files or business records, our <Link href="/services/backend-development">backend development</Link> service covers that additional scope. Ask for the build price, provider bills and ongoing support to be itemized separately so you can compare the full cost.</p>
  </StackGuide>;
}
