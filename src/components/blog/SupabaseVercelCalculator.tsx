"use client";

// Supabase + Vercel bill calculator (22 Dec 2026). Prices live in src/lib/backend-cost, which is
// tested against spec-facts.json. Opens on the post's growing-app example so the two agree.
import { useId, useState } from "react";
import { bill, cleanNumber, EXAMPLE, RATES, type Compute, type Inputs } from "@/lib/backend-cost/backendCost";

type NumberKey = Exclude<keyof Inputs, "compute">;
const FIELDS: [NumberKey, string, string][] = [
    ["users", "Monthly users who log in", "Pro includes 100,000"],
    ["databaseGb", "Database size (GB)", "Pro includes 8 GB"],
    ["filesGb", "Files stored (GB)", "Pro includes 100 GB"],
    ["transferGb", "Data transfer, uncached (GB)", "Pro includes 250 GB"],
    ["cachedGb", "Data transfer, cached (GB)", "Pro includes another 250 GB"],
    ["projects", "Supabase projects", "Extra ones are priced on the $10 Micro server"],
    ["developers", "People who deploy code", "Vercel Pro includes one"],
    ["requestsM", "Vercel requests (millions)", "Pro includes 1 million"],
];
const money = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const inputClass = "mt-1 block w-full rounded-lg border border-stone-400 bg-white px-3 py-2 text-charcoal focus:border-cognac focus:outline-none focus:ring-2 focus:ring-cognac/30";
const CELL = "border-b border-stone-200 px-4 py-2.5";

export default function SupabaseVercelCalculator() {
    const uid = useId();
    const [i, setI] = useState<Inputs>(EXAMPLE);
    const b = bill(i);
    const rows = [
        ...b.supabase.map(([label, n]) => [`Supabase: ${label}`, n] as [string, number]),
        ...b.vercel.map(([label, n]) => [`Vercel: ${label}`, n] as [string, number]),
    ].filter(([, n]) => n > 0);

    return (
        <div className="my-8 rounded-2xl border border-stone-200 bg-stone-50 p-4 font-sans sm:p-6">
            <fieldset>
                <legend className="mb-4 text-lg font-bold text-charcoal">Your app, per month</legend>
                <div className="grid gap-4 sm:grid-cols-2">
                    {FIELDS.map(([key, label, hint]) => (
                        <div key={key} className="text-sm">
                            <label htmlFor={`${uid}-${key}`} className="font-semibold text-charcoal">{label}</label>
                            <input id={`${uid}-${key}`} aria-describedby={`${uid}-${key}-hint`} type="number" inputMode="decimal" min={0} value={i[key]} onChange={(e) => setI((p) => ({ ...p, [key]: cleanNumber(e.target.value) }))} className={inputClass} />
                            <span id={`${uid}-${key}-hint`} className="mt-1 block text-xs text-stone-600">{hint}</span>
                        </div>
                    ))}
                    <div className="text-sm sm:col-span-2">
                        <label htmlFor={`${uid}-compute`} className="font-semibold text-charcoal">Supabase server size</label>
                        <select id={`${uid}-compute`} value={i.compute} onChange={(e) => setI((p) => ({ ...p, compute: e.target.value as Compute }))} className={inputClass}>
                            {Object.entries(RATES.compute).map(([name, price]) => <option key={name} value={name}>{name}, ${price} a month</option>)}
                        </select>
                    </div>
                </div>
            </fieldset>
            <div className="mt-6 overflow-x-auto rounded-xl border border-stone-300 bg-white" aria-live="polite" tabIndex={0} role="region" aria-label="Your estimated bill">
                <table className="w-full border-collapse text-left text-sm">
                    <caption className="sr-only">Your estimated monthly bill</caption>
                    <tbody className="text-stone-700">
                        {rows.map(([label, n]) => <tr key={label}><th scope="row" className={`${CELL} font-medium`}>{label}</th><td className={`${CELL} text-right tabular-nums`}>{money(n)}</td></tr>)}
                        <tr className="bg-cognac/10 font-bold text-charcoal"><th scope="row" className={CELL}>Estimated total a month</th><td className={`${CELL} text-right tabular-nums`}>{money(b.total)}</td></tr>
                    </tbody>
                </table>
            </div>
            {b.overTiers && <p className="mt-3 text-sm font-semibold text-amber-800">Above 150 million requests, Vercel moves you to on-demand rates, so expect more than this.</p>}
            <p className="mt-4 text-xs leading-relaxed text-stone-600">US list prices before tax. Not counted: Vercel functions, image resizing and builds beyond the $20 credit, point-in-time recovery, custom domains and other add-ons.</p>
        </div>
    );
}
