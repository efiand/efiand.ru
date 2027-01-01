import { registerCssStructureTests } from '#core/test-helpers/css-structure-tests.js';

// Правила объявляет ядро (`site-core/tools/lib/check-css-structure.js`, § «CSS (BEM)» в
// `agents/code-style.md`), а набор выбирает издание: здесь строже дефолта линтера (`media-last`
// и `own-block`) — добавлены `media-plain`, `media-unique` и `own-element`. Список держится в
// хосте, а не берётся целиком ядровый: новое ядровое правило не должно молча раздвигать
// строгость чужого дерева, оно появляется здесь сознательно. Неизвестный идентификатор бросает,
// поэтому опечатка красит прогон, а не оставляет зелёный тест без проверки.
//
// `own-element` держит блок при собственном элементе: ссылка дополнения `promo` приходит из
// ядрового фрагмента `renderMailtoContactWithPrivacy` с классом `promo__addition-link` — его
// задаёт параметр `linkClassName`, поэтому блоку не нужно знать тег чужой разметки.
// Файлы `.core.css` не читаются (значение по умолчанию): на хосте это symlink'и postinstall, и
// правит их ядро.
registerCssStructureTests({
	rules: ['media-last', 'media-plain', 'media-unique', 'own-block', 'own-element'],
});
