# Conventions (host-level)

Стиль/формат наследуются из site-core (`biome.core.json`); правила — в `AGENTS.md` (роутер) и junction `agents/site-core` (см. `mem:tech_stack`), в хосте они не дублируются. Ниже — специфика хоста (`agents/project.md`, `agents/privacy.md`, `agents/testing.md`).

## Import-map алиасы

Алиасы `#common/*`→`app/common`, `#server/*`→`app/server`, `#client/*`→`src/client`, `#core/*`→site-core. Объявлены синхронно в ТРЁХ местах — при добавлении нового префикса править все три:

1. `package.json` → `imports`
2. `tsconfig.json` → `compilerOptions.paths`
3. `rolldown.config.js` → `resolve.alias` (для client-бандла достаточно `#common`/`#core`)
   Внутри хоста импорты — только через алиасы, относительные `../../` в `app/`/`src/` не использовать.

## Код

- `.js`, ESM, именованные экспорты блоком в конце файла: `export { a, b };`, имена по алфавиту.
- Типизация через JSDoc (`/** @type {RouteMethod} */`, `@type {(data: LayoutData) => string}`), не TS-файлы; доменные типы — в `types/` core, хост их расширяет при необходимости.
- HTML-шаблоны — template literals с комментарием `/* html */` перед строкой; общий каркас страницы — хостовый `renderLayout`, содержимое страницы — поле `pageTemplate` в `LayoutData`.
- Роуты — объекты `{ async GET(params) { return { page: LayoutData } } }`; контент инлайн в модуле роута (`TARIFFS`, `template`), реестр — `routes/index.js` (порядок ключей — по алфавиту pathname).
- Форматирование: табы, двойные кавычки, print-width из core-конфига.

## CSS

- Блоки BEM — `src/client/css/blocks/*.css`, агрегируются `src/client/css/main.css` (import'ы по алфавиту, группы `common/` → `blocks/`).
- Файлы `*.core.css` и `*.generated.css` — симлинки/генерация postinstall (`site-core-postinstall`), в gitignore; не редактировать руками и не создавать их заново: `blocks/cookie-consent.core.css`, `common/global.core.css`, `common/fonts.generated.css`.
- Design tokens (`--color-*`, `--font-basic`, `--shadow*`, `--transition`) задаёт хост на `html` в `common/global.css`; core-стили только потребляют `var(...)`.
- **Bump `version.CSS`** (`app/common/configure-site.js`) при любой правке под `src/client/css/**` — иначе браузер держит старый бандл (`?v=N&core=X.Y.Z`); `version.JS` — независимое поле, поднимать при изменении JS-бандла/внешних скриптов. Размаркующая правка SSR-шаблона (без CSS/JS) bump не требует. Проверка машинная: `test/project/asset-version.spec.js` (`registerAssetVersionTests` из ядра) сравнивает `version` рабочего дерева с HEAD и ругается на инкремент без причины, на завышенный инкремент (больше одного за правку) и на ключ без связанных путей; отсутствие инкремента находкой не считается — за него отвечает конвенция выше, а не гейт.
- Осторожно с невидимыми символами: в русском тексте намеренные NBSP (U+00A0); whole-file перезапись файла молча их теряет — править точечно по границам тегов/атрибутов.

## Тесты

`test/` зеркалит `app/`: `routes/`, `integration/`, `server/`. Интеграция идёт через `useIntegrationFixture({ createApp })` — заодно гоняет BEM/html-validate/OG по всем build-страницам (`registerMarkupValidationTests`), поэтому любая правка разметки попадает под валидатор. Общие хелперы — из `#core/test-helpers/*` (`createRouteParams`, `registerPrivacyRouteTests`), свои дубли не разводить.
