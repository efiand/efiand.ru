# Task completion

Проверки запускать **только по явной просьбе пользователя** (рабочее правило; по дефолту — не гонять). Типовой контур «готов» для хоста:

1. `npm run lint` — Biome (format+check) по изменённому.
2. `npm run type-check` — если правили типы/JSDoc или сигнатуры.
3. `npm test` — полный прогон (включает `npm run build`); особенно при правках SSR-разметки, текста или cookie-consent-механики: интеграционные тесты гоняют BEM/html-validate/OG по всем build-страницам.

Порядок: lint → type-check → test. Команды — `mem:suggested_commands`.

## Что ещё проверить руками

- Правка `src/client/css/**` → поднят ли `version.CSS` (и `version.JS` для бандла/внешних скриптов) — см. `mem:conventions`.
- Правка SSR-шаблона → артефакты в `public/` и `app/__/` обновятся только после build; руками их не править.
- Правка русского текста → не потерялись ли NBSP (`grep -c $'\xc2\xa0' <файл>` до/после).
- Правка пина site-core → синхронно `package.json` + `@X.Y.Z` в `.github/workflows/ci.yml` — см. `mem:tech_stack`.
- Правка `tools/prod/*.conf` → деплой nginx не перезапускает, применять на VPS вручную (`nginx -t && nginx -s reload`); после подключения core-ассета, которому нужен свежий ответ, — `curl -I https://efiand.ru/sw.js` (без `max-age`) и наличие CSP на `/__/404`.
- Push в `main` деплоит по умолчанию; для «только CI» — `[no-deploy]` или `[WIP]` в сообщении коммита.

Git-операции (add/commit/push) выполняет пользователь вручную. `serena memories check` — сверка ссылок в памяти после удаления/переименования файлов.
