/**
 * What the assistant treats as a visitor's contact details (src/lib/assistant/contact.ts).
 * A false match sends a fake lead to the CRM and the inbox and answers the visitor with
 * "Thanks, I've passed this to Hassan" instead of answering their question.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { contactIn } from '../contact.ts';

test('real contact details are found', () => {
  assert.equal(contactIn('jane@acme.com')?.email, 'jane@acme.com');
  assert.equal(contactIn('call me on +1 (555) 123-4567')?.phone, '+1 (555) 123-4567');
  assert.equal(contactIn('0300 1234567')?.phone, '0300 1234567');
  const both = contactIn('My site is acme.com, email jane@acme.com');
  assert.equal(both?.email, 'jane@acme.com');
  assert.equal(both?.url, 'acme.com');
});

test('our own address is not the visitor\'s', () => {
  assert.equal(contactIn('Is info@pandacodegen.com the best email for you?'), null);
  // When they give theirs too, theirs is used, and our domain is not taken as their website.
  const found = contactIn('I emailed info@pandacodegen.com from jane@acme.com');
  assert.equal(found?.email, 'jane@acme.com');
  assert.equal(found?.url, '');
});

test('budget ranges and years are not phone numbers', () => {
  assert.equal(contactIn('budget is 10000-25000'), null);
  assert.equal(contactIn('around 5000 - 8000'), null);
  assert.equal(contactIn('2024 2025'), null);
  // A phone word still makes a number count.
  assert.equal(contactIn('my number is 5550 1234')?.phone, '5550 1234');
});
