"""HighLevel tests timed by HighLevel's own webhooks (Dec 2026). Needs receiver.py + a tunnel running.

Every test logs what it sent to sent.jsonl (wall-clock epoch seconds, same clock as receiver.py), and the
workflows' Webhook steps land in webhooks.jsonl. analyse.py joins the two on contact id.
  burst    N new leads sent in waves of 25 (HighLevel's API limit is 25 requests per 10 s), all at once per wave
  wait5    N contacts tagged pcg-wait5  -> workflow waits 5 minutes -> webhook /wait5
  wait60   N contacts tagged pcg-wait60 -> workflow waits 1 hour    -> webhook /wait60
  fail     N contacts tagged pcg-fail-test -> webhook to /fail, which always answers HTTP 500 (retries?)
  booking  N pairs of bookings for the same 30-minute slot on the test calendar, sent at the same moment
Run: py -3.13 webhook_tests.py TEST --n N
"""
import argparse, json, threading, time, uuid
from collect import call, LOC, ROOT

SENT = ROOT / 'sent.jsonl'
CAL = 'g9fMOlmqRxklQ18ViLH7'  # "PCG test calendar": 30-minute slots, 1 booking per slot, no notifications
LOCK = threading.Lock()


def log(**row):
    with LOCK, SENT.open('a', encoding='utf-8') as f:
        f.write(json.dumps(row) + '\n')


def new_contact(test, extra=None):
    t = time.time()
    r = call('POST', '/contacts/upsert', {'locationId': LOC, 'email': f'pcg-test-{test}-{uuid.uuid4().hex[:8]}@pandacodegen.com',
                                          'firstName': 'PCG ' + test})
    log(test=test, step='created', contact_id=r['contact']['id'], t_sent=round(t, 3), t_ok=round(time.time(), 3), **(extra or {}))
    return r['contact']['id']


def tagged(test, tag, n):
    for i in range(n):
        cid = new_contact(test)
        time.sleep(1)
        t = time.time(); call('POST', f'/contacts/{cid}/tags', {'tags': [tag]})
        log(test=test, step='tagged', contact_id=cid, t_sent=round(t, 3), t_ok=round(time.time(), 3))
        time.sleep(1.5)


def burst(n, wave=25):
    for w in range(0, n, wave):
        ts = [threading.Thread(target=new_contact, args=('burst', {'wave': w // wave + 1})) for _ in range(min(wave, n - w))]
        [t.start() for t in ts]; [t.join() for t in ts]
        time.sleep(11)


def booking(n):
    now = int(time.time() * 1000)
    slots = call('GET', f'/calendars/{CAL}/free-slots?startDate={now + 86400000}&endDate={now + 86400000 * 30}&timezone=America/Chicago')
    starts = [s for day, v in sorted(slots.items()) if isinstance(v, dict) for s in v.get('slots', [])][:n]
    for i, start in enumerate(starts):
        a, b = new_contact('booking'), new_contact('booking')
        res = {}

        def book(cid, k):
            try:
                r = call('POST', '/calendars/events/appointments', {'calendarId': CAL, 'locationId': LOC, 'contactId': cid,
                                                                     'startTime': start, 'title': 'PCG test booking'})
                res[k] = {'ok': True, 'id': r.get('id'), 'status': r.get('appointmentStatus')}
            except RuntimeError as e:
                res[k] = {'ok': False, 'error': str(e)[:160]}
        ts = [threading.Thread(target=book, args=(cid, k)) for k, cid in (('a', a), ('b', b))]
        t = time.time(); [x.start() for x in ts]; [x.join() for x in ts]
        log(test='booking', step='pair', slot=start, a=a, b=b, t_sent=round(t, 3), result=res)
        print(i + 1, start, {k: v['ok'] for k, v in res.items()}, flush=True)
        time.sleep(2)


if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('test'); ap.add_argument('--n', type=int, default=60); a = ap.parse_args()
    {'burst': lambda: burst(a.n), 'wait5': lambda: tagged('wait5', 'pcg-wait5', a.n), 'wait60': lambda: tagged('wait60', 'pcg-wait60', a.n),
     'fail': lambda: tagged('fail', 'pcg-fail-test', a.n), 'booking': lambda: booking(a.n)}[a.test]()
    print('done', a.test)
