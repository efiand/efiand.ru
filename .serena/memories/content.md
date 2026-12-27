# Content data model

Контент — русский текст внутри роутов/шаблонов (отдельных data-файлов и CMS нет). Правки текста = правка SSR, требует пересборки статики.

## Страницы

- `/` (`routes/main.js`) — `renderPromo(main, addition)`; `heading: 'Добро пожаловать!'`, реальный `h1` скрыт (`_visually-hidden`: «Сайт веб-разработчика Андрея Ефимова» в `templates/promo.js`).
- `/order` (`routes/order.js`) — две секции `.order` с `id="web"` (сайты на заказ) и `id="literary"` (литературный тариф); у каждой **свой** `getEmailLink({ subject })` — «Обсуждение сайта на заказ» / «Обсуждение литературного сайта». Кнопка «Обсудить проект» обязана остаться одной на секцию.
- `/portfolio` (`routes/portfolio.js`) — массив `PROJECTS` (`{ description, url }`); превью берётся как `https://<url>/favicon.svg`, поэтому новый кейс должен быть живым сайтом с favicon.svg. Плюс ссылка на резюме на habr.
- `/privacy` (`routes/privacy.js`) — текст политики инлайном в `renderPolicyTemplate()`; дата ревизии — `privacyRevisionDate` из `configure-site.js` (правка текста политики требует её обновить). `registerPrivacyRouteTests` (test/routes/privacy.spec.js) проверяет email, наличие cookie-консент-блока и паттерны текста.
- `/__/404`, `/__/update` — переиспользуют `renderPromo`; `renderErrorPage` (`templates/error-page.js`) добавляет mailto с упоминанием политики.

## Общие блоки

- `templates/nav.js` — `MENU_ITEMS` (`/order`, `/portfolio`); активный пункт по совпадению `pathname` (`aria-current="page"`, `button--current`). Тот же `renderNav` используется в `.promo__nav` и `.inner-page__nav`.
- `templates/site-footer.js` — ссылка на политику + control настроек cookies; на `/order` добавлена преамбула «Нажимая на кнопку, вы соглашаетесь с…» (согласие на обработку — часть тарифной формы).
- `public/certificates/*.pdf` — сертификаты (даются прямой ссылкой, в sitemap не входят).

## Согласованность текста

Раздел о веб-аналитике в `/privacy` (§8) и гибридная схема Metrika (basic через ~3 с, full после «Принять») должны описывать одно и то же; текст баннера — из core (`getCookieConsentTexts`), не из хоста.
