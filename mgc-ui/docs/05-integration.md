# 05. Подключение в проекты

Проекты платформы на разных стеках:

| Проект | Стек | Как подключать |
|---|---|---|
| AdminPanel | Next.js 15 · React 19 · Tailwind 4 | Полностью: токены + компоненты |
| pk-planning, rfid | Vite · React 19 | Полностью: токены + компоненты (+ Tailwind 4) |
| change-management | Vue 2.7 · Vuetify 2 · Tailwind 3 | Полностью: `@mgc/ui-vue2` |
| Андон, Maintenance, plant, plant-report-group | Vue 2.7 · Vuetify 2 | Полностью: `@mgc/ui-vue2`, можно по одному экрану |
| qrci | Vue 3 · Vuetify 3 | Полностью: `@mgc/ui-vue/isolated`. Сначала обновить Vue с 3.4 до 3.5.22 или новее |

React-проекту нужен пакет `@mgc/ui`. Vue-проекту — `@mgc/tokens` (токены, шрифты, темы, без зависимостей) и `@mgc/ui-vue` или `@mgc/ui-vue2`:
[09-vue.md](09-vue.md), [10-vue2.md](10-vue2.md). Подробно по каждому стеку,
установка из Gitea и публикация — [08-package.md](08-package.md).

| Стек | Подключение |
|---|---|
| React без Tailwind | `import "@mgc/ui/styles.css"` + компоненты из `@mgc/ui` |
| React + Tailwind v4 | `@import "tailwindcss"; @import "@mgc/ui/theme.css";` + компоненты из `@mgc/ui` |
| Vue 3 + Tailwind v4 | `@mgc/ui-vue/theme.css` + компоненты из `@mgc/ui-vue` |
| Vue 3 + Vuetify и другие стили | `@mgc/ui-vue/isolated.css` + компоненты из `@mgc/ui-vue/isolated` |
| Vue 2.7 | `@mgc/ui-vue2/styles.css` + компоненты из `@mgc/ui-vue2` |
| Экраны, которые ещё на Vuetify | темы из `@mgc/tokens/vuetify` |
| Vue + Tailwind v3 | пресет `@mgc/tokens/tailwind-preset` + `@mgc/tokens/tokens.css` |

Next.js App Router: весь пакет помечен `"use client"`; `styles.css` / `theme.css`
подключаются в корневом `layout.tsx`.

## Связь с pc_ui_kit (ДС ГК Туран)

В Vue-проектах сейчас вендорится `pc_ui_kit` (Bootstrap 5.3, Inter, бренд `#B22029`).
Отличия этого кита:

| | pc_ui_kit | UI-кит MGC |
|---|---|---|
| Основа | Bootstrap 5.3 | Tailwind 4 + shadcn/ui |
| Шрифт | Inter | IBM Plex Sans + Mono (брендбук MGC) |
| Красный | `#B22029` (Pantone 7621 C) | `#EC0000` (брендбук MGC, стр. 6) |
| Основная кнопка | красная (`--pc-brand`) | графитовая; красный — сигнальный |
| Тёмная тема | нет (добавлена локально) | есть |

Каркас (боковое меню, плитки модулей, шапка) сохранён таким же, как в текущих проектах.
Какой красный считать эталонным — решение владельца бренда; меняется одной переменной `--mgc-red`.
