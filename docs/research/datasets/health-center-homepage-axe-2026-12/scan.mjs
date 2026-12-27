// One load of each sampled home page, then axe-core with the WCAG 2.1 A and AA rules the HHS regulation names.
// Usage: node scan.mjs <chrome path> <folder with sample.json> [part] [parts]
// Run it from the repo root so axe-core is found. <folder> also needs plugins.txt: accessibility plug-in script names
// joined with "|". Ours isn't published, because we name no vendor. Private results (with addresses) stay in <folder>;
// summarize.py writes the published file, which names no one.
import { spawn } from "node:child_process";
import fs from "node:fs";
const [, , chrome, dir, part = "0", parts = "1"] = process.argv;
const axe = fs.readFileSync("node_modules/axe-core/axe.min.js", "utf8");
const sample = JSON.parse(fs.readFileSync(`${dir}/sample.json`, "utf8")).map((host, n) => ({ n, host })).filter((s) => s.n % +parts === +part);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9600 + +part;
const browser = spawn(chrome, ["--remote-debugging-port=" + port, "--headless", "--user-data-dir=" + `${dir}/profile-${part}`, "about:blank"], { stdio: "ignore" });
for (let i = 0; i < 40; i++) { try { await fetch(`http://127.0.0.1:${port}/json/version`); break; } catch { await sleep(250); } }
const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];
const plugin = fs.readFileSync(`${dir}/plugins.txt`, "utf8").trim();
const barred = async (host) => { try { // the site asks every robot to stay away
  const t = await (await fetch(`https://${host}/robots.txt`, { signal: AbortSignal.timeout(8000) })).text(); let on = false, last = "";
  for (const raw of t.split(/\r?\n/)) { const l = raw.replace(/#.*/, "").trim(), m = l.match(/^([a-z-]+)\s*:\s*(.*)$/i); if (!m) continue; const k = m[1].toLowerCase(), v = m[2].trim();
    if (k === "user-agent") { on = last === "user-agent" ? on || v === "*" : v === "*"; } else if (k === "disallow" && on && v === "/") return true; last = k; } } catch {} return false; };
const out = [];
async function one({ n, host }) {
  const rec = { n, host };
  if (await barred(host)) return { ...rec, skipped: "robots.txt" };
  const tab = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" })).json();
  const ws = new WebSocket(tab.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  let id = 0, loaded, status = 0; const pend = {};
  ws.onmessage = (e) => { const d = JSON.parse(e.data); if (d.id) pend[d.id]?.(d.result ?? { error: d.error }); else if (d.method === "Page.loadEventFired") loaded?.(); else if (d.method === "Network.responseReceived" && d.params.type === "Document" && d.params.frameId === tab.id) status = d.params.response.status; };
  const send = (method, params = {}) => Promise.race([new Promise((r) => { pend[++id] = r; ws.send(JSON.stringify({ id, method, params })); }), sleep(45000).then(() => ({ error: "timeout" }))]);
  const ev = async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result?.value;
  try {
    await send("Page.enable"); await send("Network.enable");
    await send("Network.setBlockedURLs", { urls: ["*google-analytics.com*", "*facebook*", "*clarity.ms*", "*doubleclick*", "*hotjar*"] }); // our visit stays out of their statistics
    await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
    await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
    for (const u of [`https://${host}/`, `https://www.${host}/`, `http://${host}/`]) { const l = new Promise((r) => (loaded = r)); const nav = await send("Page.navigate", { url: u }); if (nav.errorText) { rec.netError = nav.errorText; continue; } delete rec.netError; await Promise.race([l, sleep(25000)]); break; }
    if (!rec.netError) { await sleep(6000);
      Object.assign(rec, { status }, await ev(`({url:location.href,title:document.title.slice(0,120),text:document.body.innerText.length,health:/health|clinic|medical|patient|dental/i.test(document.body.innerText),wall:/just a moment|attention required|access denied|verify you are (a )?human|checking your browser|pardon our interruption|request unsuccessful|security check|403 forbidden/i.test(document.title+" "+document.body.innerText.slice(0,600)),plugin:[...document.scripts].map(s=>s.src).concat(performance.getEntriesByType("resource").map(r=>r.name)).map(u=>(u.match(/${plugin}/i)||[])[0]).filter(Boolean)[0]??null})`));
      await ev(axe + ";0");
      Object.assign(rec, await ev(`axe.run(document,{iframes:false,runOnly:{type:"tag",values:${JSON.stringify(tags)}}}).then(r=>({passes:r.passes.length,v:r.violations.map(v=>({id:v.id,impact:v.impact,n:v.nodes.length,ex:v.nodes[0].html.slice(0,160)}))}))`) ?? { axeError: true }); }
  } catch (e) { rec.err = String(e).slice(0, 120); }
  ws.close(); await fetch(`http://127.0.0.1:${port}/json/close/${tab.id}`).catch(() => {});
  return rec;
}
const queue = [...sample];
await Promise.all([1, 2, 3, 4].map(async () => { for (let s; (s = queue.shift()); ) { out.push(await one(s)); fs.writeFileSync(`${dir}/raw-${part}.json`, JSON.stringify(out)); } }));
browser.kill();
console.log(`part ${part}: ${out.length} done, with a result ${out.filter((o) => o.v).length}`); process.exit();
