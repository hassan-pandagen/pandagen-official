/**
 * The checks that stop the website assistant showing a visitor a price or figure our pages
 * don't state (src/lib/assistant/guard.ts). A wrong price is worse than no answer, so a
 * change that switches either check off must fail here.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { PRICE, ungroundedNumbers, withoutPrices } from '../guard.ts';

const pricing = [{ title: 'Pricing', text: 'Custom builds start at $1,500 and take two to four weeks. 30% deposit.' }];

test('numbers on our pages pass, in any common format', () => {
  assert.deepEqual(ungroundedNumbers('From $1500, about 2 to 4 weeks, with a 30 percent deposit.', pricing, []), []);
  assert.deepEqual(ungroundedNumbers('Desde 1.500 $.', pricing, []), []);
  assert.deepEqual(ungroundedNumbers('À partir de 1 500 $.', pricing, []), []);
});

test('an invented figure is caught', () => {
  assert.deepEqual(ungroundedNumbers('A store costs $999 and takes 6 weeks.', pricing, []), ['999', '6']);
});

test("the visitor's own numbers count as grounded", () => {
  assert.deepEqual(ungroundedNumbers('For your 40 products, start at $1,500.', pricing, [{ content: 'I have 40 products' }]), []);
});

test('price sentences are dropped when the visitor did not ask about cost', () => {
  assert.equal(
    withoutPrices('Nobody can promise rankings. Our SEO plans start at $500. We protect what you have.'),
    'Nobody can promise rankings. We protect what you have.',
  );
  assert.ok(PRICE.test('it costs 500 dollars'));
  assert.ok(!PRICE.test('it takes 2 to 4 weeks'));
});
