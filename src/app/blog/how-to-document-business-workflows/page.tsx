import Link from "next/link";
import StackGuide, { GuideTable, stackGuideMetadata } from "@/components/blog/StackGuide";
import { editorialCoverage } from "@/data/editorial-coverage";

const id = "how-to-document-business-workflows";
const source = editorialCoverage.find(item => item.id === "tech-magazine")!;
export const metadata = stackGuideMetadata(id);

export default function Page() {
  return <StackGuide id={id}>
    <p><strong>To document a workflow, watch the person who does the job and write down six things for each step.</strong> Those are what starts it, what they need, who does it, who gets it next, what can go wrong and who decides, and how you know it worked. Then ask someone who doesn&apos;t do the job to follow your notes.</p>
    <p>This is called workflow documentation, or business process documentation. It&apos;s a written record of how a job gets done, so nobody has to ask the one person who knows.</p>
    <p>Do this before you buy software or automate anything. A new system built on unclear steps can repeat the same mistakes, only faster.</p>
    <p><a href="/resources/workflow-documentation-template.xlsx" download><strong>Download the free template (Excel)</strong></a>. It has a blank note, a filled-in example, a log for problems and a test sheet. A workflow note shows the order of the steps and who does each one. An SOP (standard operating procedure) explains how to do one of those steps, so start with the workflow note, and write an SOP only for steps where people make mistakes.</p>
    <h2>How do you document a workflow, step by step?</h2>
    <ol>
      <li><strong>Pick one job.</strong> Choose one that causes delays or mistakes, such as taking an order.</li>
      <li><strong>Follow a real example.</strong> Watch the person do a real order, or have them walk you through last week&apos;s with the actual files open. People can forget steps when they describe a job from memory.</li>
      <li><strong>Write one row per step.</strong> Use the template below. You don&apos;t need a flowchart, but draw one if it helps people see the order.</li>
      <li><strong>Ask about the bad days.</strong> What happens when a file is missing, a customer changes their mind or someone is off sick?</li>
      <li><strong>Test it.</strong> Give the note to someone who wasn&apos;t there. Fix whatever they get stuck on.</li>
      <li><strong>Name an owner.</strong> One person updates the note when the job changes and writes the date and what changed. Also name who covers for them.</li>
    </ol>
    <h2>What does the template look like?</h2>
    <p>The template asks the same six questions for each step. This example is a made-up custom order:</p>
    <GuideTable caption="Workflow template with one filled-in step" headers={["Question", "Example answer"]} rows={[
      ["What starts it?", "The customer approves the artwork"],
      ["What do they need?", "The approved file, order number, size and quantity"],
      ["Who does it?", "The sales agent"],
      ["Who gets it next?", "Production"],
      ["What can go wrong, and who decides?", "The customer changes something. The sales agent gets it in writing and sends a new preview of the design"],
      ["How do you know it worked?", "The approved file is attached to the order"],
    ]} />
    <p>Keep the note where everyone can read it, and don&apos;t put passwords in it. Mark anything you haven&apos;t checked as a guess. If two people describe a step differently, show them the same order and agree what should happen.</p>
    <h2>What did we learn doing this ourselves?</h2>
    <p>At Panda Patches, each group of people knew only its own part of the order. I led the work on a system that replaced the spreadsheets there, and spoke with sales agents, production staff and the people who prepare the artwork. Once we saw the steps side by side, we could decide what information has to travel with the order and when the next person should be told.</p>
    <p>My PandaCodeGen co-founder, Imran Raza Ladhani, owns Panda Patches. I also described this work in <a href={source.url}>{source.publication}</a>. <Link href="/work/panda-patches">See the Panda Patches project</Link>.</p>
    <h2>How do you record problems?</h2>
    <p>Keep a simple log. Each time something goes off the normal path, write what went wrong, what you decided and who owns that decision. These examples show the format. Your own team should agree the answers.</p>
    <GuideTable caption="Problem log, made-up example" headers={["What went wrong", "What you decided", "Who decides"]} rows={[
      ["The approved file is missing", "Stop, and have someone check it before making anything", "The person who confirms artwork"],
      ["The file arrives late", "Say whether the job waits or moves down the list", "The production lead"],
      ["The customer changes a confirmed order", "Send the job back for review and confirm the change in writing", "The sales agent on the order"],
    ]} />
    <h2>Is the workflow ready to automate?</h2>
    <p>Test it with one ordinary job and two where something goes wrong. It&apos;s ready when your staff can answer yes to all of these each time:</p>
    <ul>
      <li>Can you say what starts each step?</li>
      <li>Do you know what information it needs?</li>
      <li>Do you know who owns it?</li>
      <li>Do you know what happens next?</li>
      <li>Do you know what to do when it goes wrong?</li>
      <li>Did every message reach the right person?</li>
      <li>Could you correct a mistake?</li>
    </ul>
    <p>One no means the note needs more work. If your real customer details are private, use invented ones.</p>
    <p>The same note is a good starting point for an AI assistant&apos;s instructions. For each step, mark whether a person must approve it, so it&apos;s clear what the assistant may do alone. Refunds, prices and anything sent to a customer are good places to keep a person.</p>
    <h2>What should you automate first?</h2>
    <p>Start with a step that happens often, follows the same rules every time and rarely has odd cases. We&apos;d start with confirmation emails, reminders or copying an order from one place to another. Leave steps where someone has to decide, such as pricing an unusual job, with a person.</p>
    <p>If your current tools can&apos;t follow the steps you&apos;ve written down, see <Link href="/blog/when-to-rebuild-an-aging-system">when to rebuild an old system</Link>. We build <Link href="/services/custom-engineering">websites and systems with staff or customer logins</Link>, and your finished notes are what we&apos;d quote from. A website with bookings, payments and a portal starts at $10,000, and a CRM or portal on its own gets its own price. To plan the money side, see <Link href="/blog/how-to-budget-for-custom-software">how to budget for custom software</Link>. They&apos;ll help any other developer quote too. <Link href="/contact">Send them to us</Link> if you&apos;d like a second look.</p>
  </StackGuide>;
}
