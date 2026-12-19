import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { blogPosts } from "@/data/blog";
import { getRelatedPostIds, TITLE_PILOT_PAGES } from "@/data/topical-map";
import relatedPicks from "@/data/related-picks.json";
import { hubForPost, hubPostIds } from "@/data/hubs";

// These guides have no matching WebP. Keep their titles and links in the ranking.
const textOnlyPosts = new Set([
  "class-registration-software-vs-custom-booking-system",
  "how-to-budget-for-custom-software",
  "how-to-document-business-workflows",
  "supabase-vercel-cost",
  "when-to-rebuild-an-aging-system",
]);

interface RelatedPostsProps {
  currentPostId: string;
  maxPosts?: number;
}

export default function RelatedPosts({
  currentPostId,
  maxPosts = 3
}: RelatedPostsProps) {
  // Relationship-ranked: score candidates by how many topical clusters they
  // share with the current post (true topical proximity), recency as tiebreak.
  // Falls back to recency for posts not yet placed in the topical map.
  //
  // Then re-sorted so members of THIS post's canonical hub come first. Shared-
  // cluster count alone is not enough for the seven posts that sit in two
  // clusters: a post whose primary hub is "website-speed" was being given
  // related posts drawn from its secondary "seo-and-ai-search" cluster, which
  // left the hub it actually links up to with one sibling on the page. The
  // canonical hub is the one named in the breadcrumb, so it should be the one
  // the related list reinforces.
  const orderedIds = blogPosts.map(p => p.id);
  const byId = new Map(blogPosts.map(p => [p.id, p]));
  const hub = hubForPost(currentPostId);
  const hubMates = new Set(hub ? hubPostIds(hub) : []);

  const ranked = getRelatedPostIds(currentPostId, orderedIds, Math.max(maxPosts * 3, 9))
    .sort((a, b) => Number(hubMates.has(b)) - Number(hubMates.has(a)));
  // 17 Dec 2026, owner: cards show the posts this article itself links to first
  // (scripts/related-picks.mjs), then the ranking above fills any gap. Title-pilot
  // pages keep their ranked cards and are never picked, so the pilot stays clean.
  const editorial = TITLE_PILOT_PAGES.has(currentPostId)
    ? []
    : ((relatedPicks as Record<string, string[]>)[currentPostId] ?? []).filter(
        (id) => byId.has(id) && !TITLE_PILOT_PAGES.has(id)
      );
  const picked = [...editorial, ...ranked.filter((id) => !editorial.includes(id))].slice(0, maxPosts);
  // 22 Nov 2026: merging a duplicate post can leave a post with one same-hub card, which
  // fails link_guard's 2-sibling minimum. Top up from the hub, replacing the last card.
  // Posts that already show 2 hub mates are untouched.
  // 17 Dec 2026: swap the last card that isn't a hub mate, best-ranked mates first, so an
  // editorial pick with no hub mates still ends with 2 (the old loop overwrote its own swap).
  // Hub mates this article links to in its own text come first (the picks list carries all of them).
  for (const mate of [...editorial, ...ranked, ...hubMates]) {
    if (picked.filter(id => hubMates.has(id)).length >= 2 || picked.length < maxPosts) break;
    if (!hubMates.has(mate) || mate === currentPostId || picked.includes(mate) || !byId.has(mate)) continue;
    const slot = picked.findLastIndex(id => !hubMates.has(id));
    if (slot < 0) break;
    picked[slot] = mate;
  }
  const relatedPosts = picked
    .map(id => byId.get(id))
    .filter((p): p is (typeof blogPosts)[number] => Boolean(p));

  if (relatedPosts.length === 0) return null;

  return (
    // data-related-posts marks this block for scripts/link_guard.py, which counts
    // structural sibling links here and deliberately ignores contextual links in
    // the article body. A post with twelve well-anchored inline links to its own
    // cluster is doing internal linking well, not badly, and a guard that failed
    // it would be failing correct work.
    <aside data-related-posts aria-label="Related articles" className="max-w-6xl mx-auto px-6 mt-6 md:mt-10 pt-6 md:pt-10 border-t border-stone-200">
      <h2 className="mb-4 text-2xl font-bold text-charcoal md:text-3xl">Related articles</h2>
      <ul className="divide-y divide-stone-300 border-y border-stone-300">
        {relatedPosts.map((post) => (
          <li key={post.id}>
            <Link
              href={`/blog/${post.id}`}
              className="group flex items-center justify-between gap-4 py-4 font-semibold text-charcoal hover:text-cognac focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cognac"
            >
              {!textOnlyPosts.has(post.id) && (
                <span data-related-cover="">
                  <Image
                    src={`/blog-covers/${post.id}.webp?v=20261001`}
                    alt=""
                    width={96}
                    height={60}
                    unoptimized
                  />
                </span>
              )}
              <span data-related-title="">{post.title}</span>
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
