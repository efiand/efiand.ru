import { renderPromo } from '#common/templates/promo.js';
import { getSiteConfig } from '#core/common/lib/site-config.js';
import { renderMailtoContactWithPrivacy } from '#core/common/templates/mailto-privacy.js';
import { prepareText } from '#core/server/lib/prepare-text.js';

/** @type {(statusCode: number, message: string) => string} */
function renderErrorPage(statusCode, message) {
	const { baseHost } = getSiteConfig();
	const errorTitle = `Ошибка ${statusCode}`;

	// Ссылки фрагмента получают классом свой элемент блока `promo`: блок красит их по
	// имени элемента, а не тегом внутри себя (тот же случай — `.promo__addition-link` в
	// `src/client/css/blocks/promo.css`).
	// Фрагмент согласия ядро отдаёт готовой строкой, а её литерал типограф не проходит:
	// текст прогоняется через `prepareText` на выходе, иначе сгенерированная страница
	// нарушает `check-typography` (неразрывный пробел после «вы»).
	return renderPromo(
		`${errorTitle}. ${message}`,
		prepareText(
			renderMailtoContactWithPrivacy({
				linkClassName: 'promo__addition-link',
				subject: `${errorTitle} на сайте ${baseHost}`,
			}),
		),
	);
}

export { renderErrorPage };
