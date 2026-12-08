"""Join sent.jsonl (what the tests sent) with webhooks.jsonl (when HighLevel's workflows called back)."""
import json, statistics as S, collections as C, time, pathlib
ROOT = pathlib.Path(__file__).resolve().parent
sent = [json.loads(l) for l in open(ROOT / 'sent.jsonl')]
hooks = C.defaultdict(list)
for l in open(ROOT / 'webhooks.jsonl'):
    if not l.strip(): continue
    h = json.loads(l); hooks[(h['path'], h['contact_id'])].append(h['t'])
def stats(name, xs, n):
    xs = sorted(xs)
    if not xs: print(f'{name}: 0/{n}'); return
    q = S.quantiles(xs, n=20) if len(xs) > 2 else [xs[0], xs[-1]]
    print(f'{name}: {len(xs)}/{n}  median {S.median(xs):.1f}s  p95 {q[-1]:.1f}s  min {xs[0]:.1f}s  max {xs[-1]:.1f}s')
for test, path, target in (('wait5', 'wait5', 300), ('wait60', 'wait60', 3600)):
    rows = [s for s in sent if s['test'] == test and s['step'] == 'tagged']
    stats(f'{test} delay after tag', [hooks[(path, s['contact_id'])][0] - s['t_sent'] for s in rows if hooks[(path, s['contact_id'])]], len(rows))
    stats(f'{test} overshoot vs {target}s', [hooks[(path, s['contact_id'])][0] - s['t_sent'] - target for s in rows if hooks[(path, s['contact_id'])]], len(rows))
fails = [s for s in sent if s['test'] == 'fail' and s['step'] == 'tagged']
for s in fails:
    ts = hooks[('fail', s['contact_id'])]; print('fail', len(ts), 'calls at', [round(t - s['t_sent']) for t in ts])
pairs = [s for s in sent if s['test'] == 'booking' and s['step'] == 'pair']
oks = C.Counter(sum(v['ok'] for v in p['result'].values()) for p in pairs); print('booking pairs by successful bookings:', dict(oks))
errs = C.Counter(v.get('error', '')[:90] for p in pairs for v in p['result'].values() if not v['ok']); print(errs.most_common(3))
booked = [hooks[('booked', c)] for p in pairs for c in (p['a'], p['b'])]; print('booked webhooks:', sum(len(b) for b in booked), 'for', len(pairs) * 2, 'contacts')
print('now', round(time.time()))
