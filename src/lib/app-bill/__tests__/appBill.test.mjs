/**
 * The Shopify app bill calculator (blog post shopify-app-costs-real-monthly-bill).
 *
 * The same engine prices the post's worked example and the interactive calculator, so
 * these pin the arithmetic a merchant would check by hand, and they fail when the
 * calculator's plans drift from the dated prices in spec-facts.json that the post's
 * table shows.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { priceApp, totalBill, resolvePlan, cleanNumber, gatewayFee } from '../appBill.ts';

const root = path.resolve(import.meta.dirname, '../../../..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'src/data/shopify-app-pricing.json'), 'utf8'));
const specFile = JSON.parse(fs.readFileSync(path.join(root, 'src/data/spec-facts.json'), 'utf8'));
const specs = specFile.specs ?? specFile;
const app = (id) => data.apps.find((a) => a.id === id);

const EXAMPLE = { orders: 300, profiles: 450, renewalRevenue: 3000, renewalOrders: 90, tickets: 40, sms: 0, conversations: 0, sales: 12000, gateway: 'shopify-payments' };
const inputs = (over = {}) => ({ ...EXAMPLE, ...over });

test('the worked example store totals $351 a month', () => {
  const selection = {
    'klaviyo-email': { on: true, plan: 'email' }, judgeme: { on: true, plan: 'awesome' }, smile: { on: true, plan: 'essential' },
    gorgias: { on: true, plan: 'starter' }, vitals: { on: true }, recharge: { on: true, plan: 'starter' },
  };
  const bill = totalBill(data.apps, selection, inputs(), data.gateway.rates, false);
  // Recharge: $149 + 1.5% of $3,000 ($45) + 90 x $0.20 ($18) = $212; Vitals at 300 orders is Growth, $79.
  assert.equal(bill.results.recharge.monthly, 212);
  assert.equal(bill.results.vitals.plan.id, 'growth');
  assert.equal(bill.monthly, 20 + 15 + 15 + 10 + 79 + 212);
  assert.equal(bill.yearly, 351 * 12);
});

test('included allowances bill overage in the published blocks', () => {
  assert.equal(priceApp(app('gorgias'), 'starter', inputs({ tickets: 120 })).monthly, 38);
  assert.equal(priceApp(app('gorgias'), 'basic', inputs({ tickets: 350 })).monthly, 60 + 40);
  assert.equal(priceApp(app('gorgias'), 'basic', inputs({ tickets: 300 })).monthly, 60);
  assert.equal(priceApp(app('smile'), 'growth', inputs({ orders: 2650 })).monthly, 199 + 40);
  assert.equal(priceApp(app('loox'), 'convert', inputs({ orders: 300 })).monthly, 49.99);
  assert.equal(priceApp(app('loox'), 'convert', inputs({ orders: 301 })).monthly, 99.99);
});

test('Postscript applies its minimum spend before carrier fees', () => {
  const low = priceApp(app('postscript'), 'starter', inputs({ sms: 1000 }));
  assert.equal(low.monthly, 53.35);
  assert.equal(priceApp(app('postscript'), 'starter', inputs({ sms: 0 })).monthly, 49);
  assert.equal(priceApp(app('postscript'), 'growth', inputs({ sms: 20000 })).monthly, 347);
});

test('Vitals follows the order count, and goes unpriced above its published plans', () => {
  assert.equal(resolvePlan(app('vitals'), undefined, inputs({ orders: 200 })).id, 'starter');
  assert.equal(resolvePlan(app('vitals'), 'starter', inputs({ orders: 201 })).id, 'growth');
  const big = priceApp(app('vitals'), undefined, inputs({ orders: 5001 }));
  assert.equal(big.plan.id, 'enterprise');
  assert.equal(big.monthly, null);
});

test('an app with no published price counts as unpriced until a price is entered', () => {
  const sel = { attentive: { on: true } };
  assert.equal(totalBill(data.apps, sel, inputs(), data.gateway.rates, false).unpriced, 1);
  const entered = totalBill(data.apps, { attentive: { on: true, custom: 250 } }, inputs(), data.gateway.rates, false);
  assert.equal(entered.unpriced, 0);
  assert.equal(entered.monthly, 250);
});

test('going over a plan limit names the next plan that fits', () => {
  const r = priceApp(app('smile'), 'essential', inputs({ orders: 800 }));
  assert.match(r.warnings.join(' '), /Standard \(\$79\.00\)/);
  const k = priceApp(app('klaviyo-email'), 'email', inputs({ profiles: 4000 }));
  assert.match(k.warnings.join(' '), /over 500 profiles/);
});

test('Loox Beginner flags cumulative eligibility without treating it as a monthly limit', () => {
  const beginner = priceApp(app('loox'), 'beginner', inputs({ orders: 700 }));
  assert.equal(beginner.plan.limit, undefined);
  assert.equal(beginner.monthly, 0);
  assert.equal(beginner.warnings.length, 1);
  assert.match(beginner.warnings[0], /500 fulfilled orders in total/);
});

test('third-party gateways add Shopify fee; yearly billing uses published yearly prices', () => {
  assert.equal(gatewayFee(inputs({ gateway: 'basic' }), data.gateway.rates).monthly, 240);
  assert.equal(gatewayFee(inputs(), data.gateway.rates).monthly, 0);
  const sel = { gorgias: { on: true, plan: 'basic' } };
  assert.equal(totalBill(data.apps, sel, inputs({ tickets: 0 }), data.gateway.rates, true).yearly, 600);
  assert.equal(totalBill(data.apps, sel, inputs({ tickets: 0 }), data.gateway.rates, false).yearly, 720);
});

test('typed values are cleaned', () => {
  assert.equal(cleanNumber(-5), 0);
  assert.equal(cleanNumber('abc'), 0);
  assert.equal(cleanNumber('12'), 12);
  assert.equal(cleanNumber(1e12), 100_000_000);
});

// Same rendering as spec-facts.ts: {key:$} money, {key:%} percent, {key:¢} cents.
function rendered(spec) {
  return spec.value.replace(/\{(\w+)(?::([$%¢]))?\}/g, (_, k, f) => {
    const n = spec.amounts[k];
    if (f === '$') return Number.isInteger(n) ? `$${n.toLocaleString('en-US')}` : `$${n.toFixed(2)}`;
    if (f === '%') return `${n}%`;
    if (f === '¢') return `${Math.round(n * 100)}¢`;
    return n.toLocaleString('en-US');
  });
}

test('every calculator plan price matches the dated price the post shows', () => {
  for (const a of data.apps) {
    const spec = specs[a.specId];
    assert.ok(spec, `${a.id}: no spec-facts entry ${a.specId}`);
    assert.equal(spec.verifiedAt, data.checked, `${a.id}: spec ${a.specId} was checked ${spec.verifiedAt}, the calculator ${data.checked}; recheck both together`);
    const text = rendered(spec);
    for (const p of a.plans) {
      if (p.quote || p.base === 0) continue;
      const shown = Number.isInteger(p.base) ? `$${p.base.toLocaleString('en-US')}` : `$${p.base.toFixed(2)}`;
      assert.ok(text.includes(shown), `${a.id} ${p.name}: ${shown} is not in spec ${a.specId}: "${text}"`);
    }
    assert.match(a.listing, /^https:\/\/apps\.shopify\.com\//);
  }
  const gw = specs[data.gateway.specId];
  for (const [plan, rate] of Object.entries(data.gateway.rates)) {
    assert.ok(rendered(gw).includes(`${rate}%`), `gateway ${plan}: ${rate}% not in spec`);
  }
});
