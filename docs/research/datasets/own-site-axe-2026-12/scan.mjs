// Runs axe-core on every page in our sitemap. Usage: node scan.mjs <chrome path> <profile dir> [base url]
import { spawn } from "node:child_process";
import fs from "node:fs";
const [, , chrome, profile, base = "https://www.pandacodegen.com"] = process.argv;
const here = new URL(".", import.meta.url);
const axe = fs.readFileSync(new URL("../../../../node_modules/axe-core/axe.min.js", here), "utf8");
const xml = await (await fetch(base + "/sitemap.xml")).text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace("https://www.pandacodegen.com", base)).filter((u) => new RegExp(process.env.ONLY ?? ".").test(u));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = spawn(chrome, ["--remote-debugging-port=9388", "--headless", "--user-data-dir=" + profile, "about:blank"], { stdio: "ignore" });
await sleep(2000);
const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const pages = [];
async function worker(queue) {
  for (let url; (url = queue.shift()); ) {
    const tab = await (await fetch("http://127.0.0.1:9388/json/new?about:blank", { method: "PUT" })).json();
    const ws = new WebSocket(tab.webSocketDebuggerUrl);
    await new Promise((r) => (ws.onopen = r));
    let id = 0, loaded;
    const pending = {};
    ws.onmessage = (e) => { const d = JSON.parse(e.data); if (d.id) pending[d.id]?.(d.result ?? { error: d.error }); else if (d.method === "Page.loadEventFired") loaded?.(); };
    const send = (method, params = {}) => new Promise((r) => { pending[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
    await send("Page.enable");
    await send("Network.enable");
    // Keep our own visit out of analytics and ads.
    await send("Network.setBlockedURLs", { urls: ["*googletagmanager*", "*google-analytics*", "*facebook*", "*clarity.ms*", "*/_vercel/*"] });
    await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
    // Entrance animations fade text in; measure the settled page.
    await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
    const load = new Promise((r) => (loaded = r));
    await send("Page.navigate", { url });
    await Promise.race([load, sleep(25000)]);
    await sleep(5000);
    await send("Runtime.evaluate", { expression: axe });
    const res = await send("Runtime.evaluate", { awaitPromise: true, returnByValue: true, expression: `axe.run(document,{runOnly:{type:"tag",values:${JSON.stringify(tags)}}}).then(r=>({title:document.title,v:r.violations.map(v=>({id:v.id,n:v.nodes.length,ex:v.nodes.slice(0,3).map(x=>x.html.slice(0,200))}))}))` });
    pages.push({ url, ...(res.result?.value ?? { error: JSON.stringify(res).slice(0, 300) }) });
    ws.close();
    await fetch("http://127.0.0.1:9388/json/close/" + tab.id);
  }
}
const queue = [...urls];
await Promise.all([1, 2, 3, 4].map(() => worker(queue)));
browser.kill();
pages.sort((a, b) => a.url.localeCompare(b.url));
const byRule = {};
for (const p of pages) for (const v of p.v ?? []) byRule[v.id] = (byRule[v.id] ?? 0) + v.n;
const out = { date: new Date().toISOString().slice(0, 10), tool: "axe-core " + axe.match(/axe v([\d.]+)/)?.[1], tags, viewport: "1280x900, reduced motion", urls: urls.length, scanned: pages.filter((p) => p.v).length, pagesWithProblems: pages.filter((p) => p.v?.length).length, problems: Object.values(byRule).reduce((a, b) => a + b, 0), byRule, pages };
fs.writeFileSync(new URL("results.json", here), JSON.stringify(out, null, 1));
console.log({ ...out, pages: undefined }, pages.filter((p) => p.error).map((p) => p.url));
