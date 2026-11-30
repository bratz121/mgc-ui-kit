import * as React from "react"
import { ArrowLeftIcon, ArrowRightIcon, FileTextIcon, MonitorIcon, MoonIcon, SearchIcon, SunIcon } from "lucide-react"

import { PlatformHeader } from "@/components/platform/platform-header"
import { useTheme } from "@/components/theme-provider"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { ModuleSwitcher } from "@/components/platform/cross-nav"
import { useModule } from "@/components/platform/module-context"
import type { ShowcasePage } from "@/showcase/registry"
import { PlatformSidebar } from "@/components/platform/platform-sidebar"

/* Страницы витрины грузятся по запросу: каждая — отдельный файл, основной бандл не тянет все сразу. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function lazyPage<K extends string>(load: () => Promise<Record<K, React.ComponentType<any>>>, name: K) {
  return React.lazy(() => load().then((m) => ({ default: m[name] })))
}
const ChartsPage = lazyPage(() => import("@/showcase/pages/charts"), "ChartsPage")
const CardsPage = lazyPage(() => import("@/showcase/pages/components"), "CardsPage")
const FeedbackPage = lazyPage(() => import("@/showcase/pages/components"), "FeedbackPage")
const FormsPage = lazyPage(() => import("@/showcase/pages/components"), "FormsPage")
const StatusesPage = lazyPage(() => import("@/showcase/pages/components"), "StatusesPage")
const AccentsPage = lazyPage(() => import("@/showcase/pages/accents"), "AccentsPage")
const AnalyticsPage = lazyPage(() => import("@/showcase/pages/analytics"), "AnalyticsPage")
const ButtonsPage = lazyPage(() => import("@/showcase/pages/buttons"), "ButtonsPage")
const ControlsPage = lazyPage(() => import("@/showcase/pages/controls"), "ControlsPage")
const NavigationPage = lazyPage(() => import("@/showcase/pages/navigation"), "NavigationPage")
const DialogsPage = lazyPage(() => import("@/showcase/pages/dialogs"), "DialogsPage")
const DropdownsPage = lazyPage(() => import("@/showcase/pages/dropdowns"), "DropdownsPage")
const ColorsPage = lazyPage(() => import("@/showcase/pages/foundations"), "ColorsPage")
const LogoPage = lazyPage(() => import("@/showcase/pages/foundations"), "LogoPage")
const OverviewPage = lazyPage(() => import("@/showcase/pages/foundations"), "OverviewPage")
const TypographyPage = lazyPage(() => import("@/showcase/pages/foundations"), "TypographyPage")
const IconsPage = lazyPage(() => import("@/showcase/pages/icons"), "IconsPage")
const InstallPage = lazyPage(() => import("@/showcase/pages/install"), "InstallPage")
const MobileComponentsPage = lazyPage(() => import("@/showcase/pages/mobile"), "MobileComponentsPage")
const MobileScreensPage = lazyPage(() => import("@/showcase/pages/mobile"), "MobileScreensPage")
const InputsPage = lazyPage(() => import("@/showcase/pages/more"), "InputsPage")
const LayoutPage = lazyPage(() => import("@/showcase/pages/more"), "LayoutPage")
const TablesPage = lazyPage(() => import("@/showcase/pages/tables"), "TablesPage")
const LayoutsPage = lazyPage(() => import("@/showcase/pages/layouts"), "LayoutsPage")
const DashboardTemplate = lazyPage(() => import("@/showcase/pages/templates"), "DashboardTemplate")
const RegistryTemplate = lazyPage(() => import("@/showcase/pages/templates"), "RegistryTemplate")
const WidgetsPage = lazyPage(() => import("@/showcase/pages/widgets"), "WidgetsPage")

const PAGES: ShowcasePage[] = [
  { id: "overview", title: "Обзор", summary: "Что внутри кита и как им пользоваться", render: (go) => <OverviewPage go={go} pages={PAGES} /> },
  { id: "install", title: "Установка", summary: "Откуда скачать кит и как подключить в React, Next.js, Vue, Vuetify, Figma", keywords: ["npm", "пакет", "@mgc/ui", "скачать", "подключить", "установить", "vuetify", "tailwind", "figma", "gitea"], render: () => <InstallPage /> },

  { id: "colors", title: "Цвета", group: "Основы", summary: "Палитра брендбука, семантические токены, статусы, графики", keywords: ["токены", "palette", "oklch", "тёмная тема"], render: () => <ColorsPage /> },
  { id: "typography", title: "Типографика", group: "Основы", summary: "IBM Plex Sans и Mono, шкала, цифры", keywords: ["шрифт", "font", "plex"], render: () => <TypographyPage /> },
  { id: "accents", title: "Акценты модулей", group: "Основы", summary: "Цвет каждого модуля из его логотипа — акцент интерфейса", keywords: ["module", "модуль", "акцент", "логотип", "data-module", "цвет модуля"], render: () => <AccentsPage /> },
  { id: "logo", title: "Логотип", group: "Основы", summary: "5 вариантов логотипа MGC GROUP", keywords: ["logo", "знак"], render: () => <LogoPage /> },
  { id: "icons", title: "Иконки", group: "Основы", summary: "Lucide: подборка для производства и поиск по 2000+", keywords: ["lucide", "icon"], render: () => <IconsPage /> },

  { id: "buttons", title: "Кнопки", group: "Компоненты", summary: "Форматы, составные, поведение, кнопки в формах", keywords: ["Button", "кнопка", "AsyncButton", "HoldButton", "split", "Toggle", "удержание"], render: () => <ButtonsPage /> },
  { id: "forms", title: "Формы и поля", group: "Компоненты", summary: "Field, Input, InputGroup, Textarea, ошибки", keywords: ["Field", "Input", "InputGroup", "Textarea", "валидация"], render: () => <FormsPage /> },
  { id: "inputs", title: "Специальный ввод", group: "Компоненты", summary: "Теги, даты, периоды, степпер, слайдер, PIN, файлы", keywords: ["TagInput", "DatePicker", "DateRangePicker", "Calendar", "календарь", "Slider", "InputOTP", "ButtonGroup", "теги", "дата"], render: () => <InputsPage /> },
  { id: "selection", title: "Выбор, под кат, OK/NOK", group: "Компоненты", summary: "Чекбоксы, радио, переключатели, «показать ещё», контроль ОК/НОК", keywords: ["Checkbox", "RadioGroup", "Switch", "ToggleGroup", "OkNok", "ОК", "НОК", "под кат", "ShowMoreList", "ExpandableText", "чек-лист", "контроль качества"], render: () => <ControlsPage /> },
  { id: "dropdowns", title: "Выпадающие списки", group: "Компоненты", summary: "Select, Combobox, NativeSelect, меню, палитра команд", keywords: ["Select", "Combobox", "NativeSelect", "DropdownMenu", "ContextMenu", "Command", "мультивыбор"], render: () => <DropdownsPage /> },
  { id: "statuses", title: "Статусы и бейджи", group: "Компоненты", summary: "StatusBadge, Badge, Alert", keywords: ["StatusBadge", "Badge", "Alert"], render: () => <StatusesPage /> },
  { id: "tables", title: "Таблицы", group: "Компоненты", summary: "DataTable: фильтры, сортировка, массовые действия, карточки на телефоне", keywords: ["DataTable", "Table", "TanStack", "пагинация", "сортировка"], render: () => <TablesPage /> },
  { id: "cards", title: "Карточки и KPI", group: "Компоненты", summary: "Card, StatCard", keywords: ["Card", "StatCard", "KPI"], render: () => <CardsPage /> },
  { id: "charts", title: "Диаграммы", group: "Компоненты", summary: "10 видов графиков, палитра проверена на дальтонизм", keywords: ["Chart", "ChartCard", "график", "bullet", "heatmap", "тепловая карта", "Recharts"], render: () => <ChartsPage /> },
  { id: "overlays", title: "Модальные окна", group: "Компоненты", summary: "Dialog, AlertDialog, Sheet, Drawer, Popover, HoverCard, Tooltip", keywords: ["Dialog", "AlertDialog", "Sheet", "Drawer", "Popover", "HoverCard", "Tooltip", "модалка", "диалог"], render: () => <DialogsPage /> },
  { id: "navigation", title: "Навигация", group: "Компоненты", summary: "Боковое меню, путь внутри приложения, переходы в смежные модули", keywords: ["Breadcrumb", "Pagination", "NavigationMenu", "Menubar", "ModuleSwitcher", "ModuleLink", "RelatedRecords", "RecordPager", "BackLink", "лаунчер", "смежные"], render: () => <NavigationPage /> },
  { id: "layout", title: "Раскладка и списки", group: "Компоненты", summary: "Accordion, Collapsible, Item, Resizable, Carousel", keywords: ["Accordion", "Collapsible", "Item", "Resizable", "Carousel", "AspectRatio", "Avatar", "Kbd"], render: () => <LayoutPage /> },
  { id: "analytics", title: "Аналитика", group: "Компоненты", summary: "Проваливание, масштаб, легенды, масштабируемость графиков", keywords: ["drill-down", "проваливание", "zoom", "масштаб", "Brush", "легенда", "InteractiveLegend", "круговая"], render: () => <AnalyticsPage /> },
  { id: "widgets", title: "Виджеты и перетаскивание", group: "Компоненты", summary: "Конструктор дашборда, канбан, сортируемый список", keywords: ["WidgetBoard", "KanbanBoard", "SortableList", "drag", "dnd", "перетаскивание", "канбан"], render: () => <WidgetsPage /> },
  { id: "feedback", title: "Обратная связь", group: "Компоненты", summary: "Toast, Progress, Skeleton, Spinner, Empty", keywords: ["toast", "sonner", "Progress", "Skeleton", "Spinner", "Empty", "уведомление"], render: () => <FeedbackPage /> },

  { id: "mobile-components", title: "Компоненты", group: "Мобильная версия", summary: "Шапка, нижнее меню, панель действий, FAB, клавиатура терминала", keywords: ["MobileHeader", "BottomNav", "ActionBar", "Fab", "Numpad", "мобильный", "телефон", "терминал"], render: () => <MobileComponentsPage /> },
  { id: "mobile-screens", title: "Экраны", group: "Мобильная версия", summary: "Заявки, сводка смены, простой, PIN, события", keywords: ["мобильный", "телефон", "экран"], render: () => <MobileScreensPage /> },

  { id: "layouts", title: "Макеты и расположение", group: "Шаблоны", summary: "Где что стоит на экране: меню, пользователь и роль, выход, шапка, кнопки, телефон и терминал", keywords: ["макет", "layout", "расположение", "шапка", "header", "пользователь", "роль", "выход", "logout", "каркас", "кнопки", "где"], render: () => <LayoutsPage /> },
  { id: "tpl-dashboard", title: "Дашборд", group: "Шаблоны", summary: "Сводка по заводу", keywords: ["шаблон", "dashboard"], render: () => <DashboardTemplate /> },
  { id: "tpl-registry", title: "Реестр заявок", group: "Шаблоны", summary: "Список с фильтрами и массовыми действиями", keywords: ["шаблон", "реестр"], render: () => <RegistryTemplate /> },
]

function PageLoading() {
  return (
    <div role="status" aria-label="Загрузка страницы" className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-10 md:px-8">
      <div className="h-10 w-64 animate-pulse rounded-md bg-muted" />
      <div className="h-4 w-full max-w-2xl animate-pulse rounded bg-muted" />
      <div className="mt-6 h-64 w-full animate-pulse rounded-xl bg-muted" />
    </div>
  )
}

function readHash() {
  const id = window.location.hash.slice(1)
  return PAGES.some((p) => p.id === id) ? id : "overview"
}

/** Тема в шапке — только на узких экранах: на десктопе переключатель внизу бокового меню. */
function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme()
  const next = theme === "light" ? "dark" : theme === "dark" ? "system" : "light"
  const label = { light: "Светлая тема", dark: "Тёмная тема", system: "Как в системе" }[theme]
  const Icon = { light: SunIcon, dark: MoonIcon, system: MonitorIcon }[theme]
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" size="icon-lg" className={className} onClick={() => setTheme(next)} />}>
        <Icon />
        <span className="sr-only">{label}</span>
      </TooltipTrigger>
      <TooltipContent>{label} · нажмите, чтобы сменить</TooltipContent>
    </Tooltip>
  )
}

function AppLauncher() {
  const { module, setModule } = useModule()
  return <ModuleSwitcher current={module === "uiKit" ? "platform" : module} onSelect={setModule} />
}

function SearchDialog({ open, onOpenChange, go }: { open: boolean; onOpenChange: (o: boolean) => void; go: (id: string) => void }) {
  const groups = Array.from(new Set(PAGES.map((p) => p.group ?? "Витрина")))
  return (
    <CommandDialog open={open} onOpenChange={onOpenChange} title="Поиск по киту" description="Страницы и компоненты">
      <Command>
        <CommandInput placeholder="Компонент или раздел: Combobox, календарь, таблица…" />
        <CommandList className="max-h-[min(60svh,420px)]">
          <CommandEmpty>Ничего не нашлось. Попробуйте английское название компонента.</CommandEmpty>
          {groups.map((g) => (
            <CommandGroup key={g} heading={g}>
              {PAGES.filter((p) => (p.group ?? "Витрина") === g).map((p) => (
                <CommandItem
                  key={p.id}
                  value={`${p.title} ${p.group ?? ""} ${p.summary} ${(p.keywords ?? []).join(" ")}`}
                  onSelect={() => {
                    onOpenChange(false)
                    go(p.id)
                  }}
                >
                  <FileTextIcon />
                  <div className="flex min-w-0 flex-col">
                    <span>{p.title}</span>
                    <span className="truncate text-xs text-muted-foreground">{p.summary}</span>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </Command>
    </CommandDialog>
  )
}

export function App() {
  const [pageId, setPageId] = React.useState(readHash)
  const { theme, setTheme } = useTheme()
  // На ноутбуке (до 1280px) меню стартует рельсом из плиток — таблицам и графикам нужна ширина
  const [menuDefaultOpen] = React.useState(() => window.innerWidth >= 1280)
  const [searchOpen, setSearchOpen] = React.useState(false)

  React.useEffect(() => {
    const onHash = () => setPageId(readHash())
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setSearchOpen((o) => !o)
      }
    }
    window.addEventListener("hashchange", onHash)
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("hashchange", onHash)
      window.removeEventListener("keydown", onKey)
    }
  }, [])

  const go = React.useCallback((id: string) => {
    window.location.hash = id
    window.scrollTo({ top: 0 })
  }, [])

  const index = Math.max(0, PAGES.findIndex((p) => p.id === pageId))
  // у каждой страницы свой заголовок вкладки браузера — по нему находят вкладку и его читает скринридер
  const pageTitle = PAGES[index]?.title
  React.useEffect(() => {
    document.title = pageId === "overview" ? "UI-кит MGC GROUP" : `${pageTitle} — UI-кит MGC`
  }, [pageId, pageTitle])
  const page = PAGES[index]
  const prev = PAGES[index - 1]
  const next = PAGES[index + 1]

  const crumbs = (
    <Breadcrumb>
      <BreadcrumbList className="flex-nowrap">
        {page.id !== "overview" && (
          <>
            <BreadcrumbItem className="max-md:hidden">
              <BreadcrumbLink href="#overview" onClick={(e) => { e.preventDefault(); go("overview") }}>UI-кит</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="max-md:hidden" />
            {page.group && (
              <>
                <BreadcrumbItem className="max-sm:hidden"><span>{page.group}</span></BreadcrumbItem>
                <BreadcrumbSeparator className="max-sm:hidden" />
              </>
            )}
          </>
        )}
        <BreadcrumbItem className="min-w-0">
          <BreadcrumbPage className="truncate text-base font-medium">{page.id === "overview" ? "UI-кит MGC" : page.title}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )

  return (
    <SidebarProvider defaultOpen={menuDefaultOpen} style={{ "--sidebar-width": "22.5rem" } as React.CSSProperties}>
      <PlatformSidebar
        locationName="Площадка Липецк"
        currentModule="uiKit"
        modules={[
          { key: "andon", url: "#", badge: 3 },
          { key: "maintenance", url: "#", badge: 12 },
          { key: "plantReport", url: "#" },
          { key: "qrci", url: "#" },
          { key: "change", url: "#" },
          { key: "audits", url: "#" },
          { key: "uiKit" },
        ]}
        pages={PAGES}
        activePageId={page.id}
        onNavigate={go}
        onHome={() => go("overview")}
        user={{ login: "p.zheludkov", name: "Желудков П. А.", role: "Мастер участка", sessionRemaining: "07:42:15" }}
        theme={theme}
        onThemeChange={setTheme}
        version={{
          appName: "UI-кит MGC",
          version: __KIT_VERSION__,
          environment: import.meta.env.DEV ? "development" : "production",
          buildDate: __BUILD_DATE__,
        }}
      />
      <SidebarInset className="min-w-0">
        <PlatformHeader
          title={crumbs}
          actions={
            <>

              <Button variant="outline" className="w-56 justify-between text-muted-foreground max-lg:hidden" onClick={() => setSearchOpen(true)}>
                <span className="flex items-center gap-2"><SearchIcon />Поиск по киту</span>
                <KbdGroup><Kbd>Ctrl</Kbd><Kbd>K</Kbd></KbdGroup>
              </Button>
              <Button variant="outline" size="icon-lg" className="lg:hidden" onClick={() => setSearchOpen(true)}>
                <SearchIcon /><span className="sr-only">Поиск по киту</span>
              </Button>
              <AppLauncher />
              <ThemeToggle className="lg:hidden" />
            </>
          }
        />
        <main key={page.id} className="flex flex-1 flex-col animate-in duration-200 fade-in">
          <React.Suspense fallback={<PageLoading />}>{page.render(go)}</React.Suspense>
          {(prev || next) && (
            <nav aria-label="Соседние страницы" className="mx-auto mt-auto grid w-full max-w-7xl grid-cols-2 gap-3 px-4 pb-10 md:px-8">
              {prev ? (
                <a href={`#${prev.id}`} onClick={(e) => { e.preventDefault(); go(prev.id) }} className="flex min-w-0 flex-col gap-1 rounded-xl border bg-card p-4 transition-colors hover:border-foreground/30">
                  <span className="flex items-center gap-1 text-xs text-muted-foreground"><ArrowLeftIcon className="size-3.5" />Назад</span>
                  <span className="truncate font-medium">{prev.title}</span>
                </a>
              ) : <span />}
              {next && (
                <a href={`#${next.id}`} onClick={(e) => { e.preventDefault(); go(next.id) }} className="flex min-w-0 flex-col items-end gap-1 rounded-xl border bg-card p-4 text-right transition-colors hover:border-foreground/30">
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">Далее<ArrowRightIcon className="size-3.5" /></span>
                  <span className="max-w-full truncate font-medium">{next.title}</span>
                </a>
              )}
            </nav>
          )}
        </main>
      </SidebarInset>
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} go={go} />
    </SidebarProvider>
  )
}

export default App
