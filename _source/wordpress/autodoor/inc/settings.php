<?php
/**
 * Contact details, edited in Appearance > Customize > Contact details.
 *
 * @package autodoor
 */

defined( 'ABSPATH' ) || exit;

/** Setting key => array( label, default ). */
function autodoor_settings() {
	return array(
		'phone'             => array( __( 'Phone number', 'autodoor' ), '1300 829 998' ),
		'email_service'     => array( __( 'Email for repairs', 'autodoor' ), 'service@theautodoorexperts.com.au' ),
		'email_sales'       => array( __( 'Email for new doors', 'autodoor' ), 'sales@theautodoorexperts.com.au' ),
		'email_maintenance' => array( __( 'Email for servicing', 'autodoor' ), 'maintenance@theautodoorexperts.com.au' ),
		'email_parts'       => array( __( 'Email for spare parts', 'autodoor' ), 'spareparts@theautodoorexperts.com.au' ),
		'suburb'            => array( __( 'Suburb', 'autodoor' ), 'Prestons' ),
		'state'             => array( __( 'State', 'autodoor' ), 'NSW' ),
		'postcode'          => array( __( 'Postcode', 'autodoor' ), '2170' ),
	);
}

function autodoor_get( $key ) {
	$settings = autodoor_settings();
	$value    = get_theme_mod( 'autodoor_' . $key, '' );
	return '' !== $value ? $value : ( isset( $settings[ $key ] ) ? $settings[ $key ][1] : '' );
}

function autodoor_tel() {
	return 'tel:' . preg_replace( '/[^0-9+]/', '', autodoor_get( 'phone' ) );
}

add_action( 'customize_register', function ( $wp_customize ) {
	$wp_customize->add_section( 'autodoor_contact', array(
		'title'       => __( 'Contact details', 'autodoor' ),
		'description' => __( 'Used in the header, footer and quote form. Each enquiry is emailed to the address for its service.', 'autodoor' ),
		'priority'    => 30,
	) );
	foreach ( autodoor_settings() as $key => $row ) {
		$is_email = 0 === strpos( $key, 'email_' );
		$wp_customize->add_setting( 'autodoor_' . $key, array(
			'default'           => $row[1],
			'sanitize_callback' => $is_email ? 'sanitize_email' : 'sanitize_text_field',
		) );
		$wp_customize->add_control( 'autodoor_' . $key, array(
			'label'   => $row[0],
			'section' => 'autodoor_contact',
			'type'    => $is_email ? 'email' : 'text',
		) );
	}
} );

// [autodoor_phone] prints a tap-to-call link. [autodoor_call] prints the large version.
add_shortcode( 'autodoor_phone', function () {
	return sprintf( '<a class="tel" href="%s">%s</a>', esc_url( autodoor_tel() ), esc_html( autodoor_get( 'phone' ) ) );
} );
add_shortcode( 'autodoor_call', function () {
	return sprintf( '<p class="callnow"><a href="%s">%s%s</a></p>', esc_url( autodoor_tel() ), autodoor_phone_icon(), esc_html( autodoor_get( 'phone' ) ) );
} );

// [autodoor_emails] lists each department.
add_shortcode( 'autodoor_emails', function () {
	$rows = array(
		'email_service'     => __( 'Repairs', 'autodoor' ),
		'email_sales'       => __( 'New doors', 'autodoor' ),
		'email_maintenance' => __( 'Servicing', 'autodoor' ),
		'email_parts'       => __( 'Spare parts', 'autodoor' ),
	);
	$out = '<dl class="emails">';
	foreach ( $rows as $key => $label ) {
		$mail = autodoor_get( $key );
		$out .= sprintf( '<div><dt>%s</dt><dd><a href="mailto:%s">%s</a></dd></div>', esc_html( $label ), esc_attr( $mail ), str_replace( '@', '<wbr>@', esc_html( $mail ) ) );
	}
	return $out . '</dl>';
} );
