import { renderInnerPage } from '#common/templates/inner-page.js';

// Кейсы разложены по тарифам страницы заказа, карточка группы — общий БЭМ-блок `tariff`:
// `id` совпадает с якорем раздела `/order#web` и `/order#literary`, поэтому ссылка с тарифа
// ведёт сразу к своим примерам, а группа порта — обратно к условиям.
const TARIFFS = [
	{
		description: 'Сайты любой сложности и ниши: frontend, архитектура, админки и интеграции.',
		heading: 'Сайты на заказ',
		id: 'web',
		projects: [
			{
				description: 'Стартап-проект кулинарного блогера.',
				url: 'aromachef.ru',
			},
			{
				description:
					'Конструктор кулинарной книги с возможностью добавления и редактирования рецептов. Визуальный редактор, категории, разделы.',
				url: 'cookbook.efiand.ru',
			},
			{
				description: 'Карточный пасьянс «Колодец».',
				url: 'well.efiand.ru',
			},
		],
	},
	{
		description: 'Сборники прозы и стихов: ручная вёрстка, режимы чтения, PWA и SEO-механика.',
		heading: 'Литературный сайт или сборник',
		id: 'literary',
		projects: [
			{
				description: 'Премиальный интернет-сборник.',
				url: 'raskatov.efiand.ru',
			},
			{
				description: 'Двадцать книг прозы и стихов: издания Книга и Рукопись.',
				url: 'lidija-seljagina.efiand.ru',
			},
		],
	},
];

const heading = 'Портфолио';

const portfolioRoute = {
	/** @type {RouteMethod} */
	async GET() {
		return {
			page: {
				heading,
				pageTemplate: renderInnerPage({
					heading,
					pathname: '/portfolio',
					template: /* html */ `
						<div class="portfolio">
							<p class="portfolio__note">Работы, выполненные под NDA, здесь не показаны.</p>
							${TARIFFS.map(renderTariff).join('')}
							<a class="portfolio__button button" href="https://career.habr.com/efiand" target="_blank" rel="noopener noreferrer">
								Резюме
							</a>
						</div>
					`,
				}),
			},
		};
	},
};

/** @type {(project: { description: string; url: string }) => string} */
function renderProject({ description, url }) {
	const href = `https://${url}`;
	// Копия фавикона проекта: прод-CSP разрешает img-src только 'self' (tools/prod/main.conf).
	const iconSrc = `/images/${url.split('.')[0]}.svg`;

	return /* html */ `
		<li class="works__item">
			<img src="${iconSrc}" width="30" height="30" alt="Логотип проекта «${url}»">
			<a class="works__link" href="${href}" target="_blank">${url}</a>
			<p class="works__description _small">${description}</p>
		</li>
	`;
}

/** @type {(tariff: { description: string, heading: string, id: string, projects: { description: string; url: string }[] }) => string} */
function renderTariff({ description, heading: tariffHeading, id, projects }) {
	return /* html */ `
		<section class="tariff" id="${id}">
			<h2 class="tariff__title">${tariffHeading}</h2>
			<p class="tariff__description">${description}</p>
			<ul class="works">${projects.map(renderProject).join('')}</ul>
			<p class="tariff__description">
				<a href="/order#${id}">Условия тарифа и обсуждение заказа</a>
			</p>
		</section>
	`;
}

export { portfolioRoute };
