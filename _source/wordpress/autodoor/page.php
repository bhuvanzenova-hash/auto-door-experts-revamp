<?php
/**
 * Pages. Pages made by the setup tool, or built in Elementor, bring their own heading.
 *
 * @package autodoor
 */

get_header();
while ( have_posts() ) {
	the_post();
	$autodoor_full = get_post_meta( get_the_ID(), '_autodoor_full', true ) || 'builder' === get_post_meta( get_the_ID(), '_elementor_edit_mode', true );
	if ( $autodoor_full ) {
		the_content();
	} else {
		echo '<article class="wrap text">';
		the_title( '<h1>', '</h1>' );
		echo '<div class="prose">';
		the_content();
		wp_link_pages();
		echo '</div></article>';
	}
}
get_footer();
