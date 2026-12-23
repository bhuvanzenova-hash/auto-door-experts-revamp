<?php
/**
 * Site header.
 *
 * @package autodoor
 */

?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="skip" href="#main"><?php esc_html_e( 'Skip to content', 'autodoor' ); ?></a>
<header class="top">
	<div class="wrap top__in">
		<?php echo autodoor_logo(); // phpcs:ignore ?>
		<button class="top__menu" type="button" aria-expanded="false" aria-controls="nav" data-menu><span class="burger" aria-hidden="true"><i></i><i></i><i></i></span><span data-menu-label><?php esc_html_e( 'Menu', 'autodoor' ); ?></span></button>
		<nav class="nav" id="nav" aria-label="<?php esc_attr_e( 'Main', 'autodoor' ); ?>">
			<p class="nav__head" aria-hidden="true"><?php esc_html_e( 'Menu', 'autodoor' ); ?></p>
			<?php wp_nav_menu( array( 'theme_location' => 'primary', 'container' => false, 'menu_class' => 'menu', 'depth' => 2, 'fallback_cb' => 'autodoor_menu_fallback' ) ); ?>
			<div class="nav__foot">
				<p><?php esc_html_e( 'Door stuck? We answer 24/7.', 'autodoor' ); ?></p>
				<a class="btn" href="<?php echo esc_url( autodoor_tel() ); ?>"><?php echo autodoor_phone_icon() . esc_html( autodoor_get( 'phone' ) ); // phpcs:ignore ?></a>
				<a class="btn btn--navy" href="#quote"><?php esc_html_e( 'Get a quote', 'autodoor' ); ?></a>
			</div>
		</nav>
		<a class="top__tel" href="<?php echo esc_url( autodoor_tel() ); ?>"><?php echo autodoor_phone_icon() . esc_html( autodoor_get( 'phone' ) ); // phpcs:ignore ?></a>
		<?php if ( ! autodoor_is_shop_page() ) : ?>
			<a class="btn btn--navy top__cta" href="#quote"><?php esc_html_e( 'Get a quote', 'autodoor' ); ?></a>
		<?php endif; ?>
	</div>
</header>
<main id="main">
