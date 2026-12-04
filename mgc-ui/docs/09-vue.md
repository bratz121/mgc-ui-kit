# 09. Vue 3: пакет `@mgc/ui-vue`

Все 343 компонента кита для проектов на **Vue 3.5.22+** (этого требует Reka UI). Внешний вид тот же, что у React-версии.
Для Vue 2 из этого пакета автоматически собирается `@mgc/ui-vue2`: [10-vue2.md](10-vue2.md). Стек: [shadcn-vue](https://www.shadcn-vue.com) на **Reka UI** + Tailwind v4 + `@lucide/vue`
+ `@tanstack/vue-table`. Исходники: `packages/ui-vue/`.

> Своих токенов в пакете нет. Цвета, радиус, тени, шрифты и акценты модулей берутся из `@mgc/tokens`
> (`theme.css` / `tokens.css` / `fonts.css`). Названия модулей, цвета логотипов и картинки меню (data-URI)
> при сборке подключаются из `src/components/platform/modules.ts` и `assets.ts`. Копий в пакете нет.

## Что внутри

Состав совпадает с `@mgc/ui`, это проверяет `npm run test:parity` в корне кита. Примеры с кодом — в витрине, переключатель
«Vue 3» в шапке. Экраны-композиции («Экраны» для телефона, «Дашборд», «Реестр заявок») показаны только на React.

| Часть | Основа |
|---|---|
| Окна, меню, формы, выдвижная панель, изменяемые панели | Reka UI |
| Графики | `vccs` — перенос Recharts на Vue. Части (`BarChart`, `XAxis`) импортируются из `vccs`, рамка, подсказка и легенда — из кита |
| Перетаскивание | `@dnd-kit/vue`. Версия 0.5, до 1.0 возможны изменения, поэтому номер закреплён |
| Карусель · уведомления | Embla · vue-sonner |

## Установка

```bash
npm i @mgc/tokens @mgc/ui-vue
```

`@mgc/tokens` — peer-зависимость: из неё берутся токены и шрифты. Своих зависимостей у неё нет, React не нужен.
До 0.8.0 вместо неё ставился `@mgc/ui` — его можно удалить из Vue-проекта.

### Проект на Tailwind v4 (рекомендуется)

```css
/* src/style.css */
@import "tailwindcss";
@import "@mgc/ui-vue/theme.css";
```

`theme.css` подключает тему `@mgc/tokens` и указывает Tailwind собрать классы Vue-компонентов (`@source`). Ваши шаблоны получают те же утилиты:
`bg-module-soft`, `text-success`, `shadow-lg`.

### Проект без Tailwind (Vue 3 + Vuetify и т. п.)

```js
// main.js
import "@mgc/ui-vue/styles.css" // готовые стили + шрифты из @mgc/ui
```

Если в проекте уже есть свой Tailwind (v3 или v4), берите `theme.css`, а не `styles.css`. В двух независимых
сборках одинаковые утилиты перебивают друг друга: например, `flex-col` проекта отменит `sm:flex-row` компонента кита.
Если без этого нельзя, подключайте `styles.css` последним.

`styles.css` содержит сброс Tailwind (preflight) для всей страницы. Рядом с Vuetify и другими библиотеками
используйте изолированную сборку.

### Изолированная сборка: рядом с Vuetify, Tailwind 3, Bootstrap

```js
// main.js
import "@mgc/ui-vue/isolated.css"
```

```vue
<script setup>
import { Button, DataTable } from "@mgc/ui-vue/isolated"
</script>
```

Компоненты те же, но их классы начинаются с `mgc:` (`flex` → `mgc:flex`). Во всём проекте импортируйте их только из `isolated`:
у обычной сборки другие классы и своё состояние (темы, уведомления).

Зачем это нужно: у Vuetify стили вне слоёв CSS, поэтому `* { padding: 0 }` сильнее классов кита в `@layer`. Кроме того,
у неё есть свои `.flex`, `.rounded-lg`, `.px-3`.

Как это устроено (`scripts/isolate.mjs`, запускается в `npm run build`):
- список классов берётся из CSS, который собрал Tailwind, поэтому он точный;
- в JS классы находит разбор кода: `class`, `cn()`, `cva()` и части кита. Слова вроде `"table"` или `"hidden"` в других местах
  не меняются. Что изменено и что пропущено, показывает `node scripts/postbuild.mjs --verbose`;
- классы кита имеют вес (0,2,0), сброс действует только на элементы кита, слой `base` удаляется;
- внешний элемент кита сам задаёт цвет текста, шрифт и интервал, чтобы не взять их у страницы;
- окна кита получают `z-index: 1000`, то есть выше диалогов Vuetify.

Чтобы изменить вид компонента своим классом, нужен `!important` или `style`. Тему кита и тему Vuetify переключайте вместе.

## Каркас приложения

Структура бокового меню та же, что в `SideBar.vue` текущих проектов: знак «ПК» и название, площадка,
плитки модулей, дерево разделов текущего модуля, тема, пользователь с ролью, выход и версия.
Меню всегда графитовое; ширина 360px, в свёрнутом виде — рельс с подписями; уже 1024px — выезжающая панель.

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
| `PlatformSidebar` | `platform-title`, `location-name`, `modules` (`{ key, url?, badge?, badgeTone? }[]`, без `url` — скрыт, кроме текущего), `current-module`, `pages` (`{ id, title, group?, badge?, badgeTone? }[]`), `active-page-id`, `user` (`{ login, name?, role?, sessionRemaining? }`), `version`, `collapsible` (`icon`, `offcanvas`, `none`), `v-model:theme` (без него переключателя темы нет); события `@navigate(id)`, `@home`, `@logout` |
| `PlatformHeader` | `title` (выводит `h1`) или слот `#title` (без `h1`), `show-back` + `@back` («На главную»), слот `#actions` |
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
- `Combobox`: готовый — `<Combobox :items v-model>`, или собранный из тех же частей, что в React (`ComboboxInput`, `ComboboxContent`…).
  Список элементов перебирает `ComboboxCollection v-slot="{ item }"` или `ComboboxList each v-slot="{ item }"`. Группа в `items` — `{ label, items }`.
- `AlertDialogAction` закрывает окно. Чтобы дождаться сервера, используйте `@click.prevent` и закройте окно через `v-model:open`.
- `Sheet` — те же части, что у `Dialog`: `SheetContent side="right"`, `SheetHeader`, `SheetTitle`.
- `Calendar` / `DatePicker` работают с обычным `Date` (без react-day-picker): неделя с понедельника, месяц и год
  выбираются сеткой по клику на заголовок, запрет дат — функцией `disabled-date`.
- `Toaster` ставится один раз в корне; уведомления — `toast("…")`, `toast.success(…)` из `@mgc/ui-vue` (vue-sonner).
- `Progress`: пропсы `label` и `show-value` или части `ProgressLabel` и `ProgressValue`; полоса добавляется сама.
- `ChartContainer`: высоту задаёт класс, график сам берёт ширину. `ChartTooltip` и `ChartLegend` уже в стиле кита, формат
  значений — `:value-formatter`. Вместо render-функций Recharts — слоты: `<Scatter><template #shape="{ cx, cy }">`.
- Перетаскивание: `v-model` и слот `v-slot="{ item }"`, внутри — `<DragHandle />`. `KanbanBoard` меняет `v-model` один раз,
  когда карточку отпустили.
- `BottomNav`, `ChipScroller` — `v-model`; `MobileHeader`, `PageTitle` — `show-back` и `@back`; `Numpad` — `@digit`, `@backspace`, `@submit`.
- `Carousel` отдаёт API Embla событием `@init-api`. `InputOTP`: `maxlength`, `pattern`, `@complete`.
- Нет отдельных аналогов у `useDndSensors` и `useComboboxAnchor`: настройки уже внутри компонентов.
- `StatCard`: иконка — слот `#icon`. `ShowMoreList`: элемент — слот `#item="{ item }"`.
- `AsyncButton :action="() => api.save()"`, `HoldButton @confirm`, `OkNok v-model`, `TagInput v-model` + `@error`.
- `DataTable`: колонки — `ColumnDef` из `@tanstack/vue-table`, ячейки рендерятся через `h()`.
  Шапка с сортировкой — `header: sortableHeader("Часы")`. Действия в тулбаре — слот `#toolbar-actions`,
  массовые действия — слот `#bulk-actions="{ rows, clear }"`, клик по строке — `@row-click`.
  Мета колонок та же: `label`, `align`, `mobile`, `priority`, `grow`, `filter`, `filterOptions`, `unit`.
  Серверный режим — `:row-count` и `@query-change="(query, { signal }) => …"`, виртуальная прокрутка — `virtual`
  (docs/03-components.md → DataTable); `runQuery` и тип `TableQuery` — из `@mgc/ui-vue`.
- `useForm` и `rules` — как в React (docs/03-components.md → «Проверка формы»), без `field()`. Результат деструктурируйте
  в `setup`: `const { values, errors, set, touch, submit, errorId } = useForm(…)`. Привязка:
  `:model-value="values.serial" @update:model-value="set('serial', $event)" @blur="touch('serial')"`.
  Отправка — `const onSubmit = submit(save)` и `<form novalidate @submit="onSubmit">`.
  `FieldError` с пустым слотом ничего не выводит.

### Правки upstream (`// MGC:`)

Те же, что в React-ките (docs/03-components.md → «Правки upstream-компонентов»), плюс адаптация к Reka:

- `button` — основная кнопка с кромкой и тенью; `destructive` на `destructive-soft`. Открытое меню у кнопки
  отмечается `data-state=open`, а не `aria-expanded`.
- `badge` — статусные варианты `success` / `warning` / `info` / `brand` / `module`; `destructive` на `destructive-soft`.
- `dropdown-menu` — ширина по содержимому (`w-max`), не уже кнопки-якоря.
- `table` — шапка 13px обычным регистром, плотность `data-density`, `scope="col"`, выбранная строка — `selected`.
  Прокручиваемую таблицу можно листать с клавиатуры.
- `sidebar` — постоянное меню с 1024px; класс темы (графит) применяется и в мобильной панели.
  Свёрнутое меню получает `inert`, чтобы фокус не уходил за край экрана.
- Подсветка пунктов меню и списка — по `data-highlighted` (у Reka), а не по `:focus`.
- Варианты `data-open`, `data-checked`, `data-active`, `data-horizontal` из темы (`shadcn/tailwind.css`) понимают и
  атрибуты Reka (`data-state`, `data-orientation`), поэтому классы React-компонентов переносятся почти без изменений.
- `Breadcrumb` и `Pagination` — имена ориентиров на русском («Путь», «Страницы»), в React — английские.

### Перенос компонента

1. Взять компонент shadcn-vue (Reka) и подключить классы из рецепта кита: `import { card } from "@kit/recipes/card"`
   ([03-components.md](03-components.md) → «Рецепты классов»). Рецепта нет — сначала вынести классы React-компонента в `src/recipes`,
   а не копировать строку: копию поймает `npm run test:parity`.
   `data-open` / `data-closed` (Base UI) → `data-[state=open]` / `data-[state=closed]` (Reka).
   CSS-переменные позиционирования `--anchor-width` / `--available-height` → `--reka-*`.
2. Простые части без логики (`CardTitle`, `TableRow`) — через `slotComponent()` из `src/lib/simple.ts`.
3. Подписи, включая `sr-only`, на русском.
4. Экспорт — `src/index.ts`, пример — `examples/<страница витрины>/<имя>.vue` и строка в `examples/meta.json`, тест — `tests/e2e`.
   Пример состоит из `<script setup lang="ts">` и `<template>` с одним корневым тегом и без TypeScript в шаблоне: его же запускает Vue 2.
5. `npm run build:vue-examples && npm run test:parity` в корне кита: Vue 2 получит компонент сама.

## Витрина и автотесты

```bash
cd packages/ui-vue
npm install
npm run dev              # витрина http://localhost:5174 (исходники пакета, горячая перезагрузка)
npm run build            # проверка типов (vue-tsc) + dist: index.js, типы, theme.css, styles.css
npm run test:e2e         # Playwright + axe по витрине: desktop и mobile, светлая и тёмная темы
npm run test:consumer    # npm pack → установка в чистое Vue 3 + Vite приложение → те же тесты
```

`test:consumer` собирает архивы `@mgc/tokens` и `@mgc/ui-vue` в `dist-pack/` и ставит их в два чистых приложения Vue 3 + Vite.
В первом кит подключён через `theme.css` (Tailwind v4). Во втором — готовым `styles.css`: Tailwind приложения собирает только
разметку самой витрины (код пакета не сканируется), а классы компонентов берутся из `styles.css`. В оба копируется
`showcase/` (Demo.vue и страницы), и на них запускаются те же тесты. Перед запуском соберите `@mgc/tokens`:
`npm run build:tokens` в корне кита.

Витрина разбита на страницы, как в React-ките: «Кнопки и бейджи», «Формы», «Окна и меню», «Карточки и статусы»,
«Таблица данных», «Навигация» (адрес — `#forms` и т. п.), поиск по витрине — Ctrl+K.

Страницы «Примеры: …» (`#examples/<папка>`) показывают файлы из `examples/`.

Что проверяют `tests/e2e/*.spec.ts`:

- `new-components` — меню, панель со свайпом, код, карусель, панели, Combobox из частей, мобильные компоненты, перетаскивание
  мышью и с клавиатуры (объявления по-русски), графики;

- `smoke` — каждая страница в обеих темах: axe (WCAG 2.1 AA) без нарушений, нет ошибок консоли и горизонтальной прокрутки;
  меню отрисовано (знак, площадка, модули, активный раздел, пользователь, графитовая схема), переход по разделу,
  на телефоне — выезжающая панель; меню сворачивается и разворачивается;
- `popups` — Dialog, AlertDialog, Sheet, DropdownMenu, ContextMenu, Popover, Select, Combobox, календарь и CommandDialog
  открываются, проходят axe изнутри и закрываются; уведомление появляется; ввод даты с клавиатуры, пресет периода,
  TagInput (вставка списка, дубли), OkNok со стрелками, Switch, AsyncButton;
- `table` — поиск, фильтры в тулбаре и шапке, плашки, пустой результат, выделение, скрытие колонок по приоритету,
  карточки и открытие строки с клавиатуры.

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

## Таймлайны

Props те же, что в React (docs/03-components.md → Таймлайны). Отличия: иконка и статус `TimelineItem` — слоты `#icon` и `#status`;
нажатия — `clickable` и `@step-click(id)` у `Stepper`, `clickable` и `@task-click(task)` у `Gantt`,
`@segment-click(segment, row)` у `StateTimeline`. Во Vue 2 запись такая же.

## Компоненты 0.6.0

Props те же, что в React (docs/03-components.md → Компоненты 0.13.0). Отличия: `NumberInput`, `TimeInput`, `FileUpload` и `TreeView` —
`v-model`; `ImageViewer` — `v-model:open` и `v-model:index` (Vue 2: `:open.sync`, `:index.sync`); `EditInPlace` — функция `:save`
вместо `onSave`; `DescriptionItem` — `value` или слот.
