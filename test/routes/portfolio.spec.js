import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import '#common/configure-site.js';
import { createRouteParams } from '#core/test-helpers/route-params.js';
import { orderRoute } from '#server/routes/order.js';
import { portfolioRoute } from '#server/routes/portfolio.js';

// Якоря групп портфолио и разделов страницы заказа совпадают: с тарифа читабель уходит
// к своим кейсам, из кейсов — обратно к условиям тарифа.
const TARIFF_IDS = ['literary', 'web'];

describe('Маршруты/Портфолио', () => {
	test('Кейсы разложены по тарифам и ведут на условия заказа', async () => {
		const { page } = await portfolioRoute.GET(createRouteParams());
		const markup = page?.pageTemplate ?? '';

		for (const id of TARIFF_IDS) {
			assert.match(markup, new RegExp(`<section class="tariff" id="${id}"`));
			assert.match(markup, new RegExp(`href="/order#${id}"`));
		}
	});

	test('Текущий проект стоит в литературной группе', async () => {
		const { page } = await portfolioRoute.GET(createRouteParams());
		const markup = page?.pageTemplate ?? '';
		const literaryGroup = markup.slice(markup.indexOf('id="literary"'));

		assert.match(literaryGroup, /lidija-seljagina\.efiand\.ru/);
		assert.match(literaryGroup, /raskatov\.efiand\.ru/);
	});

	test('Каждый тариф страницы заказа ссылается на свою группу кейсов', async () => {
		const { page } = await orderRoute.GET(createRouteParams());
		const markup = page?.pageTemplate ?? '';

		for (const id of TARIFF_IDS) {
			assert.match(markup, new RegExp(`<section class="tariff" id="${id}"`));
			assert.match(markup, new RegExp(`href="/portfolio#${id}"`));
		}
	});
});
