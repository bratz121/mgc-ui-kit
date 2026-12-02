# Подключение: React 19 и Next.js

Типы пропсов — `node_modules/@mgc/ui/dist/**/*.d.ts`. При расхождении с этим файлом верны типы.

## 1. Стили: ровно один вариант

**Tailwind 4 в проекте есть.** Глобальный CSS:

```css
@import "tailwindcss";
@import "@mgc/ui/theme.css";
```

Удали из проекта собственные `@custom-variant dark` и токены с теми же именами (`--background`, `--primary`,
`--radius` и другие): кит задаёт их сам. Свои токены с другими именами сохрани.

**Tailwind в проекте нет.** Первой строкой точки входа, до стилей приложения: `import "@mgc/ui/styles.css"`.
В этом CSS есть только классы, которые использует сам кит. Свою разметку оформляй обычным CSS на переменных
кита: `var(--card)`, `var(--border)`, `var(--radius)`. Он также содержит сброс стилей браузера, поэтому после
подключения просмотри ещё не переведённые экраны.

**Tailwind 3.** Одноимённые классы третьей версии перекроют стили кита, поэтому вместе они не работают.
Предложи пользователю перейти на Tailwind 4 (`npx @tailwindcss/upgrade`). До его ответа кит не подключай.

Кит рассчитан на Chrome 111, Safari 16.4, Firefox 128 и новее. Проверь `browserslist`; если версии браузеров
на терминалах неизвестны, запиши вопрос в журнал.

## 2. Библиотеки, которые импортируешь сам

`toast` и тип `ColumnDef` бери из `@mgc/ui`: отдельная копия `sonner` показывать уведомления не будет.
`lucide-react` и `recharts` добавь в зависимости проекта, если импортируешь их напрямую. Диапазоны версий возьми
из `node_modules/@mgc/ui/package.json`.

## 3. Версия приложения из сборки

Среду задаёт переменная `VITE_APP_ENV` (в Next.js `NEXT_PUBLIC_APP_ENV`): `production`, `test` или `development`.
Пропиши её в настройках тестового стенда. Если доступа к ним нет, внеси это в отчёт: без переменной собранный
стенд считается рабочим и метки «Тест» на нём не будет.

**Vite.** Добавь в существующий `vite.config.ts`:

```ts
import { execSync } from "node:child_process"
import { readFileSync } from "node:fs"
import { defineConfig } from "vite"

const { version } = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf-8"))
let commit = ""
try {
  commit = execSync("git rev-parse --short HEAD", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim()
} catch {
  // сборка без git, например в Docker
}

export default defineConfig({
  define: {
    __APP_VERSION__: JSON.stringify(version),
    __BUILD_DATE__: JSON.stringify(new Date().toISOString()),
    __COMMIT__: JSON.stringify(commit),
  },
})
```

`src/app-version.ts`:

```ts
import type { AppEnvironment, VersionInfo } from "@mgc/ui"

declare const __APP_VERSION__: string
declare const __BUILD_DATE__: string
declare const __COMMIT__: string

export const APP_VERSION: VersionInfo = {
  version: __APP_VERSION__,
  buildDate: __BUILD_DATE__,
  commit: __COMMIT__ || undefined,
  environment: (import.meta.env.VITE_APP_ENV as AppEnvironment | undefined) ?? (import.meta.env.DEV ? "development" : "production"),
}
```

**Next.js.** В `next.config.ts` добавь в `env` значения `NEXT_PUBLIC_APP_VERSION`, `NEXT_PUBLIC_BUILD_DATE`
и `NEXT_PUBLIC_COMMIT`, вычисленные так же. В `app-version.ts` читай их из `process.env`, а для разработки
проверяй `process.env.NODE_ENV === "development"`.

## 4. Каркас

Один компонент на всё приложение. Значения бери из роутера, авторизации и настроек проекта.

```tsx
"use client"

import type { CSSProperties, ReactNode } from "react"
import {
  ModuleProvider,
  PlatformHeader,
  PlatformSidebar,
  SidebarInset,
  SidebarProvider,
  ThemeProvider,
  Toaster,
  useTheme,
  type PlatformModuleKey,
  type PlatformSidebarProps,
} from "@mgc/ui"

import { APP_VERSION } from "./app-version"

type AppShellProps = Pick<
  PlatformSidebarProps,
  "locationName" | "modules" | "pages" | "activePageId" | "onNavigate" | "onHome" | "user" | "onLogout"
> & {
  module: PlatformModuleKey
  /** Строка становится заголовком h1. Хлебные крошки передавай узлом, тогда h1 ставит сама страница. */
  title: ReactNode
  /** Общее для системы: поиск, уведомления, ModuleSwitcher. Действия страницы ставь у её заголовка. */
  headerActions?: ReactNode
  children: ReactNode
}

function Frame({ module, title, headerActions, children, ...sidebar }: AppShellProps) {
  const { theme, setTheme } = useTheme()
  return (
    <SidebarProvider style={{ "--sidebar-width": "22.5rem" } as CSSProperties}>
      <PlatformSidebar {...sidebar} currentModule={module} theme={theme} onThemeChange={setTheme} version={APP_VERSION} />
      <SidebarInset className="min-w-0">
        <PlatformHeader title={title} actions={headerActions} />
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}

export function AppShell(props: AppShellProps) {
  return (
    <ThemeProvider>
      <ModuleProvider module={props.module}>
        <Frame {...props} />
        <Toaster position="bottom-right" />
      </ModuleProvider>
    </ThemeProvider>
  )
}
```

- `modules` содержит модули площадки из конфигурации проекта (`{ key, url }`). Модуль без `url` скрыт, кроме текущего.
- `pages` содержит разделы текущего модуля: `{ id, title, group?, badge?, badgeTone? }`. Раздел, закрытый правами, в список не включай.
- `user` принимает `{ login, name?, role?, sessionRemaining? }`.
- Экраны входа и терминала без меню оборачивай в `ThemeProvider` и `ModuleProvider`, а внизу по центру ставь
  `<VersionBadge {...APP_VERSION} />`.

На `<html>` сразу поставь `lang="ru"` и `data-module="<ключ>"`: в `index.html` для Vite, в `app/layout.tsx` для
Next.js. Без атрибута первый кадр будет с красным акцентом. В Next.js добавь туда же `suppressHydrationWarning`:
класс темы появляется уже в браузере.

**Next.js: граница клиента.** Весь пакет помечен `"use client"`. Серверная страница может отображать его компоненты
с простыми пропсами. Файлы, где есть обработчики, описания колонок или вызовы `selectColumn()`, `niceTicks()`
и `toast()`, начинай с `"use client"`.
