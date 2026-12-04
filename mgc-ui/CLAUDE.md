# UI-кит MGC GROUP — правила для агентов

Стек: Vite · React 19 · TS · Tailwind v4 · shadcn/ui `base-nova` (**Base UI**, не Radix) · lucide.
Спецификации — `docs/`. Перед изменениями прочитайте `docs/02-tokens.md` и `docs/03-components.md`.

- Токены — только в `src/styles/tokens.css` (`:root` и `.dark`) + связка в `src/index.css`. Никаких hex в компонентах.
- Основная кнопка — графитовая (`variant="default"`). `destructive` — только «Критично», опасные действия и счётчик просроченного (`badgeTone="overdue"`); `brand` — только логотип.
  Ошибки полей, НОК и отклонения — `warning`. Акцент модуля — логотип, маркер модуля и «где я» (`--module-accent`: слеш активного раздела, активная вкладка, прогресс, нижнее меню; у платформы графитовый), выделение — `selected`.
- Триггеры: `render={<Button />}`, не `asChild`. Select требует `items`. ToggleGroup: `defaultValue` — массив.
- Формы — `FieldGroup` + `Field`; ошибки — `data-invalid` + `aria-invalid` + `FieldError`.
- Все тексты, включая `sr-only`, — на русском. Числа `toLocaleString("ru-RU")`, даты `ДД.ММ.ГГГГ`.
- Боковое меню — `PlatformSidebar`: структура как в текущих `SideBar.vue` (площадка → модули → разделы → пользователь), вид — плавающая графитовая панель с деревом разделов и рельсом (docs/04-patterns.md). Структуру не менять.
- Новые компоненты shadcn: `NODE_USE_ENV_PROXY=1 npx shadcn@latest add <name>`.
- Каждое изменение компонента/токена → раздел в `docs/` + пример на витрине + `CHANGELOG.md` (раздел «В разработке») + `npx changeset` (docs/06-contributing.md).
- Проверка: `npm run build && npm run lint && npm test && npm run test:e2e` (docs/07-testing.md). Логика без UI → юнит-тест в `tests/unit`.
- Пакеты: `@mgc/tokens` (`npm run build:tokens`) и `@mgc/ui` (`npm run build:lib`, docs/08-package.md). Vue-пакеты зависят от `@mgc/tokens`, не от `@mgc/ui`. `src/lib/index.ts`, `platform/assets.ts` и `dist` генерируются — не править руками.
- Vue 3: `packages/ui-vue` (docs/09-vue.md). Любой новый или изменённый React-компонент → то же во Vue + пример в `examples/` и `meta.json`.
  Свои токены туда не добавлять. Vue 2 (`packages/ui-vue2`, docs/10-vue2.md) собирается из Vue 3, компоненты там не писать.
- Классы компонента, общие для React и Vue, — только в рецепте `src/recipes/<компонент>.ts` (`parts()` для частей, `cva()` для вариантов; docs/03-components.md). Строку классов во Vue не копировать — `test:parity` считает копии.
- Состав трёх пакетов одинаковый: после изменений `npm run build:vue-examples && npm run test:parity`, затем тесты обоих пакетов Vue.
- У каждого поля — доступное имя: `FieldLabel htmlFor` + `id` на контроле или `aria-label`.
