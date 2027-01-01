import test from 'node:test';
import assert from 'node:assert/strict';
import { signupCost, SIGNUP_EXAMPLE } from '../signupCost.ts';

test("the post's example: 15 not booked, $7,500 at most, 10 hours, $200, 20 bookings", () => {
    assert.deepEqual(signupCost(SIGNUP_EXAMPLE, 10000), { notBooked: 15, ceiling: 7500, hours: 10, staffCost: 200, extraBookings: 20 });
});

test('more bookings than enquiries, an empty price and part bookings', () => {
    assert.equal(signupCost({ ...SIGNUP_EXAMPLE, booked: 60 }, 10000).ceiling, 0);
    assert.equal(signupCost({ ...SIGNUP_EXAMPLE, price: 0 }, 10000).extraBookings, null);
    assert.equal(signupCost({ ...SIGNUP_EXAMPLE, price: 300 }, 10000).extraBookings, 34);
});
