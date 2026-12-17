/**
 * The Website Cost Check connector (/api/mcp). Pins the quote comparison to the same figures the
 * webflow-true-cost post publishes, and the platform-price freshness flag to the spec guard's rule.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { compareQuote, planMetrics, platformFacts, quartiles, PLATFORMS } from '../costCheck.ts';

const data = (f) => JSON.parse(fs.readFileSync(path.join(import.meta.dirname, '../../../data', f), 'utf8'));
const INDEX = data('webflow-partner-price-index.json');
const SUMMARY = data('webflow-partner-prices.json');

test('median and middle half match the published summary for every group', () => {
    for (const [group, s] of Object.entries(SUMMARY.summary)) {
        const prices = INDEX.groups[group].flatMap(([p, n]) => Array(n).fill(p));
        assert.equal(prices.length, s.n, group);
        assert.deepEqual(quartiles(prices), [s.q1, s.median, s.q3], group);
    }
    assert.equal(INDEX.collected, SUMMARY.collected);
});

test('the partner data date is the one the spec guard watches (60-day recheck)', () => {
    const fact = data('spec-facts.json').specs['webflow-partner-starting-prices'];
    assert.equal(fact.verifiedAt, INDEX.collected, 'Re-ran collect.py? Update webflow-partner-starting-prices in spec-facts.json to the new date.');
    const all = SUMMARY.summary.all;
    assert.match(fact.value, new RegExp(`median \\$${all.median.toLocaleString('en-US')}, middle half \\$${all.q1.toLocaleString('en-US')} to \\$${all.q3.toLocaleString('en-US')}`));
});

test('share below matches the published "under $X" figures', () => {
    for (const [limit, pct] of Object.entries(SUMMARY.percentUnder)) {
        assert.equal(Math.round(compareQuote(INDEX, Number(limit)).comparisons[0].percentBelow), pct, limit);
    }
});

test('country and partner type add comparisons; thin countries fall back to outside the US', () => {
    const uk = compareQuote(INDEX, 7500, { country: ' united kingdom ', partnerType: 'agency' });
    assert.deepEqual(uk.comparisons.map((c) => c.group), ['all', 'agency', 'United Kingdom']);
    assert.deepEqual(uk.notes.length, 1);
    assert.match(uk.notes[0], /no combined group, such as agency partners in United Kingdom only/);
    assert.equal(compareQuote(INDEX, 7500, { country: 'USA' }).comparisons[1].group, 'us');
    const thin = compareQuote(INDEX, 7500, { country: 'Iceland' });
    assert.equal(thin.comparisons[1].group, 'outsideUs');
    assert.match(thin.notes[0], /no separate group for Iceland/);
    for (const name of ['UK', 'England', 'Great Britain']) assert.equal(compareQuote(INDEX, 7500, { country: name }).comparisons[1].group, 'United Kingdom', name);
    assert.equal(compareQuote(INDEX, 7500, { country: 'U.S.' }).comparisons[1].group, 'us');
    assert.match(thin.whatThisMeasures, /cannot say whether a quote is fair/);
});

test('app plans list every usage figure they bill on, so a missing one can be flagged', () => {
    const apps = Object.fromEntries(data('shopify-app-pricing.json').apps.map((a) => [a.id, a]));
    const plan = (app, id) => apps[app].plans.find((p) => p.id === id);
    assert.deepEqual(planMetrics(plan('recharge', 'starter')).sort(), ['renewalOrders', 'renewalRevenue']);
    assert.deepEqual(planMetrics(plan('loox', 'convert')), ['orders']);
    assert.deepEqual(planMetrics({}), []);
});

test('at-or-below includes listings priced exactly at the amount', () => {
    const c = compareQuote(INDEX, 5000).comparisons[0];
    assert.ok(c.percentAtOrBelow > c.percentBelow);
});

test('platform facts carry their date and source, and go due after reviewDays (default 90)', () => {
    const facts = {
        a: { vendor: 'Wix', label: 'A', value: '$1', verifiedAt: '2026-10-01', reviewDays: 30, source: 'https://wix.com' },
        b: { vendor: 'Wix', label: 'B', value: '$2', verifiedAt: '2026-10-01', source: 'https://wix.com' },
        c: { vendor: 'Vercel', label: 'C', value: '$3', verifiedAt: '2026-10-01', source: 'https://vercel.com' },
    };
    const out = platformFacts(facts, 'wix', new Date('2026-12-06'));
    assert.deepEqual(out.map((f) => [f.label, f.dueForRecheck, f.checkedOn]), [['A', true, '2026-10-01'], ['B', false, '2026-10-01']]);
});

test('every platform the connector accepts has at least one dated fact', () => {
    const specs = data('spec-facts.json').specs;
    for (const p of PLATFORMS) assert.ok(platformFacts(specs, p, new Date()).length > 0, `no facts for ${p}`);
});
