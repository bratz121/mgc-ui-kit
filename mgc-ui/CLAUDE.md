# UI-кит MGC GROUP — правила для агентов

Стек: Vite · React 19 · TS · Tailwind v4 · shadcn/ui `base-nova` (**Base UI**, не Radix) · lucide.
Спецификации — `docs/`. Перед изменениями прочитайте `docs/02-tokens.md` и `docs/03-components.md`.

- Токены — только в `src/styles/tokens.css` (`:root` и `.dark`) + связка в `src/index.css`. Никаких hex в компонентах.
- Основная кнопка — графитовая (`variant="default"`). Красный (`brand`, `destructive`) — только бренд и критичное.
- Триггеры: `render={<Button />}`, не `asChild`. Select требует `items`. ToggleGroup: `defaultValue` — массив.
- Формы — `FieldGroup` + `Field`; ошибки — `data-invalid` + `aria-invalid` + `FieldError`.
- Все тексты, включая `sr-only`, — на русском. Числа `toLocaleString("ru-RU")`, даты `ДД.ММ.ГГГГ`.
- Боковое меню — `PlatformSidebar`: структура как в текущих `SideBar.vue` (площадка → модули → разделы → пользователь), вид — плавающая графитовая панель с деревом разделов и рельсом (docs/04-patterns.md). Структуру не менять.
- Новые компоненты shadcn: `NODE_USE_ENV_PROXY=1 npx shadcn@latest add <name>`.
- Каждое изменение компонента/токена → раздел в `docs/` + пример на витрине + `CHANGELOG.md`.
- Проверка: `npm run build && npm run lint && npm run test:e2e` (docs/07-testing.md).
- Пакет `@mgc/ui`: `npm run build:lib` (docs/08-package.md). `src/lib/index.ts`, `platform/assets.ts` и `dist` генерируются — не править руками.
- Vue 3: `packages/ui-vue` (`@mgc/ui-vue`, shadcn-vue/Reka) — docs/09-vue.md. Свои токены туда не добавлять — только `@mgc/ui/theme.css`; правка React-компонента из списка Vue → та же правка во Vue + `npm run test:e2e` там.
- У каждого поля — доступное имя: `FieldLabel htmlFor` + `id` на контроле или `aria-label`.
