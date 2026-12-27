# Tech stack

- **Runtime:** Node.js, чистый ESM (`"type":"module"`). TypeScript только для типов (`types/*.d.ts` из core + JSDoc-аннотации в `.js`), транспиляции нет.
- **Framework:** своего нет — всё над shared-зависимостью `site-core`.
- **Dependency pin:** `"site-core": "github:efiand/site-core#<ver>"` в `package.json` (при локальной разработке core — `file:../site-core`).
  - INVARIANT: версия пина в `package.json` и рефы reusable-workflow в `.github/workflows/ci.yml` (`host-ci.yml@X.Y.Z`, `deploy-static-releases.yml@X.Y.Z`) должны совпадать. При апдейте — менять оба.
  - Актуальную версию читать из `package.json`, не из этой памяти и не из `node_modules` (может расходиться до `npm i`).
- **Агентские правила:** с site-core 1.10.0 — `AGENTS.md` (тонкий роутер, в git) + `agents/` хоста (`project.md`, `privacy.md`, `testing.md`) и junction `agents/site-core` → `node_modules/site-core/agents/` (создаёт `site-core-postinstall`, в gitignore).
- **Bundler (client):** rolldown — `rolldown.config.js`, вход `src/client/entries/main.js` → `public/bundles/main.js` (ESM, minify). Алиасы `#common`/`#core` заданы отдельно и здесь.
- **CSS build:** PostCSS — `postcss.config.js` реэкспортирует `site-core/config/postcss.base.js`; исходник `src/client/css/main.css` → `public/bundles/main.css`.
- **Lint/format:** Biome — `biome.json` наследует `site-core/config/biome.core.json` (в хосте настроек стиля почти нет); `tsconfig.json` наследует `tsconfig.base.json` + `tsconfig.host.json`.
- **Tests:** встроенный `node --test` (изоляция на уровне процессов), запуск через обёртку site-core.
- **CI/Deploy:** GitHub Actions, push в `main`; сборка и деплой — reusable-workflows site-core. Прод — статические релизы: артефакт `app/__/`, `public/`, `tools/prod/`, scp `app/__/*,public/*,tools/prod/*` → nginx без Node. Деплой только переключает symlink `current` — nginx НЕ перезапускает. Маркеры коммита: `[skip` — без CI, `[no-deploy]`/`[WIP]` — без деплоя.
- **Сборочные артефакты (не коммитить):** `public/cookie-consent.js` и `public/sw.js` пишутся статической сборкой (`npm run build`) и лежат в `.gitignore`; руками их не править.
- **Service Worker:** `/sw.js` генерируется core на статической сборке (cache-first для статики, SWR для HTML) и регистрируется `initSiteClient()` только по `https:`.
  - НЮАНС прода: `tools/prod/main.conf` отдаёт `*.js` с `expires 30d` (общий regex-location), поэтому `/sw.js` вынесен в `location = /sw.js` с `expires -1` — иначе обновление worker'а запаздывает на срок кеша. Кеш-политику внутри location задавать через `expires`, а не `add_header`: единственный `add_header` в location отменяет наследование заголовков безопасности уровня `server` (CSP, `X-Content-Type-Options`, …) — потому в `location ^~ /__` они повторены явно.
  - Эталон конфига — `config/nginx.host.example.conf` в site-core (релиз 1.10.2); проверка после изменения — `curl -I https://efiand.ru/sw.js` (без `max-age`) и наличие CSP на `/_/404`.
