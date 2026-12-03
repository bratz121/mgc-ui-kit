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
import { frameworkOf, useFramework, type Framework } from "@/showcase/framework"

const VERSION = __KIT_VERSION__
/** Файлы для скачивания лежат на этом же сайте: public/download (собирает npm run pack:lib). */
const DOWNLOAD = `${import.meta.env.BASE_URL}download/`
const TARBALL = `mgc-ui-${VERSION}.tgz`
const TOKENS_TARBALL = `mgc-tokens-${__TOKENS_VERSION__}.tgz`
const VUE_TARBALL = { vue3: `mgc-ui-vue-${__VUE_VERSIONS__.vue3}.tgz`, vue2: `mgc-ui-vue2-${__VUE_VERSIONS__.vue2}.tgz` }
const fileUrl = (file: string) => new URL(DOWNLOAD + file, window.location.href).href
/** Адреса архивов для фреймворка: Vue-пакетам нужен ещё и @mgc/tokens — токены, шрифты, темы (без React). */
const packageUrls = (framework: Framework) => (framework === "react" ? [fileUrl(TARBALL)] : [fileUrl(TOKENS_TARBALL), fileUrl(VUE_TARBALL[framework])])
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

function aiPrompt(framework: Framework, module: PlatformModuleKey | null, installed: boolean) {
  const moduleLine = module
    ? `Модуль: ${module}${module === "platform" ? "" : ` (${PLATFORM_MODULES[module].name})`}`
    : "Модуль: определи по проекту; если однозначно не получается, спроси меня"
  return [
    `Переведи весь интерфейс этого проекта на UI-кит MGC GROUP (${frameworkOf(framework).pkg}).`,
    "",
    installed
      ? `Инструкция: node_modules/@mgc/${framework === "react" ? "ui" : "tokens"}/AGENTS.md (${framework === "react" ? "пакет уже установлен" : "пакеты уже установлены"}).`
      : `Инструкция: ${agentsUrl()}\nФайлы ai/… из неё лежат на сайте в той же папке.`,
    "Прочитай инструкцию целиком и выполни все шаги по порядку, от описи до отчёта. Следующий шаг начинай, когда выполнено условие «Готово» текущего.",
    "",
    moduleLine,
    `Фреймворк: ${frameworkOf(framework).label}`,
    ...(installed ? [] : [`Поставь пакетным менеджером проекта: ${packageUrls(framework).join(" ")}`]),
    "",
    "Меняй только внешний вид: данные, маршруты, права и логика остаются прежними. Переведи все экраны, а не только пример. В конце дай отчёт из шага 10.",
  ].join("\n")
}

function AiSetup({ framework }: { framework: Framework }) {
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
          <Code label="Запрос для ИИ" wrap>{aiPrompt(framework, module, false)}</Code>
        </TabsContent>
        <TabsContent value="installed" className="pt-3">
          <p className="mb-3 text-sm text-muted-foreground">
            Если у ИИ нет доступа к этому сайту, поставьте пакет сами (команда ниже, в «Откуда брать»). Инструкция лежит внутри пакета.
          </p>
          <Code label="Запрос для ИИ" wrap>{aiPrompt(framework, module, true)}</Code>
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

      {framework !== "react" && (
        <Alert>
          <SparklesIcon />
          <AlertTitle>{frameworkOf(framework).label}: настоящие компоненты</AlertTitle>
          <AlertDescription>
            {framework === "vue2"
              ? "Нужна Vue 2.7.14 или новее. Кит работает рядом с Vuetify, поэтому экраны можно переводить по одному."
              : "Нужна Vue 3.5.22 или новее (QRCI сейчас на 3.4, его нужно обновить). С Vuetify используется изолированная сборка, экраны можно переводить по одному."}
          </AlertDescription>
        </Alert>
      )}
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
  { file: TOKENS_TARBALL, title: "Пакет @mgc/tokens", description: "Токены, шрифты, темы Tailwind и Vuetify — без зависимостей. Нужен Vue-проектам", icon: <BoxIcon /> },
  { file: VUE_TARBALL.vue3, title: "Пакет @mgc/ui-vue", description: "Компоненты для Vue 3. Ставится вместе с @mgc/tokens", icon: <BoxIcon /> },
  { file: VUE_TARBALL.vue2, title: "Пакет @mgc/ui-vue2", description: "Те же компоненты для Vue 2.7. Ставится вместе с @mgc/tokens", icon: <BoxIcon /> },
  { file: "AGENTS.md", title: "Инструкция для ИИ", description: "По ней ИИ-агент сам настраивает кит в проекте. Есть и внутри пакета", icon: <SparklesIcon /> },
  { file: "tokens.css", title: "Токены CSS", description: "Только переменные: цвета, радиус, тени, акценты модулей. Для Vue и любого HTML", icon: <PaletteIcon /> },
  { file: "vuetify.js", title: "Темы Vuetify 2/3", description: "Светлая и тёмная тема, цвета модулей", icon: <FileCodeIcon /> },
  { file: "tailwind-preset.cjs", title: "Пресет Tailwind v3", description: "Цвета, радиусы, тени и шрифты кита для tailwind.config.js", icon: <FileCodeIcon /> },
  { file: "figma-tokens.json", title: "Токены для Figma", description: "Плагин Tokens Studio: наборы brand, core, light, dark, modules", icon: <PenToolIcon /> },
  { file: "mgc.json", title: "Тема shadcn / tweakcn", description: "Реестр shadcn: npx shadcn add <ссылка> — только тема, без компонентов", icon: <FileJsonIcon /> },
]

export function InstallPage() {
  const { framework } = useFramework()
  // витрина — SPA без SSR, адрес сайта известен сразу
  const url = packageUrls("react")[0]
  const install = `npm i ${packageUrls(framework).join(" ")}`
  const { label, pkg } = frameworkOf(framework)

  return (
    <DocPage
      title="Установка"
      lead={
        <>
          Кит есть для React, Vue 3 и Vue 2. Сейчас показана установка для {label}: пакет <Mono>{pkg}</Mono>
          {framework === "react" ? "" : " и @mgc/tokens, из которого берутся токены, шрифты и темы"}. Другую версию выберите в шапке.
        </>
      }
    >
      <DocSection
        title="Настроить с помощью ИИ"
        description="Самый простой способ: скопируйте запрос и вставьте его в ИИ-агент, открытый в папке проекта. Он установит кит и переведёт на него весь интерфейс. Остальные разделы страницы нужны для ручной настройки."
      >
        <AiSetup framework={framework} />
      </DocSection>

      <DocSection
        title="Откуда брать"
        description="Пока пакет не опубликован в Gitea, его можно поставить прямо с этого сайта — по ссылке на архив."
      >
        <div className="grid max-w-3xl gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="font-mono">{pkg} {framework === "react" ? VERSION : __VUE_VERSIONS__[framework]}</Badge>
            <span className="text-sm text-muted-foreground">текущая версия · что изменилось — в CHANGELOG.md репозитория</span>
          </div>
          <Code label="С сайта кита">{install}</Code>
          <Code label="Из npm-реестра Gitea — после публикации">{framework === "react" ? "npm i @mgc/ui" : `npm i @mgc/tokens ${pkg}`}</Code>
          <Alert>
            <AlertTitle>Зависимости ставятся сами</AlertTitle>
            <AlertDescription>
              {framework === "vue2"
                ? "Всё, что нужно киту, уже внутри пакета. "
                : `${framework === "react" ? "Base UI, Recharts" : "Reka UI, vccs (графики)"}, TanStack Table, dnd-kit, lucide и остальное npm скачает вместе с пакетом из обычного реестра. `}
              За корпоративным прокси нужен настроенный <Mono>npm config set proxy</Mono>.
            </AlertDescription>
          </Alert>
        </div>
      </DocSection>

      <DocSection title="Подключение в проект" description="Выберите стек проекта — шаги для него.">
        {/* key: при смене фреймворка открывается его первая вкладка */}
        <Tabs key={framework} defaultValue={framework} className="max-w-3xl">
          <TabsList className="grid w-full grid-cols-2 gap-0.5 group-data-horizontal/tabs:h-auto sm:grid-cols-3 lg:flex lg:w-fit [&>[role=tab]]:h-7">
            {framework === "react" && (
              <>
                <TabsTrigger value="react">React</TabsTrigger>
                <TabsTrigger value="tailwind">React + Tailwind 4</TabsTrigger>
                <TabsTrigger value="next">Next.js</TabsTrigger>
              </>
            )}
            {framework === "vue3" && (
              <>
                <TabsTrigger value="vue3">Vue 3 + Tailwind 4</TabsTrigger>
                <TabsTrigger value="isolated">Vue 3 + Vuetify</TabsTrigger>
              </>
            )}
            {framework === "vue2" && <TabsTrigger value="vue2">Vue 2 + Vuetify</TabsTrigger>}
            {framework !== "react" && <TabsTrigger value="themes">Темы Vuetify и Tailwind 3</TabsTrigger>}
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

          <TabsContent value="vue3" className="pt-5">
            <p className="mb-5 text-sm text-muted-foreground">Новый проект или проект, где уже есть Tailwind 4.</p>
            <Steps>
              <Step title="Установите пакеты"><Code>{install}</Code></Step>
              <Step title="Подключите тему после tailwindcss">
                <Code label="src/style.css">{`@import "tailwindcss";
@import "@mgc/ui-vue/theme.css";`}</Code>
              </Step>
              <Step title="Используйте компоненты">
                <Code label="src/App.vue">{`<script setup>
import { Button, ModuleProvider, StatCard, Toaster } from "@mgc/ui-vue"
</script>

<template>
  <ModuleProvider module="qrci">
    <StatCard label="Выполнение плана" :value="94" unit="%" />
    <Button>Создать заявку</Button>
    <Toaster />
  </ModuleProvider>
</template>`}</Code>
              </Step>
            </Steps>
          </TabsContent>

          <TabsContent value="isolated" className="pt-5">
            <p className="mb-5 text-sm text-muted-foreground">
              QRCI и другие проекты с Vuetify, Tailwind 3 или своими стилями. Стили кита и проекта не влияют друг на друга.
            </p>
            <Steps>
              <Step title="Обновите Vue до 3.5.22 или новее и установите пакеты">
                <Code>{`npm i vue@^3.5.22`}</Code>
                <Code label="Пакеты кита">{install}</Code>
              </Step>
              <Step title="Подключите изолированные стили">
                <Code label="src/main.js">{`import "@mgc/ui-vue/isolated.css"`}</Code>
              </Step>
              <Step title={<>Импортируйте компоненты только из <Mono>@mgc/ui-vue/isolated</Mono></>}>
                <Code label="src/App.vue">{`<script setup>
import { Button, StatCard, Toaster } from "@mgc/ui-vue/isolated"
</script>

<template>
  <div>
    <StatCard label="Открытые QRCI" :value="12" />
    <Button>Создать</Button>
    <Toaster />
  </div>
</template>`}</Code>
              </Step>
            </Steps>
          </TabsContent>

          <TabsContent value="vue2" className="pt-5">
            <p className="mb-5 text-sm text-muted-foreground">
              Андон, ТОиР, plant, plant-report-group, change-management: Vue 2.7, Vue CLI 5. Стили кита и Vuetify не влияют друг на друга.
            </p>
            <Steps>
              <Step title="Установите пакеты"><Code>{install}</Code></Step>
              <Step title="Подключите стили">
                <Code label="src/main.js">{`import "@mgc/ui-vue2/styles.css"`}</Code>
              </Step>
              <Step title="Используйте компоненты">
                <Code label="src/App.vue">{`<template>
  <div>
    <StatCard label="Выполнение плана" :value="94" unit="%" />
    <MgcSwitch v-model="onlyMine" aria-label="Только мои" />
    <Button @click="open = true"><PlusIcon data-icon="inline-start" />Создать</Button>
    <Dialog :open.sync="open">
      <DialogContent>
        <DialogTitle>Новая заявка</DialogTitle>
        <DialogDescription>Заполните данные</DialogDescription>
      </DialogContent>
    </Dialog>
    <Toaster />
  </div>
</template>

<script>
import { Button, Dialog, DialogContent, DialogDescription, DialogTitle, MgcSwitch, StatCard, Toaster } from "@mgc/ui-vue2"
import { PlusIcon } from "@mgc/ui-vue2/icons"

export default {
  components: { Button, Dialog, DialogContent, DialogDescription, DialogTitle, MgcSwitch, PlusIcon, StatCard, Toaster },
  data: () => ({ open: false, onlyMine: false }),
}
</script>`}</Code>
              </Step>
              <Step title={<>Вместо <Mono>v-model:open</Mono> пишите <Mono>:open.sync</Mono>, вместо <Mono>Switch</Mono> — <Mono>MgcSwitch</Mono></>}>
                <p className="text-sm text-muted-foreground">
                  Имена вроде Switch и Line Vue 2 считает тегами SVG. Значки и графики — из <Mono>@mgc/ui-vue2/icons</Mono> и{" "}
                  <Mono>@mgc/ui-vue2/charts</Mono>.
                </p>
              </Step>
            </Steps>
          </TabsContent>

          <TabsContent value="themes" className="pt-5">
            <p className="mb-5 text-sm text-muted-foreground">
              Чтобы экраны, которые ещё на Vuetify или Tailwind 3, были в цветах кита.
            </p>
            <Steps>
              {framework === "vue3" ? (
                <Step title="Тема Vuetify 3">
                  <Code label="src/plugins/vuetify.js">{`import { createVuetify } from "vuetify"
import { mgcVuetifyThemes } from "@mgc/tokens/vuetify"

export default createVuetify({
  theme: { defaultTheme: "mgcLight", themes: mgcVuetifyThemes },
})`}</Code>
                </Step>
              ) : (
                <Step title="Тема Vuetify 2">
                  <Code label="src/plugins/vuetify.js">{`import Vuetify from "vuetify/lib"
import { mgcVuetify2Themes } from "@mgc/tokens/vuetify"

export default new Vuetify({ theme: { themes: mgcVuetify2Themes } })`}</Code>
                </Step>
              )}
              <Step title="Пресет Tailwind 3">
                <Code label="tailwind.config.js">{`module.exports = {
  presets: [require("@mgc/tokens/tailwind-preset")],
  content: ["./src/**/*.{vue,js,ts}"],
}`}</Code>
              </Step>
              <Step title="Переключайте тему кита и тему Vuetify вместе">
                <p className="text-sm text-muted-foreground">
                  Класс <Mono>dark</Mono> на <Mono>{"<html>"}</Mono> меняет только кит. Если не переключить Vuetify, тёмные компоненты окажутся
                  на светлой странице.
                </p>
              </Step>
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
// <ThemeProvider> делает это сам`}</Code>
          <Code label="Акцент модуля">{`document.documentElement.dataset.module = "andon"
// то же: <ModuleProvider module="andon">`}</Code>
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
              <ItemDescription>Внутри пакетов (@mgc/ui/fonts.css, @mgc/tokens/fonts.css), отдельно не нужны. Лицензия OFL 1.1</ItemDescription>
            </ItemContent>
          </Item>
        </ItemGroup>
      </DocSection>

      <DocSection title="Что внутри пакетов">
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
            ["@mgc/tokens", "Только токены, шрифты и темы (те же tokens.css, theme.css, vuetify, tailwind-preset, figma-tokens.json) — без компонентов и зависимостей"],
            ["@mgc/ui-vue", "Компоненты Vue 3: theme.css для Tailwind 4, styles.css без Tailwind, isolated и isolated.css рядом с Vuetify"],
            ["@mgc/ui-vue2", "Компоненты Vue 2.7: styles.css, charts и icons"],
            ["AGENTS.md и ai/", "Инструкция для ИИ: шаги, стеки, замена компонентов, места элементов (в node_modules/@mgc/ui или node_modules/@mgc/tokens)"],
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
            ["Шрифт системный, не Plex", "Не подключены стили кита. Если нужны только токены — подключите @mgc/tokens/fonts.css."],
            ["Рядом с Vuetify «поехали» отступы", "Во Vue 3 компоненты импортируются из @mgc/ui-vue, а нужны из @mgc/ui-vue/isolated вместе с isolated.css."],
            ["Тёмные компоненты на светлой странице", "Переключилась только тема кита. Переключайте вместе с ней тему Vuetify."],
            ["Vue 2: Switch или Line не появляется", "В шаблоне нужны имена MgcSwitch и MgcLine."],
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
