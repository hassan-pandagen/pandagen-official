# WooCommerce request timing, local test store (7 Dec 2026)

First-party data for /blog/woocommerce-too-slow. It times the requests a shopper's browser sends during add to cart and checkout, changing one setting at a time.

## What this can and can't show

- It runs on one laptop in Docker, with no network between browser and server and no other traffic. Absolute times are faster than a real hosted store. **Only the differences between scenarios are the finding.**
- One store setup: one theme, 21 products, one shipping zone, Cash on delivery. A real store with more extensions, products and traffic will differ.
- The "live rate" is simulated: a shipping method that waits 250 ms, standing in for a carrier API call. It shows how WooCommerce handles a slow rate, not how fast any real carrier is.

## Environment

| Part | Version |
|---|---|
| WordPress | 7.1.5 |
| WooCommerce | 11.3.1 |
| PHP | 8.3.37 (official `wordpress:php8.3-apache` image) |
| Database | MariaDB 10.11 |
| Theme | Storefront (header mini-cart) |
| Machine | Windows 11 laptop, Docker Desktop, 12 CPUs given to Docker |
| Settings | WP_MEMORY_LIMIT 256M, WP-Cron off during timing, HPOS on, compatibility sync off unless stated |

## Method

- `setup.php` seeds the store. `simulated-live-rate.php` is the 250 ms shipping method (mu-plugin). `measure.py` times the requests. `run_all.sh` runs every scenario in order.
- Every sample starts a new guest session, adds a product, then times one request. One warm-up sample is discarded, then 15 samples. The table shows the median.
- The store-wide baseline for placing an order was measured again at the end (489 ms vs 488 ms at the start), so the store didn't drift between scenarios.
- Raw results: `results.jsonl` (median, min, max and response size for each request).

## Results (median of 15)

### Add to cart: a second mini-cart

A slide-out cart plugin (Side Cart for WooCommerce, free) added alongside Storefront's header cart.

| Request | Theme cart only | Plus slide-out cart |
|---|---|---|
| Classic `wc-ajax=add_to_cart` | 47 ms, 4.5 KB | 55 ms, 16.1 KB |
| Classic `get_refreshed_fragments` | 36 ms, 2.9 KB | 42 ms, 11.3 KB |
| Block `cart/add-item` (Store API) | 61 ms, 4.1 KB | 62 ms, 4.1 KB |

The slide-out cart added 4 HTML fragments (3 became 7), so each classic add-to-cart response grew about 3.6 times. Server time rose by 6 to 8 ms on this machine. The Store API response didn't change, because it returns cart data, not HTML fragments.

### Placing an order: HPOS compatibility sync

| Order storage | Place order (Store API checkout) |
|---|---|
| HPOS, sync off (baseline) | 488 ms |
| HPOS, compatibility sync on | 816 ms (+328 ms, +67%) |
| Legacy posts table authoritative, sync on | 591 ms (+103 ms) |

All rows are the block checkout's Store API request (`/wc/store/v1/checkout`), one item, Cash on delivery, guest buyer. Ranges are min to max of 15 runs: baseline 460 to 557 ms, sync on 744 to 869 ms, legacy 561 to 638 ms.

With sync on, each order is written to both order stores. A 10-item cart showed about the same extra time, so the cost didn't grow with order size:

| 10 items in the cart | Place order |
|---|---|
| HPOS, sync off | 1,296 ms (1,235 to 1,343) |
| HPOS, compatibility sync on | 1,573 ms (1,508 to 1,654) |
| HPOS, sync off, measured again | 1,252 ms (1,197 to 1,308) |

### Checkout recalculation: a slow shipping rate and Debug mode

| Request | Flat rate only | Plus simulated 250 ms live rate | Same, Debug mode on |
|---|---|---|---|
| Classic `update_order_review` | 47 ms | 300 ms | 552 ms |
| Block `cart/update-customer`, first address | 59 ms | 312 ms | 566 ms |
| Block `cart/update-customer`, same address again | 48 ms | 51 ms | 556 ms |

Without Debug mode, sending the same address again reused WooCommerce's shipping rate cache, and the 250 ms call didn't run. With Debug mode on, every recalculation took about 500 ms longer than flat rate alone, roughly two runs of the simulated call per request, and repeating the address didn't help.

## Rerun

```
docker compose up -d
docker compose run --rm cli core install --url=http://localhost:8089 --title=Bench --admin_user=admin --admin_password=bench --admin_email=bench@example.com --skip-email
docker compose run --rm cli plugin install woocommerce --activate
docker compose run --rm cli theme install storefront --activate
MSYS_NO_PATHCONV=1 docker compose run --rm -T cli eval-file /bench/setup.php
docker compose run --rm cli post update 7 --post_content='<!-- wp:shortcode -->[woocommerce_checkout]<!-- /wp:shortcode -->'
docker compose cp simulated-live-rate.php wp:/var/www/html/wp-content/mu-plugins/
bash run_all.sh
```

Page 7 is the checkout page WooCommerce creates; the classic test needs it as the classic shortcode checkout. Product IDs in `measure.py` assume a fresh install. Remove everything with `docker compose down -v`.

## Next

Rerun the same scripts on a hosted WordPress plan to get realistic absolute times, and state that host, plan and PHP version beside the results.
