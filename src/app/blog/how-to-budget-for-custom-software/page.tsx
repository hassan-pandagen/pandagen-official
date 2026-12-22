import Link from "next/link";
import StackGuide, { GuideTable, stackGuideMetadata } from "@/components/blog/StackGuide";
import { editorialCoverage } from "@/data/editorial-coverage";

const id = "how-to-budget-for-custom-software";
const source = editorialCoverage.find(item => item.id === "techbullion")!;
export const metadata = stackGuideMetadata(id);

export default function Page() {
  return <StackGuide id={id}>
    <p><strong>Plan for two costs: building the software, and running it every month after that. Our own systems start at $10,000 to build. Running one costs anything from the price of its hosting and email to a care plan from $500 a month.</strong> Ask every company for both numbers before you sign.</p>
    <p>The price goes up with more screens, more connections to other software, more kinds of users and more old records to move.</p>
    <h2>What should the budget include?</h2>
    <GuideTable caption="What to put in a custom software budget" headers={["Cost", "When you pay", "What to ask"]} rows={[
      ["Building it", "Once, usually in stages", "Which screens, connections, testing and training are included?"],
      ["Copying your old records into it", "Once", "Who cleans it up, and who checks nothing is missing?"],
      ["Hosting and services", "Every month", "What are the limits, and what does the next plan cost?"],
      ["Bills that go up with use", "Every month", "What does each payment, text, email or AI request cost?"],
      ["Updates and fixes", "Every month or when needed", "What's covered, and how fast do you reply?"],
      ["New features", "When you ask", "Will I get a written price first?"],
    ]} />
    <h2>What does custom software development cost in the first year?</h2>
    <p>This is the smallest system we build, at our published starting prices. A bigger one costs more.</p>
    <GuideTable caption="First-year example at our starting prices, December 2026" headers={["Cost", "With our care plan", "Running it yourself"]} rows={[
      ["Build", "$10,000", "$10,000"],
      ["Monthly cost", "$500, hosting included", "About $45 for hosting, database, email and editor"],
      ["12 months of that", "$6,000", "$540"],
      ["First year", "$16,000", "$10,540, plus whoever does your updates and fixes"],
    ]} />
    <p>The $45 comes from <Link href="/blog/website-monthly-running-cost">what our usual setup costs to run</Link>, and it goes up with traffic and data. Card fees, texts and AI use are extra in both columns. The two aren&apos;t equal: the care plan includes updates and fixes, and the $45 doesn&apos;t.</p>
    <p>We split a system like this into 30% to start, 40% when the system is ready for you to review, and 30% after it passes a live test and launches. See <Link href="/pricing">our prices</Link>.</p>
    <h2>How do you keep the cost down?</h2>
    <ol>
      <li><strong>Write down the job first.</strong> Use our <Link href="/blog/how-to-document-business-workflows">free workflow template</Link>. Clear steps get you a clearer quote.</li>
      <li><strong>Build the part that wastes the most time.</strong> Leave the rest for later.</li>
      <li><strong>Use ready-made services</strong> for card payments, email and accounting.</li>
      <li><strong>Check you need custom at all.</strong> Compare <Link href="/blog/build-vs-buy-software-2026-cost-comparison">a custom CRM with buying one</Link>.</li>
      <li><strong>Keep some money back.</strong> You&apos;ll see things you want to change once people use it.</li>
    </ol>
    <h2>Where was custom work worth paying for?</h2>
    <p>A Step Above Medical trains medical staff. Sometimes one employer pays for six people. Stripe handles the payment, but someone still has to collect each student&apos;s details and signature. We built that step, so staff can see whose details are missing. It&apos;s a small part of the system that no payment tool would have handled for them.</p>
    <p>I used this project in <a href={source.url}>{source.publication}</a> when it asked how to divide a software budget. <Link href="/work/a-step-above-medical#medical-daily-workflow">See how the school uses it</Link>.</p>
    <h2>How do you budget for AI features?</h2>
    <p>AI services charge by use, so work out three months: a quiet one, a normal one and a busy one. For example, if 200 people each send three documents, that&apos;s 600 to pay for. Count repeat questions too. Then cap the monthly spend, and name one person who&apos;s told when you&apos;re close to it.</p>
    <p>Start with a small group for a month. Their real use will give you a better number than any estimate.</p>
    <h2>Who should own the accounts?</h2>
    <p>You should. Ask for the hosting, domain, email and payment accounts to be in your business&apos;s name, even if the builder manages them. Then you can change company without starting again. If you&apos;d like a price for your own project, <Link href="/contact">tell us what your team does by hand</Link>.</p>
  </StackGuide>;
}
