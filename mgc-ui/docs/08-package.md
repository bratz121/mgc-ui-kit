# @mgc/ui — UI-кит MGC GROUP одним пакетом

Компоненты React, токены, темы для Tailwind и Vuetify, токены для Figma — одна установка.

```bash
npm i @mgc/ui
```

Зависимости кита (Base UI, Recharts, TanStack Table, dnd-kit, lucide и др.) ставятся вместе с пакетом.
React 19 нужен только React-проектам: Vue-проектам пакет отдаёт CSS и темы без React.

## Настройка с помощью ИИ

Самый простой способ перевести проект на кит: на странице витрины «Установка → Настроить с помощью ИИ» выбрать модуль,
скопировать запрос и вставить его в ИИ-агент (Claude Code, Cursor, Copilot), открытый в папке проекта.

| Файл | Что в нём |
|---|---|
| `AGENTS.md` | 10 шагов от описи экранов до отчёта; у каждого шага есть условие «Готово» |
| `ai/react.md`, `ai/vue.md` | Подключение под стек; агент читает только файл своего стека. Во Vue он ставит `@mgc/ui-vue` или `@mgc/ui-vue2` |
| `ai/components.md` | Что на что менять, отличия Base UI, таблицы, статусы, графики |
| `ai/layout.md` | Места элементов на экране. Собирается из `docs/04-patterns.md`, руками не правится |

Файлы лежат в пакете (`node_modules/@mgc/ui/`) и на сайте (`/download/`). Адреса последних версий всех пакетов — в `/download/latest.json`, поле `packages`.
Исходники — `packages/ui/AGENTS.md` и `packages/ui/ai/`. Примеры кода в них должны собираться как есть: после правки
проверьте их в чистых проектах Vite и Next.js.

## Что внутри

| Импорт | Для чего |
|---|---|
| `@mgc/ui` | 400+ экспортов: компоненты shadcn/ui под MGC, `DataTable`, `StatCard`, `DatePicker`, `PlatformSidebar`, мобильные, `ModuleProvider`, `useIsMobile`, `cn` |
| `@mgc/ui/styles.css` | Готовые стили всех компонентов. Tailwind в проекте **не нужен** |
| `@mgc/ui/theme.css` | Тема для проектов **на Tailwind v4**: токены + утилиты (`bg-brand`, `text-module-strong`…) + компоненты кита |
| `@mgc/ui/tokens.css` | Только CSS-переменные (цвета, радиус, тени, акценты модулей). Для Vue, Vuetify и любого HTML |
| `@mgc/ui/fonts.css` | IBM Plex Sans / Mono — латиница и кириллица, файлы внутри пакета (работает без интернета) |
| `@mgc/ui/vuetify` | Темы Vuetify 2 и 3 (светлая/тёмная), цвета акцентов модулей |
| `@mgc/ui/tailwind-preset` | Пресет для проектов на Tailwind v3 |
| `@mgc/ui/figma-tokens.json` | Токены для плагина Tokens Studio в Figma |

Все цвета в `vuetify`, `tailwind-preset` и `figma-tokens.json` генерируются из `tokens.css` при сборке —
вручную их не правят.

## React без Tailwind (Vite, Next.js)

```tsx
// main.tsx / app/layout.tsx
import "@mgc/ui/styles.css"

import { Button, ModuleProvider, StatCard, Toaster } from "@mgc/ui"

export function App() {
  return (
    <ModuleProvider module="maintenance">
      <Button>Создать заявку</Button>
      <Toaster />
    </ModuleProvider>
  )
}
```

`styles.css` содержит базовые стили (сброс, фон, шрифт `body`) — подключайте один раз в корне.

## React + Tailwind v4

```css
/* globals.css */
@import "tailwindcss";
@import "@mgc/ui/theme.css";
```

Подключать `styles.css` не нужно: Tailwind проекта сам соберёт классы компонентов кита
(в `theme.css` есть `@source` на код пакета) и даст те же токены вашим разметкам:
`bg-module-soft`, `text-success`, `shadow-lg`, `font-mono`…

## Тёмная тема и акцент модуля

- Тёмная тема — класс `.dark` на `<html>`. `ThemeProvider` из пакета ставит его сам
  (`light` / `dark` / `system`), но можно переключать и своим кодом — `Toaster` следит за классом.
- Акцент модуля — атрибут `data-module` на корне (`andon`, `maintenance`, `plantReport`, `qrci`,
  `change`, `audits`, `planning`, `projects`, `claims`, `quotation`, `docs`, `drawings`, `infoboards`).
  В React — `ModuleProvider`; во Vue — `document.documentElement.dataset.module = "andon"`.

## Vue 2/3 + Vuetify

> Компоненты для Vue — в отдельных пакетах: Vue 3 — [09-vue.md](09-vue.md), Vue 2.7 — [10-vue2.md](10-vue2.md).
> Ниже описаны токены и темы, чтобы экраны на Vuetify были в цветах кита.

```js
// main.js
import "@mgc/ui/tokens.css"
import "@mgc/ui/fonts.css"
import { mgcVuetifyThemes } from "@mgc/ui/vuetify"

// Vuetify 3
createVuetify({ theme: { defaultTheme: "mgcLight", themes: mgcVuetifyThemes } })

// Vuetify 2
import { mgcVuetify2Themes } from "@mgc/ui/vuetify"
new Vuetify({ theme: { themes: mgcVuetify2Themes } })
```

В своих стилях — переменные: `var(--brand)`, `var(--border)`, `var(--module-strong)`.
Цвета модуля для Vuetify-компонентов: `mgcModuleColors.andon.light.strong`.

## Vue + Tailwind v3 (change-management)

```js
// tailwind.config.js
module.exports = {
  presets: [require("@mgc/ui/tailwind-preset")],
  content: ["./src/**/*.{vue,js,ts}"],
}
```

```js
// main.js
import "@mgc/ui/tokens.css"
import "@mgc/ui/fonts.css"
```

Цвета идут через CSS-переменные, поэтому `bg-primary/50` в v3 не сработает — берите `*-soft` токены.

## Figma

Плагин **Tokens Studio** → Load from file → `node_modules/@mgc/ui/dist/figma-tokens.json`
(или файл из витрины). Наборы: `brand`, `core`, `light`, `dark`, `modules`; темы «MGC · светлая» и «MGC · тёмная».

## Установка с сайта витрины (до публикации в Gitea)

Архив пакета лежит на сайте витрины, страница «Установка» показывает готовую команду:

```bash
npm i https://bratz121.github.io/mgc-ui-kit/download/mgc-ui-<версия>.tgz
```

Там же можно скачать отдельно `tokens.css`, `vuetify.js`, `tailwind-preset.cjs`, `figma-tokens.json`.

## Установка из Gitea

Пакет публикуется в npm-реестр Gitea организации. В проекте рядом с `package.json` — `.npmrc`:

```ini
@mgc:registry=https://<gitea-хост>/api/packages/<организация>/npm/
//<gitea-хост>/api/packages/<организация>/npm/:_authToken=${GITEA_NPM_TOKEN}
```

Токен (`read:package`) — в переменной окружения `GITEA_NPM_TOKEN`, не в репозитории.

## Сборка и публикация (для мейнтейнеров кита)

```bash
npm run build:lib     # packages/ui/dist: JS + типы, styles/theme/tokens/fonts.css, vuetify, preset, figma
npm run pack:lib      # все три пакета и примеры Vue; архивы — в dist-pack и public/download
npm run build:pages   # витрина для GitHub Pages (base /mgc-ui-kit/) вместе с файлами для скачивания
cd packages/ui && npm publish   # нужен .npmrc с токеном write:package
```

Опубликованную версию не меняйте: любая правка пакета — новый номер. У `@mgc/ui-vue` и `@mgc/ui-vue2` свои номера. Старые архивы всех пакетов (`download/mgc-ui*.tgz`) на сайте
сохраняйте: на них ссылаются lock-файлы проектов, и без архива `npm ci` упадёт.

Версия пакета берётся из `package.json` кита. Что изменилось — `CHANGELOG.md`.
Перед публикацией: `npm run build:vue-examples && npm run test:parity && npm run build && npm run lint && npm run test:e2e`,
тесты в `packages/ui-vue` и `packages/ui-vue2`, в обоих — ещё и `npm run test:consumer`.
