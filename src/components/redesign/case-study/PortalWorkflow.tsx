import { BODY, DISPLAY, T } from "@/components/redesign/tokens";

// Live workflows supplied by Hassan, including the ASAM portal walkthrough. No outcome metrics inferred.
const workflows = {
  patches: {
    intro: "Our founder-affiliated Panda Patches store connects orders, customer approvals and production in one operations portal.",
    steps: ["Order", "Mockup", "Approval and payment", "Production", "Delivery"],
    items: [
      ["Orders reach the right team", "New orders arrive in one place and are routed to the appropriate team. Rush orders have their own board, with ship-by deadlines calculated in working days."],
      ["Mockups have a follow-up clock", "Each new order starts a 24-business-hour mockup timer. Overdue mockups are flagged, with unresolved alerts escalating to the team lead and then management. Uploading a mockup triggers a customer approval email."],
      ["Payments connect to production", "Staff create Square card or PayPal payment links in one click. Invoices are generated from the order, deposit payments notify the responsible person, and paid orders move to production."],
      ["Conversations stay with the order", "Each order has tasks and chat. Teammate mentions trigger phone or laptop push notifications, overdue tasks are flagged, and each person sees their tasks and chats in urgency order."],
      ["Shipping updates stay connected", "The floor board shows each job's production status. Courier tracking is pulled into the order so customers receive shipping updates without staff retyping them."],
      ["Resellers place their own orders", "Reseller partners use a separate ordering portal connected to the same pricing engine as the public website."],
    ],
  },
  medical: {
    intro: "Staff open the 'Needs attention' list to see which payments are unfinished, which group members still need to register and which certificates failed to reach students.",
    steps: ["Booking", "Registration", "Class preparation", "Attendance", "Certificate"],
    items: [
      // 19 Nov 2026: confirmed from the live portal (seats_taken, prevent_overbooking,
      // set_registration_hold, expire_registration_holds every minute): paid bookings take a seat
      // within capacity; an unpaid checkout holds it for 30 minutes. No class has filled yet, so
      // don't claim an overbooking was prevented.
      ["Who gets the last seat?", "Checkout holds a seat for 30 minutes. Payment confirms the place. If checkout expires, the seat opens up again and the next person on the waitlist has a limited time to claim it."],
      ["One payment, separate registrations", "An employer can pay for a group. Each attendee gets a link to enter their own details and sign the terms. Staff can see which version each person signed."],
      ["Getting ready for class", "A booking alerts the owner and sends the student a confirmation. The portal holds the class details email until staff confirm the instructor, start time, venue and required documents."],
      ["When a class moves", "If staff cancel or reschedule a class, they can record each student's choice and move them to another date. The portal checks transfer deadlines, previous transfers and any difference in tuition."],
      ["One record per student", "Each student's page brings together bookings, payments, emails, signed documents and certificates. If a student calls about a previous class, staff can check the history and add a note while they talk."],
      ["From attendance to a certificate", "Instructors see their own rosters and record attendance and late arrivals each day. Once staff confirm attendance, full payment, paperwork and course requirements, an administrator approves the numbered PDF certificate for email delivery."],
      ["Deposits and final payments", "Students can pay in full or leave a deposit online. Staff use the outstanding balances report to collect the rest on day one and record cash or card payments against the booking. Payments and refunds sync to QuickBooks every 30 minutes."],
      ["What counts as a sale", "The website reports paid bookings to Google Ads. If a booking is refunded or cancelled, the system adjusts the conversion so the ad report reflects the change."],
    ],
  },
};

export default function PortalWorkflow({ project }: { project: keyof typeof workflows }) {
  const workflow = workflows[project];
  const id = `${project}-daily-workflow`;
  return (
    <section aria-labelledby={id} className="px-6 py-10 md:px-10 md:py-16" style={{ backgroundColor: T.paperHi }}>
      <div className="mx-auto max-w-[1100px]">
        <h2 id={id} style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: "clamp(1.8rem, 3.2vw, 2.5rem)", lineHeight: 1.1, color: T.ink }}>How it works day to day</h2>
        <p className="mt-4 max-w-[48rem] text-base leading-relaxed" style={{ color: T.body }}>{workflow.intro}</p>
        <ol aria-label="Workflow stages" className="my-8 grid gap-3 sm:grid-cols-5">
          {workflow.steps.map((step, index) => <li key={step} className="border-l-2 pl-3 text-sm font-semibold" style={{ borderColor: T.accentText, color: T.ink }}><span className="block text-xs mb-1" style={{ color: T.quiet }}>0{index + 1}</span>{step}</li>)}
        </ol>
        <dl className="grid gap-x-10 md:grid-cols-2" style={{ fontFamily: BODY }}>
          {workflow.items.map(([title, body]) => <div key={title} className="border-t py-5" style={{ borderColor: T.rule }}><dt className="font-semibold" style={{ color: T.ink }}>{title}</dt><dd className="mt-2 text-base leading-relaxed" style={{ color: T.body }}>{body}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}
