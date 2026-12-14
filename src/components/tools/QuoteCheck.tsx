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

export default function QuoteCheck({ markets, ownPricing }: { markets: Market[]; ownPricing: OwnPrice[] }) {
  const uid = useId();
  const [quote, setQuote] = useState("");
  const [pages, setPages] = useState("");
  const amount = toNumber(quote);
  const pageCount = toNumber(pages);
  const rows = checkQuote(markets, amount);
  const own = pageCount ? ownStartingPrice(ownPricing, pageCount) : null;
  const input = "mt-2 w-full rounded-lg border border-stone-400 bg-white px-4 py-3 text-lg text-charcoal focus:outline-none focus-visible:ring-2 focus-visible:ring-cognac";

  return (
    <div className="rounded-2xl border border-stone-300 bg-white/70 p-6 md:p-8">
      <h2 className="text-2xl font-bold">Start with your numbers</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-quote`} className="font-semibold">Your quote in US dollars</label>
          <input id={`${uid}-quote`} inputMode="decimal" placeholder="e.g. 4500" value={quote} onChange={(e) => setQuote(e.target.value)} className={input} />
          <p className="mt-1 text-sm text-stone-600">Optional. Leave it empty to see the price ranges only.</p>
        </div>
        <div>
          <label htmlFor={`${uid}-pages`} className="font-semibold">Pages on the site</label>
          <input id={`${uid}-pages`} inputMode="numeric" placeholder="e.g. 12" value={pages} onChange={(e) => setPages(e.target.value)} className={input} />
          <p className="mt-1 text-sm text-stone-600">Optional. Adds our own published starting price.</p>
        </div>
      </div>

      <div className="mt-8 space-y-4" aria-live="polite">
        {rows.map((m) => (
          <div key={m.id} className="rounded-xl border border-stone-200 bg-white p-5">
            <h3 className="font-bold">{m.label}</h3>
            <p className="text-sm text-stone-600">{m.listings.toLocaleString("en-US")} listings, read {date(m.read)}</p>
            <dl className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-stone-600">{m.entryLabel}</dt>
                <dd className="text-base font-semibold">{range(m.entry)} <span className="font-normal text-stone-600">(middle {usd(m.entry.median)})</span></dd>
              </div>
              {m.top && (
                <div>
                  <dt className="text-stone-600">{m.topLabel}</dt>
                  <dd className="text-base font-semibold">{range(m.top)} <span className="font-normal text-stone-600">(middle {usd(m.top.median)})</span></dd>
                </div>
              )}
            </dl>
            {amount !== undefined && (
              <p className="mt-3 border-t border-stone-200 pt-3 leading-7">
                {usd(amount)} covers the {m.entryLabel.toLowerCase()} of <strong>{m.entry.atOrBelow!.toLocaleString("en-US")} of {m.entry.count.toLocaleString("en-US")}</strong> listings
                {m.top ? <> and the {m.topLabel!.toLowerCase()} of <strong>{m.top.atOrBelow} of {m.top.count}</strong></> : null}.
              </p>
            )}
          </div>
        ))}

        {own && (
          <div className="rounded-xl border border-cognac/40 bg-cognac/5 p-5">
            <h3 className="font-bold">PandaCodeGen custom build, {own.plan}</h3>
            <p className="mt-2 leading-7">
              Our published starting price for a {pageCount!.toLocaleString("en-US")}-page custom site is <strong>{usd(own.fromUsd)}</strong>. WordPress sites and larger projects are quoted to scope.{" "}
              <Link href="/pricing" className="underline">See what each plan includes</Link>.
            </p>
          </div>
        )}
      </div>

      <p className="mt-6 text-sm leading-6 text-stone-600">
        These are prices stated on public listings, not final project costs. They can&apos;t tell you whether a quote is fair: pages, content, integrations and migration work all move the price.
      </p>
    </div>
  );
}
