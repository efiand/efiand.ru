import { renderInnerPage } from '#common/templates/inner-page.js';
import { getEmailLink } from '#core/common/lib/get-email-link.js';

const emailLink = getEmailLink({ subject: 'Обсуждение проекта' });
const heading = 'Заказать сайт';
const template = /* html */ `
	<section class="order">
		<h2 class="order__title">Веб-разработка и инжиниринг</h2>
		<ul class="order__features">
			<li>Сайты для авторов, издательств и сложных портфолио</li>
			<li>Премиальная типографика: вертикальный ритм, веб-шрифты, расстановка переносов</li>
			<li>Удобные админки и интеграции любой сложности</li>
			<li>Сеньорный фронтенд: архитектура, оптимизация, UI/UX</li>
		</ul>
		<strong>Стоимость обсуждается индивидуально</strong>
		<a class="order__button button" href="${emailLink}">Обсудить проект</a>
	</section>
`;

const orderRoute = {
	/** @type {RouteMethod} */
	async GET() {
		return {
			page: {
				heading,
				pageTemplate: renderInnerPage({ heading, pathname: '/order', template }),
			},
		};
	},
};

export { orderRoute };
