import Link from "next/link";
import StackGuide, { GuideTable, stackGuideMetadata } from "@/components/blog/StackGuide";
import { editorialCoverage } from "@/data/editorial-coverage";

const id = "when-to-rebuild-an-aging-system";
const source = editorialCoverage.find(item => item.id === "cio-grid")!;
export const metadata = stackGuideMetadata(id);

export default function Page() {
  return <StackGuide id={id}>
    <p><strong>Rebuild an old business system, or the worst part of it, when your team can&apos;t get through the day without spreadsheets and email on the side. If only one step is broken, repair it. If two good tools don&apos;t talk to each other, connect them.</strong> Follow a few real orders through your business to find out which you have.</p>
    <p>Some people call this legacy system modernization. It means fixing or replacing old business software, and it can be a small job. Replacing means moving to different software you can buy. Rebuilding means having your own version made. Replace when a ready-made product already does the job, and rebuild when none does.</p>
    <h2>What are the signs a system needs replacing?</h2>
    <p>An old system needs replacing when it costs your staff time every day or stops getting security fixes. Look for these six signs:</p>
    <ul>
      <li>Staff type the same details into two or more places.</li>
      <li>Nobody is sure which spreadsheet is the right one.</li>
      <li>Only one person knows how to fix it. Whatever you decide, <Link href="/blog/how-to-document-business-workflows">get that person to write down the steps</Link> first.</li>
      <li>The software no longer gets security updates.</li>
      <li>You can&apos;t add something simple, such as online payment.</li>
      <li>Customers call to ask about things they should be able to see.</li>
    </ul>
    <p>We&apos;d deal with missing security updates first. The others depend on how much time they cost you.</p>
    <h3>Has your software stopped getting security fixes?</h3>
    <p>Check this list against what your business runs. The dates are from each vendor&apos;s own page, read on 23 December 2026:</p>
    <GuideTable caption="When support ends for software older systems often run on" headers={["Software", "Support ends", "Can you pay for longer?"]} rows={[
      [<><a key="windows-10" href="https://learn.microsoft.com/en-us/lifecycle/products/windows-10-home-and-pro" target="_blank" rel="noopener noreferrer">Windows 10</a></>, "Ended 14 October 2025", <><a key="yes,-for-hom" href="https://www.microsoft.com/en-us/windows/extended-security-updates" target="_blank" rel="noopener noreferrer">Yes, for home users</a>, until 12 October 2027</>],
      [<><a key="microsoft-ac" href="https://learn.microsoft.com/en-us/lifecycle/products/access-2016" target="_blank" rel="noopener noreferrer">Microsoft Access 2016</a> and <a key="office-2019" href="https://learn.microsoft.com/en-us/lifecycle/products/microsoft-office-2019" target="_blank" rel="noopener noreferrer">Office 2019</a></>, "Ended 14 October 2025", "Not on the page"],
      [<><a key="quickbooks-d" href="https://quickbooks.intuit.com/learn-support/en-us/help-article/feature-preferences/quickbooks-desktop-service-discontinuation-policy/L17cXxlie_US_en_US" target="_blank" rel="noopener noreferrer">QuickBooks Desktop 2023</a></>, "Ended 31 May 2026", "No, Intuit offers an upgrade"],
      [<><a key="sql-server-2" href="https://learn.microsoft.com/en-us/lifecycle/products/sql-server-2016" target="_blank" rel="noopener noreferrer">SQL Server 2016</a></>, "Ended 14 July 2026", "Yes, extended security updates"],
      [<><a key="php-8.2" href="https://www.php.net/supported-versions.php" target="_blank" rel="noopener noreferrer">PHP 8.2</a>, which many websites run on</>, "Ends 31 December 2026", "Not on the page"],
      [<><a key="windows-serv" href="https://learn.microsoft.com/en-us/lifecycle/products/windows-server-2016" target="_blank" rel="noopener noreferrer">Windows Server 2016</a></>, "Ends 12 January 2027", "Yes, extended security updates"],
    ]} />
    <p>An ended date doesn&apos;t always mean a rebuild. Sometimes you only need to update the server or the version. Ask whoever looks after the system what it runs on.</p>
    <h2>Legacy system modernization: repair, connect or rebuild?</h2>
    <p>Repair one broken step. Connect two good tools that staff copy between. Rebuild the part where each team keeps its own list, and replace software its maker no longer updates.</p>
    <GuideTable caption="Pick the smallest fix that solves the problem" headers={["What you find", "What to do", "How to check it worked"]} rows={[
      ["One step fails, such as a form that doesn't reach the right person", "Repair it", "Send a test and see who gets it"],
      ["Two tools work well, but staff copy details between them", "Connect them", "Change a record in one and look for it in the other"],
      ["Different teams each keep their own list of customers or orders, and the lists don't match", "Rebuild that part of the work", "Have both teams finish one test order without their own lists"],
      ["The software is no longer updated", "Replace it", "Copy your records into the new system and check the totals match"],
    ]} />
    <h2>How do you decide with real numbers?</h2>
    <p>Find the average time lost per order from five recent ones, multiply it by your monthly orders and your hourly staff cost, then compare that with the price of fixing it.</p>
    <ol>
      <li>Pick the five orders. Include an easy one, one that changed after payment and one a manager had to fix.</li>
      <li>Count how often someone retyped a detail, asked for an update or corrected a mistake.</li>
      <li>Write down the minutes that took and divide by five. Multiply by the number of orders in a month and what an hour of staff time costs you.</li>
      <li>Compare that with the price of a repair and of a rebuild, including monthly costs.</li>
    </ol>
    <p>For example, 15 minutes lost on each of 200 orders is 50 hours a month. At $25 an hour, that&apos;s $1,250 a month. These are made-up numbers to show the sum. Use your own.</p>
    <h2>What does a rebuild cost?</h2>
    <p>Our websites with bookings, payments and a portal start at $10,000. A repair, a connection, a rebuild of one part, or a CRM or portal on its own can cost less. Tell us what it has to do, and we look at what you have and send a fixed price in writing. When you compare monthly costs, count hosting, updates and fixes. See <Link href="/blog/how-to-budget-for-custom-software">what to put in the budget</Link>, and <Link href="/blog/build-vs-buy-software-2026-cost-comparison">when buying a ready-made tool is cheaper</Link>.</p>
    <h2>How do you replace a system without stopping work?</h2>
    <ol>
      <li><strong>Start with one part.</strong> Choose the step that causes the most manual work.</li>
      <li><strong>Decide which records you&apos;re bringing over</strong>, such as customers, orders, notes and files. Keep a full copy of the old ones, and decide who can see it.</li>
      <li><strong>Run a small test.</strong> Show a few people how to use the new system, then let them use it on real orders while the old one keeps going.</li>
      <li><strong>Decide what problem would send you back to the old system.</strong> For example, a payment that doesn&apos;t match.</li>
      <li><strong>Switch on a quiet day, tell staff who to call if something fails, then lock the old system</strong> if you can (read-only), so staff can look things up but can&apos;t change anything.</li>
    </ol>
    <p>Keep the old system on until the test works. From your side, you need one person who knows the daily work and can make decisions.</p>
    <h2>What happened at Panda Patches?</h2>
    <p>Quotes, order updates and customer messages had moved into email and spreadsheets. Sales, artwork and production each needed the latest news, and people had to go looking for it. We started with small automations. As the work grew, we built <Link href="/work/panda-patches">a system around the way the teams already worked</Link>.</p>
    <p>My PandaCodeGen co-founder, Imran Raza Ladhani, owns Panda Patches. I shared this example with <a href={source.url}>{source.publication}</a>.</p>
    <h2>What if the old system is a WordPress site?</h2>
    <p>Check what&apos;s really wrong first. If emails go to the wrong inbox, fix that. If staff spend the day moving bookings and payments between tools, a new homepage won&apos;t fix that, so include that work in the plan. See <Link href="/services/wordpress-migration">how we plan a WordPress move</Link> or <Link href="/services/custom-engineering">our custom systems</Link>.</p>
    <h2>Not sure which one you need?</h2>
    <p><Link href="/contact">Tell us</Link> the old system&apos;s name, who uses it, what it connects to and what happened on five recent orders. We&apos;ll tell you whether to repair, connect or rebuild.</p>
  </StackGuide>;
}
