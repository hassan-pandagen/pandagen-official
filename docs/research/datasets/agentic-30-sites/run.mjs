// Agentic Browsing across 30 live sites, PageSpeed Insights API (mobile).
// Usage: PAGESPEED_API_KEY=... node run.mjs   (reads sites.json, writes raw.json and summary.csv)
// The key is read from the environment and never written to disk.
import fs from 'node:fs';
import path from 'node:path';
const dir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const KEY = process.env.PAGESPEED_API_KEY;
if (!KEY) { console.error('PAGESPEED_API_KEY missing'); process.exit(1); }
const sites = JSON.parse(fs.readFileSync(path.join(dir, 'sites.json'), 'utf8'));
const AUDITS = ['agent-accessibility-tree', 'cumulative-layout-shift', 'llms-txt', 'ard-schema', 'webmcp-form-coverage', 'webmcp-registered-tools', 'webmcp-schema-validity'];
async function run(url) {
  const api = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}&strategy=mobile&category=agentic-browsing&key=${KEY}`;
  const r = await fetch(api, { signal: AbortSignal.timeout(180000) });
  const j = await r.json();
  if (!r.ok || !j.lighthouseResult) throw new Error(j.error?.message || `HTTP ${r.status}`);
  const lr = j.lighthouseResult; const cat = lr.categories?.['agentic-browsing'];
  const audits = {};
  for (const id of AUDITS) { const a = lr.audits?.[id]; if (a) audits[id] = { score: a.score, mode: a.scoreDisplayMode, display: a.displayValue ?? null, numeric: a.numericValue ?? null, title: a.title, items: a.details?.items?.length ?? null }; }
  return { lighthouseVersion: lr.lighthouseVersion, fetchTime: lr.fetchTime, finalUrl: lr.finalDisplayedUrl || lr.finalUrl, categoryScore: cat?.score ?? null, auditRefs: cat?.auditRefs?.map(x => x.id), audits, runWarnings: lr.runWarnings || [] };
}
const out = [];
for (let i = 0; i < sites.length; i += 5) {
  await Promise.all(sites.slice(i, i + 5).map(async s => {
    let res = null, err = null;
    for (let t = 0; t < 2 && !res; t++) { try { res = await run(s.url); } catch (e) { err = String(e.message || e); } }
    out.push({ ...s, ok: !!res, error: res ? null : err, ...(res || {}) });
    console.log(s.group, s.url, res ? 'ok' : 'FAIL ' + err);
  }));
}
out.sort((a, b) => a.group.localeCompare(b.group) || a.url.localeCompare(b.url));
fs.writeFileSync(path.join(dir, 'raw.json'), JSON.stringify({ runDate: new Date().toISOString(), strategy: 'mobile', source: 'PageSpeed Insights API v5, category=agentic-browsing', results: out }, null, 2));
const pass = a => a && a.mode !== 'notApplicable' && a.score >= 0.9; // Lighthouse shows 0.9 and above as passed
const rows = ['group,platform,ok,lighthouse,category_score,accessibility_tree,layout_shift,llms_txt,ard'];
for (const r of out) { const A = r.audits || {}; const f = id => !A[id] ? '' : A[id].mode === 'notApplicable' ? 'n/a' : pass(A[id]) ? 'pass' : 'fail';
  rows.push([r.group, r.platform, r.ok, r.lighthouseVersion || '', r.categoryScore ?? '', f('agent-accessibility-tree'), f('cumulative-layout-shift'), f('llms-txt'), f('ard-schema')].join(',')); }
fs.writeFileSync(path.join(dir, 'summary.csv'), rows.join('\n') + '\n');
