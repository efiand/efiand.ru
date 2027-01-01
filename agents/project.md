# efiand.ru

Статический MPA-портфолио. Shared-код — [`site-core`](../node_modules/site-core) (`#core/*`). Shared-конвенции — junction [`agents/site-core/`](site-core/) (`code-style.md`, `workflow.md`, `communication.md`, …); **не дублируй** их в хосте.

## Структура

- `app/common/` — константы, шаблоны (`promo`, `nav`, `order`, …)
- `app/server/` — роуты, `app.js` (`createApp`, `renderPage` через `createRenderPage`)
- `src/client/` — CSS (BEM в `css/blocks/`), `entries/main.js` (`configure-site` + Metrika)
- `public/` — статика после `npm run build` (`bundles/main.js`, `bundles/main.css`; rolldown)

## Тарифы и кейсы

`/order` держит по карточке на тариф (`id="web"`, `id="literary"`), `/portfolio` — карточку кейсов с теми же `id`; обе страницы оформляют их общим абстрактным БЭМ-блоком `tariff` (`src/client/css/blocks/tariff.css`). Список работ портфолио — отдельный БЭМ-блок `works` (`src/client/css/blocks/works.css`) внутри карточки: корень-`ul` — одноколоночный грид только с `gap`, без паддингов и теней у айтемов; `works__item` — грид `30px 1fr`, в первой колонке иконка `img` 30×30 (класса-обёртки нет, `width`/`height` в разметке), `works__link` с `overflow-wrap: anywhere`, `works__description _small` — `grid-column: 2`, то есть левым краем к ссылке. Плашка про NDA — просто центрированный текст элемента `portfolio__note`. Ссылка тарифа ведёт к своим примерам (`/portfolio#<id>`), группа кейсов — обратно к условиям (`/order#<id>`). Иконка проекта в `public/images/<первая-часть-домена>.svg` обязательна: прод-CSP разрешает `img-src 'self'`.

## configure-site

Side-effect init — [`../app/common/configure-site.js`](../app/common/configure-site.js) (скаляры, `version`) + [`../app/server/lib/app.js`](../app/server/lib/app.js) (`setSiteConfig({ routes })`) и `../src/client/entries/main.js`. `host`/`port` — `getSiteConfig()`; порт dev — `DEV_PORT`, prod/systemd — `PORT`.

## site-core

- Зависимость: `"site-core": "github:efiand/site-core#<tag>"` (локально — `file:../site-core` при разработке core)
- Импорты shared: `#core/common/*`, `#core/server/*`, `#core/client/*`, `#core/test-helpers/*`
- `postinstall`: `site-core-postinstall` — junction `agents/site-core`, `.editorconfig`, `.vscode/*`, шрифты, pre-commit; `.gitignore` — по [`gitignore.host.example`](../node_modules/site-core/config/gitignore.host.example)
- Prod assets: `buildAssetQuery(getSiteConfig().version.CSS|JS)` → `?v=N&core=X.Y.Z`; счётчики судит ядро — `test/project/asset-version.spec.js` (`registerAssetVersionTests`), основание двинуть — правка файлов ключа в рабочем дереве против HEAD или пин `site-core`
- Готовый текст ядра (`renderMailtoContactWithPrivacy`) проходит `prepareText` (#core/server/lib/…): его литерал типограф не правит, а `check-typography` сканирует и сгенерированный `app/__`
- **Стражи конвенций** — фабриками ядра: `test/project/naming.spec.js` — `registerNamingTests()` (глагольный список ядра покрывает дерево, `verbs` не дополняется: добавлять его нужно под новый смысл действия, а не под новую формулировку), `test/styles/structure.spec.js` — `registerCssStructureTests({ rules: ['media-last', 'media-plain', 'media-unique', 'own-block', 'own-element'] })`. Разметка, ожидающая подстановки, держит суффикс `Template` (`settingsControlTemplate` в `site-footer.js`), а литерал, не зависящий от аргументов, — UPPER_SNAKE-константой в модульном блоке (`ORDER_TEMPLATE` в роуте заявки, иначе его не пропустит `check-const-order`). `own-element` включён: ссылка ядрового `renderMailtoContactWithPrivacy` держит элемент блока — класс даёт ядровый параметр `linkClassName` (`promo__addition-link` в `css/blocks/promo.css`), поэтому блоку не нужно знать тег чужой разметки
- CLI: `site-core-dev`, `site-core-lint`, `site-core-run` (rolldown, postcss…); тесты — `--import site-core/tools/register-vendors.js`

## Dev

`npm run dev` / `npm run preview` — `site-core-dev`. SSE reload, importmap `#core/` → `/core/`.

## Тесты

`npm test` — см. [`agents/site-core/testing.md`](site-core/testing.md) (§ Хосты). Project-specific — [`testing.md`](testing.md): integration (промо, `/order`), тарифы и кейсы, privacy/mailto.

## Деплой

Reusable workflows site-core — pin в [`../.github/workflows/ci.yml`](../.github/workflows/ci.yml). Deploy **по умолчанию**; opt-out — **`[no-deploy]`**, **`[WIP]`**; skip CI — **`[skip`**. Подробнее — [`agents/site-core/workflow.md`](site-core/workflow.md).

## Прод (nginx)

`tools/prod/main.conf`, `tools/prod/www.conf` — в git **хоста**; эталон — `config/nginx.host.example.conf` в site-core. Ключевое: `location = /sw.js` с `expires -1` (иначе `max-age` из общего JS-location задерживает новый service worker) и явный повтор заголовков безопасности внутри `location ^~ /__` (один `add_header` в location отменяет наследование уровня `server`). Деплой nginx **не** перезапускает — после правки вручную `nginx -t && nginx -s reload`, проверка `curl -I https://efiand.ru/sw.js`.
