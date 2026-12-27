# SSR routing & статическая сборка

Точка входа — `app/server/lib/app.js`: `import '#common/configure-site.js'` → `setSiteConfig({ routes })` → `createRenderPage({ renderLayout })` → `createHostApp({ renderErrorPage, renderPage })`; экспорт `createApp`, `renderPage`. Хоста `app/server/main.js` нет — сервер поднимает core (`site-core-dev` / интеграционные тесты).

## Реестр маршрутов

`app/server/routes/index.js` — карта pathname→route: `/`, `/__/404`, `/__/update`, `/order`, `/portfolio`, `/privacy`, `/sitemap.xml`. Именованных path-параметров в хосте нет (динамических роутов вроде `:slug` не требуется). Каждый роут — `{ async GET(params) { return { page: LayoutData } } }`.

## Генерация статики

- `configure-site.js` задаёт скаляры (`baseHost`, `email`, `projectTitle`, `privacyRevisionDate`, `yandexMetrikaId`, `version`, `cookieConsent`); `routes` докладывается в `app.js`; `setSiteConfig` в core выводит из `routes`/`publicPages` состав `staticPages`/`buildPages` (по умолчанию `prebuildPublicPages: true`).
- `sitemap-xml.js` — `createSitemapXmlRoute` поверх `getSiteConfig().publicPages` (priority 0.8).
- Служебные страницы — `app/__/404` и `app/__/update` (генерируемые, gitignored); nginx: `error_page 404 /__/404/index.html`, `50x → /__/update/index.html`, location `^~ /__` — `internal`, `no-store`.
- `public/**/index.html` отдаются как есть (`try_files $uri/index.html`), `/www` и http → 301 на `https://efiand.ru`.

## Рендер и layout

`createRenderPage` (core) собирает `<head>` (OG/ассеты/прелоады) и вызывает хостовый `renderLayout` (`app/common/templates/layout.js`) — `<div class="layout" data-layout>${pageTemplate}</div>`.

- **`data-layout` — обязательный хук хоста**: на нём держится резерв места под cookie-плашку (`body:has(.cookie-consent:not([hidden])) [data-layout]::after` в `blocks/cookie-consent.core.css`) и scroll-restore в `#core/client/lib/cookie-consent/reserve.js`; без атрибута отступа нет, плашка перекрывает футер.
- `.layout` — scroll-контейнер: `position: fixed; inset: 0; overflow-y: scroll; display: flex; flex-direction: column` (`blocks/layout.css`). Резерв — через высоту `::after` (растёт `scrollHeight`), а не `padding-bottom`, иначе при `border-box` сжимается `clientHeight` и контент подскакивает.
- Каркас внутренних страниц — `renderInnerPage` (`nav` + скрытый `h1._visually-hidden` + контент + `renderSiteFooter`); главная и страницы ошибок — `renderPromo` (тот же `nav`, SVG-аватар).

## Cookie consent / Metrika

- SSR-снаппета Metrika в хосте нет: счётчик поднимает client-бандл (`initSiteClient()` → `initCookieConsent` → `initYandexMetrika`; basic через ~3 с, full после «Принять»). `yandexMetrikaId` в `configure-site.js` — одновременно гейтер баннера.
- Баннер рендерит core (`renderCookieConsent`) + внешний reveal-скрипт `/cookie-consent.js` (генерируется на сборке, gitignored) — из-за CSP `script-src 'self'` инлайн-скрипта быть не должно.
- Задержка показа на `/` согласована с промо-анимацией nav: `showDelayMsByPathname['/'] = 5200`, reduced-motion — `2000` (`blocks/promo.css`, `uncrop-defer`).
- Контрол «Настройки cookies» в футере — `renderCookieConsentSettingsControl` из core (`app/common/templates/site-footer.js`); на `/privacy` — только он.
