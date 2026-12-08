"""HighLevel handoff edge cases (Dec 2026): duplicates, field fidelity, retries, bad input.

Same test sub-account and rules as collect.py (no messaging, our own trial account, deleted afterwards).
Scenarios (run with --scenario NAME --runs N; results append to scenarios.jsonl):
  same-email     upsert the same email twice, 5 s apart: same contact? workflow fired once or twice?
  same-phone     upsert a phone, then the same phone with a different email: merged or a second contact?
  race           two upserts with the same email sent at the same moment (a form retry): one contact or two?
  fidelity       names with accents, emoji and other scripts, a 2,000-character note in a custom field,
                 company, address and website: does every value read back exactly as sent?
  bad-input      invalid email, no email or phone, a 300-character first name: accepted, rejected or changed?
Phone numbers use the 555-01xx range, which US numbering reserves for fiction.
"""
import argparse, json, pathlib, random, threading, time, uuid
from collect import call, LOC, ROOT, TRANSIENT

OUT = ROOT / 'scenarios.jsonl'
SAMPLES = ['José Peña', 'Zoë Brontë', 'Mårten Ångström', 'Łukasz Żółć', 'Nguyễn Thị Hà', 'Müller-Lüdenscheidt',
           "O'Connor", 'Søren Kierkegaard', 'Renée 🌟', 'Ana 👩🏽‍⚕️', '李小龍', 'محمد', 'Δημήτρης', 'Иван Петров']


def email(tag): return f'pcg-test-{tag}@pandacodegen.com'
def phone(): return f'+1202555{random.randint(100, 199):04d}'


def contact(cid): return call('GET', f'/contacts/{cid}')['contact']


def opp_count(cid): return len(call('GET', f'/opportunities/search?location_id={LOC}&contact_id={cid}').get('opportunities') or [])


def by_email(e):  # HighLevel's email search missed existing contacts in testing, so list the (small) test account
    ids, page = [], 1
    while True:
        r = call('POST', '/contacts/search', {'locationId': LOC, 'page': page, 'pageLimit': 100})
        cs = r.get('contacts') or []
        ids += [c['id'] for c in cs if (c.get('email') or '').lower() == e.lower()]
        if len(cs) < 100: return ids
        page += 1


def upsert(**body):
    try:
        r = call('POST', '/contacts/upsert', {'locationId': LOC, **body})
        return {'ok': True, 'id': r['contact']['id'], 'new': r.get('new')}
    except RuntimeError as e:
        return {'ok': False, 'error': str(e)[:160]}


def note_field():
    fs = call('GET', f'/locations/{LOC}/customFields').get('customFields') or []
    f = next((f for f in fs if f.get('name') == 'PCG long note'), None)
    if not f:
        f = call('POST', f'/locations/{LOC}/customFields', {'name': 'PCG long note', 'dataType': 'LARGE_TEXT'})['customField']
    return f['id']


def run(s):
    tag = uuid.uuid4().hex[:8]
    if s == 'same-email':
        a = upsert(email=email(tag), firstName='PCG'); time.sleep(5); b = upsert(email=email(tag), firstName='PCG again')
        time.sleep(15)
        return {'first_new': a.get('new'), 'second_new': b.get('new'), 'same_contact': a.get('id') == b.get('id'),
                'opportunities': opp_count(a['id']), 'email': email(tag),
                'name_after': contact(a['id']).get('firstName')}
    if s == 'same-phone':
        p = phone(); a = upsert(email=email(tag), phone=p); time.sleep(5); b = upsert(email=email(tag + 'b'), phone=p)
        return {'same_contact': a.get('id') == b.get('id'), 'second_new': b.get('new'), 'second_ok': b['ok'],
                'error': b.get('error')}
    if s == 'race':
        res = [None, None]
        ts = [threading.Thread(target=lambda i=i: res.__setitem__(i, upsert(email=email(tag), firstName='PCG race'))) for i in (0, 1)]
        [t.start() for t in ts]; [t.join() for t in ts]; time.sleep(15)
        ids = [r['id'] for r in res if r['ok']]
        return {'both_ok': all(r['ok'] for r in res), 'same_id_returned': res[0].get('id') == res[1].get('id'),
                'distinct_ids': len(set(ids)), 'opportunities': sum(opp_count(i) for i in set(ids)), 'email': email(tag),
                'errors': [r.get('error') for r in res if not r['ok']]}
    if s == 'fidelity':
        fid = note_field(); first, last = random.sample(SAMPLES, 2)
        note = ''.join(random.choice('abcdefghij éñü—“”\n🌟') for _ in range(2000))
        sent = {'firstName': first, 'lastName': last, 'companyName': 'Café Ñandú & Søns', 'address1': '12 Rue de l’Église',
                'city': 'Saint-Étienne', 'postalCode': '42000', 'website': 'https://example.com/ü?x=1&y=2'}
        r = upsert(email=email(tag), **sent, customFields=[{'id': fid, 'field_value': note}])
        c = contact(r['id'])
        got_note = next((f.get('value') for f in c.get('customFields') or [] if f.get('id') == fid), None)
        diff = {k: [v, c.get(k)] for k, v in sent.items() if c.get(k) != v}
        return {'all_match': not diff and got_note == note, 'changed_fields': diff,
                'note_match': got_note == note, 'note_len_sent': len(note), 'note_len_back': len(got_note or '')}
    if s == 'bad-input':
        out = {}
        for name, body in [('invalid_email', {'email': f'pcg-test-{tag}-at-nowhere'}), ('no_email_no_phone', {'firstName': 'PCG ' + tag}),
                           ('long_first_name', {'email': email(tag), 'firstName': 'P' * 300})]:
            r = upsert(**body)
            out[name] = {'accepted': r['ok'], 'error': r.get('error')}
            if r['ok'] and name == 'long_first_name': out[name]['stored_len'] = len(contact(r['id']).get('firstName') or '')
            if r['ok'] and name == 'invalid_email': out[name]['stored'] = contact(r['id']).get('email')
        return out


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--scenario', required=True); ap.add_argument('--runs', type=int, default=60)
    a = ap.parse_args()
    for i in range(a.runs):
        r = {'scenario': a.scenario, 'run': i + 1, **run(a.scenario), 'retried_errors': dict(TRANSIENT), 'measured': time.strftime('%Y-%m-%dT%H:%M:%S')}
        with OUT.open('a', encoding='utf-8') as f: f.write(json.dumps(r, ensure_ascii=False) + '\n')
        print(json.dumps(r, ensure_ascii=False)[:300], flush=True)
        time.sleep(1)


if __name__ == '__main__':
    main()
