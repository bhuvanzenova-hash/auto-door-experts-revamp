<?php
/**
 * Step-by-step quote form: questions, markup and submission.
 * To change a question or an answer, edit autodoor_quote_questions().
 *
 * @package autodoor
 */

defined( 'ABSPATH' ) || exit;

function autodoor_quote_questions() {
	$doors = array();
	foreach ( autodoor_door_styles() as $key => $door ) {
		if ( empty( $door['only_3d'] ) ) {
			$doors[ $key ] = $door['name'];
		}
	}
	$doors['unsure'] = __( 'Not sure yet', 'autodoor' );
	return array(
		'need'  => array(
			'title'   => __( 'What do you need?', 'autodoor' ),
			'options' => array(
				'repair'  => __( 'Repair a door', 'autodoor' ),
				'new'     => __( 'A new door', 'autodoor' ),
				'service' => __( 'Regular servicing', 'autodoor' ),
				'parts'   => __( 'Spare parts', 'autodoor' ),
			),
			'hints'   => array(
				'repair'  => __( 'Stuck, slow or not sensing people', 'autodoor' ),
				'new'     => __( 'Supplied and installed', 'autodoor' ),
				'service' => __( 'Planned visits with a report', 'autodoor' ),
				'parts'   => __( 'Sensors, belts, motors and locks', 'autodoor' ),
			),
		),
		'detail' => array(
			'repair'  => array(
				'title'   => __( 'What is the door doing?', 'autodoor' ),
				'options' => array(
					'stuck-open'   => __( 'Stuck open', 'autodoor' ),
					'stuck-closed' => __( 'Stuck closed', 'autodoor' ),
					'sensor'       => __( 'Not sensing people', 'autodoor' ),
					'noisy'        => __( 'Slow or noisy', 'autodoor' ),
					'lock'         => __( 'Will not lock', 'autodoor' ),
					'other'        => __( 'Something else', 'autodoor' ),
				),
			),
			'new'     => array(
				'title'   => __( 'Which door would you like?', 'autodoor' ),
				'icons'   => true,
				'options' => $doors,
			),
			'service' => array(
				'title'   => __( 'How many doors?', 'autodoor' ),
				'options' => array(
					'1'    => __( 'One', 'autodoor' ),
					'2-5'  => __( '2 to 5', 'autodoor' ),
					'6-10' => __( '6 to 10', 'autodoor' ),
					'11+'  => __( 'More than 10', 'autodoor' ),
				),
			),
			'parts'   => array(
				'title'   => __( 'Which part?', 'autodoor' ),
				'options' => array(
					'sensor'  => __( 'Sensor', 'autodoor' ),
					'drive'   => __( 'Motor, belt or rollers', 'autodoor' ),
					'control' => __( 'Control board', 'autodoor' ),
					'access'  => __( 'Lock or access control', 'autodoor' ),
					'opener'  => __( 'Complete operator', 'autodoor' ),
					'unsure'  => __( 'Not sure', 'autodoor' ),
				),
			),
		),
		'place' => array(
			'title'   => __( 'Where is the door?', 'autodoor' ),
			'options' => array(
				'retail'     => __( 'Shop or shopping centre', 'autodoor' ),
				'office'     => __( 'Office', 'autodoor' ),
				'health'     => __( 'Hospital or clinic', 'autodoor' ),
				'aged-care'  => __( 'Aged care', 'autodoor' ),
				'pharmacy'   => __( 'Pharmacy', 'autodoor' ),
				'warehouse'  => __( 'Warehouse', 'autodoor' ),
				'hotel'      => __( 'Hotel or restaurant', 'autodoor' ),
				'government' => __( 'Public building', 'autodoor' ),
				'home'       => __( 'Home', 'autodoor' ),
				'other'      => __( 'Other', 'autodoor' ),
			),
		),
	);
}

/** Which department gets each kind of enquiry. */
function autodoor_quote_recipient( $need ) {
	$map = array( 'repair' => 'email_service', 'new' => 'email_sales', 'service' => 'email_maintenance', 'parts' => 'email_parts' );
	return autodoor_get( isset( $map[ $need ] ) ? $map[ $need ] : 'email_sales' );
}

function autodoor_quote_options( $name, $question, $id ) {
	$icons  = ! empty( $question['icons'] );
	$out    = sprintf( '<div class="opts%s">', $icons ? ' opts--img' : '' );
	foreach ( $question['options'] as $value => $label ) {
		$img  = $icons ? ( 'unsure' === $value ? '<i></i>' : autodoor_door_icon( $value ) ) : '';
		$hint = isset( $question['hints'][ $value ] ) ? '<small>' . esc_html( $question['hints'][ $value ] ) . '</small>' : '';
		$out .= sprintf( '<label class="opt"><input type="radio" name="%s" value="%s" id="%s" data-label="%s"><span>%s%s%s</span></label>', esc_attr( $name ), esc_attr( $value ), esc_attr( "$id-$name-$value" ), esc_attr( $label ), $img, esc_html( $label ), $hint );
	}
	return $out . '</div>';
}

/** The whole contact section. Printed once per page: by the shortcode, or above the footer. */
function autodoor_quote_section( $args = array() ) {
	static $printed = false;
	if ( $printed ) {
		return '';
	}
	$printed = true;
	$a  = wp_parse_args( $args, array( 'title' => __( 'Get a quote or book a repair', 'autodoor' ), 'text' => __( 'Answer three quick questions, then tell us where to call.', 'autodoor' ), 'heading' => 'h2', 'need' => '' ) );
	$h  = 'h1' === $a['heading'] ? 'h1' : 'h2';
	$q  = autodoor_quote_questions();
	$id = 'q';
	// phpcs:ignore WordPress.Security.NonceVerification.Recommended -- display only.
	$state = isset( $_GET['quote'] ) ? sanitize_key( $_GET['quote'] ) : '';
	ob_start();
	?>
	<section class="quote" id="quote" aria-labelledby="quote-title">
		<div class="wrap quote__grid">
			<div class="quote__side">
				<<?php echo $h; // phpcs:ignore ?> id="quote-title"><?php echo esc_html( $a['title'] ); ?></<?php echo $h; // phpcs:ignore ?>>
				<p><?php echo esc_html( $a['text'] ); ?></p>
				<p class="quote__call"><?php esc_html_e( 'Door stuck right now? Call any time.', 'autodoor' ); ?> <a href="<?php echo esc_url( autodoor_tel() ); ?>"><?php echo autodoor_phone_icon() . esc_html( autodoor_get( 'phone' ) ); // phpcs:ignore ?></a></p>
			</div>
			<form class="qf" method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" enctype="multipart/form-data" data-quote-form<?php echo $a['need'] ? ' data-need="' . esc_attr( $a['need'] ) . '"' : ''; ?>>
				<input type="hidden" name="action" value="autodoor_quote">
				<input type="hidden" name="page" value="<?php echo esc_url( home_url( add_query_arg( array() ) ) ); ?>">
				<p class="qf__trap" aria-hidden="true"><label>Website <input type="text" name="website" tabindex="-1" autocomplete="off"></label></p>
				<ol class="qf__bar" data-bar hidden>
					<li><button type="button"><?php esc_html_e( 'Service', 'autodoor' ); ?></button></li>
					<li><button type="button"><?php esc_html_e( 'Details', 'autodoor' ); ?></button></li>
					<li><button type="button"><?php esc_html_e( 'Building', 'autodoor' ); ?></button></li>
					<li><button type="button"><?php esc_html_e( 'Contact', 'autodoor' ); ?></button></li>
				</ol>
				<?php if ( 'sent' === $state ) : ?>
					<p class="qf__msg" role="status"><?php esc_html_e( 'Thanks. We have your request and will call you back.', 'autodoor' ); ?></p>
				<?php elseif ( 'error' === $state ) : ?>
					<p class="qf__msg qf__msg--bad" role="alert"><?php esc_html_e( 'That did not send. Check your name, phone and postcode, then try again.', 'autodoor' ); ?></p>
				<?php endif; ?>

				<fieldset class="step" data-step="need">
					<legend><?php echo esc_html( $q['need']['title'] ); ?></legend>
					<?php echo autodoor_quote_options( 'need', $q['need'], $id ); // phpcs:ignore ?>
				</fieldset>
				<?php foreach ( $q['detail'] as $need => $question ) : ?>
					<fieldset class="step" data-step="detail" data-for="<?php echo esc_attr( $need ); ?>">
						<legend><?php echo esc_html( $question['title'] ); ?></legend>
						<?php echo autodoor_quote_options( "detail_$need", $question, $id ); // phpcs:ignore ?>
					</fieldset>
				<?php endforeach; ?>
				<fieldset class="step" data-step="place">
					<legend><?php echo esc_html( $q['place']['title'] ); ?></legend>
					<?php echo autodoor_quote_options( 'place', $q['place'], $id ); // phpcs:ignore ?>
				</fieldset>
				<fieldset class="step" data-step="contact">
					<legend><?php esc_html_e( 'Where should we call you?', 'autodoor' ); ?></legend>
					<div class="fields">
						<p><label for="q-name"><?php esc_html_e( 'Name', 'autodoor' ); ?></label><input id="q-name" name="name" type="text" autocomplete="name" maxlength="120" required aria-describedby="q-name-e"><span class="err" id="q-name-e"><?php esc_html_e( 'Enter your name.', 'autodoor' ); ?></span></p>
						<p><label for="q-phone"><?php esc_html_e( 'Phone', 'autodoor' ); ?></label><input id="q-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="30" required aria-describedby="q-phone-h q-phone-e"><small id="q-phone-h"><?php esc_html_e( 'Mobile (04) or NSW landline (02)', 'autodoor' ); ?></small><span class="err" id="q-phone-e"><?php esc_html_e( 'Enter a 10-digit number starting with 04 or 02.', 'autodoor' ); ?></span></p>
						<p><label for="q-postcode"><?php esc_html_e( 'Postcode', 'autodoor' ); ?></label><input id="q-postcode" name="postcode" type="text" inputmode="numeric" autocomplete="postal-code" maxlength="4" pattern="[0-9]{4}" required aria-describedby="q-postcode-h q-postcode-e"><small id="q-postcode-h"><?php esc_html_e( 'Where the door is', 'autodoor' ); ?></small><span class="err" id="q-postcode-e"><?php esc_html_e( 'Enter a 4-digit postcode.', 'autodoor' ); ?></span></p>
						<p><label for="q-email"><?php esc_html_e( 'Email (optional)', 'autodoor' ); ?></label><input id="q-email" name="email" type="email" autocomplete="email" maxlength="200" aria-describedby="q-email-e"><span class="err" id="q-email-e"><?php esc_html_e( 'Check the email address.', 'autodoor' ); ?></span></p>
						<p class="wide"><label for="q-message"><?php esc_html_e( 'Anything else? (optional)', 'autodoor' ); ?></label><textarea id="q-message" name="message" rows="2" maxlength="3000"></textarea></p>
						<p class="wide"><label for="q-photo"><?php esc_html_e( 'Photo of the door (optional)', 'autodoor' ); ?></label><input id="q-photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp,image/heic" aria-describedby="q-photo-e"><span class="err" id="q-photo-e"><?php esc_html_e( 'Choose a photo under 8 MB.', 'autodoor' ); ?></span></p>
					</div>
				</fieldset>
				<p class="qf__msg qf__msg--bad" role="alert" data-fail hidden></p>
				<div class="qf__nav">
					<button class="btn btn--line" type="button" data-back hidden><?php esc_html_e( 'Back', 'autodoor' ); ?></button>
					<button class="btn" type="button" data-next hidden><?php esc_html_e( 'Next', 'autodoor' ); ?></button>
					<button class="btn" type="submit" data-send><?php esc_html_e( 'Send request', 'autodoor' ); ?></button>
				</div>
				<div class="qf__done" data-done tabindex="-1" hidden>
					<h3 data-done-title><?php esc_html_e( 'Thanks. We have your request.', 'autodoor' ); ?></h3>
					<p data-done-text></p>
					<dl data-done-list></dl>
					<button class="btn btn--line" type="button" data-again><?php esc_html_e( 'Send another request', 'autodoor' ); ?></button>
				</div>
			</form>
		</div>
	</section>
	<?php
	return trim( ob_get_clean() );
}

// [autodoor_quote title="" text="" need="repair" heading="h1"]
add_shortcode( 'autodoor_quote', static function ( $atts ) {
	return autodoor_quote_section( array_filter( (array) $atts ) );
} );

/** Tidy a mobile (04) or NSW landline (02) number. Returns '' when it is neither. The form script has the same rule. */
function autodoor_clean_phone( $raw ) {
	$n = preg_replace( '/^(?:\+?61|0061)0?/', '0', preg_replace( '/[\s().-]/', '', $raw ) );
	if ( preg_match( '/^04\d{8}$/', $n ) ) {
		return preg_replace( '/^(\d{4})(\d{3})(\d{3})$/', '$1 $2 $3', $n );
	}
	return preg_match( '/^02[3-9]\d{7}$/', $n ) ? preg_replace( '/^(\d{2})(\d{4})(\d{4})$/', '$1 $2 $3', $n ) : '';
}

/** Validate, store and email one request. Returns the enquiry ID or a WP_Error. */
function autodoor_quote_process( $in, $files ) {
	if ( ! empty( $in['website'] ) ) {
		return 0; // Spam trap: pretend it worked.
	}
	$key  = 'autodoor_q_' . md5( isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '' );
	$hits = (int) get_transient( $key );
	if ( $hits >= 8 ) {
		return new WP_Error( 'busy', __( 'Too many requests from this connection. Please call us instead.', 'autodoor' ), array( 'status' => 429 ) );
	}

	$text = static function ( $k, $max ) use ( $in ) {
		return isset( $in[ $k ] ) && is_string( $in[ $k ] ) ? mb_substr( sanitize_text_field( $in[ $k ] ), 0, $max ) : '';
	};
	$q      = autodoor_quote_questions();
	$need   = $text( 'need', 20 );
	$need   = isset( $q['need']['options'][ $need ] ) ? $need : '';
	$detail = $need ? $text( "detail_$need", 20 ) : '';
	$place  = $text( 'place', 20 );
	$row    = array(
		'need'    => $need ? $q['need']['options'][ $need ] : '',
		'detail'  => $need && isset( $q['detail'][ $need ]['options'][ $detail ] ) ? $q['detail'][ $need ]['options'][ $detail ] : '',
		'place'   => isset( $q['place']['options'][ $place ] ) ? $q['place']['options'][ $place ] : '',
		'name'    => $text( 'name', 120 ),
		'phone'   => autodoor_clean_phone( $text( 'phone', 30 ) ),
		'postcode' => $text( 'postcode', 4 ),
		'email'   => isset( $in['email'] ) && is_string( $in['email'] ) ? sanitize_email( $in['email'] ) : '',
		'message' => isset( $in['message'] ) && is_string( $in['message'] ) ? mb_substr( sanitize_textarea_field( $in['message'] ), 0, 3000 ) : '',
		'page'    => isset( $in['page'] ) && is_string( $in['page'] ) ? esc_url_raw( $in['page'] ) : '',
	);
	if ( ! $row['need'] || ! $row['name'] || ! $row['phone'] || ! preg_match( '/^\d{4}$/', $row['postcode'] ) ) {
		return new WP_Error( 'invalid', __( 'Please choose a service and fill in your name, postcode and a phone number starting with 04 or 02.', 'autodoor' ), array( 'status' => 400 ) );
	}

	$photo = 0;
	$file  = isset( $files['photo'] ) ? $files['photo'] : null;
	if ( $file && ! empty( $file['name'] ) && UPLOAD_ERR_NO_FILE !== (int) $file['error'] ) {
		require_once ABSPATH . 'wp-admin/includes/file.php';
		require_once ABSPATH . 'wp-admin/includes/image.php';
		if ( UPLOAD_ERR_OK !== (int) $file['error'] || $file['size'] > 8 * MB_IN_BYTES ) {
			return new WP_Error( 'photo', __( 'That photo is too large. Choose one under 8 MB, or send the request without it.', 'autodoor' ), array( 'status' => 400 ) );
		}
		$file['name'] = 'enquiry-' . strtolower( wp_generate_password( 16, false ) ) . '.' . strtolower( pathinfo( $file['name'], PATHINFO_EXTENSION ) );
		$up = wp_handle_upload( $file, array( 'test_form' => false, 'mimes' => array( 'jpg|jpeg' => 'image/jpeg', 'png' => 'image/png', 'webp' => 'image/webp', 'heic' => 'image/heic' ) ) );
		if ( isset( $up['error'] ) ) {
			return new WP_Error( 'photo', __( 'That file is not a photo we can open. Use a JPG or PNG, or send the request without it.', 'autodoor' ), array( 'status' => 400 ) );
		}
		$photo = wp_insert_attachment( array( 'post_mime_type' => $up['type'], 'post_title' => __( 'Enquiry photo', 'autodoor' ), 'post_status' => 'inherit' ), $up['file'] );
	}

	$id = wp_insert_post( array(
		'post_type'   => 'autodoor_enquiry',
		'post_status' => 'private',
		'post_title'  => wp_slash( sprintf( '%s, %s', $row['name'], $row['postcode'] ) ),
	), true );
	if ( is_wp_error( $id ) ) {
		return $id;
	}
	foreach ( $row as $k => $v ) {
		update_post_meta( $id, "_autodoor_$k", wp_slash( $v ) );
	}
	if ( $photo ) {
		update_post_meta( $id, '_autodoor_photo', $photo );
		wp_update_post( array( 'ID' => $photo, 'post_parent' => $id ) );
	}
	set_transient( $key, $hits + 1, 10 * MINUTE_IN_SECONDS );

	$lines = array();
	foreach ( autodoor_enquiry_fields() as $k => $label ) {
		if ( ! empty( $row[ $k ] ) ) {
			$lines[] = "$label: {$row[ $k ]}";
		}
	}
	if ( $photo ) {
		$lines[] = __( 'Photo', 'autodoor' ) . ': ' . wp_get_attachment_url( $photo );
	}
	$headers = $row['email'] ? array( sprintf( 'Reply-To: %s <%s>', str_replace( array( '<', '>', '"', ',' ), '', $row['name'] ), $row['email'] ) ) : array();
	$sent    = wp_mail( autodoor_quote_recipient( $need ), wp_specialchars_decode( sprintf( '%s: %s, %s', $row['need'], $row['name'], $row['postcode'] ) ), implode( "\n", $lines ), $headers );
	update_post_meta( $id, '_autodoor_emailed', $sent ? 'yes' : 'no' );
	return $id;
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'autodoor/v1', '/quote', array(
		'methods'             => 'POST',
		'permission_callback' => '__return_true', // Public contact form; validated and rate limited above.
		'callback'            => static function ( WP_REST_Request $request ) {
			$result = autodoor_quote_process( $request->get_body_params(), $request->get_file_params() );
			return is_wp_error( $result ) ? $result : rest_ensure_response( array( 'ok' => true ) );
		},
	) );
} );

// Works without JavaScript too.
function autodoor_quote_post() {
	// phpcs:ignore WordPress.Security.NonceVerification.Missing -- public form, see above.
	$result = autodoor_quote_process( wp_unslash( $_POST ), $_FILES );
	$back   = wp_get_referer() ? wp_get_referer() : home_url( '/' );
	wp_safe_redirect( add_query_arg( 'quote', is_wp_error( $result ) ? 'error' : 'sent', strtok( $back, '#' ) ) . '#quote' );
	exit;
}
add_action( 'admin_post_autodoor_quote', 'autodoor_quote_post' );
add_action( 'admin_post_nopriv_autodoor_quote', 'autodoor_quote_post' );
