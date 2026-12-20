<?php
/**
 * Search form.
 *
 * @package autodoor
 */

?>
<form class="search" role="search" method="get" action="<?php echo esc_url( home_url( '/' ) ); ?>">
	<label for="s"><?php esc_html_e( 'Search', 'autodoor' ); ?></label>
	<input id="s" type="search" name="s" value="<?php echo esc_attr( get_search_query() ); ?>">
	<button class="btn" type="submit"><?php esc_html_e( 'Search', 'autodoor' ); ?></button>
</form>
