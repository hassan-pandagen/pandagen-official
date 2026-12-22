# Lovable crawl test, 21-22 December 2026

Two small test sites we built on Lovable's free plan and published as Public, each with two pages and made-up phrases.

| | A | B |
|---|---|---|
| Address | https://panda-crawl-test-a.lovable.app | https://panda-crawl-test-b.lovable.app |
| Stack | TanStack Start (Lovable's default for new projects) | React + Vite + react-router-dom, browser-only |
| Plain request, 3 rounds, / and /about | 200; H1, phrase and title in the HTML, 6 of 6 | 200; empty `<div id="root"></div>`, 0 of 6 |
| Same request asking for Markdown, 3 rounds | H1 and phrase present, 6 of 6 | H1 and phrase present, 6 of 6 |
| Google Rich Results Test, completed runs | content present, 2 of 2 | content present, 4 of 4 |
| Page that does not exist | 404 | 200 with the empty app shell |
| /robots.txt, /sitemap.xml | 200, 404 | 404, 404 |
| Canonical tag in the HTML | none | none |

Files: `plain-requests.json` (curl, default user agent, all rounds with times), `google-rich-results.json`, `lighthouse.json` (PageSpeed Insights API, mobile), and the four raw HTML responses with Lovable's page token removed.

Notes and limits:
- Markdown request: `curl -s -H "Accept: text/markdown" <url>`. Lovable documents this for both stacks: https://docs.lovable.dev/features/seo-aeo
- Site B is a new project that Lovable's agent rebuilt as a browser-only app at our request. It is not one of Lovable's original pre-May 2026 projects. Its missing robots.txt and meta description come from that rebuild, so we do not treat them as stack differences.
- Lovable says it pre-renders older React + Vite apps for verified crawlers. This test does not show whether Google's tool received a pre-rendered page or ran the JavaScript itself.
- Python's default urllib client was refused on page requests (403, error code 1010), so all counted rounds use curl.
- Lighthouse: three calls per site returned two distinct runs each; the repeat was a cached result and is removed.
- Two sites. It says nothing about indexing or ranking.
