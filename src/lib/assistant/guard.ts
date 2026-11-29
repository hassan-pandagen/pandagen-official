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
  const allowed = new Set([...numbers(source), ...words.map((w) => String(NUMBER_WORDS[w]))]);
  return [...new Set(numbers(answer))].filter((n) => !allowed.has(n));
}

// 3 Oct 2026: asked "Will you get us to number one on Google?", the model
// added "Our monthly AI SEO services start at $500" despite NO_PRICES. The
// number check can't catch that (the figure is real), so when the visitor
// hasn't asked about cost, any sentence carrying a price is dropped here.
export const PRICE = /[$€£]\s?\d|\b\d[\d,.]*\s?(usd|dollars?|euros?)\b/i;

export function withoutPrices(answer: string): string {
  return answer
    .split(/(?<=[.!?])\s+/)
    .filter((sentence) => !PRICE.test(sentence))
    .join(" ")
    .trim();
}
