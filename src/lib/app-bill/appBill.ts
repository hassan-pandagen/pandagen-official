// Shopify app bill calculator engine (5 Dec 2026). Pure functions over the published
// plans in src/data/shopify-app-pricing.json, so the blog's worked example and the
// interactive calculator compute the same numbers. Tested in __tests__/appBill.test.mjs.

export type Metric = "orders" | "profiles" | "renewalRevenue" | "renewalOrders" | "tickets" | "sms" | "conversations";

export type Plan = {
    id: string;
    name: string;
    base: number;
    yearly?: number;
    from?: boolean;
    quote?: boolean;
    minimumSpend?: number;
    limit?: { metric: Metric; max: number };
    eligibility?: { note: string; source: string };
    included?: { metric: Metric; units: number; step: number; stepPrice: number };
    percent?: { metric: Metric; rate: number };
    perUnit?: { metric: Metric; price: number; label: string }[];
    carrier?: { metric: Metric; price: number };
    note?: string;
};

export type App = {
    id: string;
    name: string;
    category: string;
    specId: string;
    source: string;
    listing: string;
    defaultPlan: string;
    autoPlan?: Metric;
    plans: Plan[];
};

export type Gateway = "shopify-payments" | "basic" | "grow" | "advanced" | "plus";

export type Inputs = Record<Metric, number> & { sales: number; gateway: Gateway };

export type AppResult = {
    plan: Plan;
    fixed: number;
    variable: number;
    monthly: number | null;
    yearly: number | null;
    lines: string[];
    warnings: string[];
};

const METRIC_LABEL: Record<Metric, string> = {
    orders: "orders",
    profiles: "profiles",
    renewalRevenue: "renewal revenue",
    renewalOrders: "renewal orders",
    tickets: "tickets",
    sms: "messages",
    conversations: "conversations",
};

const round2 = (n: number) => Math.round(n * 100) / 100;
export const usd = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const count = (n: number) => n.toLocaleString("en-US");
// Per-message prices go below a cent ($0.009), so they keep their published decimals.
const unitUsd = (n: number) => (n < 0.01 || (String(n).split(".")[1]?.length ?? 0) > 2 ? `$${n}` : usd(n));

/** Clean a typed value: blanks, negatives and NaN become 0, and absurd values are capped. */
export function cleanNumber(raw: unknown, max = 100_000_000): number {
    const n = typeof raw === "number" ? raw : Number(raw);
    if (!Number.isFinite(n) || n < 0) return 0;
    return Math.min(n, max);
}

/** The plan an app bills you on: its auto plan (Vitals follows your orders), or the one chosen. */
export function resolvePlan(app: App, chosen: string | undefined, inputs: Inputs): Plan {
    if (app.autoPlan) {
        const v = inputs[app.autoPlan];
        return app.plans.find((p) => p.limit && v <= p.limit.max) ?? app.plans.find((p) => p.quote) ?? app.plans[app.plans.length - 1];
    }
    return app.plans.find((p) => p.id === chosen) ?? app.plans.find((p) => p.id === app.defaultPlan) ?? app.plans[0];
}

/** Cheapest published plan of the same app whose limit covers the volume, for the over-limit warning. */
function nextFit(app: App, plan: Plan, inputs: Inputs): Plan | undefined {
    if (!plan.limit) return undefined;
    const v = inputs[plan.limit.metric];
    return app.plans
        .filter((p) => p.id !== plan.id && !p.quote && (!p.limit || (p.limit.metric === plan.limit!.metric && v <= p.limit.max)))
        .sort((a, b) => a.base - b.base)[0];
}

export function priceApp(app: App, chosen: string | undefined, inputs: Inputs, customPrice?: number): AppResult {
    const plan = resolvePlan(app, chosen, inputs);
    const lines: string[] = [];
    const warnings: string[] = [];
    if (plan.quote) {
        const p = customPrice && customPrice > 0 ? round2(customPrice) : null;
        if (p === null) warnings.push("No published price. Enter what you pay to include it.");
        return { plan, fixed: p ?? 0, variable: 0, monthly: p, yearly: p === null ? null : round2(p * 12), lines: p === null ? [] : [`${usd(p)} a month, as you entered it`], warnings };
    }
    const fixed = plan.base;
    let variable = 0;
    lines.push(plan.base > 0 ? `${usd(plan.base)} plan fee` : "No plan fee");
    if (plan.included) {
        const used = inputs[plan.included.metric];
        const over = Math.max(0, used - plan.included.units);
        const steps = Math.ceil(over / plan.included.step);
        const extra = round2(steps * plan.included.stepPrice);
        variable += extra;
        if (extra > 0) {
            lines.push(plan.included.step === 1
                ? `${count(over)} ${METRIC_LABEL[plan.included.metric]} over the ${count(plan.included.units)} included, at ${usd(plan.included.stepPrice)} each: ${usd(extra)}`
                : `${count(over)} ${METRIC_LABEL[plan.included.metric]} over the ${count(plan.included.units)} included, billed in blocks of ${count(plan.included.step)} at ${usd(plan.included.stepPrice)}: ${usd(extra)}`);
        }
    }
    if (plan.percent) {
        const part = round2(inputs[plan.percent.metric] * plan.percent.rate / 100);
        variable += part;
        lines.push(`${plan.percent.rate}% of ${usd(inputs[plan.percent.metric])} ${METRIC_LABEL[plan.percent.metric]}: ${usd(part)}`);
    }
    let messages = 0;
    for (const u of plan.perUnit ?? []) {
        const part = round2(inputs[u.metric] * u.price);
        messages += part;
        lines.push(`${count(inputs[u.metric])} ${METRIC_LABEL[u.metric]} at ${unitUsd(u.price)} ${u.label}: ${usd(part)}`);
    }
    if (plan.minimumSpend && messages < plan.minimumSpend) {
        lines.push(`Raised to the ${usd(plan.minimumSpend)} monthly minimum spend`);
        messages = plan.minimumSpend;
    }
    variable += messages;
    if (plan.carrier && inputs[plan.carrier.metric] > 0) {
        const part = round2(inputs[plan.carrier.metric] * plan.carrier.price);
        variable += part;
        lines.push(`US carrier fees at the published average of ${unitUsd(plan.carrier.price)} a message: ${usd(part)}`);
    }
    variable = round2(variable);
    if (plan.eligibility) warnings.push(plan.eligibility.note);
    if (plan.limit && inputs[plan.limit.metric] > plan.limit.max) {
        const fit = nextFit(app, plan, inputs);
        const quote = app.plans.find((p) => p.quote);
        const hint = fit
            ? ` ${fit.name} (${usd(fit.base)}) is the next published plan that fits.`
            : quote
              ? ` Choose "${quote.name}" and enter the price the vendor gives you.`
              : " The vendor prices larger volumes on its own page.";
        warnings.push(`${plan.name} covers up to ${count(plan.limit.max)} ${METRIC_LABEL[plan.limit.metric]} a month; you entered ${count(inputs[plan.limit.metric])}.${hint}`);
    }
    if (plan.from) warnings.push("A starting price: the plan can cost more at your volume.");
    const monthly = round2(fixed + variable);
    const yearly = round2((plan.yearly ?? fixed * 12) + variable * 12);
    return { plan, fixed, variable, monthly, yearly, lines, warnings };
}

export function gatewayFee(inputs: Inputs, rates: Record<string, number>): { monthly: number; rate: number } {
    if (inputs.gateway === "shopify-payments") return { monthly: 0, rate: 0 };
    const rate = rates[inputs.gateway] ?? 0;
    return { monthly: round2(inputs.sales * rate / 100), rate };
}

export type Selection = Record<string, { on: boolean; plan?: string; custom?: number }>;

// The post's worked example store (illustrative, not a customer). The calculator opens on it.
export const EXAMPLE_INPUTS: Inputs = {
    orders: 300, profiles: 450, renewalRevenue: 3000, renewalOrders: 90, tickets: 40, sms: 0, conversations: 0, sales: 12000, gateway: "shopify-payments",
};
export const EXAMPLE_SELECTION: Selection = {
    "klaviyo-email": { on: true, plan: "email" },
    judgeme: { on: true, plan: "awesome" },
    smile: { on: true, plan: "essential" },
    gorgias: { on: true, plan: "starter" },
    vitals: { on: true },
    recharge: { on: true, plan: "starter" },
};

export function totalBill(apps: App[], selection: Selection, inputs: Inputs, rates: Record<string, number>, payYearly: boolean) {
    let monthly = 0;
    let yearly = 0;
    let unpriced = 0;
    let startingPrices = 0;
    const results: Record<string, AppResult> = {};
    for (const app of apps) {
        const sel = selection[app.id];
        const r = priceApp(app, sel?.plan, inputs, sel?.custom);
        results[app.id] = r;
        if (!sel?.on) continue;
        if (r.monthly === null) { unpriced += 1; continue; }
        if (r.plan.from) startingPrices += 1;
        monthly += r.monthly;
        yearly += payYearly && r.yearly !== null ? r.yearly : r.monthly * 12;
    }
    const gw = gatewayFee(inputs, rates);
    monthly += gw.monthly;
    yearly += gw.monthly * 12;
    return { results, gateway: gw, monthly: round2(monthly), yearly: round2(yearly), unpriced, startingPrices };
}
