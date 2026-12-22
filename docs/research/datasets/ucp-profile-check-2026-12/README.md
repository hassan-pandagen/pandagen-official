# UCP profile check, 22 Dec 2026

One plain `curl` request each to `/.well-known/ucp` on 12 well-known online retailers, picked by hand because they were expected to use Shopify. Sites are numbered, not named. Not a random sample.

| Result | Stores |
|---|---|
| 200, valid JSON, UCP version 2026-08-25 | 9 |
| 404 | 2 |
| 429 (request blocked, so no result) | 1 |

All 9 that returned a profile also sent Shopify response headers on their homepage. We didn't investigate why the two 404s had no profile. A profile shows that the store publishes UCP capabilities; it doesn't show that Google checkout is active or approved.

Repeat it for any store: `curl -sL https://example.com/.well-known/ucp`
