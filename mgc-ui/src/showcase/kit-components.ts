/*
 * Состав кита для витрины: какие экспорты считать компонентами и где каждый показан.
 * Источник — virtual:mgc-catalog (точки входа пакетов при сборке), руками списки не ведём.
 * Используют главная (цифры) и боковое меню (группа «Все компоненты»).
 */
import catalog from "virtual:mgc-catalog"

import type { ShowcasePage } from "@/showcase/registry"

export type KitEntry = (typeof catalog)[number]

const normalize = (text: string) => text.toLocaleLowerCase("ru-RU").trim()

/** Самостоятельный компонент — экспорт, который не часть другого (CardHeader — часть Card), без провайдеров и служебных стилей. */
export const KIT_COMPONENTS: KitEntry[] = (() => {
  const names = catalog.map((entry) => entry.name)
  return catalog.filter((entry) => !/(Provider|Style)$/.test(entry.name) && !names.some((parent) => (
    parent !== entry.name && entry.name.startsWith(parent) && /[A-Z]/.test(entry.name[parent.length] ?? "")
  )))
})()

export function kitStats() {
  return {
    components: KIT_COMPONENTS.length,
    vue3: KIT_COMPONENTS.filter((entry) => entry.vue3).length,
    vue2: KIT_COMPONENTS.filter((entry) => entry.vue2).length,
    exports: catalog.length,
  }
}

/** Страница витрины для каждого компонента: по keywords страницы, затем по файлу-семейству; иначе — каталог. */
export function componentPageIds(pages: readonly ShowcasePage[], fallback = "component-catalog") {
  const byKeyword = new Map<string, string>()
  for (const page of pages) {
    if (page.id === fallback) continue
    for (const keyword of page.keywords ?? []) if (!byKeyword.has(normalize(keyword))) byKeyword.set(normalize(keyword), page.id)
  }
  const byFamily = new Map<string, string>()
  for (const entry of catalog) {
    const id = byKeyword.get(normalize(entry.name))
    if (id && !byFamily.has(entry.family)) byFamily.set(entry.family, id)
  }
  return new Map(KIT_COMPONENTS.map((entry) => [entry.name, byKeyword.get(normalize(entry.name)) ?? byFamily.get(entry.family) ?? fallback]))
}

/* ── Разделы «Все компоненты»: как у Ant Design — по задаче, а не по файлу. Новый компонент → добавьте имя в раздел. ── */

export const KIT_SECTIONS = [
  { id: "actions", title: "Кнопки и действия", names: ["Button", "AsyncButton", "HoldButton", "CopyButton", "Toggle", "Fab", "BulkActionBar", "ActionBar", "SwipeRow", "UndoToolbar", "Kbd"] },
  { id: "inputs", title: "Ввод и формы", names: ["Input", "Textarea", "Field", "Label", "Checkbox", "RadioGroup", "Switch", "Slider", "Select", "NativeSelect", "Combobox", "TagInput", "NumberInput", "TimeInput", "DurationInput", "MaskedInput", "PasswordInput", "SearchField", "CharacterCountField", "ChoiceCardGroup", "RangeFields", "KeyValueEditor", "KeyboardShortcutInput", "MentionInput", "FormErrorSummary", "RepeatableFieldGroup", "Rating", "ColorPicker", "SignaturePad", "BarcodeInput", "FileUpload", "EditInPlace", "OkNok", "Checklist", "TransferList", "Numpad", "QuantityPad", "ChoiceTiles"] },
  { id: "dates", title: "Даты и время", names: ["Calendar", "DatePicker", "DateRangePicker", "MonthYearCalendar", "OccurrencePicker", "TimeBandEditor", "AvailabilityGrid", "AgendaList"] },
  { id: "data", title: "Таблицы и данные", names: ["Table", "DataTable", "EditableGrid", "TreeGrid", "TreeView", "MobileListItem", "ColumnChooser", "SavedViews", "QueryBuilder", "SortBuilder", "FilterBar", "ViewModeSwitcher", "Pagination", "LoadMoreList", "VirtualResults", "DescriptionList", "DescriptionItem", "CompareRecords", "TextDiff", "JsonInspector", "CsvImportPreview", "CsvExportPanel", "DataQualityPanel", "KanbanBoard", "SortableList", "DragHandle", "ShowMoreList", "ExpandableText", "Item"] },
  { id: "charts", title: "Графики и показатели", names: ["ChartContainer", "ChartLegend", "ChartTooltip", "ChartCard", "InteractiveLegend", "PlanTick", "ThresholdSplit", "StatCard", "KpiHero", "MeterGroup", "BoxPlot", "ControlChart", "HistogramChart", "ParetoChart", "WaterfallChart", "MeasurementGauge", "Progress", "RingProgress", "WidgetBoard"] },
  { id: "production", title: "Производство и мониторинг", names: ["Timeline", "StateTimeline", "Gantt", "Stepper", "StageMeter", "StageDistribution", "WizardShell", "DependencyBoard", "SlaTimer", "ElapsedTimer", "ShiftHandoff", "ReviewQueue", "ChangeList", "AlarmQueue", "LiveEventFeed", "LogViewer", "HealthOverview", "ResourceTopology", "UptimeHistory", "MonitorTimeRange", "NotificationInbox"] },
  { id: "feedback", title: "Статусы и обратная связь", names: ["Alert", "Badge", "StatusBadge", "OverdueBadge", "Toaster", "Spinner", "Skeleton", "Empty", "ModuleLoader", "ResultState", "LoadingOverlay"] },
  { id: "overlays", title: "Окна и меню", names: ["Dialog", "Sheet", "Drawer", "Popover", "HoverCard", "Tooltip", "DropdownMenu", "ContextMenu", "Menubar", "Command", "ConfirmPopover"] },
  { id: "layout", title: "Навигация и раскладка", names: ["Tabs", "Breadcrumb", "NavigationMenu", "Sidebar", "Accordion", "SectionAccordion", "SectionPanel", "Collapsible", "Card", "Separator", "ScrollArea", "ScrollBar", "ResizablePanel", "ResizableHandle", "AspectRatio", "Carousel", "PageTitle", "SectionTitle", "BackLink", "RecordPager", "RelatedRecords"] },
  { id: "media", title: "Медиа и документы", names: ["ImageViewer", "ImageGallery", "ImageAnnotations", "ComparisonSlider", "DocumentPager", "FileTransferQueue", "AttachmentList", "Avatar", "QrCode"] },
  { id: "platform", title: "Платформа, бренд и мобильные", names: ["PlatformHeader", "PlatformSidebar", "ModuleSwitcher", "ModuleLink", "ModuleTile", "ModuleLogin", "VersionBadge", "Logo", "BrandSlash", "MobileHeader", "MobileSection", "BottomNav", "ChipScroller"] },
] as const

export type KitSectionId = (typeof KIT_SECTIONS)[number]["id"]

const SECTION_BY_NAME = new Map<string, KitSectionId>(KIT_SECTIONS.flatMap((section) => section.names.map((name) => [name, section.id] as const)))
const ROOT_NAMES = KIT_COMPONENTS.map((entry) => entry.name).sort((a, b) => b.length - a.length)

/** Раздел экспорта; составная часть (CardHeader) — в разделе своего компонента (Card). */
export function sectionOf(name: string): KitSectionId | undefined {
  const own = SECTION_BY_NAME.get(name)
  if (own) return own
  const root = ROOT_NAMES.find((root) => name.startsWith(root) && /[A-Z]/.test(name[root.length] ?? ""))
  return root ? SECTION_BY_NAME.get(root) : undefined
}

/** Компоненты кита без раздела — их нужно разложить (проверяет e2e). */
export const UNSORTED_COMPONENTS = KIT_COMPONENTS.filter((entry) => !SECTION_BY_NAME.has(entry.name)).map((entry) => entry.name)

/** Сколько компонентов в каждом разделе. */
export function sectionCounts() {
  return new Map(KIT_SECTIONS.map((section) => [section.id, KIT_COMPONENTS.filter((entry) => SECTION_BY_NAME.get(entry.name) === section.id).length]))
}
