<?php
namespace WritersCom\Readership;

defined( 'ABSPATH' ) || exit;

function public_form_url() {
	return 'https://readership.writers.com/c/' . rawurlencode( workspace() ) . '/subscription/form';
}

function signup_form() {
	if ( ! workspace() ) {
		return '';
	}
	$status = isset( $_GET['reader_signup'] ) && is_string( $_GET['reader_signup'] ) ? sanitize_key( $_GET['reader_signup'] ) : '';
	$messages = array(
		'joined'  => 'Thanks for subscribing.',
		'confirm' => 'Check your inbox for a link to confirm your subscription.',
		'email'   => 'Please enter a valid email address.',
		'retry'   => 'We couldn’t complete your signup. Please try again.',
	);
	ob_start();
	?>
	<div class="writer-signup" id="writer-signup">
		<?php if ( isset( $messages[ $status ] ) ) : ?>
			<p role="status"><?php echo esc_html( $messages[ $status ] ); ?>
			<?php if ( 'retry' === $status ) : ?><a href="<?php echo esc_url( public_form_url() ); ?>">Open the signup page</a><?php endif; ?></p>
		<?php endif; ?>
		<?php if ( ! in_array( $status, array( 'joined', 'confirm' ), true ) ) : ?>
			<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
				<input type="hidden" name="action" value="writers_join_readership">
				<input type="hidden" name="page_id" value="<?php echo absint( get_queried_object_id() ); ?>">
				<div hidden aria-hidden="true"><label>Leave empty <input type="text" name="website_check" tabindex="-1" autocomplete="off"></label></div>
				<label class="writer-signup-label">Email address
					<input name="email" type="email" required autocomplete="email" maxlength="254">
				</label>
				<button type="submit" class="wp-element-button">Subscribe</button>
			</form>
		<?php endif; ?>
	</div>
	<?php
	return ob_get_clean();
}

function submit_signup() {
	if ( 'POST' !== $_SERVER['REQUEST_METHOD'] || ! workspace() ) {
		wp_die( 'Signup is unavailable.', '', array( 'response' => 400 ) );
	}
	$page = get_post( absint( $_POST['page_id'] ?? 0 ) );
	$return = $page && is_post_publicly_viewable( $page ) ? get_permalink( $page ) : home_url( '/' );
	$email = isset( $_POST['email'] ) && is_string( $_POST['email'] ) ? trim( wp_unslash( $_POST['email'] ) ) : '';
	$status = 'email';
	if ( ! empty( $_POST['website_check'] ) ) {
		$status = 'joined';
	} elseif ( is_email( $email ) ) {
		$response = wp_remote_post( 'https://readership.writers.com/c/' . rawurlencode( workspace() ) . '/api/public/subscription', array(
			'body'        => array( 'email' => $email ),
			'timeout'     => 12,
			'redirection' => 0,
		) );
		$status = 'retry';
		if ( ! is_wp_error( $response ) && 200 === wp_remote_retrieve_response_code( $response ) ) {
			$body = json_decode( wp_remote_retrieve_body( $response ), true );
			$optin = $body['data']['has_optin'] ?? null;
			if ( is_bool( $optin ) ) {
				$status = $optin ? 'confirm' : 'joined';
			}
		}
	}
	nocache_headers();
	wp_safe_redirect( add_query_arg( 'reader_signup', $status, $return ) . '#writer-signup', 303 );
	exit;
}
add_action( 'admin_post_writers_join_readership', __NAMESPACE__ . '\\submit_signup' );
add_action( 'admin_post_nopriv_writers_join_readership', __NAMESPACE__ . '\\submit_signup' );

add_action( 'init', function () {
	wp_register_script( 'writer-signup-block', plugins_url( 'signup-block.js', __FILE__ ), array( 'wp-blocks', 'wp-element', 'wp-block-editor' ), '1.1.0', true );
	wp_register_style( 'writer-signup', plugins_url( 'signup.css', __FILE__ ), array(), '1.1.0' );
	register_block_type( 'writers/readership-signup', array(
		'api_version' => 3, 'editor_script' => 'writer-signup-block', 'style' => 'writer-signup', 'render_callback' => __NAMESPACE__ . '\\signup_form',
	) );
} );

// Store an actual editable block on the page once when the site is connected.
function install_signup_page() {
	$slug = workspace();
	if ( ! $slug || get_option( 'writers_signup_installed' ) === $slug || ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$page = get_page_by_path( 'readership' );
	$block = '<!-- wp:writers/readership-signup /-->';
	if ( $page && has_block( 'writers/readership-signup', $page ) ) {
		update_option( 'writers_signup_installed', $slug );
		return;
	}
	if ( $page ) {
		$blocks = parse_blocks( $page->post_content );
		foreach ( $blocks as $i => $item ) {
			if ( 'core/paragraph' === $item['blockName'] && preg_match( '~^\s*<p[^>]*>\s*<a\s[^>]*href=["\x27]' . preg_quote( public_form_url(), '~' ) . '/?["\x27][^>]*>[^<]*</a>\s*</p>\s*$~i', $item['innerHTML'] ) ) {
				$blocks[ $i ] = parse_blocks( $block )[0];
				break;
			}
		}
		$content = serialize_blocks( $blocks );
		if ( ! has_block( 'writers/readership-signup', $content ) ) {
			$content .= "\n\n" . $block;
		}
		$id = wp_update_post( wp_slash( array( 'ID' => $page->ID, 'post_content' => $content ) ), true );
	} else {
		$id = wp_insert_post( array( 'post_title' => 'Readership', 'post_name' => 'readership', 'post_type' => 'page', 'post_status' => 'publish',
			'post_content' => '<!-- wp:paragraph --><p>Subscribe to receive my writing by email.</p><!-- /wp:paragraph -->' . "\n\n" . $block ), true );
	}
	if ( $id && ! is_wp_error( $id ) ) {
		update_option( 'writers_signup_installed', $slug );
	}
}
add_action( 'admin_init', __NAMESPACE__ . '\\install_signup_page' );
add_action( 'update_option_writers_readership_workspace', __NAMESPACE__ . '\\install_signup_page' );
add_action( 'add_option_writers_readership_workspace', __NAMESPACE__ . '\\install_signup_page' );
