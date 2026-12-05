// Webflow annual budget engine (5 Dec 2026). Pure functions over src/data/webflow-pricing.json,
// so the worked budget on /blog/webflow-true-cost and its calculator compute the same rows.
// Tested in __tests__/webflowCost.test.mjs.

type Price = { yearly: number; monthly: number };
type Tier = Price & { label: string };
export type Pricing = {
    checked: string;
    sitePlans: { id: string; name: string; yearly?: number; monthly?: number; quote?: boolean; annualContract?: boolean; includesWorkspace?: boolean; bandwidth?: boolean }[];
    bandwidth: Tier[];
    ecommercePlans: (Price & { id: string; name: string; transactionFee: number; items: number })[];
    workspacePlans: (Price & { id: string; name: string })[];
    seats: { includedFull: number; full: Price; limited: Price };
    addons: {
        localizeEssential: { name: string; perLocale: Price; maxLocales: number };
        localizeAdvanced: { name: string; perLocale: Price; maxLocales: number };
        analyze: { name: string; unit: string; tiers: Tier[] };
        optimize: { name: string; unit: string; tiers: Tier[] };
    };
};

export type Billing = "yearly" | "monthly";
export type Inputs = {
    store: boolean;
    sitePlan: string;
    ecommercePlan: string;
    billing: Billing;
    bandwidth: number;
    enterprisePrice: number;
    workspace: string;
    fullSeats: number;
    limitedSeats: number;
    localize: "none" | "essential" | "advanced";
    locales: number;
    analyze: number;
    optimize: number;
    monthlySales: number;
    tools: number;
    domain: number;
    oneTime: number;
    hours: number;
    rate: number;
};

type Line = { id: string; label: string; calc: string; first: number; second: number; kind: "webflow" | "assumed" | "time" };
type Budget = {
    lines: Line[];
    cashFirst: number;
    cashSecond: number;
    timeYear: number;
    totalFirst: number;
    totalSecond: number;
    notes: string[];
    unpriced: boolean;
};

const round2 = (n: number) => Math.round(n * 100) / 100;
export const money = (n: number) =>
    `$${n.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;

/** Blank, negative or non-numeric typing becomes 0; absurd values are capped. */
export function cleanNumber(raw: unknown, max = 100_000_000): number {
    const n = typeof raw === "number" ? raw : Number(raw);
    if (!Number.isFinite(n) || n < 0) return 0;
    return Math.min(n, max);
}

// The page's illustrative site: an existing CMS site, one editor, no store, no paid Workspace.
// Only the Premium price is Webflow's; every other value is an assumed input.
export const EXAMPLE: Inputs = {
    store: false, sitePlan: "premium", ecommercePlan: "standard", billing: "yearly", bandwidth: 0, enterprisePrice: 0,
    workspace: "starter", fullSeats: 0, limitedSeats: 0, localize: "none", locales: 1, analyze: -1, optimize: -1,
    monthlySales: 0, tools: 20, domain: 24, oneTime: 600, hours: 2, rate: 50,
};

const cycle = (p: Price, billing: Billing) => (billing === "yearly" ? p.yearly : p.monthly);
const per = (billing: Billing) => (billing === "yearly" ? "a month, billed yearly" : "a month, billed monthly");

export function budget(pricing: Pricing, i: Inputs): Budget {
    const lines: Line[] = [];
    const notes: string[] = [];
    let unpriced = false;
    const add = (id: string, label: string, calc: string, first: number, second: number, kind: Line["kind"]) =>
        lines.push({ id, label, calc, first: round2(first), second: round2(second), kind });
    const monthlyLine = (id: string, label: string, perMonth: number, what: string) =>
        add(id, label, `${money(perMonth)} ${what} × 12`, perMonth * 12, perMonth * 12, "webflow");

    const site = pricing.sitePlans.find((p) => p.id === i.sitePlan) ?? pricing.sitePlans[1];
    const bundled = !i.store && (site.includesWorkspace || site.quote);

    if (i.store) {
        const plan = pricing.ecommercePlans.find((p) => p.id === i.ecommercePlan) ?? pricing.ecommercePlans[0];
        monthlyLine("site", `${plan.name} plan`, cycle(plan, i.billing), per(i.billing));
        if (plan.transactionFee > 0) {
            const fee = (i.monthlySales * plan.transactionFee) / 100;
            add("transaction", `Webflow ${plan.transactionFee}% transaction fee`, `${plan.transactionFee}% of ${money(i.monthlySales)} sales × 12`, fee * 12, fee * 12, "webflow");
            if (i.monthlySales > 0) notes.push(`${plan.name} adds a ${plan.transactionFee}% Webflow fee on sales; Plus and Advanced have none. Card processing is billed separately by your payment provider.`);
        }
    } else if (site.quote) {
        unpriced = i.enterprisePrice <= 0;
        if (unpriced) notes.push("Enterprise has no published price. Enter what Webflow quoted you to include it.");
        else add("site", "Enterprise (your quote)", `${money(i.enterprisePrice)} a month × 12`, i.enterprisePrice * 12, i.enterprisePrice * 12, "assumed");
    } else if (site.annualContract) {
        monthlyLine("site", `${site.name} plan`, site.yearly ?? 0, "a month, annual contract");
        notes.push("Team includes the site and its Workspace, so no separate Site or Workspace plan is added. Extra seats, sites and add-ons are agreed with Webflow.");
    } else {
        monthlyLine("site", `${site.name} Site plan`, cycle(site as Price, i.billing), per(i.billing));
        if (site.bandwidth) {
            const tier = pricing.bandwidth[Math.min(Math.max(0, i.bandwidth), pricing.bandwidth.length - 1)];
            const extra = cycle(tier, i.billing);
            if (extra > 0) monthlyLine("bandwidth", `Bandwidth up to ${tier.label}`, extra, per(i.billing));
        }
    }

    if (!bundled) {
        const ws = pricing.workspacePlans.find((p) => p.id === i.workspace) ?? pricing.workspacePlans[0];
        const wsPrice = cycle(ws, i.billing);
        if (wsPrice > 0) monthlyLine("workspace", `${ws.name} Workspace`, wsPrice, per(i.billing));
        else add("workspace", "Starter Workspace", "Free", 0, 0, "webflow");
        if (i.fullSeats > 0) monthlyLine("full-seats", `${i.fullSeats} extra full seat${i.fullSeats === 1 ? "" : "s"}`, i.fullSeats * cycle(pricing.seats.full, i.billing), `(${money(cycle(pricing.seats.full, i.billing))} each) ${per(i.billing)}`);
        if (i.limitedSeats > 0) monthlyLine("limited-seats", `${i.limitedSeats} limited seat${i.limitedSeats === 1 ? "" : "s"}`, i.limitedSeats * cycle(pricing.seats.limited, i.billing), `(${money(cycle(pricing.seats.limited, i.billing))} each) ${per(i.billing)}`);

        if (i.localize !== "none") {
            const loc = i.localize === "essential" ? pricing.addons.localizeEssential : pricing.addons.localizeAdvanced;
            const n = Math.min(Math.max(1, Math.round(i.locales)), loc.maxLocales);
            if (n !== i.locales) notes.push(`${loc.name} covers 1 to ${loc.maxLocales} added locales, so the calculator used ${n}.`);
            monthlyLine("localize", `${loc.name}, ${n} added locale${n === 1 ? "" : "s"}`, n * cycle(loc.perLocale, i.billing), `(${money(cycle(loc.perLocale, i.billing))} each) ${per(i.billing)}`);
        }
        for (const key of ["analyze", "optimize"] as const) {
            const a = pricing.addons[key];
            const t = a.tiers[i[key]];
            if (t) monthlyLine(key, `${a.name}, up to ${t.label} ${a.unit}`, cycle(t, i.billing), per(i.billing));
        }
    }

    if (i.tools > 0) add("tools", "Connected tools (your figure)", `${money(i.tools)} × 12`, i.tools * 12, i.tools * 12, "assumed");
    if (i.domain > 0) add("domain", "Domain renewal (your figure)", `${money(i.domain)} once a year`, i.domain, i.domain, "assumed");
    if (i.oneTime > 0) add("one-time", "One-time work (your figure)", `${money(i.oneTime)}, first year only`, i.oneTime, 0, "assumed");

    const cashFirst = round2(lines.reduce((s, l) => s + l.first, 0));
    const cashSecond = round2(lines.reduce((s, l) => s + l.second, 0));
    const timeYear = round2(i.hours * i.rate * 12);
    if (timeYear > 0) add("time", "Internal upkeep (your figure)", `${i.hours} hours × ${money(i.rate)} × 12`, timeYear, timeYear, "time");
    return { lines, cashFirst, cashSecond, timeYear, totalFirst: round2(cashFirst + timeYear), totalSecond: round2(cashSecond + timeYear), notes, unpriced };
}
