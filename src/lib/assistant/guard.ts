// Checks run on every assistant answer before a visitor sees it. Moved out of
// src/app/api/assistant/route.ts on 29 Nov 2026 so they can be tested
// (src/lib/assistant/__tests__/guard.test.mjs); a route file may only export handlers.

// ── Number check ───────────────────────────────────────────────────────────
// Digits only, thousands separators removed, so "$1,500", "1.500 $" (Spanish),
// "1 500 $" (French, often with a narrow no-break space) and "1500" compare
// equal, and "30%" compares as 30.

function numbers(text: string): string[] {
  return (text.replace(/(\d)[\s  ](?=\d{3}(\D|$))/g, "$1").match(/\d[\d.,]*/g) ?? []).map((n) =>
    n.replace(/[.,](?=\d{3}(\D|$))/g, "").replace(/[.,]+$/, ""),
  );
}

// Our pages often write small numbers as words ("two to four weeks", "ten
// months") and the model writes them as digits, so number words in the
// passages count as their digits too.
const NUMBER_WORDS: Record<string, number> = {
  one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
  eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17,
  eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, ninety: 90, hundred: 100,
};

export function ungroundedNumbers(answer: string, context: { title: string; text: string }[], turns: { content: string }[]): string[] {
  const source = [...context.map((p) => `${p.title} ${p.text}`), ...turns.map((t) => t.content)].join(" ");
  const words = (source.toLowerCase().match(/\b[a-z]+\b/g) ?? []).filter((w) => w in NUMBER_WORDS);
  // "5 p.m." on our pages is "17 Uhr" in a German answer and "17 h" in a French one (28 Dec 2026).
  const afternoons = [...source.matchAll(/\b(\d{1,2})(?::\d\d)? ?p\.?m\b/gi)].map((m) => String((Number(m[1]) % 12) + 12));
  const allowed = new Set([...numbers(source), ...words.map((w) => String(NUMBER_WORDS[w])), ...afternoons]);
  return [...new Set(numbers(answer))].filter((n) => !allowed.has(n));
}

// ── Prices ─────────────────────────────────────────────────────────────────
// Is the visitor asking about money? "packages" and "retainer" joined on 3 Oct 2026 and "how do I
// pay you?" on 16 Dec. 28 Dec 2026: seven of 262 test answers lost their price sentence, and one its
// whole point, because the wording wasn't listed: "What does that start at?", "What do you charge
// for a website?", "Is hosting free?", "the cheapest way", "Do you do payment plans?". When you add
// a wording, add it to __tests__/guard.test.mjs too.
export const COST =
  /\b(costs?|pric(?:es?|ed|ing|ey)|how much|budgets?|afford(?:able)?|expensive|cheap(?:er|est)?|charg(?:es?|ed|ing)|(?<!feel )free|starts? (?:at|from)|spend(?:ing)?|estimates?|ballpark|dollars?|money|discounts?|quotes?|rates?|fees?|packages?|retainers?|(?:i|we) (?:(?:still|also|really|just|only|have|need|must|can|could|should|would) ){0,2}(?:to )?pay|pay(?:ing)? (?:you|for|monthly|later|up ?front|in (?:parts|full|stages))|payment (?:plans?|schedule|terms)|deposits?|instal+ments?|(?:care|seo|monthly|support|maintenance) plans?)\b|\$/i;

// The owner's rule (16 and 28 Dec 2026): a visitor who asks for online booking, registration or a
// portal is told in that answer what a booking system starts at, so those answers keep their price.
// A plain booking form, or booking a call with us, doesn't count. "Members should book classes and pay
// online" and "book a time with me online" joined on 28 Dec 2026: their answers left both prices out.
export const BOOKING_SYSTEM =
  /\b(online booking|booking (?:system|platform|software|engine)|bookings|appointments?|(?<!domain )registrations?|enrol+ments?|reservations?|(?:book|register|enrol+|schedule|reserve) (?!(?:an? )?(?:\w+ )?(?:calls?|meetings?|consultations?)\b)(?:\w+ ){0,4}online|(?:book|reserve) (?:\w+ ){0,2}(?:class(?:es)?|courses?|lessons?|sessions?|seats?|spots?|tables?|rooms?|tours?|workshops?|treatments?)|(?:class|course|lesson|table|room|tour|event) booking|portals?)\b/i;

// The rules ask the model to hand a question over without saying why, and about 1 answer in 25 still
// opens with "Our pages don't cover logo design, so Hassan can tell you...". That clause is dropped here.
// So is "Our pages don't use that as a single product, but there are two common meanings".
export function withoutPageTalk(answer: string): string {
  return answer
    .replace(/(^|[.!?]\s+)Our (?:pages|site|website)\b[^.!?]*?, (?:so|but) (?=(?:Hassan|Imran)\b)/g, "$1")
    .replace(
      /(^|[.!?]\s+)Our pages (?:(?:do|are|ca)n['’]t|do not|never)\b[^.!?]*?, (?:so|but) (\w)/g,
      (_, before: string, first: string) => before + first.toUpperCase(),
    );
}

// 3 Oct 2026: asked "Will you get us to number one on Google?", the model
// added "Our monthly AI SEO services start at $500" despite NO_PRICES. The
// number check can't catch that (the figure is real), so when the visitor
// hasn't asked about cost, any sentence carrying a price is dropped here.
export const PRICE = /[$€£]\s?\d|\b\d[\d,.]*\s?(usd|dollars?|euros?)\b/i;

// 28 Dec 2026: the price often sits in the sentence that answers the question. "Do you do SEO?" lost
// "The Website Care & SEO Plan, from $500 a month, includes on-page SEO..." and kept only the caveat.
// So the amount is cut out of a sentence like that, and the whole sentence goes only when that isn't
// possible. An answer that would lose more than half its words stays as it was: the prices are public.
const AMOUNT = String.raw`[$€£]\s?\d[\d,.]*\d(?: (?:a|per) (?:month|year))?`;
const PRICE_ASIDES = [
  new RegExp(String.raw`, (?:which )?(?:starts? |starting )?(?:at|from) ${AMOUNT},`, "gi"),
  new RegExp(String.raw` \((?:starts? |starting )?(?:at|from) ${AMOUNT}\)`, "gi"),
  new RegExp(String.raw` starts? (?:at|from) ${AMOUNT}(?:,? and(?: it)?|\. (?:It|This|They))(?= (?:also )?(?:covers?|includes?|adds?|runs?)\b)`, "gi"),
];
const wordCount = (text: string) => text.split(/\s+/).filter(Boolean).length;

export function withoutPrices(answer: string): string {
  const kept = PRICE_ASIDES.reduce((text, aside) => text.replace(aside, ""), answer)
    .split(/(?<=[.!?])\s+/)
    .filter((sentence) => !PRICE.test(sentence))
    .join(" ")
    .trim();
  return wordCount(kept) * 2 < wordCount(answer) ? answer : kept;
}
