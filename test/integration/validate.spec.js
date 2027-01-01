import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { registerMarkupValidationTests, useIntegrationFixture } from '#core/test-helpers/integration-fixture.js';
import { createApp } from '#server/lib/app.js';

const fixture = useIntegrationFixture({ createApp });

describe('Интеграция', () => {
	registerMarkupValidationTests(fixture);

	describe('Страницы', () => {
		test('Главная содержит промо-секцию', async () => {
			const markup = await fixture.getMarkup('/');

			assert.match(markup, /class="promo__image"/);
			assert.match(markup, /cookie-consent\.js/);

			const bannerIndex = markup.indexOf('<div class="cookie-consent"');
			const scriptIndex = markup.indexOf('<script src="/cookie-consent.js', bannerIndex);
			assert.ok(bannerIndex > -1 && scriptIndex > bannerIndex, 'баннер идёт перед скриптом согласия');
		});

		test('Главная резервирует место под плашкой согласия', async () => {
			const markup = await fixture.getMarkup('/');

			// cookie-consent.core.css резервирует высоту через body:has(.cookie-consent) [data-layout]::after
			assert.match(markup, /<div class="layout" data-layout>/);
			assert.match(markup, /<div class="cookie-consent"/);
		});

		test('Страница заказа содержит карточку тарифа', async () => {
			const markup = await fixture.getMarkup('/order');

			assert.match(markup, /class="tariff"/);
			assert.match(markup, /Заказать сайт/);
			assert.match(markup, /Обсудить проект/);
		});

		test('Неизвестный маршрут возвращает страницу 404', async () => {
			const markup = await fixture.getMarkup('/unknown-page');

			assert.match(markup, /Ошибка 404/);
			assert.match(markup, /Страница не найдена/);
		});

		test('Ссылки дополнения на странице 404 держат элемент блока', async () => {
			const markup = await fixture.getMarkup('/unknown-page');

			// Класс даёт ядровый параметр `linkClassName`, и он же единственный адресат правила
			// `.promo__addition-link` в `src/client/css/blocks/promo.css`: без класса якоря
			// возвращают себе подчёркивание, а правило остаётся мёртвым.
			assert.equal(markup.split('class="promo__addition-link"').length - 1, 2);
		});
	});
});
