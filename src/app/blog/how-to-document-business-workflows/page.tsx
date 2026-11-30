import Link from "next/link";
import StackGuide, { GuideTable, stackGuideMetadata } from "@/components/blog/StackGuide";
import { editorialCoverage } from "@/data/editorial-coverage";

const id = "how-to-document-business-workflows";
const source = editorialCoverage.find(item => item.id === "tech-magazine")!;
export const metadata = stackGuideMetadata(id);

export default function Page() {
  return <StackGuide id={id}>
    <p><strong>Start with somebody doing a real job.</strong> Ask them to walk you through a recent order, show where they got the details and explain what had to happen before they could hand it to the next person. Do this with each team that touches the order, including the person who gets the call when things go wrong.</p>
    <p>What you write down is a workflow note, a simple standard operating procedure (SOP). Do it before you automate anything: software built on a process nobody has written down copies its gaps.</p>
    <h2>How do you document a workflow in four steps?</h2>
    <ol>
      <li>Sit with the people doing the work while they handle a real job.</li>
      <li>Write down each handoff, who owns it, and what happens when something goes wrong.</li>
      <li>Test the note with a normal case and a failure case.</li>
      <li>Ask someone who missed the meetings to do one task using only the note.</li>
    </ol>
    <h2>What did we learn by sitting down with the team?</h2>
    <p>At Panda Patches, I led the engineering work on a system that replaced spreadsheet processes. I spoke with sales agents, production staff and the people who digitize artwork and create mockups. Each group knew a part of the order journey. Seeing those steps together helped us decide what information to carry through the order and when to tell the next person it was ready.</p>
    <p>Panda Patches is owned by my PandaCodeGen co-founder, Imran Raza Ladhani. I described this part of the work in <a href={source.url}>{source.publication}</a> when it asked how teams prevent critical knowledge gaps. <Link href="/work/panda-patches">See the founder-affiliated Panda Patches project</Link>.</p>
    <h2>What should go in a workflow note or SOP?</h2>
    <p>A workflow note or SOP should record five things for each step: what starts it, the information needed, who owns it and what happens next, what happens when it goes wrong, and how you&apos;ll know it worked. A simple process map or flowchart of the handoffs helps, but the written note comes first.</p>
    <GuideTable caption="A sample workflow note for an artwork handoff" headers={["Record", "Example to test"]} rows={[
      ["Starting event", "Customer confirms the artwork and order details."],
      ["Information needed", "The approved file, order reference and any special instructions."],
      ["Owner and next step", "Production receives the job and confirms it can begin."],
      ["Exception", "If the file is missing or a change comes in, send the job back for review with a clear owner."],
      ["Evidence it worked", "Staff can tell which file was approved and see the current status."],
    ]} />
    <p>Keep the first note short enough for someone to correct on a call. Give it an owner who can update it when the real process changes. Mark which facts came from the order and which were guessed. Where two teams describe the same step differently, show them the same case and agree what should happen.</p>
    <h2>Is there a template I can fill in?</h2>
    <p>Yes. Copy the five rows below into a shared document or spreadsheet, one note per step, and fill in the last column with the team that does the work. Keep the example column as a prompt, then delete it once your own answers are in. One step per note keeps each one short enough to test.</p>
    <GuideTable caption="Workflow note template: one step per note" headers={["Record", "What to write", "Your answer"]} rows={[
      ["Starting event", "What happens that starts this step?", ""],
      ["Information needed", "What must the person have before they can begin?", ""],
      ["Owner and next step", "Who does this, and who gets it next?", ""],
      ["Exception", "What goes wrong here, and who decides what happens then?", ""],
      ["Evidence it worked", "How can anyone see the step was done correctly?", ""],
    ]} />
    <h2>How do you record exceptions?</h2>
    <p>Record each exception as a row in an exception log: what went wrong, what was decided and who owns it. The log below uses the three artwork exceptions named on this page. The decisions shown are illustrations of the format, not Panda Patches&apos; actual rules, so write down what your own team agrees.</p>
    <GuideTable caption="Exception log, illustrative example" headers={["Exception", "Decision to record", "Owner to name"]} rows={[
      ["The approved file is missing", "Send the job back for review before production starts", "The person who confirms artwork"],
      ["The file arrives late", "Record whether the job waits or moves down the queue", "The production lead"],
      ["The customer changes a confirmed order", "Send the job back for review and confirm the change in writing", "The sales agent on the order"],
    ]} />
    <h2>How do you check the workflow before making it live?</h2>
    <p>Run three cases through the workflow before it goes live:</p>
    <ul>
      <li>Pick a standard case and two exceptions, such as a file arriving late or a customer changing a confirmed order.</li>
      <li>Have each team run the case and say what they expected to happen next.</li>
      <li>Check who can update a status.</li>
      <li>Check that each message reaches the person it&apos;s meant for.</li>
      <li>Check how someone fixes a mistake.</li>
    </ul>
    <h2>Is the workflow ready to automate?</h2>
    <p>A workflow is ready to automate when staff can answer yes to all five questions below, for both a normal case and a failure case. One no means the note needs more work first. Automating a step nobody can explain copies its gaps into the new system, and they are harder to fix there.</p>
    <ul>
      <li>Can staff name what starts the step?</li>
      <li>Can they name the information it needs?</li>
      <li>Can they name who owns it?</li>
      <li>Can they name what happens next?</li>
      <li>Can they explain what happens when it goes wrong?</li>
    </ul>
    <p>Use sample records for the walkthrough if the real ones contain private information. If the workflow is too tangled to test this way, it may need a <Link href="/services/custom-engineering">custom portal or system</Link> instead of more spreadsheets.</p>
    <p>At handover, ask somebody who missed the meeting to do one task using the guide. If they have to call the developer, record where they got stuck and update the guide or the screen. A short, tested handoff gives new staff a place to start.</p>
    <p>For the question of when the current tools are worth replacing, <Link href="/blog/when-to-rebuild-an-aging-system">read the rebuild decision guide</Link>. If you&apos;d like help mapping your workflows before an automation project, <Link href="/contact">get in touch</Link>.</p>
  </StackGuide>;
}
