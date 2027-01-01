import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { hubForPost, moneyHref } from "@/data/hubs";
import { clusters } from "@/data/topical-map";

// The UP-link every post owes its cluster: one link to the topic hub (or, for a
// service-owned cluster, to the service page that owns the intent) and one to
// the cluster's money page, both with descriptive anchor text.
//
// This exists as a component rather than as prose in 77 files for the reason
// everything structural on this site does: written by hand it would be right on
// the day it was written and wrong by the third taxonomy change. scripts/
// link_guard.py checks the rendered output, so if this stops rendering, the
// build fails rather than the links quietly disappearing.

const MONEY_ANCHOR: Record<string, string> = {
    "/services/wordpress-migration": "WordPress and website migration services",
    "/services/ecommerce": "ecommerce website design and development",
    "/services/shopify": "Shopify developer services: store setup, redesign and speed",
    "/services/wordpress": "WordPress speed repair, monthly care and redesign",
    "/services/webflow": "Webflow development, redesign and migration",
    "/services/squarespace": "Squarespace design, redesign and migration",
    "/services/custom-engineering": "custom CRM and custom software development",
    "/services/wix": "Wix design, redesign and migration",
    "/services/cms-development": "Sanity CMS website development",
    "/services/nextjs-development": "Next.js and Payload CMS development",
    "/services/sanity-development": "Sanity CMS development services",
    "/services/woocommerce": "WooCommerce development, speed and migration",
    "/services/gohighlevel": "GoHighLevel website design and CRM integration",
    "/services/ai-seo": "AI SEO, AEO and GEO services for small businesses",
    "/partners": "how agency partnerships work",
    "/pricing": "what each pricing tier includes",
    "/free-audit": "run a free technical audit of your own site",
    "/editorial-policy": "how we source and correct what we publish",
};

// 18 Nov 2026, dev handoff item 2: posts that also point at the training-business service.
// Links only; the posts' own text is unchanged during the content freeze.
const TRAINING_SERVICE_POSTS = new Set([
    "nextjs-hosting-zero-cost", "top-nextjs-agencies-2026", "website-migration-cost-2026",
    "wordpress-plugin-security-2026", "divi-theme-slow", "gohighlevel-website-speed",
]);

// 14 Dec 2026, service-page audit: these posts are for readers who want to keep WordPress
// and fix it, so their service link goes to the WordPress page (speed repair, care, redesign)
// and not to the migration page the rest of the WordPress hub points at.
const MONEY_OVERRIDE: Record<string, string> = {
    "divi-theme-slow": "/services/wordpress",
    "elementor-kills-seo": "/services/wordpress",
    "how-to-fix-slow-wordpress": "/services/wordpress",
    "wordpress-plugin-security-2026": "/services/wordpress",
    "wordpress-ai-security-risk-2026": "/services/wordpress",
    "wordpress-traffic-drop-speed": "/services/wordpress",
    // 14 Dec 2026: Shopify posts point at the new Shopify page.
    "shopify-store-speed-optimization": "/services/shopify",
    "shopify-app-costs-real-monthly-bill": "/services/shopify",
    "shopify-dawn-theme-slow": "/services/shopify",
    "shopify-plus-still-slow": "/services/shopify",
    "shopify-slow-losing-sales": "/services/shopify",
    "shopify-headless": "/services/shopify",
    "shopify-stocky-sunset-date-2026": "/services/shopify",
    // 16 Dec 2026: the CMS comparison points at the Sanity service, not custom CRM.
    "sanity-vs-wordpress": "/services/cms-development",
    // 17 Dec 2026: Payload runs inside Next.js, so its pricing post points at the Next.js service.
    "payload-cms-pricing": "/services/nextjs-development",
    "sanity-pricing": "/services/cms-development",
    // 17 Dec 2026: the timeline post's reader is pricing a website, not custom software.
    "how-long-does-a-custom-website-take": "/pricing",
    // 17 Dec 2026: WooCommerce readers want the WooCommerce service, not custom CRM.
    "woocommerce-vs-custom-website": "/services/woocommerce",
};

// 14 Dec 2026: budget and ownership guides a small business owner reads before hiring.
// Only one post linked to the small business page before this.
const SMALL_BUSINESS_POSTS = new Set([
    "how-much-does-a-website-cost", "do-you-own-your-website",
    "how-long-does-a-custom-website-take", "is-it-cheaper-to-build-your-own-website",
    "cheap-web-developer", "online-booking-small-business-website",
]);

// 14 Dec 2026: guides that sit beside one of the new service pages.
const RELATED_SERVICE: Record<string, { href: string; anchor: string }> = {
    "website-monthly-running-cost": { href: "/services/website-maintenance", anchor: "website maintenance services and plans" },
    "website-redesign-cost": { href: "/services/website-redesign", anchor: "website redesign services" },
    "website-rebuild-cost-2026": { href: "/services/website-redesign", anchor: "website redesign services" },
    "nextjs-sanity-stack": { href: "/services/nextjs-development", anchor: "Next.js development services" },
    "why-we-chose-nextjs-over-wordpress-2026": { href: "/services/nextjs-development", anchor: "Next.js development services" },
    "wordpress-to-nextjs-migration-agencies": { href: "/services/nextjs-development", anchor: "Next.js development services" },
    "top-nextjs-agencies-2026": { href: "/services/nextjs-development", anchor: "Next.js development services" },
    // 14 Dec 2026, keyword gap pass: more posts point at the service page that owns their topic.
    "nextjs-hosting-zero-cost": { href: "/services/nextjs-development", anchor: "Next.js development company" },
    "wordpress-vs-nextjs": { href: "/services/nextjs-development", anchor: "Next.js development company" },
    "how-to-migrate-wordpress-to-nextjs": { href: "/services/nextjs-development", anchor: "Next.js development services" },
    "supabase-vercel-cost": { href: "/services/nextjs-development", anchor: "Next.js development services" },
    "will-migrating-hurt-my-seo": { href: "/services/website-redesign", anchor: "website redesign services" },
    "how-website-speed-affects-seo": { href: "/services/ai-seo", anchor: "SEO and AI SEO services for small businesses" },
    // 14 Dec 2026: WordPress posts that had no link to the WordPress page.
    "wordpress-migration-cost": { href: "/services/wordpress", anchor: "WordPress developer services" },
    "wordpress-vs-custom-code-real-cost-3-years": { href: "/services/wordpress", anchor: "WordPress website design and development" },
    "wordpress-april-2026-evidence": { href: "/services/wordpress", anchor: "WordPress development services" },
    "cloudflare-emdash-wordpress-replacement": { href: "/services/wordpress", anchor: "WordPress developer services" },
    // 14 Dec 2026: security posts sit beside the care plan (tothbot: link supporting posts back to the money page).
    "wordpress-plugin-security-2026": { href: "/services/website-maintenance", anchor: "website maintenance plans" },
    "wordpress-ai-security-risk-2026": { href: "/services/website-maintenance", anchor: "website maintenance plans" },
    // 23 Dec 2026, internal link audit: no post linked to these service pages, or the post linked to none.
    "fix-meta-ad-tracking-2026": { href: "/services/landing-page-design", anchor: "landing page design services" },
    "meta-conversions-api-setup-cost": { href: "/services/landing-page-design", anchor: "landing page design services" },
    "website-rfp-template": { href: "/services/nonprofit-website-design", anchor: "nonprofit website design" },
    // 27 Dec 2026: the two accessibility posts had no service to point at until this page existed.
    "web-accessibility-statistics-2026": { href: "/services/website-accessibility", anchor: "website accessibility testing and fixes" },
    "web-accessibility-glossary": { href: "/services/website-accessibility", anchor: "website accessibility testing and fixes" },
    // 28 Dec 2026: readers stuck with an unfinished or AI-built site, or leaving a developer.
    "ai-built-website-checklist": { href: "/services/website-takeover", anchor: "website rescue and takeover services" },
    "lovable-site-not-showing-on-google": { href: "/services/website-takeover", anchor: "website rescue and takeover services" },
    "website-portability": { href: "/services/website-takeover", anchor: "website takeover services" },
    "how-to-document-business-workflows": { href: "/services/ai-automation", anchor: "AI automation and assistants for business workflows" },
    "build-vs-buy-software-2026-cost-comparison": { href: "/services/custom-engineering", anchor: "custom CRM and custom software development" },
    "quickbooks-api-integration": { href: "/services/custom-engineering", anchor: "custom CRM and custom software development" },
    "how-training-schools-take-signups-and-payments": { href: "/services/training-business-websites", anchor: "class booking systems for training schools" },
    "how-to-budget-for-custom-software": { href: "/services/custom-engineering", anchor: "custom CRM and custom software development" },
    "how-to-speed-up-your-website": { href: "/services/wordpress", anchor: "WordPress speed repair, monthly care and redesign" },
};

// 23 Dec 2026, internal link audit: Google split "wordpress to next.js migration services" between
// these posts and the service page, so they name the service page with the words buyers search for.
const NEXTJS_MOVE_POSTS = new Set([
    "how-to-migrate-wordpress-to-nextjs", "wordpress-to-nextjs-migration-agencies", "wordpress-vs-nextjs",
    "why-we-chose-nextjs-over-wordpress-2026", "wordpress-migration-cost",
]);

export default function TopicUpLink({ postId }: { postId: string }) {
    const hub = hubForPost(postId);

    // Service-owned clusters get no hub; their parent is the service page.
    const owned = hub ? null : clusters.find((c) => c.serviceOwned && c.postIds.includes(postId));
    const parentHref = hub ? `/blog/topic/${hub.slug}` : owned?.pillarHref;
    const parentLabel = hub ? hub.h1 : owned?.label;
    if (!parentHref || !parentLabel) return null;

    const money = MONEY_OVERRIDE[postId] ?? (hub ? moneyHref(hub) : owned!.pillarHref!);
    const moneyAnchor = NEXTJS_MOVE_POSTS.has(postId) && money === "/services/wordpress-migration"
        ? "WordPress to Next.js migration services"
        : MONEY_ANCHOR[money] ?? "what the service covers";

    // Sibling links are RelatedPosts' job, not this component's. Rendering two
    // here as well produced up to five structural sibling links per post, which
    // pushed past the 2-4 the link guard enforces -- and the fix is to have one
    // component own the sibling contract rather than to widen the range.
    return (
        <aside data-topic-uplink aria-label="More on this topic" className="mb-0 mt-8 border-y border-stone-300 py-4">
            <p className="leading-relaxed text-stone-700">
                {hub ? "Part of " : "Topic guide: "}
                <Link
                    href={parentHref}
                    className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac"
                >
                    {parentLabel}
                </Link>
            </p>
            {money !== parentHref && <p className="mt-2 leading-relaxed text-stone-700">
                Related resource:{" "}
                <Link
                    href={money}
                    className="inline-flex items-center gap-1 font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac"
                >
                    {moneyAnchor}
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
                .
            </p>}
            {SMALL_BUSINESS_POSTS.has(postId) && (
                <p className="mt-3 leading-relaxed text-stone-700">
                    Related service:{" "}
                    <Link
                        href="/services/small-business-website-design"
                        className="inline-flex items-center gap-1 font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac"
                    >
                        small business website design and redesign
                        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                    .
                </p>
            )}
            {RELATED_SERVICE[postId] && (
                <p className="mt-3 leading-relaxed text-stone-700">
                    Related service:{" "}
                    <Link
                        href={RELATED_SERVICE[postId].href}
                        className="inline-flex items-center gap-1 font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac"
                    >
                        {RELATED_SERVICE[postId].anchor}
                        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                    .
                </p>
            )}
            {TRAINING_SERVICE_POSTS.has(postId) && (
                <p className="mt-3 leading-relaxed text-stone-700">
                    Related service:{" "}
                    <Link
                        href="/services/training-business-websites"
                        className="inline-flex items-center gap-1 font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac"
                    >
                        websites and booking systems for training businesses
                        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                    .
                </p>
            )}
        </aside>
    );
}
