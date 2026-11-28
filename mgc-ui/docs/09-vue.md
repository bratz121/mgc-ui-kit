# 09. Vue 3: пакет `@mgc/ui-vue`

Каркас платформы и базовые компоненты кита для проектов на **Vue 3**. Внешний вид и поведение те же,
что у React-версии. Стек: [shadcn-vue](https://www.shadcn-vue.com) на **Reka UI** + Tailwind v4 + `@lucide/vue`
+ `@tanstack/vue-table`. Исходники: `packages/ui-vue/`.

> Своих токенов в пакете нет. Цвета, радиус, тени, шрифты и акценты модулей берутся из `@mgc/ui`
> (`theme.css` / `tokens.css` / `fonts.css`). Названия модулей, цвета логотипов и картинки меню (data-URI)
> при сборке подключаются из `src/components/platform/modules.ts` и `assets.ts`. Копий в пакете нет.

## Что внутри

| Группа | Компоненты |
|---|---|
| Каркас | `SidebarProvider`, `PlatformSidebar`, `SidebarInset`, `PlatformHeader`, `ModuleSwitcher`, `ModuleProvider` / `useModule`, `ModuleTile`, `useSidebar` |
| Между приложениями | `ModuleLink`, `RelatedRecords`, `BackLink`, `RecordPager` |
| Кнопки | `Button` (+ `buttonVariants`), `ButtonGroup` / `ButtonGroupText`, `Toggle`, `ToggleGroup` / `ToggleGroupItem`, `AsyncButton`, `HoldButton`, `Kbd` / `KbdGroup`, `Spinner` |
| Статусы | `Badge` (+ `badgeVariants`), `StatusBadge` (+ `STATUS`, `STATUS_LIST`), `Alert` + части, `Progress` |
| Формы | `FieldGroup`, `Field`, `FieldLabel`, `FieldDescription`, `FieldError`, `FieldSet`, `FieldLegend`, `FieldContent`, `FieldTitle`, `FieldSeparator`, `Label`, `Input`, `Textarea`, `InputGroup` + части, `Select` + части, `NativeSelect`, `Combobox` (поиск, множественный выбор), `Checkbox`, `RadioGroup` / `RadioGroupItem`, `Switch`, `Slider`, `TagInput`, `OkNok` |
| Даты | `Calendar`, `DatePicker`, `DateRangePicker` (+ `formatDate`, `parseDate`, `formatRange`, `rangePresets`) |
| Окна | `Dialog`, `AlertDialog`, `Sheet`, `DropdownMenu`, `ContextMenu`, `Popover`, `HoverCard`, `Tooltip`, `Command` / `CommandDialog`, `Toaster` + `toast` |
| Данные | `Card` + части, `StatCard`, `Table` + части, `DataTable` (+ `selectColumn`, `sortableHeader`, `DataTableColumnHeader`), `Item` + части, `Avatar` + части, `Empty` + части |
| Структура | `Tabs`, `Accordion`, `Collapsible`, `Breadcrumb`, `Pagination`, `ScrollArea`, `ShowMoreList`, `ExpandableText`, `Separator`, `Skeleton` |
| Прочее | `cn`, `useIsMobile`, `PLATFORM_MODULES`, `MODULES_WITH_ACCENT` |

**Пока только в React (`@mgc/ui`):** графики (`Chart`, `ChartCard`, `InteractiveLegend` — во Vue нужна своя библиотека графиков),
`WidgetBoard` / `KanbanBoard` / `SortableList` (перетаскивание), `Carousel`, `Resizable`, `Menubar`, `NavigationMenu`, `Drawer`,
`InputOTP`, `AspectRatio`, мобильные компоненты (`mobile.tsx`). Переносятся по правилам раздела «Перенос компонента» ниже.

## Установка

```bash
npm i @mgc/ui @mgc/ui-vue
```

`@mgc/ui` — peer-зависимость: из неё берутся токены и шрифты. React ставить не нужно.

### Проект на Tailwind v4 (рекомендуется)

```css
/* src/style.css */
@import "tailwindcss";
@import "@mgc/ui-vue/theme.css";
```

`theme.css` подключает тему `@mgc/ui` и указывает Tailwind собрать классы Vue-компонентов (`@source`).
Классы React-компонентов `@mgc/ui` в сборку не попадают. Ваши шаблоны получают те же утилиты:
`bg-module-soft`, `text-success`, `shadow-lg`.

### Проект без Tailwind (Vue 3 + Vuetify и т. п.)

```js
// main.js
import "@mgc/ui-vue/styles.css" // готовые стили + шрифты из @mgc/ui
```

Если в проекте уже есть свой Tailwind (v3 или v4), берите `theme.css`, а не `styles.css`. В двух независимых
сборках одинаковые утилиты перебивают друг друга: например, `flex-col` проекта отменит `sm:flex-row` компонента кита.
Если без этого нельзя, подключайте `styles.css` последним.

`styles.css` содержит сброс Tailwind (preflight). Если он мешает Vuetify, используйте вариант с Tailwind v4
или подключайте стили только на страницах, построенных на ките.

## Каркас приложения

Структура бокового меню та же, что в `SideBar.vue` текущих проектов: знак «ПК» и название, площадка,
плитки модулей, разделы текущего модуля (активный — наклонная красная полоса), пользователь, таймер сессии, выход.
Меню всегда графитовое; ширина 360px; уже 1024px меню превращается в выезжающую панель.

```vue
<script setup lang="ts">
import { ref } from "vue"
import { ModuleProvider, ModuleSwitcher, PlatformHeader, PlatformSidebar, SidebarInset, SidebarProvider } from "@mgc/ui-vue"

const pages = [
  { id: "orders", title: "Заявки" },
  { id: "equipment", title: "Оборудование", group: "Справочники" },
]
const active = ref("orders")
</script>

<template>
  <ModuleProvider module="maintenance">
    <SidebarProvider>
      <PlatformSidebar
        location-name="Площадка Липецк"
        current-module="maintenance"
        :modules="[{ key: 'andon', url: urls.andon }, { key: 'maintenance' }]"
        :pages="pages"
        :active-page-id="active"
        :user="{ login: user.login, sessionRemaining: '07:42:15' }"
        @navigate="(id) => (active = id)"
        @home="router.push('/')"
        @logout="logout"
      />
      <SidebarInset>
        <PlatformHeader title="Заявки" show-back @back="router.push('/')">
          <template #actions><ModuleSwitcher current="maintenance" :urls="urls" /></template>
        </PlatformHeader>
        <main><!-- страница --></main>
      </SidebarInset>
    </SidebarProvider>
  </ModuleProvider>
</template>
```

| Компонент | Пропсы и события |
|---|---|
| `SidebarProvider` | `default-open`, `v-model:open`, `width` (по умолчанию `22.5rem`). Ctrl+B — свернуть/развернуть |
| `PlatformSidebar` | `platform-title`, `location-name`, `modules` (`{ key, url? }[]`, без `url` — скрыт, кроме текущего), `current-module`, `pages` (`{ id, title, group? }[]`), `active-page-id`, `user` (`{ login, sessionRemaining? }`); события `@navigate(id)`, `@home`, `@logout` |
| `PlatformHeader` | `title` или слот `#title`, `show-back` + `@back` («На главную»), слот `#actions` |
| `ModuleSwitcher` | `current`, `urls` (ссылки площадки, `PROJECT_URLS`); с `@select` переход перехватывается |
| `ModuleProvider` | `module` (фиксированный модуль приложения) или `storage-key` (витрина). Ставит `data-module` на `<html>` — акцент получают и порталы |

`SidebarInset` — это `<div>`, а не `<main>`, как в React. Ориентир `<main>` ставит само приложение,
иначе на странице получится два `<main>`.

## Компоненты: отличия от React-версии

API повторяет shadcn-vue. Отличия от React-кита в записи:

- Триггеры: `<DialogTrigger as-child><Button>…</Button></DialogTrigger>`. В React — `render={<Button />}`.
- Двусторонняя привязка через `v-model`: `Input`, `Select`, `Checkbox` (`true | false | "indeterminate"`),
  `DropdownMenuCheckboxItem`, `DropdownMenuRadioGroup`, `Dialog` (`v-model:open`).
- `Select` не требует `items`: `SelectValue` сам показывает подпись выбранного `SelectItem`. Значения — строки.
- Размер карточки: `<Card data-size="sm">`.
- `Combobox` — один компонент с пропсом `items` (`{ value, label }[]`) и `multiple`, а не набор частей, как в React.
- `AlertDialog`: кнопки — `<AlertDialogButton cancel>Отмена</AlertDialogButton>` и `<AlertDialogButton variant="destructive">`.
- `Sheet` — те же части, что у `Dialog`: `SheetContent side="right"`, `SheetHeader`, `SheetTitle`.
- `Calendar` / `DatePicker` работают с обычным `Date` (без react-day-picker): неделя с понедельника, месяц и год
  выбираются сеткой по клику на заголовок, запрет дат — функцией `disabled-date`.
- `Toaster` ставится один раз в корне; уведомления — `toast("…")`, `toast.success(…)` из `@mgc/ui-vue` (vue-sonner).
- `StatCard`: иконка — слот `#icon`. `ShowMoreList`: элемент — слот `#item="{ item }"`.
- `AsyncButton :action="() => api.save()"`, `HoldButton @confirm`, `OkNok v-model`, `TagInput v-model` + `@error`.
- `DataTable`: колонки — `ColumnDef` из `@tanstack/vue-table`, ячейки рендерятся через `h()`.
  Шапка с сортировкой — `header: sortableHeader("Часы")`. Действия в тулбаре — слот `#toolbar-actions`,
  массовые действия — слот `#bulk-actions="{ rows, clear }"`, клик по строке — `@row-click`.
  Мета колонок та же (`label`, `align`, `mobile`, `hideBelow`).

### Правки upstream (`// MGC:`)

Те же, что в React-ките (docs/03-components.md → «Правки upstream-компонентов»), плюс адаптация к Reka:

- `button` — основная кнопка с кромкой и тенью; `destructive` на `destructive-soft`. Открытое меню у кнопки
  отмечается `data-state=open`, а не `aria-expanded`.
- `badge` — статусные варианты `success` / `warning` / `info` / `brand` / `module`; `destructive` на `destructive-soft`.
- `dropdown-menu` — ширина по содержимому (`w-max`), не уже кнопки-якоря.
- `table` — шапка на подложке капсом, плотность `data-density`, выбранная строка — `module-soft`.
  Прокручиваемую таблицу можно листать с клавиатуры.
- `sidebar` — постоянное меню с 1024px; класс темы (графит) применяется и в мобильной панели.
  Свёрнутое меню получает `inert`, чтобы фокус не уходил за край экрана.
- Подсветка пунктов меню и списка — по `data-highlighted` (у Reka), а не по `:focus`.
- Варианты `data-open`, `data-checked`, `data-active`, `data-horizontal` из темы (`shadcn/tailwind.css`) понимают и
  атрибуты Reka (`data-state`, `data-orientation`), поэтому классы React-компонентов переносятся почти без изменений.
- `Breadcrumb` и `Pagination` — имена ориентиров на русском («Путь», «Страницы»), в React — английские.
- `DataTable` — фильтр по значениям сделан меню с флажками и счётчиками. В React это поповер с поиском (`Command`).

### Перенос компонента

1. Взять компонент shadcn-vue (Reka) и заменить классы на классы React-компонента кита, вместе с правками `// MGC:`.
   `data-open` / `data-closed` (Base UI) → `data-[state=open]` / `data-[state=closed]` (Reka).
   CSS-переменные позиционирования `--anchor-width` / `--available-height` → `--reka-*`.
2. Простые части без логики (`CardTitle`, `TableRow`) — через `slotComponent()` из `src/lib/simple.ts`.
3. Подписи, включая `sr-only`, на русском.
4. Экспорт — `src/index.ts`, пример — `showcase/Demo.vue`, проверка — `tests/e2e/smoke.spec.ts`.

## Витрина и автотесты

```bash
cd packages/ui-vue
npm install
npm run dev              # витрина http://localhost:5174 (исходники пакета, горячая перезагрузка)
npm run build            # проверка типов (vue-tsc) + dist: index.js, типы, theme.css, styles.css
npm run test:e2e         # Playwright + axe по витрине: desktop и mobile, светлая и тёмная темы
npm run test:consumer    # npm pack → установка в чистое Vue 3 + Vite приложение → те же тесты
```

`test:consumer` собирает архивы `@mgc/ui` и `@mgc/ui-vue` в `dist-pack/` и ставит их в два чистых приложения Vue 3 + Vite.
В первом кит подключён через `theme.css` (Tailwind v4). Во втором — готовым `styles.css`: Tailwind приложения собирает только
разметку самой витрины (код пакета не сканируется), а классы компонентов берутся из `styles.css`. В оба копируется
`showcase/` (Demo.vue и страницы), и на них запускаются те же тесты. Перед запуском соберите `@mgc/ui`:
`npm run build:lib` в корне кита.

Витрина разбита на страницы, как в React-ките: «Кнопки и бейджи», «Формы», «Окна и меню», «Карточки и статусы»,
«Таблица данных», «Навигация» (адрес — `#forms` и т. п.), поиск по витрине — Ctrl+K.

Что проверяют `tests/e2e/*.spec.ts`:

- `smoke` — каждая страница в обеих темах: axe (WCAG 2.1 AA) без нарушений, нет ошибок консоли и горизонтальной прокрутки;
  меню отрисовано (знак, площадка, модули, активный раздел, пользователь, графитовая схема), переход по разделу,
  на телефоне — выезжающая панель; меню сворачивается и разворачивается;
- `popups` — Dialog, AlertDialog, Sheet, DropdownMenu, ContextMenu, Popover, Select, Combobox, календарь и CommandDialog
  открываются, проходят axe изнутри и закрываются; уведомление появляется; ввод даты с клавиатуры, пресет периода,
  TagInput (вставка списка, дубли), OkNok со стрелками, Switch, AsyncButton;
- `table` — поиск, фильтр по статусу, сброс и выделение строк в `DataTable`.

Пока модальное окно Reka открыто, фон помечен `aria-hidden`, а фокус заперт в окне (так же у Radix и shadcn).
axe считает это нарушением `aria-hidden-focus` на фоне. Поэтому открытые окна проверяются изнутри (`include`),
а страница целиком — в закрытом состоянии.

## Публикация

```bash
cd packages/ui-vue
npm run pack             # dist-pack/mgc-ui-vue-<версия>.tgz
npm publish              # нужен .npmrc с токеном write:package (docs/08-package.md → «Установка из Gitea»)
```

У `@mgc/ui-vue` своя версия (`packages/ui-vue/package.json`). Минимальная версия `@mgc/ui` указана в `peerDependencies`.
