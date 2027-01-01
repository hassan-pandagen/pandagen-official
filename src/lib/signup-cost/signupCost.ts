// What a form-only sign-up costs a training school each month, from the owner's own numbers.
// Used by src/components/blog/SignupCostCalculator.tsx on /blog/how-training-schools-take-signups-and-payments.
export type SignupInputs = { enquiries: number; booked: number; price: number; minutes: number; hourly: number };

// Made-up school, labelled as an example on the page.
export const SIGNUP_EXAMPLE: SignupInputs = { enquiries: 40, booked: 25, price: 500, minutes: 15, hourly: 20 };

export function signupCost(i: SignupInputs, systemPrice: number) {
    const notBooked = Math.max(0, i.enquiries - i.booked);
    const hours = (i.enquiries * i.minutes) / 60;
    return {
        notBooked,
        ceiling: notBooked * i.price, // the most they could be worth, not a forecast
        hours,
        staffCost: hours * i.hourly,
        extraBookings: i.price > 0 ? Math.ceil(systemPrice / i.price) : null,
    };
}
