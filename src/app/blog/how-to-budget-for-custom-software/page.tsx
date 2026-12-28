import Link from "next/link";
import StackGuide, { GuideTable, stackGuideMetadata } from "@/components/blog/StackGuide";
import { editorialCoverage } from "@/data/editorial-coverage";

const id = "how-to-budget-for-custom-software";
const source = editorialCoverage.find(item => item.id === "techbullion")!;
export const metadata = stackGuideMetadata(id);

export default function Page() {
  return <StackGuide id={id}>
    <p><strong>Plan for two costs: building the software, and running it every month after that. With us, a website with bookings, payments and a portal starts at $10,000 to build, and a CRM or portal on its own is quoted from your scope. Running one costs about $45 a month for the services it uses if you look after it yourself, or from $500 a month for a care plan that includes hosting, updates and fixes.</strong> Ask every company for both numbers before you sign.</p>
    <p>The build price goes up with more screens, more connections to other software such as accounting or payments, more old records to move and more kinds of users, for example staff who see different things from customers. We write down the job with you first, then fix the price.</p>
    <h2>What should the budget include?</h2>
    <p>Budget for six things: the build, moving your old records, hosting and services, bills that grow with use, updates and fixes, and new features.</p>
    <GuideTable caption="What to put in a custom software budget" headers={["Cost", "When you pay", "What to ask"]} rows={[
      ["Building it", "Once, usually in stages", "Which screens, connections, testing and training are included?"],
      ["Copying in old records, such as spreadsheets", "Once", "Who cleans them up, and who checks nothing is missing?"],
      ["Hosting, database and email", "Every month", "What are the limits, and what does the next plan cost?"],
      ["Bills that go up with use", "Every month", "What does each payment, text, email or AI request cost?"],
      ["Updates and fixes", "Every month or when needed", "What's covered, and how fast do you reply?"],
      ["New features", "When you ask", "Will I get a written price first?"],
    ]} />
    <h2>What does custom software development cost in the first year?</h2>
    <p>As an example, a system that costs $10,000 to build comes to $16,000 in its first year with our $500 care plan, or $10,540 plus updates if you run it yourself. Our websites with bookings, payments and a portal start at $10,000, and a bigger one costs more.</p>
    <GuideTable caption="First-year example for a $10,000 build, December 2026" headers={["Cost", "With our care plan", "Running it yourself"]} rows={[
      ["Build", "$10,000", "$10,000"],
      ["Monthly cost", "$500, hosting included", "About $45 for hosting, database, email and editor"],
      ["12 months of that", "$6,000", "$540"],
      ["First year", "$16,000", "$10,540, plus the cost of someone to keep it updated and fixed"],
    ]} />
    <p>The $45 is Vercel hosting at $20 and a Supabase database at $25, with Resend email and the Sanity editor on their free plans, from the vendors&apos; price pages in December 2026. See <Link href="/blog/website-monthly-running-cost">what our usual setup costs to run</Link>. It goes up with traffic and data. Card fees, texts and AI use are extra in both columns. The two aren&apos;t equal: the care plan includes updates and fixes, and the $45 doesn&apos;t. Either way, we fix bugs in the work we delivered at no charge. What you&apos;d pay someone for is security updates, changes and new features.</p>
    <p>With us, you pay for a system in stages: 30% to start, 40% when it&apos;s ready for you to review, and 30% after it passes a live test and launches. On a project of $5,000 or more, you can instead pay 30% to start, 20% before launch and the rest in up to six monthly payments after launch. See <Link href="/pricing">our prices</Link>.</p>
    <h2>What happens when you go over a service&apos;s limit?</h2>
    <p>Some services charge you more and some stop working until next month. Ask which one you&apos;d prefer before launch. We read these pages in December 2026:</p>
    <GuideTable caption="What six common services do when you use more than your plan includes" headers={["Service", "What it charges", "Past the limit"]} rows={[
      [<><a key="supabase" href="https://supabase.com/docs/guides/platform/cost-control" target="_blank" rel="noopener noreferrer">Supabase</a> (database)</>, "Free, then from $25 a month", "On Pro, the spend cap is on by default, so the extra use stops working until next month. Turn the cap off and you pay for it"],
      [<><a key="vercel" href="https://vercel.com/docs/spend-management" target="_blank" rel="noopener noreferrer">Vercel</a> (hosting)</>, "$20 a month on Pro", "You pay for the extra. Setting a budget only warns you, unless you also tell Vercel to pause the site when you reach it"],
      [<><a key="resend" href="https://resend.com/pricing" target="_blank" rel="noopener noreferrer">Resend</a> (email)</>, "Free for 3,000 emails a month, then $20 for 50,000", "You upgrade, or turn on extra emails at $0.90 per 1,000 on Pro"],
      [<><a key="twilio" href="https://www.twilio.com/en-us/sms/pricing/us" target="_blank" rel="noopener noreferrer">Twilio</a> (texts)</>, "Under a cent ($0.0083) for each part of a US text, plus phone company fees. A long text counts as several", "No limit on the price page. Every text costs money"],
      [<><a key="stripe" href="https://stripe.com/pricing" target="_blank" rel="noopener noreferrer">Stripe</a> (card payments)</>, "2.9% + 30¢ for each US card payment", "No limit on the price page. The fee grows with sales"],
      [<><a key="claude-api" href="https://platform.claude.com/docs/en/api/rate-limits" target="_blank" rel="noopener noreferrer">Claude API</a> (an AI service your software calls)</>, "By the amount of text", "It pauses until next month at your account's spending limit. You can set a lower one"],
    ]} />
    <h2>How do you keep the cost down?</h2>
    <ol>
      <li><strong>Write down the job first.</strong> Use our <Link href="/blog/how-to-document-business-workflows">free workflow template</Link>. Clear steps make it easier for a company to give you a price.</li>
      <li><strong>Build the part that wastes the most time.</strong> Leave the rest for later.</li>
      <li><strong>Use ready-made services</strong> for card payments, email and accounting.</li>
      <li><strong>Check you need custom at all.</strong> Compare <Link href="/blog/build-vs-buy-software-2026-cost-comparison">a custom CRM with buying one</Link>.</li>
      <li><strong>Keep some money back.</strong> You&apos;ll see things you want to change once people use it.</li>
    </ol>
    <h2>Where was custom work worth paying for?</h2>
    <p>It was worth it for the one step no payment tool handled: collecting each student&apos;s details and signature when an employer pays for a group.</p>
    <p>A Step Above Medical trains medical staff. Sometimes one employer pays for six people. Stripe handles the payment, but someone still has to collect each student&apos;s details and signature. We built that step, so staff can see whose details are missing. It&apos;s a small part of the whole system.</p>
    <p>I used this project in <a href={source.url}>{source.publication}</a> when it asked how to divide a software budget. <Link href="/work/a-step-above-medical#medical-daily-workflow">See how the school uses it</Link>.</p>
    <h2>How do you budget for AI features?</h2>
    <p>AI services charge by use, so work out three months: a quiet one, a normal one and a busy one. For example, if 200 people each send three documents, that&apos;s 600 to pay for. Count repeat questions too. Count the requests, then multiply by the price the AI company lists that day. Then cap the monthly spend, and name one person who&apos;s told when you&apos;re close to it.</p>
    <p>Start with a small group for a month. Their real use will give you a better number than any estimate.</p>
    <h2>Who should own the accounts?</h2>
    <p>You should. Ask for the hosting, domain, email and payment accounts to be in your business&apos;s name, even if the builder manages them. If hosting comes with a care plan, as ours can, ask for it to be moved to your account when the plan ends. With us, the code is yours too once you&apos;ve paid in full. Then you can change company without starting again.</p>
    <p>Want a price for your own project? <Link href="/contact">Tell us what your team does by hand</Link>, which programs it uses and how many people need to log in.</p>
  </StackGuide>;
}
