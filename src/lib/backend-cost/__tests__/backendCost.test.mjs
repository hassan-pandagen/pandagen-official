import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { bill, cleanNumber, EXAMPLE, RATES } from '../backendCost.ts';

const specs = JSON.parse(fs.readFileSync(new URL('../../../data/spec-facts.json', import.meta.url), 'utf8')).specs;
const SMALL = { users: 5000, databaseGb: 2, filesGb: 20, transferGb: 100, cachedGb: 0, compute: 'Micro', projects: 1, developers: 1, requestsM: 1 };

test('the post\'s totals: $45 small app, $232 to $357 growing app', () => {
    assert.equal(bill(SMALL).total, 45);
    assert.equal(bill({ ...SMALL, requestsM: 5 }).total, 65);
    assert.equal(Math.round(bill(EXAMPLE).supabaseTotal), 197);
    assert.equal(Math.round(bill(EXAMPLE).total), 357);
    const cached = { ...EXAMPLE, transferGb: 0, cachedGb: 1000, requestsM: 10 };
    assert.equal(Math.round(bill(cached).supabaseTotal), 152);
    assert.equal(Math.round(bill(cached).total), 232);
});

test('extra projects, users over the allowance and traffic past the last tier', () => {
    assert.equal(bill({ ...SMALL, projects: 3 }).supabaseTotal, 45);
    assert.equal(bill({ ...SMALL, users: 200_000 }).supabaseTotal, 25 + 325);
    assert.equal(bill({ ...SMALL, requestsM: 151 }).overTiers, true);
    assert.equal(cleanNumber('-5'), 0);
    assert.equal(cleanNumber('abc'), 0);
});

test('rates match spec-facts.json', () => {
    const has = (id, ...bits) => bits.forEach((b) => assert.ok(specs[id].value.includes(b), `${id} no longer says ${b}`));
    has('supabase-pro-price', `$${RATES.supabasePlan} `);
    for (const [size, price] of Object.entries(RATES.compute)) has('supabase-compute-sizes', `${size} $${price}`);
    assert.ok(specs['supabase-compute-sizes'].qualifier.includes(`$${RATES.computeCredit} a month of compute credits`));
    has('supabase-mau-overage', `$${RATES.perUser}`, '100,000');
    has('supabase-pro-disk-storage-overage', `$${RATES.perDiskGb} per GB`, '8 GB', `$${RATES.perFilesGb} per GB`, '100 GB');
    has('supabase-pro-egress', '250 GB', `$${RATES.perTransferGb} per GB`, `$${RATES.perCachedGb} per GB`);
    has('vercel-flat-rate-cdn-tiers', '$20, $100 or $300', '10, 50 or 150 million');
    assert.equal(specs['vercel-pro-price'].amounts.monthly, RATES.vercelPlan);
    assert.equal(specs['vercel-pro-additional-seat'].amounts.monthly, RATES.perSeat);
});
