# WordPress core and PHP versions in use (22 Dec 2026)

Used on /blog/wordpress-plugin-security-2026.

- Source: WordPress.org's public stats API (`/stats/wordpress/1.0/` and `/stats/php/1.0/`), the figures behind wordpress.org/about/stats. Percentages of the sites that report to WordPress.org.
- "Unsupported PHP" means a branch php.net lists as end of life on the collection date: 8.1 and older. PHP 8.2 loses security support on 31 December 2026.
- Limits: core figures are by branch, so a site on 7.1 may or may not have 7.1.5. The API doesn't show plugin versions or whether a site is still in use. Some Linux distributions backport fixes to old PHP branches.

Files: `collect.py`, `dataset.json`.
