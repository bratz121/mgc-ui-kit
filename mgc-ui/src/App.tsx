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
import { componentPageIds, KIT_SECTIONS, sectionCounts } from "@/showcase/kit-components"
import { WhatsNew } from "@/showcase/whats-new"
import { FrameworkSwitch, hasVueExamples, ReactOnlyNotice, useFramework, VueExamplesPage } from "@/showcase/framework"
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
const HomePage = lazyPage(() => import("@/showcase/pages/home"), "HomePage")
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
const RecordsPage = lazyPage(() => import("@/showcase/pages/records"), "RecordsPage")
const ImprovementTemplatesPage = lazyPage(() => import("@/showcase/pages/improvement-templates"), "ImprovementTemplatesPage")
const TimelinesPage = lazyPage(() => import("@/showcase/pages/timelines"), "TimelinesPage")
const WidgetsPage = lazyPage(() => import("@/showcase/pages/widgets"), "WidgetsPage")
const SelectionWorkflowPage = lazyPage(() => import("@/showcase/pages/workflows"), "SelectionWorkflowPage")
const RecordsWorkflowPage = lazyPage(() => import("@/showcase/pages/workflows"), "RecordsWorkflowPage")
const InterfaceLabPage = lazyPage(() => import("@/showcase/pages/interface-lab"), "InterfaceLabPage")
const ComponentCatalogPage = lazyPage(() => import("@/showcase/pages/catalog"), "ComponentCatalogPage")
const InspectionBenchPage = lazyPage(() => import("@/showcase/pages/inspection-bench"), "InspectionBenchPage")
const FormStudioPage = lazyPage(() => import("@/showcase/pages/form-studio"), "FormStudioPage")
const DispatchDeskPage = lazyPage(() => import("@/showcase/pages/dispatch-desk"), "DispatchDeskPage")
const LoginPage = lazyPage(() => import("@/showcase/pages/login"), "LoginPage")
const LoaderPage = lazyPage(() => import("@/showcase/pages/loader"), "LoaderPage")
const StatesPage = lazyPage(() => import("@/showcase/pages/states"), "StatesPage")
const StatisticsBenchPage = lazyPage(() => import("@/showcase/pages/statistics-bench"), "StatisticsBenchPage")
const Layout3dPage = lazyPage(() => import("@/showcase/pages/layout-3d"), "Layout3dPage")
const BodyIncidentsPage = lazyPage(() => import("@/showcase/pages/body-incidents"), "BodyIncidentsPage")

const PAGES: ShowcasePage[] = [
  { id: "overview", title: "Обзор", summary: "Что внутри кита и как им пользоваться", render: (go) => <HomePage go={go} pages={PAGES} /> },
  { id: "install", title: "Установка", summary: "Откуда скачать кит и как подключить в React, Next.js, Vue, Vuetify, Figma", keywords: ["npm", "пакет", "@mgc/ui", "скачать", "подключить", "установить", "vuetify", "tailwind", "figma", "gitea"], render: () => <InstallPage /> },
  { id: "component-catalog", title: "Каталог компонентов", summary: "Все публичные экспорты, поиск, фильтры и готовые импорты", keywords: ["каталог", "компоненты", "экспорты", "комплектация", "inventory"], render: () => <ComponentCatalogPage pages={PAGES} /> },

  { id: "colors", title: "Цвета", group: "Основы", summary: "Палитра брендбука, семантические токены, статусы, графики", keywords: ["токены", "palette", "oklch", "тёмная тема"], render: () => <ColorsPage /> },
  { id: "typography", title: "Типографика", group: "Основы", summary: "IBM Plex Sans и Mono, шкала, цифры", keywords: ["шрифт", "font", "plex"], render: () => <TypographyPage /> },
  { id: "accents", title: "Акценты модулей", group: "Основы", summary: "Цвет каждого модуля из его логотипа — акцент интерфейса", keywords: ["module", "модуль", "акцент", "логотип", "data-module", "цвет модуля"], render: () => <AccentsPage /> },
  { id: "logo", title: "Логотип", group: "Основы", summary: "5 вариантов логотипа MGC GROUP", keywords: ["logo", "знак"], render: () => <LogoPage /> },
  { id: "icons", title: "Иконки", group: "Основы", summary: "Lucide: подборка для производства и поиск по 2000+", keywords: ["lucide", "icon"], render: () => <IconsPage /> },

  { id: "buttons", title: "Кнопки", group: "Компоненты", summary: "Форматы, составные, поведение, кнопки в формах", keywords: ["Button", "кнопка", "AsyncButton", "HoldButton", "split", "Toggle", "удержание"], render: () => <ButtonsPage /> },
  { id: "forms", title: "Формы и поля", group: "Компоненты", summary: "Field, Input, InputGroup, Textarea, ошибки", keywords: ["Field", "Input", "InputGroup", "Textarea", "валидация"], render: () => <FormsPage /> },
  { id: "inputs", title: "Специальный ввод", group: "Компоненты", summary: "Числа, время, файлы, теги, даты, периоды, слайдер, PIN", keywords: ["NumberInput", "TimeInput", "FileUpload", "число", "время", "файл", "загрузка", "TagInput", "DatePicker", "DateRangePicker", "Calendar", "календарь", "Slider", "InputOTP", "ButtonGroup", "теги", "дата"], render: () => <InputsPage /> },
  { id: "selection", title: "Выбор, под кат, OK/NOK", group: "Компоненты", summary: "Чекбоксы, радио, переключатели, «показать ещё», контроль ОК/НОК", keywords: ["Checkbox", "RadioGroup", "Switch", "ToggleGroup", "OkNok", "ОК", "НОК", "под кат", "ShowMoreList", "ExpandableText", "чек-лист", "контроль качества"], render: () => <ControlsPage /> },
  { id: "dropdowns", title: "Выпадающие списки", group: "Компоненты", summary: "Select, Combobox, NativeSelect, меню, палитра команд", keywords: ["Select", "Combobox", "NativeSelect", "DropdownMenu", "ContextMenu", "Command", "мультивыбор"], render: () => <DropdownsPage /> },
  { id: "statuses", title: "Статусы и бейджи", group: "Компоненты", summary: "StatusBadge, Badge, Alert", keywords: ["StatusBadge", "Badge", "Alert"], render: () => <StatusesPage /> },
  { id: "tables", title: "Таблицы", group: "Компоненты", summary: "DataTable: фильтры, сортировка, массовые действия, карточки на телефоне", keywords: ["DataTable", "Table", "TanStack", "пагинация", "сортировка"], render: () => <TablesPage /> },
  { id: "cards", title: "Карточки и KPI", group: "Компоненты", summary: "Card, StatCard, MeterGroup", keywords: ["MeterGroup", "доли", "потери", "Card", "StatCard", "KPI"], render: () => <CardsPage /> },
  { id: "charts", title: "Диаграммы", group: "Компоненты", summary: "10 видов графиков, палитра проверена на дальтонизм", keywords: ["Chart", "ChartCard", "график", "bullet", "heatmap", "тепловая карта", "Recharts"], render: () => <ChartsPage /> },
  { id: "overlays", title: "Модальные окна", group: "Компоненты", summary: "Dialog, AlertDialog, Sheet, Drawer, Popover, HoverCard, Tooltip", keywords: ["Dialog", "AlertDialog", "Sheet", "Drawer", "Popover", "HoverCard", "Tooltip", "модалка", "диалог"], render: () => <DialogsPage /> },
  { id: "navigation", title: "Навигация", group: "Компоненты", summary: "Боковое меню, путь внутри приложения, переходы в смежные модули", keywords: ["Breadcrumb", "Pagination", "NavigationMenu", "Menubar", "ModuleSwitcher", "ModuleLink", "RelatedRecords", "RecordPager", "BackLink", "лаунчер", "смежные"], render: () => <NavigationPage /> },
  { id: "layout", title: "Раскладка и списки", group: "Компоненты", summary: "Заголовки, поля записи, правка на месте, дерево, фото, Accordion, Item", keywords: ["DescriptionList", "EditInPlace", "CopyButton", "TreeView", "ImageGallery", "ImageViewer", "дерево", "фото", "копировать", "правка", "PageTitle", "SectionTitle", "заголовок", "Accordion", "Collapsible", "Item", "Resizable", "Carousel", "AspectRatio", "Avatar", "Kbd"], render: () => <LayoutPage /> },
  { id: "analytics", title: "Аналитика", group: "Компоненты", summary: "Проваливание, масштаб, легенды, масштабируемость графиков", keywords: ["drill-down", "проваливание", "zoom", "масштаб", "Brush", "легенда", "InteractiveLegend", "круговая"], render: () => <AnalyticsPage /> },
  { id: "timelines", title: "Таймлайны", group: "Компоненты", summary: "История событий, этапы, лента состояний линии, график работ", keywords: ["Timeline", "Stepper", "StateTimeline", "Gantt", "таймлайн", "история", "этапы", "смена", "простой", "Гант", "план"], render: () => <TimelinesPage /> },
  { id: "records", title: "Записи и этапы", group: "Компоненты", reactPreview: true, summary: "Раскрываемая строка таблицы, этапы в ячейке и над реестром, просрочка, разделы записи", keywords: ["StageMeter", "StageDistribution", "SectionPanel", "SectionAccordion", "OverdueBadge", "renderExpanded", "раскрытие", "раскрываемая строка", "этап", "просрочка", "раздел записи", "QRCI", "улучшения"], render: () => <RecordsPage /> },
  { id: "widgets", title: "Виджеты и перетаскивание", group: "Компоненты", summary: "Конструктор дашборда, канбан, сортируемый список", keywords: ["WidgetBoard", "KanbanBoard", "SortableList", "drag", "dnd", "перетаскивание", "канбан"], render: () => <WidgetsPage /> },
  { id: "feedback", title: "Обратная связь", group: "Компоненты", summary: "Toast, Progress, Skeleton, Spinner, Empty", keywords: ["toast", "sonner", "Progress", "Skeleton", "Spinner", "Empty", "уведомление"], render: () => <FeedbackPage /> },
  { id: "workflow-selection", title: "Отбор и массовые действия", group: "Компоненты", summary: "Поиск и фильтры, перенос между списками, массовые действия, чек-лист", keywords: ["SearchField", "FilterBar", "TransferList", "BulkActionBar", "Checklist", "transfer", "batch", "чек-лист"], render: () => <SelectionWorkflowPage /> },
  { id: "workflow-records", title: "Формы и карточки записи", group: "Компоненты", summary: "Пароль, лимит текста, оценка, выбор карточкой, изменения, уведомления и вложения", keywords: ["PasswordInput", "CharacterCountField", "Rating", "ChoiceCardGroup", "ChangeList", "NotificationInbox", "AttachmentList", "аудит", "входящие"], render: () => <RecordsWorkflowPage /> },
  { id: "states", title: "Состояния и подтверждения", group: "Компоненты", summary: "Экраны результата и ошибок, круговой прогресс, QR-код, подтверждение у кнопки, блокировка блока", keywords: ["ResultState", "RingProgress", "QrCode", "ConfirmPopover", "LoadingOverlay", "404", "ошибка", "QR", "подтверждение", "Popconfirm"], render: () => <StatesPage /> },

  { id: "mobile-components", title: "Компоненты", group: "Мобильная версия", summary: "Шапка, нижнее меню, панель действий, FAB, клавиатура терминала", keywords: ["MobileHeader", "BottomNav", "ActionBar", "Fab", "Numpad", "мобильный", "телефон", "терминал"], render: () => <MobileComponentsPage /> },
  { id: "mobile-screens", title: "Экраны", group: "Мобильная версия", summary: "Заявки, сводка смены, простой, PIN, события", keywords: ["мобильный", "телефон", "экран"], render: () => <MobileScreensPage /> },

  { id: "layouts", title: "Макеты и расположение", group: "Шаблоны", summary: "Где что стоит на экране: меню, пользователь и роль, выход, шапка, кнопки, телефон и терминал; конструктор экрана", keywords: ["конструктор", "builder", "собрать экран", "макет", "layout", "расположение", "шапка", "header", "пользователь", "роль", "выход", "logout", "каркас", "кнопки", "где"], render: () => <LayoutsPage /> },
  { id: "layout-3d", title: "3D-лэйаут", group: "Шаблоны", summary: "Цех в 3D: свободная камера, ракурсы, ночь, движение по цеху", keywords: ["3D", "three.js", "WebGL", "завод", "цех", "план", "лэйаут", "layout", "300 секунд", "облёт"], render: () => <Layout3dPage /> },
  { id: "body-incidents", title: "Монитор событий цеха", group: "Шаблоны", summary: "3D-цех кузова, где поломки, брак, нехватка и ТО проигрываются прямо в сцене", keywords: ["3D", "инцидент", "авария", "поломка", "безопасность", "НОК", "брак", "затор", "AGV", "ТО", "маяк", "ISA-101", "монитор"], render: () => <BodyIncidentsPage /> },
  { id: "tpl-dashboard", title: "Дашборд", group: "Шаблоны", summary: "Сводка по заводу", keywords: ["шаблон", "dashboard"], render: () => <DashboardTemplate /> },
  { id: "tpl-registry", title: "Реестр заявок", group: "Шаблоны", summary: "Список с фильтрами и массовыми действиями", keywords: ["шаблон", "реестр"], render: () => <RegistryTemplate /> },
  { id: "tpl-improvement", title: "Матрица и Исикава", group: "Шаблоны", reactPreview: true, summary: "Матрица приоритизации 2×2 и компактная диаграмма Исикавы", keywords: ["матрица", "приоритизация", "2×2", "Исикава", "Ishikawa", "6M", "причины", "шаблон"], render: () => <ImprovementTemplatesPage /> },
  { id: "interface-lab", title: "Лаборатория интерфейсов", group: "Шаблоны", summary: "Интерактивные реестр, планирование смены, специальные поля, сравнение и журнал", keywords: ["SavedViews", "ColumnChooser", "SortBuilder", "QueryBuilder", "EditableGrid", "CompareRecords", "AvailabilityGrid", "AgendaList", "ReviewQueue", "DataQualityPanel", "LoadMoreList", "ViewModeSwitcher", "DurationInput", "RangeFields", "KeyValueEditor", "FormErrorSummary", "KeyboardShortcutInput", "MentionInput", "showcase"], render: () => <InterfaceLabPage /> },
  { id: "inspection-bench", title: "Стенд диагностики", group: "Шаблоны", summary: "CSV, diff и JSON, диагностика, виртуальный архив, передача смены", keywords: ["CsvImportPreview", "FieldMapping", "CsvExportPanel", "TextDiff", "JsonInspector", "TreeGrid", "VirtualResults", "ComparisonSlider", "MeasurementGauge", "SlaTimer", "DependencyBoard", "ShiftHandoff", "импорт", "виртуализация", "диагностика"], render: () => <InspectionBenchPage /> },
  { id: "form-studio", title: "Студия рабочих форм", group: "Шаблоны", summary: "Приёмка оборудования, подпись, планирование, документы и разметка схемы", keywords: ["MaskedInput", "BarcodeInput", "SignaturePad", "ColorPicker", "ImageAnnotations", "FileTransferQueue", "DocumentPager", "RepeatableFieldGroup", "WizardShell", "OccurrencePicker", "TimeBandEditor", "UndoToolbar", "сканер", "подпись", "палитра", "повторение"], render: () => <FormStudioPage /> },
  { id: "module-login", title: "Окно входа", group: "Шаблоны", summary: "Одно окно авторизации для всех модулей, цвет — из акцента модуля", keywords: ["ModuleLogin", "логин", "вход", "авторизация", "пароль"], render: () => <LoginPage /> },
  { id: "module-loader", title: "Лоадер", group: "Шаблоны", summary: "Фирменный лоадер: логотип модуля раздвигается вместе с загрузкой", keywords: ["ModuleLoader", "лоадер", "загрузка", "прогресс", "прелоадер"], render: () => <LoaderPage /> },
  { id: "dispatch-desk", title: "Пульт диспетчера", group: "Шаблоны", summary: "Очередь тревог, топология, доступность и диагностический журнал", keywords: ["AlarmQueue", "AlertRuleEditor", "HealthOverview", "LiveEventFeed", "LogViewer", "MonitorTimeRange", "ResourceTopology", "UptimeHistory", "мониторинг", "телеметрия"], render: () => <DispatchDeskPage /> },
  { id: "statistics-bench", title: "Стенд статистики", group: "Шаблоны", summary: "Распределения, контрольные карты, динамика выпуска и календарная тепловая карта", keywords: ["BoxPlot", "CalendarHeatmap", "ControlChart", "HistogramChart", "ParetoChart", "WaterfallChart", "парето", "выбросы", "качество"], render: () => <StatisticsBenchPage /> },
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

/* Группа меню «Все компоненты»: разделы по задаче (как у Ant Design) со счётчиками — объём кита виден сразу,
   а сумма в заголовке группы — общее число компонентов. Раздел открывает каталог с фильтром (#catalog:inputs). */
const COMPONENT_PREFIX = "component:"
const SECTION_PREFIX = "catalog:"
const COMPONENT_TARGET = componentPageIds(PAGES)
const MENU_PAGES: ShowcasePage[] = (() => {
  const counts = sectionCounts()
  const links = KIT_SECTIONS.map((section) => ({
    id: SECTION_PREFIX + section.id, title: section.title, group: "Все компоненты", badge: counts.get(section.id) ?? 0, summary: "", render: () => null,
  }))
  const at = PAGES.findIndex((p) => p.id === "component-catalog") + 1
  return [...PAGES.slice(0, at), ...links, ...PAGES.slice(at)]
})()

const readRawHash = () => decodeURIComponent(window.location.hash.slice(1))

function readHash() {
  let id = readRawHash()
  // #component:StatCard — страница, где компонент показан; #catalog:inputs — каталог с фильтром по разделу
  if (id.startsWith(COMPONENT_PREFIX)) id = COMPONENT_TARGET.get(id.slice(COMPONENT_PREFIX.length)) ?? "component-catalog"
  if (id.startsWith(SECTION_PREFIX)) id = "component-catalog"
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

/** Экраны-композиции: собраны из компонентов на React, отдельных версий на Vue у них нет. */
const REACT_ONLY = new Set(["mobile-screens", "tpl-dashboard", "tpl-registry", "layout-3d", "body-incidents"])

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
  // сырой адрес — чтобы в меню подсвечивался выбранный раздел «Все компоненты»
  const [rawHash, setRawHash] = React.useState(readRawHash)
  const { framework } = useFramework()
  const { theme, setTheme } = useTheme()
  // На ноутбуке (до 1280px) меню стартует рельсом из плиток — таблицам и графикам нужна ширина
  const [menuDefaultOpen] = React.useState(() => window.innerWidth >= 1280)
  const [searchOpen, setSearchOpen] = React.useState(false)

  React.useEffect(() => {
    const onHash = () => { setPageId(readHash()); setRawHash(readRawHash()) }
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
    if (id.startsWith(COMPONENT_PREFIX)) id = COMPONENT_TARGET.get(id.slice(COMPONENT_PREFIX.length)) ?? "component-catalog"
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
          { key: "andon", url: "#", badge: 3, badgeTone: "overdue" },
          { key: "maintenance", url: "#", badge: 12 },
          { key: "plantReport", url: "#" },
          { key: "qrci", url: "#" },
          { key: "change", url: "#" },
          { key: "audits", url: "#" },
          { key: "uiKit" },
        ]}
        pages={MENU_PAGES}
        activePageId={rawHash.startsWith(SECTION_PREFIX) ? rawHash : page.id}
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
              <FrameworkSwitch />
              <WhatsNew onOpenComponent={(name) => go(COMPONENT_PREFIX + name)} />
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
          {framework !== "react" && hasVueExamples(page.id) ? (
            <VueExamplesPage pageId={page.id} title={page.title} lead={page.summary} framework={framework} />
          ) : (
            <>
              {framework !== "react" && (page.reactPreview || REACT_ONLY.has(page.id)) && <ReactOnlyNotice framework={framework} preview={page.reactPreview} />}
              <React.Suspense fallback={<PageLoading />}>{page.render(go)}</React.Suspense>
            </>
          )}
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
