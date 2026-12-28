/**
 * The website quote check (/tools/website-quote-check and the connector). Pins the data file to
 * the datasets it was built from and our own prices to the pricing FAQ.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { checkQuote, ownStartingPrice, webflowMarket } from '../costCheck.ts';

const root = path.join(import.meta.dirname, '../../../..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const DATA = JSON.parse(read('src/data/website-quote-markets.json'));
const market = (id) => DATA.markets.find((m) => m.id === id);
const sorted = (list) => [...list].sort((a, b) => a - b);

test('Fiverr prices and stated terms match gigs.csv', () => {
    const [head, ...lines] = read('docs/research/datasets/fiverr-gigs-2026-12-01/gigs.csv').trim().split(/\r?\n/).map((l) => l.split(','));
    const col = (name) => head.indexOf(name);
    for (const [id, tier] of [['fiverr', 'Fiverr'], ['fiverrPro', 'Fiverr Pro']]) {
        const rows = lines.filter((r) => r[col('tier')] === tier);
        const m = market(id);
        assert.equal(m.listings, rows.length, id);
        assert.deepEqual(m.entry, sorted(rows.map((r) => Number(r[col('basic_usd')]))), id);
        assert.deepEqual(m.top, sorted(rows.map((r) => Number(r[col('premium_usd')]))), id);
        assert.equal(m.states.ownership, rows.filter((r) => r[col('code_ownership_stated')].startsWith('yes')).length, id);
        assert.equal(m.states.support, rows.filter((r) => r[col('support_days_any_package')].startsWith('yes')).length, id);
    }
});

test('Upwork counts only website builds; agencies leave out our own profile', () => {
    const builds = read('docs/research/datasets/upwork-projects-2026-12-01/projects.csv').split(/\r?\n/).filter((l) => /^\d+,website build,/.test(l));
    assert.equal(market('upwork').listings, builds.length);
    assert.deepEqual(market('upwork').entry, sorted(builds.map((l) => Number(l.split(',')[2]))));
    const clutch = JSON.parse(read('docs/research/datasets/nextjs-agencies-2026-12-05/clutch-listings.json'));
    const others = clutch.profiles.filter((p) => p.agency !== 'PandaCodeGen');
    assert.deepEqual(market('nextjsAgency').entry, sorted(others.map((p) => p.minimumProjectSizeUsd)));
});

test('bands and at-or-below counts', () => {
    const [fiverr] = checkQuote([market('fiverr')], 450);
    assert.deepEqual([fiverr.entry.low, fiverr.entry.median, fiverr.entry.high], [70, 80, 80]);
    assert.equal(fiverr.entry.atOrBelow, 7);
    assert.equal(fiverr.top.atOrBelow, 5);
    const [agency] = checkQuote([market('nextjsAgency')], 9999);
    assert.equal(agency.entry.atOrBelow, 0);
    assert.equal(agency.top, null);
    assert.equal(checkQuote([market('fiverr')])[0].entry.atOrBelow, undefined);
});

test('the Webflow row uses the same listings as the partner comparison', () => {
    const index = JSON.parse(read('src/data/webflow-partner-price-index.json'));
    const summary = JSON.parse(read('src/data/webflow-partner-prices.json'));
    const [row] = checkQuote([webflowMarket(index)]);
    assert.equal(row.listings, summary.summary.all.n);
    assert.equal(row.entry.median, summary.summary.all.median);
});

test('our own starting prices are the ones the pricing FAQ publishes', () => {
    const faq = read('src/data/pricing-faqs.ts');
    assert.match(faq, /\$1,500 for up to 7 pages/);
    assert.match(faq, /\$3,500 for 8 to 20 pages/);
    assert.match(faq, /\$5,000 for more than 20 pages/);
    assert.deepEqual([1, 7, 8, 20, 21, 400].map((n) => ownStartingPrice(DATA.ownPricing, n).fromUsd), [1500, 1500, 3500, 3500, 5000, 5000]);
});

test('a project lands on the plan our published terms describe', async () => {
    const { estimateProject } = await import('../costCheck.ts');
    // The plan lines as company-facts.ts publishes them, read from the source file.
    const source = read('src/data/company-facts.ts');
    const terms = [...source.matchAll(/\{ label: '([^']+)', value: '((?:[^'\\]|\\.)*)' \}/g)].map(([, label, value]) => ({ label, value }));
    const plan = (input) => estimateProject(terms, input);
    assert.deepEqual([1, 7, 8, 20, 21].map((pages) => plan({ pages }).startsAtUsd), [1500, 1500, 3500, 3500, 5000]);
    assert.equal(plan({ pages: 5, moreThanOneLanguage: true }).plan, 'Scale');
    assert.equal(plan({ pages: 5, largeStore: true }).startsAtUsd, 5000);
    // 28 Dec 2026: up to 50 products, 51 to 500, more than 500. The higher of pages and products sets the plan.
    assert.deepEqual([1, 50, 51, 500, 501].map((products) => plan({ pages: 5, products }).startsAtUsd), [1500, 1500, 3500, 3500, 5000]);
    assert.equal(plan({ pages: 12, products: 20 }).plan, 'Growth');
    assert.equal(plan({ pages: 25, products: 60 }).plan, 'Scale');
    assert.equal(plan({ pages: 5, products: 30, replacesExistingSite: true }).notes.length, 0);
    const system = plan({ pages: 5, needsSystem: true });
    assert.equal(system.startsAtUsd, 10000);
    assert.equal(system.delivery, null);
    assert.match(plan({ pages: 12 }).delivery, /2 to 4 weeks/);
    assert.equal(plan({ pages: 5, replacesExistingSite: true }).notes.length, 1);
    assert.equal(plan({ pages: 12, replacesExistingSite: true }).notes.length, 0);
    // Owner, 28 Dec 2026: the $1,500 plan covers moving an old site of up to 7 pages, with its redirects.
    assert.match(plan({ pages: 5 }).includes, /moving it and redirecting its old addresses is included/);
    assert.doesNotMatch(plan({ pages: 5, replacesExistingSite: true }).notes[0], /Growth/);
    // Owner, 28 Dec 2026: setting up a blog never changes the price, but moving hundreds of old posts does.
    for (const pages of [5, 12]) assert.match(plan({ pages }).includes, /old blog with hundreds of posts gets its own price in the quote/);
    assert.match(plan({ pages: 5 }).includes, /A blog doesn\\?'t count towards the 7 pages or change the price/);
    assert.doesNotMatch(plan({ pages: 5, replacesExistingSite: true }).notes[0], /blog|posts/);
    assert.match(plan({ pages: 3 }).notAQuote, /not a quote/);
});
