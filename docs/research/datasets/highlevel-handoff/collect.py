"""HighLevel handoff timing: what happens after a custom site sends a lead into HighLevel (Dec 2026).

Runs against our own test sub-account only (a 14-day trial, deleted afterwards). Never submits anything
to another business. Two published workflows in that sub-account, built by hand in HighLevel:
  1. "PCG test 1: contact created": Contact Created -> Add Tag pcg-wf-fired -> Update Source = pcg-workflow
     -> Create/Update Opportunity (Marketing Pipeline, New Lead).
  2. "PCG test 2: chain": Tag Added pcg-wf-fired -> Add Tag pcg-chain-fired.
No workflow sends email or SMS.

Each run: POST /contacts/upsert with a new pcg-test address, the way a custom form backend would. Then poll
GET /contacts/{id} and the opportunity search every POLL seconds until every step shows, or TIMEOUT.
Timings are measured on this laptop from the moment the request was sent, so they include the network
round trip and are accurate to about POLL seconds (1 s).

Run: py -3.13 collect.py --runs 3 --cleanup   (dry run)
     py -3.13 collect.py --runs 60            (full run; appends to runs.jsonl)
Reads HIGHLEVEL_API_KEY and HIGHLEVEL_LOCATION_ID from .env.local and never prints the key.
"""
import argparse, json, pathlib, statistics, time, urllib.error, urllib.request, uuid

ROOT = pathlib.Path(__file__).resolve().parent
REPO = ROOT.parents[3]
ENV = dict(l.split('=', 1) for l in (REPO / '.env.local').read_text(encoding='utf-8-sig').splitlines() if l.startswith('HIGHLEVEL_'))
KEY, LOC = ENV['HIGHLEVEL_API_KEY'].strip(), ENV['HIGHLEVEL_LOCATION_ID'].strip()
API = 'https://services.leadconnectorhq.com'
POLL, TIMEOUT = 1.0, 180  # HighLevel allows 25 requests per 10 s; 2 per poll stays under it
RATE = {}
TRANSIENT = {}  # retried errors, by status code


def call(method, path, body=None):
    req = urllib.request.Request(API + path, method=method, data=json.dumps(body).encode() if body else None,
                                 headers={'Authorization': 'Bearer ' + KEY, 'Version': '2021-07-28', 'Accept': 'application/json',
                                          'Content-Type': 'application/json', 'User-Agent': 'pandacodegen-handoff-test'})
    for attempt in range(5):
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                RATE.update({k: v for k, v in r.headers.items() if 'ratelimit' in k.lower()})
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code == 429 or e.code >= 500:  # rate limited or a server/Cloudflare error: back off and retry
                TRANSIENT[str(e.code)] = TRANSIENT.get(str(e.code), 0) + 1; time.sleep(10 * (attempt + 1)); continue
            raise RuntimeError(f'{method} {path.split("?")[0]} -> {e.code}: {e.read()[:200]!r}')
        except (urllib.error.URLError, TimeoutError, ConnectionError) as e:  # dropped connection: retry
            TRANSIENT['connection'] = TRANSIENT.get('connection', 0) + 1; time.sleep(10 * (attempt + 1))
    raise RuntimeError(f'{method} {path.split("?")[0]} failed 5 times')


def one_run(tag):
    email = f'pcg-test-{tag}@pandacodegen.com'
    t0 = time.perf_counter()
    res = call('POST', '/contacts/upsert', {'locationId': LOC, 'email': email, 'firstName': 'PCG', 'lastName': f'Test {tag}'})
    t_api = time.perf_counter() - t0
    cid = res['contact']['id']
    seen = {}
    while time.perf_counter() - t0 < TIMEOUT and not {'tag', 'field', 'opportunity', 'chain'} <= seen.keys():
        c = call('GET', f'/contacts/{cid}')['contact']
        now = time.perf_counter() - t0
        tags = [t.lower() for t in c.get('tags') or []]
        if 'pcg-wf-fired' in tags: seen.setdefault('tag', now)
        if (c.get('source') or '').lower() == 'pcg-workflow': seen.setdefault('field', now)
        if 'pcg-chain-fired' in tags: seen.setdefault('chain', now)
        if 'opportunity' not in seen:  # one extra call per poll, only until it shows
            opp = call('GET', f'/opportunities/search?location_id={LOC}&contact_id={cid}').get('opportunities') or []
            if opp: seen['opportunity'] = time.perf_counter() - t0; seen['_opp_id'] = opp[0]['id']
        time.sleep(POLL)
    r3 = lambda x: round(x, 2) if x is not None else None
    return {'run': tag, 'contact_id': cid, 'new_contact': res.get('new'), 'api_response_s': r3(t_api),
            'tag_added_s': r3(seen.get('tag')), 'field_updated_s': r3(seen.get('field')),
            'opportunity_created_s': r3(seen.get('opportunity')), 'chained_workflow_s': r3(seen.get('chain')),
            'opportunity_id': seen.get('_opp_id'), 'measured': time.strftime('%Y-%m-%dT%H:%M:%S')}


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--runs', type=int, default=3); ap.add_argument('--cleanup', action='store_true')
    a = ap.parse_args()
    out = ROOT / 'runs.jsonl'
    rows = []
    for i in range(a.runs):
        r = one_run(uuid.uuid4().hex[:8]); rows.append(r)
        if not a.cleanup:
            with out.open('a', encoding='utf-8') as f: f.write(json.dumps(r) + '\n')
        print(f"run {i + 1}: api {r['api_response_s']}s  tag {r['tag_added_s']}  field {r['field_updated_s']}  "
              f"opp {r['opportunity_created_s']}  chain {r['chained_workflow_s']}", flush=True)
        time.sleep(2)
    if a.cleanup:
        for r in rows:
            if r['opportunity_id']: call('DELETE', f"/opportunities/{r['opportunity_id']}")
            call('DELETE', f"/contacts/{r['contact_id']}")
        print('dry-run contacts and opportunities deleted')
    for k in ('api_response_s', 'tag_added_s', 'field_updated_s', 'opportunity_created_s', 'chained_workflow_s'):
        xs = [r[k] for r in rows if r[k] is not None]
        print(f'{k:22} median {statistics.median(xs) if xs else None}  n={len(xs)}/{len(rows)}')
    print('rate-limit headers:', RATE)


if __name__ == '__main__':
    main()
