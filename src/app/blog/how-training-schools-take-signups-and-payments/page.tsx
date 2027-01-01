import Link from "next/link";
import SignupCostCalculator from "@/components/blog/SignupCostCalculator";
import StackGuide, { GuideTable, stackGuideMetadata } from "@/components/blog/StackGuide";
import { COMMERCIAL } from "@/data/company-facts";
import { datasetFolderUrl, trainingSchoolSignups as check } from "@/data/datasets";
import { MIGRATION_PROJECT_DETAILS } from "@/data/migration-projects";
import { amount, asOf, spec } from "@/data/spec-facts";
import { signupCost, SIGNUP_EXAMPLE as example } from "@/lib/signup-cost/signupCost";

// 1 Jan 2027, owner's go ("sure do it"): how US training schools take sign-ups and money.
// Counts come from docs/research/datasets/training-school-signups-2027-01. Never name a school.
// We didn't measure sales, so nothing here may say what a form costs schools. The calculator uses
// the reader's own numbers. A Step Above Medical is a client, so it was left out of the count.
const id = "how-training-schools-take-signups-and-payments";
export const metadata = stackGuideMetadata(id);

const pct = (part: number, whole: number) => `${Math.round((part / whole) * 100)}%`;
const usd = (value: number) => `$${value.toLocaleString("en-US")}`;

export default function Page() {
  const src = (href: string, label: string) => <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>;
  const fact = (factId: string, label: string) => src(spec(factId).source, label);
  const noPayment = check.form + check.contactOnly;
  const kind = (name: string) => check.kinds.find(k => k[0].startsWith(name))!;
  const trades = kind("CDL"), cpr = kind("CPR"), care = kind("CNA"), beauty = kind("Barber"), flight = kind("Flight");
  const systemPrice = COMMERCIAL.find(f => f.label === "Website + operations system")!.value.match(/From (\$[\d,]+)/)![1];
  const systemAmount = Number(systemPrice.replace(/\D/g, ""));
  const asam = MIGRATION_PROJECT_DETAILS.aStepAboveMedical;
  const sum = signupCost(example, systemAmount);

  return <StackGuide id={id}>
    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
      <h2 className="mb-4 text-2xl font-bold text-charcoal">Short answer</h2>
      <p>On 1 January 2027, {noPayment} of the {check.schools} US training school websites we checked ({pct(noPayment, check.schools)}) had no way to pay online that we could find. Most of those ({check.form}) offer a form or an appointment request.</p>
      <p>It depends on what the school teaches. We found no online payment at {trades[2]} of {trades[1]} trade schools, such as CDL, welding and HVAC. For CPR, first aid and EMT courses it was {cpr[2]} of {cpr[1]}.</p>
      <p>Some schools need a form first, because they check test results, licenses or funding. If yours doesn&apos;t, and your class has a date and a price, let people pay a deposit on the page. A payment link can do that this week, with no new website.</p>
    </section>
    <p>We didn&apos;t ask any school about its sales, so we can&apos;t tell you what a form costs them. There&apos;s <a href="#your-numbers">a calculator below</a> for your own numbers.</p>

    <h2 id="how-schools-take-signups">How do training schools take sign-ups?</h2>
    <p>Of the {check.schools} US training schools we checked, {pct(check.booking, check.schools)} have an online booking system, and {pct(check.paysOnline, check.schools)} have a cart, a payment link or a pay button without one. The other {pct(noPayment, check.schools)} ask for a form, a call or a visit, and we found no way to pay online.</p>
    <GuideTable caption={`How ${check.schools} US training schools take sign-ups online, 1 January 2027`} headers={["What the website offers", "Schools", "Share"]} rows={[
      ["A booking or scheduling system", String(check.booking), pct(check.booking, check.schools)],
      ["A cart, payment link or pay button, and no booking system", String(check.paysOnline), pct(check.paysOnline, check.schools)],
      ["A form or appointment request, and no way to pay", String(check.form), pct(check.form, check.schools)],
      ["A phone number, email or address only", String(check.contactOnly), pct(check.contactOnly, check.schools)],
    ]} />
    <p>We counted generously. One pay button anywhere we looked was enough, even if it only sold a book or a supply kit, and a scheduling tool counted even if all it books is campus tours. So paying for a class online may be rarer than the table makes it look. On the other side, we&apos;d have missed a payment page that only opens after a form or a login.</p>
    <p>The booking tools we could name most often were {check.tools.slice(0, -1).map(([tool, n]) => `${tool} (${n})`).join(", ")} and {check.tools.at(-1)![0]} ({check.tools.at(-1)![1]}). If you compare tools, ask each one whether it charges for every booking.</p>

    <h2 id="by-kind">Which kinds of school don&apos;t take payment online?</h2>
    <p>Trade, barber and beauty, and flight schools are the least likely to take payment online. We found no way to pay at {trades[2]} of {trades[1]} trade schools, {beauty[2]} of {beauty[1]} barber, cosmetology, skin and nail schools and {flight[2]} of {flight[1]} flight schools. Lash, CPR and real estate schools usually had a way to pay or book.</p>
    <GuideTable caption="Schools with no online payment and with a booking system, out of those checked, by what they teach" headers={["What they teach", "No way to pay online", "Booking system"]} rows={
      check.kinds.map(([name, schools, none, booking]) => [name, `${none} of ${schools} (${pct(none, schools)})`, `${booking} (${pct(booking, schools)})`])
    } />
    <p>Find your kind of school and compare it with the {pct(noPayment, check.schools)} for all of them. Some of these groups are small, so a few more schools could move their percentage a lot.</p>
    <p>If you teach CNA, home health or phlebotomy, {care[2]} of the {care[1]} schools we checked in that group had no online payment. Look up the three schools nearest to you and see which ones let a student pay tonight. If none do, you&apos;d be the only one nearby who does.</p>

    <h2 id="why-a-form">When does a form make sense?</h2>
    <p>A form makes sense when you have to check something before you can accept a student. These are good reasons to talk first:</p>
    <ul>
      <li>The course needs a license, a drug test, a physical or an entry exam.</li>
      <li>A grant, a workforce program such as WIOA or an employer pays, so the student owes little or nothing.</li>
      <li>The program lasts months and you agree a payment plan with each student.</li>
      <li>Your state says what a student must read and sign first.</li>
    </ul>
    <p>State rules still apply when the pay button is on a website. Here&apos;s what two states say:</p>
    <GuideTable caption={`Rules in two states that affect online sign-up, read in ${asOf("ca-enrollment-agreement")}`} headers={["State", "Before or at sign-up", "If the student cancels", "Left out of the rule"]} rows={[
      [fact("ca-enrollment-agreement", "California"), "The student enrolls by signing an enrollment agreement. They must get your catalog and fact sheet before they sign", "At schools outside federal student aid, a refund of what they paid, less a deposit or application fee of up to $250, until the first class or the seventh day after enrolling, whichever is later", "Schools with no degrees whose programs cost $2,500 or less in total, with no state or federal student aid"],
      [fact("tx-career-school-refund", "Texas"), "The student signs an enrollment contract, and that starts a 72-hour cancellation period", "A student who cancels within 72 hours of signing gets a full refund. Weekends and legal holidays don't count", "Programs of 40 hours or less, seminars and workshops"],
    ]} />
    <p>These apply to career schools the state regulates, and other states have their own. In California the regulator is the Bureau for Private Postsecondary Education, and in Texas it&apos;s the Texas Workforce Commission. We read the Texas law on Public.Law, which last verified its copy in May 2025. This isn&apos;t legal advice.</p>
    <p>You can follow rules like these and still take sign-ups online. Show the documents, take the signature, then take the payment, in that order. A payment link isn&apos;t made for signing a contract, so send the agreement through an e-signature tool, which collects signatures online, and the link after it. If you have to approve people first, send the link the moment you say yes.</p>

    <h2 id="your-numbers">What does a sign-up form cost your school?</h2>
    <p>A form can cost you two things: staff time on each enquiry, and students who were ready to book but didn&apos;t wait for a reply. Nobody outside your school can tell you the second number. Count last month&apos;s enquiries and how many of them paid, then put both numbers in the calculator.</p>
    <SignupCostCalculator systemPrice={systemAmount} />
    <p>In the example, {example.enquiries} people ask for a place and {example.booked} book a {usd(example.price)} course. That leaves {sum.notBooked} people and at most {usd(sum.ceiling)} a month. Staff spend {sum.hours} hours on replies. If you only win back one of the {sum.notBooked}, that&apos;s {usd(example.price)} a month, and a payment link is the sensible spend. A {systemPrice} system would need {sum.extraBookings} extra bookings just to match its price.</p>
    <h3>What happened when one school switched?</h3>
    <p>Website bookings at <Link href="/work/a-step-above-medical">A Step Above Medical</Link>, a phlebotomy and IV therapy school, rose after we built its new website and booking system. {asam.bookingResult} {asam.adBudgetNote} That&apos;s one school over two months, and we can&apos;t say how much of the rise came from the ads, or that yours would match it.</p>
    <p>Before, it had an enquiry form, and staff emailed each student a Stripe payment link. Now students pick a class and pay in full or leave a deposit, and the system holds the seat for 30 minutes while they pay.</p>

    <h2 id="payment-link-or-system">Is a payment link enough, or do you need a booking system?</h2>
    <p>A payment link is enough for a few class dates a month. Move to a booking tool when your staff start copying names between lists, and to a custom system only when the tools don&apos;t fit how you work.</p>
    <GuideTable caption={`Three ways to take class payments online. Stripe's figures read in ${asOf("stripe-payment-link-limit")}`} headers={["Option", "Good for", "Price", "What it leaves to you"]} rows={[
      [fact("stripe-payment-links", "A payment link for each class date"), <>One or two courses and a few dates. Stripe lets you {fact("stripe-payment-link-limit", "limit how many people can pay")}, and the link stops after that</>, <>Stripe lists no setup or monthly fee. {fact("stripe-us-card-fee", `${amount("stripe-us-card-fee", "percent")}% + ${amount("stripe-us-card-fee", "cents")}¢`)} for each US card payment</>, "The class list, reminders, documents to sign, refunds and moving someone to another date"],
      [<Link key="tools" href="/blog/class-registration-software-vs-custom-booking-system">Class registration software</Link>, "Regular classes, several courses, CPR cards", "A monthly fee, and with some tools a fee for each booking", "Anything the tool wasn't built for, such as your own certificate"],
      [<Link key="system" href="/services/training-business-websites">A custom booking system</Link>, "Several locations, employer groups, your own certificates and bookkeeping", `From ${systemPrice} with us, including the website and staff portal`, "Running costs each month, and someone to look after it"],
    ]} />
    <p>Square and PayPal have payment links too. Whichever you use, test it on one small class. The limit you set in Stripe counts finished payments, and Stripe&apos;s page doesn&apos;t say that a seat is held while someone is still typing their card number. So decide what you&apos;d do if two people pay for the last seat at the same moment, such as adding a chair or moving one to the next date.</p>

    <h2 id="first-steps">What should you fix first?</h2>
    <p>Fix the page for the class students ask about most. Show its dates and full price, then add a deposit link for one date. Change one thing at a time.</p>
    <ol>
      <li>Put the next three dates, the full price and what&apos;s included on the course page. Say when a class is full, and what happens if someone cancels or wants another date.</li>
      <li>Ask your regulator, if you have one, what the student must sign or read before paying.</li>
      <li>Add a deposit link for one class date, set to the number of seats you have. Try it yourself first, and check what the student sees and gets by email.</li>
      <li>Keep the form beside it, for people with questions or funding.</li>
      <li>After a month, compare: how many paid through the link, how many used the form, and how much time each took.</li>
    </ol>
    <p>If the link fills classes and your staff are now copying names into a spreadsheet, that&apos;s the time to look at <Link href="/blog/class-registration-software-vs-custom-booking-system">eight class registration tools and what they cost</Link>.</p>

    <h2 id="how-we-checked">How we checked, and what this can&apos;t tell you</h2>
    <p>We ran {check.searches} Google Maps and local searches, such as &ldquo;CNA training school Charlotte NC&rdquo;, across {check.searchKinds} kinds of school, which the table above puts into {check.kinds.length} groups. A script read up to nine pages of each website and looked for booking tools, payment links, carts and forms. It also noted the website builder and whether a dollar amount was shown. We then opened every school with no payment found in a real browser, because some pay buttons only appear once a page has loaded. Where the evidence was thin, we opened the school&apos;s enroll and booking pages too.</p>
    <ul>
      <li>These are schools Google showed us in at least {check.states} states, and not a random sample.</li>
      <li>We left out colleges, yoga studios, dealers and schools whose website we couldn&apos;t find or read. We also left out A Step Above Medical, because it&apos;s our client.</li>
      <li>We&apos;d miss a payment page that only opens after a form is sent, or behind a login.</li>
      <li>A few websites didn&apos;t load in the browser, so for those we used what the script read.</li>
      <li>It&apos;s one row per website, so a school with two websites counts twice.</li>
      <li>We didn&apos;t send a form, book a class or call anyone.</li>
    </ul>
    <p>{src(datasetFolderUrl("training-school-signups-2027-01"), "The data, the searches and the rules we used")} are on GitHub, without school names. You can use them with a credit to PandaCodeGen.</p>

    <h2 id="next-step">Want to know what would suit your school?</h2>
    <p>Send us your website and the class you most want to fill. We&apos;ll tell you in writing whether a payment link is enough, which ready-made tool fits, or whether you need something built. It&apos;s free, a founder usually replies within one business day, and it doesn&apos;t cover your state&apos;s rules. <Link href="/contact">Ask for the free written check</Link>, or see <Link href="/services/training-business-websites">how our booking systems for training schools work</Link>.</p>
  </StackGuide>;
}
