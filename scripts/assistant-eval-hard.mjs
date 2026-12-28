#!/usr/bin/env node
// The harder, supplementary round: assistant-eval.mjs with the questions in
// assistant-hard-questions.json. Takes the same options. 28 Dec 2026: this was a full
// copy of that script and its checks had fallen behind, so now it runs the original.
process.argv.push("--questions=assistant-hard-questions.json");
await import("./assistant-eval.mjs");
