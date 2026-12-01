import PortalWorkflow from "@/components/redesign/case-study/PortalWorkflow";
import AsamSearchEvidenceFigure from "@/components/redesign/case-study/AsamSearchEvidenceFigure";
import Link from "next/link";
import CalModalButton from "@/components/ui/CalModalButton";
import QuoteModalButton from "@/components/ui/QuoteModalButton";
import { CAL_BOOKING_URL } from "@/lib/booking";
import ProjectReview from "@/components/redesign/case-study/ProjectReview";
import { ArrowRight } from "lucide-react";
import PreviewShell from "@/components/redesign/PreviewShell";
import WorkCaseTitle from "@/components/redesign/case-study/WorkCaseTitle";
import WorkCaseOpening from "@/components/redesign/case-study/WorkCaseOpening";
import WorkCasePreview from "@/components/redesign/case-study/WorkCasePreview";
import WorkCaseFacts from "@/components/redesign/case-study/WorkCaseFacts";
import WorkCaseLabel from "@/components/redesign/case-study/WorkCaseLabel";
import AStepAboveMedicalWalkthrough from "@/components/redesign/case-study/AStepAboveMedicalWalkthrough";
import CaseStudyFaqs, { type CaseStudyFaq } from "@/components/redesign/case-study/CaseStudyFaqs";
import { MIGRATION_PROJECT_DETAILS } from "@/data/migration-projects";
import { CLIENT_REVIEWS } from "@/data/reviews";
import { ASAM_SEARCH_EVIDENCE } from "@/data/asam-search-evidence";
import { BODY, DISPLAY, MONO, T } from "@/components/redesign/tokens";

const details = MIGRATION_PROJECT_DETAILS.aStepAboveMedical;

// 19 Nov 2026: no multiplier at all (Lance): Dillon's four-to-five-times was an estimate and isn't approved.
// Earlier note: no multiplier of our own. Counting 3 group or private classes booked outside the old
// website, bookings rose about 3.7x, so the page quotes the owner's estimate of sales instead.
// 19 Nov 2026: wording now says an administrator approves (portal check: all 13 certificates since launch were admin-approved).
// 18 Nov 2026: certificates are approved by an admin first, then generated and emailed by the
// portal (portal database check), so the line no longer says they "send themselves".
// 2 Dec 2026, tothbot: declarative "X is a ... built for ..." opening with the first-30-day counts.
// Stack names stay out of the opening (Lance, 18 Nov); the method caveats sit in "What we measured".
const RESULT_LINE = "A Step Above Medical's new system is a custom booking website and staff portal built for a phlebotomy and IV therapy training school. In the first 30 days after launch (20 October to 18 November 2026), website bookings rose from 7 to 37, the portal sent 170 automated student emails, and 9 certificates were issued after administrator approval.";
// 19 Nov 2026: portal database, by booking date (Pacific), equal 30-day windows. Before, 20 Sep to
// 19 Oct: 7 paid bookings (7 seats) imported from the old site. After, 20 Oct to 18 Nov: 37 paid
// online bookings (41 seats; 8 were $150 deposits), excluding 5 staff-added bookings, 6 abandoned
// and 2 cancelled checkouts and 1 test. 37 / 7 = 5.3x, the conservative basis (all old-site bookings
// against online-only new ones). Emails and certificates: 20 Oct to 18 Nov. Ads: spend rose about 27% (Google Ads account, 19 Nov); earlier note said same budget
// both periods (amount not published). Revenue is deliberately not shown. Evidence and screenshots:
// C:/Projects/seo/asam-case-study-2026-11/README.md. Dillon approved the case study.
// 19 Nov 2026, Imran's Google Ads audit (second reply adds whole-US targeting, 40-mile city radius,
// exact and phrase match class keywords): the old campaigns counted a homepage view as a conversion
// (559 in the month before launch, none of them bookings); Performance Max showed 26,471 display and
// video impressions at a 1.5% click rate. Owner, 19 Nov: don't state the 4 bookings Google credits to
// ads; describe the server-side conversion from the Supabase backend instead. Don't tie the ads to the 37.
const ADS_FIX = MIGRATION_PROJECT_DETAILS.aStepAboveMedical.adsFix;
// 1 Dec 2026: the owners' 25-second video review (WhatsApp, recorded in the Bahamas). The quote is
// word for word from the recording (transcribed locally, names corrected). "Six-fold" stays in their
// words only and always sits beside the measured counts; never restate it as our claim.
// Titles: "owners" (owner, 1 Dec 2026); Dillon is "Founder" on Clutch, Jaime "Owner" in our references.
// Spelling: "Jaime", confirmed by their own signature on the 2 Dec 2026 Trustpilot review.
export const VIDEO_REVIEW = {
  src: "/work/a-step-above-medical-video-review.mp4",
  poster: "/work/a-step-above-medical-video-poster.jpg",
  captions: "/work/a-step-above-medical-video-review.vtt",
  recordedOn: "2026-12-01",
  attribution: "Jaime and Dillon Lynch, owners of A Step Above Medical",
  quote: "We just wanted to do a shout-out to PandaCodeGen for updating our website, fixing our website and making it all brand new. Because of them, our business has increased by six-fold, and now we're here in the Bahamas celebrating.",
  // Timestamps from public/work/a-step-above-medical-video-review.vtt.
  transcriptLines: [
    ["0:00", "Hi, we're Dillon and Jaime Lynch with A Step Above Medical, here at our resort in the Bahamas."],
    ["0:06", "We just wanted to do a shout-out to PandaCodeGen for updating our website, fixing our website and making it all brand new."],
    ["0:15", "Because of them, our business has increased by six-fold, and now we're here in the Bahamas celebrating."],
    ["0:20", "Thank you, PandaCodeGen. Thank you, guys. Appreciate you!"],
  ] as [string, string][],
  transcript: "Hi, we're Dillon and Jaime Lynch with A Step Above Medical, here at our resort in the Bahamas. We just wanted to do a shout-out to PandaCodeGen for updating our website, fixing our website and making it all brand new. Because of them, our business has increased by six-fold, and now we're here in the Bahamas celebrating. Thank you, PandaCodeGen. Thank you, guys. Appreciate you!",
};
const FIRST_MONTH_RESULT = `${MIGRATION_PROJECT_DETAILS.aStepAboveMedical.firstMonthResult} ${MIGRATION_PROJECT_DETAILS.aStepAboveMedical.adBudgetNote}`;
const TECH_LINE = "The website was rebuilt from WordPress with Next.js and a Sanity content editor. The team portal runs on Supabase, on the client's own account.";
// 18 Nov 2026: Lance asked for "Projects like this start from $X". The pricing page has no starting
// figure for a website + operations system ("no starting figure until Imran sets one", 14 Nov), so
// this stays empty, and hidden, until the owners set one.
const PRICE_SIGNAL: string = "";
const TRUSTPILOT_REVIEW = CLIENT_REVIEWS.find(r => r.id === "a-step-above-medical-trustpilot")!;

// Shared with the page's FAQ schema. Every answer is in the initial HTML.
export const aStepAboveMedicalFaqs: CaseStudyFaq[] = [
  { question: "Did search visibility increase after the relaunch?", answer: ASAM_SEARCH_EVIDENCE.summary },
  // 2 Dec 2026, tothbot: "Is it live?" removed (the status box says so). Three buyer questions in its
  // place; every fact is on this page (ADS_FIX, PortalWorkflow, first-month counts, Clutch review).
  { question: "Should a training school use booking software or a custom system?", answer: "A training school should use ready-made booking software if it runs a few classes a month and the tool already takes payment and sends reminders. A training school should choose a custom system when it needs bookings, group registrations, attendance, certificates, accounting sync and ad tracking in one workflow. A Step Above Medical moved from an enquiry form and hand-sent Stripe payment links to a custom system, and Dillon Lynch's Clutch review reports more than 100 scheduled classes managed in it." },
  { question: "How do you track Google Ads on bookings instead of page views?", answer: "You track Google Ads on bookings by sending each paid registration to Google Ads from the server. A Step Above Medical's old campaigns counted only homepage views as conversions: 559 in the month before launch, none of them bookings. The Supabase backend that runs the bookings now reports each paid registration, so tracking doesn't depend on the visitor's browser, and refunds adjust the conversions automatically." },
  { question: "Can a booking system issue certificates automatically?", answer: "A booking system can issue certificates automatically once staff record attendance and an administrator approves the student's completion. A Step Above Medical's portal then emails each certificate from a PDF template. In the first 30 days on the new system, 9 certificates went out this way." },
  // 2 Dec 2026, tothbot: "What can the team manage?" merged into this answer (they overlapped).
  { question: "What did you build for A Step Above Medical?", answer: "We built A Step Above Medical a Next.js course website with a Sanity content editor, replacing its WordPress site, and a separate Supabase operations portal. The website shows courses, locations and upcoming classes. In the portal, the team manages class schedules, student records, instructor assignments, attendance, payments and certificates, with email, account-management and activity-log sections." },
  { question: "Can the team update courses and locations themselves?", answer: "Yes. The team updates courses and locations in the Sanity editor, which has separate entries for each with descriptions, durations, photographs and location availability. New features or changes to how the website works are scoped separately." },
  { question: "Can staff export the portal's records?", answer: "Yes. Staff export the portal's records as CSV files for students, classes, registrations, attendance, payments, certificates and accepted terms, and the files open in spreadsheet tools. Each download is recorded in the activity log. Uploaded documents are stored separately." },
  // 21 Oct 2026: from the owner's answers, relayed by Hassan. She approved naming the business
  // and the phone-number detail.
  { question: "What did the new system replace?", answer: "The new system replaced a manual booking process on the old WordPress site: an enquiry form, a Stripe payment link emailed by hand, and certificates made by hand. Students now book and pay by Stripe directly, get automatic emails with fees, dates and venue, and give a phone number when they register. It also replaced The Events Calendar and its Pro add-on, Event Tickets, Ninja Forms, WP Mail Logging, Divi and Code Snippets." },
  // 5 Nov 2026: TechBullion article (company-facts GOVERNANCE "Press"). 2 Dec: reworded as a buyer question.
  { question: "How do you keep the budget focused on a custom website and portal?", answer: "A custom build keeps its budget focused by running supporting services on free plans where possible. Before building the A Step Above Medical system, we checked which services the project already had or could run on free plans, such as Supabase storage, the Sanity editor and Resend for emails, so the budget went into the custom website and portal. Hassan Jamal used this project as his example in a TechBullion article published on 5 November 2026.", link: { href: "https://techbullion.com/16-keys-to-successful-resource-allocation-in-software-projects/", text: "Read \"16 Keys to Successful Resource Allocation in Software Projects\" on TechBullion" } },
];

// 21 Oct 2026: what the old WordPress site did and what the new system does, from the owner's
// answers and the plugin list on the old site. Disable Comments is left out: nothing replaced it.
const BEFORE_AFTER: [string, string, string][] = [
  ["Booking and payment", "An enquiry form. The team replied by email with a Stripe payment link.", "Students book a class and pay by Stripe directly on the website."],
  ["Messages to students", "Nothing automatic.", "Automatic emails, including reminders of fees, dates and venue."],
  ["Certificates", "Made by hand.", "Issued from the portal, using a PDF certificate template we designed."],
  ["Student contact details", "Email addresses only. The site never collected phone numbers.", "Registration collects a phone number. For students imported from the old site, the team collects it in class."],
  ["Class schedule", "The Events Calendar and Events Calendar Pro, with Event Tickets.", "Class schedule, enrolment and payments in the portal; course and location pages edited in Sanity."],
  ["Forms", "Ninja Forms.", "Booking and contact forms built into the website."],
  ["Email records", "WP Mail Logging.", "Email and activity-log sections in the portal."],
  ["Page design and custom code", "Divi page builder and the Code Snippets plugin.", "A custom Next.js website, with every code change recorded in GitHub."],
];

export function AStepAboveMedicalStatusPreview({ faqs = aStepAboveMedicalFaqs }: { faqs?: CaseStudyFaq[] }) {
  return (
    <PreviewShell condensed footerLinksOnly>
      <WorkCaseOpening>
        <p className="mb-6 text-[12px] uppercase tracking-[0.12em]" style={{ fontFamily: MONO, color: T.quiet }}>
          <Link href="/work" style={{ color: T.quiet }}>Work</Link> / A Step Above Medical / {details.status}
        </p>
        <WorkCaseTitle>A Step Above Medical</WorkCaseTitle>
        <p className="mt-3 text-sm" style={{ color: T.body }}>Case study updated <time dateTime={details.contentUpdatedOn}>December 1, 2026</time></p>
        <p className="mt-3 max-w-[42rem]" style={{ fontFamily: BODY, fontWeight: 700, color: T.ink, fontSize: "1.4rem", lineHeight: 1.3 }}>
          A complete training management system for a phlebotomy and IV therapy school.
        </p>
        {/* 18 Nov 2026, Lance: Meta ad traffic lands here, so the opening states the result for a
            business owner. The technology line moved to the bottom of the page. */}
        <p className="mt-6 max-w-[44rem] text-[17px] leading-[1.65]" style={{ color: T.body }}>{RESULT_LINE}</p>
        {/* 1 Dec 2026, Imran: owners' video review near the top, quote under it, measured result beside it. */}
        <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:items-start">
          <figure className="m-0">
            <video
              controls
              playsInline
              preload="none"
              poster={VIDEO_REVIEW.poster}
              width={1024}
              height={576}
              className="h-auto w-full border"
              style={{ borderColor: T.rule }}
              aria-label={`Video review from ${VIDEO_REVIEW.attribution}`}
            >
              <source src={VIDEO_REVIEW.src} type="video/mp4" />
              <track kind="captions" src={VIDEO_REVIEW.captions} srcLang="en" label="English" default />
            </video>
            <figcaption className="mt-3">
              <blockquote className="m-0 text-[17px] leading-[1.5]" style={{ color: T.ink }}>&ldquo;{VIDEO_REVIEW.quote}&rdquo;</blockquote>
              <p className="mt-2 text-[14px]" style={{ color: T.body }}>{VIDEO_REVIEW.attribution}, video review, <time dateTime={VIDEO_REVIEW.recordedOn}>December 1, 2026</time></p>
              <details className="mt-3 text-[14px]" style={{ color: T.body }}>
                <summary className="cursor-pointer font-semibold" style={{ color: T.accentText }}>Read the video transcript (0:25)</summary>
                <ol className="mt-2 list-none space-y-1 p-0 leading-[1.6]">
                  {VIDEO_REVIEW.transcriptLines.map(([at, line]) => <li key={at}><span className="mr-2" style={{ fontFamily: MONO, color: T.quiet }}>{at}</span>{line}</li>)}
                </ol>
              </details>
            </figcaption>
          </figure>
          <div>
            <p className="text-[12px] uppercase tracking-[0.12em]" style={{ fontFamily: MONO, color: T.quiet }}>What we measured</p>
            <p className="mt-3 border-l-2 pl-4 text-[16px] leading-[1.6]" style={{ color: T.ink, borderColor: T.accentText }}>{FIRST_MONTH_RESULT}</p>
            <div className="mt-6 flex flex-col items-start gap-3">
              <CalModalButton fallbackHref={CAL_BOOKING_URL} className="cta-solid inline-flex items-center justify-center bg-[#1C1917] px-6 py-3.5 text-[15px] font-medium text-white">Book a 15-minute workflow call</CalModalButton>
              <a href="#a-step-above-medical-walkthrough" className="text-[14px] font-semibold underline underline-offset-4" style={{ color: T.accentText }}>See how it works ↓</a>
            </div>
          </div>
        </div>
        {PRICE_SIGNAL && <p className="mt-3 text-[14px]" style={{ color: T.body }}><Link href="/pricing" className="underline underline-offset-4">{PRICE_SIGNAL}</Link></p>}
        <WorkCasePreview src="/work/a-step-above-medical-preview-homepage.png" alt="New A Step Above Medical course website with location navigation and an upcoming IV therapy class" width={1912} height={914} caption="Live client project" />
        <div className="mt-8 [&>section]:mt-0 [&>section]:p-6">
          <ProjectReview project="a-step-above-medical" inset />
        </div>
        {/* 2 Dec 2026: the owners' Trustpilot review, under the Clutch one. */}
        <figure className="mt-6 border-l-4 pl-5 md:pl-8" style={{ borderColor: T.accentText }}>
          <blockquote className="m-0 max-w-[44rem] text-[19px] leading-relaxed" style={{ fontFamily: BODY, color: T.ink }}>&ldquo;{TRUSTPILOT_REVIEW.quote}&rdquo;</blockquote>
          <figcaption className="mt-3 text-[15px]" style={{ color: T.body }}>
            <span className="font-semibold">{TRUSTPILOT_REVIEW.name}</span>,{" "}
            <a href={TRUSTPILOT_REVIEW.href} className="underline underline-offset-4" style={{ color: T.accentText }}>{TRUSTPILOT_REVIEW.platform}, {TRUSTPILOT_REVIEW.date}</a>
          </figcaption>
        </figure>
        <WorkCaseFacts items={[
          { label: "Status", value: details.status },
          { label: "Owner confirmation", value: <>{details.progress}, as of <time dateTime={details.confirmedOn}>October 20, 2026</time>.</> },
        ]} />
      </WorkCaseOpening>
      {/* 1 Dec 2026, tothbot review: a plain definition and a buyer checklist. Every item is something
          this system does (PortalWorkflow, ADS_FIX, the CSV FAQ), written as general advice. */}
      <section aria-labelledby="asam-what-is" className="px-6 py-10 md:px-10 md:py-16">
        <div className="mx-auto max-w-[1100px]">
          <h2 id="asam-what-is" style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: "clamp(1.8rem, 3.2vw, 2.5rem)", lineHeight: 1.05, color: T.ink }}>What is a medical training management system?</h2>
          <p className="mt-4 max-w-[44rem] text-[16px] leading-[1.65]" style={{ color: T.body }}>A medical training management system is booking and administration software for a school that teaches clinical skills classes, such as phlebotomy or IV therapy. It handles class registration, card payment, student emails, attendance and certificates in one place, so staff stop sending payment links and making certificates by hand.</p>
          <h3 className="mt-8 text-[20px] font-semibold" style={{ color: T.ink }}>What to look for in one</h3>
          <ul className="mt-4 max-w-[44rem] list-disc space-y-2 pl-5 text-[16px] leading-[1.6]" style={{ color: T.body }}>
            <li>Online booking with card payment, where an unpaid checkout only holds a seat for a short time.</li>
            <li>Confirmation, reminder and class-detail emails that send without staff.</li>
            <li>Group bookings that still keep a record and signed terms for each attendee.</li>
            <li>Attendance linked to certificates, with a staff check before a certificate is issued.</li>
            <li>Payments matched to students and synced to your accounting software, with refunds and transfers kept in the records.</li>
            <li>Paid bookings reported to your ad platforms from the server, so ads are judged on bookings, not page views.</li>
            <li>Course, location and class pages your staff can edit without a developer.</li>
            <li>Spreadsheet exports of students, payments, attendance and certificates.</li>
          </ul>
          <p className="mt-4 max-w-[44rem] text-[16px] leading-[1.65]" style={{ color: T.body }}>The A Step Above Medical system does each of these, and each one appears in the table, workflow and screens below.</p>
          {/* 2 Dec 2026, tothbot: "best for" and "not ideal for", together under the checklist. */}
          <h3 className="mt-8 text-[20px] font-semibold" style={{ color: T.ink }}>Who a custom training management system is for</h3>
          <p className="mt-4 max-w-[44rem] text-[16px] leading-[1.65]" style={{ color: T.body }}>A custom training management system suits a school that runs many scheduled classes across several locations and still handles bookings, payments, reminders or certificates by hand. It suits teams that want one portal for schedules, attendance, payments and certificates, and a website they can edit without a developer.</p>
          <h3 className="mt-8 text-[20px] font-semibold" style={{ color: T.ink }}>Who it isn&apos;t for</h3>
          <p className="mt-4 max-w-[44rem] text-[16px] leading-[1.65]" style={{ color: T.body }}>A custom system isn&apos;t the right fit for a school that runs a few classes a month and already has a ready-made tool taking payment and sending reminders. It also isn&apos;t the template for a clinic that needs patient records or clinical workflows: those need a separate privacy and compliance assessment before we agree a build.</p>
        </div>
      </section>
      {/* 18 Nov 2026, Lance: the before-and-after table sat directly under the client quote. 2 Dec 2026, owner
          (tothbot): the definition and checklist now come first, then this table. */}
      <section aria-labelledby="asam-before-after" className="px-6 py-10 md:px-10 md:py-16">
        <div className="mx-auto max-w-[1100px]">
          <WorkCaseLabel className="mb-3">Before and after</WorkCaseLabel>
          <h2 id="asam-before-after" style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: "clamp(1.8rem, 3.2vw, 2.5rem)", lineHeight: 1.05, color: T.ink }}>What the new system replaced</h2>
          <p className="mt-4 max-w-[44rem] text-[16px] leading-[1.65]" style={{ color: T.body }}>
            The new system replaced an enquiry form, hand-sent Stripe payment links and hand-made certificates on A Step Above Medical's old WordPress site. The owner confirmed each row below on 21 October 2026.
          </p>
          <div className="mt-6 overflow-x-auto border" style={{ borderColor: T.rule }} tabIndex={0} role="region" aria-label="Before and after table">
            <table className="w-full min-w-[640px] border-collapse text-left text-[15px]">
              <thead style={{ backgroundColor: T.paperHi }}>
                <tr style={{ color: T.ink }}>
                  <th scope="col" className="p-4 font-semibold">Job</th>
                  <th scope="col" className="p-4 font-semibold">Old WordPress site</th>
                  <th scope="col" className="p-4 font-semibold">New system</th>
                </tr>
              </thead>
              <tbody>
                {BEFORE_AFTER.map(([job, before, after]) => (
                  <tr key={job} className="border-t align-top" style={{ borderColor: T.rule }}>
                    <th scope="row" className="p-4 font-semibold" style={{ color: T.ink }}>{job}</th>
                    <td className="p-4 leading-relaxed" style={{ color: T.body }}>{before}</td>
                    <td className="p-4 leading-relaxed" style={{ color: T.ink }}>{after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* 19 Nov 2026: from Imran's audit of their Google Ads account. Only confirmed points; the ad
              amounts aren't published, and Google's old conversion counts are never used. */}
          <h3 className="mt-10 text-[20px] font-semibold" style={{ color: T.ink }}>Fixing the ads</h3>
          {/* 2 Dec 2026, tothbot: one idea per paragraph (old conversion, old targeting, new campaigns, server tracking). */}
          {ADS_FIX.split(/ (?=Their Performance Max|We replaced them|Each paid registration)/).map(part => <p key={part.slice(0, 24)} className="mt-3 max-w-[44rem] text-[16px] leading-[1.65]" style={{ color: T.body }}>{part}</p>)}
          {/* 18 Nov 2026, dev handoff Part B: link into the class registration guide. */}
          <p className="mt-5 text-[15px]" style={{ color: T.body }}>Weighing software against a custom build? <Link href="/blog/class-registration-software-vs-custom-booking-system" className="font-semibold underline underline-offset-4" style={{ color: T.accentText }}>Class registration software or a custom booking system</Link></p>
        </div>
      </section>
      {/* Keep the workflow and detailed proof together before the mid-page booking CTA. */}
      <PortalWorkflow project="medical" />
      <AStepAboveMedicalWalkthrough />
      <section id="search-visibility" aria-labelledby="asam-search-title" className="px-6 py-10 md:px-10 md:py-16" style={{ backgroundColor: T.paperHi }}>
        <div className="mx-auto max-w-[1100px]">
          <WorkCaseLabel className="mb-3">After launch / Search visibility</WorkCaseLabel>
          <h2 id="asam-search-title" style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: "clamp(1.8rem, 3.2vw, 2.5rem)", lineHeight: 1.1, color: T.ink }}>More visibility in generative AI search after relaunch.</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed" style={{ color: T.body }}>{ASAM_SEARCH_EVIDENCE.pageSummary}</p>
          <dl className="mt-6 grid gap-6 sm:grid-cols-2">
            {ASAM_SEARCH_EVIDENCE.aiSamples.map(sample => <div key={sample.date} className="border-t pt-4" style={{ borderColor: T.rule }}>
              <dt className="text-sm" style={{ color: T.body }}>Generative AI impressions / <time dateTime={sample.date}>{sample.label}</time></dt>
              <dd className="mt-2 text-4xl font-semibold" style={{ color: T.accentText }}>{sample.impressions}</dd>
            </div>)}
          </dl>
          <AsamSearchEvidenceFigure />
          <p className="mt-6 max-w-3xl text-base leading-relaxed" style={{ color: T.body }}>{ASAM_SEARCH_EVIDENCE.webSummary}</p>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed" style={{ color: T.quiet }}>{ASAM_SEARCH_EVIDENCE.pageNote}</p>
          <Link href="/blog/ai-search-visibility-tracking#measure-ai-search-visibility" className="mt-5 inline-block font-semibold underline underline-offset-4" style={{ color: T.accentText }}>How to measure visibility, visits and enquiries separately</Link>
        </div>
      </section>
      {/* Invite the visitor to plan a project after the workflow, screens and search evidence. */}
      <section aria-labelledby="asam-workflow-call" className="px-6 py-10 md:px-10 md:py-14" style={{ backgroundColor: T.dark, color: T.onDark }}>
        <div className="mx-auto max-w-[1100px]">
          <h2 id="asam-workflow-call" style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: "clamp(1.6rem, 2.8vw, 2.2rem)", lineHeight: 1.1 }}>Still managing registrations, reminders and certificates by hand?</h2>
          <p className="mt-4 max-w-[40rem] text-[16px] leading-[1.6]" style={{ color: T.onDarkQuiet }}>Show us how your training business works today. In a 15-minute call, we&apos;ll identify the steps worth connecting and whether a custom build makes sense.</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <CalModalButton fallbackHref={CAL_BOOKING_URL} className="cta-solid inline-flex items-center justify-center bg-[#EBE9E4] px-6 py-3.5 text-[15px] font-medium text-[#1C1917]">Plan a similar system for your business</CalModalButton>
            <QuoteModalButton cta="asam_workflow_process" location="a-step-above-medical" className="inline-flex items-center justify-center border border-[#EBE9E4] px-6 py-3.5 text-[15px] font-medium text-[#EBE9E4]">Send us your current process</QuoteModalButton>
          </div>
        </div>
      </section>
      <CaseStudyFaqs faqs={faqs} />
      <section className="px-6 py-10 md:px-10 md:py-20" style={{ backgroundColor: T.dark, color: T.onDark }}>
        <div className="mx-auto max-w-[1100px]">
          <h2 style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: "clamp(2rem, 3.6vw, 2.8rem)", lineHeight: 1.05 }}>A better website. Less work behind it.</h2>
          <p className="mt-4 max-w-[38rem] text-[16px] leading-[1.6]" style={{ color: T.onDarkQuiet }}>Tell us what visitors need to find and what your team currently manages by hand. We can scope the website, a custom portal, or an improvement to your existing system.</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <CalModalButton fallbackHref={CAL_BOOKING_URL} className="cta-solid inline-flex items-center justify-center bg-[#EBE9E4] px-6 py-3.5 text-[15px] font-medium text-[#1C1917]">Book a 15-minute workflow call</CalModalButton>
            <QuoteModalButton cta="asam_closing_requirements" location="a-step-above-medical" className="inline-flex items-center px-2 py-3.5 text-[15px] underline underline-offset-4">Send us your requirements</QuoteModalButton>
            <Link href="/services/wordpress-migration" className="inline-flex items-center gap-2 text-[15px] underline underline-offset-4">WordPress website migration <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
      <section aria-labelledby="asam-built-with" className="px-6 pt-10 md:px-10 md:pt-14">
        <div className="mx-auto max-w-[1100px] border-t pt-6" style={{ borderColor: T.rule }}>
          <WorkCaseLabel className="mb-3">How it&apos;s built</WorkCaseLabel>
          <h2 id="asam-built-with" className="sr-only">How the system is built</h2>
          <p className="max-w-[44rem] text-[15px] leading-[1.65]" style={{ color: T.body }}>{TECH_LINE} <a href={details.websiteUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4" style={{ color: T.accentText }}>Visit the live website ↗</a></p>
        </div>
      </section>
      {/* 18 Nov 2026, Lance: ad visitors are training businesses, so the practices section is last. */}
      <section aria-labelledby="asam-similar-systems" className="px-6 py-10 md:px-10 md:py-16">
        <div className="mx-auto max-w-[1100px]">
          <WorkCaseLabel className="mb-3">For your business</WorkCaseLabel>
          <h2 id="asam-similar-systems" style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: "clamp(1.8rem, 3.2vw, 2.5rem)", lineHeight: 1.05, color: T.ink }}>Could a similar system work for your practice?</h2>
          <p className="mt-4 max-w-[44rem] text-[16px] leading-[1.65]" style={{ color: T.body }}>
            We can build websites and booking and administration systems for med spas, aesthetic and skin clinics, independent medical centres, dental practices, physiotherapy clinics and optometry practices. Depending on your workflow, the scope can include service pages your team can edit, appointment requests or bookings, payments, reminders and a staff portal, with connections to the tools you already use.
          </p>
          <p className="mt-4 max-w-[44rem] text-[16px] leading-[1.65]" style={{ color: T.body }}>
            A Step Above Medical demonstrates our work for a training provider. For a practice, we scope the records, staff permissions, integrations and privacy requirements around its own services and country. Patient records and clinical workflows require a separate assessment before we agree the build.
          </p>
          <Link href="/services/medical-website-design" className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold underline underline-offset-4" style={{ color: T.accentText }}>Explore websites and systems for your practice <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </section>
    </PreviewShell>
  );
}
