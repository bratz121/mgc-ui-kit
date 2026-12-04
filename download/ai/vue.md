# Подключение: Vue 2 и Vue 3

Компоненты кита есть для обеих версий Vue. Их состав одинаковый, отличаются пакет и запись.

| В проекте | Пакет | Стили |
|---|---|---|
| Vue 3.5.22+ и Tailwind 4 | `@mgc/ui-vue` | `@mgc/ui-vue/theme.css` |
| Vue 3.5.22+ и другие стили (Vuetify, Tailwind 3, Bootstrap, свои) | `@mgc/ui-vue/isolated` | `@mgc/ui-vue/isolated.css` |
| Vue 2.7.14+ | `@mgc/ui-vue2` | `@mgc/ui-vue2/styles.css` |

Версию смотри в lock-файле: `^2.6.14` в `package.json` обычно означает установленную 2.7. Проект на Vue 2.6 подними
до 2.7, а на Vue 3.0–3.4 — до 3.5 (это обновления внутри одной мажорной версии). Запиши обновление в журнал.

Вместе с пакетом Vue поставь `@mgc/tokens`: из него берутся токены, шрифты и темы Vuetify. `@mgc/ui` (React) Vue-проекту не нужен.
Адреса обоих архивов — в запросе пользователя или в `latest.json`, поле `packages`.

Старый сборщик (webpack 4, Vue CLI 4) не понимает поле `exports` и современный JavaScript пакета. Обнови его до
Vue CLI 5 или Vite только с разрешения пользователя. Без обновления подключи токены и темы, а причину запиши в журнал.

Цвета заданы в `oklch()`: нужны Chrome 111, Safari 16.4, Firefox 128 или новее. Если версии браузеров на терминалах
неизвестны, запиши вопрос в журнал.

## Точка входа

В `index.html` или `public/index.html` поставь `<html lang="ru" data-module="<ключ>">`.

**Vue 3 и Tailwind 4** — в главном CSS:

```css
@import "tailwindcss";
@import "@mgc/ui-vue/theme.css";
```

**Vue 3 и другие стили** — в `main.js`. Компоненты во всём проекте импортируй только из `@mgc/ui-vue/isolated`:

```js
import "@mgc/ui-vue/isolated.css"
```

**Vue 2** — в `main.js`:

```js
import "@mgc/ui-vue2/styles.css"
```

Изолированные стили действуют только на компоненты кита: у их классов приставка `mgc:`. Порядок подключения
относительно Vuetify не важен. Окна кита открываются поверх `v-dialog`. Остальной странице задай фон, текст и шрифт:

```css
body,
.v-application {
  background: var(--background) !important;
  color: var(--foreground) !important;
  font-family: var(--font-sans-family) !important;
}
```

В корневом компоненте один раз поставь `<Toaster />`. Уведомления показывает `toast` из того же пакета.

## Запись компонентов

Примеры для своей версии смотри в витрине: https://bratz121.github.io/mgc-ui-kit/, переключатель «Vue 3» или «Vue 2»
в шапке. Код под примером — тот, который запущен. Классы разметки в примерах (`flex`, `gap-4`) — из Tailwind.
Без Tailwind 4 замени их классами проекта (`d-flex` в Vuetify) или своими стилями.

Отличия от React-записи в `ai/components.md`:

| React | Vue 3 | Vue 2 |
|---|---|---|
| `render={<Button />}` | `as-child` и кнопка внутри | так же |
| `value` + `onValueChange` | `v-model` | `v-model` |
| `open` + `onOpenChange` | `v-model:open` | `:open.sync` |
| `theme` + `onThemeChange` у меню | `v-model:theme` | `:theme.sync` |
| `onNavigate`, `onLogout`, `onRowClick` | `@navigate`, `@logout`, `@row-click` | так же |
| `onBack` | `show-back` и `@back` | так же |
| `actions={…}`, `icon={…}` | слоты `#actions`, `#icon` | так же |
| `toolbarActions`, `bulkActions` у таблицы | слоты `#toolbar-actions`, `#bulk-actions="{ rows, clear }"` | так же |
| `renderItem` / `renderCard` у списков с перетаскиванием | слот `v-slot="{ item }"` и `<DragHandle />` внутри | так же |
| `value` + `onChange` у `NumberInput`, `TimeInput`, `FileUpload`, `TreeView` | `v-model` | `v-model` |
| `onSave` у `EditInPlace` | `:save` | так же |
| `children` у `DescriptionItem` | `value` или слот | так же |
| `onStepClick`, `onTaskClick` | `clickable` и `@step-click`, `@task-click` | так же |
| `onSegmentClick` | `@segment-click` | так же |
| Recharts | `vccs` | `@mgc/ui-vue2/charts` |
| `lucide-react` | `@lucide/vue` | `@mgc/ui-vue2/icons` |

- `Select` во Vue не требует `items`, значения — строки.
- Ячейка таблицы — функция с `h()`: `cell: ({ getValue }) => h(StatusBadge, { status: getValue() })`.
  Во Vue 3 `h` бери из `vue`, во Vue 2 — **из `@mgc/ui-vue2`**.
- Графики: `Bar`, `XAxis` и остальные части импортируй из пакета в таблице. Во Vue 3 добавь `vccs` в `package.json`
  с той же версией, что в зависимостях `@mgc/ui-vue`. Значки `@lucide/vue` подключи так же.

### Только Vue 2

- `<Switch>` и `<Line>` Vue 2 принимает за теги SVG. В шаблонах пиши `<MgcSwitch>` и `<MgcLine>`, эти имена экспортируются.
- Значки, которые передаются пропсом (`:icon="PlusIcon"`), бери только из `@mgc/ui-vue2/icons`.
- `useTheme`, `useSidebar`, `useModule` вызывай в `setup()` компонента, который лежит внутри провайдера кита.
- Компоненты проекта и Vuetify внутри слотов кита работают, их состояние, `inject`, стор и роутер сохраняются.
  В ячейках таблицы через `h()` работают только теги и компоненты кита.
- Компонент кита стоит внутри служебного `<span>` без своей рамки. Отступ между соседними компонентами задавай через
  `gap` у родителя или классом самого компонента.

## Каркас

Сохрани порядок разделов из `SideBar.vue` проекта и замени разметку. Пример для Vue 3 и Tailwind 4:

```vue
<script setup>
import { computed } from "vue"
import { useRoute } from "vue-router"
import { ModuleProvider, PlatformHeader, PlatformSidebar, SidebarInset, SidebarProvider, ThemeProvider, Toaster } from "@mgc/ui-vue"
import AppSidebar from "./AppSidebar.vue"

const route = useRoute()
const title = computed(() => route.meta.title)
</script>

<template>
  <ThemeProvider default-theme="system">
    <ModuleProvider module="maintenance">
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <PlatformHeader :title="title" />
          <main><router-view /></main>
        </SidebarInset>
      </SidebarProvider>
      <Toaster />
    </ModuleProvider>
  </ThemeProvider>
</template>
```

В варианте `isolated` меняется только адрес импорта кита. Во Vue 2 замени адрес кита на `@mgc/ui-vue2`, а `useRoute` импортируй
из `vue-router/composables` (vue-router 3.6 или новее). Корневой тег шаблона во Vue 2 один, как здесь.
Меню вынеси в `AppSidebar.vue`: там данные проекта и тема. Во Vue 3 вместо `:theme.sync` пиши
`:theme="theme" @update:theme="setTheme"`; эта запись работает и во Vue 2:

```vue
<template>
  <PlatformSidebar
    location-name="Площадка Липецк"
    current-module="maintenance"
    :modules="modules"
    :pages="pages"
    :active-page-id="activePage"
    :user="user"
    :version="version"
    :theme="theme"
    @update:theme="setTheme"
    @navigate="open"
    @logout="logout"
  />
</template>
```

`theme` и `setTheme` верни из `setup()` через `useTheme()`. Поля `modules`, `pages`, `user` и `version` описаны
в `ai/layout.md`. Страницу начинай с `PageTitle`, график или раздел — с `SectionTitle`. Если `PageTitle` выводит `h1`,
`title` в `PlatformHeader` не передавай: на странице один `h1`.

Номер версии подставляй при сборке: `define` в Vite или `DefinePlugin` в webpack.

## Vuetify рядом с китом

Кит можно подключать по одному экрану: необновлённые экраны остаются на Vuetify. Возьми темы кита, чтобы цвета совпали:

```js
// Vuetify 3
import { createVuetify } from "vuetify"
import { mgcVuetifyThemes } from "@mgc/tokens/vuetify"

export default createVuetify({ theme: { defaultTheme: "mgcLight", themes: mgcVuetifyThemes } })
```

```js
// Vuetify 2
import Vuetify from "vuetify/lib"
import { mgcVuetify2Themes } from "@mgc/tokens/vuetify"

export default new Vuetify({ theme: { themes: mgcVuetify2Themes } })
```

Темы добавь к существующим настройкам Vuetify: путь импорта, иконки, локаль и `defaults` сохрани.

Тему меняют два переключателя: класс `dark` на `<html>` (его ставит `ThemeProvider`) и тема Vuetify. Следи за темой кита
через `useResolvedTheme()` и при каждом изменении меняй тему Vuetify. Иначе тёмные компоненты окажутся на светлой странице.

## Tailwind 3 рядом с китом

Компонентам кита Tailwind 3 не нужен и не мешает. Для своей разметки возьми цвета кита из пресета:

```js
// tailwind.config.js
module.exports = {
  presets: [require("@mgc/tokens/tailwind-preset")],
  content: ["./src/**/*.{vue,js,ts}"],
}
```

Объедини пресет с текущей конфигурацией и оставь проекту его значение `content`. Прозрачность вида `bg-primary/50`
с переменными не работает, поэтому бери токены `*-soft`.

## Токены и шрифты

Если компоненты подключить нельзя, подключи только токены и шрифты:

```js
import "@mgc/tokens/tokens.css"
import "@mgc/tokens/fonts.css"
```

Webpack 4 не понимает поле `exports`: в нём пиши `@mgc/tokens/dist/tokens.css`, `@mgc/tokens/dist/fonts.css`
и `@mgc/tokens/dist/vuetify.js`. Цвета, скругления и тени бери из переменных: `var(--card)`, `var(--border)`, `var(--radius)`,
`var(--shadow-xs)`, `var(--module-strong)`.
