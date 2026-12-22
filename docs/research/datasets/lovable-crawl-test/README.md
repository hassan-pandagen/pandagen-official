# Lovable crawl test, 21-22 December 2026

Two small test sites we built on Lovable's free plan and published as Public, each with two pages and made-up phrases.

| | A | B |
|---|---|---|
| Address | https://panda-crawl-test-a.lovable.app | https://panda-crawl-test-b.lovable.app |
| Stack | TanStack Start (Lovable's default for new projects) | React + Vite + react-router-dom, browser-only |
| Plain request (21 Dec, UTC), / and /about | 200; H1, test phrase and title present | 200; empty `<div id="root"></div>`, no H1, phrase or title |
| Google Rich Results Test, / only (22 Dec) | H1, phrase and title present | H1, phrase and title present |

- Plain request: `curl -s <url>` with curl's default user agent. The raw responses are the four HTML files here, with Lovable's page token removed.
- Google: Rich Results Test (smartphone), "View tested page", HTML tab, searched for the H1 and the phrase.

Limits:
- Site B is a new project that Lovable's agent rebuilt as a browser-only app at our request. It is not one of Lovable's original pre-May 2026 projects.
- Lovable says it serves pre-rendered pages to crawlers it has verified on older React + Vite projects. This test does not show whether Google's tool received a pre-rendered page or ran the JavaScript itself.
- Two sites, one test each. It says nothing about indexing or ranking.
