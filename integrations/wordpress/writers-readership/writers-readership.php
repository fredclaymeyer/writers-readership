<?php
/**
 * Plugin Name: Writers.com Readership
 * Description: Start a newsletter draft from a published piece of writing.
 * Version: 1.1.0
 */
namespace WritersCom\Readership;

defined( 'ABSPATH' ) || exit;

function workspace() {
	return get_option( 'writers_readership_workspace', '' );
}

function letter_url( $post ) {
	if ( ! $post instanceof \WP_Post || ! workspace() || 'attachment' === $post->post_type ||
		! is_post_publicly_viewable( $post ) || '' !== $post->post_password ||
		! current_user_can( 'edit_post', $post->ID ) ||
		! current_user_can( get_post_type_object( $post->post_type )->cap->publish_posts ) ) {
		return '';
	}
	$title = html_entity_decode( wp_strip_all_tags( get_the_title( $post ) ), ENT_QUOTES | ENT_HTML5, 'UTF-8' );
	return 'https://readership.writers.com/c/' . rawurlencode( workspace() ) . '/admin/campaigns/new?' .
		http_build_query( array( 'writing_title' => wp_html_excerpt( $title, 200 ), 'writing_url' => get_permalink( $post ) ), '', '&', PHP_QUERY_RFC3986 );
}

add_action( 'admin_init', function () {
	register_setting( 'general', 'writers_readership_workspace', array( 'sanitize_callback' => 'sanitize_title' ) );
	add_settings_field( 'writers_readership_workspace', 'Readership workspace', function () {
		printf( '<input id="writers_readership_workspace" type="text" class="regular-text" name="writers_readership_workspace" value="%s"><p class="description">The name after /c/ in your Writers.com Readership address.</p>', esc_attr( workspace() ) );
	}, 'general', 'default', array( 'label_for' => 'writers_readership_workspace' ) );
} );

add_action( 'admin_bar_menu', function ( $bar ) {
	if ( is_admin() || ! is_singular() ) {
		return;
	}
	$url = letter_url( get_queried_object() );
	if ( $url ) {
		$bar->add_node( array( 'id' => 'writers-email-readers', 'title' => 'Email my readers', 'href' => $url ) );
	}
}, 90 );

function row_action( $actions, $post ) {
	$url = letter_url( $post );
	if ( $url ) {
		$actions['writers_email_readers'] = '<a href="' . esc_url( $url ) . '">Email my readers</a>';
	}
	return $actions;
}
add_filter( 'post_row_actions', __NAMESPACE__ . '\\row_action', 10, 2 );
add_filter( 'page_row_actions', __NAMESPACE__ . '\\row_action', 10, 2 );

add_action( 'enqueue_block_editor_assets', function () {
	$screen = get_current_screen();
	if ( ! workspace() || ! $screen || 'post' !== $screen->base || ! current_user_can( get_post_type_object( $screen->post_type )->cap->publish_posts ) ) {
		return;
	}
	wp_enqueue_script( 'writers-readership-editor', plugins_url( 'editor.js', __FILE__ ), array( 'wp-plugins', 'wp-editor', 'wp-element', 'wp-data', 'wp-components' ), '1.0.0', true );
	wp_add_inline_script( 'writers-readership-editor', 'window.writersReadershipCompose = ' . wp_json_encode( 'https://readership.writers.com/c/' . rawurlencode( workspace() ) . '/admin/campaigns/new' ) . ';', 'before' );
} );

require_once __DIR__ . '/signup.php';
