# efiand.ru — Overview

Статический MPA-портфолио веб-разработчика на shared-фреймворке **site-core**. SSR рендерит HTML в `public/` при сборке, на проде — чистая nginx-статика (без Node-runtime). Client-бандл минимальный: CSS + инициализация сайта (cookie consent, Metrika, service worker).

## Source map

- `app/common/` — скаляры сайта и `version` (`configure-site.js`), шаблоны (`templates/`: `layout`, `promo`, `inner-page`, `nav`, `site-footer`, `error-page`).
- `app/server/` — `lib/app.js` (тонкая фабрика: `setSiteConfig({ routes })` → `createRenderPage` → `createHostApp`), `routes/` (обработчики + `index.js` с реестром pathname→route).
- `src/client/` — CSS (`css/main.css` агрегирует `css/blocks/*.css` и `css/common/*.css`), `entries/main.js` (единственный вход: `import '#common/configure-site.js'`).
- `public/` — **сгенерированные** артефакты (`bundles/*`, `**/index.html`, `sitemap.xml`, `sw.js`, `cookie-consent.js`) + живая статика (шрифты, сертификаты, иконки).
- `app/__/` — сгенерированные служебные страницы (`/__/404`, `/__/update`), gitignored.
- `tools/prod/` — nginx-конфиги прода; `test/` — зеркалит `app/`.

## Project-wide invariants

- ESM (`"type":"module"`), свой фреймворк отсутствует — вся механика через site-core; хост держит только доменные данные и шаблоны.
- Импорты — только через алиасы `#common`/`#server`/`#client`/`#core`, объявленные синхронно в трёх местах — см. `mem:conventions`.
- Версия пина site-core обязана совпадать в `package.json` и рефах reusable-workflow в `.github/workflows/ci.yml`; актуальную версию читать из `package.json` — см. `mem:tech_stack`.
- `public/**` — артефакты: руками не править, источник живёт в `app/` и `src/`.

## Где копать

- Роутинг, пайплайн рендера, раздача статики, механика cookie-плашки — `mem:routes`.
- Доменное содержимое страниц (тарифы, портфолио, политика) — `mem:content`.
- Языки, пины, бандлеры, CI/deploy, нюанс про `/sw.js` — `mem:tech_stack`.
- Стиль кода, алиасы, BEM, `.core.css`-симлинки, bumps `version.*`, NBSP — `mem:conventions`.
- Команды dev/build/test + Windows-нюансы — `mem:suggested_commands`.
- Что запускать по завершении задачи — `mem:task_completion`.
