"use client";

// Webflow annual budget calculator (5 Dec 2026). Webflow prices come from
// src/data/webflow-pricing.json through src/lib/webflow-cost, the same engine that prints the
// post's worked budget, so the calculator opens on that example and the two agree.
import { useId, useMemo, useState, type ReactNode } from "react";
import data from "@/data/webflow-pricing.json";
import { budget, cleanNumber, EXAMPLE, money, type Billing, type Inputs, type Pricing } from "@/lib/webflow-cost/webflowCost";

const PRICING = data as unknown as Pricing;
const CHECKED = new Date(`${PRICING.checked}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const fieldClass = "mt-1 block w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-charcoal focus:border-cognac focus:outline-none focus:ring-2 focus:ring-cognac/30";
const buttonClass = "rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-charcoal transition-transform duration-150 ease-out hover:border-cognac/50 active:scale-[.97] motion-reduce:transition-none";
// Ledger cells drawn as a sheet: grid lines between cells, figures right-aligned.
const HEAD = "border-b border-stone-300 px-4 py-3";
const CELL = "border-b border-r border-stone-200 px-4 py-3";
const LAST = "border-b border-stone-200 px-4 py-3 text-right tabular-nums";
const KIND_LABEL = { webflow: "Webflow price", assumed: "Your figure", time: "Your figure" } as const;

export default function WebflowCostCalculator() {
    const uid = useId();
    const [i, setI] = useState<Inputs>(EXAMPLE);
    const b = useMemo(() => budget(PRICING, i), [i]);
    const set = <K extends keyof Inputs>(key: K, value: Inputs[K]) => setI((prev) => ({ ...prev, [key]: value }));
    const num = (key: keyof Inputs) => (e: React.ChangeEvent<HTMLInputElement>) => set(key, cleanNumber(e.target.value) as never);
    const site = PRICING.sitePlans.find((p) => p.id === i.sitePlan);
    const bundled = !i.store && (site?.includesWorkspace || site?.quote);
    const cyc = (p: { yearly: number; monthly: number }) => (i.billing === "yearly" ? p.yearly : p.monthly);

    const field = (key: keyof Inputs, label: string, hint: string, opts: { step?: string; max?: number } = {}) => (
        <div className="text-sm">
            <label htmlFor={`${uid}-${key}`} className="font-semibold text-charcoal">{label}</label>
            <input
                id={`${uid}-${key}`} type="number" inputMode="decimal" min={0} max={opts.max} step={opts.step ?? "1"}
                value={i[key] as number} onChange={num(key)} aria-describedby={`${uid}-${key}-hint`} className={fieldClass}
            />
            <span id={`${uid}-${key}-hint`} className="mt-1 block text-xs text-stone-500">{hint}</span>
        </div>
    );
    const select = (key: keyof Inputs, label: string, options: [string | number, string][], hint?: string, numeric = false) => (
        <div className="text-sm">
            <label htmlFor={`${uid}-${key}`} className="font-semibold text-charcoal">{label}</label>
            <select
                id={`${uid}-${key}`} value={String(i[key])} aria-describedby={hint ? `${uid}-${key}-hint` : undefined}
                onChange={(e) => set(key, (numeric ? Number(e.target.value) : e.target.value) as never)} className={fieldClass}
            >
                {options.map(([v, text]) => <option key={String(v)} value={String(v)}>{text}</option>)}
            </select>
            {hint && <span id={`${uid}-${key}-hint`} className="mt-1 block text-xs text-stone-500">{hint}</span>}
        </div>
    );
    const group = (title: string, children: ReactNode) => (
        <fieldset className="rounded-xl border border-stone-200 bg-white p-4 sm:p-5">
            <legend className="px-1 text-base font-bold text-charcoal">{title}</legend>
            <div className="grid gap-4 sm:grid-cols-2">{children}</div>
        </fieldset>
    );

    const csv = () => {
        const q = (s: string | number) => `"${String(s).replace(/"/g, '""')}"`;
        const rows = [["Item", "Source", "Calculation", "First year (USD)", "Year two (USD)"], ...b.lines.filter((l) => l.kind !== "time").map((l) => [l.label, KIND_LABEL[l.kind], l.calc, l.first, l.second]),
            ["Cash before tax", "", "", b.cashFirst, b.cashSecond], ...b.lines.filter((l) => l.kind === "time").map((l) => [l.label, KIND_LABEL[l.kind], l.calc, l.first, l.second]),
            ["Total including internal time", "", "", b.totalFirst, b.totalSecond], [`Webflow prices checked ${CHECKED} at webflow.com/pricing. Tax, card processing and anything not listed are excluded.`]];
        const url = URL.createObjectURL(new Blob([rows.map((r) => r.map(q).join(",")).join("\r\n")], { type: "text/csv" }));
        const a = Object.assign(document.createElement("a"), { href: url, download: "webflow-annual-budget.csv" });
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="my-8 rounded-2xl border border-stone-200 bg-stone-50 p-4 sm:p-6">
            <div className="space-y-5">
                {group("1. The site", <>
                    <div className="text-sm sm:col-span-2">
                        <span className="font-semibold text-charcoal">What does the site do?</span>
                        <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2" role="radiogroup" aria-label="What does the site do?">
                            {[[false, "Content or lead site"], [true, "Online store (Ecommerce plan)"]].map(([v, text]) => (
                                <label key={String(v)} className="flex items-center gap-2 text-stone-700">
                                    <input type="radio" name={`${uid}-store`} checked={i.store === v} onChange={() => set("store", v as boolean)} className="h-4 w-4 accent-cognac" />
                                    {text}
                                </label>
                            ))}
                        </div>
                    </div>
                    {i.store
                        ? select("ecommercePlan", "Ecommerce plan", PRICING.ecommercePlans.map((p) => [p.id, `${p.name}, ${money(cyc(p))}/mo, ${p.transactionFee}% fee, ${p.items.toLocaleString("en-US")} items`]), "A store uses an Ecommerce plan in place of Basic or Premium.")
                        : select("sitePlan", "Site plan", PRICING.sitePlans.map((p) => [p.id, p.quote ? `${p.name} (quoted by Webflow)` : p.annualContract ? `${p.name}, ${money(p.yearly ?? 0)}/mo, annual contract` : `${p.name}, ${money(cyc(p as { yearly: number; monthly: number }))}/mo`]), "Basic has no CMS. Premium adds the CMS a blog needs.")}
                    {select("billing", "Billing", [["yearly", "Paid yearly"], ["monthly", "Paid monthly"]] as [Billing, string][], "Yearly prices are monthly equivalents paid once a year.")}
                    {!i.store && i.sitePlan === "premium" && select("bandwidth", "Premium bandwidth", PRICING.bandwidth.map((t, n) => [n, n === 0 ? t.label : `${t.label} (+${money(cyc(t))}/mo)`]), "Check usage in your site settings before picking a bigger tier.", true)}
                    {!i.store && i.sitePlan === "enterprise" && field("enterprisePrice", "Your Enterprise price ($ a month)", "No published price. Leave 0 to keep it out of the total.")}
                    {i.store && i.ecommercePlan === "standard" && field("monthlySales", "Online sales a month ($)", "Standard adds Webflow's 2% fee on sales.")}
                </>)}

                {!bundled && group("2. Who edits it", <>
                    {select("workspace", "Workspace plan", PRICING.workspacePlans.map((p) => [p.id, cyc(p) ? `${p.name}, ${money(cyc(p))}/mo` : `${p.name}, free`]), "Free Starter covers one owner. Core and Growth are for in-house teams; Freelancer and Agency for people building client sites.")}
                    {field("fullSeats", `Extra full seats (${money(cyc(PRICING.seats.full))}/mo each)`, `${PRICING.seats.includedFull} full seat is included for the Workspace owner.`)}
                    {field("limitedSeats", `Limited seats (${money(cyc(PRICING.seats.limited))}/mo each)`, "For people who edit content or build with components.")}
                </>)}

                {!bundled && group("3. Webflow add-ons", <>
                    {select("localize", "Translation (Localize)", [["none", "None"], ["essential", `Essential, ${money(cyc(PRICING.addons.localizeEssential.perLocale))}/mo per locale, up to 3`], ["advanced", `Advanced, ${money(cyc(PRICING.addons.localizeAdvanced.perLocale))}/mo per locale, up to 10`]])}
                    {i.localize !== "none" && field("locales", "Added languages", "Your main language doesn't count.", { max: 10 })}
                    {select("analyze", "Analyze (site analytics)", [[-1, "None"], ...PRICING.addons.analyze.tiers.map((t, n) => [n, `${t.label} sessions/mo, ${money(cyc(t))}/mo`] as [number, string])], undefined, true)}
                    {select("optimize", "Optimize (A/B testing)", [[-1, "None"], ...PRICING.addons.optimize.tiers.map((t, n) => [n, `${t.label} page views/mo, ${money(cyc(t))}/mo`] as [number, string])], undefined, true)}
                </>)}

                {group("4. Your own costs", <>
                    {field("tools", "Other tools ($ a month)", "Forms, CRM, email, scheduling, consent. Use your invoices.")}
                    {field("domain", "Domain renewal ($ a year)", "Billed by your registrar, not Webflow.")}
                    {field("oneTime", "One-time work this year ($)", "A redesign, new pages or fixes. Counted in year one only.")}
                    {field("hours", "Team hours a month on the site", "Updates, checks and publishing.", { step: "0.5" })}
                    {field("rate", "Hourly cost of that time ($)", "Leave 0 to see cash only.")}
                </>)}
            </div>

            <div className="mt-6 overflow-x-auto rounded-xl border border-stone-300 bg-white shadow-sm" aria-live="polite" tabIndex={0} role="region" aria-label="Your Webflow budget">
                <table className="w-full min-w-[600px] border-collapse text-left font-sans text-sm">
                    <caption className="border-b border-stone-300 p-4 text-left text-stone-600">Your budget, USD before tax. Webflow prices checked {CHECKED}.</caption>
                    <thead className="bg-stone-100 text-charcoal"><tr><th scope="col" className={`${HEAD} border-r`}>Item</th><th scope="col" className={`${HEAD} border-r`}>Calculation</th><th scope="col" className={`${HEAD} border-r text-right`}>First year</th><th scope="col" className={`${HEAD} text-right`}>Year two</th></tr></thead>
                    <tbody className="text-stone-700">
                        {b.lines.filter((l) => l.kind !== "time").map((l) => (
                            <tr key={l.id}><th scope="row" className={`${CELL} font-medium`}>{l.label}</th><td className={CELL}>{l.calc}</td><td className={`${CELL} text-right tabular-nums`}>{money(l.first)}</td><td className={LAST}>{money(l.second)}</td></tr>
                        ))}
                        <tr className="bg-stone-100 font-bold text-charcoal"><th scope="row" className={CELL}>Cash paid out</th><td className={CELL} /><td className={`${CELL} text-right tabular-nums`}>{money(b.cashFirst)}</td><td className={LAST}>{money(b.cashSecond)}</td></tr>
                        {b.lines.filter((l) => l.kind === "time").map((l) => (
                            <tr key={l.id}><th scope="row" className={`${CELL} font-medium`}>{l.label}</th><td className={CELL}>{l.calc}</td><td className={`${CELL} text-right tabular-nums`}>{money(l.first)}</td><td className={LAST}>{money(l.second)}</td></tr>
                        ))}
                        <tr className="bg-cognac/10 font-bold text-charcoal"><th scope="row" className={CELL}>Total cost of ownership</th><td className={CELL} /><td className={`${CELL} text-right tabular-nums`}>{money(b.totalFirst)}</td><td className={LAST}>{money(b.totalSecond)}</td></tr>
                    </tbody>
                </table>
                {b.notes.length > 0 && (
                    <div className="border-t border-stone-200 p-4 text-sm text-amber-800">
                        {b.notes.map((n) => <p key={n} className="font-semibold">{n}</p>)}
                    </div>
                )}
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
                <button type="button" onClick={csv} className={buttonClass}>Download this budget (CSV)</button>
                <button type="button" onClick={() => setI(EXAMPLE)} className={buttonClass}>Start again from the example</button>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-stone-500">
                Not included: sales tax, card processing fees, templates, Marketplace apps, AI credits beyond those included, extra sites,
                and anything your contract changes. Existing accounts can renew on different terms; your billing page shows the next charge.
            </p>
        </div>
    );
}
