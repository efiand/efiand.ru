import { initSiteClient } from '#core/client/lib/init-site-client.js';
import { setSiteConfig } from '#core/common/lib/site-config.js';

setSiteConfig({
	baseHost: 'efiand.ru',
	cookieConsent: {
		// promo: nav move-back 4s + 1.2s; reduced motion — только uncrop-defer 2s
		showDelayMsByPathname: {
			'/': 5200,
		},
		showDelayMsReducedMotionByPathname: {
			'/': 2000,
		},
	},
	email: 'efiand@ya.ru',
	privacyRevisionDate: '2026-07-06',
	projectDescription: 'Сайт веб-разработчика: услуги по созданию сайтов недорого.',
	projectTitle: 'efiand',
	version: {
		CSS: 13,
		JS: 3,
	},
	yandexMetrikaId: 102299682,
});

initSiteClient();
