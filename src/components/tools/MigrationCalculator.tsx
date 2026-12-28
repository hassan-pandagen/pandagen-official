"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { chip } from "./chip";
import { estimateProject, type Term } from "@/lib/cost-check/costCheck";

// The website migration calculator on /tools/website-migration-calculator. It adds up what has to
// move and shows the plan our published prices start it on. Runs in the browser; no form.

const PLATFORMS = [
  { name: "WordPress", href: "/services/wordpress-migration" },
  { name: "WooCommerce", href: "/services/woocommerce" },
  { name: "Shopify", href: "/services/ecommerce" },
  { name: "Webflow", href: "/services/webflow" },
  { name: "Wix", href: "/services/wix" },
  { name: "Squarespace", href: "/services/squarespace" },
  { name: "GoHighLevel", href: "/services/gohighlevel" },
  { name: "Something else", href: "/services/website-redesign" },
] as const;

const FEATURES = [
  { id: "forms", label: "Contact or lead forms", move: "Forms to reconnect to your inbox or CRM, then test with a real message" },
  { id: "booking", label: "Online booking", move: "The booking flow to rebuild and test with a real booking" },
  { id: "login", label: "Customer or staff login", move: "Accounts and logins to move" },
  { id: "subscriptions", label: "Subscriptions", move: "Subscriptions to move and test before the switch" },
  { id: "languages", label: "More than one language", move: "Each language version to move and link together" },
] as const;

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
const count = (v: string) => {
  const n = Math.floor(Number(v.replace(/[,\s]/g, "")));
  return Number.isFinite(n) && n > 0 ? Math.min(n, 100_000) : 0;
};
const plural = (n: number, one: string, many: string) => `${n.toLocaleString("en-US")} ${n === 1 ? one : many}`;

export default function MigrationCalculator({ terms }: { terms: Term[] }) {
  const uid = useId();
  const [platform, setPlatform] = useState(-1);
  const [pages, setPages] = useState("");
  const [posts, setPosts] = useState("");
  const [products, setProducts] = useState("");
  const [features, setFeatures] = useState<string[]>([]);
  const has = (id: string) => features.includes(id);
  const toggle = (id: string) => setFeatures(has(id) ? features.filter((f) => f !== id) : [...features, id]);

  const n = { pages: count(pages), posts: count(posts), products: count(products) };
  const links = n.pages + n.posts + n.products;
  const estimate = n.pages
    ? estimateProject(terms, { pages: n.pages, needsSystem: has("booking") || has("login"), largeStore: has("subscriptions"), moreThanOneLanguage: has("languages"), replacesExistingSite: true })
    : null;
  const moves = [
    n.pages ? `${plural(n.pages, "page", "pages")} to rebuild` : "",
    n.posts ? `${plural(n.posts, "blog post", "blog posts")} to bring over with their images and dates` : "",
    n.products ? `${plural(n.products, "product", "products")} to move with prices, photos and options` : "",
    ...FEATURES.filter((f) => has(f.id)).map((f) => f.move),
  ].filter(Boolean);

  const input = "mt-2 w-full rounded-lg border border-stone-500 bg-white px-4 py-3 text-lg text-charcoal focus:outline-none focus-visible:ring-2 focus-visible:ring-cognac";
  const number = (key: string, label: string, value: string, set: (v: string) => void, picks: number[]) => (
    <div className="mt-6">
      <label htmlFor={`${uid}-${key}`} className="font-semibold">{label}</label>
      <input id={`${uid}-${key}`} inputMode="numeric" placeholder="Enter a number" value={value} onChange={(e) => set(e.target.value)} className={input} />
      <div className="mt-3 flex flex-wrap gap-2">
        {picks.map((p) => {
          const on = value.trim() !== "" && count(value) === p;
          return <button key={p} type="button" aria-pressed={on} onClick={() => set(String(p))} className={chip(on)}>{p === 0 ? "None" : p.toLocaleString("en-US")}</button>;
        })}
      </div>
    </div>
  );

  return (
    <div className="rounded-2xl border border-stone-300 bg-white/70 p-4 md:p-8">
      <p className="text-lg font-bold">Your current website</p>
      <fieldset className="mt-5">
        <legend className="font-semibold">1. What is your site built on?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {PLATFORMS.map((p, i) => (
            <button key={p.name} type="button" aria-pressed={platform === i} onClick={() => setPlatform(platform === i ? -1 : i)} className={chip(platform === i)}>{p.name}</button>
          ))}
        </div>
      </fieldset>
      {number("pages", "2. How many pages does it have?", pages, setPages, [5, 10, 20, 50])}
      {number("posts", "3. How many blog posts?", posts, setPosts, [0, 20, 100, 500])}
      {number("products", "4. How many products do you sell on it?", products, setProducts, [0, 20, 100, 500])}
      <fieldset className="mt-6">
        <legend className="font-semibold">5. What else does the site do? Pick all that apply.</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {FEATURES.map((f) => (
            <button key={f.id} type="button" aria-pressed={has(f.id)} onClick={() => toggle(f.id)} className={chip(has(f.id))}>{f.label}</button>
          ))}
        </div>
      </fieldset>

      <div className="mt-8 space-y-4" aria-live="polite">
        {!estimate && <p className="rounded-xl border border-stone-200 bg-white p-5 leading-7 text-stone-700">Enter the number of pages to see what your move involves.</p>}
        {estimate && (
          <>
            <div className="rounded-xl border border-stone-200 bg-white p-5">
              <h3 className="text-lg font-bold">What has to move</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
                {moves.map((m) => <li key={m}>{m}</li>)}
              </ul>
            </div>
            <div className="rounded-xl border border-stone-200 bg-white p-5">
              <h3 className="text-lg font-bold">Old links to point to the new site</h3>
              <p className="mt-2 text-3xl font-bold">At least {links.toLocaleString("en-US")}</p>
              <p className="mt-2 leading-7 text-stone-700">
                Every page, post and product has its own web address. Each one needs to send visitors and Google to its new page, or they land on an error. Category and tag pages add more.
              </p>
            </div>
            <div className="rounded-xl border border-cognac/40 bg-cognac/5 p-5">
              <h3 className="text-lg font-bold">What we&apos;d start this at: {usd(estimate.startsAtUsd)}{n.posts >= 100 && ", plus your old blog"}</h3>
              <p className="mt-2 leading-7">That&apos;s our {estimate.plan} plan. {estimate.why.join(" ")}</p>
              <p className="mt-2 leading-7 text-stone-700">{estimate.includes}</p>
              {estimate.delivery && <p className="mt-2 leading-7 text-stone-700">Usual delivery: {estimate.delivery}</p>}
              {estimate.notes.map((note) => <p key={note} className="mt-2 leading-7 text-stone-700">{note}</p>)}
              {/* 28 Dec 2026, owner: a site with 300 old posts isn't a 7-page website. No exact limit was given, so this warns from 100 and says "expect". */}
              {n.posts >= 100 && <p className="mt-2 leading-7">This price includes a small blog. With {plural(n.posts, "blog post", "blog posts")} to move, expect a higher quote.</p>}
              {n.products > 0 && estimate.plan !== "Scale" && estimate.plan !== "Website + operations system" && (
                <p className="mt-2 leading-7 text-stone-700">A store with a few products starts on the plan above. A large catalogue starts on Scale, from $5,000.</p>
              )}
              <p className="mt-2 leading-7">
                <Link href="/pricing" className="underline">See what each plan includes</Link>
                {platform >= 0 && (
                  <> or <Link href={PLATFORMS[platform].href} className="underline">read how we move a {PLATFORMS[platform].name === "Something else" ? "website" : `${PLATFORMS[platform].name} site`}</Link></>
                )}.
              </p>
            </div>
          </>
        )}
      </div>

      <p className="mt-6 text-sm leading-6 text-stone-600">
        This is a starting price, not a quote. The final price is set in a written proposal before any work starts.
      </p>
    </div>
  );
}
