// Builds src/data/related-picks.json: for each blog post, the other posts its own text links to,
// in the order the reader meets them. RelatedPosts shows these first, so the cards match what the
// article is about, and fills any gap with the topic-map ranking.
// Each post can appear as a card on at most MAX_CARDS_PER_TARGET pages, so a few popular posts
// don't take every slot (the problem the hash tie-break in topical-map.ts fixed on 4 Oct 2026).
// Re-run after adding or relinking posts: node scripts/related-picks.mjs
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const blogDir = path.join(root, "src", "app", "blog");
const CARDS = 3;
const MAX_CARDS_PER_TARGET = 8;

const blogSource = await readFile(path.join(root, "src", "data", "blog.ts"), "utf8");
const stackSource = await readFile(path.join(root, "src", "data", "stack-guides.ts"), "utf8");
const postIds = new Set([
  ...[...blogSource.matchAll(/^\s*id:\s*["']([a-z0-9-]+)["'],/gm)].map((m) => m[1]),
  // Stack guides write the id inline: "...byline, id: \"sanity-vs-wordpress\"".
  ...[...stackSource.matchAll(/byline, id:\s*["']([a-z0-9-]+)["']/g)].map((m) => m[1]),
]);

const entries = await readdir(blogDir, { withFileTypes: true });
const linksByPost = new Map();
for (const entry of entries) {
  if (!entry.isDirectory() || !postIds.has(entry.name)) continue;
  const file = path.join(blogDir, entry.name, "page.tsx");
  const source = await readFile(file, "utf8").catch(() => "");
  const seen = [];
  for (const [, id] of source.matchAll(/["'`]\/blog\/([a-z0-9-]+)\/?["'`#?]/g)) {
    if (id !== entry.name && postIds.has(id) && !seen.includes(id)) seen.push(id);
  }
  linksByPost.set(entry.name, seen);
}

// Posts with the fewest candidates choose first, so a scarce pick isn't lost to the cap.
const order = [...linksByPost.keys()].sort((a, b) => linksByPost.get(a).length - linksByPost.get(b).length || a.localeCompare(b));
const used = new Map();
const picks = {};
for (const id of order) {
  const chosen = [];
  for (const target of linksByPost.get(id)) {
    if (chosen.length === CARDS) break;
    if ((used.get(target) ?? 0) >= MAX_CARDS_PER_TARGET) continue;
    chosen.push(target);
    used.set(target, (used.get(target) ?? 0) + 1);
  }
  // The rest of the post's own links follow, uncounted: RelatedPosts uses them only to
  // pick which same-hub posts fill the 2 hub slots, before falling back to the ranking.
  if (chosen.length) picks[id] = [...chosen, ...linksByPost.get(id).filter((t) => !chosen.includes(t))];
}

const sorted = Object.fromEntries(Object.keys(picks).sort().map((k) => [k, picks[k]]));
await writeFile(path.join(root, "src", "data", "related-picks.json"), `${JSON.stringify(sorted, null, 2)}\n`);
const counts = Object.values(sorted).map((p) => Math.min(p.length, CARDS));
console.log(`${Object.keys(sorted).length} of ${linksByPost.size} posts have picks; full 3: ${counts.filter((n) => n === 3).length}; busiest target: ${Math.max(...used.values())} cards`);
