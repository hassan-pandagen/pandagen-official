// Supabase + Vercel monthly bill (22 Dec 2026). The rates are the vendors' published US list
// prices in spec-facts.json; the test fails when one of them drifts from that file.
export const RATES = {
    supabasePlan: 25,
    computeCredit: 10,
    compute: { Micro: 10, Small: 15, Medium: 60, Large: 110 },
    includedUsers: 100_000,
    perUser: 0.00325,
    includedDiskGb: 8,
    perDiskGb: 0.125,
    includedFilesGb: 100,
    perFilesGb: 0.0213,
    includedTransferGb: 250,
    perTransferGb: 0.09,
    perCachedGb: 0.03,
    vercelPlan: 20,
    perSeat: 20,
    // Flat Rate CDN: requests a month (millions) and the tier's price.
    requestTiers: [[1, 0], [10, 20], [50, 100], [150, 300]] as [number, number][],
};

export type Compute = keyof typeof RATES.compute;
export type Inputs = {
    users: number; databaseGb: number; filesGb: number; transferGb: number; cachedGb: number;
    compute: Compute; projects: number; developers: number; requestsM: number;
};

/** The growing-app example in the post, with all transfer uncached and the top request tier it uses. */
export const EXAMPLE: Inputs = {
    users: 100_000, databaseGb: 30, filesGb: 200, transferGb: 1000, cachedGb: 0,
    compute: "Large", projects: 1, developers: 3, requestsM: 50,
};

export const cleanNumber = (raw: string, max = 100_000_000) => {
    const n = Number(raw);
    return Number.isFinite(n) ? Math.min(Math.max(n, 0), max) : 0;
};

const over = (used: number, included: number, rate: number) => Math.max(0, used - included) * rate;

export function bill(i: Inputs) {
    const r = RATES;
    // Extra projects are priced on Micro compute; disk is treated as one database.
    const servers = r.compute[i.compute] + Math.max(0, Math.floor(i.projects) - 1) * r.compute.Micro - r.computeCredit;
    const supabase = [
        ["Pro plan", r.supabasePlan],
        ["Servers, minus the $10 credit included in Pro", servers],
        ["Monthly users over the allowance", over(i.users, r.includedUsers, r.perUser)],
        ["Database disk", over(i.databaseGb, r.includedDiskGb, r.perDiskGb)],
        ["File storage", over(i.filesGb, r.includedFilesGb, r.perFilesGb)],
        ["Data transfer (egress)", over(i.transferGb, r.includedTransferGb, r.perTransferGb)],
        ["Cached transfer", over(i.cachedGb, r.includedTransferGb, r.perCachedGb)],
    ] as [string, number][];
    const tier = r.requestTiers.find(([max]) => i.requestsM <= max);
    const vercel = [
        ["Pro plan, one developer seat", r.vercelPlan],
        ["Extra developer seats", Math.max(0, Math.floor(i.developers) - 1) * r.perSeat],
        ["CDN request tier", tier ? tier[1] : r.requestTiers.at(-1)![1]],
    ] as [string, number][];
    const sum = (rows: [string, number][]) => rows.reduce((t, [, n]) => t + n, 0);
    return { supabase, vercel, supabaseTotal: sum(supabase), vercelTotal: sum(vercel), total: sum(supabase) + sum(vercel), overTiers: !tier };
}
