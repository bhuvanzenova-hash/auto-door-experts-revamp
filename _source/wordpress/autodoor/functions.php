<?php
/**
 * Auto Door theme.
 *
 * @package autodoor
 */

defined( 'ABSPATH' ) || exit;

define( 'AUTODOOR_VERSION', '1.2.0' );

require get_template_directory() . '/inc/settings.php';
require get_template_directory() . '/inc/door-icons.php';
require get_template_directory() . '/inc/doors.php';
require get_template_directory() . '/inc/quote.php';
require get_template_directory() . '/inc/facts.php';
require get_template_directory() . '/inc/enquiries.php';
require get_template_directory() . '/inc/template-tags.php';
require get_template_directory() . '/inc/speed.php';
if ( is_admin() ) {
	require get_template_directory() . '/inc/setup-tool.php';
}

add_action( 'after_setup_theme', function () {
	load_theme_textdomain( 'autodoor', get_template_directory() . '/languages' );
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'automatic-feed-links' );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'editor-styles' );
	add_theme_support( 'woocommerce' );
	add_theme_support( 'html5', array( 'search-form', 'gallery', 'caption', 'style', 'script' ) );
	add_theme_support( 'custom-logo', array( 'height' => 120, 'width' => 200, 'flex-height' => true, 'flex-width' => true ) );
	add_editor_style( array( 'assets/css/site.css', 'assets/css/editor.css' ) );
	register_nav_menus( array(
		'primary' => __( 'Header menu', 'autodoor' ),
		'footer'  => __( 'Footer menu', 'autodoor' ),
	) );
} );

add_action( 'wp_enqueue_scripts', function () {
	$dir = get_template_directory_uri();
	$ver = static function ( $file ) {
		return AUTODOOR_VERSION . '.' . filemtime( get_template_directory() . $file );
	};
	wp_enqueue_style( 'autodoor', $dir . '/assets/css/site.css', array(), $ver( '/assets/css/site.css' ) );
	wp_enqueue_script( 'autodoor', $dir . '/assets/js/site.js', array(), $ver( '/assets/js/site.js' ), array( 'in_footer' => true, 'strategy' => 'defer' ) );
	wp_localize_script( 'autodoor', 'AUTODOOR', array(
		'endpoint' => esc_url_raw( rest_url( 'autodoor/v1/quote' ) ),
		'tour'     => $dir . '/assets/js/tour.js?ver=' . $ver( '/assets/js/tour.js' ),
	) );
} );

/**
 * Headings use Lazzer (a paid font from Displaay). Put the licensed web files in assets/fonts/lazzer/,
 * named like Lazzer-Bold.woff2, and they are picked up here. Until then Sofia Sans Condensed stands in.
 */
function autodoor_lazzer_files() {
	static $files = null;
	if ( null === $files ) {
		$files   = array();
		$weights = array( 'thin' => 100, 'light' => 300, 'regular' => 400, 'medium' => 500, 'semibold' => 600, 'bold' => 700, 'extrabold' => 800, 'black' => 900 );
		foreach ( (array) glob( get_template_directory() . '/assets/fonts/lazzer/*.woff2' ) as $path ) {
			$name = strtolower( basename( $path, '.woff2' ) );
			if ( false !== strpos( $name, 'italic' ) ) {
				continue;
			}
			$key = preg_replace( '/[^a-z]/', '', preg_replace( '/^lazzer/', '', $name ) );
			$files[ isset( $weights[ $key ] ) ? $weights[ $key ] : 400 ] = basename( $path );
		}
		ksort( $files );
	}
	return $files;
}

// Preload the fonts used above the fold.
add_action( 'wp_head', function () {
	$uri    = get_template_directory_uri() . '/assets/fonts/';
	$lazzer = autodoor_lazzer_files();
	$fonts  = array( 'sofia-sans-latin-wght-normal.woff2' );
	if ( $lazzer ) {
		$css = '';
		foreach ( $lazzer as $weight => $file ) {
			$css .= sprintf( '@font-face{font-family:"Lazzer";src:url("%s") format("woff2");font-weight:%d;font-display:swap}', esc_url( $uri . 'lazzer/' . $file ), $weight );
		}
		echo '<style id="autodoor-lazzer">' . $css . '</style>' . "\n"; // phpcs:ignore WordPress.Security.EscapeOutput
		$fonts[] = 'lazzer/' . ( isset( $lazzer[700] ) ? $lazzer[700] : end( $lazzer ) );
	} else {
		$fonts[] = 'sofia-sans-condensed-latin-wght-normal.woff2';
	}
	foreach ( $fonts as $font ) {
		printf( '<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>' . "\n", esc_url( $uri . $font ) );
	}
}, 1 );

add_filter( 'excerpt_length', static function () { return 24; } );
add_filter( 'excerpt_more', static function () { return '...'; } );

add_filter( 'body_class', function ( $classes ) {
	$classes[] = 'ad';
	return $classes;
} );

add_filter( 'document_title_separator', static function () { return '|'; } );

// Australian English for browsers and screen readers, unless the site has its own language set.
add_filter( 'language_attributes', static function ( $attrs ) {
	return is_admin() ? $attrs : str_replace( 'lang="en-US"', 'lang="en-AU"', $attrs );
} );

// Browser tab icon, until one is chosen in Appearance > Customize > Site Identity.
add_action( 'wp_head', function () {
	if ( ! has_site_icon() ) {
		printf( '<link rel="icon" href="%s">' . "\n", esc_url( get_template_directory_uri() . '/assets/img/icon.png' ) );
	}
} );
