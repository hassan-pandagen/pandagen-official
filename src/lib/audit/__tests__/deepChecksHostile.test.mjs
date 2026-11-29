/**
 * The audit reads any page a visitor names, up to 1.5 MB. Until 29 Nov 2026, broken HTML
 * could make its patterns backtrack for seconds or minutes (33 KB of unclosed canonical
 * tags took 12 s) and block the server. These pages must now finish quickly, and the
 * tag reading that replaced the patterns must still find what it should.
 */
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import test from 'node:test';

const nodeRequire = createRequire(import.meta.url);
const ts = nodeRequire('typescript');
const source = await readFile(new URL('../deepChecks.ts', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
const runtimeModule = { exports: {} };
new Function('require', 'module', 'exports', compiled)((specifier) => {
  if (specifier === './publicFetch') return { fetchPublicText: async () => { throw new Error('no network in unit tests'); } };
  throw new Error(`Unexpected test dependency: ${specifier}`);
}, runtimeModule, runtimeModule.exports);
const { evaluateDeepChecks } = runtimeModule.exports;

const run = (html, robotsText = 'User-agent: *\nAllow: /') => evaluateDeepChecks({
  url: 'https://example.com/', html, htmlOk: true, headers: new Headers(),
  robotsText, robotsOk: true, sitemapText: '', sitemapOk: false, llmsOk: false, aiTxtOk: false,
}, { performanceScore: 80 });
const findings = (result, id) => result.checks.find((check) => check.id === id).findings.join(' | ');

const LIMIT = 1_500_000;
const hostile = {
  'unclosed canonical links': '<link rel="canonical" ',
  'unclosed anchors': '<a>',
  'unclosed headings': '<h1>',
  'unclosed JSON-LD scripts': '<script type="application/ld+json">',
  'bare angle brackets': '<',
  'one endless word': 'a',
  'blank lines': '\n',
};

for (const [label, unit] of Object.entries(hostile)) {
  test(`a 1.5 MB page of ${label} finishes quickly`, () => {
    const html = unit.repeat(Math.floor(LIMIT / unit.length));
    const started = Date.now();
    run(html, unit === '\n' ? html : undefined);
    assert.ok(Date.now() - started < 3_000, `${label} took ${Date.now() - started} ms`);
  });
}

test('tags are found in any attribute order and letter case', () => {
  const html = `<HTML><head><META content="width=device-width" NAME="viewport">
    <link href="https://example.com/a" rel="canonical"><meta name="robots" content="noindex">
    <script TYPE="application/ld+json">{"@type":"Organization"}</script></head>
    <BODY><H1>Title</H1><a href="/contact">Contact us</a></BODY></HTML>`;
  const result = run(html);
  assert.match(findings(result, 'crawl-budget'), /Canonical URL set: https:\/\/example\.com\/a/);
  assert.match(findings(result, 'indexing-speed'), /noindex/);
  assert.match(findings(result, 'structured-data'), /Organization/);
  assert.match(findings(result, 'mobile-first-ux'), /Viewport meta tag present/);
  assert.match(findings(result, 'visual-hierarchy'), /H1: "Title"/);
});

test('positions stay right after letters that change length when lowercased', () => {
  // "İ" lowercases to two characters; a lowercased copy would shift every later position.
  const html = `<p>${'İ'.repeat(50)}</p><script type="application/ld+json">{"@type":"Organization"}</script>`;
  assert.match(findings(run(html), 'structured-data'), /Organization/);
});

test('a Disallow: / for one AI bot is not reported as blocking all crawling', () => {
  const cloudflareStyle = 'User-agent: *\nAllow: /\n\nUser-agent: GPTBot\nDisallow: /\n\nSitemap: https://example.com/sitemap.xml';
  const crawl = findings(run('<html></html>', cloudflareStyle), 'crawl-budget');
  assert.doesNotMatch(crawl, /blocks all crawling/);
  const everyone = findings(run('<html></html>', 'User-agent: *\nDisallow: /'), 'crawl-budget');
  assert.match(everyone, /blocks all crawling/);
});
