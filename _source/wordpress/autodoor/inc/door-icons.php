<?php
/**
 * Door drawings. All six share one view: straight on, same frame, same floor.
 * Blue is glass, navy is the frame, red shows what moves and which way.
 *
 * @package autodoor
 */

defined( 'ABSPATH' ) || exit;

function autodoor_door_icon( $key ) {
	$glass = static function ( $x, $w, $class = 'di-fix' ) {
		return sprintf( '<rect class="%s" x="%d" y="28" width="%d" height="82"/>', $class, $x, $w );
	};
	$arrow = static function ( $from, $to, $y = 69 ) {
		$d = $to > $from ? -6 : 6;
		return sprintf( '<path class="di-go" d="M%1$d %3$dH%2$dm%4$d-6 %5$d 6 %4$d 6"/>', $from, $to, $y, $d, -$d );
	};
	$head  = '<rect class="di-head" x="12" y="12" width="136" height="16" rx="2"/><rect class="di-eye" x="71" y="18" width="18" height="4" rx="2"/>';
	$posts = '<path class="di-line" d="M14 28v82M146 28v82"/>';
	$art   = array(
		'double'     => $glass( 14, 30 ) . $glass( 116, 30 ) . '<g class="di-l">' . $glass( 26, 34, 'di-pane' ) . $arrow( 52, 34 ) . '</g><g class="di-r">' . $glass( 100, 34, 'di-pane' ) . $arrow( 108, 126 ) . '</g>' . $posts . $head,
		'single'     => $glass( 14, 62 ) . '<g class="di-l">' . $glass( 38, 58, 'di-pane' ) . $arrow( 82, 52 ) . '</g>' . $posts . $head,
		'telescopic' => $glass( 14, 40 ) . '<g class="di-l di-slow">' . $glass( 30, 40, 'di-pane' ) . $arrow( 60, 42, 56 ) . '</g><g class="di-l">' . $glass( 58, 40, 'di-pane' ) . $arrow( 90, 66, 82 ) . '</g>' . $posts . $head,
		'swing'      => $glass( 14, 34 ) . $glass( 112, 34 ) . '<g class="di-turn"><path class="di-pane" d="M48 28 84 38v62l-36 10z"/><path class="di-line" d="M77 64v12"/></g><path class="di-go" d="M108 104c-2-10-7-17-15-22m1 9-2-10 10-1"/><path class="di-line" d="M48 28v82M112 28v82"/>' . $posts . $head,
		'revolving'  => '<path class="di-fix" d="M30 28h100v82H30z"/><g class="di-spin"><path class="di-pane" d="M80 28H48v82h32zM80 28h22v82H80z"/></g><path class="di-line" d="M30 28v82M130 28v82M42 28v82M118 28v82M80 28v82"/><path class="di-go" d="M54 92c7 9 45 9 52 0m-10 0 10-1 1 10"/><path class="di-head" d="M22 12h116a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H22a2 2 0 0 1-2-2V14a2 2 0 0 1 2-2z"/><rect class="di-eye" x="71" y="18" width="18" height="4" rx="2"/>',
		'existing'   => '<path class="di-line" d="M42 28v82M118 28v82"/><rect class="di-wood" x="48" y="30" width="64" height="80"/><path class="di-panel" d="M56 38h20v26H56zM84 38h20v26H84zM56 74h20v28H56zM84 74h20v28H84z"/><circle class="di-knob" cx="105" cy="69" r="3.4"/><path class="di-line" d="M14 28v82M146 28v82"/><rect class="di-head" x="12" y="12" width="136" height="16" rx="2"/>',
	);
	return isset( $art[ $key ] ) ? '<svg class="di" viewBox="0 0 160 120" aria-hidden="true" focusable="false">' . $art[ $key ] . '<path class="di-line" d="M4 111h152"/></svg>' : '';
}

function autodoor_phone_icon() {
	return '<svg class="pi" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path fill="currentColor" d="M231.88 175.08A56.26 56.26 0 0 1 176 224C96.6 224 32 159.4 32 80a56.26 56.26 0 0 1 48.92-55.88 16 16 0 0 1 16.62 9.52l21.12 47.15v.12A16 16 0 0 1 117.39 96c-.18.27-.37.52-.57.77L96 121.45c7.49 15.22 23.41 31 38.83 38.51l24.34-20.71a8.12 8.12 0 0 1 .75-.56 16 16 0 0 1 15.17-1.4l.13.06 47.11 21.11a16 16 0 0 1 9.55 16.62Z"/></svg>';
}
