// Spots an email or phone number a visitor types into the assistant, so the chat can pass
// it to Hassan as a lead (src/components/assistant/AskAssistant.tsx). Moved here 29 Nov 2026
// so it can be tested (__tests__/contact.test.mjs).

const EMAIL_IN_TEXT = /[^\s@<>()"',;]+@[^\s@<>()"',;]+\.[a-z]{2,}/gi;
const PHONE_IN_TEXT = /\+?\d[\d\s().-]{6,}\d/;
const URL_IN_TEXT = /\b(?:https?:\/\/)?(?:www\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}(?:\/[^\s]*)?/i;
const PHONE_CUE = /\b(call|phone|whatsapp|number|cell|mobile|tel|text me|reach me|contact me)\b/i;
// 29 Nov 2026: "Is info@pandacodegen.com the right email?" was taken as the visitor's own
// address, and "budget is 10000-25000" as a phone number. Each sent a fake lead.
const OUR_EMAIL = /@pandacodegen\.com$/i;
const NUMBER_RANGE = /^\d{3,6}(?:\s*[-–]\s*|\s+)\d{3,6}$/;

export function contactIn(text: string): { email: string; phone: string; url: string } | null {
  const emails = text.match(EMAIL_IN_TEXT) ?? [];
  const email = emails.find((found) => !OUR_EMAIL.test(found)) ?? "";
  // Every address comes out of the text, ours included, so its domain isn't read as their website.
  const rest = emails.reduce((left, found) => left.replace(found, " "), text);
  const phoneMatch = rest.match(PHONE_IN_TEXT)?.[0] ?? "";
  // Budgets and dates ("10000-25000", "2024 2025") look like numbers too, so a number counts
  // as a phone with a + prefix or a phone word nearby, or when it is most of the message and
  // isn't shaped like a range.
  const cued = phoneMatch.trim().startsWith("+") || PHONE_CUE.test(text);
  const mostOfMessage = rest.replace(phoneMatch, "").trim().length <= 20 && !NUMBER_RANGE.test(phoneMatch.trim());
  const phone = phoneMatch.replace(/\D/g, "").length >= 7 && (cued || mostOfMessage) ? phoneMatch.trim() : "";
  if (!email && !phone) return null;
  const url = rest.replace(phoneMatch, " ").match(URL_IN_TEXT)?.[0] ?? "";
  return { email, phone, url };
}
