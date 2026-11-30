import * as React from "react"
import {
  BoxIcon,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  PenToolIcon,
  FileCodeIcon,
  FileJsonIcon,
  PaletteIcon,
  TypeIcon,
  SparklesIcon,
} from "lucide-react"
import { cn } from "cn"
import { toast } from "sonner"

import { PLATFORM_MODULES, type PlatformModuleKey } from "@/components/platform/modules"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DocPage, DocSection, Mono } from "@/showcase/doc"

const VERSION = __KIT_VERSION__
/** Файлы для скачивания лежат на этом же сайте: public/download (собирает npm run pack:lib). */
const DOWNLOAD = `${import.meta.env.BASE_URL}download/`
const TARBALL = `mgc-ui-${VERSION}.tgz`
const tarballUrl = () => new URL(DOWNLOAD + TARBALL, window.location.href).href
/** Инструкция для ИИ-агента: исходник — packages/ui/AGENTS.md и packages/ui/ai/. */
const agentsUrl = () => new URL(`${DOWNLOAD}AGENTS.md`, window.location.href).href

/** Блок кода: шапка с подписью и кнопкой «Скопировать», код прокручивается отдельно. */
function Code({ children, label = "Терминал", wrap }: { children: string; label?: string; wrap?: boolean }) {
  const [copied, setCopied] = React.useState(false)
  const text = children.trim()
  return (
    <div className="min-w-0 overflow-hidden rounded-lg border bg-muted/40">
      <div className="flex items-center justify-between gap-2 border-b py-1 pr-1 pl-4">
        <span className="truncate font-mono text-[11px] text-muted-foreground">{label}</span>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={`Скопировать: ${label}`}
          onClick={() => {
            navigator.clipboard?.writeText(text)
            setCopied(true)
            toast.success("Скопировано")
            setTimeout(() => setCopied(false), 1500)
          }}
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
        </Button>
      </div>
      <pre
        // прокручиваемый код листается и с клавиатуры
        tabIndex={0}
        aria-label={label}
        className={cn(
          "overflow-x-auto p-4 font-mono text-[13px] leading-relaxed outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
          wrap && "break-words whitespace-pre-wrap"
        )}
      >
        <code>{text}</code>
      </pre>
    </div>
  )
}

/* ── Настройка с помощью ИИ ── */

const MODULE_ITEMS: { value: PlatformModuleKey | null; label: string }[] = [
  { value: null, label: "Пусть ИИ определит сам" },
  ...Object.values(PLATFORM_MODULES)
    .filter((m) => m.key !== "uiKit")
    .map((m) => ({ value: m.key, label: m.key === "platform" ? "Другая система (общий акцент)" : m.name })),
]

function aiPrompt(module: PlatformModuleKey | null, installed: boolean) {
  const moduleLine = module
    ? `Модуль: ${module}${module === "platform" ? "" : ` (${PLATFORM_MODULES[module].name})`}`
    : "Модуль: определи по проекту; если однозначно не получается, спроси меня"
  return [
    "Переведи весь интерфейс этого проекта на UI-кит MGC GROUP (@mgc/ui).",
    "",
    installed
      ? "Инструкция: node_modules/@mgc/ui/AGENTS.md (пакет уже установлен)."
      : `Инструкция: ${agentsUrl()}\nФайлы ai/… из неё лежат на сайте в той же папке.`,
    "Прочитай инструкцию целиком и выполни все шаги по порядку, от описи до отчёта. Следующий шаг начинай, когда выполнено условие «Готово» текущего.",
    "",
    moduleLine,
    ...(installed ? [] : [`Пакет: ${tarballUrl()} (поставь пакетным менеджером проекта)`]),
    "",
    "Меняй только внешний вид: данные, маршруты, права и логика остаются прежними. Переведи все экраны, а не только пример. В конце дай отчёт из шага 10.",
  ].join("\n")
}

function AiSetup() {
  const [module, setModule] = React.useState<PlatformModuleKey | null>(null)
  return (
    <div className="grid max-w-3xl gap-5">
      <Field className="max-w-sm">
        <FieldLabel htmlFor="ai-module">Модуль, к которому относится проект</FieldLabel>
        <Select items={MODULE_ITEMS} value={module} onValueChange={(v) => setModule(v as PlatformModuleKey | null)}>
          <SelectTrigger id="ai-module" className="w-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {MODULE_ITEMS.map((m) => <SelectItem key={m.label} value={m.value}>{m.label}</SelectItem>)}
            </SelectGroup>
          </SelectContent>
        </Select>
        <FieldDescription>От модуля зависит цвет-акцент интерфейса. Выбор сразу попадает в запрос.</FieldDescription>
      </Field>

      <Tabs defaultValue="online">
        <TabsList className="group-data-horizontal/tabs:h-auto max-sm:grid max-sm:w-full max-sm:[&>[role=tab]]:w-full [&>[role=tab]]:min-h-7">
          <TabsTrigger value="online">У ИИ есть интернет</TabsTrigger>
          <TabsTrigger value="installed">Пакет уже установлен</TabsTrigger>
        </TabsList>
        <TabsContent value="online" className="pt-3">
          <Code label="Запрос для ИИ" wrap>{aiPrompt(module, false)}</Code>
        </TabsContent>
        <TabsContent value="installed" className="pt-3">
          <p className="mb-3 text-sm text-muted-foreground">
            Если у ИИ нет доступа к этому сайту, поставьте пакет сами (команда ниже, в «Откуда брать»). Инструкция лежит внутри пакета.
          </p>
          <Code label="Запрос для ИИ" wrap>{aiPrompt(module, true)}</Code>
        </TabsContent>
      </Tabs>

      <Steps>
        <Step title="Откройте папку проекта в Claude Code, Cursor, Copilot или другом ИИ-агенте">
          <p className="text-sm text-muted-foreground">
            Нужен агент, который сам правит файлы и запускает команды. Обычный чат без доступа к проекту не подойдёт.
            Сначала сохраните незаконченную работу в git.
          </p>
        </Step>
        <Step title="Вставьте запрос">
          <p className="text-sm text-muted-foreground">
            ИИ составит список всех экранов, поставит пакет, подключит стили, шрифты, темы и акцент модуля. Затем соберёт каркас
            (меню, шапка, пользователь с ролью, выход, версия) и переведёт экраны по одному. Лишние старые стили и библиотеки
            он удалит, проверит результат и добавит правила кита в проект, чтобы новые экраны тоже делались на ките.
          </p>
        </Step>
        <Step title="Ответьте на вопросы, если они появятся">
          <p className="text-sm text-muted-foreground">
            ИИ спросит о незакоммиченных изменениях, непонятном модуле или переходе на новую мажорную версию React, Next.js,
            Vue либо Tailwind.
          </p>
        </Step>
        <Step title="Проверьте отчёт и экраны перед публикацией">
          <p className="text-sm text-muted-foreground">
            Список экранов и их состояние ИИ ведёт в <Mono>docs/mgc-ui-migration.md</Mono>. Большой проект может не поместиться
            в один сеанс. Тогда отправьте тот же запрос ещё раз: ИИ продолжит с незавершённой строки.
          </p>
        </Step>
      </Steps>

      <Alert>
        <SparklesIcon />
        <AlertTitle>Vue-проекты</AlertTitle>
        <AlertDescription>
          Компоненты пакета написаны на React. Во Vue ИИ подключит токены, шрифты и темы, а существующие компоненты проекта
          оформит по правилам кита.
        </AlertDescription>
      </Alert>
    </div>
  )
}

function Steps({ children }: { children: React.ReactNode }) {
  return <ol className="flex max-w-3xl flex-col gap-5 [counter-reset:step]">{children}</ol>
}

function Step({ title, children }: { title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <li className="flex min-w-0 gap-3 [counter-increment:step] before:flex before:size-6 before:shrink-0 before:items-center before:justify-center before:rounded-full before:bg-foreground before:text-xs before:font-semibold before:text-background before:content-[counter(step)]">
      <div className="flex min-w-0 flex-1 flex-col gap-2.5 pt-0.5">
        <p className="text-sm font-medium">{title}</p>
        {children}
      </div>
    </li>
  )
}

const FILES: { file: string; title: string; description: string; icon: React.ReactNode }[] = [
  { file: TARBALL, title: "Пакет @mgc/ui", description: "Всё сразу: компоненты, стили, токены, темы. Ставится через npm i", icon: <BoxIcon /> },
  { file: "AGENTS.md", title: "Инструкция для ИИ", description: "По ней ИИ-агент сам настраивает кит в проекте. Есть и внутри пакета", icon: <SparklesIcon /> },
  { file: "tokens.css", title: "Токены CSS", description: "Только переменные: цвета, радиус, тени, акценты модулей. Для Vue и любого HTML", icon: <PaletteIcon /> },
  { file: "vuetify.js", title: "Темы Vuetify 2/3", description: "Светлая и тёмная тема, цвета модулей", icon: <FileCodeIcon /> },
  { file: "tailwind-preset.cjs", title: "Пресет Tailwind v3", description: "Цвета, радиусы, тени и шрифты кита для tailwind.config.js", icon: <FileCodeIcon /> },
  { file: "figma-tokens.json", title: "Токены для Figma", description: "Плагин Tokens Studio: наборы brand, core, light, dark, modules", icon: <PenToolIcon /> },
  { file: "mgc.json", title: "Тема shadcn / tweakcn", description: "Реестр shadcn: npx shadcn add <ссылка> — только тема, без компонентов", icon: <FileJsonIcon /> },
]

export function InstallPage() {
  // витрина — SPA без SSR, адрес сайта известен сразу
  const url = tarballUrl()

  return (
    <DocPage
      title="Установка"
      lead={
        <>
          Кит — один npm-пакет <Mono>@mgc/ui</Mono>. Ставится одной командой. Подключается в React, Next.js и Vue-проекты,
          из него же берутся темы Vuetify, пресет Tailwind и токены для Figma.
        </>
      }
    >
      <DocSection
        title="Настроить с помощью ИИ"
        description="Самый простой способ: скопируйте запрос и вставьте его в ИИ-агент, открытый в папке проекта. Он установит кит и переведёт на него весь интерфейс. Остальные разделы страницы нужны для ручной настройки."
      >
        <AiSetup />
      </DocSection>

      <DocSection
        title="Откуда брать"
        description="Пока пакет не опубликован в Gitea, его можно поставить прямо с этого сайта — по ссылке на архив."
      >
        <div className="grid max-w-3xl gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="font-mono">v{VERSION}</Badge>
            <span className="text-sm text-muted-foreground">текущая версия · что изменилось — в CHANGELOG.md репозитория</span>
          </div>
          <Code label="С сайта кита — работает уже сейчас">{`npm i ${url}`}</Code>
          <Code label="Из npm-реестра Gitea — после публикации">{`npm i @mgc/ui`}</Code>
          <Alert>
            <AlertTitle>Зависимости ставятся сами</AlertTitle>
            <AlertDescription>
              Base UI, Recharts, TanStack Table, dnd-kit, lucide и остальное npm скачает вместе с пакетом из обычного реестра.
              За корпоративным прокси нужен настроенный <Mono>npm config set proxy</Mono>.
            </AlertDescription>
          </Alert>
        </div>
      </DocSection>

      <DocSection title="Подключение в проект" description="Выберите стек проекта — шаги для него.">
        <Tabs defaultValue="react" className="max-w-3xl">
          <TabsList className="grid w-full grid-cols-2 gap-0.5 group-data-horizontal/tabs:h-auto sm:grid-cols-3 lg:flex lg:w-fit [&>[role=tab]]:h-7">
            <TabsTrigger value="react">React</TabsTrigger>
            <TabsTrigger value="tailwind">React + Tailwind 4</TabsTrigger>
            <TabsTrigger value="next">Next.js</TabsTrigger>
            <TabsTrigger value="vuetify">Vue + Vuetify</TabsTrigger>
            <TabsTrigger value="tw3">Vue + Tailwind 3</TabsTrigger>
            <TabsTrigger value="figma">Figma</TabsTrigger>
          </TabsList>

          <TabsContent value="react" className="pt-5">
            <p className="mb-5 text-sm text-muted-foreground">
              Vite + React 19 без Tailwind: pk-planning, rfid. Стили кита уже скомпилированы — Tailwind ставить не нужно.
            </p>
            <Steps>
              <Step title="Установите пакет">
                <Code>{`npm i ${url}`}</Code>
              </Step>
              <Step title="Подключите стили один раз — в точке входа">
                <Code label="src/main.tsx">{`import "@mgc/ui/styles.css"`}</Code>
              </Step>
              <Step title="Используйте компоненты">
                <Code label="src/App.tsx">{`import { Button, ModuleProvider, StatCard, Toaster } from "@mgc/ui"

export function App() {
  return (
    <ModuleProvider module="planning">
      <StatCard label="Выполнение плана" value={94} unit="%" />
      <Button>Создать заявку</Button>
      <Toaster />
    </ModuleProvider>
  )
}`}</Code>
              </Step>
            </Steps>
          </TabsContent>

          <TabsContent value="tailwind" className="pt-5">
            <p className="mb-5 text-sm text-muted-foreground">
              Проект уже на Tailwind v4. Вместо готовых стилей — тема: ваши классы получают токены кита
              (<Mono>bg-module-soft</Mono>, <Mono>text-success</Mono>, <Mono>shadow-lg</Mono>), а Tailwind сам соберёт классы компонентов.
            </p>
            <Steps>
              <Step title="Установите пакет">
                <Code>{`npm i ${url}`}</Code>
              </Step>
              <Step title="Подключите тему после tailwindcss">
                <Code label="src/index.css">{`@import "tailwindcss";
@import "@mgc/ui/theme.css";`}</Code>
              </Step>
              <Step title="styles.css не подключайте — иначе стили будут дважды" />
            </Steps>
          </TabsContent>

          <TabsContent value="next" className="pt-5">
            <p className="mb-5 text-sm text-muted-foreground">AdminPanel: Next.js App Router + Tailwind 4.</p>
            <Steps>
              <Step title="Установите пакет">
                <Code>{`npm i ${url}`}</Code>
              </Step>
              <Step title="Тема — в глобальном CSS">
                <Code label="app/globals.css">{`@import "tailwindcss";
@import "@mgc/ui/theme.css";`}</Code>
              </Step>
              <Step title="Тема и провайдеры — в корневом layout">
                <Code label="app/layout.tsx">{`import "./globals.css"
import { ThemeProvider, Toaster } from "@mgc/ui"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" data-module="maintenance" suppressHydrationWarning>
      <body>
        <ThemeProvider defaultTheme="system">
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}`}</Code>
              </Step>
              <Step title={<>Весь пакет помечен <Mono>"use client"</Mono>: компоненты можно ставить на серверные страницы. Файлы с обработчиками и описанием колонок начинайте с <Mono>"use client"</Mono></>} />
            </Steps>
          </TabsContent>

          <TabsContent value="vuetify" className="pt-5">
            <p className="mb-5 text-sm text-muted-foreground">
              Андон, Техобслуживание, plant, plant-report-group. React не нужен — берутся только токены, шрифты и темы.
            </p>
            <Steps>
              <Step title="Установите пакет">
                <Code>{`npm i ${url}`}</Code>
              </Step>
              <Step title="Подключите токены и шрифты">
                <Code label="src/main.js">{`import "@mgc/ui/tokens.css"
import "@mgc/ui/fonts.css"`}</Code>
              </Step>
              <Step title="Подключите тему Vuetify">
                <Code label="src/plugins/vuetify.js — Vuetify 3">{`import { createVuetify } from "vuetify"
import { mgcVuetifyThemes } from "@mgc/ui/vuetify"

export default createVuetify({
  theme: { defaultTheme: "mgcLight", themes: mgcVuetifyThemes },
})`}</Code>
                <Code label="src/plugins/vuetify.js — Vuetify 2">{`import Vuetify from "vuetify/lib"
import { mgcVuetify2Themes } from "@mgc/ui/vuetify"

export default new Vuetify({ theme: { themes: mgcVuetify2Themes } })`}</Code>
              </Step>
              <Step title="В своих стилях — переменные кита">
                <Code label="*.vue / *.scss">{`.card { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); }
.active::before { background: var(--module-strong); }`}</Code>
              </Step>
            </Steps>
          </TabsContent>

          <TabsContent value="tw3" className="pt-5">
            <p className="mb-5 text-sm text-muted-foreground">change-management: Vue + Tailwind 3.</p>
            <Steps>
              <Step title="Установите пакет">
                <Code>{`npm i ${url}`}</Code>
              </Step>
              <Step title="Добавьте пресет">
                <Code label="tailwind.config.js">{`module.exports = {
  presets: [require("@mgc/ui/tailwind-preset")],
  content: ["./src/**/*.{vue,js,ts}"],
}`}</Code>
              </Step>
              <Step title="Подключите токены и шрифты">
                <Code label="src/main.js">{`import "@mgc/ui/tokens.css"
import "@mgc/ui/fonts.css"`}</Code>
              </Step>
              <Step title={<>Прозрачность через <Mono>/50</Mono> в v3 с переменными не работает — используйте токены <Mono>*-soft</Mono></>} />
            </Steps>
          </TabsContent>

          <TabsContent value="figma" className="pt-5">
            <Steps>
              <Step title="Скачайте токены">
                <div>
                  <Button variant="outline" nativeButton={false} render={<a href={`${DOWNLOAD}figma-tokens.json`} download />}>
                    <DownloadIcon data-icon="inline-start" />
                    figma-tokens.json
                  </Button>
                </div>
              </Step>
              <Step title="Figma → плагин Tokens Studio → Tools → Load from file" />
              <Step title="Включите тему «MGC · светлая» или «MGC · тёмная»" />
            </Steps>
          </TabsContent>
        </Tabs>
      </DocSection>

      <DocSection
        title="Тёмная тема и акцент модуля"
        description="Одинаково во всех стеках: класс и атрибут на <html>."
      >
        <div className="grid max-w-3xl gap-4 md:grid-cols-2">
          <Code label="Тёмная тема">{`document.documentElement.classList.add("dark")
// React: <ThemeProvider> делает это сам`}</Code>
          <Code label="Акцент модуля">{`document.documentElement.dataset.module = "andon"
// React: <ModuleProvider module="andon">`}</Code>
        </div>
      </DocSection>

      <DocSection
        title="Файлы для скачивания"
        description="Если пакет поставить нельзя — нужные части можно скачать отдельно."
      >
        <ItemGroup className="max-w-3xl gap-2">
          {FILES.map((f) => (
            <Item key={f.file} variant="outline" size="sm">
              <ItemMedia variant="icon">{f.icon}</ItemMedia>
              <ItemContent>
                <ItemTitle>{f.title}</ItemTitle>
                <ItemDescription>{f.description}</ItemDescription>
              </ItemContent>
              <ItemActions className="max-sm:basis-full">
                <Button variant="outline" size="sm" className="max-sm:w-full" nativeButton={false} render={<a href={DOWNLOAD + f.file} download />}>
                  <DownloadIcon data-icon="inline-start" />
                  <span className="font-mono text-xs">{f.file}</span>
                </Button>
              </ItemActions>
            </Item>
          ))}
          <Item variant="outline" size="sm">
            <ItemMedia variant="icon"><TypeIcon /></ItemMedia>
            <ItemContent>
              <ItemTitle>Шрифты IBM Plex Sans и Mono</ItemTitle>
              <ItemDescription>Внутри пакета (@mgc/ui/fonts.css), отдельно не нужны. Лицензия OFL 1.1</ItemDescription>
            </ItemContent>
          </Item>
        </ItemGroup>
      </DocSection>

      <DocSection title="Что внутри пакета">
        <div className="grid max-w-3xl gap-2 text-sm">
          {[
            ["@mgc/ui", "Компоненты React и хуки: Button, DataTable, DatePicker, PlatformSidebar, мобильные…"],
            ["@mgc/ui/styles.css", "Готовые стили всех компонентов — для проектов без Tailwind"],
            ["@mgc/ui/theme.css", "Тема для Tailwind v4: токены, утилиты, классы компонентов"],
            ["@mgc/ui/tokens.css", "Только CSS-переменные"],
            ["@mgc/ui/fonts.css", "IBM Plex Sans / Mono, латиница и кириллица"],
            ["@mgc/ui/vuetify", "Темы Vuetify 2/3 и цвета модулей"],
            ["@mgc/ui/tailwind-preset", "Пресет Tailwind v3"],
            ["@mgc/ui/figma-tokens.json", "Токены Tokens Studio"],
            ["AGENTS.md и ai/", "Инструкция для ИИ: шаги, стеки, замена компонентов, места элементов (в node_modules/@mgc/ui)"],
          ].map(([path, what]) => (
            <div key={path} className="grid gap-1 border-b pb-2 sm:grid-cols-[16rem_1fr] sm:gap-4">
              <Mono>{path}</Mono>
              <span className="text-muted-foreground">{what}</span>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection title="Если что-то не так">
        <div className="grid max-w-3xl gap-3 text-sm">
          {[
            ["Компоненты без стилей", "Не подключён styles.css (или theme.css в проектах на Tailwind 4)."],
            ["Стили применились дважды, отступы «поехали»", "Подключены и styles.css, и theme.css — оставьте один."],
            ["Шрифт системный, не Plex", "Во Vue-проектах не подключён @mgc/ui/fonts.css."],
            ["Акцент красный, а не цвет модуля", "Нет data-module на <html> (или ModuleProvider в React)."],
            ["npm не может скачать зависимости", "Настройте прокси: npm config set proxy http://… и https-proxy."],
          ].map(([q, a]) => (
            <div key={q} className="rounded-lg border p-4">
              <p className="font-medium">{q}</p>
              <p className="mt-1 text-muted-foreground">{a}</p>
            </div>
          ))}
        </div>
      </DocSection>
    </DocPage>
  )
}
