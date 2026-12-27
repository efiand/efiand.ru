# efiand.ru

Статический MPA-портфолио. Shared-код — [`site-core`](../node_modules/site-core) (`#core/*`). Shared-конвенции — junction [`agents/site-core/`](site-core/) (`code-style.md`, `workflow.md`, `communication.md`, …); **не дублируй** их в хосте.

## Структура

- `app/common/` — константы, шаблоны (`promo`, `nav`, `order`, …)
- `app/server/` — роуты, `app.js` (`createApp`, `renderPage` через `createRenderPage`)
- `src/client/` — CSS (BEM в `css/blocks/`), `entries/main.js` (`configure-site` + Metrika)
- `public/` — статика после `npm run build` (`bundles/main.js`, `bundles/main.css`; rolldown)

## configure-site

Side-effect init — [`../app/common/configure-site.js`](../app/common/configure-site.js) (скаляры, `version`) + [`../app/server/lib/app.js`](../app/server/lib/app.js) (`setSiteConfig({ routes })`) и `../src/client/entries/main.js`. `host`/`port` — `getSiteConfig()`; порт dev — `DEV_PORT`, prod/systemd — `PORT`.

## site-core

- Зависимость: `"site-core": "github:efiand/site-core#<tag>"` (локально — `file:../site-core` при разработке core)
- Импорты shared: `#core/common/*`, `#core/server/*`, `#core/client/*`, `#core/test-helpers/*`
- `postinstall`: `site-core-postinstall` — junction `agents/site-core`, `.editorconfig`, `.vscode/*`, шрифты, pre-commit; `.gitignore` — по [`gitignore.host.example`](../node_modules/site-core/config/gitignore.host.example)
- Prod assets: `buildAssetQuery(getSiteConfig().version.CSS|JS)` → `?v=N&core=X.Y.Z`
- CLI: `site-core-dev`, `site-core-lint`, `site-core-run` (rolldown, postcss…); тесты — `--import site-core/tools/register-vendors.js`

## Dev

`npm run dev` / `npm run preview` — `site-core-dev`. SSE reload, importmap `#core/` → `/core/`.

## Тесты

`npm test` — см. [`agents/site-core/testing.md`](site-core/testing.md) (§ Хосты). Project-specific — [`testing.md`](testing.md): integration (промо, `/order`), privacy/mailto.

## Деплой

Reusable workflows site-core — pin в [`../.github/workflows/ci.yml`](../.github/workflows/ci.yml). Deploy **по умолчанию**; opt-out — **`[no-deploy]`**, **`[WIP]`**; skip CI — **`[skip`**. Подробнее — [`agents/site-core/workflow.md`](site-core/workflow.md).

Thin caller CI — [`../.github/workflows/ci.yml`](../.github/workflows/ci.yml) по образцу [`ci.host.example.yml`](../node_modules/site-core/config/ci.host.example.yml).

## Прод (nginx)

`tools/prod/main.conf`, `tools/prod/www.conf` — в git **хоста**; эталон — `config/nginx.host.example.conf` в site-core. Ключевое: `location = /sw.js` с `expires -1` (иначе `max-age` из общего JS-location задерживает новый service worker) и явный повтор заголовков безопасности внутри `location ^~ /__` (один `add_header` в location отменяет наследование уровня `server`). Деплой nginx **не** перезапускает — после правки вручную `nginx -t && nginx -s reload`, проверка `curl -I https://efiand.ru/sw.js`.
