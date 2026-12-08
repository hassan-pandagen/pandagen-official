"""Build public/resources/highlevel-handoff-tests.csv from the raw logs, without contact ids or emails.
Raw logs (runs.jsonl, scenarios.jsonl, sent.jsonl, webhooks.jsonl) stay local; see README.md.
Run: py -3.13 to_csv.py   (prints the summary figures used on the blog post)
"""
import collections as C, csv, json, pathlib, statistics as S
ROOT = pathlib.Path(__file__).resolve().parent
OUT = ROOT.parents[3] / 'public' / 'resources' / 'highlevel-handoff-tests.csv'
load = lambda n: [json.loads(l) for l in open(ROOT / n, encoding='utf-8') if l.strip()]
runs, scen, sent, hooks_raw = load('runs.jsonl'), load('scenarios.jsonl'), load('sent.jsonl'), load('webhooks.jsonl')
hooks = C.defaultdict(list)
for h in hooks_raw: hooks[(h['path'], h['contact_id'])].append(h['t'])
rows = []  # (test, run, measure, value)
for i, r in enumerate(runs, 1):
    for k in ('api_response_s', 'tag_added_s', 'field_updated_s', 'opportunity_created_s', 'chained_workflow_s'):
        rows.append(('handoff', i, k, r[k]))
for i, s in enumerate([s for s in sent if s['test'] == 'burst'], 1):
    t = hooks[('wf1', s['contact_id'])]
    rows.append(('burst', i, f"wave{s.get('wave')}_workflow_done_s", round(t[0] - s['t_sent'], 2) if t else None))
for t, path in (('wait5', 'wait5'), ('wait60', 'wait60')):
    for i, s in enumerate([s for s in sent if s['test'] == t and s['step'] == 'tagged'], 1):
        h = hooks[(path, s['contact_id'])]
        rows.append((t, i, 'webhook_after_tag_s', round(h[0] - s['t_sent'], 2) if h else None))
for i, s in enumerate([s for s in sent if s['test'] == 'fail' and s['step'] == 'tagged'], 1):
    for n, t in enumerate(sorted(hooks[('fail', s['contact_id'])]), 1):
        rows.append(('failing_webhook', i, f'attempt{n}_s', round(t - s['t_sent'], 1)))
for i, p in enumerate([s for s in sent if s['test'] == 'booking' and s['step'] == 'pair'], 1):
    rows.append(('double_booking', i, 'bookings_accepted_of_2', sum(v['ok'] for v in p['result'].values())))
keep = {'same-email': ('same_contact', 'second_new', 'opportunities', 'name_after'), 'same-phone': ('same_contact', 'second_ok'),
        'race': ('same_id_returned', 'opportunities'), 'fidelity': ('all_match', 'note_len_back')}
for r in scen:
    if r['scenario'] in keep:
        for k in keep[r['scenario']]:
            v = r.get(k)
            rows.append((r['scenario'], r['run'], k, 'changed' if k == 'name_after' and v != 'PCG' else v))
    elif r['scenario'] == 'bad-input':
        for k, v in r.items():
            if isinstance(v, dict): rows.append(('bad-input', r['run'], f'{k}_accepted', v.get('accepted')))
OUT.parent.mkdir(exist_ok=True)
with open(OUT, 'w', newline='', encoding='utf-8') as f:
    w = csv.writer(f); w.writerow(['test', 'run', 'measure', 'value']); w.writerows(rows)
print('wrote', len(rows), 'rows to', OUT.name)
by = C.defaultdict(list)
for t, _, m, v in rows:
    if isinstance(v, (int, float)) and not isinstance(v, bool): by[(t, m.split('_s')[0] if t == 'burst' else m)].append(v)
for k, xs in sorted(by.items()):
    xs = sorted(xs); print(k, 'n', len(xs), 'median', round(S.median(xs), 2), 'max', xs[-1], 'min', xs[0])
for t in keep:
    print(t, len([r for r in scen if r['scenario'] == t]), 'runs')
