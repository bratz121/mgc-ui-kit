# 05. Подключение в проекты

Проекты платформы на разных стеках:

| Проект | Стек | Как подключать |
|---|---|---|
| AdminPanel | Next.js 15 · React 19 · Tailwind 4 | Полностью: токены + компоненты |
| pk-planning, rfid | Vite · React 19 | Полностью: токены + компоненты (+ Tailwind 4) |
| change-management | Vue 2 · Tailwind 3 | Токены + Tailwind-пресет |
| Андон, Maintenance, plant, plant-report-group | Vue 2 · Vuetify 2 | Только токены (CSS-переменные) |
| qrci | Vue 3 | Токены (+ Tailwind по желанию) |

Во всех проектах кит ставится одним пакетом — `npm i @mgc/ui`. Подробно по каждому стеку,
установка из Gitea и публикация — [08-package.md](08-package.md).

| Стек | Подключение |
|---|---|
| React без Tailwind | `import "@mgc/ui/styles.css"` + компоненты из `@mgc/ui` |
| React + Tailwind v4 | `@import "tailwindcss"; @import "@mgc/ui/theme.css";` + компоненты из `@mgc/ui` |
| Vue + Vuetify 2/3 | `@mgc/ui/tokens.css`, `@mgc/ui/fonts.css`, темы из `@mgc/ui/vuetify` |
| Vue + Tailwind v3 | пресет `@mgc/ui/tailwind-preset` + `@mgc/ui/tokens.css` |

Next.js App Router: компоненты с хуками помечены `"use client"`; `styles.css` / `theme.css`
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
