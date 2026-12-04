# UI-кит MGC GROUP

Дизайн-система для внутренних систем платформы «Производственный контур»:
Андон, Техобслуживание, Производственный отчёт, QRCI, Управление изменениями, Аудиты.

- **Стек:** React 19 · Vite · Tailwind CSS v4 · shadcn/ui (стиль `base-nova`, примитивы Base UI) · lucide-react · Recharts · TanStack Table · dnd-kit
- **Шрифты:** IBM Plex Sans + IBM Plex Mono
- **Темы:** светлая (по умолчанию) и тёмная
- **Бренд:** токены по брендбуку MGC GROUP (`../MGC_GROUP_identity_result_compressed (1).pdf`)

## Установка в проект

```bash
npm i @mgc/ui
```

```tsx
import "@mgc/ui/styles.css"
import { Button, DataTable, PlatformSidebar } from "@mgc/ui"
```

Vue/Vuetify, Tailwind v3/v4, Figma и установка из Gitea — [docs/08-package.md](docs/08-package.md).
Те же компоненты для Vue 3 — `@mgc/ui-vue` ([docs/09-vue.md](docs/09-vue.md)), для Vue 2.7 — `@mgc/ui-vue2` ([docs/10-vue2.md](docs/10-vue2.md)).
Примеры переключаются в шапке витрины: React / Vue 3 / Vue 2. Для Vue сначала выполните `npm run build:vue-examples`.

## Запуск витрины

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # проверка типов + сборка
npm run lint
npm run test:e2e   # автотесты: вёрстка, доступность, всплывающие окна (docs/07-testing.md)
npm run build:lib  # пакет @mgc/ui → packages/ui
```

Витрина — это одновременно и живая документация: каждый компонент показан в работе,
у каждого примера есть кнопка «Код» и правила «Делайте / Не делайте».

## Документация

| Документ | О чём |
|---|---|
| [docs/01-principles.md](docs/01-principles.md) | Принципы: для кого и как мы проектируем |
| [docs/02-tokens.md](docs/02-tokens.md) | Спецификация токенов: цвета, типографика, радиусы, отступы |
| [docs/03-components.md](docs/03-components.md) | Спецификация компонентов: назначение, варианты, состояния, правила |
| [docs/04-patterns.md](docs/04-patterns.md) | Паттерны: каркас приложения, дашборд, реестр, формы, статусы |
| [docs/05-integration.md](docs/05-integration.md) | Как подключить кит в React/Next.js и Vue 2/3-проекты |
| [docs/06-contributing.md](docs/06-contributing.md) | Как добавлять компоненты и менять токены |
| [docs/07-testing.md](docs/07-testing.md) | Автотесты Playwright + axe: что проверяют и как запускать |
| [docs/08-package.md](docs/08-package.md) | Пакет `@mgc/ui`: установка, Vue/Vuetify, Tailwind, Figma, публикация в Gitea |
| [docs/09-vue.md](docs/09-vue.md) | Пакет `@mgc/ui-vue`: компоненты для Vue 3, изолированная сборка рядом с Vuetify |
| [docs/10-vue2.md](docs/10-vue2.md) | Пакет `@mgc/ui-vue2`: те же компоненты для Vue 2.7 |
| [CHANGELOG.md](CHANGELOG.md) | История изменений |

## Структура

```
src/
  styles/tokens.css          ← ИСТОЧНИК ПРАВДЫ: все токены (не зависит от фреймворка)
  index.css                  ← Tailwind v4 + связка токенов с утилитами (@theme inline)
  components/
    ui/                      ← компоненты shadcn/ui (добавляются через CLI)
    brand/logo.tsx           ← логотип MGC GROUP (5 вариантов, currentColor)
    platform/                ← каркас приложения: PlatformSidebar, PlatformHeader, модули
    mgc/                     ← продуктовые: DataTable, StatCard, StatusBadge, TagInput, DatePicker,
                               ChartCard, WidgetBoard / KanbanBoard / SortableList
    mobile/                  ← мобильные: MobileHeader, BottomNav, ActionBar, Fab, Numpad…
  assets/platform/           ← плитки модулей и знак «ПК» (из pc_ui_kit)
  showcase/                  ← витрина-документация (не входит в кит)
  lib/                       ← точка входа пакета @mgc/ui (index.ts генерируется) и styles.css
packages/ui/                 ← пакет @mgc/ui: package.json + dist после npm run build:lib
scripts/                     ← генераторы: assets, точка входа, пакет, тема tweakcn
tests/e2e/                   ← автотесты Playwright
public/brand/                ← логотипы SVG
docs/                        ← спецификации
```

## Добавить компонент shadcn

В сети за прокси Node нужно явно разрешить использовать прокси из окружения:

```bash
NODE_USE_ENV_PROXY=1 npx shadcn@latest add accordion
```

После добавления — проверьте подписи на русском и добавьте раздел в
`docs/03-components.md` и пример на витрину. Подробнее — `docs/06-contributing.md`.
