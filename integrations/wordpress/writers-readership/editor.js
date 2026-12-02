(function (wp) {
    const el = wp.element.createElement;
    function Readership() {
        const post = wp.data.useSelect((select) => select('core/editor').getCurrentPost(), []);
        if (!post || post.status !== 'publish' || post.password || !post.link || post.type === 'attachment') return null;
        const url = new URL(window.writersReadershipCompose);
        url.searchParams.set('writing_title', Array.from(typeof post.title === 'string' ? post.title : post.title?.raw || '').slice(0, 200).join(''));
        url.searchParams.set('writing_url', post.link);
        const button = () => el(wp.components.Button, { href: url.href, variant: 'secondary' }, 'Email my readers');
        return el(wp.element.Fragment, null,
            el(wp.editor.PluginDocumentSettingPanel, { name: 'writers-readership', title: 'Readership' }, button()),
            el(wp.editor.PluginPostPublishPanel, { title: 'Readership', initialOpen: true }, button())
        );
    }
    wp.plugins.registerPlugin('writers-readership', { render: Readership });
})(window.wp);
