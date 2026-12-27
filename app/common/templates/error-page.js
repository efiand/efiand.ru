import { renderPromo } from '#common/templates/promo.js';
import { getSiteConfig } from '#core/common/lib/site-config.js';
import { renderMailtoContactWithPrivacy } from '#core/common/templates/mailto-privacy.js';

/** @type {(statusCode: number, message: string) => string} */
function renderErrorPage(statusCode, message) {
	const { baseHost } = getSiteConfig();
	const errorTitle = `Ошибка ${statusCode}`;

	return renderPromo(
		`${errorTitle}. ${message}`,
		renderMailtoContactWithPrivacy({ subject: `${errorTitle} на сайте ${baseHost}` }),
	);
}

export { renderErrorPage };
