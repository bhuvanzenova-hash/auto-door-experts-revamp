<?php
/**
 * Keeps pages quick and the server quiet.
 *
 * Finished pages are saved as files and handed out again without rebuilding them. A saved page is dropped when
 * content, menus, plugins or settings change, and after 12 hours at the latest. Steps aside when a caching plugin is active.
 * Turn it off with: add_filter( 'autodoor_page_cache', '__return_false' );
 *
 * @package autodoor
 */

defined( 'ABSPATH' ) || exit;

// WordPress loads its own emoji script on every page. Browsers already have emoji.
add_action( 'init', function () {
	remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
	remove_action( 'wp_print_styles', 'print_emoji_styles' );
	remove_action( 'wp_enqueue_scripts', 'wp_enqueue_emoji_styles' );
} );

// Fetch the next page while the visitor is still pointing at its link.
add_filter( 'wp_speculation_rules_configuration', static function ( $config ) {
	return is_array( $config ) ? array( 'mode' => 'prefetch', 'eagerness' => 'moderate' ) : $config;
} );

function autodoor_cache_dir() {
	return WP_CONTENT_DIR . '/cache/autodoor-pages/';
}

function autodoor_cache_allowed() {
	if ( is_user_logged_in() || 'GET' !== ( isset( $_SERVER['REQUEST_METHOD'] ) ? $_SERVER['REQUEST_METHOD'] : '' ) || ! empty( $_SERVER['QUERY_STRING'] ) ) { // phpcs:ignore
		return false;
	}
	if ( ( defined( 'WP_CACHE' ) && WP_CACHE ) || defined( 'DONOTCACHEPAGE' ) || is_customize_preview() || autodoor_is_shop_page() || is_404() || is_feed() || is_robots() || post_password_required() ) {
		return false;
	}
	foreach ( array_keys( $_COOKIE ) as $name ) {
		if ( preg_match( '/^(wp-postpass|comment_author|woocommerce_items_in_cart|wp_woocommerce_session)/', $name ) ) {
			return false;
		}
	}
	return (bool) apply_filters( 'autodoor_page_cache', is_page() || is_single() || is_home() || is_front_page() || is_category() );
}

add_action( 'template_redirect', function () {
	if ( ! autodoor_cache_allowed() ) {
		return;
	}
	$path = isset( $_SERVER['REQUEST_URI'] ) ? (string) $_SERVER['REQUEST_URI'] : '/'; // phpcs:ignore
	$file = autodoor_cache_dir() . md5( ( is_ssl() ? 's' : '' ) . home_url() . $path . AUTODOOR_VERSION . filemtime( get_template_directory() . '/assets/css/site.css' ) . filemtime( get_template_directory() . '/assets/js/site.js' ) ) . '.html';
	if ( is_readable( $file ) && time() - filemtime( $file ) < 12 * HOUR_IN_SECONDS ) {
		header( 'X-Auto-Door-Cache: saved' );
		readfile( $file ); // phpcs:ignore
		exit;
	}
	ob_start( static function ( $html ) use ( $file ) {
		$done = 200 === http_response_code() && false !== strpos( $html, '</html>' ) && ! defined( 'DONOTCACHEPAGE' );
		if ( $done && wp_mkdir_p( dirname( $file ) ) ) {
			$temp = $file . '.' . wp_rand() . '.tmp';
			if ( strlen( $html ) === file_put_contents( $temp, $html ) ) { // phpcs:ignore
				rename( $temp, $file ); // phpcs:ignore
			}
		}
		return $html;
	} );
}, 99 );

function autodoor_cache_clear() {
	foreach ( (array) glob( autodoor_cache_dir() . '*.html' ) as $file ) {
		wp_delete_file( $file );
	}
}

add_action( 'save_post', function ( $id, $post ) {
	if ( 'autodoor_enquiry' !== $post->post_type && ! wp_is_post_revision( $id ) && ! wp_is_post_autosave( $id ) ) {
		autodoor_cache_clear();
	}
}, 10, 2 );
foreach ( array( 'deleted_post', 'edited_term', 'delete_term', 'wp_update_nav_menu', 'customize_save_after', 'switch_theme', 'after_switch_theme', 'activated_plugin', 'deactivated_plugin', 'upgrader_process_complete', 'permalink_structure_changed', 'update_option_blogname', 'update_option_home', 'update_option_show_on_front', 'update_option_page_on_front', 'update_option_active_plugins', 'comment_post', 'transition_comment_status' ) as $autodoor_hook ) {
	add_action( $autodoor_hook, 'autodoor_cache_clear', 10, 0 );
}
