<?php
/**
 * Door styles: the 3D picker and the comparison list both read from here.
 *
 * @package autodoor
 */

defined( 'ABSPATH' ) || exit;

function autodoor_door_styles() {
	return array(
		'single'     => array(
			'name' => __( 'Single sliding', 'autodoor' ),
			'text' => __( 'One panel slides to the side. Good for narrow entrances.', 'autodoor' ),
			'best' => __( 'Small shops, clinics and back-of-house entries', 'autodoor' ),
			'room' => __( 'Wall or fixed glass on one side', 'autodoor' ),
		),
		'double'     => array(
			'name' => __( 'Double sliding', 'autodoor' ),
			'text' => __( 'Two panels part from the middle. Best for wide shopfronts and busy entrances.', 'autodoor' ),
			'best' => __( 'Shopping centres, hospitals and offices', 'autodoor' ),
			'room' => __( 'Wall or fixed glass on both sides', 'autodoor' ),
		),
		'telescopic' => array(
			'name' => __( 'Telescopic sliding', 'autodoor' ),
			'text' => __( 'Panels stack behind each other, so you get a wider opening where side space is tight.', 'autodoor' ),
			'best' => __( 'Supermarkets, trolleys, beds and prams', 'autodoor' ),
			'room' => __( 'Less side wall than a double slider', 'autodoor' ),
		),
		'swing'      => array(
			'name' => __( 'Swing', 'autodoor' ),
			'text' => __( 'Opens like a regular door. For places where sliding panels will not fit.', 'autodoor' ),
			'best' => __( 'Offices, corridors and accessible bathrooms', 'autodoor' ),
			'room' => __( 'Clear floor where the door swings', 'autodoor' ),
		),
		'existing'   => array(
			'name' => __( 'Your existing door', 'autodoor' ),
			'text' => __( 'We can often fit an operator to the door you already have, after a site inspection.', 'autodoor' ),
			'best' => __( 'Accessible entry without a new door', 'autodoor' ),
			'room' => __( 'A sound door and frame', 'autodoor' ),
		),
		'revolving'  => array(
			'name'    => __( 'Revolving', 'autodoor' ),
			'text'    => __( 'Keeps heating and cooling inside. We service and repair them.', 'autodoor' ),
			'best'    => __( 'Office towers and hotels', 'autodoor' ),
			'room'    => __( 'Floor space inside and out', 'autodoor' ),
			'service' => true,
		),
	);
}

function autodoor_door_image( $key, $small = false ) {
	return get_template_directory_uri() . "/assets/doors/$key" . ( $small ? '-s' : '' ) . '.webp';
}

/** Link that opens the quote form with this door already chosen. */
function autodoor_door_quote( $key, $door ) {
	return empty( $door['service'] ) ? "?need=new&detail=$key#quote" : '?need=repair#quote';
}

// [autodoor_doors title="" text=""] The 3D picker. The title is the page heading.
add_shortcode( 'autodoor_doors', function ( $atts ) {
	$a      = shortcode_atts( array( 'title' => __( 'Automatic doors, installed, serviced and repaired', 'autodoor' ), 'text' => '', 'start' => 'double' ), $atts );
	$styles = autodoor_door_styles();
	$start  = isset( $styles[ $a['start'] ] ) ? $a['start'] : 'double';
	ob_start();
	?>
	<section class="doors" data-doors="<?php echo esc_attr( $start ); ?>">
		<div class="doors__stage">
			<img src="<?php echo esc_url( autodoor_door_image( $start ) ); ?>" alt="<?php echo esc_attr( $styles[ $start ]['name'] ); ?>" width="1100" height="760" fetchpriority="high" data-still>
			<canvas aria-hidden="true" data-canvas></canvas>
		</div>
		<div class="wrap doors__copy">
			<h1><?php echo esc_html( $a['title'] ); ?></h1>
			<?php if ( $a['text'] ) : ?><p class="doors__lead"><?php echo esc_html( $a['text'] ); ?></p><?php endif; ?>
			<div class="doors__now" aria-live="polite">
				<h2 data-name><?php echo esc_html( $styles[ $start ]['name'] ); ?></h2>
				<p data-text><?php echo esc_html( $styles[ $start ]['text'] ); ?></p>
			</div>
			<p class="doors__act">
				<a class="btn" href="<?php echo esc_attr( autodoor_door_quote( $start, $styles[ $start ] ) ); ?>" data-link><?php esc_html_e( 'Get a quote', 'autodoor' ); ?></a>
				<button class="btn btn--line" type="button" data-toggle hidden><?php esc_html_e( 'Close door', 'autodoor' ); ?></button>
			</p>
		</div>
		<div class="wrap doors__pick" role="group" aria-label="<?php esc_attr_e( 'Door styles', 'autodoor' ); ?>">
			<?php foreach ( $styles as $key => $door ) : ?>
				<button type="button" aria-pressed="<?php echo $key === $start ? 'true' : 'false'; ?>" data-style="<?php echo esc_attr( $key ); ?>" data-text="<?php echo esc_attr( $door['text'] ); ?>" data-href="<?php echo esc_attr( autodoor_door_quote( $key, $door ) ); ?>">
					<img src="<?php echo esc_url( autodoor_door_image( $key, true ) ); ?>" data-large="<?php echo esc_url( autodoor_door_image( $key ) ); ?>" alt="" width="360" height="248">
					<span><?php echo esc_html( $door['name'] ); ?></span>
				</button>
			<?php endforeach; ?>
		</div>
	</section>
	<?php
	return trim( ob_get_clean() );
} );

// [autodoor_styles] Side-by-side comparison of every door style.
add_shortcode( 'autodoor_styles', function () {
	$out = '<div class="styles">';
	foreach ( autodoor_door_styles() as $key => $door ) {
		$out .= sprintf(
			'<article><img src="%1$s" alt="" width="1100" height="760" loading="lazy"><h3>%2$s</h3><p>%3$s</p><dl><dt>%4$s</dt><dd>%5$s</dd><dt>%6$s</dt><dd>%7$s</dd></dl><a href="%8$s">%9$s</a></article>',
			esc_url( autodoor_door_image( $key ) ), esc_html( $door['name'] ), esc_html( $door['text'] ),
			esc_html__( 'Suits', 'autodoor' ), esc_html( $door['best'] ), esc_html__( 'Needs', 'autodoor' ), esc_html( $door['room'] ),
			esc_attr( autodoor_door_quote( $key, $door ) ),
			esc_html( empty( $door['service'] ) ? __( 'Quote this door', 'autodoor' ) : __( 'Book a repair', 'autodoor' ) )
		);
	}
	return $out . '</div>';
} );
