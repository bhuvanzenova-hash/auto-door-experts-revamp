<?php
/**
 * Blog, categories and search results.
 *
 * @package autodoor
 */

get_header();
if ( is_search() ) {
	/* translators: %s: search words */
	$autodoor_title = sprintf( __( 'Results for "%s"', 'autodoor' ), get_search_query() );
} elseif ( is_home() ) {
	$autodoor_title = __( 'Automatic door advice', 'autodoor' );
} else {
	$autodoor_title = wp_strip_all_tags( single_term_title( '', false ) ? single_term_title( '', false ) : get_the_archive_title() );
}
$autodoor_terms = get_categories( array( 'orderby' => 'count', 'order' => 'DESC', 'exclude' => array( (int) get_option( 'default_category' ) ) ) );
?>
<section class="bloghead">
	<div class="wrap">
		<h1><?php echo esc_html( $autodoor_title ); ?></h1>
		<?php if ( $autodoor_terms ) : ?>
			<nav class="cats" aria-label="<?php esc_attr_e( 'Topics', 'autodoor' ); ?>">
				<a href="<?php echo esc_url( get_post_type_archive_link( 'post' ) ); ?>"<?php echo is_home() ? ' aria-current="page"' : ''; ?>><?php esc_html_e( 'All', 'autodoor' ); ?></a>
				<?php foreach ( $autodoor_terms as $autodoor_term ) : ?>
					<a href="<?php echo esc_url( get_category_link( $autodoor_term ) ); ?>"<?php echo is_category( $autodoor_term->term_id ) ? ' aria-current="page"' : ''; ?>><?php echo esc_html( $autodoor_term->name ); ?></a>
				<?php endforeach; ?>
			</nav>
		<?php endif; ?>
	</div>
</section>
<section class="sec blog">
	<div class="wrap">
		<h2><?php echo esc_html( is_search() ? __( 'Matching articles', 'autodoor' ) : ( is_paged() ? __( 'More articles', 'autodoor' ) : __( 'Latest articles', 'autodoor' ) ) ); ?></h2>
		<?php if ( have_posts() ) : ?>
			<div class="posts<?php echo is_home() && ! is_paged() ? ' posts--lead' : ''; ?>">
				<?php
				while ( have_posts() ) {
					the_post();
					echo autodoor_post_item( get_post() ); // phpcs:ignore
				}
				?>
			</div>
			<?php the_posts_pagination( array( 'prev_text' => __( 'Newer', 'autodoor' ), 'next_text' => __( 'Older', 'autodoor' ), 'mid_size' => 1 ) ); ?>
		<?php else : ?>
			<div class="empty">
				<p><?php esc_html_e( 'Nothing matched. Try a different word, such as "sensor" or "sliding".', 'autodoor' ); ?></p>
				<?php get_search_form(); ?>
			</div>
		<?php endif; ?>
	</div>
</section>
<?php
get_footer();
