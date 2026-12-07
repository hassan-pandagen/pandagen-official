<?php
// Seeds the test store: US store, USD, 20 simple products, one variable product,
// a US shipping zone with flat rate, Cash on delivery. Run with: wp eval-file setup.php
update_option('woocommerce_store_address', '1 Test St');
update_option('woocommerce_store_city', 'Austin');
update_option('woocommerce_default_country', 'US:TX');
update_option('woocommerce_store_postcode', '78701');
update_option('woocommerce_currency', 'USD');
update_option('woocommerce_calc_taxes', 'no');
update_option('woocommerce_coming_soon', 'no');
update_option('woocommerce_enable_guest_checkout', 'yes');
for ($i = 1; $i <= 20; $i++) {
    $p = new WC_Product_Simple();
    $p->set_name("Test product $i");
    $p->set_regular_price((string) (10 + $i));
    $p->set_manage_stock(true);
    $p->set_stock_quantity(10000);
    $p->set_weight('1');
    $p->save();
}
$attr = new WC_Product_Attribute();
$attr->set_name('Size');
$attr->set_options(['S', 'M', 'L', 'XL']);
$attr->set_visible(true);
$attr->set_variation(true);
$v = new WC_Product_Variable();
$v->set_name('Test variable product');
$v->set_attributes([$attr]);
$vid = $v->save();
foreach (['S', 'M', 'L', 'XL'] as $s) {
    $var = new WC_Product_Variation();
    $var->set_parent_id($vid);
    $var->set_attributes(['size' => $s]);
    $var->set_regular_price('25');
    $var->set_manage_stock(true);
    $var->set_stock_quantity(10000);
    $var->save();
}
$zone = new WC_Shipping_Zone();
$zone->set_zone_name('US');
$zone->add_location('US', 'country');
$zone->save();
$iid = $zone->add_shipping_method('flat_rate');
update_option("woocommerce_flat_rate_{$iid}_settings", ['title' => 'Flat rate', 'cost' => '5', 'tax_status' => 'none']);
$cod = get_option('woocommerce_cod_settings', []);
$cod['enabled'] = 'yes';
update_option('woocommerce_cod_settings', $cod);
echo "simple 20, variable $vid, zone {$zone->get_id()}, flat_rate instance $iid\n";
