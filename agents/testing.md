# Тестирование efiand.ru

Общие правила — [`agents/site-core/testing.md`](site-core/testing.md).

## Project-specific

- **Integration** — `../test/integration/validate.spec.js`: промо, блок заказа на `/order`, 404
- **Privacy / mailto** — `../test/routes/privacy.spec.js` (`registerPrivacyRouteTests` + заявка/ошибка)
