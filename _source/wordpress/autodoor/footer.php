<?php
/**
 * Contact section (every page) and site footer.
 *
 * @package autodoor
 */

if ( ! autodoor_is_shop_page() ) {
	echo autodoor_quote_section(); // phpcs:ignore WordPress.Security.EscapeOutput -- escaped inside.
}
$autodoor_terms = get_page_by_path( 'terms-conditions' );
?>
</main>
<footer class="foot">
	<div class="wrap foot__in">
		<div class="foot__brand">
			<span class="foot__logo"><?php echo autodoor_logo(); // phpcs:ignore ?></span>
			<p><?php esc_html_e( 'Australian owned and operated.', 'autodoor' ); ?><br><?php echo esc_html( autodoor_get( 'suburb' ) . ' ' . autodoor_get( 'state' ) . ' ' . autodoor_get( 'postcode' ) ); ?></p>
		</div>
		<?php
		wp_nav_menu( array( 'theme_location' => 'footer', 'container' => 'nav', 'container_class' => 'foot__nav', 'container_aria_label' => __( 'Footer', 'autodoor' ), 'menu_class' => 'foot__menu', 'depth' => 1, 'fallback_cb' => false ) );
		?>
		<div class="foot__call">
			<p><?php esc_html_e( 'Call any time, day or night', 'autodoor' ); ?></p>
			<a href="<?php echo esc_url( autodoor_tel() ); ?>"><?php echo autodoor_phone_icon() . esc_html( autodoor_get( 'phone' ) ); // phpcs:ignore ?></a>
		</div>
	</div>
	<div class="wrap foot__base">
		<p>&copy; <?php echo esc_html( gmdate( 'Y' ) . ' ' . get_bloginfo( 'name' ) ); ?>. <?php esc_html_e( 'Not associated with ADIS.', 'autodoor' ); ?></p>
		<p>
			<?php the_privacy_policy_link(); ?>
			<?php if ( $autodoor_terms && 'publish' === $autodoor_terms->post_status ) : ?>
				<a href="<?php echo esc_url( get_permalink( $autodoor_terms ) ); ?>"><?php echo esc_html( get_the_title( $autodoor_terms ) ); ?></a>
			<?php endif; ?>
		</p>
	</div>
</footer>
<?php if ( ! autodoor_is_shop_page() ) : ?>
<div class="dock">
	<a href="<?php echo esc_url( autodoor_tel() ); ?>"><?php echo autodoor_phone_icon(); // phpcs:ignore ?><?php esc_html_e( 'Call now', 'autodoor' ); ?></a>
	<a href="#quote"><?php esc_html_e( 'Get a quote', 'autodoor' ); ?></a>
</div>
<?php endif; ?>
<?php wp_footer(); ?>
</body>
</html>
