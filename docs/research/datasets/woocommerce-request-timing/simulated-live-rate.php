<?php
/**
 * Plugin Name: Bench simulated live rate
 * Description: Stands in for a carrier API call by waiting 250 ms inside calculate_shipping.
 * Registered only when the option bench_sim_rate is "yes"; added to the US zone by the run script.
 * Benchmark use only.
 */
add_action('woocommerce_shipping_init', function () {
    class Bench_Sim_Rate extends WC_Shipping_Method {
        public function __construct($instance_id = 0) {
            $this->id = 'bench_sim_rate';
            $this->instance_id = absint($instance_id);
            $this->method_title = 'Simulated live rate';
            $this->supports = ['shipping-zones'];
            $this->enabled = 'yes';
            $this->title = 'Simulated live rate';
        }
        public function calculate_shipping($package = []) {
            usleep(250000); // the simulated carrier round trip
            $this->add_rate(['id' => $this->get_rate_id(), 'label' => $this->title, 'cost' => 9]);
        }
    }
});
add_filter('woocommerce_shipping_methods', function ($methods) {
    if (get_option('bench_sim_rate') === 'yes') {
        $methods['bench_sim_rate'] = 'Bench_Sim_Rate';
    }
    return $methods;
});
