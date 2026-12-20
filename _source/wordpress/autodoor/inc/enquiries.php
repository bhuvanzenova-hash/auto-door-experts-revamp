<?php
/**
 * Enquiries saved by the quote form, shown in the dashboard under Enquiries.
 *
 * @package autodoor
 */

defined( 'ABSPATH' ) || exit;

function autodoor_enquiry_fields() {
	return array(
		'need'    => __( 'Service', 'autodoor' ),
		'detail'  => __( 'Details', 'autodoor' ),
		'place'   => __( 'Building', 'autodoor' ),
		'name'    => __( 'Name', 'autodoor' ),
		'phone'   => __( 'Phone', 'autodoor' ),
		'postcode' => __( 'Postcode', 'autodoor' ),
		'email'   => __( 'Email', 'autodoor' ),
		'message' => __( 'Message', 'autodoor' ),
		'page'    => __( 'Sent from', 'autodoor' ),
	);
}

add_action( 'init', function () {
	register_post_type( 'autodoor_enquiry', array(
		'labels'              => array(
			'name'          => __( 'Enquiries', 'autodoor' ),
			'singular_name' => __( 'Enquiry', 'autodoor' ),
			'edit_item'     => __( 'Enquiry', 'autodoor' ),
			'search_items'  => __( 'Search enquiries', 'autodoor' ),
			'not_found'     => __( 'No enquiries yet. Requests from the quote form appear here.', 'autodoor' ),
		),
		'public'              => false,
		'show_ui'             => true,
		'show_in_rest'        => false,
		'exclude_from_search' => true,
		'menu_position'       => 25,
		'menu_icon'           => 'dashicons-email-alt',
		'supports'            => array( 'title' ),
		'map_meta_cap'        => true,
		'capability_type'     => 'page',
		'capabilities'        => array( 'create_posts' => 'do_not_allow' ),
	) );
} );

add_filter( 'manage_autodoor_enquiry_posts_columns', function () {
	return array( 'cb' => '<input type="checkbox">', 'title' => __( 'From', 'autodoor' ), 'need' => __( 'Service', 'autodoor' ), 'detail' => __( 'Details', 'autodoor' ), 'phone' => __( 'Phone', 'autodoor' ), 'emailed' => __( 'Emailed', 'autodoor' ), 'date' => __( 'Received', 'autodoor' ) );
} );

add_action( 'manage_autodoor_enquiry_posts_custom_column', function ( $column, $id ) {
	$value = get_post_meta( $id, "_autodoor_$column", true );
	if ( 'phone' === $column ) {
		printf( '<a href="tel:%s">%s</a>', esc_attr( preg_replace( '/[^0-9+]/', '', $value ) ), esc_html( $value ) );
	} elseif ( 'emailed' === $column ) {
		echo 'yes' === $value ? esc_html__( 'Yes', 'autodoor' ) : '<strong>' . esc_html__( 'No, check email setup', 'autodoor' ) . '</strong>';
	} else {
		echo esc_html( $value );
	}
}, 10, 2 );

add_action( 'add_meta_boxes_autodoor_enquiry', function () {
	add_meta_box( 'autodoor_enquiry', __( 'Request', 'autodoor' ), function ( $post ) {
		echo '<table class="widefat striped"><tbody>';
		foreach ( autodoor_enquiry_fields() as $key => $label ) {
			$value = get_post_meta( $post->ID, "_autodoor_$key", true );
			if ( $value ) {
				printf( '<tr><th style="width:120px">%s</th><td>%s</td></tr>', esc_html( $label ), nl2br( esc_html( $value ) ) );
			}
		}
		$photo = (int) get_post_meta( $post->ID, '_autodoor_photo', true );
		if ( $photo ) {
			printf( '<tr><th>%s</th><td><a href="%s" target="_blank" rel="noopener"><img src="%2$s" alt="" style="max-width:320px;height:auto"></a></td></tr>', esc_html__( 'Photo', 'autodoor' ), esc_url( wp_get_attachment_url( $photo ) ) );
		}
		echo '</tbody></table>';
	}, 'autodoor_enquiry', 'normal', 'high' );
} );

// Tools > Erase Personal Data also removes matching enquiries.
add_filter( 'wp_privacy_personal_data_erasers', function ( $erasers ) {
	$erasers['autodoor'] = array(
		'eraser_friendly_name' => __( 'Quote form enquiries', 'autodoor' ),
		'callback'             => function ( $email ) {
			$ids = get_posts( array( 'post_type' => 'autodoor_enquiry', 'post_status' => 'any', 'numberposts' => -1, 'fields' => 'ids', 'meta_key' => '_autodoor_email', 'meta_value' => $email ) ); // phpcs:ignore
			foreach ( $ids as $id ) {
				$photo = (int) get_post_meta( $id, '_autodoor_photo', true );
				if ( $photo ) {
					wp_delete_attachment( $photo, true );
				}
				wp_delete_post( $id, true );
			}
			return array( 'items_removed' => count( $ids ), 'items_retained' => false, 'messages' => array(), 'done' => true );
		},
	);
	return $erasers;
} );
