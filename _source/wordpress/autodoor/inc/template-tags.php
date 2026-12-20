<?php
/**
 * Small helpers used by the templates.
 *
 * @package autodoor
 */

defined( 'ABSPATH' ) || exit;

function autodoor_logo() {
	if ( has_custom_logo() ) {
		return get_custom_logo();
	}
	return sprintf( '<a class="logo" href="%s" rel="home"><img src="%s" alt="%s" width="240" height="144"></a>', esc_url( home_url( '/' ) ), esc_url( get_template_directory_uri() . '/assets/img/logo.webp' ), esc_attr( get_bloginfo( 'name' ) ) );
}

/** Shown when no menu has been assigned yet. */
function autodoor_menu_fallback() {
	echo '<ul class="menu">';
	wp_list_pages( array( 'title_li' => '', 'depth' => 1, 'number' => 6 ) );
	echo '</ul>';
}

function autodoor_minutes( $post = null ) {
	return max( 1, (int) round( str_word_count( wp_strip_all_tags( get_post_field( 'post_content', $post ) ) ) / 220 ) );
}

function autodoor_post_meta( $post = null ) {
	/* translators: 1: date, 2: minutes */
	return sprintf( __( '%1$s, %2$d min read', 'autodoor' ), get_the_date( '', $post ), autodoor_minutes( $post ) );
}

function autodoor_post_item( $post, $class = 'post' ) {
	$cat = get_the_category( $post );
	return sprintf(
		'<article class="%s">%s<div><h3><a href="%s">%s</a></h3><p class="post__meta">%s%s</p></div></article>',
		esc_attr( $class ),
		has_post_thumbnail( $post ) ? get_the_post_thumbnail( $post, 'large', array( 'alt' => '', 'loading' => 'lazy' ) ) : '<span class="post__blank"></span>',
		esc_url( get_permalink( $post ) ),
		esc_html( get_the_title( $post ) ),
		$cat && 'uncategorized' !== $cat[0]->slug ? esc_html( $cat[0]->name ) . '<br>' : '',
		esc_html( autodoor_post_meta( $post ) )
	);
}

// [autodoor_posts count="3"]
add_shortcode( 'autodoor_posts', function ( $atts ) {
	$a     = shortcode_atts( array( 'count' => 3 ), $atts );
	$posts = get_posts( array( 'numberposts' => min( 12, max( 1, (int) $a['count'] ) ) ) );
	if ( ! $posts ) {
		return '<p>' . esc_html__( 'No articles yet.', 'autodoor' ) . '</p>';
	}
	$out = '<div class="postlist">';
	foreach ( $posts as $post ) {
		$out .= autodoor_post_item( $post, 'post post--row' );
	}
	return $out . '</div>';
} );

function autodoor_is_shop_page() {
	return function_exists( 'is_woocommerce' ) && ( is_woocommerce() || is_cart() || is_checkout() || is_account_page() );
}

/** True when an SEO plugin already prints descriptions and structured data. */
function autodoor_has_seo_plugin() {
	return defined( 'WPSEO_VERSION' ) || defined( 'RANK_MATH_VERSION' ) || defined( 'AIOSEO_VERSION' ) || defined( 'SEOPRESS_VERSION' ) || defined( 'THE_SEO_FRAMEWORK_VERSION' );
}

add_action( 'wp_head', function () {
	if ( autodoor_has_seo_plugin() ) {
		return;
	}
	$text = is_singular() && has_excerpt() ? get_the_excerpt() : '';
	if ( $text ) {
		printf( '<meta name="description" content="%s">' . "\n", esc_attr( wp_strip_all_tags( $text ) ) );
	}
	if ( is_front_page() ) {
		$data = array(
			'@context'  => 'https://schema.org',
			'@type'     => 'LocalBusiness',
			'name'      => get_bloginfo( 'name' ),
			'url'       => home_url( '/' ),
			'telephone' => autodoor_get( 'phone' ),
			'email'     => autodoor_get( 'email_sales' ),
			'logo'      => get_template_directory_uri() . '/assets/img/logo.webp',
			'address'   => array( '@type' => 'PostalAddress', 'addressLocality' => autodoor_get( 'suburb' ), 'addressRegion' => autodoor_get( 'state' ), 'postalCode' => autodoor_get( 'postcode' ), 'addressCountry' => 'AU' ),
		);
		echo '<script type="application/ld+json">' . wp_json_encode( $data ) . "</script>\n"; // phpcs:ignore
	}
}, 5 );
