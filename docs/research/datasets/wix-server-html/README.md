# Is a Wix page readable without JavaScript? (16 Dec 2026)

Used on /blog/is-wix-bad-for-seo, section "Can Google read a Wix site?".

## Method

- `collect.py` takes the 59 live Wix business sites from `../wix-third-party-scripts` (URL map in `output/`, git-ignored) and fetches each home page once as plain HTML. No JavaScript runs. The request identifies itself as PandaCodeGen research, not as Googlebot.
- Recorded per site: a non-empty `<title>`, an `<h1>`, a canonical tag, words of visible text (scripts, styles and SVG removed), HTML size and number of `<script>` tags.

## Results

58 of 59 loaded. All 58 had a title and a canonical tag. 48 had an H1 (10 had none). 52 had at least 100 words of text. Medians: 435 words, 872 KB of HTML, 56 script tags (HTML size ranged from 171 KB to 4,103 KB).

## Limits

- Home pages only, one fetch each, on one day.
- Wix could serve different HTML to Google's own crawler; this shows what any client that doesn't run JavaScript receives.
- Sites came from search results for small-business Wix sites, so this isn't a random sample of all Wix sites.
