"""Times WooCommerce cart and checkout requests on the local test store.

Each sample starts a fresh guest session, so no run reuses another's cart.
Prints one JSON line per request type: the median and spread in milliseconds.
Usage: py -3.13 measure.py <scenario-label> [samples]
Results are appended to results.jsonl next to this script.
"""
import http.cookiejar
import json
import re
import statistics
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

BASE = "http://localhost:8089"
SIMPLE_A, SIMPLE_B = 11, 12  # two simple products
ADDRESS = {"first_name": "Test", "last_name": "Buyer", "address_1": "200 Main St", "city": "Austin",
           "state": "TX", "postcode": "78701", "country": "US"}


class Session:
    def __init__(self):
        self.jar = http.cookiejar.CookieJar()
        self.op = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(self.jar))
        self.nonce = None

    def req(self, method, path, data=None, json_body=None, headers=None):
        h = dict(headers or {})
        body = None
        if json_body is not None:
            body = json.dumps(json_body).encode()
            h["Content-Type"] = "application/json"
        elif data is not None:
            body = urllib.parse.urlencode(data).encode()
            h["Content-Type"] = "application/x-www-form-urlencoded"
        if self.nonce and "rest_route" in path:
            h["Nonce"] = self.nonce
        r = urllib.request.Request(BASE + path, data=body, method=method, headers=h)
        t = time.perf_counter()
        with self.op.open(r) as resp:
            text = resp.read().decode("utf-8", "replace")
            ms = (time.perf_counter() - t) * 1000
            self.nonce = resp.headers.get("Nonce") or self.nonce
            return ms, resp.status, text


def store(path):
    return "/?rest_route=/wc/store/v1/" + path


def classic_add_to_cart(s):
    s.req("POST", "/?wc-ajax=add_to_cart", {"product_id": SIMPLE_A, "quantity": 1})
    return s.req("POST", "/?wc-ajax=add_to_cart", {"product_id": SIMPLE_B, "quantity": 1})


def classic_fragments(s):
    s.req("POST", "/?wc-ajax=add_to_cart", {"product_id": SIMPLE_A, "quantity": 1})
    return s.req("POST", "/?wc-ajax=get_refreshed_fragments", {})


def block_add_item(s):
    s.req("GET", store("cart"))
    s.req("POST", store("cart/add-item"), json_body={"id": SIMPLE_A, "quantity": 1})
    return s.req("POST", store("cart/add-item"), json_body={"id": SIMPLE_B, "quantity": 1})


def classic_update_order_review(s):
    s.req("POST", "/?wc-ajax=add_to_cart", {"product_id": SIMPLE_A, "quantity": 1})
    _, _, page = s.req("GET", "/?page_id=7")
    m = re.search(r'"update_order_review_nonce":"([0-9a-f]+)"', page)
    if not m:
        raise SystemExit("classic checkout nonce not found: is the classic checkout page set up?")
    data = {"security": m.group(1), "country": "US", "state": "TX", "postcode": "78701", "city": "Austin",
            "address": "200 Main St", "s_country": "US", "s_state": "TX", "s_postcode": "78701",
            "s_city": "Austin", "s_address": "200 Main St", "has_full_address": "true",
            "payment_method": "cod", "post_data": ""}
    return s.req("POST", "/?wc-ajax=update_order_review", data)


def block_update_customer(s):
    s.req("GET", store("cart"))
    s.req("POST", store("cart/add-item"), json_body={"id": SIMPLE_A, "quantity": 1})
    addr = {**ADDRESS, "email": "buyer@example.com"}
    return s.req("POST", store("cart/update-customer"), json_body={"billing_address": addr, "shipping_address": ADDRESS})


def block_place_order(s):
    s.req("GET", store("cart"))
    s.req("POST", store("cart/add-item"), json_body={"id": SIMPLE_A, "quantity": 1})
    addr = {**ADDRESS, "email": "buyer@example.com"}
    return s.req("POST", store("checkout"), json_body={"billing_address": addr, "shipping_address": ADDRESS,
                                                      "payment_method": "cod"})


def block_repeat_update_customer(s):
    """The same address sent twice: the second request can reuse WooCommerce's shipping rate cache."""
    block_update_customer(s)
    addr = {**ADDRESS, "email": "buyer@example.com"}
    return s.req("POST", store("cart/update-customer"), json_body={"billing_address": addr, "shipping_address": ADDRESS})


def block_place_order_10_items(s):
    """Ten different products in the cart, then place the order."""
    s.req("GET", store("cart"))
    for pid in range(SIMPLE_A, SIMPLE_A + 10):
        s.req("POST", store("cart/add-item"), json_body={"id": pid, "quantity": 1})
    addr = {**ADDRESS, "email": "buyer@example.com"}
    return s.req("POST", store("checkout"), json_body={"billing_address": addr, "shipping_address": ADDRESS,
                                                      "payment_method": "cod"})


TESTS = {
    "classic add_to_cart": classic_add_to_cart,
    "classic get_refreshed_fragments": classic_fragments,
    "block cart/add-item": block_add_item,
    "classic update_order_review": classic_update_order_review,
    "block cart/update-customer": block_update_customer,
    "block repeat update-customer": block_repeat_update_customer,
    "block checkout (place order)": block_place_order,
    "block checkout, 10 items (place order)": block_place_order_10_items,
}


def main():
    label = sys.argv[1]
    n = int(sys.argv[2]) if len(sys.argv) > 2 else 15
    only = sys.argv[3].split(",") if len(sys.argv) > 3 else None
    out = Path(__file__).with_name("results.jsonl")
    for name, fn in TESTS.items():
        if only and not any(o in name for o in only):
            continue
        fn(Session())  # warm-up, not counted
        times, sizes = [], []
        for _ in range(n):
            ms, status, body = fn(Session())
            sizes.append(len(body.encode()))
            if status != 200 and status != 201:
                raise SystemExit(f"{name}: HTTP {status}")
            times.append(ms)
        row = {"scenario": label, "request": name, "samples": n, "median_ms": round(statistics.median(times), 1),
               "min_ms": round(min(times), 1), "max_ms": round(max(times), 1), "median_bytes": int(statistics.median(sizes)),
               "measured_at": time.strftime("%Y-%m-%dT%H:%M:%S")}
        print(json.dumps(row))
        with out.open("a", encoding="utf-8") as f:
            f.write(json.dumps(row) + "\n")


if __name__ == "__main__":
    main()
