/**
 * The Webflow annual budget calculator (blog post webflow-true-cost).
 *
 * One engine prices the post's worked budget and the calculator, so these pin the
 * arithmetic a reader would check by hand, and fail when the calculator's prices drift
 * from the dated plan prices in spec-facts.json that the post's tables show.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { budget, cleanNumber, EXAMPLE } from '../webflowCost.ts';

const root = path.resolve(import.meta.dirname, '../../../..');
const pricing = JSON.parse(fs.readFileSync(path.join(root, 'src/data/webflow-pricing.json'), 'utf8'));
const specFile = JSON.parse(fs.readFileSync(path.join(root, 'src/data/spec-facts.json'), 'utf8'));
const specs = specFile.specs ?? specFile;
const run = (patch = {}) => budget(pricing, { ...EXAMPLE, ...patch });
const line = (b, id) => b.lines.find((l) => l.id === id);

test('the worked example totals $1,164 cash and $2,364 with internal time; year two $564 and $1,764', () => {
    const b = run();
    assert.equal(b.cashFirst, 1164);
    assert.equal(b.totalFirst, 2364);
    assert.equal(b.cashSecond, 564);
    assert.equal(b.totalSecond, 1764);
    assert.equal(line(b, 'site').first, 300);
});

test('monthly billing uses the monthly price for every Webflow line', () => {
    const b = run({ billing: 'monthly', workspace: 'core', bandwidth: 1, fullSeats: 2 });
    assert.equal(line(b, 'site').first, 39 * 12);
    assert.equal(line(b, 'bandwidth').first, 30 * 12);
    assert.equal(line(b, 'workspace').first, 28 * 12);
    assert.equal(line(b, 'full-seats').first, 2 * 45 * 12);
});

test('a store replaces the Site plan with an Ecommerce plan and adds the 2% fee on Standard only', () => {
    const std = run({ store: true, ecommercePlan: 'standard', monthlySales: 10000 });
    assert.equal(line(std, 'site').first, 29 * 12);
    assert.equal(line(std, 'transaction').first, 2400);
    assert.equal(line(std, 'bandwidth'), undefined);
    const plus = run({ store: true, ecommercePlan: 'plus', monthlySales: 10000 });
    assert.equal(line(plus, 'transaction'), undefined);
    assert.equal(line(plus, 'site').first, 74 * 12);
});

test('Team bundles the Workspace; Enterprise stays out until a price is typed', () => {
    const team = run({ sitePlan: 'team', workspace: 'growth', fullSeats: 3 });
    assert.equal(line(team, 'site').first, 30000);
    assert.equal(line(team, 'workspace'), undefined);
    assert.equal(line(team, 'full-seats'), undefined);
    const ent = run({ sitePlan: 'enterprise' });
    assert.equal(ent.unpriced, true);
    assert.equal(line(ent, 'site'), undefined);
    assert.equal(line(run({ sitePlan: 'enterprise', enterprisePrice: 4000 }), 'site').first, 48000);
});

test('locales are held to the add-on limit and the limit is reported', () => {
    const b = run({ localize: 'essential', locales: 5 });
    assert.equal(line(b, 'localize').first, 3 * 9 * 12);
    assert.match(b.notes.join(' '), /1 to 3 added locales/);
});

test('add-on tiers price from the selected tier', () => {
    const b = run({ analyze: 1, optimize: 0 });
    assert.equal(line(b, 'analyze').first, 29 * 12);
    assert.equal(line(b, 'optimize').first, 299 * 12);
});

test('cleanNumber turns bad typing into 0 and caps absurd values', () => {
    assert.equal(cleanNumber(''), 0);
    assert.equal(cleanNumber('-5'), 0);
    assert.equal(cleanNumber('abc'), 0);
    assert.equal(cleanNumber('1e12'), 100_000_000);
});

test('calculator prices match the dated spec facts the post shows', () => {
    const checkedDates = new Set();
    const valueFor = (id) => {
        const { verifiedAt, value } = specs[id];
        assert.match(verifiedAt, /^\d{4}-\d{2}-\d{2}$/, id);
        checkedDates.add(verifiedAt);
        return value;
    };
    const num = (id) => Number(valueFor(id).replace(/[^0-9.]/g, ''));
    const site = (id) => pricing.sitePlans.find((p) => p.id === id);
    const ws = (id) => pricing.workspacePlans.find((p) => p.id === id);
    assert.equal(site('basic').yearly, num('webflow-basic-price'));
    assert.equal(site('basic').monthly, num('webflow-basic-monthly-price'));
    assert.equal(site('premium').yearly, num('webflow-premium-price'));
    assert.equal(site('premium').monthly, num('webflow-premium-monthly-price'));
    assert.equal(site('team').yearly, num('webflow-team-price'));
    assert.equal(ws('core').yearly, num('webflow-core-price'));
    assert.equal(ws('growth').yearly, num('webflow-growth-price'));
    const has = (id, ...amounts) => {
        const value = valueFor(id);
        for (const a of amounts) assert.ok(value.includes('$' + a.toLocaleString('en-US')), id + ' lacks $' + a);
    };
    for (const p of pricing.ecommercePlans) has('webflow-ecommerce-plan-prices', p.yearly, p.monthly);
    for (const id of ['freelancer', 'agency']) { const w = ws(id); has('webflow-freelancer-agency-workspace-prices', w.yearly, w.monthly); }
    has('webflow-seat-prices', pricing.seats.full.yearly, pricing.seats.full.monthly, pricing.seats.limited.yearly, pricing.seats.limited.monthly);
    for (const label of ['100 GB', '500 GB', '1 TB', '2.5 TB']) {
        const b = pricing.bandwidth.find((x) => x.label === label);
        has('webflow-premium-bandwidth-tiers', b.yearly, b.monthly);
    }
    // Individual prices can be rechecked between full calculator snapshots.
    // Keep the snapshot tied to the oldest shared price, including monthly rates.
    assert.equal(pricing.checked, [...checkedDates].sort()[0], 'Calculator date must match the oldest shared price check');
});
