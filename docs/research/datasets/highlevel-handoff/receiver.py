"""Local webhook receiver for the HighLevel tests. Run: py -3.13 receiver.py   (listens on 127.0.0.1:8787)

Each HighLevel test workflow ends with a Webhook action pointing at <tunnel>/<step>, e.g. /wf1, /chain,
/wait5, /wait60, /form, /booked. Every call is appended to webhooks.jsonl with the arrival time (epoch
seconds, this laptop's clock, the same clock the test scripts use), the path and the contact id.
/fail returns HTTP 500 on purpose, to see whether and when HighLevel retries a failed webhook.
Only the contact id, email and tags are stored; the rest of the payload is dropped.
"""
import json, pathlib, threading, time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

LOCK = threading.Lock()
OUT = pathlib.Path(__file__).resolve().parent / 'webhooks.jsonl'


class H(BaseHTTPRequestHandler):
    def do_POST(self):
        t = time.time()
        body = self.rfile.read(int(self.headers.get('Content-Length') or 0))
        try:
            d = json.loads(body or b'{}')
        except ValueError:
            d = {}
        path = self.path.split('?')[0].strip('/') or 'root'
        row = {'t': round(t, 3), 'path': path, 'contact_id': d.get('contact_id') or d.get('id'),
               'email': d.get('email'), 'tags': d.get('tags')}
        with LOCK, OUT.open('a', encoding='utf-8') as f:  # the server is threaded; one writer at a time
            f.write(json.dumps(row) + '\n')
        self.send_response(500 if path == 'fail' else 200); self.end_headers(); self.wfile.write(b'ok')

    def do_GET(self):  # health check
        self.send_response(200); self.end_headers(); self.wfile.write(b'pcg receiver up')

    def log_message(self, *a):
        pass


if __name__ == '__main__':
    ThreadingHTTPServer(('127.0.0.1', 8787), H).serve_forever()
