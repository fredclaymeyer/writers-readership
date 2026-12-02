(function (wp) {
	const el = wp.element.createElement;
	wp.blocks.registerBlockType('writers/readership-signup', {
		apiVersion: 3,
		title: 'Reader signup',
		icon: 'email-alt',
		category: 'widgets',
		supports: { html: false, multiple: false },
		edit: function () {
			return el('div', wp.blockEditor.useBlockProps({ className: 'writer-signup' }),
				el('div', { className: 'writer-signup-preview' },
					el('label', { className: 'writer-signup-label' }, 'Email address', el('input', { type: 'email', disabled: true })),
					el('button', { type: 'button', disabled: true, className: 'wp-element-button' }, 'Subscribe')));
		},
		save: function () { return null; }
	});
})(window.wp);
