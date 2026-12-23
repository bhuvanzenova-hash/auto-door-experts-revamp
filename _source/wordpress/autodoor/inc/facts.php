<?php
/**
 * [autodoor_facts] Published figures on access and ageing in NSW, and what a broken door costs a business.
 * Every number here comes from the source printed under it. Check them again before changing the copy.
 *
 * @package autodoor
 */

defined( 'ABSPATH' ) || exit;

add_shortcode( 'autodoor_facts', function () {
	ob_start();
	?>
	<section class="sec facts" aria-labelledby="facts-title">
		<div class="wrap">
			<h2 id="facts-title"><?php esc_html_e( 'Why the front door matters in NSW', 'autodoor' ); ?></h2>
			<p class="lede"><?php esc_html_e( 'Your entrance is the first thing every customer touches. When it is heavy, slow or broken, people notice, and some go elsewhere.', 'autodoor' ); ?></p>
			<div class="facts__grid">
				<article class="fact fact--big">
					<p class="fact__n"><?php esc_html_e( '1 in 5', 'autodoor' ); ?></p>
					<p class="fact__people" aria-hidden="true"><i class="is-on"></i><i></i><i></i><i></i><i></i></p>
					<h3><?php esc_html_e( 'Australians live with disability', 'autodoor' ); ?></h3>
					<p><?php esc_html_e( 'That is 5.5 million people. For many of them a heavy manual door is hard, or impossible, to open on their own.', 'autodoor' ); ?></p>
					<p class="fact__src"><?php esc_html_e( 'ABS, Survey of Disability, Ageing and Carers, 2022', 'autodoor' ); ?></p>
				</article>
				<article class="fact fact--chart">
					<h3><?php esc_html_e( 'People in NSW aged 65 and over', 'autodoor' ); ?></h3>
					<div class="bars" role="img" aria-label="<?php esc_attr_e( '17 percent of people in NSW were 65 or over in 2021, rising to 21 percent by 2041', 'autodoor' ); ?>">
						<div class="bar" style="--v:17"><b>17%</b><span>2021</span></div>
						<div class="bar is-on" style="--v:21"><b>21%</b><span>2041</span></div>
					</div>
					<p><?php echo wp_kses( __( '<strong>52% more</strong> older people in NSW by 2041. Slower walkers need doors that open early and stay open longer.', 'autodoor' ), array( 'strong' => array() ) ); ?></p>
					<p class="fact__src"><?php esc_html_e( 'NSW Government, 2024 population projections', 'autodoor' ); ?></p>
				</article>
				<article class="fact fact--money">
					<p class="fact__n"><?php esc_html_e( '$40bn+', 'autodoor' ); ?></p>
					<h3><?php esc_html_e( 'a year in spending power', 'autodoor' ); ?></h3>
					<p><?php esc_html_e( 'held by Australians most likely to be shut out by poor design, including people with disability and older people.', 'autodoor' ); ?></p>
					<p class="fact__src"><?php esc_html_e( 'PwC Australia, The Benefit of Design for Everyone, 2019', 'autodoor' ); ?></p>
				</article>
				<article class="fact fact--dark">
					<h3><?php esc_html_e( 'A stuck door costs more than the repair', 'autodoor' ); ?></h3>
					<ul>
						<li><strong><?php esc_html_e( 'Lost sales', 'autodoor' ); ?></strong> <?php esc_html_e( 'while customers walk past a closed entrance', 'autodoor' ); ?></li>
						<li><strong><?php esc_html_e( 'Staff time', 'autodoor' ); ?></strong> <?php esc_html_e( 'spent propping or guarding the doorway', 'autodoor' ); ?></li>
						<li><strong><?php esc_html_e( 'After-hours rates', 'autodoor' ); ?></strong> <?php esc_html_e( 'when it fails at night or on a weekend', 'autodoor' ); ?></li>
						<li><strong><?php esc_html_e( 'Injury risk', 'autodoor' ); ?></strong> <?php esc_html_e( 'when a door with tired sensors closes on someone', 'autodoor' ); ?></li>
					</ul>
					<p><?php esc_html_e( 'Two planned services a year find most of these faults before they happen.', 'autodoor' ); ?></p>
					<?php $autodoor_m = get_page_by_path( 'periodic-maintenance' ); ?>
					<a class="btn" href="<?php echo esc_url( $autodoor_m ? get_permalink( $autodoor_m ) : home_url( '/periodic-maintenance/' ) ); ?>"><?php esc_html_e( 'Plan servicing', 'autodoor' ); ?></a>
				</article>
			</div>
		</div>
	</section>
	<?php
	return trim( ob_get_clean() );
} );
