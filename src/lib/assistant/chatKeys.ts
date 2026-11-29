import { createHmac, timingSafeEqual } from "node:crypto";

// The key a visitor's browser holds for one Slack thread, so nobody can read or post
// into a conversation they didn't start (src/app/api/live-chat/route.ts). Moved here
// 29 Nov 2026 so it can be tested (__tests__/chatKeys.test.mjs).

export type ChatKind = "live" | "watch";

export function chatKey(thread: string, kind: ChatKind, secret: string): string {
  const scope = kind === "watch" ? `watch:${thread}` : `live-chat:${thread}`;
  return createHmac("sha256", secret).update(scope).digest("base64url").slice(0, 32);
}

export function validChatKey(thread: string, key: unknown, kind: ChatKind, secret: string): boolean {
  if (!/^\d+\.\d+$/.test(thread) || typeof key !== "string") return false;
  const expected = Buffer.from(chatKey(thread, kind, secret));
  const given = Buffer.from(key);
  return expected.length === given.length && timingSafeEqual(expected, given);
}
