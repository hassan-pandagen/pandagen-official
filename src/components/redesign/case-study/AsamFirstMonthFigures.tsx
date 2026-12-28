import { MIGRATION_PROJECT_DETAILS } from "@/data/migration-projects";
import { UI } from "../tokens";

export default function AsamFirstMonthFigures() {
  return <div style={{ fontFamily: UI }}>
    <dl className="mt-4 grid grid-cols-2 gap-x-5 gap-y-5">
      <div className="col-span-2 border-b pb-4" style={{ borderColor: "color-mix(in oklch, currentColor 25%, transparent)" }}>
        <dd className="m-0 text-[clamp(2.8rem,5vw,4.3rem)] font-semibold leading-none tracking-tight">7 <span aria-hidden="true">→ </span><span className="sr-only">to </span>37</dd>
        <dt className="mt-2 text-base font-semibold">Paid website bookings</dt>
        <dd className="m-0 mt-2 text-sm leading-relaxed">20 Sep to 19 Oct <span aria-hidden="true">→ </span><span className="sr-only">and then </span>20 Oct to 18 Nov 2026<br />Two equal 30-day periods</dd>
      </div>
      <div><dd className="m-0 text-4xl font-semibold leading-none">170</dd><dt className="mt-2 text-sm leading-relaxed">Automated student emails</dt></div>
      <div><dd className="m-0 text-4xl font-semibold leading-none">9</dd><dt className="mt-2 text-sm leading-relaxed">Certificates issued after administrator approval</dt></div>
    </dl>
    <p className="mt-4 text-sm leading-relaxed">Emails and certificates: 20 October to 18 November 2026. Bookings exclude phone and staff-added registrations.</p>
    <p className="mt-3 border-l-2 pl-3 text-sm leading-relaxed" style={{ borderColor: "currentColor" }}>{MIGRATION_PROJECT_DETAILS.aStepAboveMedical.adBudgetNote} These figures compare the periods; they do not isolate the effect of the rebuild.</p>
  </div>;
}
