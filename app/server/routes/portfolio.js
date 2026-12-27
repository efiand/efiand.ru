import { renderInnerPage } from '#common/templates/inner-page.js';

const PROJECTS = [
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
	{
		description: 'Премиальный интернет-сборник.',
		url: 'raskatov.efiand.ru',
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
							<p class="portfolio__card portfolio__card--note">Работы, выполненные под NDA, здесь не показаны.</p>
							<ul class="portfolio__list">${PROJECTS.map(renderProject).join('')}</ul>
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
		<li class="portfolio__card">
			<div class="portfolio__image">
				<img src="${iconSrc}" width="20" height="20" alt="Логотип проекта «${url}»">
			</div>
			<a class="portfolio__link" href="${href}" target="_blank">${url}</a>
			<p class="portfolio__description">${description}</p>
		</li>
	`;
}

export { portfolioRoute };
