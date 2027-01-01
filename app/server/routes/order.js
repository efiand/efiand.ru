import { renderInnerPage } from '#common/templates/inner-page.js';
import { getEmailLink } from '#core/common/lib/get-email-link.js';

const heading = 'Заказать сайт';

const ORDER_TEMPLATE = /* html */ `
	<section class="tariff" id="web">
		<h2 class="tariff__title">Сайты на заказ</h2>
		<p>
			Разработка сайтов любой сложности и ниши: frontend, архитектура, админки и интеграции, UI/UX сеньорного уровня.
		</p>
		<ul class="tariff__features">
			<li>Сайты для авторов, издательств и сложных портфолио</li>
			<li>Удобные админки и интеграции любой сложности</li>
			<li>Сеньорный фронтенд: архитектура, оптимизация, UI/UX</li>
		</ul>
		<p>Стоимость обсуждается индивидуально.</p>

		<h3 class="tariff__subtitle">Кейсы</h3>
		<p>
			Примеры сайтов на заказ — в <a href="/portfolio#web">портфолио</a>.
		</p>

		<a class="tariff__button button" href="${getEmailLink({ subject: 'Обсуждение сайта на заказ' })}">Обсудить проект</a>
	</section>

	<section class="tariff" id="literary">
		<h2 class="tariff__title">Литературный сайт или сборник</h2>
		<p>
			Standalone-сайт под рукописью на *.efiand.ru; собственный домен — по доп. заказу.
		</p>

		<h3 class="tariff__subtitle">Что вы получаете</h3>
		<ul class="tariff__features">
			<li>Ручная вёрстка в эстетике классической советской и постсоветской печати</li>
			<li>Типографика: вертикальный ритм, веб-шрифты, ручная расстановка мягких переносов</li>
			<li>Режимы чтения: Книга и Рукопись</li>
			<li>PWA: офлайн-чтение посещённых страниц</li>
			<li>SEO-механика: семантика заголовков, слаговые URL, карта сайта</li>
		</ul>

		<h3 class="tariff__subtitle">Правовой режим</h3>
		<p>
			Автор текста остаётся автором: права не отчуждаются, атрибуция прозрачная. Это цифровая публикация, а не книжное издание — без ISBN и издательских регалий.
		</p>

		<h3 class="tariff__subtitle">Роль efiand</h3>
		<p>
			Вёрстка, фронтенд-разработка, дизайн, SEO-механика. Без отбора по литературному вкусу и редактуры-оценки; корректура пунктуации — в полном объёме.
		</p>

		<h3 class="tariff__subtitle">Стоимость</h3>
		<p>
			Для рукописи, прошедшей отбор через факт заказа и прозрачность атрибуции, вёрстка и публикация — бесплатно: дело для души, с размещением в <a href="/portfolio#literary">портфолио</a> и копирайтом на разработчика. Платные опции — собственный домен, расширенная SEO-работа, интеграции — по договорённости, через самозанятость.
		</p>

		<h3 class="tariff__subtitle">Таймлайн</h3>
		<p>
			Один-два проекта одновременно. Срок на standalone-сайт уровня сборника оценивается по факту рукописи: объём, формат, число режимов.
		</p>

		<h3 class="tariff__subtitle">Кейсы</h3>
		<p>
			Примеры литературных сайтов — в <a href="/portfolio#literary">портфолио</a>.
		</p>

		<a class="tariff__button button" href="${getEmailLink({ subject: 'Обсуждение литературного сайта' })}">Обсудить проект</a>
	</section>
`;

const orderRoute = {
	/** @type {RouteMethod} */
	async GET() {
		return {
			page: {
				heading,
				pageTemplate: renderInnerPage({ heading, pathname: '/order', template: ORDER_TEMPLATE }),
			},
		};
	},
};

export { orderRoute };
