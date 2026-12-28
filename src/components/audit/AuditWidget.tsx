"use client";



import { useCallback, useState } from "react";

import Link from "next/link";

import AuditEmailGate from "./AuditEmailGate";

import { focusOnShow } from "@/lib/focusOnShow";

import type { PageSpeedResult } from "@/lib/audit/pagespeed";

import { auditPlatforms, auditGoals, platformAdvice } from "@/lib/audit/advice";

import { trackGAEvent } from "@/components/GoogleAnalytics";

import { safeAuditAnalyticsSummary } from "@/lib/audit/analyticsSummary";

import type { StoreBenchmark } from "@/data/shopify-store-benchmark";



// 14 Dec 2026: `benchmark` adds the 44-store comparison when the page is a Shopify store;
// `shopify` is the Shopify speed check page, where the comparison always shows.
// 14 Dec 2026: results now say what to fix first. Google's own bands for the Lighthouse scores,

// and our checks ranked by the status they already carry (fail, warn, pass).

const band = (n: number) => n >= 90 ? { label: "Good", cls: "bg-green-50 text-green-800" } : n >= 50 ? { label: "Needs work", cls: "bg-amber-50 text-amber-900" } : { label: "Poor", cls: "bg-red-50 text-red-800" };

const PRIORITY = {

  fail: { rank: 0, label: "Fix first", cls: "bg-red-50 text-red-800" },

  warn: { rank: 1, label: "Worth a look", cls: "bg-amber-50 text-amber-900" },

  pass: { rank: 2, label: "Looks fine", cls: "bg-green-50 text-green-800" },

} as const;

const pill = "inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold";

const seconds = (ms: number | null) => (ms === null ? "unavailable" : `${(ms / 1000).toFixed(1)} s`);

export default function AuditWidget({ benchmark, shopify = false }: { benchmark?: StoreBenchmark; shopify?: boolean } = {}) {

  const [url, setUrl] = useState("");

  const [platform, setPlatform] = useState<string>(shopify ? "Shopify" : "Not sure");

  const [goal, setGoal] = useState<string>("General check");

  const [data, setData] = useState<PageSpeedResult | null>(null);

  const [tokens, setTokens] = useState({ report: "", review: "" });

  const [delivered, setDelivered] = useState({ report: false, review: false });

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [action, setAction] = useState<"report" | "review" | null>(null);
  // Stable, or the pop-up starts over on every render and forgets which button opened it.
  const closeGate = useCallback(() => setAction(null), []);

  // text-base (16px): the two selects inherited 14px from their labels, and iPhone Safari zooms
  // the page when a field under 16px is focused (iPhone pass, 12 Oct 2026).
  const field = "w-full rounded-xl border border-stone-500 bg-white px-4 py-3 text-base text-charcoal";

  async function scan(e: React.FormEvent) {

    e.preventDefault();

    // `data`: with the results showing, Enter in the locked address box would scan again.
    if (loading || data) return;

    setLoading(true); setError(""); setData(null);

    trackGAEvent("audit_started", { platform, goal });

    try {

      // 29 Nov 2026: a dropped connection ("Failed to fetch") or a plain-text error page from
      // the platform (a timeout at 60 s) used to reach the visitor as raw browser or JSON text.
      const response = await fetch("/api/audit/analyze", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url: url.trim() }) }).catch(() => null);

      if (!response) throw new Error("The scan could not reach our server. Please check your connection and try again.");

      const result = await response.json().catch(() => ({}));

      if (!response.ok) throw new Error(result.error || "The scan could not finish. Please try again.");

      if (!result.data || !result.leadToken || !result.reviewToken) throw new Error("The report session could not be created. Please try again.");

      if (result.data.deepChecks?.htmlFetched === false) throw new Error("We could not read this public page, so we have no findings to show. You can still contact a founder below.");

      setData(result.data); setTokens({ report: result.leadToken, review: result.reviewToken }); setDelivered({ report: false, review: false });

      trackGAEvent("audit_completed", safeAuditAnalyticsSummary(result.data));

    } catch (err) {

      setError(err instanceof Error ? err.message : "The scan could not finish.");

      trackGAEvent("audit_failed", { reason: "scan_unavailable" });

    } finally { setLoading(false); }

  }

  const isShopify = data?.platformDetected === "Shopify";

  const compare = benchmark && data && data.performanceScore !== null && (shopify || isShopify) ? benchmark : null;

  const pageType = /\/products\//i.test(url) ? "product" : "home";

  const checks = [...(data?.deepChecks?.checks ?? [])].filter(c => c.applicable !== false).sort((a, b) => PRIORITY[a.status].rank - PRIORITY[b.status].rank);

  const count = (s: keyof typeof PRIORITY) => checks.filter(c => c.status === s).length;

  const scores: [string, number | null][] = data ? [["Speed", data.performanceScore], ["SEO basics", data.seoScore], ["Accessibility", data.accessibilityScore], ["Best practices", data.bestPracticesScore]] : [];

  const speedIssues = [...(data?.topIssues ?? [])].sort((a, b) => Number(a.severity !== "error") - Number(b.severity !== "error"));

  return <div id="audit-widget" className="scroll-mt-28 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-8">

    <form onSubmit={scan} className="space-y-4">

      <label htmlFor="audit-url" className="block text-lg font-bold">{shopify ? "Start with your store" : "Start with your website"}</label>

      <input id="audit-url" autoComplete="url" required maxLength={2048} value={url} onChange={e => setUrl(e.target.value)} placeholder={shopify ? "yourstore.com" : "example.com"} className={field} readOnly={loading || Boolean(data)} aria-describedby="audit-scope" />

      {!shopify && <div className="grid gap-4 sm:grid-cols-2">

        <label className="text-sm font-semibold">Your platform (optional)<select value={platform} disabled={loading || Boolean(data)} onChange={e => setPlatform(e.target.value)} className={`${field} mt-2`}>{auditPlatforms.map(p => <option key={p}>{p}</option>)}</select></label>

        <label className="text-sm font-semibold">Your main concern (optional)<select value={goal} disabled={loading || Boolean(data)} onChange={e => setGoal(e.target.value)} className={`${field} mt-2`}>{auditGoals.map(g => <option key={g}>{g}</option>)}</select></label>

      </div>}

      <p id="audit-scope" className="text-sm leading-6 text-stone-600">One public page plus supporting site files. No login, purchases or form submissions. Results on screen without an email.</p>

      {!data && <button aria-disabled={loading} className="min-h-12 w-full rounded-full bg-charcoal px-5 py-3 font-bold text-white aria-disabled:opacity-60">{loading ? "Checking your page..." : shopify ? "Check my store" : "Check my website"}</button>}

      <p role="status" aria-live="polite" className="text-sm text-stone-600">{loading ? "Running the technical checks and mobile lab test. This can take up to a minute." : data ? "Your scan is complete." : ""}</p>

      {error && <div role="alert" className="rounded-xl bg-orange-50 p-4 text-sm"><p>{error}</p><Link href="/contact#contact-quote-form" className="mt-2 inline-block underline">Ask a founder about your website</Link></div>}

    </form>

    {data && <section className="mt-8 space-y-6" aria-labelledby="audit-results">

      <div><h2 id="audit-results" ref={focusOnShow} tabIndex={-1} className="text-2xl font-bold">Your findings and next steps</h2><p className="mt-2 break-all text-sm text-stone-600">{url}</p></div>

      <div className="grid grid-cols-2 gap-3">

        {scores.map(([label, n]) => <div key={label} className="rounded-xl bg-stone-50 p-4"><p className="text-sm">{label}</p>{n === null ? <p className="text-xl font-bold">Unavailable</p> : <><p className="text-3xl font-bold">{n}<span className="text-sm font-normal text-stone-600"> out of 100</span></p><span className={`mt-1 ${pill} ${band(n).cls}`}>{band(n).label}</span></>}</div>)}

      </div>

      {data.pageSpeedAvailable !== false && <p className="text-sm leading-6">Main content appears after <strong>{seconds(data.lcp)}</strong> and first content after <strong>{seconds(data.fcp)}</strong>. Scores are from Google&apos;s Lighthouse test on a simulated phone: 90 and up is good, 50 to 89 needs work, under 50 is poor.</p>}

      {speedIssues.length > 0 && <div className="rounded-xl border border-stone-200 p-4"><h3 className="font-bold">Fix these first for speed</h3><p className="mt-1 text-sm text-stone-600">The biggest speed problems Google&apos;s test found on this page, worst first.</p>

        <ol className="mt-3 space-y-2 text-sm leading-6">{speedIssues.map((issue, i) => <li key={i} className="flex items-start gap-3"><span className={`${pill} shrink-0 ${issue.severity === "error" ? PRIORITY.fail.cls : PRIORITY.warn.cls}`}>{issue.severity === "error" ? "High" : "Medium"}</span><span>{issue.title}{issue.savings && <span className="text-stone-600"> ({issue.savings})</span>}</span></li>)}</ol>

      </div>}

      <p className="text-sm leading-6 text-stone-600">These are point-in-time lab measurements, not real-user Core Web Vitals or total load time. {data.pageSpeedAvailable === false && "The lab service did not return measurements; the available technical findings are shown below."}</p>

      {compare && data && <aside className="rounded-xl border border-stone-200 p-4"><h3 className="font-bold">How your store compares</h3><p className="mt-2 text-sm leading-6">We ran {compare.theme.stores} Shopify theme stores and {compare.headless.stores} headless stores through this same mobile lab test on {compare.collectedLabel}. This looks like a {pageType} page, so it sits beside their {pageType} pages.</p>

        <div className="mt-3 overflow-x-auto" tabIndex={0} role="region" aria-label="Table: how your store compares"><table className="w-full text-left text-sm"><thead><tr className="border-b border-stone-200"><th scope="col" className="py-2 pr-3 font-semibold">Page</th><th scope="col" className="py-2 pr-3 font-semibold">Performance</th><th scope="col" className="py-2 font-semibold">Main content appears (LCP)</th></tr></thead><tbody>

          <tr className="border-b border-stone-200 font-bold"><th scope="row" className="py-2 pr-3">Your page</th><td className="py-2 pr-3">{data.performanceScore}/100</td><td className="py-2">{data.lcp === null ? "Unavailable" : `${(data.lcp / 1000).toFixed(1)}s`}</td></tr>

          <tr className="border-b border-stone-200"><th scope="row" className="py-2 pr-3 font-normal">Theme stores, median</th><td className="py-2 pr-3">{compare.theme[pageType].score}/100</td><td className="py-2">{compare.theme[pageType].lcpSeconds.toFixed(1)}s</td></tr>

          <tr><th scope="row" className="py-2 pr-3 font-normal">Headless stores, median</th><td className="py-2 pr-3">{compare.headless[pageType].score}/100</td><td className="py-2">{compare.headless[pageType].lcpSeconds.toFixed(1)}s</td></tr>

        </tbody></table></div>

        <p className="mt-3 text-xs leading-5 text-stone-600">Lab results change from run to run, so read a small gap as a tie. {!isShopify && "We couldn't confirm this page runs on Shopify, so the comparison may not apply. "}<Link href="/tools/shopify-speed-check#method" className="underline">How we measured the stores</Link></p></aside>}

      <aside className="rounded-xl border border-stone-200 p-4"><h3 className="font-bold">Where to make changes</h3><p className="mt-2 text-sm leading-6">{platformAdvice(platform)}</p><p className="mt-2 text-xs text-stone-600">Detected platform: {data.platformDetected || "Unknown"}. Your selection: {platform}. Detection is not a complete inventory.</p></aside>

      <div><h3 className="mb-2 font-bold">What we checked on the page</h3><p className="mb-3 text-sm text-stone-600"><strong className="text-charcoal">{count("fail")} to fix first, {count("warn")} worth a look, {count("pass")} fine.</strong> Open one to see what we found and the next step. These are automatic checks, so confirm a flagged item before you change it.</p>

        {checks.map((check, i) => <details key={check.id} open={i === 0 && check.status !== "pass"} className="border-t border-stone-200 py-4">

          <summary className="cursor-pointer text-base"><span className={`mr-2 ${pill} ${PRIORITY[check.status].cls}`}>{PRIORITY[check.status].label}</span>{check.name}</summary>

          <ul className="my-3 list-disc space-y-2 pl-5 text-sm leading-6">{check.findings.map((finding, index) => <li key={index}>{finding}</li>)}</ul>

          <p className="text-sm leading-6"><strong>Next step:</strong>{` ${check.fix}`}</p>

        </details>)}

      </div>

      <p className="text-xs leading-5 text-stone-600">This scan cannot certify security, accessibility, indexing, AI citations, conversion tracking or checkout behavior. Confirm whether a flagged setting is intentional before changing it.</p>

      <div className="rounded-xl bg-stone-50 p-5"><h3 className="text-xl font-bold">Want a founder's opinion?</h3><p className="my-3 text-sm leading-6">We will review up to three public pages and email up to three prioritized recommendations within 24 hours. Free, with no obligation to hire us.</p>

        <button aria-disabled={delivered.review} onClick={() => { if (!delivered.review) setAction("review"); }} className="min-h-12 w-full rounded-full bg-charcoal px-4 py-3 font-bold text-white aria-disabled:opacity-60">{delivered.review ? "Founder review requested" : "Request my free founder review"}</button>

        <button aria-disabled={delivered.report} onClick={() => { if (!delivered.report) setAction("report"); }} className="mt-3 min-h-12 w-full rounded-full border border-stone-400 bg-white px-4 py-3 font-semibold aria-disabled:opacity-60">{delivered.report ? "Report sent" : "Email my audit report"}</button>

      </div>

      <div className="flex flex-wrap gap-4 text-sm underline"><Link href="/blog/how-to-speed-up-your-website">Understand speed findings</Link><Link href="/blog/ai-built-website-checklist">Check what automation misses</Link></div>

      <button onClick={() => { setData(null); setTokens({ report: "", review: "" }); document.getElementById("audit-url")?.focus(); }} className="min-h-11 text-sm underline">Check another page</button>

    </section>}

    <AuditEmailGate isOpen={action !== null} onClose={closeGate} url={url} auditData={data} leadToken={tokens[action ?? "report"]} action={action ?? "report"} platform={platform} goal={goal} onDelivered={(sent) => setDelivered(previous => ({ ...previous, [sent]: true }))} />

  </div>;

}
