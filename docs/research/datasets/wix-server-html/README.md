# Is a Wix page readable without JavaScript? (16 Dec 2026)

Used on /blog/is-wix-bad-for-seo, section "Can Google read a Wix site?".

## Method

- `collect.py` takes the 59 live Wix business sites from `../wix-third-party-scripts` (URL map in `output/`, git-ignored) and fetches each home page once as plain HTML. No JavaScript runs. The request identifies itself as PandaCodeGen research, not as Googlebot.
- Recorded per site: a non-empty `<title>`, an `<h1>`, a canonical tag, words of visible text (scripts, styles and SVG removed), HTML size and number of `<script>` tags.

## Results

58 of 59 loaded (W49 returned an HTTP error). All 58 had a title and a canonical tag. 48 had an H1 (10 had none). 52 had at least 100 words of text. Medians: 435 words, 872 KB of HTML, 56 script tags (HTML size ranged from 171 KB to 4,103 KB).

## Limits

- Home pages only, one fetch each, on one day.
- Of the 10 home pages without an H1, 8 used H2 to H6 headings (likely the main title set to a smaller level in the editor) and 2 had no headings, only images and about 50 words. None used `aria-level="1"`.
- 6 home pages had under 100 words: 4 with an H1 and 11 to 18 images each, plus the 2 near-empty pages above.
- Script tags include inline and JSON data blocks. The 872 KB and 56-script medians are descriptive; there's no non-Wix baseline in this test.
- Title and canonical are added by Wix by default, so their presence is a platform result, not a sign of good titles.
- Wix could serve different HTML to Google's own crawler; this shows what any client that doesn't run JavaScript receives.
- Sites came from search results for small-business Wix sites, so this isn't a random sample of all Wix sites.
