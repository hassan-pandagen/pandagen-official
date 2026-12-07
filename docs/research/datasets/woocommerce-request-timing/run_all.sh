#!/usr/bin/env bash
# Runs every scenario on the local test store, changing one setting at a time.
# Needs: docker compose up -d, setup.php seeded, the classic checkout page (page 7)
# and simulated-live-rate.php copied into wp-content/mu-plugins.
set -euo pipefail
cd "$(dirname "$0")"
export MSYS_NO_PATHCONV=1
N=${N:-15}
wp() { docker compose run --rm -T --entrypoint php cli -d memory_limit=512M /usr/local/bin/wp "$@" 2>&1 | grep -v Container || true; }
run() { py -3.13 measure.py "$@"; }

rm -f results.jsonl
wp config set DISABLE_WP_CRON true --raw  # no background jobs during timing
wp option update woocommerce_shipping_debug_mode no
wp option update bench_sim_rate no

# 1. Baseline: Storefront header mini-cart, flat rate, HPOS on, sync off.
run baseline "$N"

# 2. A second mini-cart: a slide-out cart plugin alongside the theme's header cart.
wp plugin install side-cart-woocommerce --activate
# The plugin saves its default settings only when an admin opens wp-admin.
py -3.13 -c "import measure as m; s=m.Session(); s.req('GET','/wp-login.php'); s.req('POST','/wp-login.php',{'log':'admin','pwd':'bench','wp-submit':'Log In','testcookie':'1'}); s.req('GET','/wp-admin/admin.php?page=side-cart-woocommerce-settings')"
run "second mini-cart" "$N" "add_to_cart,fragments,add-item"
wp plugin deactivate side-cart-woocommerce

# 3. HPOS compatibility sync on: every order written to both order stores.
#    Sync the backlog first, so background catch-up work isn't measured.
wp wc hpos compatibility-mode enable
wp wc hpos sync
run "HPOS sync on" "$N" "place order"

# 4. Legacy post storage as the authoritative order store (sync still on).
wp wc hpos sync
wp wc hpos disable
run "legacy order storage, sync on" "$N" "place order"
wp wc hpos sync
wp wc hpos enable
wp wc hpos compatibility-mode disable

# 4b. Baseline again, to check the store didn't drift.
run "baseline again" "$N" "place order"

# 5. A shipping method that waits 250 ms, like a live carrier API call.
wp option update bench_sim_rate yes
wp eval '$z = new WC_Shipping_Zone(1); $ids = array_map(fn($m) => $m->id, $z->get_shipping_methods()); if (!in_array("bench_sim_rate", $ids)) { $z->add_shipping_method("bench_sim_rate"); } echo implode(",", array_map(fn($m) => $m->id, $z->get_shipping_methods())), "\n";'
run "simulated live rate" "$N" "update"

# 6. The same, with shipping Debug mode on (WooCommerce skips its rate cache).
wp option update woocommerce_shipping_debug_mode yes
run "simulated live rate + debug mode" "$N" "update"
wp option update woocommerce_shipping_debug_mode no

wp option update bench_sim_rate no
wp eval '$z = new WC_Shipping_Zone(1); foreach ($z->get_shipping_methods() as $m) { if ($m->id === "bench_sim_rate") { $z->delete_shipping_method($m->instance_id); } }'

# 7. HPOS sync with a 10-item cart, to see whether the cost grows with order size.
run "baseline, 10 items" "$N" "10 items"
wp wc hpos compatibility-mode enable
wp wc hpos sync
run "HPOS sync on, 10 items" "$N" "10 items"
wp wc hpos compatibility-mode disable
run "baseline again, 10 items" "$N" "10 items"

echo "done: results.jsonl"
