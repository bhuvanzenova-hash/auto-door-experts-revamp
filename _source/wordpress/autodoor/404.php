<?php
/**
 * Page not found.
 *
 * @package autodoor
 */

get_header();
?>
<section class="bloghead">
	<div class="wrap">
		<h1><?php esc_html_e( 'This page is not here', 'autodoor' ); ?></h1>
		<p><?php esc_html_e( 'The link may be old. Search for it, or use the form below to reach us.', 'autodoor' ); ?></p>
		<?php get_search_form(); ?>
	</div>
</section>
<?php
get_footer();
