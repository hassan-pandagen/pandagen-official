import { MIGRATION_PROJECT_DETAILS } from "@/data/migration-projects";
import { T, UI } from "../tokens";

export default function AsamFirstMonthFigures() {
  return <div style={{ fontFamily: UI }}>
    <dl className="mt-4 grid grid-cols-2 gap-x-5 gap-y-5">
      <div className="col-span-2 border-b pb-4" style={{ borderColor: T.rule }}>
        <dd className="m-0 text-[clamp(2.8rem,5vw,4.3rem)] font-semibold leading-none tracking-tight" style={{ color: T.accentText }}>7 → 37</dd>
        <dt className="mt-2 text-base font-semibold">Paid website bookings</dt>
        <p className="mt-2 text-sm leading-relaxed" style={{ color: T.body }}>20 Sep–19 Oct → 20 Oct–18 Nov 2026<br />Two equal 30-day periods</p>
      </div>
      <div><dd className="m-0 text-4xl font-semibold leading-none">170</dd><dt className="mt-2 text-sm leading-relaxed">Automated student emails</dt></div>
      <div><dd className="m-0 text-4xl font-semibold leading-none">9</dd><dt className="mt-2 text-sm leading-relaxed">Certificates issued after administrator approval</dt></div>
    </dl>
    <p className="mt-4 text-sm leading-relaxed" style={{ color: T.body }}>Emails and certificates: 20 October–18 November 2026. Bookings exclude phone and staff-added registrations.</p>
    <p className="mt-3 border-l-2 pl-3 text-sm leading-relaxed" style={{ color: T.body, borderColor: T.accentText }}>{MIGRATION_PROJECT_DETAILS.aStepAboveMedical.adBudgetNote} These figures compare the periods; they do not isolate the effect of the rebuild.</p>
  </div>;
}
