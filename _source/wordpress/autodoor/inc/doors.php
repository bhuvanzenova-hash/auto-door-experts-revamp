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
			'pitch' => __( 'Clean, quiet entry for narrow doorways.', 'autodoor' ),
			'body'  => __( 'One glass panel glides to the side while the rest of the frame stays fixed glass, so you keep the light and lose the door handle.', 'autodoor' ),
			'opens' => __( 'One side', 'autodoor' ),
			'why'   => array( __( 'Fits openings other doors cannot', 'autodoor' ), __( 'Hands-free for prams, trolleys and wheelchairs', 'autodoor' ), __( 'Quiet enough for clinics and offices', 'autodoor' ) ),
		),
		'double'     => array(
			'name' => __( 'Double sliding', 'autodoor' ),
			'text' => __( 'Two panels part from the middle. Best for wide shopfronts and busy entrances.', 'autodoor' ),
			'best' => __( 'Shopping centres, hospitals and offices', 'autodoor' ),
			'room' => __( 'Wall or fixed glass on both sides', 'autodoor' ),
			'pitch' => __( 'The classic entrance for busy places.', 'autodoor' ),
			'body'  => __( 'Two panels part from the middle for a wide, even opening that handles crowds coming and going all day.', 'autodoor' ),
			'opens' => __( 'Both sides', 'autodoor' ),
			'why'   => array( __( 'Wide opening for two-way traffic', 'autodoor' ), __( 'Heavy-duty operators built for constant use', 'autodoor' ), __( 'Hold-open setting for deliveries and peak times', 'autodoor' ) ),
		),
		'telescopic' => array(
			'name' => __( 'Telescopic sliding', 'autodoor' ),
			'text' => __( 'Panels stack behind each other, so you get a wider opening where side space is tight.', 'autodoor' ),
			'best' => __( 'Supermarkets, trolleys, beds and prams', 'autodoor' ),
			'room' => __( 'Less side wall than a double slider', 'autodoor' ),
			'pitch' => __( 'The widest opening where wall space is tight.', 'autodoor' ),
			'body'  => __( 'Panels stack behind each other as they open, giving a much wider clear opening than a standard slider in the same space.', 'autodoor' ),
			'opens' => __( 'Stacked to one or both sides', 'autodoor' ),
			'why'   => array( __( 'Extra width for trolleys, beds and prams', 'autodoor' ), __( 'Same footprint as a narrower door', 'autodoor' ), __( 'A strong choice when replacing an old entrance', 'autodoor' ) ),
		),
		'swing'      => array(
			'name' => __( 'Swing', 'autodoor' ),
			'text' => __( 'Opens like a regular door. For places where sliding panels will not fit.', 'autodoor' ),
			'best' => __( 'Offices, corridors and accessible bathrooms', 'autodoor' ),
			'room' => __( 'Clear floor where the door swings', 'autodoor' ),
			'pitch' => __( 'Automation for doors that need to swing.', 'autodoor' ),
			'body'  => __( 'A slim operator opens a hinged door with a push button or a wave of the hand, then closes it gently behind you.', 'autodoor' ),
			'opens' => __( 'Swings in or out', 'autodoor' ),
			'why'   => array( __( 'Often fitted to the door you already have', 'autodoor' ), __( 'Push button or touch-free sensor', 'autodoor' ), __( 'Soft, controlled closing', 'autodoor' ) ),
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
			'pitch' => __( 'A landmark entrance that keeps the weather out.', 'autodoor' ),
			'body'  => __( 'Glass wings turn slowly as people walk through, so wind, street noise and air-conditioning stay where they belong.', 'autodoor' ),
			'opens' => __( 'Turns as you walk through', 'autodoor' ),
			'why'   => array( __( 'Keeps heating and cooling inside', 'autodoor' ), __( 'Cuts draughts and street noise', 'autodoor' ), __( 'Usually paired with a swing door for wheelchair access', 'autodoor' ) ),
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

// [autodoor_styles] Door showcase: a photo, where it works and why, for every door style. Tabs when scripts run, a plain list otherwise.
add_shortcode( 'autodoor_styles', function () {
	$dir  = get_template_directory_uri() . '/assets/img/doors/';
	$tabs = '';
	$out  = '';
	$n    = 0;
	foreach ( autodoor_door_styles() as $key => $door ) {
		if ( ! empty( $door['only_3d'] ) ) {
			continue;
		}
		$id    = 'door-' . $key;
		$tabs .= sprintf( '<button type="button" role="tab" id="%1$s-tab" aria-controls="%1$s" aria-selected="%2$s"%3$s>%4$s<span>%5$s</span></button>', esc_attr( $id ), $n ? 'false' : 'true', $n ? ' tabindex="-1"' : '', autodoor_door_icon( $key ), esc_html( $door['name'] ) );
		$why   = '';
		foreach ( $door['why'] as $w ) {
			$why .= '<li>' . esc_html( $w ) . '</li>';
		}
		$out .= sprintf(
			'<article class="door" id="%1$s" role="tabpanel" aria-labelledby="%1$s-tab"><figure><img src="%2$s" srcset="%3$s 800w, %2$s 1400w" sizes="(max-width: 760px) 100vw, 56vw" alt="%4$s" width="1400" height="1050" loading="%5$s"></figure>'
			. '<div class="door__t"><h3>%6$s</h3><p class="door__pitch">%7$s</p><p>%8$s</p><dl><div><dt>%9$s</dt><dd>%10$s</dd></div><div><dt>%11$s</dt><dd>%12$s</dd></div><div><dt>%13$s</dt><dd>%14$s</dd></div></dl>'
			. '<ul class="door__why">%15$s</ul><a class="btn" href="%16$s">%17$s</a></div></article>',
			esc_attr( $id ), esc_url( $dir . $key . '-1400.webp' ), esc_url( $dir . $key . '-800.webp' ),
			/* translators: %s: door style, e.g. Double sliding */
			esc_attr( sprintf( __( '%s automatic door at a building entrance', 'autodoor' ), $door['name'] ) ), $n ? 'lazy' : 'eager',
			esc_html( $door['name'] ), esc_html( $door['pitch'] ), esc_html( $door['body'] ),
			esc_html__( 'Best for', 'autodoor' ), esc_html( $door['best'] ), esc_html__( 'Space needed', 'autodoor' ), esc_html( $door['room'] ), esc_html__( 'Opens', 'autodoor' ), esc_html( $door['opens'] ),
			$why, esc_attr( autodoor_door_quote( $key, $door ) ), esc_html__( 'Get a price for this door', 'autodoor' )
		);
		++$n;
	}
	return '<div class="doors" data-doors><div class="doors__tabs" role="tablist" aria-label="' . esc_attr__( 'Door types', 'autodoor' ) . '">' . $tabs . '</div><div class="doors__panels">' . $out . '</div></div>';
} );
