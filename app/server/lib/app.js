import '#common/configure-site.js';
import { renderErrorPage } from '#common/templates/error-page.js';
import { renderLayout } from '#common/templates/layout.js';
import { setSiteConfig } from '#core/common/lib/site-config.js';
import { createRenderPage } from '#core/common/templates/page.js';
import { createHostApp } from '#core/server/lib/create-host-app.js';
import { routes } from '#server/routes/index.js';

setSiteConfig({ routes });

const renderPage = createRenderPage({
	renderLayout,
});

const { createApp } = createHostApp({
	renderErrorPage,
	renderPage,
});

export { createApp, renderPage };
