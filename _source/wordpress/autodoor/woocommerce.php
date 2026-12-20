<?php
/**
 * Shop pages, if WooCommerce is active.
 *
 * @package autodoor
 */

get_header();
echo '<div class="wrap shop">';
woocommerce_content();
echo '</div>';
get_footer();
