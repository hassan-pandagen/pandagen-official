"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { checkQuote, ownStartingPrice, type Market, type OwnPrice } from "@/lib/cost-check/costCheck";

// The website quote check on /tools/website-quote-check. Everything is worked out in the browser
// from the listings passed in; nothing is sent anywhere and there is no form.

const usd = (n: number) => `$${n.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
const range = (b: { low: number; high: number }) => (b.low === b.high ? usd(b.low) : `${usd(b.low)} to ${usd(b.high)}`);
const date = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const toNumber = (v: string) => {
  const n = Number(v.replace(/[$,\s]/g, ""));
  return v.trim() !== "" && Number.isFinite(n) && n > 0 ? n : undefined;
};

// Who gave the quote decides which listings are worth comparing with.
const SOURCES = [
  { label: "A freelancer on Upwork or Fiverr", ids: ["upwork", "fiverr", "fiverrPro"] },
  { label: "A Webflow agency or freelancer", ids: ["webflowPartner"] },
  { label: "A custom-code (Next.js) agency", ids: ["nextjsAgency"] },
] as const;
const AMOUNTS = [500, 1500, 3000, 5000, 10000, 25000];
// Page ranges match the three plans on /pricing; the value is a page count inside each range.
const SIZES = [["7", "1 to 7 pages"], ["20", "8 to 20 pages"], ["21", "More than 20 pages"]] as const;

// One plain sentence: how many of these sellers the amount is enough to hire.
const verdict = (amount: string, n: number, of: number) => {
  const all = of.toLocaleString("en-US");
  if (n === 0) return `${amount} is too low for these sellers. All ${all} start at a higher price.`;
  if (n === of) return `${amount} is enough to hire any of these ${all} sellers.`;
  return `${amount} is enough to hire ${n.toLocaleString("en-US")} of these ${all} sellers. The other ${(of - n).toLocaleString("en-US")} start at a higher price.`;
};

const chip = (on: boolean) =>
  `rounded-full border px-4 py-2 text-sm font-semibold transition-[transform,background-color,color] duration-150 ease-out active:scale-[.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-cognac ${on ? "border-charcoal bg-charcoal text-white" : "border-stone-400 bg-white text-charcoal hover:bg-stone-100"}`;

export default function QuoteCheck({ markets, ownPricing }: { markets: Market[]; ownPricing: OwnPrice[] }) {
  const uid = useId();
  const [quote, setQuote] = useState("");
  const [pages, setPages] = useState("");
  const [source, setSource] = useState(-1);
  const amount = toNumber(quote);
  const ids: readonly string[] | null = SOURCES[source]?.ids ?? null;
  const rows = checkQuote(ids ? markets.filter((m) => ids.includes(m.id)) : markets, amount);
  const own = pages ? ownStartingPrice(ownPricing, Number(pages)) : null;
  const sizeLabel = SIZES.find(([v]) => v === pages)?.[1].toLowerCase();
  const input = "mt-2 w-full rounded-lg border border-stone-400 bg-white px-4 py-3 text-lg text-charcoal focus:outline-none focus-visible:ring-2 focus-visible:ring-cognac";

  return (
    <div className="rounded-2xl border border-stone-300 bg-white/70 p-6 md:p-8">
      <p className="text-lg font-bold">Start with your quote</p>
      <div className="mt-5">
        <label htmlFor={`${uid}-quote`} className="font-semibold">1. The price you were quoted, in US dollars</label>
        <input id={`${uid}-quote`} inputMode="decimal" placeholder="Type an amount or pick one below" value={quote} onChange={(e) => setQuote(e.target.value)} className={input} />
        <div className="mt-3 flex flex-wrap gap-2">
          {AMOUNTS.map((n) => (
            <button
              key={n}
              type="button"
              aria-pressed={amount === n}
              onClick={() => setQuote(String(n))}
              className={chip(amount === n)}
            >
              {usd(n)}
            </button>
          ))}
        </div>
      </div>
      <fieldset className="mt-6">
        <legend className="font-semibold">2. Who quoted you</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {SOURCES.map((s, i) => (
            <button key={s.label} type="button" aria-pressed={source === i} onClick={() => setSource(source === i ? -1 : i)} className={chip(source === i)}>{s.label}</button>
          ))}
        </div>
      </fieldset>
      <fieldset className="mt-6">
        <legend className="font-semibold">3. Size of the site</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {SIZES.map(([v, label]) => (
            <button key={v} type="button" aria-pressed={pages === v} onClick={() => setPages(pages === v ? "" : v)} className={chip(pages === v)}>{label}</button>
          ))}
        </div>
      </fieldset>
      <p className="mt-3 text-sm text-stone-600">All three are optional. With nothing picked you see every price range. Tap a choice again to clear it.</p>

      <div className="mt-8 space-y-4" aria-live="polite">
        {rows.map((m) => (
          <div key={m.id} className="rounded-xl border border-stone-200 bg-white p-5">
            <h3 className="text-lg font-bold">What {m.label} charge for a website</h3>
            <p className="mt-1 leading-7 text-stone-700">{m.about}</p>
            <p className="mt-1 text-sm text-stone-600">We read {m.listings.toLocaleString("en-US")} listings on {date(m.read)}.</p>
            <dl className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-stone-600">{m.entryLabel}</dt>
                <dd className="text-base font-semibold">{range(m.entry)} <span className="font-normal text-stone-600">(typical price {usd(m.entry.median)})</span></dd>
              </div>
              {m.top && (
                <div>
                  <dt className="text-stone-600">{m.topLabel}</dt>
                  <dd className="text-base font-semibold">{range(m.top)} <span className="font-normal text-stone-600">(typical price {usd(m.top.median)})</span></dd>
                </div>
              )}
            </dl>
            {amount !== undefined && (
              <p className="mt-3 border-t border-stone-200 pt-3 leading-7">
                <strong>{verdict(usd(amount), m.entry.atOrBelow!, m.entry.count)}</strong>
                {m.top && m.top.atOrBelow! > 0 ? ` It also covers the most expensive package from ${m.top.atOrBelow === m.top.count ? "every seller" : `${m.top.atOrBelow} of ${m.top.count}`}.` : null}
              </p>
            )}
          </div>
        ))}

        {own && (
          <div className="rounded-xl border border-cognac/40 bg-cognac/5 p-5">
            <h3 className="font-bold">PandaCodeGen custom build, {own.plan}</h3>
            <p className="mt-2 leading-7">
              Our published starting price for a custom site of {sizeLabel} is <strong>{usd(own.fromUsd)}</strong>. WordPress sites and larger projects are quoted to scope.{" "}
              <Link href="/pricing" className="underline">See what each plan includes</Link>.
            </p>
          </div>
        )}
      </div>

      <p className="mt-6 text-sm leading-6 text-stone-600">
        These are the prices sellers show in public. Your final price can be higher. It depends on how many pages you need, who writes the content, and whether an old site has to be moved.
      </p>
    </div>
  );
}
