"use client";

// 1 Jan 2027: the owner's own numbers, for a school that takes sign-ups by form or phone.
// Opens on the made-up example in the post, so the two agree. The sums live in src/lib/signup-cost.
import { useId, useState } from "react";
import { cleanNumber } from "@/lib/backend-cost/backendCost";
import { signupCost, SIGNUP_EXAMPLE, type SignupInputs } from "@/lib/signup-cost/signupCost";

const FIELDS: [keyof SignupInputs, string, string][] = [
    ["enquiries", "People who ask for a place each month", "Forms, calls and emails"],
    ["booked", "How many of them book and pay", "From those same enquiries"],
    ["price", "Course price ($)", "Your most popular course"],
    ["minutes", "Staff minutes per enquiry", "Replies, payment links, chasing"],
    ["hourly", "Staff cost per hour ($)", "Wage plus payroll costs"],
];
const n = (value: number) => value.toLocaleString("en-US", { maximumFractionDigits: 1 });
const usd = (value: number) => `$${Math.round(value).toLocaleString("en-US")}`;
const inputClass = "mt-1 block w-full rounded-lg border border-stone-500 bg-white px-3 py-2 text-charcoal focus:border-cognac focus:outline-none focus:ring-1 focus:ring-cognac";
const CELL = "border-b border-stone-200 px-4 py-2.5";

export default function SignupCostCalculator({ systemPrice }: { systemPrice: number }) {
    const uid = useId();
    const [i, setI] = useState<SignupInputs>(SIGNUP_EXAMPLE);
    const r = signupCost(i, systemPrice);
    const rows: [string, string][] = [
        ["Asked for a place and didn't book", n(r.notBooked)],
        ["The most those places could be worth a month", usd(r.ceiling)],
        ["Staff time on enquiries a month", `${n(r.hours)} hours, or ${usd(r.staffCost)}`],
        [`Extra bookings that add up to a ${usd(systemPrice)} system`, r.extraBookings === null ? "Add a course price" : n(r.extraBookings)],
    ];

    return (
        <div className="my-8 rounded-2xl border border-stone-200 bg-stone-50 p-4 font-sans sm:p-6">
            <fieldset>
                <legend className="mb-4 text-lg font-bold text-charcoal">Your school, per month</legend>
                <div className="grid gap-4 sm:grid-cols-2">
                    {FIELDS.map(([key, label, hint]) => (
                        <div key={key} className="text-sm">
                            <label htmlFor={`${uid}-${key}`} className="font-semibold text-charcoal">{label}</label>
                            <input id={`${uid}-${key}`} aria-describedby={`${uid}-${key}-hint`} type="number" inputMode="decimal" min={0} value={i[key]} onChange={(e) => setI((p) => ({ ...p, [key]: cleanNumber(e.target.value) }))} className={inputClass} />
                            <span id={`${uid}-${key}-hint`} className="mt-1 block text-xs text-stone-600">{hint}</span>
                        </div>
                    ))}
                </div>
            </fieldset>
            <div className="mt-6 overflow-x-auto rounded-xl border border-stone-300 bg-white" aria-live="polite" tabIndex={0} role="region" aria-label="What your numbers show">
                <table className="w-full border-collapse text-left text-sm">
                    <caption className="sr-only">What your numbers show</caption>
                    <tbody className="text-stone-700">
                        {rows.map(([label, value]) => <tr key={label}><th scope="row" className={`${CELL} font-medium`}>{label}</th><td className={`${CELL} text-right font-semibold tabular-nums text-charcoal`}>{value}</td></tr>)}
                    </tbody>
                </table>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-stone-600">It opens on a made-up school. Some of those people would never have booked, so the second line is a limit, not money you&apos;ve lost. The last line uses your full course price, before teaching and running costs.</p>
        </div>
    );
}
