/**
 * The checks that stop the website assistant showing a visitor a price or figure our pages
 * don't state (src/lib/assistant/guard.ts). A wrong price is worse than no answer, so a
 * change that switches either check off must fail here.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { BOOKING_SYSTEM, COST, PRICE, ungroundedNumbers, withoutPageTalk, withoutPrices } from '../guard.ts';

const pricing = [{ title: 'Pricing', text: 'Custom builds start at $1,500 and take two to four weeks. 30% deposit.' }];

test('numbers on our pages pass, in any common format', () => {
  assert.deepEqual(ungroundedNumbers('From $1500, about 2 to 4 weeks, with a 30 percent deposit.', pricing, []), []);
  assert.deepEqual(ungroundedNumbers('Desde 1.500 $.', pricing, []), []);
  assert.deepEqual(ungroundedNumbers('À partir de 1 500 $.', pricing, []), []);
});

test('an invented figure is caught', () => {
  assert.deepEqual(ungroundedNumbers('A store costs $999 and takes 6 weeks.', pricing, []), ['999', '6']);
});

test('a time on our pages passes in 24-hour form, and another time does not', () => {
  const hours = [{ title: 'Hours', text: 'Monday to Friday, 9 a.m. to 5 p.m. Eastern Time.' }];
  assert.deepEqual(ungroundedNumbers('Montag bis Freitag, 9 bis 17 Uhr.', hours, []), []);
  assert.deepEqual(ungroundedNumbers('Montag bis Freitag, 9 bis 18 Uhr.', hours, []), ['18']);
});

test("the visitor's own numbers count as grounded", () => {
  assert.deepEqual(ungroundedNumbers('For your 40 products, start at $1,500.', pricing, [{ content: 'I have 40 products' }]), []);
});

test('a handoff to a founder does not start with what our pages leave out', () => {
  assert.equal(
    withoutPageTalk("Yes, we can. Our pages don't cover logo design, so Hassan, our lead engineer, can tell you more."),
    'Yes, we can. Hassan, our lead engineer, can tell you more.',
  );
  assert.equal(
    withoutPageTalk(`Our pages don't use "custom Shopify" as a single product, but there are two common meanings.`),
    'There are two common meanings.',
  );
  const fine = 'Our website runs on Next.js. Hassan can show you, so ask him.';
  assert.equal(withoutPageTalk(fine), fine);
});

test('price sentences are dropped when the visitor did not ask about cost', () => {
  assert.equal(
    withoutPrices('Nobody can promise rankings. Our SEO plans start at $500. We protect what you have.'),
    'Nobody can promise rankings. We protect what you have.',
  );
  assert.ok(PRICE.test('it costs 500 dollars'));
  assert.ok(!PRICE.test('it takes 2 to 4 weeks'));
});

// 28 Dec 2026: "Do you do SEO?" answered "Yes. Nobody can guarantee rankings, but the report shows...".
test('the sentence that answers the question loses its price, not its content', () => {
  const rest = 'Nobody can guarantee rankings.';
  assert.equal(
    withoutPrices(`Yes. The Website Care & SEO Plan, from $500 a month, includes on-page SEO and 4 blog posts. ${rest}`),
    `Yes. The Website Care & SEO Plan includes on-page SEO and 4 blog posts. ${rest}`,
  );
  assert.equal(
    withoutPrices(`Our SEO + Google Ads Plan starts at $1,300 a month and adds Google Ads management. ${rest}`),
    `Our SEO + Google Ads Plan adds Google Ads management. ${rest}`,
  );
  assert.equal(
    withoutPrices(`Our Website Care & SEO Plan starts at $500 a month. It covers on-page SEO and a monthly report. ${rest}`),
    `Our Website Care & SEO Plan covers on-page SEO and a monthly report. ${rest}`,
  );
  const mostlyPrice = 'A 40 page site falls in our Scale tier, which starts at $5,000 with the exact price in your quote. Yes, we can help.';
  assert.equal(withoutPrices(mostlyPrice), mostlyPrice);
});

// 28 Dec 2026: an answer lost its price sentence whenever the question's wording wasn't recognised.
test('questions about money are recognised, so their answers keep the price', () => {
  for (const q of [
    'How much is a website?',
    'And a 40 page website, what does that start at?',
    "We're a nonprofit. What do you charge for a website?",
    'Is hosting free?',
    'What is the cheapest way to build a small-business website?',
    'Do you do payment plans or deposits?',
    'Can I pay in parts?',
    'Do I have to pay a monthly subscription after launch?',
    'Can you give me a ballpark?',
    'Do you offer discounts for nonprofits?',
    "What's in your care plan?",
    'Do you have monthly packages?',
    'how do I pay you?',
  ]) assert.ok(COST.test(q), q);
});

test('questions about something else are not', () => {
  for (const q of [
    'Will you get us to number one on Google?',
    'I have a slow WordPress site with about 40 pages and a booking form, and I want it rebuilt. Can you help?',
    'I want my customers to pay online',
    'Feel free to look at my site first',
    'Can I see your work?',
  ]) assert.ok(!COST.test(q) && !BOOKING_SYSTEM.test(q), q);
});

test('a booking system or portal always gets its starting price', () => {
  for (const q of [
    'I need a new website with online booking',
    'with online class registration and payments',
    'Can my customers book appointments online?',
    'Can you build a customer portal with logins?',
    'New website for my gym, members should book classes and pay online',
    'Can my clients book a time with me online?',
    'I want a site with class booking',
  ]) assert.ok(BOOKING_SYSTEM.test(q), q);
  for (const q of ['Can I book a call with you?', 'Can I book a quick call with you online?']) assert.ok(!BOOKING_SYSTEM.test(q), q);
});
