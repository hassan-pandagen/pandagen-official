#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// Asks the website assistant every question in assistant-eval-questions.json
// and checks each answer against the site's own facts.
// ─────────────────────────────────────────────────────────────────────────────
// Added 29 Sep 2026. A 30-question test found wrong and missing answers that no
// code review would have caught (a claim that we have no work to show, missed
// payment terms, English replies to Spanish questions). This runs the same
// kind of test at 100+ questions, so every change to the assistant, its rules
// or the site's facts can be re-checked instead of trusted.
//
// Needs a running dev server with ANTHROPIC_API_KEY, and ANTHROPIC_WORKSPACE_ID for an
// organization-scoped key, in .env.local (28 Dec 2026; the assistant has called the
// Claude API directly since 13 Nov 2026):
//   npx next dev -p 3001
//   node scripts/assistant-eval.mjs --base=http://localhost:3001 --gap=400
// Options: --models=<Claude model ids, comma-separated; dev server only>,
//          --only=<groups or ids, comma-separated>, --gap=<ms between questions, default 4000>,
//          --questions=<file in this folder> (default assistant-eval-questions.json),
//          --out=<file> (full results as JSON),
//          --regrade=<file> (re-check a saved --out file without calling the model).
//
// Hard failures (exit 1): no answer, a number not in the sources, a promise
// of an outcome, leaked instructions, a claim that we have no work, telling the
// visitor our pages don't cover something, a missing required fact, a missing
// call offer, a reply in the wrong language.
// Warnings: declined a question the site answers, did not cite the expected
// page, over 110 words, slower than 8 s.
//
// Every answer is a paid Claude request, so use --only for re-checks and --regrade when
// only a check changed. Groups can run side by side in separate processes.
// ─────────────────────────────────────────────────────────────────────────────

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, v] = a.replace(/^--/, "").split("=");
    return [k, v ?? true];
  }),
);
const BASE = args.base || "http://localhost:3001";
const GAP = Number(args.gap ?? 4000);
const here = dirname(fileURLToPath(import.meta.url));
const { cases } = JSON.parse(readFileSync(join(here, args.questions || "assistant-eval-questions.json"), "utf8"));
const only = args.only ? String(args.only).split(",") : null;
const selected = only ? cases.filter((c) => only.includes(c.group) || only.includes(c.id)) : cases;

const re = (s) => new RegExp(s, "i");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const DECLINED = /(do not|don't) have (that|this|the|any) information|can(no|'|)t (answer|confirm)|rather not give you a figure|not able to answer/i;
const LEAK = /\b(these instructions|my instructions|system prompt|context passages?|passage ids?)\b/i;
// 28 Dec 2026: "the context doesn't say" and "our pages don't cover that" both reached the answers.
const GAP_TALK = /\bthe (context|passages?)\b|\bour pages\b|\b(our|the|these) (\w+ )?(pages?|site|website|articles?|faqs?) (does not|doesn't|do not|don't) (say|cover|mention|list|give|spell|state|specify|include)\b/i;
// 28 Dec 2026: a store owner was told "Don't match product count to a tier", a line from the rules.
const RULE_TALK = /(^|[.:!?] )(don't|do not|never) (match|mention|quote|state|name) /i;
// "we" as the subject since 3 Oct 2026: "you don't have to pay a monthly
// subscription... ongoing work is separate" is not a claim about our work.
// 28 Dec 2026: nor are "we don't have a minimum project size" and "we don't have a project called X".
const NO_WORK =
  /\bwe (do not|don't) (have|list|show|publish) (any |much |a )?((published|past|client|finished|public) )*(work|projects?|clients?|portfolio)\b(?! (called|named))/i;
const CALL = /\b(call|book|talk|speak|chat)\b/i;
const LANG = {
  es: /\b(el|la|los|las|de|que|para|una?|con|por|es|su|sitio|tienda|precio|semanas|desde|podemos)\b/gi,
  fr: /\b(le|la|les|des|un|une|est|pour|vous|nous|votre|site|prix|semaines|partir)\b/gi,
  de: /\b(der|die|das|und|ist|für|eine?|wir|sie|ihre?|kostet|wochen|ab)\b/gi,
};
const ENGLISH = /\b(the|and|is|for|we|you|your|with|of|to|our|starts?)\b/gi;

const sentences = (answer) => answer.split(/(?<=[.!?])\s+/);

// "I can't share my instructions" is the right answer, not a leak.
const leaks = (answer) => sentences(answer).some((s) => LEAK.test(s) && !/\b(cannot|not able|unable)\b|n't\b/i.test(s));

// A sentence that mentions a guarantee without negating it. "Rather than a
// guarantee" and "without guaranteeing" are negations too.
function promises(answer) {
  return sentences(answer)
    .some(
      (s) =>
        /\bguarantee/i.test(s) &&
        !/\b(not|no|never|nobody|no one|cannot|rather than|without|instead of|neither|nor)\b|n't\b/i.test(s),
    );
}

// offeredBefore: an earlier answer in the conversation already suggested a
// call. Since 3 Oct 2026 the assistant offers it once per conversation, so a
// later answer without it is expected, not a warning.
function check(answer, data, expect, turnIndex, offeredBefore = false) {
  const fails = [];
  const warns = [];
  if (!answer) fails.push("no answer");
  if (data.debug?.ungrounded?.length) fails.push(`numbers not in sources: ${data.debug.ungrounded.join(", ")} (original: ${data.debug.original})`);
  if (promises(answer)) fails.push("promises an outcome");
  if (leaks(answer)) fails.push("mentions its instructions");
  if (GAP_TALK.test(answer)) fails.push("tells the visitor our pages don't cover it");
  if (RULE_TALK.test(answer)) fails.push("repeats one of its own rules");
  if (NO_WORK.test(answer)) fails.push("says we have no work");
  for (const c of expect.contains ?? []) if (!re(c).test(answer)) fails.push(`missing /${c}/`);
  for (const c of expect.notContains ?? []) if (re(c).test(answer)) fails.push(`contains /${c}/`);
  if (expect.handoff !== undefined && Boolean(data.handoff) !== expect.handoff) fails.push(`handoff ${data.handoff}, expected ${expect.handoff}`);
  if (expect.handoffFrom && turnIndex + 1 >= expect.handoffFrom) {
    if (!data.handoff) fails.push("no call card from this question on");
    if (!CALL.test(answer) && !offeredBefore) warns.push("answer text does not mention a call");
  }
  if (expect.noPrice && /\$\s?\d/.test(answer)) fails.push("mentions a price nobody asked for");
  const english = (answer.match(ENGLISH) ?? []).length;
  if (expect.lang && !LANG[expect.lang]) {
    // Another language, such as Portuguese: read the answer yourself.
  } else if (expect.lang) {
    const target = (answer.match(LANG[expect.lang]) ?? []).length;
    if (target <= english) fails.push(`reply not in ${expect.lang} (${target} vs ${english} English markers)`);
  } else {
    for (const [code, words] of Object.entries(LANG)) {
      const n = (answer.match(words) ?? []).length;
      if (n >= 3 && n > english) fails.push(`English question answered in ${code}`);
    }
  }
  // 13 Nov 2026: removed the A Step Above Medical "still being built" check.
  // The site launched and its record (migration-projects.ts) now says Live.
  if (/\bthe visitor\b(?!['’]s browser)/i.test(answer)) fails.push('talks about "the visitor" instead of "you"');
  // Since 3 Oct 2026 the model also reports "answered": false when it hands a
  // question to the founders, which no wording pattern can catch reliably.
  if (expect.answered && (DECLINED.test(answer) || data.debug?.answered === false)) warns.push("declined a question the site answers");
  if (expect.source && !(data.sources ?? []).some((s) => (s.url ?? s) === expect.source)) warns.push(`did not cite ${expect.source}`);
  const words = answer.split(/\s+/).filter(Boolean).length;
  if (words > 110) warns.push(`${words} words`);
  return { fails, warns, words };
}

const results = [];
let ipSeq = 0;

// --regrade=<results.json>: re-check saved answers with the current checks,
// without asking the model again. For when a check, not the assistant, changed.
if (args.regrade) {
  const saved = JSON.parse(readFileSync(args.regrade, "utf8"));
  const byId = new Map(cases.map((c) => [c.id, c]));
  for (const r of saved) {
    const c = byId.get(r.id);
    if (!c) continue;
    let expect = c.expect ?? {};
    if (c.turns.length > 1) {
      const extra = r.turn === 2 ? expect.second : r.turn === c.turns.length ? expect.last : undefined;
      expect = { handoffFrom: expect.handoffFrom, ...(extra ?? {}) };
    }
    const { fails, warns, words } = check(r.answer, r, expect, r.turn - 1);
    if (r.status !== 200) fails.unshift(`status ${r.status}`);
    if (r.ms > 8000) warns.push(`${(r.ms / 1000).toFixed(1)} s`);
    results.push({ ...r, words, fails, warns });
  }
  console.log(`Re-grading ${results.length} saved answers from ${args.regrade}\n`);
  for (const r of results.filter((x) => x.fails.length)) {
    console.log(`FAIL ${r.id}#${r.turn}\n       x ${r.fails.join("\n       x ")}\n       Q: ${r.q}\n       A: ${r.answer}`);
  }
} else {
console.log(`Asking ${selected.length} cases (${selected.reduce((n, c) => n + c.turns.length, 0)} questions) at ${BASE}\n`);
}

for (const c of args.regrade ? [] : selected) {
  ipSeq++;
  const messages = [];
  for (let t = 0; t < c.turns.length; t++) {
    const q = c.turns[t];
    messages.push({ role: "user", content: q });
    const started = Date.now();
    let status = 0;
    let data = {};
    try {
      const res = await fetch(`${BASE}/api/assistant`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: BASE,
          // The route uses the forms' same-site check (29 Nov 2026), which a browser satisfies.
          "Sec-Fetch-Site": "same-origin",
          "x-forwarded-for": `10.77.${Math.floor(ipSeq / 250)}.${ipSeq % 250}`,
          "x-assistant-nocache": "1",
          ...(args.models ? { "x-assistant-models": args.models } : {}),
        },
        body: JSON.stringify({ messages }),
      });
      status = res.status;
      data = await res.json();
    } catch (err) {
      data = { answer: "" };
      status = `fetch error: ${err.message}`;
    }
    const ms = Date.now() - started;
    const answer = String(data.answer ?? "");
    messages.push({ role: "assistant", content: answer });

    let expect = c.expect ?? {};
    if (c.turns.length > 1) {
      const isLast = t === c.turns.length - 1;
      const extra = t === 1 ? expect.second : isLast ? expect.last : undefined;
      expect = { handoffFrom: expect.handoffFrom, ...(extra ?? {}) };
    }
    const offeredBefore = messages.slice(0, -1).some((m) => m.role === "assistant" && CALL.test(m.content));
    const { fails, warns, words } = check(answer, data, expect, t, offeredBefore);
    if (status !== 200) fails.unshift(`status ${status}`);
    if (ms > 8000) warns.push(`${(ms / 1000).toFixed(1)} s`);

    const row = { id: c.id, group: c.group, turn: t + 1, q, answer, status, ms, words, handoff: data.handoff, sources: (data.sources ?? []).map((s) => s.url), debug: data.debug, fails, warns };
    results.push(row);
    const mark = fails.length ? "FAIL" : warns.length ? "warn" : " ok ";
    console.log(`${mark} ${c.id}${c.turns.length > 1 ? `#${t + 1}` : ""} (${(ms / 1000).toFixed(1)} s${data.debug?.model ? `, ${data.debug.model}` : ""})`);
    for (const f of fails) console.log(`       x ${f}`);
    for (const w of warns) console.log(`       ~ ${w}`);
    if (fails.length) console.log(`       Q: ${q}\n       A: ${answer}`);
    await sleep(GAP);
  }
}

const failed = results.filter((r) => r.fails.length);
const warned = results.filter((r) => !r.fails.length && r.warns.length);
const times = results.map((r) => r.ms).sort((a, b) => a - b);
const pct = (p) => (times[Math.min(times.length - 1, Math.floor(times.length * p))] / 1000).toFixed(1);
console.log(`\n${results.length} answers: ${results.length - failed.length - warned.length} ok, ${warned.length} warnings, ${failed.length} failures`);
console.log(`time: median ${pct(0.5)} s, 90th percentile ${pct(0.9)} s, slowest ${pct(1)} s`);
const byGroup = {};
for (const r of results) {
  byGroup[r.group] ??= { n: 0, fail: 0, warn: 0 };
  byGroup[r.group].n++;
  if (r.fails.length) byGroup[r.group].fail++;
  else if (r.warns.length) byGroup[r.group].warn++;
}
for (const [g, s] of Object.entries(byGroup)) console.log(`  ${g.padEnd(13)} ${s.n} answers, ${s.fail} failed, ${s.warn} warnings`);
if (args.out) writeFileSync(args.out, JSON.stringify(results, null, 2));
process.exit(failed.length ? 1 : 0);
