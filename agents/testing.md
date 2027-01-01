# Тестирование efiand.ru

Общие правила — [`agents/site-core/testing.md`](site-core/testing.md).

## Project-specific

- **Integration** — `../test/integration/validate.spec.js`: промо, карточка тарифа на `/order`, 404
- **Тарифы и кейсы** — `../test/routes/portfolio.spec.js` (карточки `tariff` и якоря `/order` ↔ `/portfolio`)
- **Privacy / mailto** — `../test/routes/privacy.spec.js` (`registerPrivacyRouteTests` + заявка/ошибка)
- **Стражи конвенций** — `../test/project/naming.spec.js` и `../test/styles/structure.spec.js`: оба — вызовы ядровых фабрик, набор правил и его основание — в [`project.md`](project.md)
