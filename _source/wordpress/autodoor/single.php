<?php
/**
 * Blog article.
 *
 * @package autodoor
 */

get_header();
while ( have_posts() ) :
	the_post();
	$autodoor_cat = get_the_category();
	?>
	<article <?php post_class( 'article' ); ?>>
		<header class="article__head">
			<div class="wrap article__top">
				<div>
					<?php the_title( '<h1>', '</h1>' ); ?>
					<p>
						<?php if ( $autodoor_cat && 'uncategorized' !== $autodoor_cat[0]->slug ) : ?>
							<a href="<?php echo esc_url( get_category_link( $autodoor_cat[0] ) ); ?>"><?php echo esc_html( $autodoor_cat[0]->name ); ?></a><br>
						<?php endif; ?>
						<?php echo esc_html( autodoor_post_meta() ); ?>
					</p>
				</div>
				<?php the_post_thumbnail( 'large', array( 'alt' => '', 'fetchpriority' => 'high', 'loading' => false ) ); ?>
			</div>
		</header>
		<div class="wrap article__body">
			<div class="prose" data-prose>
				<?php
				the_content();
				wp_link_pages();
				?>
			</div>
			<aside class="aside">
				<nav class="toc" aria-label="<?php esc_attr_e( 'On this page', 'autodoor' ); ?>" data-toc hidden><h2><?php esc_html_e( 'On this page', 'autodoor' ); ?></h2><ol></ol></nav>
				<div class="aside__call">
					<h2><?php esc_html_e( 'Door playing up?', 'autodoor' ); ?></h2>
					<a class="aside__tel" href="<?php echo esc_url( autodoor_tel() ); ?>"><?php echo esc_html( autodoor_get( 'phone' ) ); ?></a>
					<a class="btn" href="?need=repair#quote"><?php esc_html_e( 'Book a repair', 'autodoor' ); ?></a>
				</div>
			</aside>
		</div>
	</article>
	<?php
	$autodoor_more = get_posts( array( 'numberposts' => 3, 'post__not_in' => array( get_the_ID() ), 'category__in' => wp_list_pluck( $autodoor_cat, 'term_id' ) ) );
	if ( $autodoor_more ) :
		?>
		<section class="sec more">
			<div class="wrap">
				<h2><?php esc_html_e( 'Related articles', 'autodoor' ); ?></h2>
				<div class="posts">
					<?php
					foreach ( $autodoor_more as $autodoor_post ) {
						echo autodoor_post_item( $autodoor_post ); // phpcs:ignore
					}
					?>
				</div>
			</div>
		</section>
		<?php
	endif;
endwhile;
get_footer();
