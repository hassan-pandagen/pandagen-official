"use client";

// Shopify app bill calculator (5 Dec 2026). Every price comes from
// src/data/shopify-app-pricing.json through the engine in src/lib/app-bill, which the
// post's worked example also uses. Opens on that example store so the two agree.
import { useId, useMemo, useState } from "react";
import pricing from "@/data/shopify-app-pricing.json";
import { cleanNumber, EXAMPLE_INPUTS, EXAMPLE_SELECTION, totalBill, usd, type App, type Gateway, type Inputs, type Metric, type Selection } from "@/lib/app-bill/appBill";

const APPS = pricing.apps as unknown as App[];
const RATES = pricing.gateway.rates as Record<string, number>;

const FIELDS: { key: Metric | "sales"; label: string; hint: string; money?: boolean }[] = [
    { key: "orders", label: "Orders a month", hint: "Reviews, loyalty and Vitals price by this" },
    { key: "profiles", label: "Email profiles", hint: "Klaviyo prices by active profiles" },
    { key: "sms", label: "Text messages sent a month", hint: "Postscript and Klaviyo SMS" },
    { key: "renewalRevenue", label: "Subscription renewal revenue a month ($)", hint: "Recharge and Bold take a percentage", money: true },
    { key: "renewalOrders", label: "Subscription renewal orders a month", hint: "Recharge charges per transaction" },
    { key: "tickets", label: "Support tickets a month", hint: "Gorgias includes a ticket allowance" },
    { key: "conversations", label: "Chat conversations a month", hint: "Tidio plans are sold by conversations" },
    { key: "sales", label: "Total sales a month ($)", hint: "Only used for the gateway fee below", money: true },
];

const GATEWAYS: { id: Gateway; label: string }[] = [
    { id: "shopify-payments", label: "Shopify Payments (no extra Shopify fee)" },
    { id: "basic", label: `Another gateway, Basic plan (${RATES.basic}%)` },
    { id: "grow", label: `Another gateway, Grow plan (${RATES.grow}%)` },
    { id: "advanced", label: `Another gateway, Advanced plan (${RATES.advanced}%)` },
    { id: "plus", label: `Another gateway, Plus plan (${RATES.plus}%)` },
];

const CHECKED = new Date(`${pricing.checked}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const linkClass = "font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac";
const buttonClass = "rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-charcoal transition-transform duration-150 ease-out hover:border-cognac/50 active:scale-[.97] motion-reduce:transition-none";

export default function AppBillCalculator() {
    const uid = useId();
    const [inputs, setInputs] = useState<Inputs>(EXAMPLE_INPUTS);
    const [selection, setSelection] = useState<Selection>(EXAMPLE_SELECTION);
    const [payYearly, setPayYearly] = useState(false);
    const [copied, setCopied] = useState(false);

    const bill = useMemo(() => totalBill(APPS, selection, inputs, RATES, payYearly), [selection, inputs, payYearly]);
    const categories = useMemo(() => [...new Set(APPS.map((a) => a.category))], []);
    const chosen = APPS.filter((a) => selection[a.id]?.on);

    const setField = (key: keyof Inputs, raw: string) => setInputs((prev) => ({ ...prev, [key]: cleanNumber(raw) }));
    const setApp = (id: string, patch: Partial<Selection[string]>) =>
        setSelection((prev) => ({ ...prev, [id]: { ...prev[id], ...patch, on: patch.on ?? prev[id]?.on ?? false } }));

    const summary = () => {
        const rows = chosen.map((a) => {
            const r = bill.results[a.id];
            return `${a.name} (${r.plan.name}): ${r.monthly === null ? "no published price" : `${usd(r.monthly)}/mo${r.plan.from ? ", starting price" : ""}`}`;
        });
        if (bill.gateway.monthly > 0) rows.push(`Shopify third-party gateway fee (${bill.gateway.rate}%): ${usd(bill.gateway.monthly)}/mo`);
        return [
            `Shopify app bill estimate, prices checked ${CHECKED}`,
            ...rows,
            `Total: ${usd(bill.monthly)} a month, ${usd(bill.yearly)} a year${payYearly ? " (yearly billing where offered)" : ""}`,
            "Calculator: https://www.pandacodegen.com/blog/shopify-app-costs-real-monthly-bill#app-bill-calculator",
        ].join("\n");
    };

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(summary());
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2500);
        } catch {
            setCopied(false);
        }
    };

    return (
        <div className="my-8 rounded-2xl border border-stone-200 bg-stone-50 p-5 sm:p-7">
            <fieldset>
                <legend className="mb-4 text-lg font-bold text-charcoal">Your store, per month</legend>
                <div className="grid gap-4 sm:grid-cols-2">
                    {FIELDS.map((f) => (
                        <div key={f.key} className="text-sm">
                            <label htmlFor={`${uid}-${f.key}`} className="font-semibold text-charcoal">{f.label}</label>
                            <input
                                id={`${uid}-${f.key}`}
                                aria-describedby={`${uid}-${f.key}-hint`}
                                type="number"
                                inputMode={f.money ? "decimal" : "numeric"}
                                min={0}
                                step={f.money ? "0.01" : "1"}
                                value={inputs[f.key]}
                                onChange={(e) => setField(f.key, e.target.value)}
                                className="mt-1 block w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-charcoal focus:border-cognac focus:outline-none focus:ring-2 focus:ring-cognac/30"
                            />
                            <span id={`${uid}-${f.key}-hint`} className="mt-1 block text-xs text-stone-500">{f.hint}</span>
                        </div>
                    ))}
                    <div className="text-sm sm:col-span-2">
                        <label htmlFor={`${uid}-gateway`} className="font-semibold text-charcoal">How you take card payments</label>
                        <select
                            id={`${uid}-gateway`}
                            aria-describedby={`${uid}-gateway-hint`}
                            value={inputs.gateway}
                            onChange={(e) => setInputs((prev) => ({ ...prev, gateway: e.target.value as Gateway }))}
                            className="mt-1 block w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-charcoal focus:border-cognac focus:outline-none focus:ring-2 focus:ring-cognac/30"
                        >
                            {GATEWAYS.map((g) => <option key={g.id} value={g.id}>{g.label}</option>)}
                        </select>
                        <span id={`${uid}-gateway-hint`} className="mt-1 block text-xs text-stone-500">Shopify&apos;s fee for using a gateway other than Shopify Payments, on top of the gateway&apos;s own charge.</span>
                    </div>
                </div>
            </fieldset>

            <div className="mt-8 space-y-8">
                {categories.map((cat) => (
                    <div key={cat}>
                        <h3 className="mb-3 text-base font-bold text-charcoal">{cat}</h3>
                        <ul className="space-y-3">
                            {APPS.filter((a) => a.category === cat).map((a) => {
                                const sel = selection[a.id];
                                const r = bill.results[a.id];
                                const on = !!sel?.on;
                                const planId = `${uid}-${a.id}-plan`;
                                const priceId = `${uid}-${a.id}-price`;
                                return (
                                    <li key={a.id} className={`rounded-xl border bg-white p-4 ${on ? "border-cognac/40" : "border-stone-200"}`}>
                                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                                            <label className="flex min-w-[10rem] flex-1 items-center gap-2 font-semibold text-charcoal">
                                                <input type="checkbox" checked={on} onChange={(e) => setApp(a.id, { on: e.target.checked })} className="h-4 w-4 accent-cognac" />
                                                {a.name}
                                            </label>
                                            {a.autoPlan ? (
                                                <span className="text-sm text-stone-600">{r.plan.name} (set by your orders)</span>
                                            ) : (
                                                <span className="flex items-center gap-2 text-sm">
                                                    <label htmlFor={planId} className="text-stone-600">Plan</label>
                                                    <select id={planId} value={r.plan.id} onChange={(e) => setApp(a.id, { plan: e.target.value, on: true })} className="rounded-lg border border-stone-300 bg-white px-2 py-1 text-charcoal focus:border-cognac focus:outline-none focus:ring-2 focus:ring-cognac/30">
                                                        {a.plans.map((p) => (
                                                            <option key={p.id} value={p.id}>{p.name}{p.quote ? " (enter price)" : p.minimumSpend && !p.base ? ` (${usd(p.minimumSpend)} minimum spend)` : ` ${p.from ? "from " : ""}${usd(p.base)}`}</option>
                                                        ))}
                                                    </select>
                                                </span>
                                            )}
                                            <span className={`ml-auto text-right font-bold tabular-nums ${on ? "text-charcoal" : "text-stone-400"}`}>
                                                {r.monthly === null ? "No price" : `${usd(r.monthly)}/mo`}
                                            </span>
                                        </div>
                                        {r.plan.quote && (
                                            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                                                <label htmlFor={priceId} className="text-stone-600">Your price ($ a month)</label>
                                                <input id={priceId} type="number" inputMode="decimal" min={0} step="0.01" value={sel?.custom ?? ""} onChange={(e) => setApp(a.id, { custom: cleanNumber(e.target.value, 1_000_000), on: true })} className="w-32 rounded-lg border border-stone-300 bg-white px-2 py-1 text-charcoal focus:border-cognac focus:outline-none focus:ring-2 focus:ring-cognac/30" />
                                            </div>
                                        )}
                                        {on && (
                                            <div className="mt-2 text-xs leading-relaxed text-stone-600">
                                                {r.plan.note && <p>{r.plan.note}</p>}
                                                {r.lines.length > 0 && <p>{r.lines.join(" + ")}</p>}
                                                {r.warnings.map((w) => <p key={w} className="font-semibold text-amber-800">{w}</p>)}
                                                <p className="mt-1">
                                                    <a href={a.source} target="_blank" rel="nofollow noopener noreferrer" className={linkClass}>Vendor prices</a>
                                                    {a.listing !== a.source && <>{" · "}<a href={a.listing} target="_blank" rel="nofollow noopener noreferrer" className={linkClass}>App Store listing</a></>}
                                                </p>
                                            </div>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ))}
            </div>

            <div className="mt-8 rounded-xl border border-cognac/30 bg-white p-5" aria-live="polite">
                <p className="text-sm font-semibold uppercase tracking-wide text-cognac">Estimated app bill</p>
                <p className="mt-1 text-3xl font-bold tabular-nums text-charcoal">{usd(bill.monthly)} <span className="text-base font-medium text-stone-600">a month</span></p>
                <p className="mt-1 text-stone-700 tabular-nums">{usd(bill.yearly)} a year{payYearly ? ", paying yearly where the app offers it" : ""}</p>
                {bill.gateway.monthly > 0 && (
                    <p className="mt-2 text-sm text-stone-700">Includes {usd(bill.gateway.monthly)} a month of Shopify&apos;s {bill.gateway.rate}% third-party gateway fee.</p>
                )}
                {(bill.startingPrices > 0 || bill.unpriced > 0) && (
                    <p className="mt-2 text-sm font-semibold text-amber-800">
                        {bill.startingPrices > 0 && `${bill.startingPrices} ${bill.startingPrices === 1 ? "app is" : "apps are"} priced at a starting price, so the real figure can be higher. `}
                        {bill.unpriced > 0 && `${bill.unpriced} ${bill.unpriced === 1 ? "app has" : "apps have"} no published price and ${bill.unpriced === 1 ? "isn't" : "aren't"} counted until you enter one.`}
                    </p>
                )}
                <label className="mt-4 flex items-center gap-2 text-sm text-stone-700">
                    <input type="checkbox" checked={payYearly} onChange={(e) => setPayYearly(e.target.checked)} className="h-4 w-4 accent-cognac" />
                    Pay yearly where the app publishes a yearly price
                </label>
                <div className="mt-4 flex flex-wrap gap-3">
                    <button type="button" onClick={copy} className={buttonClass}>{copied ? "Copied" : "Copy the breakdown"}</button>
                    <button type="button" onClick={() => { setInputs(EXAMPLE_INPUTS); setSelection(EXAMPLE_SELECTION); setPayYearly(false); }} className={buttonClass}>Reset to the example store</button>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-stone-500">
                    List prices in USD, read from each app&apos;s App Store listing and pricing page on {CHECKED}. Not included: your
                    Shopify plan, card processing fees, sales tax, apps not listed here, and legacy, discounted or negotiated prices.
                    Your Shopify bill and vendor invoices are the record; this is a planning estimate.
                </p>
            </div>
        </div>
    );
}
