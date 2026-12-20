<?php
/**
 * Appearance > Set up website. Creates the pages, articles, photos and menus that ship in /setup.
 * Safe to run twice: anything already created is updated or skipped, and nothing is deleted.
 *
 * @package autodoor
 */

defined( 'ABSPATH' ) || exit;

class Autodoor_Setup {

	/** @var array */
	private $data;

	public function __construct() {
		$this->data = json_decode( file_get_contents( get_template_directory() . '/setup/manifest.json' ), true ); // phpcs:ignore
	}

	/** Every step, in order. The screen runs them one request at a time so slow hosts do not time out. */
	public function steps() {
		$steps = array();
		foreach ( $this->data['media'] as $m ) {
			$steps[] = array( 'media', $m['key'], __( 'Adding photos', 'autodoor' ) );
		}
		$steps[] = array( 'links', '', __( 'Checking web addresses', 'autodoor' ) );
		foreach ( $this->data['pages'] as $p ) {
			$steps[] = array( 'shell', $p['slug'], __( 'Creating pages', 'autodoor' ) );
		}
		foreach ( $this->data['posts'] as $p ) {
			$steps[] = array( 'post', $p['slug'], __( 'Adding articles', 'autodoor' ) );
		}
		foreach ( $this->data['pages'] as $p ) {
			$steps[] = array( 'page', $p['slug'], __( 'Filling in pages', 'autodoor' ) );
		}
		$steps[] = array( 'finish', '', __( 'Setting up menus', 'autodoor' ) );
		return $steps;
	}

	/** @return true|WP_Error */
	public function run( $type, $key ) {
		switch ( $type ) {
			case 'media':
				return $this->media( $key );
			case 'links':
				// Articles live at /article-name/. A site that already chose its own format keeps it.
				if ( in_array( get_option( 'permalink_structure' ), array( '', false, '/%year%/%monthnum%/%day%/%postname%/', '/index.php/%year%/%monthnum%/%day%/%postname%/' ), true ) ) {
					global $wp_rewrite;
					$wp_rewrite->set_permalink_structure( '/%postname%/' );
					$wp_rewrite->flush_rules();
				}
				return true;
			case 'shell':
				return $this->shell( $this->find( 'pages', $key ) );
			case 'post':
				return $this->post( $this->find( 'posts', $key ) );
			case 'page':
				return $this->page( $this->find( 'pages', $key ) );
			case 'finish':
				return $this->finish();
		}
		return new WP_Error( 'step', 'Unknown step' );
	}

	private function find( $list, $slug ) {
		foreach ( $this->data[ $list ] as $row ) {
			if ( $row['slug'] === $slug ) {
				return $row;
			}
		}
		return null;
	}

	private function by_meta( $type, $key, $value ) {
		$ids = get_posts( array( 'post_type' => $type, 'post_status' => array( 'publish', 'inherit', 'draft', 'private' ), 'numberposts' => 1, 'fields' => 'ids', 'meta_key' => $key, 'meta_value' => $value ) ); // phpcs:ignore
		return $ids ? (int) $ids[0] : 0;
	}

	private function media( $key, $parent = 0, $title = '' ) {
		$found = $this->by_meta( 'attachment', '_autodoor_key', $key );
		if ( $found ) {
			return $found;
		}
		$file = get_template_directory() . "/setup/media/$key.webp";
		if ( ! file_exists( $file ) ) {
			return new WP_Error( 'media', "Missing photo: $key" );
		}
		require_once ABSPATH . 'wp-admin/includes/image.php';
		$up = wp_upload_bits( "$key.webp", null, file_get_contents( $file ) ); // phpcs:ignore
		if ( ! empty( $up['error'] ) ) {
			return new WP_Error( 'media', $up['error'] );
		}
		$id = wp_insert_attachment( array( 'post_mime_type' => 'image/webp', 'post_title' => $title ? $title : ucfirst( str_replace( '-', ' ', $key ) ), 'post_status' => 'inherit' ), $up['file'], $parent, true );
		if ( is_wp_error( $id ) ) {
			return $id;
		}
		wp_update_attachment_metadata( $id, wp_generate_attachment_metadata( $id, $up['file'] ) );
		update_post_meta( $id, '_autodoor_key', $key );
		return $id;
	}

	/** Swap {{id:key}}, {{url:key}} and {{link:slug}} for real values on this site. */
	private function fill( $file ) {
		$html = file_get_contents( get_template_directory() . '/setup/' . $file ); // phpcs:ignore
		return preg_replace_callback( '/\{\{(id|url|link):([a-z0-9-]+)\}\}/', function ( $m ) {
			if ( 'link' === $m[1] ) {
				if ( 'home' === $m[2] ) {
					return home_url( '/' );
				}
				$page = $this->by_meta( 'page', '_autodoor_page', $m[2] );
				if ( ! $page ) {
					$post = get_page_by_path( $m[2], OBJECT, array( 'page', 'post' ) );
					$page = $post ? $post->ID : 0;
				}
				return $page ? get_permalink( $page ) : home_url( "/{$m[2]}/" );
			}
			$id = (int) $this->by_meta( 'attachment', '_autodoor_key', $m[2] );
			return 'id' === $m[1] ? (string) $id : (string) wp_get_attachment_url( $id );
		}, $html );
	}

	/** Create the page. An existing page at the same address is kept as a draft, not changed or deleted. */
	private function shell( $row ) {
		if ( $this->by_meta( 'page', '_autodoor_page', $row['slug'] ) ) {
			return true;
		}
		$old = get_page_by_path( $row['slug'] );
		if ( $old && 'publish' === $old->post_status && ! $row['full'] && 'blog' !== $row['slug'] && '' !== trim( $old->post_content ) ) {
			return true; // Keep the site's own privacy policy and terms.
		}
		if ( $old ) {
			$moved = wp_update_post( array( 'ID' => $old->ID, 'post_status' => 'draft', 'post_name' => $row['slug'] . '-old', 'post_title' => wp_slash( $old->post_title . ' (old)' ) ), true );
			if ( is_wp_error( $moved ) ) {
				return $moved;
			}
		}
		$id = wp_insert_post( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_name' => $row['slug'], 'post_title' => wp_slash( html_entity_decode( $row['title'] ) ), 'post_excerpt' => wp_slash( $row['excerpt'] ), 'comment_status' => 'closed' ), true );
		if ( is_wp_error( $id ) ) {
			return $id;
		}
		update_post_meta( $id, '_autodoor_page', $row['slug'] );
		if ( $row['full'] ) {
			update_post_meta( $id, '_autodoor_full', '1' );
		}
		return true;
	}

	private function page( $row ) {
		$id = $this->by_meta( 'page', '_autodoor_page', $row['slug'] );
		if ( ! $id || ! $row['file'] || '' !== trim( get_post_field( 'post_content', $id ) ) ) {
			return true; // Never overwrite a page that has been edited.
		}
		$done = wp_update_post( array( 'ID' => $id, 'post_content' => wp_slash( $this->fill( 'pages/' . $row['file'] ) ) ), true );
		return is_wp_error( $done ) ? $done : true;
	}

	private function post( $row ) {
		if ( get_page_by_path( $row['slug'], OBJECT, 'post' ) ) {
			return true;
		}
		$cat = get_term_by( 'name', $row['category'], 'category' );
		$cat = $cat ? array( 'term_id' => $cat->term_id ) : wp_insert_term( $row['category'], 'category' );
		if ( is_wp_error( $cat ) ) {
			return $cat;
		}
		$id = wp_insert_post( array( 'post_type' => 'post', 'post_status' => 'publish', 'post_name' => $row['slug'], 'post_title' => wp_slash( $row['title'] ), 'post_excerpt' => wp_slash( $row['excerpt'] ), 'post_date' => $row['date'] . ' 09:00:00', 'post_category' => array( (int) $cat['term_id'] ), 'post_content' => wp_slash( $this->fill( "posts/{$row['slug']}.html" ) ), 'comment_status' => 'closed', 'ping_status' => 'closed' ), true );
		if ( is_wp_error( $id ) ) {
			return $id;
		}
		if ( $row['image'] ) {
			$img = $this->media( 'post-' . $row['slug'], $id, $row['title'] );
			if ( is_wp_error( $img ) ) {
				return $img;
			}
			set_post_thumbnail( $id, $img );
		}
		return true;
	}

	private function menu( $name, $items ) {
		$menu = wp_get_nav_menu_object( $name );
		if ( $menu ) {
			return $menu->term_id;
		}
		$id = wp_create_nav_menu( $name );
		if ( is_wp_error( $id ) ) {
			return $id;
		}
		$add = function ( $item, $parent = 0 ) use ( $id ) {
			$args = array( 'menu-item-title' => $item[0], 'menu-item-status' => 'publish', 'menu-item-parent-id' => $parent );
			$page = $item[1] ? $this->by_meta( 'page', '_autodoor_page', $item[1] ) : 0;
			$args += $page ? array( 'menu-item-type' => 'post_type', 'menu-item-object' => 'page', 'menu-item-object-id' => $page ) : array( 'menu-item-type' => 'custom', 'menu-item-url' => '#' );
			return wp_update_nav_menu_item( $id, 0, $args );
		};
		foreach ( $items as $item ) {
			$parent = $add( $item );
			foreach ( isset( $item[2] ) ? $item[2] : array() as $sub ) {
				$add( $sub, $parent );
			}
		}
		return $id;
	}

	private function finish() {
		$services = array(
			array( __( 'Breakdowns, 24/7', 'autodoor' ), 'emergency-breakdown-service' ),
			array( __( 'New doors', 'autodoor' ), 'sales-and-installation' ),
			array( __( 'Servicing', 'autodoor' ), 'periodic-maintenance' ),
			array( __( 'Spare parts', 'autodoor' ), 'spare-parts' ),
		);
		$company = array(
			array( __( 'Industries', 'autodoor' ), 'industries' ),
			array( __( 'About', 'autodoor' ), 'about-us' ),
			array( __( 'Blog', 'autodoor' ), 'blog' ),
			array( __( 'Contact', 'autodoor' ), 'contact-us' ),
		);
		$main = $this->menu( 'Auto Door header', array_merge( array( array( __( 'Services', 'autodoor' ), '', $services ) ), $company ) );
		$foot = $this->menu( 'Auto Door footer', array_merge( $services, $company ) );
		if ( is_wp_error( $main ) || is_wp_error( $foot ) ) {
			return is_wp_error( $main ) ? $main : $foot;
		}
		set_theme_mod( 'nav_menu_locations', array( 'primary' => $main, 'footer' => $foot ) );

		update_option( 'show_on_front', 'page' );
		update_option( 'page_on_front', $this->by_meta( 'page', '_autodoor_page', 'home' ) );
		update_option( 'page_for_posts', $this->by_meta( 'page', '_autodoor_page', 'blog' ) );
		$privacy = get_page_by_path( 'privacy-policy' );
		if ( $privacy && 'publish' === $privacy->post_status ) {
			update_option( 'wp_page_for_privacy_policy', $privacy->ID );
		}
		// Only fill in the name and tagline on a brand new site.
		if ( in_array( get_option( 'blogname' ), array( '', 'My WordPress Website', 'My Site', 'WordPress', 'My Blog' ), true ) ) {
			update_option( 'blogname', 'The Auto Door Experts' );
			update_option( 'blogdescription', 'Automatic sliding and swing doors' );
			update_option( 'timezone_string', 'Australia/Sydney' );
			update_option( 'date_format', 'j F Y' );
			update_option( 'default_comment_status', 'closed' );
		}
		// WordPress's own sample post and page, if untouched.
		foreach ( array( 'hello-world' => 'post', 'sample-page' => 'page' ) as $slug => $type ) {
			$sample = get_page_by_path( $slug, OBJECT, $type );
			if ( $sample && $sample->ID < 3 && 'publish' === $sample->post_status ) {
				wp_update_post( array( 'ID' => $sample->ID, 'post_status' => 'draft' ) );
			}
		}
		update_option( 'posts_per_page', 13 ); // One lead article plus four full rows of three.
		flush_rewrite_rules();
		update_option( 'autodoor_setup_done', time(), false );
		return true;
	}
}

add_action( 'wp_ajax_autodoor_setup', function () {
	check_ajax_referer( 'autodoor_setup' );
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_send_json_error( __( 'You need an administrator account to do this.', 'autodoor' ), 403 );
	}
	$setup  = new Autodoor_Setup();
	$result = $setup->run( isset( $_POST['type'] ) ? sanitize_key( $_POST['type'] ) : '', isset( $_POST['key'] ) ? sanitize_title( wp_unslash( $_POST['key'] ) ) : '' );
	if ( is_wp_error( $result ) ) {
		wp_send_json_error( $result->get_error_message(), 500 );
	}
	wp_send_json_success();
} );

add_action( 'admin_notices', function () {
	$screen = get_current_screen();
	if ( current_user_can( 'manage_options' ) && ! get_option( 'autodoor_setup_done' ) && $screen && 'appearance_page_autodoor-setup' !== $screen->id ) {
		printf( '<div class="notice notice-info"><p>%s <a href="%s">%s</a></p></div>', esc_html__( 'The Auto Door theme is active.', 'autodoor' ), esc_url( admin_url( 'themes.php?page=autodoor-setup' ) ), esc_html__( 'Set up the website', 'autodoor' ) );
	}
} );

add_action( 'admin_menu', function () {
	add_theme_page( __( 'Set up website', 'autodoor' ), __( 'Set up website', 'autodoor' ), 'manage_options', 'autodoor-setup', function () {
		$setup = new Autodoor_Setup();
		$done  = get_option( 'autodoor_setup_done' );
		?>
		<div class="wrap">
			<h1><?php esc_html_e( 'Set up website', 'autodoor' ); ?></h1>
			<p style="max-width:640px"><?php esc_html_e( 'This creates every page, article, photo and menu for the Auto Door site, and sets the home page.', 'autodoor' ); ?></p>
			<ul style="list-style:disc;margin-left:20px;max-width:640px">
				<li><?php esc_html_e( 'A page that already uses the same address is kept as a draft with "(old)" in its name.', 'autodoor' ); ?></li>
				<li><?php esc_html_e( 'Articles that already exist are left alone.', 'autodoor' ); ?></li>
				<li><?php esc_html_e( 'Nothing is deleted. On a live website, take a backup first.', 'autodoor' ); ?></li>
			</ul>
			<p><button class="button button-primary button-hero" id="ad-run"><?php echo esc_html( $done ? __( 'Run again', 'autodoor' ) : __( 'Set up website', 'autodoor' ) ); ?></button></p>
			<p id="ad-status" role="status" style="font-size:14px"></p>
			<progress id="ad-bar" max="100" value="0" style="width:100%;max-width:640px;display:none"></progress>
		</div>
		<script>
		( function () {
			var steps = <?php echo wp_json_encode( $setup->steps() ); ?>, nonce = <?php echo wp_json_encode( wp_create_nonce( 'autodoor_setup' ) ); ?>;
			var btn = document.getElementById( 'ad-run' ), out = document.getElementById( 'ad-status' ), bar = document.getElementById( 'ad-bar' ), i = 0;
			function next() {
				if ( i >= steps.length ) {
					out.innerHTML = <?php echo wp_json_encode( sprintf( '<strong>%s</strong> <a href="%s">%s</a>', esc_html__( 'Done.', 'autodoor' ), esc_url( home_url( '/' ) ), esc_html__( 'View the website', 'autodoor' ) ) ); ?>;
					btn.disabled = false; return;
				}
				var s = steps[ i ], body = new FormData();
				out.textContent = s[2] + '...'; bar.value = 100 * i / steps.length;
				body.append( 'action', 'autodoor_setup' ); body.append( '_ajax_nonce', nonce ); body.append( 'type', s[0] ); body.append( 'key', s[1] );
				fetch( ajaxurl, { method: 'POST', body: body, credentials: 'same-origin' } ).then( function ( r ) { return r.json(); } ).then( function ( r ) {
					if ( ! r.success ) { throw new Error( r.data ); }
					i++; bar.value = 100 * i / steps.length; next();
				} ).catch( function ( err ) {
					out.textContent = <?php echo wp_json_encode( __( 'Stopped: ', 'autodoor' ) ); ?> + ( err.message || 'no reply from the server' ) + <?php echo wp_json_encode( __( ' Press the button to carry on from here.', 'autodoor' ) ); ?>;
					btn.disabled = false;
				} );
			}
			btn.addEventListener( 'click', function () { if ( i >= steps.length ) { i = 0; } btn.disabled = true; bar.style.display = 'block'; next(); } );
		} )();
		</script>
		<?php
	} );
} );
