<?php
/**
 * Door styles: the 3D showroom, the quote form and the comparison list all read from here.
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
			'name'    => __( 'Old style door', 'autodoor' ),
			'text'    => __( 'A hinged door you open by hand. We can often make it automatic after a site inspection.', 'autodoor' ),
			'only_3d' => true, // Only inside the 3D courtyard: not in the tiles, the quote form or the comparison.
		),
		'revolving'  => array(
			'name' => __( 'Revolving', 'autodoor' ),
			'text' => __( 'Turns as people walk through, so heating and cooling stay inside.', 'autodoor' ),
			'best' => __( 'Office towers and hotels', 'autodoor' ),
			'room' => __( 'Floor space inside and out', 'autodoor' ),
		),
	);
}

/** Link that opens the quote form with this door already chosen. */
function autodoor_door_quote( $key, $door ) {
	return '?need=new&detail=' . ( empty( $door['only_3d'] ) ? $key : 'unsure' ) . '#quote';
}

// [autodoor_hero title="" text=""] Full-width opening picture. The doors close and open in a loop.
add_shortcode( 'autodoor_hero', function ( $atts ) {
	$a   = shortcode_atts( array( 'title' => get_bloginfo( 'name' ), 'text' => '' ), $atts );
	$dir = get_template_directory_uri() . '/assets/hero/';
	ob_start();
	?>
	<section class="hero">
		<div class="hero__pic">
		<picture>
			<source media="(max-width: 760px)" srcset="<?php echo esc_url( $dir . 'hero-m.webp' ); ?>" width="1200" height="1200">
			<img src="<?php echo esc_url( $dir . 'hero-1920.webp' ); ?>" srcset="<?php echo esc_attr( esc_url( $dir . 'hero-1280.webp' ) . ' 1280w, ' . esc_url( $dir . 'hero-1920.webp' ) . ' 1920w, ' . esc_url( $dir . 'hero-3000.webp' ) . ' 3000w' ); ?>" sizes="(min-aspect-ratio: 2/1) 100vw, 120vw" alt="<?php esc_attr_e( 'Automatic sliding doors open at the entrance of a shopping arcade', 'autodoor' ); ?>" width="3000" height="1500" fetchpriority="high">
		</picture>
		<video class="hero__film" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" data-film="<?php echo esc_url( $dir . 'hero.mp4' ); ?>" data-film-small="<?php echo esc_url( $dir . 'hero-m.mp4' ); ?>"></video>
		</div>
		<div class="wrap hero__in">
			<div class="hero__copy">
				<h1><?php echo esc_html( $a['title'] ); ?></h1>
				<?php if ( $a['text'] ) : ?><p><?php echo esc_html( $a['text'] ); ?></p><?php endif; ?>
				<p class="hero__act">
					<a class="btn" href="#quote"><?php esc_html_e( 'Get a quote', 'autodoor' ); ?></a>
					<a class="btn btn--white" href="#doors-3d"><?php esc_html_e( 'See the doors in 3D', 'autodoor' ); ?></a>
				</p>
			</div>
		</div>
	</section>
	<?php
	return trim( ob_get_clean() );
} );

/** Everything the walk-in viewer needs: where each door is, its name and its links. */
function autodoor_tour_data() {
	$place = json_decode( file_get_contents( get_template_directory() . '/assets/tour.json' ), true ); // phpcs:ignore
	$doors = array();
	foreach ( autodoor_door_styles() as $key => $door ) {
		$doors[ $key ] = $place[ $key ] + array( 'name' => $door['name'], 'text' => $door['text'], 'href' => autodoor_door_quote( $key, $door ), 'spin' => 'revolving' === $key );
	}
	return array(
		'base'   => get_template_directory_uri() . '/assets/tour/',
		'ver'    => AUTODOOR_VERSION,
		'frames' => 30,
		'fov'    => 74,
		'aspect' => 2000 / 1500,
		'centre' => array( 0, -3.2, 1.62 ),
		'order'  => array( 'double', 'telescopic', 'single', 'revolving', 'existing', 'swing' ),
		'doors'  => $doors,
	);
}

// [autodoor_showroom title="" text="" heading="h1" doors="no"] Invitation to walk through the doors in 3D.
add_shortcode( 'autodoor_showroom', function ( $atts ) {
	$a = shortcode_atts( array( 'title' => __( 'Walk up to every door in 3D', 'autodoor' ), 'text' => '', 'heading' => 'h2', 'doors' => 'yes' ), $atts );
	$h = 'h1' === $a['heading'] ? 'h1' : 'h2';
	$dir = get_template_directory_uri() . '/assets/tour/courtyard-';
	add_action( 'wp_footer', 'autodoor_tour_dialog', 5 );
	ob_start();
	?>
	<section class="show" id="doors-3d">
		<div class="show__view">
			<img src="<?php echo esc_url( $dir . '2000.webp' ); ?>" srcset="<?php echo esc_attr( esc_url( $dir . '900.webp' ) . ' 900w, ' . esc_url( $dir . '2000.webp' ) . ' 2000w, ' . esc_url( $dir . '3200.webp' ) . ' 3200w' ); ?>" sizes="(max-width: 760px) 170vw, 100vw" alt="<?php esc_attr_e( 'A sunny courtyard with six shopfronts, each with a different automatic door', 'autodoor' ); ?>" width="2000" height="1000" loading="lazy">
			<div class="wrap show__copy">
				<<?php echo $h; // phpcs:ignore ?>><?php echo esc_html( $a['title'] ); ?></<?php echo $h; // phpcs:ignore ?>>
				<?php if ( $a['text'] ) : ?><p><?php echo esc_html( $a['text'] ); ?></p><?php endif; ?>
				<button class="btn btn--big" type="button" data-tour="centre"><?php esc_html_e( 'Step inside', 'autodoor' ); ?></button>
			</div>
		</div>
		<?php if ( 'no' !== $a['doors'] ) : ?>
		<div class="show__doors">
			<?php foreach ( autodoor_tour_data()['order'] as $key ) : ?>
				<?php
				if ( ! empty( autodoor_door_styles()[ $key ]['only_3d'] ) ) {
					continue;
				}
				?>
				<button type="button" data-tour="<?php echo esc_attr( $key ); ?>">
					<?php echo autodoor_door_icon( $key ); // phpcs:ignore ?>
					<span><?php echo esc_html( autodoor_door_styles()[ $key ]['name'] ); ?></span>
				</button>
			<?php endforeach; ?>
		</div>
		<?php endif; ?>
	</section>
	<?php
	return trim( ob_get_clean() );
} );

/** The full-screen viewer, printed once at the end of the page. */
function autodoor_tour_dialog() {
	?>
	<dialog class="tour" aria-label="<?php esc_attr_e( '3D door courtyard', 'autodoor' ); ?>" data-tour-dialog>
		<canvas tabindex="0" aria-label="<?php esc_attr_e( 'Drag or use the arrow keys to look around', 'autodoor' ); ?>" data-view></canvas>
		<div class="tour__pins" data-pins></div>
		<div class="tour__top">
			<button type="button" data-home hidden><?php esc_html_e( 'Back to courtyard', 'autodoor' ); ?></button>
			<button type="button" data-close><?php esc_html_e( 'Close', 'autodoor' ); ?></button>
		</div>
		<div class="tour__yard">
			<p class="tour__hint" data-hint><?php esc_html_e( 'Drag to look around. Tap a door to walk up to it.', 'autodoor' ); ?></p>
			<div class="tour__list" role="group" aria-label="<?php esc_attr_e( 'Doors', 'autodoor' ); ?>" data-list></div>
		</div>
		<p class="tour__wait" role="status" data-wait hidden><?php esc_html_e( 'Loading', 'autodoor' ); ?></p>
		<p class="tour__wait" role="alert" data-error hidden><?php esc_html_e( 'This view did not load. Check your connection and try again.', 'autodoor' ); ?></p>
		<div class="tour__panel" data-panel hidden>
			<div aria-live="polite"><h2 data-name></h2><p data-text></p></div>
			<div class="tour__act">
				<button class="btn btn--line" type="button" data-toggle><?php esc_html_e( 'Open door', 'autodoor' ); ?></button>
				<a class="btn" href="#quote" data-link><?php esc_html_e( 'Get a quote', 'autodoor' ); ?></a>
			</div>
			<div class="tour__step">
				<button type="button" data-prev><?php esc_html_e( 'Previous', 'autodoor' ); ?></button>
				<button type="button" data-next><?php esc_html_e( 'Next door', 'autodoor' ); ?></button>
			</div>
		</div>
		<script type="application/json" data-tour-data><?php echo wp_json_encode( autodoor_tour_data() ); // phpcs:ignore ?></script>
	</dialog>
	<?php
}

// [autodoor_styles] Side-by-side comparison of every door style.
add_shortcode( 'autodoor_styles', function () {
	$out = '<div class="styles">';
	foreach ( autodoor_door_styles() as $key => $door ) {
		if ( ! empty( $door['only_3d'] ) ) {
			continue;
		}
		$out .= sprintf(
			'<article>%1$s<h3>%2$s</h3><p>%3$s</p><dl><dt>%4$s</dt><dd>%5$s</dd><dt>%6$s</dt><dd>%7$s</dd></dl><a href="%8$s">%9$s</a></article>',
			autodoor_door_icon( $key ), esc_html( $door['name'] ), esc_html( $door['text'] ),
			esc_html__( 'Suits', 'autodoor' ), esc_html( $door['best'] ), esc_html__( 'Needs', 'autodoor' ), esc_html( $door['room'] ),
			esc_attr( autodoor_door_quote( $key, $door ) ),
			esc_html__( 'Quote this door', 'autodoor' )
		);
	}
	return $out . '</div>';
} );
