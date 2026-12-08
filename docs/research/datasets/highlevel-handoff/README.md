# HighLevel handoff tests (8 Dec 2026)

What happens after a custom website sends a lead into HighLevel: how fast the workflows run, how duplicates and
bad input are handled, how accurate wait steps are, how failed webhooks are retried, and what happens when two
people book the same slot. Used on /blog/gohighlevel-keep-crm-replace-website (#handoff-test).

- Account: our own 14-day HighLevel trial sub-account, deleted after the tests. No other business was contacted.
- No workflow sent email or SMS. Test addresses were pcg-test-*@pandacodegen.com; phone numbers used the 555-01xx fiction range.
- Workflows were built by hand in HighLevel (see the docstrings in collect.py and webhook_tests.py).

| Script | What it does |
|---|---|
| collect.py | 60 leads through POST /contacts/upsert, then polls each contact every 1 s for the tag, field, opportunity and chained workflow |
| scenarios.py | Duplicates (same email, same phone, simultaneous submits), field fidelity, bad input |
| webhook_tests.py | Burst of 50, 5-minute and 1-hour waits, failing webhook, double booking; timed by the workflows' own webhooks |
| receiver.py | Local webhook receiver behind a Cloudflare quick tunnel; /fail always answers 500 |
| analyse.py | Joins what was sent with the webhooks received |
| to_csv.py | Writes public/resources/highlevel-handoff-tests.csv (no contact ids or emails) and prints the summary |

Raw logs (*.jsonl) hold HighLevel contact ids and test emails, so they stay local (.gitignore). The CSV carries every
measurement. Two webhooks were lost while the receiver was restarted (one 5-minute wait, one booking); HighLevel did
not resend them, and they are excluded. Six early race runs predate the distinct-id check; all 60 returned the same
contact id to both requests.

Needs HIGHLEVEL_API_KEY and HIGHLEVEL_LOCATION_ID in .env.local; the key is never printed.
