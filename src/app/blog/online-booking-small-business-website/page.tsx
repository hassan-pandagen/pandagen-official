import Link from "next/link";
import StackGuide, { GuideTable, stackGuideMetadata } from "@/components/blog/StackGuide";
import { asOf, spec } from "@/data/spec-facts";

// 25 Oct 2026, prices re-read 23 Dec 2026. Tool facts come from each vendor's own page and sit in spec-facts.json
// (booking-*). Squarespace Scheduling is left out on purpose: its price page showed no
// figures when checked, and we don't quote what we couldn't read. The case study facts are
// the ones the owner confirmed on 21 Oct 2026 on /work/a-step-above-medical.
const id = "online-booking-small-business-website";
export const metadata = stackGuideMetadata(id);

const link = (key: string, text: string) => <a href={spec(key).source} target="_blank" rel="noopener noreferrer">{text}</a>;

export default function Page() {
  return <StackGuide id={id}>
    <p><strong>Most small businesses can add an online booking system by putting a tool such as Cal.com, Calendly or Square on their site. If your site is on Wix, start with Wix Bookings. You need a custom system only when a booking creates other jobs for your staff, such as class seats, deposits, certificates or staff records.</strong></p>
    <p>We build the custom kind, so we&apos;ve tried to be clear about when you don&apos;t need it.</p>

    <h2>Which booking option fits your business?</h2>
    <GuideTable caption={`Ways to add booking to a small business website. Prices from each vendor's page, ${asOf("booking-calcom-free")}`} headers={["Option", "Good for", "Price", "Taking payment"]} rows={[
      [link("booking-calcom-free", "Cal.com"), "One person taking appointments or calls", "Free for one user; teams $12 a user a month, billed yearly", "Stripe and PayPal, even on the free plan"],
      [link("booking-calendly-payments", "Calendly"), "Meetings and calls", "Free for one event type; Standard $10 a seat a month, billed yearly", "Stripe and PayPal from the Standard plan"],
      [link("booking-square-price", "Square Appointments"), "Salons and other shops that also take cards in person", "Free, $49 or $149 a month for each location", "Online card fee of 3.3% + 30¢ on the free plan, 2.9% + 30¢ on paid plans"],
      [link("booking-wix-payments", "Wix Bookings"), "Sites already on Wix, including classes", "Free to add, but you need a paid Wix plan to accept bookings", "Online or in person"],
      ["WordPress booking plugin", "Sites already on WordPress", "Depends on the plugin; many have a free version", "Check which version includes payments"],
      [<Link key="custom" href="/services/custom-engineering">Custom system</Link>, "Classes, courses, venues or events with their own rules", "From $10,000 with us", "Full payment or deposits, set by your rules"],
    ]} />

    <p>Wix builds the whole website, and Square can give you a simple booking site. Cal.com and Calendly only add a calendar, so you need a website to put it on.</p>

    <h2>How do you add an online booking system to your website?</h2>
    <p>With a booking tool, most of the work is setting your hours:</p>
    <ol>
      <li><strong>List your services</strong> with how long each one takes and what it costs.</li>
      <li><strong>Connect your real calendar</strong> so nobody books a time you&apos;re already busy.</li>
      <li><strong>Set your limits.</strong> Add gaps between bookings, the shortest notice you&apos;ll accept and your cancellation rule.</li>
      <li><strong>Turn on payment</strong> if people don&apos;t turn up. A deposit helps.</li>
      <li><strong>Put it on your site.</strong> Show the calendar inside one of your pages, or link a Book button to it. The button should be easy to find on a phone.</li>
      <li><strong>Test it.</strong> Book, pay, change the time and cancel, all from your phone.</li>
    </ol>

    <h2>When do you need a custom booking system?</h2>
    <p>When the booking is only the first step. Each of these is a sign:</p>
    <ul>
      <li>Classes have a set number of seats, and different prices or places.</li>
      <li>People pay a deposit now and the rest later.</li>
      <li>You rent out rooms or a venue, with rules about time, equipment or approval.</li>
      <li>Staff copy each booking into a spreadsheet or another system.</li>
      <li>You issue certificates or other papers afterwards.</li>
    </ul>
    <h3>Booking for a venue</h3>
    <p>A venue needs more than a time slot: rooms, setup time between events, a deposit, and often a yes from you before the booking is final. Try one real event in a ready-made tool first. If you want guests to stay on your own web address, show the calendar inside your site. A link sends them to the tool&apos;s address.</p>
    <p>Check ready-made software for your trade first. For training schools, we compared <Link href="/blog/class-registration-software-vs-custom-booking-system">eight class registration tools</Link>.</p>

    <h2>What does a custom system change?</h2>
    <p>A Step Above Medical, a medical training business, ran its old WordPress site with an enquiry form. The team replied by email and sent each student a Stripe payment link. Certificates were made by hand.</p>
    <p>Students now choose a class and pay in full or leave a deposit through Stripe on the website. The seat is held for 30 minutes while they pay. Once the payment goes through, the student gets a confirmation email.</p>
    <p>What happens if a student pays the rest in cash on the first day? Staff look up what&apos;s still owed and record the payment against the booking. The instructor records attendance. An administrator checks that the student has paid in full, signed the paperwork and met the course requirements before approving the certificate for email delivery.</p>
    <p>Try that same booking in any tool you&apos;re considering. Can the person checking students in see what&apos;s owed? Can the person issuing certificates see who qualified? <Link href="/work/a-step-above-medical#medical-daily-workflow">See how the school handles both jobs</Link>.</p>

    <h2>What should you check before you choose?</h2>
    <ul>
      <li>Does the price go up with each staff member, location or booking?</li>
      <li>Can customers change or cancel without calling you?</li>
      <li>Does a payment company such as Stripe or Square handle the card? Your website should never store card numbers.</li>
      <li>Can you download your bookings and customer list if you leave?</li>
      <li>Can people use it with your own web address, or do they land on the tool&apos;s site?</li>
    </ul>

    <h2>What will it cost?</h2>
    <p>If you take simple appointments, start with a free tool. If you need a new website too, ours start at $1,500 and can include one of these tools. A website with its own booking, payments, automatic emails and staff portal starts at $10,000. See our <Link href="/services/training-business-websites">booking websites for training businesses</Link> and <Link href="/blog/website-monthly-running-cost">what a website costs to run</Link>, or <Link href="/contact">tell us how your bookings work</Link>.</p>
  </StackGuide>;
}
