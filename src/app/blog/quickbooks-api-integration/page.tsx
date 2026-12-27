import Link from "next/link";
import StackGuide, { GuideTable, stackGuideMetadata } from "@/components/blog/StackGuide";
import { amount, asOf, spec } from "@/data/spec-facts";
import { COMMERCIAL, SUPPORT_CALENDAR_DAYS, startingPrice } from "@/data/company-facts";
import { datasetFolderUrl } from "@/data/datasets";

// 27 Dec 2026, owner's go ("go hard on ASAM like"): the QuickBooks piece of the priorities plan.
// Every vendor figure is read from spec-facts.json (intuit-*, zapier-*, synder-*), all checked on
// 27 Dec 2026 on the vendor's own page. How our sync behaves was read from its source code the
// same day (one way, every 30 minutes, 30 payments a run at most, request ids, start date).
// No QuickBooks logo, and nothing about QuickBooks Desktop beyond the link to its own docs.
// Seller prices and build times: docs/research/datasets/quickbooks-integration-prices-2026-12. Never name a seller.
const id = "quickbooks-api-integration";
export const metadata = stackGuideMetadata(id);

const n = (value: number) => value.toLocaleString("en-US");
const million = (value: number) => `${value} million`;

// What our own sync can use in a full month: one read per payment, one per run for payment types.
const RUNS_A_DAY = 48;
const PAYMENTS_A_RUN = 30;
const readsAMonth = (PAYMENTS_A_RUN + 1) * RUNS_A_DAY * 31;

export default function Page() {
  const src = (href: string, label: string) => <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>;
  const fact = (factId: string, label: string) => src(spec(factId).source, label);
  const checked = asOf("intuit-api-builder");
  const free = amount("intuit-api-builder", "credits");
  const share = Math.round((readsAMonth / free) * 100);
  const usd = (factId: string, key: string) => `$${n(amount(factId, key))}`;
  const usd2 = (factId: string, key: string) => `$${amount(factId, key).toFixed(2)}`;
  const systemPrice = COMMERCIAL.find(f => f.label === "Website + operations system")!.value.match(/From (\$[\d,]+)/)![1];
  const connectionPrice = startingPrice("QuickBooks connection"); // owner, 28 Dec 2026

  return <StackGuide id={id}>
    <section data-speakable="true" className="my-10 rounded-2xl border border-cognac/20 bg-cognac/5 p-7">
      <h2 className="mb-4 text-2xl font-bold text-charcoal">Short answer</h2>
      <p>The QuickBooks Online API, which lets other software read and write your books, is free for most small businesses. Intuit, which makes QuickBooks, gives every app up to {n(free)} calls a month that read data, and it doesn&apos;t count most calls that create or update a record.</p>
      <p>What you pay for is the person who builds the connection. We read the websites of 96 companies that sell one, and 21 publish a starting price. The middle one is $3,000, or $2,250 without the five that are estimates in a cost guide. Ours starts at {connectionPrice}, to send one system&apos;s payments and refunds into QuickBooks Online.</p>
      <p>If all you want is Stripe sales in your books, use Intuit&apos;s Stripe Connector first. It&apos;s free to QuickBooks customers at the moment. Pay for a custom connection when your books need something Stripe doesn&apos;t hold, such as cash paid at the door, or the class or job each payment was for.</p>
      <p>We built one for <Link href="/work/a-step-above-medical">A Step Above Medical</Link>, a training school, and it sends payments and refunds to QuickBooks every 30 minutes. Below is how it works, and the problems we planned for.</p>
    </section>
    <p>Prices and limits come from each company&apos;s own pages, read in {checked}. What our sync does comes from its code, read the same month. This is about QuickBooks Online. {src("https://developer.intuit.com/app/developer/qbdesktop/docs/get-started", "QuickBooks Desktop")} has a separate API.</p>

    <h2 id="do-you-need-one">Do you need a custom QuickBooks integration?</h2>
    <p>Often you don&apos;t. If Stripe already holds every detail your bookkeeper wants on a sale, Intuit&apos;s free connector should do. To check, ask them to write down one sale exactly as they&apos;d like to see it in QuickBooks.</p>
    <GuideTable caption={`Four ways to get sales into QuickBooks Online, prices read in ${checked}`} headers={["Option", "Good for", "Price", "Where it stops"]} rows={[
      [fact("intuit-stripe-connector", "Stripe Connector by QuickBooks"), "Stripe sales, refunds, payouts and fees", "Free to QuickBooks customers at the moment", "It reads Stripe, so cash and your own booking details stay out"],
      [fact("zapier-professional-price", "Zapier Professional"), "Passing a record from one app it supports to another", `${usd("zapier-professional-price", "yearly")} a month billed yearly, or ${usd("zapier-professional-price", "monthly")} monthly`, "750 tasks a month; the free plan has 100"],
      [fact("synder-basic-price", "Synder Basic"), "Online shops that sell in more than one place", `${usd("synder-basic-price", "yearly")} a month billed yearly, or ${usd("synder-basic-price", "monthly")} monthly`, "500 sales a month"],
      ["Custom connection", "Your own booking system, portal or CRM, with rules your bookkeeper sets", "Intuit's access is free; the build is quoted", "Someone has to look after it"],
    ]} />
    <p>If the note mentions a class date, a job number, a location or a person who isn&apos;t the cardholder, that detail has to come from your own system. That&apos;s when a custom connection starts to make sense. It can start from a booking system, a portal, a CRM or an online shop, as long as that system can share its payments with other software.</p>
    <p>Whichever you pick, use one for each source of sales. Two connections reading the same payments can book every sale twice.</p>

    <h2 id="cost-of-the-api">Is the QuickBooks API free?</h2>
    <p>Yes, for most small businesses. Every app starts on Intuit&apos;s Builder level. It has no monthly fee and includes {n(free)} calls a month that read your data, which Intuit names CorePlus calls. Calls that create or update a record are mostly Core calls, and those are {fact("intuit-api-core-calls", "unmetered and free")}. Past {n(free)}, Intuit blocks the extra calls. It doesn&apos;t bill you for them.</p>
    <GuideTable caption={`What Intuit charges for the QuickBooks Online API, US rates, ${asOf("intuit-api-paid-levels")}`} headers={["Level", "Monthly fee", "CorePlus calls included", "Extra calls, per 1,000"]} rows={[
      ["Builder", "$0", n(free), "Blocked"],
      ["Silver", usd("intuit-api-paid-levels", "silver"), million(1), usd2("intuit-api-extra-calls", "silver")],
      ["Gold", usd("intuit-api-paid-levels", "gold"), million(10), usd2("intuit-api-extra-calls", "gold")],
      ["Platinum", usd("intuit-api-paid-levels", "platinum"), million(75), usd2("intuit-api-extra-calls", "platinum")],
    ]} />
    <p>Within Silver and Gold, extra calls get cheaper the more you use. The full list is on {fact("intuit-api-paid-levels", "Intuit's price page")}. {fact("intuit-api-private-apps", "The same levels apply")} to a private connection that never appears in Intuit&apos;s app store.</p>
    <h3>How many calls does a small business use?</h3>
    <p>The sync we built for A Step Above Medical uses at most about {share}% of the free allowance, by our count. It runs {RUNS_A_DAY} times a day and sends up to {PAYMENTS_A_RUN} payments each time. A payment needs one read at most, to find the customer or the first receipt, and each run needs one more to look up the payment types. That&apos;s {PAYMENTS_A_RUN + 1} reads a run, so {n(readsAMonth)} in a 31-day month if every run were full.</p>
    <h3>Is there a speed limit?</h3>
    <p>Yes. Intuit allows {n(amount("intuit-api-rate-limit", "minute"))} requests a minute for one QuickBooks company, and {amount("intuit-api-rate-limit", "second")} a second for each app connected to it. Above that it {fact("intuit-api-rate-limit", "returns a too-many-requests error (429)")} and asks the app to wait 60 seconds. Our sync stops when it sees that error and carries on at the next run.</p>

    <h2 id="how-it-works">How does a QuickBooks integration work?</h2>
    <p>A QuickBooks integration takes each payment in your own system and writes the record a bookkeeper would otherwise type. At A Step Above Medical, students pay a deposit or the full fee online, and some pay the balance in person by card or cash. The next 30-minute run sends all of it to QuickBooks Online.</p>
    <GuideTable caption="What the A Step Above Medical booking system sends to QuickBooks" headers={["In the booking system", "In QuickBooks"]} rows={[
      ["A student pays, online or in person", "A sales receipt under the item for that course"],
      ["It's the student's first payment", "A new customer, unless one with that email is already there"],
      ["The payment is refunded", "A refund receipt for the same amount"],
      ["Staff void a payment entered by mistake", "The sales receipt is voided"],
      ["A payment is refunded or voided before it was sent", "Nothing, because there's nothing to undo"],
    ]} />
    <p>Each receipt names the course, the city, the class dates and how it was paid, so the bookkeeper can see what a sale was for without opening the booking system.</p>
    <p>The sync only goes one way. The booking system holds the master record, and nothing changed in QuickBooks can alter a student&apos;s booking or balance.</p>

    <h2 id="what-goes-wrong">What can go wrong with a QuickBooks sync?</h2>
    <p>We planned for five problems: duplicate sales, customers who share a name, refunds with no sale, old payments sent again and a login that expires. Ask whoever builds yours how it handles each one.</p>
    <GuideTable caption="Five sync problems and how ours handles them" headers={["Problem", "How it happens", "What our sync does"]} rows={[
      ["A sale appears twice", "A run stops halfway and starts again", <>Every payment carries {fact("intuit-api-request-id", "its own request ID")}. When Intuit sees the same ID again it returns the first result and creates nothing new. Developers call this idempotency</>],
      ["Two customers share a name", <>QuickBooks {src("https://developer.intuit.com/app/developer/qbo/docs/develop/troubleshooting/error-codes", "rejects a name")} it already has</>, "It looks for the customer by email first. If the name is taken, it adds the email to it"],
      ["A refund has no sale behind it", "The refund came before the sale was sent", "It sends neither one"],
      ["Old payments are sent again", "Someone already typed them in by hand", "It starts from a date you choose, and staff can mark a payment as already recorded elsewhere"],
      ["The connection stops and nobody notices", <>{fact("intuit-token-life", "Intuit's login")} lapses after 100 days without a renewal, or when someone disconnects it</>, "The staff portal shows a notice. Unsent payments wait, then go across once someone reconnects"],
    ]} />

    <h2 id="decide-first">What should you decide before anyone builds it?</h2>
    <p>Decide what each sale becomes, where it goes, how part payments appear, who records card fees, which system is right, when it starts and who hears about problems. Go through the seven questions with your bookkeeper. The answers go in the quote, and changing them later means changing the build.</p>
    <ol>
      <li><strong>What does each sale become?</strong> Intuit&apos;s own advice is {src("https://quickbooks.intuit.com/learn-support/en-us/help-article/manage-customers/difference-invoice-sales-receipt/L6PMpw6hG_US_en_US", "a sales receipt when you're paid on the spot and an invoice when the customer pays later")}.</li>
      <li><strong>Where does it go?</strong> Each service needs a product or service item in QuickBooks, tied to the right income account.</li>
      <li><strong>How do part payments appear?</strong> A deposit and a later balance can be two receipts, or one invoice paid in two parts. Ours writes a receipt for each payment. If you give discounts or charge sales tax, get the rule for those in the quote too.</li>
      <li><strong>Who records the card fees?</strong> It can be the sync, the Stripe Connector or your bookkeeper at month end. Stripe {fact("stripe-payout-batches", "pays you out in batches")}, so one deposit at the bank can cover many sales.</li>
      <li><strong>Which system is right when the two disagree?</strong></li>
      <li><strong>What&apos;s the start date?</strong> Pick one after the last payment someone entered by hand.</li>
      <li><strong>Who gets told when it stops,</strong> and who can reconnect it?</li>
    </ol>

    <h2 id="cost-to-build">How much does a QuickBooks integration cost to build?</h2>
    <p>The middle published starting price is $3,000. On 27 December 2026 we read the websites of 96 companies that sell QuickBooks connections, and 75 of them don&apos;t publish a starting price for one. The 21 that do run from $350, to set up a ready-made connector, to $50,000 for an app built from scratch.</p>
    <GuideTable caption="Starting prices for a QuickBooks connection, 21 sellers, read on 27 December 2026" headers={["Starting price", "Sellers", "What it usually covers"]} rows={[
      ["Under $1,000", "2", "Setting up a ready-made connector"],
      ["$1,000 to $2,500", "7", "One connection or one workflow"],
      ["$3,000 to $5,000", "9", "A connector set up with your rules, or a basic custom sync"],
      ["$6,500 to $8,000", "2", "One custom connection"],
      ["$50,000", "1", "An app built from scratch, by the seller's own estimate"],
    ]} />
    <p>These are starting prices, not quotes. Five of the 21 are estimates in a seller&apos;s cost guide, including the $50,000. Without those five, the middle is $2,250 and the highest is $8,000.</p>
    <p>Six of the 21 also price syncing both ways, and that costs two to three times as much as one way. Our sync for A Step Above Medical only goes one way. Thirteen say how long the work takes: from four working days to 12 weeks, and nine of them say four weeks or less.</p>
    <p>We found the sellers through 32 US Google searches, such as &ldquo;quickbooks integration services pricing&rdquo;, and left ourselves out. {src(datasetFolderUrl("quickbooks-integration-prices-2026-12"), "The prices and the full list of searches")} are on GitHub, without company names.</p>
    <h3>What does it cost with us?</h3>
    <p>From {connectionPrice}, to send payments and refunds from one system you already use into QuickBooks Online. If one receipt for each payment and each refund is all your books need, that&apos;s your starting price. Both sellers under $1,000 in the table only set up a ready-made connector. Ours is built for your system, and it&apos;s low because it leaves out invoices, discounts, sales tax and syncing both ways. Those cost more. You get {SUPPORT_CALENDAR_DAYS.starter} calendar days of free support after it goes live.</p>
    <p>How your system shares its payments, how many ways you take money and how much has already been typed in by hand can move the price too. We check all of that for free, then give you a fixed price in writing. If you&apos;re buying a new website with bookings, payments and a portal, QuickBooks sync is included when you need it, and those start at {systemPrice}.</p>
    <p>Intuit&apos;s access costs nothing at the volumes above. The sync has to run somewhere, though. If your system can&apos;t run it, you also need a hosting account, such as {fact("vercel-pro-price", "Vercel Pro")} at {spec("vercel-pro-price").value}. The other running cost is attention: someone has to notice a failed payment, reconnect a lapsed login and update the sync when you add a service. Agree who does that before launch.</p>
    <p>Before you pay anyone, us included, try the free connector on a month of sales. If your bookkeeper stops retyping, you&apos;re done. Thinking about a whole new system? <Link href="/blog/build-vs-buy-software-2026-cost-comparison">Compare building one with renting one</Link> first.</p>

    <h2 id="chatgpt-and-claude">Can ChatGPT or Claude do this instead?</h2>
    <p>No, they do a different job. If you use QuickBooks Online in the US, you can connect {fact("intuit-chatgpt-connection", "ChatGPT")} or {fact("intuit-claude-connection", "Claude")} to your books, then ask about your finances, run a report or prepare an invoice by chatting. By default, Claude asks for your approval before it changes or sends anything. With either one, check what you&apos;ve allowed it to change.</p>
    <p>That helps when you have a question. A sync runs without being asked: ours checks every 30 minutes and sends any new payment, with the class and the city on the receipt. Intuit also has {fact("intuit-mcp-beta", "a beta tool, called an MCP server")}, that lets AI tools you choose work with your QuickBooks data. We checked all three on Intuit&apos;s own pages in {asOf("intuit-claude-connection")}.</p>

    <h2 id="how-to-connect">How do you connect to the QuickBooks API?</h2>
    <p>You create an app in an Intuit developer account, test it on a practice company, get Intuit&apos;s live keys and sign in to connect your real one. Your developer does most of it, but the accounts should be yours.</p>
    <ol>
      <li>Open the Intuit developer account in your business&apos;s name, so the connection stays yours if you change developers.</li>
      <li>Create an app in it. Intuit gives you {fact("intuit-api-keys", "a client ID and a client secret")}, which together do the job of an API key.</li>
      <li>Build and test against a sandbox, which is a practice company. {fact("intuit-api-builder", "Intuit doesn't count sandbox calls")}.</li>
      <li>Ask for the live keys. Intuit says {fact("intuit-api-go-live", "the app details take about 30 minutes")}, and you&apos;ll need links to your terms and privacy policy. Then you answer a questionnaire, and the live keys appear once Intuit approves it.</li>
      <li>Sign in on Intuit&apos;s own page, through a standard called OAuth 2.0, and choose your company. Whoever built the app never sees your password. The {src("https://developer.intuit.com/app/developer/qbo/docs/learn/scopes", "accounting permission")} covers your accounting data as a whole, though, so connect only apps you trust. You can {fact("intuit-disconnect-app", "disconnect one yourself")} in QuickBooks, under Integrations.</li>
      <li>Store the login securely. The software renews it by itself, and it lapses after {fact("intuit-token-life", "100 days without a renewal")}. Ours is stored encrypted.</li>
      <li>Switch it on from your start date, then check the first week&apos;s receipts against your payments one by one.</li>
    </ol>

    <h2 id="next-step">Is your team still typing payments into QuickBooks?</h2>
    <p>Send us one example sale and your bookkeeper&apos;s note of how it should look. We&apos;ll tell you in writing whether the free connector is enough or something needs building. <Link href="/contact">Ask for the free written check</Link>, or read about our <Link href="/services/training-business-websites">booking systems for training schools</Link> and <Link href="/services/custom-engineering">custom CRM and software work</Link>. If you&apos;re still choosing booking software, <Link href="/blog/class-registration-software-vs-custom-booking-system">our comparison of eight class registration tools</Link> shows which ones list a QuickBooks sync. If you don&apos;t take bookings online yet, start with <Link href="/blog/online-booking-small-business-website">adding online booking to your website</Link>.</p>
  </StackGuide>;
}
