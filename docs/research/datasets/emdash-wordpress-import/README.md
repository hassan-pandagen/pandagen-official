# WordPress export converted with EmDash's CLI (8 Dec 2026)

What survives when a WordPress site is converted with EmDash 1.7.1's command-line importer. Used on
/blog/cloudflare-emdash-wordpress-replacement (#import-test).

- Source: WordPress's public theme test data (https://github.com/WordPress/theme-test-data, `themeunittestdata.wordpress.xml`,
  downloaded 8 Dec 2026): 79 posts and pages, 37 media files, 33 comments, 70 menu items, 13 nested pages,
  scheduled, draft, password-protected and sticky posts, and every core block type.
- Target: a fresh `npm create emdash@1.7.1 -- --template node:blog --platform node`, default migration config, nothing edited.
- Route: `emdash import wordpress <wxr> --prepare`, then `--execute`. This writes JSON files. It is not the admin WXR
  upload (which loads straight into the database and rewrites URLs) and not the EmDash Exporter plugin (which adds
  comments, menus, SEO fields and settings). EmDash's exporter route only connects to public addresses, so it can't
  be tested against a local WordPress.

| File | What it is |
|---|---|
| count_wxr.py | Counts the WXR export by type and status |
| analyse.py | Compares the export with the converted files; writes results.json and public/resources/emdash-wordpress-import.csv |
| results.json | Full results, including the status mapping and block types |

The converted files and downloaded media stay outside the repo (C:/Projects/emdash-pilot), since they are a copy of
the test data. Re-run the commands above to reproduce them.
