// Website cost check (6 Dec 2026): the pure logic behind the read-only connector at /api/mcp.
// Data comes in as arguments (the partner price index and the dated spec facts), so the tests
// run it with plain JSON. Tested in __tests__/costCheck.test.mjs.

export type PriceIndex = {
    collected: string;
    source: string;
    minCountry: number;
    /** [starting price in USD, number of listings] pairs, sorted by price. */
    groups: Record<string, [number, number][]>;
};

export type Placement = {
    group: string;
    label: string;
    listings: number;
    percentBelow: number;
    percentAtOrBelow: number;
    median: number;
    middleHalf: [number, number];
};

const GROUP_LABEL: Record<string, string> = {
    all: "All Webflow Certified Partners that list a starting price",
    agency: "Partners listed as agencies",
    freelancer: "Partners listed as freelancers",
    enterprise: "Partners with Webflow's Enterprise label",
    us: "Partners based in the United States",
    outsideUs: "Partners based outside the United States",
};

const expand = (pairs: [number, number][]) => pairs.flatMap(([price, n]) => Array<number>(n).fill(price));

/** Quartiles the way Python's statistics.quantiles(n=4) computes them, so they match the post's table. */
export function quartiles(sorted: number[]): [number, number, number] {
    const n = sorted.length;
    if (n === 1) return [sorted[0], sorted[0], sorted[0]];
    const m = n + 1;
    const q = (i: number) => {
        const j = Math.min(Math.max(Math.floor((i * m) / 4), 1), n - 1);
        const delta = i * m - j * 4;
        return (sorted[j - 1] * (4 - delta) + sorted[j] * delta) / 4;
    };
    return [q(1), q(2), q(3)];
}

function place(index: PriceIndex, group: string, amount: number): Placement {
    const prices = expand(index.groups[group]);
    const [q1, median, q3] = quartiles(prices);
    const pct = (k: number) => Math.round((1000 * k) / prices.length) / 10;
    return {
        group,
        label: GROUP_LABEL[group] ?? `Partners based in ${group}`,
        listings: prices.length,
        percentBelow: pct(prices.filter((p) => p < amount).length),
        percentAtOrBelow: pct(prices.filter((p) => p <= amount).length),
        median,
        middleHalf: [q1, q3],
    };
}

const sameName = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();
// Common ways an assistant may name a country, mapped to the directory's own names.
const ALIASES: Record<string, string> = {
    us: "us", usa: "us", "u.s.": "us", "u.s.a.": "us", "united states": "us", "united states of america": "us", america: "us",
    uk: "United Kingdom", "u.k.": "United Kingdom", gb: "United Kingdom", "great britain": "United Kingdom", britain: "United Kingdom", england: "United Kingdom",
    scotland: "United Kingdom", wales: "United Kingdom", holland: "Netherlands", "the netherlands": "Netherlands", deutschland: "Germany",
};

/**
 * Where a quoted amount sits among listed Webflow partner starting prices: against all partners,
 * and against the partner type and country asked about when the data covers them.
 */
export function compareQuote(index: PriceIndex, amountUsd: number, opts: { country?: string; partnerType?: "agency" | "freelancer" | "enterprise" } = {}) {
    const groups = ["all"];
    const notes: string[] = [];
    if (opts.partnerType) groups.push(opts.partnerType);
    const country = opts.country?.trim();
    let countryName = country;
    if (country) {
        const wanted = ALIASES[country.toLowerCase()] ?? country;
        const named = wanted === "us" ? "us" : Object.keys(index.groups).find((g) => !GROUP_LABEL[g] && sameName(g, wanted));
        if (named) {
            groups.push(named);
            countryName = named === "us" ? "the United States" : named;
        } else {
            groups.push("outsideUs");
            notes.push(`There is no separate group for ${country}: a country gets one only when ${index.minCountry} or more of its partners list a starting price. The comparison uses all partners based outside the United States.`);
        }
    }
    if (opts.partnerType && country)
        notes.push(`Partner type and country are compared as separate groups. The data has no combined group, such as ${opts.partnerType} partners in ${countryName} only.`);
    return {
        amountUsd,
        comparisons: groups.map((g) => place(index, g, amountUsd)),
        notes,
        whatThisMeasures:
            "Webflow Certified Partners publish a starting price (their smallest project) on Webflow's partner directory. " +
            "This compares your amount with those listed starting prices. It is not a survey of final project costs and cannot say whether a quote is fair: scope, pages, content, integrations and migration work move the price.",
        collected: index.collected,
        source: index.source,
        method: "https://www.pandacodegen.com/blog/webflow-true-cost#build-cost",
    };
}

type Metered = { metric: string };
/** The usage figures an app plan bills on (its limit, included units, percentage, per-unit and carrier charges). */
export function planMetrics(plan: { limit?: Metered; included?: Metered; percent?: Metered; carrier?: Metered; perUnit?: Metered[] }): string[] {
    return [...new Set([plan.limit, plan.included, plan.percent, plan.carrier, ...(plan.perUnit ?? [])].filter((m): m is Metered => !!m).map((m) => m.metric))];
}

/** Platforms and hosts the connector answers for (vendors in spec-facts.json). */
export const PLATFORMS = ["Webflow", "Shopify", "Wix", "Squarespace", "WooCommerce", "WordPress.org", "Framer", "Vercel", "Netlify", "Hostinger", "SiteGround", "Bluehost", "Sanity", "Payload", "Supabase", "Neon", "Cloudflare"] as const;

export type Fact = {
    vendor: string;
    plan?: string;
    label: string;
    value: string;
    qualifier?: string;
    verifiedAt: string;
    reviewDays?: number;
    source: string;
};

/** Each fact for one vendor, with how old it is and whether it is due for a recheck (the spec guard's rule: past reviewDays, default 90). */
export function platformFacts(facts: Record<string, Fact>, vendor: string, today: Date) {
    const day = 86_400_000;
    return Object.values(facts)
        .filter((f) => sameName(f.vendor, vendor))
        .map((f) => {
            const ageDays = Math.floor((today.getTime() - Date.parse(f.verifiedAt)) / day);
            return {
                plan: f.plan ?? null,
                label: f.label,
                value: f.value,
                qualifier: f.qualifier ?? null,
                checkedOn: f.verifiedAt,
                source: f.source,
                dueForRecheck: ageDays > (f.reviewDays ?? 90),
            };
        });
}

// Website quote check (14 Dec 2026): where an amount sits among the prices in the listings we
// read ourselves (src/data/website-quote-markets.json, built by scripts/build_quote_markets.py)
// and the Webflow partner starting prices. Used by /tools/website-quote-check and the connector.
// Tested in __tests__/quoteCheck.test.mjs.

export type Market = {
    id: string;
    label: string;
    /** One plain sentence on who these sellers are. */
    about: string;
    /** ISO date the listings were read. */
    read: string;
    listings: number;
    entryLabel: string;
    /** Each listing's lowest price in USD, sorted. */
    entry: number[];
    topLabel?: string;
    /** Each listing's highest package price in USD, sorted. Missing when listings state one price. */
    top?: number[];
    /** How many listings state each term: hosting, ownership, redirects, support. */
    states?: Record<string, number>;
};

export type OwnPrice = { maxPages: number | null; fromUsd: number; plan: string };

/** The Webflow partner directory as one more market, so every row is worked out the same way. */
export function webflowMarket(index: PriceIndex): Market {
    const entry = index.groups.all.flatMap(([price, n]) => Array<number>(n).fill(price));
    return {
        id: "webflowPartner", label: "Webflow agencies and freelancers", read: index.collected, listings: entry.length, entryLabel: "Lowest project price", entry,
        about: "Agencies and freelancers on Webflow's official partner list. Each one shows the lowest price it takes a project for.",
    };
}

const band = (sorted: number[], amount?: number) => ({
    low: sorted[0],
    median: quartiles(sorted)[1],
    high: sorted[sorted.length - 1],
    count: sorted.length,
    ...(amount === undefined ? {} : { atOrBelow: sorted.filter((p) => p <= amount).length }),
});

/** Price bands for each market, and how many listings sit at or below the amount when one is given. */
export function checkQuote(markets: Market[], amountUsd?: number) {
    return markets.map((m) => ({
        id: m.id,
        label: m.label,
        about: m.about,
        read: m.read,
        listings: m.listings,
        entryLabel: m.entryLabel,
        entry: band(m.entry, amountUsd),
        topLabel: m.topLabel ?? null,
        top: m.top?.length ? band(m.top, amountUsd) : null,
        states: m.states ?? null,
    }));
}

/** Our own published starting price for a page count (the three plans on /pricing). */
export function ownStartingPrice(prices: OwnPrice[], pages: number): OwnPrice {
    return prices.find((p) => p.maxPages === null || pages <= p.maxPages) ?? prices[prices.length - 1];
}

export const QUOTE_CHECK_LIMITS =
    "These are prices stated on public listings: small samples we read by hand, plus Webflow's partner directory. " +
    "They are not final project costs and cannot say whether a quote is fair: pages, content, integrations and migration work move the price.";

// Project estimate (14 Dec 2026): which of our published plans a project starts on. The plan
// text comes from COMMERCIAL in company-facts.ts, passed in so the tests can run on plain data.
// Used by /tools/website-migration-calculator and the connector.
export type Term = { label: string; value: string };
export type ProjectInput = {
    pages: number;
    /** Staff or customer portal, online bookings or payments built into the site. */
    needsSystem?: boolean;
    /** Products in the store, not sizes or colors: up to 50 fit Starter, 51 to 500 Growth, more than 500 Scale. */
    products?: number;
    /** A large catalogue, subscriptions or custom commerce logic. */
    largeStore?: boolean;
    moreThanOneLanguage?: boolean;
    /** The new site replaces one that is live now. */
    replacesExistingSite?: boolean;
};

export function estimateProject(terms: Term[], input: ProjectInput) {
    const term = (label: string) => {
        const found = terms.find((t) => t.label === label)?.value;
        if (!found) throw new Error(`Missing "${label}" in the commercial terms`);
        return found;
    };
    const why: string[] = [];
    const products = input.products ?? 0;
    let plan: "Starter" | "Growth" | "Scale" | "Website + operations system";
    if (input.needsSystem) {
        plan = "Website + operations system";
        why.push("It needs a portal, bookings or payments built into the site.");
    } else if (input.pages > 20 || products > 500 || input.largeStore || input.moreThanOneLanguage) {
        plan = "Scale";
        if (input.pages > 20) why.push("It has more than 20 pages.");
        if (products > 500) why.push("It has more than 500 products.");
        if (input.largeStore) why.push("It has subscriptions, custom commerce logic or more than 500 products.");
        if (input.moreThanOneLanguage) why.push("It runs in more than one language.");
    } else if (input.pages > 7 || products > 50) {
        plan = "Growth";
        if (input.pages > 7) why.push("It has 8 to 20 pages.");
        if (products > 50) why.push("It has 51 to 500 products.");
    } else {
        plan = "Starter";
        why.push(products ? "It has up to 7 pages and up to 50 products." : "It has up to 7 pages.");
    }
    const includes = term(plan);
    const notes: string[] = [];
    if (input.replacesExistingSite && plan === "Starter" && !products)
        notes.push("If your old site also has products, the written quote says how they move and whether they add to the price.");
    return {
        plan,
        startsAtUsd: Number(includes.match(/From \$([\d,]+)/)![1].replace(/,/g, "")),
        includes,
        delivery: plan === "Website + operations system" ? null : term(`Delivery, ${plan}`),
        why,
        notes,
        priceTerms: term("Fixed scope and changes"),
        notAQuote: "This is a published starting price, not a quote. The written proposal sets the final price before work starts.",
    };
}
