import { alternatesFor } from "@/lib/i18n/config";
import Image from "next/image";
import Link from "next/link";
import StackGuide, { GuideTable, stackGuideMetadata } from "@/components/blog/StackGuide";
import { amount, asOf, spec } from "@/data/spec-facts";
import { COMMERCIAL } from "@/data/company-facts";
import { MIGRATION_PROJECT_DETAILS } from "@/data/migration-projects";
import { BlogList } from "@/components/ui/BlogStyles";
import { CAL_BOOKING_URL } from "@/lib/booking";

// 18 Nov 2026: dev handoff Part B (Imran's copy). Publish-day checks done on 18 Nov:
// - The two Enrollware descriptions were re-read. Enrollware's healthcare page says
//   "tailored for American Heart Association and American Red Cross training centers", so the
//   copy uses that, not "designed for"; its features URL now redirects to the home page.
// - The client quote and the 100-class figure match Dillon Lynch's Clutch review (ProjectReview).
// - The owner confirmed on 18 Nov that QuickBooks sync every 30 minutes, per-attendee
//   registration links, group bookings and server-side Google Ads reporting with refund
//   adjustments are live. "Unpaid holds expire" was not confirmed, so it is left out.
// 19 Nov 2026, skill review (evidence, deslop, citability, Google): all fixes taken. Seat holds
// confirmed later that day from the live portal (30-minute hold, released automatically); the first-month result is read
// from migration-projects.ts, never retyped; certificates follow an administrator's approval.
// 2 Dec 2026: rebuilt as a buyer's guide (listicle formula: education first, then reviews in one
// template, then choosing). The owner approved showing vendor prices with a checked date, which
// replaces the 18 Nov "no prices" line; nothing is ranked. Every vendor fact is read from
// spec-facts.json. Competitors get
// no criticism in our voice: "not ideal for" lines restate what the vendor's own pages say or omit.
// 3 Dec 2026: CPR Enroll added (all three ChatGPT Deep Research reports named it; its own pricing
// page checked). MyTASystem dropped: no official page could be read. Size table, workflow, data and
// compliance, custom build and three contract questions added from the Deep Research topic gaps.
const id = "class-registration-software-vs-custom-booking-system";
export const metadata = { ...stackGuideMetadata(id), alternates: alternatesFor("registration", "en") };

/** The nth dollar amount in a spec fact's value, so arithmetic follows the checked price. */
const usd = (factId: string, n = 0) => Number(spec(factId).value.match(/\$([\d.,]+)/g)![n].slice(1).replace(/,/g, ""));
const money = (n: number) => `$${n.toLocaleString("en-US")}`;

export default function Page() {
  const review = spec("enrollware-softwarefinder-review");
  const healthcare = spec("enrollware-healthcare");
  const home = spec("enrollware-home");
  const systemPrice = COMMERCIAL.find(f => f.label === "Website + operations system")!.value.match(/From (\$[\d,]+)/)![1];
  const asam = MIGRATION_PROJECT_DETAILS.aStepAboveMedical;
  const systemMonthly = amount("vercel-pro-price", "monthly") + Number(spec("supabase-pro-price").value.match(/\$(\d+)/)![1]);
  const carePlan = COMMERCIAL.find(f => f.label === "Ongoing services")!.value.match(/Website Care & SEO Plan, from (\$[\d,]+ a month)/)![1];
  const cprenroll100 = (usd("cprenroll-pricing") + 100 * usd("cprenroll-pricing", 1)) * 36;
  const src = (href: string, label: string) => <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>;
  const fact = (factId: string, label: string) => src(spec(factId).source, label);
  const checked = asOf("joincpr-price");
  const volumes = [25, 100, 200, 400];
  const toc: [string, string][] = [
    ["what-is", "What class registration software is"],
    ["features", "Features to look for"],
    ["pricing-models", "How class registration software is priced"],
    ["free", "Is there free class registration software?"],
    ["types", "Three kinds of tool, and a custom build"],
    ["stops-fitting", "Where software stops fitting"],
    ["workflow", "From booking to renewal: the workflow"],
    ["compared", "Eight tools and a custom build compared"],
    ["ratings", "What G2 and Capterra reviewers say"],
    ["reviews", "The reviews"],
    ["by-size", "Which tool for which size of school"],
    ["which-fits", "Which one fits your school"],
    ["data", "Data, payments and compliance"],
    ["by-role", "What to weigh by role"],
    ["by-volume", "Cost at 25, 100, 200 and 400 registrations"],
    ["three-years", "Comparing the cost over three years"],
    ["custom-build", "What a custom build involves"],
    ["before-you-sign", "What to ask before you sign"],
  ];
  const reg100 = 100 * 36 * Number(spec("coursestorm-pricing").value.match(/\$([\d.]+) fee per registration/)![1]);
  return <StackGuide id={id}>
    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
      <h2 className="mb-4 text-2xl font-bold text-charcoal">Short answer</h2>
      <p>Class registration software lets students find a class, book a seat and pay online, and gives your staff the roster, reminders and, in some tools, the certification cards. For a CPR or first aid school with one course type, a ready-made CPR tool may be all you need: CPR Enroll from {money(usd("cprenroll-pricing"))} a month plus a fee for each online enrollment, or JoinCPR at {money(usd("joincpr-price"))} a month flat. Of the eight tools we checked, the general booking ones start lower, from {money(usd("bookwhen-pricing"))} a month, but the pages we read don&apos;t list CPR cards.
      </p>
      <p>
          A custom system may be worth the cost when booking, certificates, group bookings and bookkeeping spill across several tools. To see what that looks like in practice, <a href="#worked-example">follow one group booking</a> through a date change, a refund and a certificate. <Link href="/work/a-step-above-medical">One phlebotomy and IV therapy school</Link> that moved to a system we built went from 7 website bookings in the 30 days before launch to 37 in the 30 days after. Its Google Ads spend rose about 27% over the same time, so we can&apos;t say how much of that came from the website.</p>
      <p>Below are the features to check and the ways vendors charge, followed by reviews of eight tools and a custom build in the same format, with prices checked on each vendor&apos;s own pricing page in {checked}.</p>
      <p>The best class registration software for you depends on who issues your cards, how many registrations you take a month and whether payments must reach your accounts.</p>
      <p><strong>Quick picks from the published plans:</strong></p>
      <ul>
        <li>CPR school on a small budget: <a href="#cprenroll">CPR Enroll</a> or <a href="#joincpr">JoinCPR</a></li>
        <li>AHA, Red Cross or HSI eCards: <a href="#enrollware">Enrollware</a></li>
        <li>CPR training sold to employers: <a href="#classbyte">ClassByte</a></li>
        <li>A catalog of community or continuing education classes: <a href="#coursestorm">CourseStorm</a></li>
        <li>Kids&apos; classes, camps and STEM programs: <a href="#coursestorm">CourseStorm</a>, which has family accounts, or <a href="#regpack">Regpack</a> for payment plans</li>
        <li>Payment plans and accounting sync: <a href="#regpack">Regpack</a></li>
        <li>Low-cost group bookings: <a href="#bookwhen">Bookwhen</a> or <a href="#acuity">Acuity Scheduling</a></li>
        <li>Your own certificates, employer groups and accounts in one place: <a href="#custom">a custom system</a></li>
      </ul>
      <p>Fees charged per registration grow as you fill classes, and flat plans don&apos;t. If your courses aren&apos;t CPR or first aid, ask each vendor to show you your own certificate before you pay. With one course type and one location, a monthly tool costs less than a custom build.</p>
    </section>

    <nav aria-label="In this guide">
      <p><strong>In this guide</strong></p>
      <ol>{toc.map(([anchor, label]) => <li key={anchor}><a href={`#${anchor}`}>{label}</a></li>)}</ol>
    </nav>

    <h2 id="what-is">What class registration software is</h2>
    <p>Class registration software is a cloud tool that publishes a training provider&apos;s class schedule, takes bookings and payments, and keeps the roster for each session. You&apos;ll also see it sold as class enrollment software, course or training registration software, class sign-up software, a class register or a class registration app. Training centers use it to replace enquiry forms, emailed payment links and spreadsheets. This guide is for training schools and class providers, not for school districts enrolling pupils.
    </p>
    <p>
        Some tools built for CPR and first aid, such as Enrollware, also connect to the certifying bodies, such as the American Heart Association (AHA), for eCards, which are digital certification cards. Others only keep the card numbers and expiry dates.</p>
    <p>Most tools charge a monthly fee and host everything for you. The vendor fixes the bugs, and nobody on your side needs to manage a database. Ask each one how long set-up takes. For a school with one course type and one location, that is often all it needs.</p>

    <h2 id="features">Features to look for</h2>
    <p>Look for booking on your own site, payment at booking, seat limits, group bookings, certification cards, attendance, reminders, accounting sync and data export. Check each one against your own week before you book a demo. A feature only counts if it works for the way your school already runs.</p>
    <BlogList items={[
      <><strong>Booking on your own website.</strong> An embedded widget or booking page keeps students on your site while they choose a class and pay.</>,
      <><strong>Payment at the moment of booking.</strong> Payment holds the seat, so you stop chasing payment links by email.</>,
      <><strong>Seat limits and waitlists.</strong> Each class closes at its capacity, and an unpaid checkout releases its seat.</>,
      <><strong>Group and employer bookings.</strong> An employer often books six staff at once, and each attendee needs their own record and signed terms.</>,
      <><strong>Several locations.</strong> Each class needs its own address, instructor and seat limit. Ask whether a second location costs more.</>,
      <><strong>Certification cards.</strong> CPR schools need AHA, Red Cross or HSI cards. Other courses need your own certificate template, issued once a student completes.</>,
      <><strong>Attendance.</strong> Instructors mark who attended, which decides who gets a certificate.</>,
      <><strong>Cancellations and transfers.</strong> Students cancel or move to another date without a phone call, and the seat goes back on sale. Ask how the tool handles refunds and credits.</>,
      <><strong>Renewal reminders.</strong> CPR and first aid cards expire, so a notice before the expiry date brings students back for a renewal class.</>,
      <><strong>Reminders.</strong> Automatic emails, and texts where offered, with the date, venue and anything the student must bring.</>,
      <><strong>Accounting sync.</strong> Payments and refunds appear in QuickBooks or Xero without anyone retyping them. <Link href="/work/a-step-above-medical">One phlebotomy school&apos;s system</Link> syncs every 30 minutes. We explain that sync, and what Intuit charges, in <Link href="/blog/quickbooks-api-integration">our QuickBooks integration guide</Link>.</>,
      <><strong>Connections to other software.</strong> Ask whether the tool has an API or a Zapier link. Either one can pass each booking to your email list or customer records without retyping.</>,
      <><strong>Exporting your data.</strong> Students, classes, payments, attendance and certificates, as spreadsheets, so you can leave.</>,
    ]} />
    <p>Check certificates early. If yours aren&apos;t AHA, Red Cross or HSI cards, ask each vendor to show you its template feature with one of your own course names. Booking on your own site also decides what your ads can measure, so ask how a paid registration reaches your ads account before you sign.</p>

    <h2 id="pricing-models">How class registration software is priced</h2>
    <p>Starting prices for class registration software run from {money(usd("acuity-pricing"))} to {money(usd("regpack-pricing"))} a month across the eight tools we checked in {checked}, and two of them add a fee for each registration. Vendors charge in six main ways, so the same school can pay very different amounts. The payment company, such as Stripe, Square, PayPal or Authorize.net, charges for card processing on top in every model we checked.</p>
    <GuideTable caption={`How class registration tools charge, from vendor pricing pages checked ${checked}`} headers={["Pricing model", "How it works", "Watch for"]} rows={[
      ["Flat monthly fee", "One price, unlimited students and classes", "Features left out of the single plan"],
      ["Tiers by registrations", "The fee rises with student registrations each month", "A busy month can move you to a dearer plan"],
      ["Per-registration fee", "A monthly plan plus a fixed fee for each registration", "Large classes costing more than the plan itself"],
      ["Capped bookings", "Each plan allows a set number of bookings a month", "Free plans limited to free events"],
      ["Limits on calendars or staff", "The plan sets how many calendars or team members you can add", "Paying for a bigger plan when you add an instructor"],
      ["Annual billing", "A lower monthly rate paid a year at a time", "A year's commitment before you know it fits"],
    ]} />
    <p>Our own check of eight vendors&apos; pricing pages in {checked} found two charging per registration: CourseStorm adds ${usd("coursestorm-pricing", 4)} on every plan, and CPR Enroll&apos;s Standard plan adds ${usd("cprenroll-pricing", 1)} for each enrollment a student pays online. One, Regpack, bills only a year at a time. Two, JoinCPR and ClassByte, sell a single plan with unlimited students.</p>
    <p>To compare two tools, take your registrations from the last twelve months and work out what each tool would have charged for them. The three-year table near the end shows the arithmetic.</p>

    <h2 id="free">Is there free class registration software?</h2>
    <p>Yes, but each free option we checked has a limit that matters to a training school, usually taking payment. None of the CPR tools in this guide has a free plan. CPR Enroll and JoinCPR offer a free trial.</p>
    <GuideTable caption={`Free class registration options, from vendor pages checked ${asOf("eventbrite-fees")}`} headers={["Tool", "What is free", "Where it stops"]} rows={[
      [fact("bookwhen-pricing", "Bookwhen"), "Up to 50 bookings a month, with a widget for your website", `Free events only. Paid classes start on Lite at ${money(usd("bookwhen-pricing"))} a month`],
      [fact("eventbrite-fees", "Eventbrite"), "Unlimited free events, and no monthly fee", "Paid tickets carry 3.7% + $1.79 each, plus 2.9% payment processing"],
      [fact("simplybook-free-scope", "SimplyBook.me"), spec("simplybook-free-scope").value, "Online payments start on the paid Basic plan"],
      [fact("calendly-free-scope", "Calendly"), "One event type", "One-to-one meetings only. Group events and payments need the Standard plan"],
    ]} />
    <p>Work out the ticket fee on your own price before you choose a tool with no monthly charge. On a $100 class, Eventbrite&apos;s service fee is $5.49 a student. With 20 students a month that is $109.80 before payment processing, more than JoinCPR&apos;s {money(usd("joincpr-price"))} flat fee. Buyers pay the Eventbrite fee by default, so it shows up in their price.</p>
    <p>Running classes for a nonprofit? {fact("bookwhen-nonprofit", "Bookwhen")} takes 20% off for charities and nonprofits that ask. Ask the other vendors too, because discounts aren&apos;t always on the pricing page.</p>

    <h2 id="types">Three kinds of tool, and a custom build</h2>
    <p>The three kinds are CPR and first aid software, course registration platforms and general booking tools. A custom system is the fourth option. Knowing which group you need narrows the shortlist before you look at prices.</p>
    <GuideTable caption="Kinds of class registration tool" headers={["Kind", "Built around", "Strongest at", "Usually missing"]} rows={[
      ["CPR and first aid software", "AHA, Red Cross and HSI courses", "Card issuing and instructor tracking", "Courses outside CPR and first aid"],
      ["Course registration platforms", "Catalogs of classes and programs", "Catalogs, payment plans, family and group sign-up", "Certification cards"],
      ["General booking tools", "Appointments, events and group classes", "Low prices and quick setup", "Certificates and employer bookings"],
      ["Custom booking system", "One school's own process", "Connecting booking, certificates, accounts and ads", "A low starting price and a same-week start"],
    ]} />

    <h2 id="stops-fitting">Where software stops fitting</h2>
    <p>A ready-made tool stops fitting when your staff still do key jobs by hand. Check your own week against this list:</p>
    <BlogList items={[
      <><strong>Students leave your website to book.</strong> Your site becomes a brochure, and your ad and search tracking stops at the handoff, so you can&apos;t tell which advert filled a class.</>,
      <><strong>You still email payment links.</strong> Someone enquires, a staff member replies with a link, and the seat isn&apos;t held until they pay.</>,
      <><strong>Certificates are made by hand</strong> because your course or template isn&apos;t one the software supports.</>,
      <><strong>Someone types the bookkeeping twice.</strong> Payments and refunds live in one place and your accounts in another.</>,
      <><strong>An employer books six staff at once.</strong> Each person needs their own record and their own signed terms, and the software treats it as one sale.</>,
      <><strong>You teach in several cities</strong> and want a page for each that you can switch on and off.</>,
    ]} />
    <p>If three or four of these apply, count the hours your staff spend on them each week. The three-year section shows how to price that time.</p>

    <h2 id="workflow">From booking to renewal: the workflow</h2>
    <p>A CPR or healthcare training school usually runs these eight steps for each class. Check which of them a tool handles and which stay manual.</p>
    <ol>
      <li>The student finds the class on your website or the tool&apos;s class page.</li>
      <li>The student books a seat and pays, or joins the waitlist when the class is full.</li>
      <li>The system sends a confirmation by email, and by text where offered.</li>
      <li>The system adds the student to the class roster, and the instructor sees it.</li>
      <li>Reminders go out before the class with the date, venue and what to bring.</li>
      <li>The instructor marks attendance, and pass or fail where the course needs it.</li>
      <li>The certifying body issues the card for AHA, Red Cross and HSI courses; for other courses, your own template produces the certificate.</li>
      <li>The system records the expiry date and reminds the student before the card expires, which brings them back for a renewal class.</li>
    </ol>

    <h2 id="compared">Eight tools and a custom build compared</h2>
    <p>Enrollware and ClassByte handle certification cards, and Regpack and Acuity Scheduling sync with accounting software. None of the eight lists both on the pages we read. Every price below comes from the vendor&apos;s own pricing page, checked in {checked}. Vendors change prices, so check the page again on the day you decide. We list the tools in no particular order.</p>
    <GuideTable caption={`Class registration software compared, prices checked ${checked}`} headers={["Option", "Best for", "Not ideal for", "Published price", "Certification cards", "Accounting sync"]} rows={[
      ["CPR Enroll", "CPR schools that want every feature at a low base price", "Schools with high online volume on Standard, unless students pay the fee", `${money(usd("cprenroll-pricing"))} a month + ${money(usd("cprenroll-pricing", 1))} per student-paid online enrollment, or ${money(usd("cprenroll-pricing", 2))} a month flat`, "Records card numbers and expiry; the certifying body issues the card", "Not listed"],
      ["JoinCPR", "Independent CPR instructors and training sites", "Schools that need cards issued or an accounting link", `${money(usd("joincpr-price"))} a month, one plan`, "No, the certifying body issues them", "No; CSV and PDF exports"],
      ["Enrollware", "AHA, Red Cross and HSI training centers", "Courses outside CPR and first aid", `${money(usd("enrollware-pricing"))} to ${money(usd("enrollware-pricing", 3))} a month by registrations`, "AHA, Red Cross and HSI eCards", "Not listed"],
      ["ClassByte", "CPR centers that sell to employers", "Schools that need accounting sync today", `${money(usd("classbyte-price"))} a month`, "Lists student cards and eCards. Ask which ones", "Listed as coming soon"],
      ["CourseStorm", "Continuing education and community programs", "High-volume schools, given the per-registration fee", `${money(usd("coursestorm-pricing"))} to ${money(usd("coursestorm-pricing", 3))} a month + $${usd("coursestorm-pricing", 4)} a registration`, "Not listed", "Not listed"],
      ["Regpack", "Programs that need payment plans and accounting sync", "Small schools, given the annual commitment", `${money(usd("regpack-pricing"))} or ${money(usd("regpack-pricing", 1))} a month, billed annually`, "Not listed", "QuickBooks, Xero and Sage"],
      ["Bookwhen", "Low-cost group and course bookings", "Certification and accounting", `Free for free events, then ${money(usd("bookwhen-pricing"))} to ${money(usd("bookwhen-pricing", 2))} a month`, "Not listed", "Not listed"],
      ["Acuity Scheduling", "Recurring group classes alongside appointments", "Certification and employer bookings", `${money(usd("acuity-pricing"))} to ${money(usd("acuity-pricing", 5))} a month`, "Not listed", "QuickBooks customer list and payments"],
      ["Custom booking system (PandaCodeGen)", "Schools whose booking, certificates and accounts span several tools", "One course type, one location, standard cards", `From ${systemPrice}, quoted in writing`, "Your own template, after approval", "QuickBooks sync when needed"],
    ]} />
    <p>&ldquo;Not listed&rdquo; means the feature doesn&apos;t appear on the vendor pages we read. Ask the vendor before you rule a tool out.</p>

    <h2 id="ratings">What G2 and Capterra reviewers say</h2>
    <p>Acuity Scheduling and Regpack have the most reviews of the tools here. The CPR tools have few or none, so a demo and a call with a current customer will tell you more than their score.</p>
    <GuideTable caption={`Class registration software ratings, checked ${asOf("g2-acuity")}`} headers={["Tool", "G2", "Capterra"]} rows={([["Acuity Scheduling", "acuity"], ["Regpack", "regpack"], ["Bookwhen", "bookwhen"], ["CourseStorm", "coursestorm"], ["Enrollware", "enrollware"], ["ClassByte", "classbyte"], ["JoinCPR", "joincpr"]] as const).map(([name, k]) => [name, fact(`g2-${k}`, spec(`g2-${k}`).value), fact(`capterra-${k}`, spec(`capterra-${k}`).value)])} />
    <p>A score from one or four reviews can change with the next one. Read the count before the stars.</p>

    <h2 id="reviews">The reviews</h2>
    <p>Each review covers one tool&apos;s main features, price and best fit, taken from the vendor&apos;s own pages. To see how a tool would work at your school, ask for a demo and try three things: register a student, move them to a different class and issue their certificate.</p>

    <h3 id="cprenroll">CPR Enroll</h3>
    <p>CPR Enroll is a low-cost, all-features CPR and first aid class management system built for independent instructors, training centers and multi-location organizations. Its pages list BLS Provider, Heartsaver CPR AED, ACLS, PALS and First Aid among the courses it runs.</p>
    <p>Both of its plans include every feature, so the plan changes how you pay, not what you get. It is clear about cards: {fact("cprenroll-cards", "its home page")} says it {spec("cprenroll-cards").value}.</p>
    <p><strong>Top features:</strong></p>
    <BlogList items={[`Included on every plan: ${spec("cprenroll-features").value}`, "Public, private, virtual and kiosk classes", "Online booking with deposits and invoices", "Card numbers, eCard codes and expiry dates kept per student", "Apple Wallet and Google Wallet passes"]} />
    <p><strong>Pricing:</strong>{` ${spec("cprenroll-pricing").value}`}; {spec("cprenroll-pricing").qualifier} ({fact("cprenroll-pricing", "CPR Enroll pricing")}, checked {asOf("cprenroll-pricing")}).</p>
    <p><strong>Best for:</strong> CPR schools that want the full workflow at the lowest base price, especially when students can pay the enrollment fee.</p>
    <p><strong>How it compares:</strong> on Standard, a school that absorbs the fee pays more as online volume grows, and CPR Enroll&apos;s own pricing page says Unlimited+ costs less above about 136 student-paid online enrollments a month. Accounting sync isn&apos;t listed on the pages we read.</p>

    <h3 id="joincpr">JoinCPR</h3>
    <p>JoinCPR is a low-cost, single-plan class registration tool built for CPR, first aid and BLS training businesses. {fact("joincpr-audience", "Its home page")} describes it as {spec("joincpr-audience").value}.</p>
    <p>Everything is on one plan, so there&apos;s no tier to outgrow. It is open about its limits: {fact("joincpr-cards", "its certification page")} says the certifying body issues its own cards and JoinCPR doesn&apos;t submit rosters to their systems, and {fact("joincpr-integrations", "its integrations page")} says it can&apos;t send your data to other software automatically (no public API, Zapier link or webhooks).</p>
    <p><strong>Top features:</strong></p>
    <BlogList items={["Online registration for individuals and groups", "An embeddable booking widget for your own website", "Corporate training requests, private classes and a client portal", "Email reminders, with texts for students who opt in", "Stripe or Square payments into your own account"]} />
    <p><strong>Pricing:</strong>{` ${spec("joincpr-price").value}`}; {spec("joincpr-price").qualifier} ({fact("joincpr-price", "JoinCPR pricing")}, checked {asOf("joincpr-price")}).</p>
    <p><strong>Reviews:</strong> G2, {spec("g2-joincpr").value} ({fact("g2-joincpr", "G2")}); Capterra, {spec("capterra-joincpr").value} ({fact("capterra-joincpr", "Capterra")}). Checked {asOf("g2-joincpr")}.</p>
    <p><strong>Best for:</strong> independent CPR instructors and small training sites that want one fixed monthly bill.</p>
    <p><strong>How it compares:</strong> JoinCPR&apos;s pricing page lists the lowest flat price of the CPR tools we checked, with no per-enrollment fee. By its own certification and integrations pages, cards come from the certifying body and there&apos;s no accounting connection, so those steps happen outside it.</p>

    <h3 id="enrollware">Enrollware</h3>
    <p>Enrollware is {home.value}, according to {fact("enrollware-home", "its home page")}. {src(healthcare.source, "Its healthcare page")} says it&apos;s tailored for American Heart Association and American Red Cross training centers.</p>
    <p>{src(review.source, "SoftwareFinder's review")} describes it as cloud software that lets training centers schedule classes, register attendees, take payments and send out certifications.</p>
    <p><strong>Top features:</strong></p>
    <BlogList items={[`${spec("enrollware-ecards").value}`, "Self-enrollment registration pages", "Integrated payments", "Instructor tracking", "Built-in email campaigns and reminders"]} />
    <p><strong>Pricing:</strong>{` ${spec("enrollware-pricing").value}`}; {spec("enrollware-pricing").qualifier} ({fact("enrollware-pricing", "Enrollware pricing")}, checked {asOf("enrollware-pricing")}).</p>
    <p><strong>Reviews:</strong> G2, {spec("g2-enrollware").value} ({fact("g2-enrollware", "G2")}); Capterra, {spec("capterra-enrollware").value} ({fact("capterra-enrollware", "Capterra")}). Checked {asOf("g2-enrollware")}.</p>
    <p><strong>Best for:</strong> AHA, Red Cross and HSI training centers that issue eCards every week.</p>
    <p><strong>How it compares:</strong> Enrollware builds its pages around CPR and first aid. A phlebotomy or IV therapy school should ask for a demo with one of its own courses and certificates before committing.</p>

    <h3 id="classbyte">ClassByte</h3>
    <p>ClassByte is a single-price, CPR-focused training center management system built for centers that also sell training to employers. Its pricing page lists a corporate customer portal and custom-branded student registration pages.</p>
    <p><strong>Top features:</strong></p>
    <BlogList items={["Student card and eCard issuing", "Booking pages with your branding, and short code to paste into your own site", "Stripe or Authorize.net payments", "A corporate customer portal", "Class reminders to instructors and expiring-certification notices"]} />
    <p><strong>Pricing:</strong>{` ${spec("classbyte-price").value}`} ({fact("classbyte-price", "ClassByte pricing")}, checked {asOf("classbyte-price")}). Some third-party listings show an older, lower price, so use the vendor&apos;s page.</p>
    <p><strong>Reviews:</strong> G2, {spec("g2-classbyte").value} ({fact("g2-classbyte", "G2")}); Capterra, {spec("capterra-classbyte").value} ({fact("capterra-classbyte", "Capterra")}). Checked {asOf("g2-classbyte")}.</p>
    <p><strong>Best for:</strong> CPR training centers with corporate clients.</p>
    <p><strong>How it compares:</strong> {fact("classbyte-integrations", "ClassByte's home page")} lists third-party integrations as coming soon, so plan for exports to your accounts until that ships.</p>

    <h3 id="coursestorm">CourseStorm</h3>
    <p>CourseStorm is a catalog-based course registration platform built for arts, community and continuing education programs with small staff. Its customer list includes continuing education and workforce training programs.</p>
    <p><strong>Top features:</strong></p>
    <BlogList items={["A catalog website and a WordPress plugin or embeddable widget", "Family accounts, rosters and waitlists", "Automated reminders, with text reminders on higher plans", "Attendance tracking and payment plans on the Pro and All Access plans"]} />
    <p><strong>Pricing:</strong>{` ${spec("coursestorm-pricing").value}`}; {spec("coursestorm-pricing").qualifier} ({fact("coursestorm-pricing", "CourseStorm pricing")}, checked {asOf("coursestorm-pricing")}).</p>
    <p><strong>Reviews:</strong> G2, {spec("g2-coursestorm").value} ({fact("g2-coursestorm", "G2")}); Capterra, {spec("capterra-coursestorm").value} ({fact("capterra-coursestorm", "Capterra")}). Checked {asOf("g2-coursestorm")}.</p>
    <p><strong>Best for:</strong> continuing education programs with a broad catalog and small classes.</p>
    <p><strong>How it compares:</strong> the per-registration fee grows with volume. At 100 registrations a month it adds {money(reg100)} over three years on top of the plan. Certificates and accounting sync aren&apos;t listed on its pricing page.</p>

    <h3 id="regpack">Regpack</h3>
    <p>Regpack is a registration and payments platform built for programs, camps and courses, with payment plans and accounting integrations. {fact("regpack-quickbooks", "Its home page")} lists {spec("regpack-quickbooks").value}, and registration runs on your own website.</p>
    <p><strong>Top features:</strong></p>
    <BlogList items={["Automatic payments, installment plans, a second try when a card is declined, and matching payments to bookings", "Group registration and onboarding forms", "Native QuickBooks, Xero and Sage sync", "Automated payment and deadline reminders", "Attendance on the Expanding plan"]} />
    <p><strong>Pricing:</strong>{` ${spec("regpack-pricing").value}`} ({fact("regpack-pricing", "Regpack pricing")}, checked {asOf("regpack-pricing")}).</p>
    <p><strong>Reviews:</strong> G2, {spec("g2-regpack").value} ({fact("g2-regpack", "G2")}); Capterra, {spec("capterra-regpack").value} ({fact("capterra-regpack", "Capterra")}). Checked {asOf("g2-regpack")}.</p>
    <p><strong>Best for:</strong> larger programs that take payment plans and want accounting sync from day one.</p>
    <p><strong>How it compares:</strong> Regpack&apos;s pricing page lists the highest starting price of the tools we checked, billed a year at a time. Its pages we read don&apos;t mention certification cards.</p>

    <h3 id="bookwhen">Bookwhen</h3>
    <p>Bookwhen is a flexible, low-cost online booking system built for businesses, individuals and non-profits running classes, courses and events. It handles single, group, course and family tickets.</p>
    <p><strong>Top features:</strong></p>
    <BlogList items={[spec("bookwhen-features").value, "Payments and discounts from the Lite plan", "Waiting lists, vouchers and passes", "Group, course and family tickets"]} />
    <p><strong>Pricing:</strong>{` ${spec("bookwhen-pricing").value}`}; {spec("bookwhen-pricing").qualifier} ({fact("bookwhen-pricing", "Bookwhen pricing")}, checked {asOf("bookwhen-pricing")}).</p>
    <p><strong>Reviews:</strong> G2, {spec("g2-bookwhen").value} ({fact("g2-bookwhen", "G2")}); Capterra, {spec("capterra-bookwhen").value} ({fact("capterra-bookwhen", "Capterra")}). Checked {asOf("g2-bookwhen")}.</p>
    <p><strong>Best for:</strong> schools that want low-cost bookings and payments on their own website.</p>
    <p><strong>How it compares:</strong> Bookwhen&apos;s pricing page doesn&apos;t list certificates or accounting sync, so ask the vendor before relying on either.</p>

    <h3 id="acuity">Acuity Scheduling</h3>
    <p>Acuity Scheduling is a widely used scheduling tool built for businesses that run appointments and group classes. {fact("acuity-classes", "Its class page")} covers {spec("acuity-classes").value}.</p>
    <p><strong>Top features:</strong></p>
    <BlogList items={["One-time or recurring group classes with class limits", "Booking embedded on your existing website", `QuickBooks: "${spec("acuity-quickbooks").value}"`, "Automated text reminders on paid plans above Starter"]} />
    <p><strong>Pricing:</strong>{` ${spec("acuity-pricing").value}`}; {spec("acuity-pricing").qualifier} ({fact("acuity-pricing", "Acuity pricing")}, checked {asOf("acuity-pricing")}).</p>
    <p><strong>Reviews:</strong> G2, {spec("g2-acuity").value} ({fact("g2-acuity", "G2")}); Capterra, {spec("capterra-acuity").value} ({fact("capterra-acuity", "Capterra")}). Checked {asOf("g2-acuity")}.</p>
    <p><strong>Best for:</strong> schools that mix one-to-one appointments with recurring group classes.</p>
    <p><strong>How it compares:</strong> Acuity&apos;s class page uses fitness studios, coaches and educators as its examples. Training schools and certification cards aren&apos;t named on the pages we read.</p>

    <h3 id="custom">A custom booking system (PandaCodeGen)</h3>
    <p>A custom booking system is a website and staff portal made for one school&apos;s own courses, certificates and accounts. PandaCodeGen builds them, and this section describes the one we built for A Step Above Medical, a phlebotomy and IV therapy school.</p>
    <p>Their old WordPress site ran on Divi, The Events Calendar, Event Tickets and Ninja Forms. A student filled in an enquiry form, and the team replied by email with a Stripe payment link. Staff made certificates by hand.</p>
    <p>We rebuilt the website and added a staff portal. It went live on 20 October 2026. {`${asam.firstMonthResult} ${asam.adBudgetNote}`}</p>
    <p>The owner confirmed each row of this table on 21 October:</p>
    <GuideTable caption="A Step Above Medical before and after, owner-confirmed 21 October 2026" headers={["Job", "Before", "Now"]} rows={[
      ["Booking and payment", "Enquiry form, then a Stripe payment link by email", "Students book a class and pay by Stripe on the website"],
      ["Messages to students", "Nothing automatic", "Automatic emails, including reminders of fees, dates and venue"],
      ["Certificates", "Made by hand", "Issued from the portal, using a PDF template"],
      ["Student contact details", "Email addresses only", "Registration collects a phone number"],
    ]} />
    <figure>
      <Image
        src="/work/a-step-above-medical-portal-classes.png"
        alt="A Step Above Medical class schedule showing enrolment, instructor assignments and classes that need attention"
        width={1912}
        height={914}
        sizes="(min-width: 1000px) 960px, 100vw"
        className="h-auto w-full"
      />
      <figcaption>The school&apos;s class schedule before launch. The numbers illustrate the screen layout.</figcaption>
    </figure>
    <h4 id="worked-example">One group booking, from payment to certificate</h4>
    <p>An employer pays for three staff. One finishes the class, one needs a later date and one drops out. The booking is made up, but the steps are how A Step Above Medical&apos;s portal works. Ask any vendor to show you the same four in a demo.</p>
    <GuideTable caption="A made-up group booking followed through A Step Above Medical's system" headers={["What happens", "What the system does", "What staff still do"]} rows={[
      ["The employer pays for three seats", "Takes one payment on the website, then gives each attendee a link to enter their details and sign the terms", "Chase anyone who hasn't finished. The portal lists them under Needs attention"],
      ["One person needs a later class", "Checks the transfer deadline, earlier transfers and any price difference, then moves the booking and carries over what's been paid", "Take the request and choose the new class with the student"],
      ["One person drops out and is due a refund", "Opens the seat again, keeps the reason on the student's record, sends the refund to QuickBooks at the next 30-minute sync and adjusts the sale reported to Google Ads", "Cancel the booking, send the money back in Stripe and record the refund in the portal"],
      ["One person finishes the class", "Checks attendance, payment and paperwork, then creates the numbered PDF certificate and emails it", "The instructor marks attendance, and an administrator approves the certificate"],
    ]} />
    <p>Compare the third column between vendors. Here, a date change, a refund and a certificate each need a person&apos;s decision.</p>
    <p>Two more to try in the demo:</p>
    <BlogList items={[
      "Someone leaves checkout with the last seat. Here, the system holds it for 30 minutes, then gives the next person on the waitlist a limited time to claim it.",
      "A student calls about a missing certificate. Staff can see the signed paperwork, payment history and emails on that student's page. They can check whether the certificate still needs approval or the email failed.",
    ]} />
    <p>Ask the vendor to show you the student records too. The school can export spreadsheets from its own database.</p>
    <p>In his Clutch review, the school&apos;s co-founder, Dillon Lynch, reported more than 100 scheduled classes managed in one system, and wrote: &ldquo;They delivered on time everything that was requested.&rdquo; <Link href="/work/a-step-above-medical#medical-daily-workflow">See how staff handle registrations</Link>.</p>
    <p><strong>Pricing:</strong> a course website and staff portal with bookings, payments, automated emails, attendance and certificates starts at {systemPrice}. We include QuickBooks sync when you need it and can include small automations in the written scope. <Link href="/pricing#systems">See the package and how we quote it</Link>. Hosting is included with our maintenance or SEO plan.</p>
    <p><strong>Best for:</strong> schools that teach in several cities, issue their own certificates, take employer group bookings or need payments in their accounts.</p>
    <p><strong>Not ideal for:</strong> a school with one course type, one location and standard AHA or Red Cross cards. A monthly tool from the list above costs less and starts sooner.</p>

    <h2 id="by-size">Which tool for which size of school</h2>
    <p>A solo CPR instructor fits CPR Enroll Standard or JoinCPR. A busy CPR center fits Enrollware, ClassByte or CPR Enroll Unlimited+. A catalog of classes fits CourseStorm or Bookwhen. We measure size in registrations a month, because that&apos;s how several vendors price. The suggestions below follow each tool&apos;s published plans, checked in {checked}.</p>
    <GuideTable caption={`Class registration tools by school size, from pricing checked ${checked}`} headers={["School size", "Tools that fit the published plans", "Why"]} rows={[
      ["Solo CPR instructor", "CPR Enroll Standard, JoinCPR", `The lowest base prices: ${money(usd("cprenroll-pricing"))} a month plus a per-enrollment fee, or ${money(usd("joincpr-price"))} flat`],
      ["Small CPR school, up to 100 registrations a month", "JoinCPR, CPR Enroll, Enrollware entry tier", `JoinCPR has no student limit; Enrollware from ${money(usd("enrollware-pricing"))} adds AHA, Red Cross and HSI eCard integration`],
      ["Busy CPR center, 100 to 200 or more a month", "Enrollware, ClassByte, CPR Enroll Unlimited+", `Flat or tiered pricing that doesn't grow with each student: ${money(usd("classbyte-price"))} (ClassByte), ${money(usd("cprenroll-pricing", 2))} (CPR Enroll Unlimited+), ${money(usd("enrollware-pricing", 1))} to ${money(usd("enrollware-pricing", 3))} (Enrollware)`],
      ["Continuing education catalog", "CourseStorm, Bookwhen", "Catalog pages and group or family tickets; check certificates with the vendor"],
      ["Several programs with payment plans", "Regpack", "Payment plans and native QuickBooks, Xero and Sage sync, billed annually"],
      ["Booking, certificates and accounts must connect", "A custom booking system", "One system built around your own courses, template certificates and accounting"],
    ]} />

    <h2 id="which-fits">Which one fits your school</h2>
    <GuideTable caption="Class registration software or a custom booking system" headers={["Your situation", "Better fit"]} rows={[
      ["CPR or first aid, standard AHA or Red Cross cards", "CPR software such as Enrollware or ClassByte"],
      ["One instructor, tight budget, cards handled by the certifying body", "A single-plan CPR tool such as JoinCPR"],
      ["A broad catalog of continuing education classes", "A course platform such as CourseStorm"],
      ["Payment plans and accounting sync matter most", "A registration platform such as Regpack"],
      ["You need to be taking bookings this month", "Software"],
      ["Software works, website is the weak point", "Keep the software, rebuild the website"],
      ["Booking, certificates and accounts must connect", "Custom"],
      ["Several cities, each with its own page", "Custom"],
      ["Employers book groups and each attendee needs a record", "Custom"],
      ["Staff spend hours a week moving data between tools", "Custom"],
    ]} />
    <p>Plenty of schools don&apos;t need to replace anything. If your registration tool works and the weak point is a slow or confusing website, rebuild the website and link each class to the tool&apos;s booking page. You keep your records and certificates, and students find the right class faster.</p>

    <h2 id="data">Data, payments and compliance</h2>
    <p>Every tool in this guide takes card payments through a payment company such as Stripe, Square, PayPal or Authorize.net. Ask each vendor whether payment card details ever pass through its own servers. The tool also holds student records: names, contact details, attendance and certification card numbers. Your compliance advisor can tell you whether more rules apply to them. If your students are children, ask who books, who signs the terms and who gets the messages.
    </p>
    <p>
        If you also collect health information, such as vaccination records or medical forms, ask each vendor how it stores that data and whether it will sign the agreements your compliance advisor requires.</p>
    <p>If your school receives money from the US health department (HHS), the {fact("hhs-web-date-15-plus", "HHS accessibility rule")} also covers the booking tool you rent. The date is {spec("hhs-web-date-15-plus").value} with 15 or more employees, or {spec("hhs-web-date-under-15").value} with fewer. Ask each vendor for its accessibility report, often called a VPAT, before you sign. Some courses have record rules of their own. We list them, with links to the official text, in our guide to <Link href="/services/training-business-websites#rules">which rules apply to a training school</Link>.</p>

    <h2 id="by-role">What to weigh by role</h2>
    <BlogList items={[
      <><strong>Owners:</strong> the three-year cost, including staff time, and whether you can take your data with you if you leave.</>,
      <><strong>Office and admin staff:</strong> how many steps sit outside the tool each week, such as payment links, certificates, group bookings and bookkeeping.</>,
      <><strong>Instructors:</strong> how attendance is marked on the day and how fast certificates or cards reach students afterwards.</>,
      <><strong>Whoever runs your ads:</strong> whether the booking happens on your own site, and how a paid booking reaches your ads account.</>,
    ]} />

    <h2 id="by-volume">What each tool costs at 25, 100, 200 and 400 registrations a month</h2>
    <p>At 25 registrations a month, JoinCPR&apos;s flat {money(usd("joincpr-price"))} is the cheapest of the five plans. Past 200 a month, the two that charge per registration, CPR Enroll Standard and CourseStorm Starter, cost several times as much as JoinCPR. These are our sums from the prices checked in {checked}, before card processing.</p>
    <GuideTable caption={`Monthly cost by number of registrations, from published prices checked ${checked}`} headers={["Tool and plan", ...volumes.map(n => `${n} a month`)]} rows={[
      ["JoinCPR", ...volumes.map(() => money(usd("joincpr-price")))],
      ["CPR Enroll Standard, school pays the $2 fee", ...volumes.map(n => money(usd("cprenroll-pricing") + n * usd("cprenroll-pricing", 1)))],
      ["Enrollware", ...volumes.map(n => money(usd("enrollware-pricing", n <= 100 ? 0 : n <= 200 ? 1 : 2)))],
      ["ClassByte", ...volumes.map(() => money(usd("classbyte-price")))],
      ["CourseStorm Starter, paid yearly", ...volumes.map(n => money(Math.round(usd("coursestorm-pricing") + n * usd("coursestorm-pricing", 4))))],
    ]} />
    <p>Two more plans, not in the table, cost the same at any volume: CPR Enroll&apos;s Unlimited+ at {money(usd("cprenroll-pricing", 2))} a month and Enrollware&apos;s unlimited tier at {money(usd("enrollware-pricing", 3))}. On CPR Enroll Standard, the school can pass the $2 fee to students. Price isn&apos;t the whole choice: only some of these tools issue cards, as the comparison table above shows.</p>

    <h2 id="three-years">Comparing the cost over three years</h2>
    <p>Over three years, the plans below cost between {money(usd("joincpr-price") * 36)} (JoinCPR) and {money(usd("regpack-pricing") * 36)} (Regpack Growing), at the published prices checked in {checked} and before card processing. Then add your staff time to each one.</p>
    <GuideTable caption={`Three-year subscription cost at published prices, checked ${checked}, before card processing`} headers={["Tool and plan", "Monthly price", "36 months"]} rows={[
      ["CPR Enroll Standard, 100 student-paid enrollments a month, school pays the fee", money(usd("cprenroll-pricing") + 100 * usd("cprenroll-pricing", 1)), money(cprenroll100)],
      ["JoinCPR", money(usd("joincpr-price")), money(usd("joincpr-price") * 36)],
      ["Enrollware, up to 100 registrations a month", money(usd("enrollware-pricing")), money(usd("enrollware-pricing") * 36)],
      ["ClassByte", money(usd("classbyte-price")), money(usd("classbyte-price") * 36)],
      ["CourseStorm Starter, paid yearly, 100 registrations a month", money(usd("coursestorm-pricing") + reg100 / 36), money(usd("coursestorm-pricing") * 36 + reg100)],
      ["Regpack Growing, billed annually", money(usd("regpack-pricing")), money(usd("regpack-pricing") * 36)],
    ]} />
    <p>The line that usually decides it is staff time. As an example, five hours a week of copying bookings into a spreadsheet and making certificates, at $25 an hour, is $6,500 a year.
    </p>
    <p>
        If a tool removes that work, the tool wins. If it doesn&apos;t, weigh that figure against a custom build, which is a one-off price plus hosting, database and content editor accounts in your name. In this example, a {systemPrice} build equals about a year and a half of that staff time, before hosting or any monthly plan.</p>

    <h2 id="custom-build">What a custom build involves</h2>
    <p>A custom booking system is a fixed-price project. We agree the scope, price and dates in writing before work starts, and a website with booking, payments and a portal starts at {systemPrice}. {asam.buildTime}
    </p>
    <p>
        The database, content editor and Google accounts, such as Search Console, are in your name, and the code is yours once you&apos;ve paid in full. Hosting and the database cost from ${systemMonthly} a month, plus your domain and Stripe&apos;s fee on each payment. We list <Link href="/services/training-business-websites#running-costs">each monthly bill for a booking system</Link>. Ongoing care is optional: our Website Care &amp; SEO Plan, from {carePlan}, covers maintenance, fixes and support, with hosting included if you want it.</p>
    <p>AHA, Red Cross and HSI cards still come from the certifying body. A custom system can keep each card&apos;s number and expiry date, and issue certificates for your own courses.</p>
    <p>The questions to settle before a build are the same as for software: how your current students, upcoming classes and past certificates move across, who does that work, and what happens when you want a change later.</p>

    <h2 id="before-you-sign">What to ask before you sign</h2>
    <p>Whichever way you go, ask these eight questions:</p>
    <ol>
      <li><strong>Can I export everything?</strong> Students, classes, payments, attendance and certificates, as spreadsheets.</li>
      <li><strong>Whose name are the accounts in?</strong> The payment account and the database should be yours.</li>
      <li><strong>How do I get my data back if I leave?</strong> Ask for the export format and how long you have to download it after the contract ends.</li>
      <li><strong>Who can change it, and how fast?</strong> A vendor decides what it builds next. With a custom system, ask who makes changes, what they cost and how long a small one takes.</li>
      <li><strong>What uptime do you commit to in writing?</strong> Ask what happens, and what you get back, if the system is down during registration week.</li>
      <li><strong>How fast does support answer?</strong> Get response times for urgent and routine problems, and the hours support is open.</li>
      <li><strong>Who moves our current students and upcoming classes in?</strong> Ask who does it, what it costs and how you check nobody is missing.</li>
      <li><strong>Can AI assistants such as ChatGPT open our class pages?</strong> On 27 December 2026 we read the robots.txt file, a site&apos;s rules for bots, on all eight vendors&apos; own websites. None of them blocks GPTBot, OAI-SearchBot, ClaudeBot or PerplexityBot. Your own booking page may sit at another address, so ask the vendor to check yours.</li>
    </ol>

    <h2>We hope this guide helps</h2>
    <p>If you&apos;d like a second opinion on your own school, <a href={CAL_BOOKING_URL}>book a 15-minute workflow call</a>. We&apos;ll tell you whether the software you already pay for can do the job.</p>
    <p>Related: <Link href="/blog/online-booking-small-business-website">How to add online booking to a small business website</Link> and <Link href="/services/training-business-websites">training business websites and booking systems</Link>.</p>

    <h2>Sources</h2>
    <BlogList items={[
      ...([
        ["cprenroll-pricing", "CPR Enroll pricing"], ["cprenroll-cards", "CPR Enroll home page"],
        ["joincpr-price", "JoinCPR pricing"], ["joincpr-cards", "JoinCPR certification tracking"], ["joincpr-integrations", "JoinCPR integrations"],
        ["enrollware-pricing", "Enrollware pricing"], ["classbyte-price", "ClassByte pricing"], ["classbyte-integrations", "ClassByte home page"],
        ["coursestorm-pricing", "CourseStorm pricing"], ["regpack-pricing", "Regpack pricing"], ["regpack-quickbooks", "Regpack home page"],
        ["bookwhen-pricing", "Bookwhen pricing"], ["acuity-pricing", "Acuity Scheduling pricing"], ["acuity-classes", "Acuity class scheduling"], ["acuity-quickbooks", "Acuity integrations"],
        ["g2-regpack", "Regpack on G2"], ["g2-acuity", "Acuity Scheduling on G2"], ["g2-coursestorm", "CourseStorm on G2"], ["g2-enrollware", "Enrollware on G2"], ["g2-bookwhen", "Bookwhen on G2"],
        ["capterra-acuity", "Acuity Scheduling on Capterra"], ["capterra-bookwhen", "Bookwhen on Capterra"], ["capterra-regpack", "Regpack on Capterra"], ["capterra-coursestorm", "CourseStorm on Capterra"], ["capterra-enrollware", "Enrollware on Capterra"], ["capterra-classbyte", "ClassByte on Capterra"],
      ] as [string, string][]).map(([f, label]) => <>{fact(f, label)}, checked {asOf(f)}</>),
      <>{src(review.source, "SoftwareFinder review of Enrollware")}, checked {asOf("enrollware-softwarefinder-review")}</>,
      <>{src(healthcare.source, "Enrollware healthcare solutions page")}, checked {asOf("enrollware-healthcare")}</>,
      <>{src(home.source, "Enrollware home page (its own description)")}, checked {asOf("enrollware-home")}</>,
      <><Link href="/work/a-step-above-medical">A Step Above Medical case study</Link>, including Dillon Lynch&apos;s Clutch review of 25 October 2026</>,
    ]} />
  </StackGuide>;
}
