import * as React from "react"
import {
  flexRender,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedMinMaxValues,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type Column,
  type ColumnDef,
  type ColumnFiltersState,
  type Row,
  type RowData,
  type SortingState,
  type Table as TanTable,
  type VisibilityState,
} from "@tanstack/react-table"
import {
  ArrowDownIcon,
  ArrowUpIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronsDownUpIcon,
  ChevronsUpDownIcon as ExpandAllIcon,
  FilterIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
  ChevronsUpDownIcon,
  PlusCircleIcon,
  SearchIcon,
  Settings2Icon,
  XIcon,
} from "lucide-react"
import { cn } from "cn"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Skeleton } from "@/components/ui/skeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { formatRange, rangePresets } from "@/components/mgc/date-picker"
import { ru } from "react-day-picker/locale"
import type { DateRange } from "react-day-picker"
import { dataTable, dataTableExpand, dataTableToolbar } from "@/recipes/data-table"
import { allExpanded, expandIds, toggleId } from "@/components/mgc/logic"
import { layout } from "@/recipes/layout"
import {
  cardParts,
  columnPriority,
  dayRangeValue,
  filterChip,
  fitVisibility,
  fmtNum,
  growFit,
  CARD_STEP,
  INITIAL_FIT,
  nextQuery,
  pageRange,
  parseBound,
  rangeFilterValue,
  rangeQuickValues,
  releaseColumn,
  sameQuery,
  SEARCH_DEBOUNCE,
  shrinkFit,
  tableQuery,
  virtualRows as pickVirtualRows,
  ariaRowCount,
  ariaRowIndex,
  VIRTUAL_HEIGHT,
  withFilterFns,
  type FitState,
  type TableQuery,
} from "@/components/mgc/table-core"

export { runQuery, type TableQuery } from "@/components/mgc/table-core"

/*
 * DataTable — таблица данных кита MGC (TanStack Table v8).
 * Спецификация: docs/03-components.md → DataTable.
 *
 * Без горизонтальной прокрутки: если колонки не помещаются, таблица сама скрывает
 * второстепенные (meta.priority: больше — скрывается раньше; hideBelow — то же, для совместимости).
 * Скрытые видны в меню «Вид» и в карточке записи. Карточки вместо таблицы — только когда
 * не помещаются даже обязательные колонки или контейнер уже 520px.
 * Мета колонки (columnDef.meta): label — подпись в меню колонок и карточках,
 * align: "right" — числа, mobile: "title" | "subtitle" | "badge" | "hidden" — роль в карточке.
 *
 * Серверный режим (rowCount): страницы, сортировку, поиск и фильтры считает сервер — таблица сообщает запрос
 * в onQueryChange, data — текущая страница. Виртуальная прокрутка (virtual): все строки одним списком без страниц,
 * в DOM — только видимые. Поведение обоих режимов — в table-core.ts.
 *
 * Раскрытие строки (renderExpanded): сводка записи под строкой — 2–3 блока, только чтение. Раскрывает только шеврон
 * в первой колонке, клик по строке по-прежнему открывает запись. На телефоне (карточки) — Sheet снизу.
 * Панель: вкладки статусов (facets с variant: "tabs"), быстрые фильтры (quickFilters), внешние чипы (activeFilters).
 */

declare module "@tanstack/react-table" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData extends RowData, TValue> {
    label?: string
    align?: "left" | "right"
    mobile?: "title" | "subtitle" | "badge" | "hidden"
    /** Порядок автоскрытия, когда колонки не помещаются: больше — скрывается раньше. 0 / нет — не скрывать. */
    priority?: number
    /** Колонка забирает остаток ширины и сжимается первой: длинный текст обрезается «…» (полностью — в карточке записи). */
    grow?: boolean
    /** Устаревшее (до 0.7): то же, что priority — xl = 3, lg = 2, md = 1. */
    hideBelow?: "md" | "lg" | "xl"
    /**
     * Фильтр в шапке колонки (воронка рядом с названием):
     * select — список значений с поиском и счётчиками; text — «содержит»;
     * range — число от–до; date — период (значение колонки — время в мс).
     */
    filter?: "select" | "text" | "range" | "date"
    /** Варианты для filter: "select" (иначе — уникальные значения колонки). count — число строк на сервере (в серверном режиме). */
    filterOptions?: { value: string; label: string; icon?: React.ReactNode; count?: number }[]
    /** Единица для filter: "range" — в подписях («мин»). */
    unit?: string
  }
}

export type Density = "compact" | "default" | "comfortable"

export type FacetFilter = {
  columnId: string
  title: string
  /** count — число строк с этим значением; в серверном режиме таблица сама не знает его и показывает только переданное. */
  options: { value: string; label: string; icon?: React.ReactNode; count?: number }[]
  /**
   * popover — кнопка с пунктиром и список с галочками (по умолчанию);
   * tabs — сегментированные вкладки со счётчиками («Все 8 · В работе 3 · …»), выбирается одно значение.
   */
  variant?: "popover" | "tabs"
  /** Подпись вкладки без фильтра в variant: "tabs". По умолчанию «Все». */
  allLabel?: string
}

/** Быстрый фильтр в панели: кнопка-переключатель. Что он отбирает, решает приложение (меняет data или запрос). */
export type QuickFilter = {
  id: string
  label: string
  pressed: boolean
  onPressedChange: (pressed: boolean) => void
  /** destructive — только для просрочки. */
  tone?: "default" | "destructive"
  icon?: React.ReactNode
}

/** Внешний фильтр (не колонка таблицы) — снимаемый чип в строке фильтров: «Этап: 8. План действий ×». */
export type ActiveFilterChip = {
  id: string
  label: string
  value: string
  onRemove: () => void
}

type DataTableProps<TData> = {
  columns: ColumnDef<TData, unknown>[]
  data: TData[]
  getRowId?: (row: TData) => string
  searchPlaceholder?: string
  facets?: FacetFilter[]
  /** Кнопки справа в тулбаре (экспорт, «Новая заявка»). */
  toolbarActions?: React.ReactNode
  /** Действия над выбранными строками — показываются в панели при выделении. */
  bulkActions?: (rows: TData[], clear: () => void) => React.ReactNode
  onRowClick?: (row: TData) => void
  loading?: boolean
  pageSizeOptions?: number[]
  initialPageSize?: number
  initialDensity?: Density
  /**
   * Закреплённая шапка: прилипает к верху страницы при прокрутке.
   * Число — отступ сверху в px (высота шапки приложения, обычно 64).
   */
  stickyHeader?: boolean | number
  /** Своя область прокрутки фиксированной высоты — только для панелей и экранов без прокрутки страницы. */
  maxHeight?: string
  /** Название таблицы для скринридера (caption). */
  caption?: string
  /** «Сегодня» для периодов в фильтрах по дате (по умолчанию — текущая дата). */
  today?: Date
  emptyTitle?: string
  emptyDescription?: string
  className?: string
  /**
   * Серверный режим: сколько всего строк на сервере. С ним таблица не сортирует, не ищет и не листает сама —
   * сообщает запрос в onQueryChange, а data — уже готовая страница. Пока грузится следующая, передайте loading:
   * строки останутся на месте, приглушённые.
   */
  rowCount?: number
  /**
   * Запрос к серверу: при первом показе и при каждом изменении (поиск — через 300 мс после ввода).
   * signal отменяется, как только ушёл следующий запрос: передайте его в fetch — медленный ответ на старый запрос
   * не затрёт новую страницу.
   */
  onQueryChange?: (query: TableQuery, options: { signal: AbortSignal }) => void
  /**
   * Виртуальная прокрутка: все строки одним списком без страниц, в DOM — только видимые (тысячи строк журнала).
   * Область прокрутки — maxHeight, по умолчанию 36rem. В серверном режиме не работает — там страницы.
   */
  virtual?: boolean
  /**
   * Сводка записи под строкой: 2–3 блока, только чтение. Есть — появляется первая колонка с шевроном.
   * Полная запись — по-прежнему страница или Sheet (onRowClick). В виртуальной прокрутке не работает.
   */
  renderExpanded?: (row: TData) => React.ReactNode
  /** Раскрытые строки (id). Контролируемо, несколько сразу; без него таблица помнит раскрытые сама. */
  expanded?: string[]
  onExpandedChange?: (ids: string[]) => void
  /** Строка без сводки — без шеврона. */
  getRowCanExpand?: (row: TData) => boolean
  /** Название строки в подписи шеврона: «Развернуть улучшение 12». По умолчанию — «строку». */
  getRowLabel?: (row: TData) => string
  /** Быстрые фильтры в панели: «Только с просрочкой» (tone: "destructive"). */
  quickFilters?: QuickFilter[]
  /** Внешние фильтры — снимаемыми чипами рядом с фильтрами колонок. */
  activeFilters?: ActiveFilterChip[]
}

/* ── Фильтр в шапке колонки (функции фильтров и подписи — table-core.ts) ── */

/** «Сегодня» для периодов в фильтрах по дате — задаётся у DataTable (для демо и тестов). */
const FilterTodayContext = React.createContext<Date | undefined>(undefined)
/** Серверный режим: счётчики и пороги по загруженной странице врут — показываем только то, что передал сервер. */
const ServerContext = React.createContext(false)

function HeaderFilter<TData, TValue>({ column, title }: { column: Column<TData, TValue>; title: string }) {
  const meta = column.columnDef.meta
  const kind = meta?.filter
  const value = column.getFilterValue()
  const active = value !== undefined
  const [open, setOpen] = React.useState(false)
  if (!kind) return null
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <button
            type="button"
            aria-label={`Фильтр: ${title}${active ? " (включён)" : ""}`}
            className={cn(
              "relative inline-flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground/70 transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-popup-open:bg-muted data-popup-open:text-foreground",
              active && "bg-selected text-foreground hover:bg-selected hover:text-foreground"
            )}
          />
        }
      >
        <FilterIcon className="size-3.5" />
        {active && <span aria-hidden className="absolute top-1 right-1 size-1.5 rounded-full bg-primary" />}
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto min-w-64 gap-0 p-0">
        <div className="flex items-center justify-between gap-3 border-b px-3 py-2">
          <span className="text-sm font-medium">{title}</span>
          {active && (
            <Button variant="ghost" size="xs" onClick={() => column.setFilterValue(undefined)}>
              Сбросить
            </Button>
          )}
        </div>
        {kind === "select" && <SelectFilter column={column} title={title} />}
        {kind === "text" && <TextFilter column={column} onDone={() => setOpen(false)} />}
        {kind === "range" && <RangeFilter column={column} />}
        {kind === "date" && <DateFilter column={column} />}
      </PopoverContent>
    </Popover>
  )
}

function SelectFilter<TData, TValue>({ column, title }: { column: Column<TData, TValue>; title: string }) {
  const server = React.useContext(ServerContext)
  const counts = column.getFacetedUniqueValues()
  const options: { value: string; label: string; icon?: React.ReactNode; count?: number }[] =
    column.columnDef.meta?.filterOptions ??
    Array.from(counts.keys())
      .map(String)
      .sort((a, b) => a.localeCompare(b, "ru"))
      .map((v) => ({ value: v, label: v, icon: undefined as React.ReactNode }))
  const selected = new Set((column.getFilterValue() as string[] | undefined) ?? [])
  const set = (next: Set<string>) => column.setFilterValue(next.size ? Array.from(next) : undefined)
  return (
    <Command>
      {options.length > 6 && <CommandInput placeholder={`Найти: ${title.toLowerCase()}`} />}
      <CommandList>
        <CommandEmpty>Ничего не найдено</CommandEmpty>
        <CommandGroup>
          {options.map((o) => {
            const on = selected.has(o.value)
            return (
              <CommandItem
                key={o.value}
                value={o.label}
                onSelect={() => {
                  const next = new Set(selected)
                  if (on) next.delete(o.value)
                  else next.add(o.value)
                  set(next)
                }}
              >
                <span className={cn("flex size-4 items-center justify-center rounded-[4px] border border-input", on && "border-primary bg-primary text-primary-foreground")}>
                  {on && <CheckIcon className="size-3" />}
                </span>
                {o.icon}
                <span className="flex-1">{o.label}</span>
                <span className="text-xs text-muted-foreground tabular-nums">{server ? o.count : (counts.get(o.value) ?? 0)}</span>
              </CommandItem>
            )
          })}
        </CommandGroup>
      </CommandList>
    </Command>
  )
}

function TextFilter<TData, TValue>({ column, onDone }: { column: Column<TData, TValue>; onDone: () => void }) {
  const value = (column.getFilterValue() as string | undefined) ?? ""
  return (
    <div className="p-3">
      <Input
        autoFocus
        aria-label="Содержит"
        placeholder="Содержит…"
        value={value}
        onChange={(e) => column.setFilterValue(e.target.value.trim() ? e.target.value : undefined)}
        onKeyDown={(e) => e.key === "Enter" && onDone()}
      />
    </div>
  )
}

function RangeFilter<TData, TValue>({ column }: { column: Column<TData, TValue> }) {
  const unit = column.columnDef.meta?.unit
  const [min, max] = (column.getFilterValue() as [number | undefined, number | undefined] | undefined) ?? [undefined, undefined]
  const server = React.useContext(ServerContext)
  const [lo, hi] = (!server && column.getFacetedMinMaxValues?.()) || [undefined, undefined]
  const set = (a: number | undefined, b: number | undefined) => column.setFilterValue(rangeFilterValue(a, b))
  const quick = rangeQuickValues(lo === undefined ? undefined : Number(lo), hi === undefined ? undefined : Number(hi))
  return (
    <div className="flex flex-col gap-3 p-3">
      <div className="flex items-center gap-2">
        <Input type="number" inputMode="decimal" aria-label={`От${unit ? `, ${unit}` : ""}`} placeholder={lo !== undefined ? `от ${fmtNum(Number(lo))}` : "от"} value={min ?? ""} onChange={(e) => set(parseBound(e.target.value), max)} className="w-28" />
        <span className="text-muted-foreground">—</span>
        <Input type="number" inputMode="decimal" aria-label={`До${unit ? `, ${unit}` : ""}`} placeholder={hi !== undefined ? `до ${fmtNum(Number(hi))}` : "до"} value={max ?? ""} onChange={(e) => set(min, parseBound(e.target.value))} className="w-28" />
        {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
      </div>
      {quick.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {quick.map((q) => (
            <Button key={q} variant="outline" size="xs" onClick={() => set(q, undefined)}>
              больше {fmtNum(q)}
              {unit ? ` ${unit}` : ""}
            </Button>
          ))}
        </div>
      )}
    </div>
  )
}

function DateFilter<TData, TValue>({ column }: { column: Column<TData, TValue> }) {
  const today = React.useContext(FilterTodayContext)
  const value = column.getFilterValue() as [number, number] | undefined
  const selected: DateRange | undefined = value ? { from: new Date(value[0]), to: new Date(value[1]) } : undefined
  const apply = (r: DateRange | undefined) => {
    if (!r?.from) return column.setFilterValue(undefined)
    column.setFilterValue(dayRangeValue(r.from, r.to))
  }
  return (
    <div className="flex max-sm:flex-col">
      <div className="flex gap-1 overflow-x-auto border-b p-2 sm:w-36 sm:flex-col sm:border-r sm:border-b-0">
        {rangePresets(today).map((p) => (
          <Button key={p.label} variant="ghost" size="sm" className="shrink-0 justify-start" onClick={() => apply(p.range)}>
            {p.label}
          </Button>
        ))}
      </div>
      <div className="flex flex-col">
        <Calendar mode="range" locale={ru} numberOfMonths={1} selected={selected} onSelect={apply} defaultMonth={selected?.from ?? today} />
        {selected && <span className="px-3 pb-3 text-sm text-muted-foreground tabular-nums">{formatRange(selected)}</span>}
      </div>
    </div>
  )
}

/** Снимаемый чип фильтра: «Статус: Остановка ✕». */
function FilterChip({ label, text, onRemove }: { label: string; text: string; onRemove: () => void }) {
  return (
    <span className={dataTableToolbar.chip}>
      <span className={dataTableToolbar.chipLabel}>{label}:</span>
      <span className={dataTableToolbar.chipText}>{text}</span>
      <button type="button" onClick={onRemove} aria-label={`Убрать фильтр «${label}: ${text}»`} className={dataTableToolbar.chipRemove}>
        <XIcon />
      </button>
    </span>
  )
}

/** Плашки активных фильтров над таблицей: фильтры колонок, внешние фильтры (activeFilters) и «Сбросить все». */
function ActiveFilters<TData>({ table, facets, external, onReset }: { table: TanTable<TData>; facets: FacetFilter[]; external: ActiveFilterChip[]; onReset: () => void }) {
  const filters = table.getState().columnFilters
  if (!filters.length && !external.length) return null
  return (
    <div className={dataTableToolbar.chips} aria-label="Включённые фильтры" role="group">
      {filters.map((f) => {
        const column = table.getColumn(f.id)
        const { label, text } = filterChip(f, column?.columnDef.meta, facets.find((x) => x.columnId === f.id))
        return <FilterChip key={f.id} label={label} text={text} onRemove={() => column?.setFilterValue(undefined)} />
      })}
      {external.map((f) => (
        <FilterChip key={`x-${f.id}`} label={f.label} text={f.value} onRemove={f.onRemove} />
      ))}
      <Button variant="ghost" size="sm" onClick={onReset}>
        Сбросить все
      </Button>
    </div>
  )
}

/* ── Вкладки статусов со счётчиками (facet variant: "tabs") ── */

const ALL_TAB = "__all__"

function FacetTabs<TData>({ table, facet }: { table: TanTable<TData>; facet: FacetFilter }) {
  const server = React.useContext(ServerContext)
  const column = table.getColumn(facet.columnId)
  if (!column) return null
  const counts = column.getFacetedUniqueValues()
  const current = (column.getFilterValue() as string[] | undefined)?.[0] ?? ALL_TAB
  const count = (o: FacetFilter["options"][number]) => (server ? o.count : (counts.get(o.value) ?? 0))
  const all = facet.options.reduce((sum, o) => sum + (count(o) ?? 0), 0)
  const fmtCount = (n: number | undefined) => (n === undefined ? null : <span className={dataTableToolbar.tabCount}>{n.toLocaleString("ru-RU")}</span>)
  return (
    <ToggleGroup
      variant="outline"
      spacing={0}
      value={[current]}
      onValueChange={(v) => {
        if (!v.length) return
        column.setFilterValue(v[0] === ALL_TAB ? undefined : [v[0]])
      }}
      aria-label={facet.title}
      className="max-w-full overflow-x-auto"
    >
      <ToggleGroupItem value={ALL_TAB}>
        {facet.allLabel ?? "Все"}
        {fmtCount(server && facet.options.every((o) => o.count === undefined) ? undefined : all)}
      </ToggleGroupItem>
      {facet.options.map((o) => (
        <ToggleGroupItem key={o.value} value={o.value}>
          {o.icon}
          {o.label}
          {fmtCount(count(o))}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

/* ── Раскрытие строк: шеврон в первой колонке ── */

type ExpandState = {
  isOpen: (id: string) => boolean
  toggle: (id: string) => void
  canExpand: (row: unknown) => boolean
  label: (row: unknown) => string
  panelId: (id: string) => string
}
const ExpandContext = React.createContext<ExpandState | null>(null)

function ExpandButton({ id, original }: { id: string; original: unknown }) {
  const ctx = React.useContext(ExpandContext)
  if (!ctx || !ctx.canExpand(original)) return null
  const open = ctx.isOpen(id)
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={open ? ctx.panelId(id) : undefined}
      aria-label={`${open ? "Свернуть" : "Развернуть"} ${ctx.label(original)}`}
      onClick={(e) => {
        e.stopPropagation()
        ctx.toggle(id)
      }}
      className={dataTableExpand.button}
    >
      <ChevronRightIcon />
    </button>
  )
}

function expandColumn<TData>(): ColumnDef<TData, unknown> {
  return {
    id: "expand",
    header: () => <span className="sr-only">Развернуть</span>,
    cell: ({ row }) => <ExpandButton id={row.id} original={row.original} />,
    enableSorting: false,
    enableHiding: false,
    meta: { mobile: "hidden", label: "Развернуть" },
  }
}

/* ── Шапка колонки с сортировкой ── */

export function DataTableColumnHeader<TData, TValue>({
  column,
  title,
  className,
}: {
  column: Column<TData, TValue>
  title: string
  className?: string
}) {
  const right = column.columnDef.meta?.align === "right"
  const filter = column.columnDef.meta?.filter ? <HeaderFilter column={column} title={title} /> : null
  if (!column.getCanSort()) {
    return filter ? (
      <span className={cn("inline-flex items-center gap-0.5", right && "flex w-full justify-end", className)}>
        {title}
        {filter}
      </span>
    ) : (
      <span className={cn(right && "block text-right", className)}>{title}</span>
    )
  }
  const sorted = column.getIsSorted()
  const Icon = sorted === "asc" ? ArrowUpIcon : sorted === "desc" ? ArrowDownIcon : ChevronsUpDownIcon
  const sortButton = (
    <button
      type="button"
      onClick={column.getToggleSortingHandler()}
      className={cn(
        "-mx-1.5 inline-flex h-7 items-center gap-1 rounded-md px-1.5 transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50",
        sorted && "text-foreground",
        right && "ml-auto flex flex-row-reverse",
        className
      )}
      title={sorted === "asc" ? "По возрастанию — нажмите для убывания" : sorted === "desc" ? "По убыванию — нажмите, чтобы сбросить" : "Сортировать"}
    >
      {title}
      <Icon className={cn("size-3.5", !sorted && "opacity-50")} />
    </button>
  )
  if (!filter) return sortButton
  return (
    // воронка всегда справа от названия; у чисел вся группа прижата вправо
    <span className={cn("inline-flex items-center gap-0.5", right && "flex w-full justify-end")}>
      {sortButton}
      {filter}
    </span>
  )
}

/* ── Колонка выбора строк ── */

export function selectColumn<TData>(): ColumnDef<TData, unknown> {
  return {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()}
        onCheckedChange={(v) => table.toggleAllPageRowsSelected(!!v)}
        aria-label="Выбрать все на странице"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(v) => row.toggleSelected(!!v)}
        onClick={(e) => e.stopPropagation()}
        aria-label="Выбрать строку"
      />
    ),
    enableSorting: false,
    enableHiding: false,
    meta: { mobile: "hidden" },
  }
}

/* ── Фильтр по значениям ── */

function FacetedFilter<TData>({ table, facet }: { table: TanTable<TData>; facet: FacetFilter }) {
  const server = React.useContext(ServerContext)
  const column = table.getColumn(facet.columnId)
  const counts = column?.getFacetedUniqueValues()
  const selected = new Set((column?.getFilterValue() as string[] | undefined) ?? [])
  if (!column) return null
  const set = (next: Set<string>) => column.setFilterValue(next.size ? Array.from(next) : undefined)
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" className="border-dashed" />}>
        <PlusCircleIcon data-icon="inline-start" />
        {facet.title}
        {selected.size > 0 && (
          <>
            <Separator orientation="vertical" className="mx-0.5 h-4 self-center!" />
            {selected.size > 2 ? (
              <Badge variant="secondary">{selected.size} выбрано</Badge>
            ) : (
              facet.options
                .filter((o) => selected.has(o.value))
                .map((o) => <Badge key={o.value} variant="secondary">{o.label}</Badge>)
            )}
          </>
        )}
      </PopoverTrigger>
      <PopoverContent className="w-60 p-0" align="start">
        <Command>
          <CommandInput placeholder={facet.title} />
          <CommandList>
            <CommandEmpty>Ничего не найдено</CommandEmpty>
            <CommandGroup>
              {facet.options.map((o) => {
                const on = selected.has(o.value)
                return (
                  <CommandItem
                    key={o.value}
                    value={o.label}
                    onSelect={() => {
                      const next = new Set(selected)
                      if (on) next.delete(o.value)
                      else next.add(o.value)
                      set(next)
                    }}
                  >
                    <span
                      className={cn(
                        "flex size-4 items-center justify-center rounded-[4px] border border-input",
                        on && "border-primary bg-primary text-primary-foreground"
                      )}
                    >
                      {on && <CheckIcon className="size-3" />}
                    </span>
                    {o.icon}
                    <span className="flex-1">{o.label}</span>
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                      {server ? o.count : (counts?.get(o.value) ?? 0)}
                    </span>
                  </CommandItem>
                )
              })}
            </CommandGroup>
            {selected.size > 0 && (
              <>
                <CommandSeparator />
                <CommandGroup>
                  <CommandItem onSelect={() => set(new Set())} className="justify-center">
                    Сбросить фильтр
                  </CommandItem>
                </CommandGroup>
              </>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

/* ── Настройки вида ── */

function ViewOptions<TData>({
  table,
  density,
  setDensity,
  autoHidden,
  onShowColumn,
}: {
  table: TanTable<TData>
  density: Density
  setDensity: (d: Density) => void
  autoHidden: string[]
  onShowColumn: (id: string, show: boolean) => void
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        <Settings2Icon data-icon="inline-start" />
        <span className="max-sm:sr-only">Вид</span>
        {autoHidden.length > 0 && (
          <Badge variant="secondary" className="tabular-nums" aria-label={`Скрыто колонок: ${autoHidden.length}`}>
            +{autoHidden.length}
          </Badge>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Колонки</DropdownMenuLabel>
          {table
            .getAllColumns()
            .filter((c) => c.getCanHide())
            .map((c) => (
              <DropdownMenuCheckboxItem
                key={c.id}
                checked={c.getIsVisible()}
                onCheckedChange={(v) => onShowColumn(c.id, !!v)}
              >
                <span className="flex-1">{c.columnDef.meta?.label ?? c.id}</span>
                {autoHidden.includes(c.id) && <span className="text-xs text-muted-foreground">не помещается</span>}
              </DropdownMenuCheckboxItem>
            ))}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Плотность строк</DropdownMenuLabel>
          <DropdownMenuRadioGroup value={density} onValueChange={(v) => setDensity(v as Density)}>
            <DropdownMenuRadioItem value="compact">Компактно</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="default">Обычно</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="comfortable">Просторно</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/* ── Пагинация ── */

function Pager<TData>({ table, pageSizeOptions, rowCount }: { table: TanTable<TData>; pageSizeOptions: number[]; rowCount: number }) {
  const { pageIndex, pageSize } = table.getState().pagination
  const { from, to, total } = pageRange(pageIndex, pageSize, rowCount)
  const sizes = pageSizeOptions.map((n) => ({ label: String(n), value: n }))
  return (
    <div className={dataTable.footer}>
      <span className="text-muted-foreground tabular-nums">
        {from}–{to} из {total.toLocaleString("ru-RU")}
      </span>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground max-sm:hidden">Строк на странице</span>
          <Select items={sizes} value={pageSize} onValueChange={(v) => table.setPageSize(Number(v))}>
            <SelectTrigger size="sm" className="w-18" aria-label="Строк на странице"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {sizes.map((s) => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <span className="tabular-nums">
          Стр. {table.getPageCount() === 0 ? 0 : pageIndex + 1} из {table.getPageCount()}
        </span>
        <div className="flex items-center gap-1">
          <Button variant="outline" size="icon-sm" className="max-sm:hidden" onClick={() => table.setPageIndex(0)} disabled={!table.getCanPreviousPage()}>
            <ChevronsLeftIcon /><span className="sr-only">Первая страница</span>
          </Button>
          <Button variant="outline" size="icon-sm" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
            <ChevronLeftIcon /><span className="sr-only">Предыдущая страница</span>
          </Button>
          <Button variant="outline" size="icon-sm" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
            <ChevronRightIcon /><span className="sr-only">Следующая страница</span>
          </Button>
          <Button variant="outline" size="icon-sm" className="max-sm:hidden" onClick={() => table.setPageIndex(table.getPageCount() - 1)} disabled={!table.getCanNextPage()}>
            <ChevronsRightIcon /><span className="sr-only">Последняя страница</span>
          </Button>
        </div>
      </div>
    </div>
  )
}

/** Enter / пробел на строке или карточке открывают запись — но не когда фокус на чекбоксе или кнопке внутри. */
function openOnKey(e: React.KeyboardEvent, open: () => void) {
  if (e.target !== e.currentTarget) return
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault()
    open()
  }
}

/* ── Карточка строки для узкого контейнера ── */

function MobileCard<TData>({ row, onClick, onExpand, expandLabel }: { row: Row<TData>; onClick?: () => void; onExpand?: () => void; expandLabel?: string }) {
  const { title, subtitle, badge, rest, select, actions } = cardParts(row.getVisibleCells())
  return (
    <div
      role="listitem"
      data-state={row.getIsSelected() ? "selected" : undefined}
      className={cn(
        "flex flex-col gap-3 border-b px-4 py-3.5 last:border-b-0 data-[state=selected]:bg-selected",
        onClick && "cursor-pointer outline-none focus-visible:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset active:bg-muted/60"
      )}
      onClick={onClick}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => openOnKey(e, onClick) : undefined}
    >
      <div className="flex items-start gap-3">
        {select && <div className="pt-0.5">{flexRender(select.column.columnDef.cell, select.getContext())}</div>}
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          {subtitle && <div className="text-xs text-muted-foreground">{flexRender(subtitle.column.columnDef.cell, subtitle.getContext())}</div>}
          {title && <div className="font-medium">{flexRender(title.column.columnDef.cell, title.getContext())}</div>}
        </div>
        <div className="flex shrink-0 items-center gap-1">
          {badge && flexRender(badge.column.columnDef.cell, badge.getContext())}
          {actions && <div className="-my-1 -mr-2">{flexRender(actions.column.columnDef.cell, actions.getContext())}</div>}
          {onExpand && (
            <button
              type="button"
              aria-haspopup="dialog"
              aria-label={`Сводка: ${expandLabel}`}
              onClick={(e) => {
                e.stopPropagation()
                onExpand()
              }}
              className={cn(dataTableExpand.button, "-my-1 -mr-2")}
            >
              <ChevronDownIcon />
            </button>
          )}
        </div>
      </div>
      {rest.length > 0 && (
        <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          {rest.map((c) => (
            <div key={c.id} className="flex min-w-0 flex-col">
              <dt className="text-xs text-muted-foreground">{c.column.columnDef.meta?.label ?? c.column.id}</dt>
              <dd className="truncate">{flexRender(c.column.columnDef.cell, c.getContext())}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  )
}

/* ── Серверный режим: запрос — при первом показе и при каждом изменении ── */

/**
 * Сообщает запрос серверу: поиск — после паузы, сменились сортировка, поиск или фильтры — снова первая страница,
 * одинаковый запрос второй раз не уходит, предыдущий отменяется. Решения — в table-core (nextQuery, sameQuery).
 * Эффект здесь уместен: это синхронизация с внешней системой (сервером), в том числе при первом показе.
 */
function useServerQuery({
  on,
  pagination,
  setPagination,
  sorting,
  columnFilters,
  globalFilter,
  onQueryChange,
  clearSelection,
}: {
  on: boolean
  pagination: { pageIndex: number; pageSize: number }
  setPagination: React.Dispatch<React.SetStateAction<{ pageIndex: number; pageSize: number }>>
  sorting: SortingState
  columnFilters: ColumnFiltersState
  globalFilter: string
  onQueryChange?: (query: TableQuery, options: { signal: AbortSignal }) => void
  clearSelection: () => void
}) {
  const [search, setSearch] = React.useState("")
  React.useEffect(() => {
    if (!on) return
    const t = setTimeout(() => setSearch(globalFilter), SEARCH_DEBOUNCE)
    return () => clearTimeout(t)
  }, [on, globalFilter])
  const lastQuery = React.useRef<TableQuery | null>(null)
  const inFlight = React.useRef<AbortController | null>(null)
  // ушли со страницы — ответ не нужен; вернулись (и повторный монтаж в режиме разработки) — запрос уйдёт заново
  React.useEffect(
    () => () => {
      inFlight.current?.abort()
      lastQuery.current = null
    },
    []
  )
  const handlers = React.useRef({ onQueryChange, clearSelection })
  React.useEffect(() => {
    handlers.current = { onQueryChange, clearSelection }
  })
  React.useEffect(() => {
    if (!on) return
    const q = nextQuery(lastQuery.current, tableQuery({ pagination, sorting, globalFilter: search, columnFilters }))
    if (q.pageIndex !== pagination.pageIndex) setPagination((p) => ({ ...p, pageIndex: q.pageIndex }))
    if (sameQuery(lastQuery.current, q)) return
    // выбор — в пределах загруженной страницы: новая страница или выборка его снимает
    if (lastQuery.current) handlers.current.clearSelection()
    lastQuery.current = q
    inFlight.current?.abort()
    inFlight.current = new AbortController()
    handlers.current.onQueryChange?.(q, { signal: inFlight.current.signal })
  }, [on, pagination, sorting, search, columnFilters, setPagination])
}

/* ── Виртуальная прокрутка: окно видимых строк (virtualWindow из table-core) ── */

function useVirtualRows<T>({ on, cardsMode, rows }: { on: boolean; cardsMode: boolean; rows: T[] }) {
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const [scroll, setScroll] = React.useState({ top: 0, height: 0 })
  const [rowHeight, setRowHeight] = React.useState(0)
  const [cardLimit, setCardLimit] = React.useState(CARD_STEP)
  // высоту строки меняют плотность, данные и ширина — меряем после каждой отрисовки; повтор с той же высотой ничего не меняет
  // eslint-disable-next-line react-hooks/exhaustive-deps
  React.useLayoutEffect(() => {
    if (!on) return
    const tr = scrollRef.current?.querySelector("tbody tr[data-row]")
    const h = tr?.getBoundingClientRect().height ?? 0
    if (h > 0 && Math.abs(h - rowHeight) > 0.5) setRowHeight(h)
  })
  React.useEffect(() => {
    const el = scrollRef.current
    if (!on || !el) return
    const ro = new ResizeObserver(() => setScroll((s) => ({ ...s, height: el.clientHeight })))
    ro.observe(el)
    return () => ro.disconnect()
  }, [on, cardsMode])
  // карточки ↔ таблица: область прокрутки новая и стоит в начале — старая позиция дала бы пустой отступ сверху
  const [prevCards, setPrevCards] = React.useState(cardsMode)
  if (prevCards !== cardsMode) {
    setPrevCards(cardsMode)
    setScroll((s) => ({ ...s, top: 0 }))
  }
  const v = on ? pickVirtualRows(rows, { cards: cardsMode, scrollTop: scroll.top, viewport: scroll.height, rowHeight, cardLimit }) : null
  return {
    scrollRef,
    win: v?.win ?? null,
    /** Строки для отрисовки: окно таблицы или первые карточки. */
    shownRows: v ? v.shown : rows,
    onScroll: (e: React.UIEvent<HTMLElement>) => setScroll({ top: e.currentTarget.scrollTop, height: e.currentTarget.clientHeight }),
    /** Сколько карточек покажет «Показать ещё»; 0 — кнопки нет. */
    moreCards: v?.more ?? 0,
    showMoreCards: () => setCardLimit((n) => n + CARD_STEP),
  }
}

/* ── Таблица ── */

export function DataTable<TData>({
  columns,
  data,
  getRowId,
  searchPlaceholder = "Поиск",
  facets = [],
  toolbarActions,
  bulkActions,
  onRowClick,
  loading,
  pageSizeOptions = [10, 20, 50, 100],
  initialPageSize = 10,
  initialDensity = "comfortable",
  stickyHeader,
  maxHeight,
  caption,
  today,
  emptyTitle = "Ничего не найдено",
  emptyDescription = "Измените условия поиска или сбросьте фильтры.",
  className,
  rowCount,
  onQueryChange,
  virtual,
  renderExpanded,
  expanded,
  onExpandedChange,
  getRowCanExpand,
  getRowLabel,
  quickFilters = [],
  activeFilters = [],
}: DataTableProps<TData>) {
  // режим выбирается при первом показе: rowCount, ставший undefined, не переключит таблицу на клиентский расчёт
  const [server] = React.useState(rowCount !== undefined)
  const virtualOn = !!virtual && !server
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [pagination, setPagination] = React.useState({ pageIndex: 0, pageSize: initialPageSize })
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = React.useState({})
  const [globalFilter, setGlobalFilter] = React.useState("")
  const [density, setDensity] = React.useState<Density>(initialDensity)

  // ── Подгонка под ширину: автоскрытие колонок по приоритету, карточки — последний шаг ──
  const boxRef = React.useRef<HTMLDivElement>(null)
  // стек скрытых колонок: ширина, которой не хватило, — вернуть колонку, когда контейнер станет шире
  const [fit, setFit] = React.useState<FitState>(INITIAL_FIT)
  const autoHidden = fit.hidden.map((h) => h.id)
  const [pinned, setPinned] = React.useState<Set<string>>(new Set())
  // перерисовка при сужении контейнера — чтобы проверка «помещается ли» запустилась снова
  const [, recheck] = React.useReducer((x: number) => x + 1, 0)

  const facetIds = React.useMemo(() => new Set(facets.map((f) => f.columnId)), [facets])
  // раскрытие строк: в виртуальной прокрутке высоты строк одинаковые — сводку под строкой там не показываем
  const expandable = !!renderExpanded && !virtualOn
  const cols = React.useMemo(() => {
    const withFilters = withFilterFns(columns as (ColumnDef<TData, unknown> & { accessorKey?: unknown })[], facetIds) as ColumnDef<TData, unknown>[]
    return expandable ? [expandColumn<TData>(), ...withFilters] : withFilters
  }, [columns, facetIds, expandable])
  const [ownExpanded, setOwnExpanded] = React.useState<string[]>([])
  const openIds = expanded ?? ownExpanded
  const setOpenIds = (ids: string[]) => {
    if (expanded === undefined) setOwnExpanded(ids)
    onExpandedChange?.(ids)
  }
  const baseId = React.useId()
  const rowLabel = (row: TData) => getRowLabel?.(row) ?? "строку"
  const expandState: ExpandState = {
    isOpen: (id) => openIds.includes(id),
    toggle: (id) => setOpenIds(toggleId(openIds, id)),
    canExpand: (row) => getRowCanExpand?.(row as TData) ?? true,
    label: (row) => rowLabel(row as TData),
    panelId: (id) => `${baseId}-expanded-${id}`,
  }
  // телефон (карточки): сводка открывается в Sheet снизу
  const [sheetRow, setSheetRow] = React.useState<Row<TData> | null>(null)

  // eslint-disable-next-line react-hooks/incompatible-library -- TanStack Table намеренно возвращает изменяемый объект
  const table = useReactTable({
    data,
    columns: cols,
    getRowId,
    state: {
      sorting,
      pagination,
      columnFilters,
      // в карточках автоскрытые колонки снова видны — в карточке им места хватает
      columnVisibility: fitVisibility(fit, columnVisibility),
      rowSelection,
      globalFilter,
    },
    enableRowSelection: true,
    // серверный режим: сортирует, ищет и листает сервер, data — готовая страница
    manualPagination: server,
    manualSorting: server,
    manualFiltering: server,
    rowCount: server ? (rowCount ?? 0) : undefined,
    onPaginationChange: setPagination,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onGlobalFilterChange: setGlobalFilter,
    globalFilterFn: "includesString",
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    // виртуальная прокрутка — без страниц: все строки, в DOM попадают только видимые
    getPaginationRowModel: virtualOn ? undefined : getPaginationRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    getFacetedMinMaxValues: getFacetedMinMaxValues(),
  })

  const filtered = columnFilters.length > 0 || globalFilter !== "" || activeFilters.length > 0
  const selected = table.getSelectedRowModel().rows.map((r) => r.original)
  const rows = table.getRowModel().rows
  const visibleCount = table.getVisibleLeafColumns().length
  const total = server ? (rowCount ?? 0) : table.getFilteredRowModel().rows.length
  // нет строк — скелет; строки есть, а грузится следующая страница — те же строки, приглушённые
  const skeleton = !!loading && rows.length === 0
  const busy = !!loading && rows.length > 0

  const cardsMode = fit.cards !== null
  useServerQuery({ on: server, pagination, setPagination, sorting, columnFilters, globalFilter, onQueryChange, clearSelection: () => setRowSelection({}) })
  const virtualRows = useVirtualRows({ on: virtualOn, cardsMode, rows })
  const { scrollRef, win, shownRows } = virtualRows
  const scrollHeight = maxHeight ?? (virtualOn ? VIRTUAL_HEIGHT : undefined)
  const reset = () => {
    table.resetColumnFilters()
    setGlobalFilter("")
    for (const f of activeFilters) f.onRemove()
  }
  const expandableIds = expandable ? rows.filter((r) => expandState.canExpand(r.original)).map((r) => r.id) : []
  const allOpen = allExpanded(openIds, expandableIds)

  // После каждой отрисовки: таблица шире контейнера → скрыть следующую колонку или перейти к карточкам.
  // Без списка зависимостей намеренно: ширину меняют данные, колонки, плотность. Сходится за N шагов (N — число колонок).
  // eslint-disable-next-line react-hooks/exhaustive-deps
  React.useLayoutEffect(() => {
    const box = boxRef.current
    if (!box || cardsMode || skeleton) return
    const tableEl = box.querySelector("table")
    const columns = table
      .getAllLeafColumns()
      .filter((c) => c.getIsVisible())
      .map((c) => ({ id: c.id, priority: columnPriority(c.columnDef.meta) }))
    // повтор не скрывает колонку дважды: в режиме разработки React запускает эффект два раза
    setFit((f) => shrinkFit(f, { width: box.clientWidth, tableWidth: tableEl ? tableEl.scrollWidth : null, columns, pinned }))
  })

  // Контейнер стал шире → вернуть карточки в таблицу, затем скрытые колонки (в обратном порядке)
  React.useEffect(() => {
    const box = boxRef.current
    if (!box) return
    const ro = new ResizeObserver(() => {
      const width = box.clientWidth
      recheck()
      setFit((f) => growFit(f, width))
    })
    ro.observe(box)
    return () => ro.disconnect()
  }, [])

  // Пользователь включил колонку в «Вид» — больше не скрываем её автоматически
  const showColumn = (id: string, show: boolean) => {
    setPinned((p) => {
      const n = new Set(p)
      if (show) n.add(id)
      else n.delete(id)
      return n
    })
    setFit((f) => releaseColumn(f, id))
    table.getColumn(id)?.toggleVisibility(show)
  }

  const stickyTop = stickyHeader === true ? 0 : typeof stickyHeader === "number" ? stickyHeader : null

  return (
    <ServerContext.Provider value={server}>
    <FilterTodayContext.Provider value={today}>
    <ExpandContext.Provider value={expandable ? expandState : null}>
    <div
      ref={boxRef}
      // overflow-clip, а не hidden: не создаёт область прокрутки, и закреплённая шапка прилипает к странице
      className={cn("@container/dt overflow-clip rounded-xl bg-card text-card-foreground ring-1 ring-foreground/10", className)}
    >
      {/* Тулбар */}
      <div className="flex flex-wrap items-center gap-2 border-b p-3">
        <InputGroup className="w-full @2xl/dt:w-72">
          <InputGroupAddon><SearchIcon /></InputGroupAddon>
          <InputGroupInput
            placeholder={searchPlaceholder}
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            aria-label={searchPlaceholder}
          />
          {globalFilter && (
            <InputGroupAddon align="inline-end">
              <InputGroupButton size="icon-xs" onClick={() => setGlobalFilter("")}>
                <XIcon /><span className="sr-only">Очистить поиск</span>
              </InputGroupButton>
            </InputGroupAddon>
          )}
        </InputGroup>
        {facets.map((f) => (f.variant === "tabs" ? <FacetTabs key={f.columnId} table={table} facet={f} /> : <FacetedFilter key={f.columnId} table={table} facet={f} />))}
        {quickFilters.map((q) => (
          <Button
            key={q.id}
            variant="outline"
            aria-pressed={q.pressed}
            onClick={() => q.onPressedChange(!q.pressed)}
            className={cn(dataTableToolbar.quick, q.tone === "destructive" && dataTableToolbar.quickDestructive)}
          >
            {q.icon}
            {q.label}
          </Button>
        ))}
        {filtered && (
          <Button variant="ghost" onClick={reset}>
            Сбросить<XIcon data-icon="inline-end" />
          </Button>
        )}
        <div className="ml-auto flex items-center gap-2">
          {expandable && !cardsMode && expandableIds.length > 0 && (
            <Button variant="ghost" onClick={() => setOpenIds(expandIds(openIds, expandableIds, !allOpen))}>
              {allOpen ? <ChevronsDownUpIcon data-icon="inline-start" /> : <ExpandAllIcon data-icon="inline-start" />}
              <span className="max-sm:sr-only">{allOpen ? "Свернуть все" : "Развернуть все"}</span>
            </Button>
          )}
          <ViewOptions table={table} density={density} setDensity={setDensity} autoHidden={autoHidden} onShowColumn={showColumn} />
          {toolbarActions}
        </div>
      </div>

      <ActiveFilters table={table} facets={facets} external={activeFilters} onReset={() => {
        table.resetColumnFilters()
        for (const f of activeFilters) f.onRemove()
      }} />

      {/* Панель массовых действий */}
      {bulkActions && selected.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 border-b bg-selected px-4 py-2 animate-in fade-in duration-150">
          <span className="text-sm font-medium tabular-nums">Выбрано: {selected.length}</span>
          <div className={layout.wrapRow}>{bulkActions(selected, () => table.resetRowSelection())}</div>
          <Button variant="ghost" size="sm" className="ml-auto" onClick={() => table.resetRowSelection()}>
            Снять выделение
          </Button>
        </div>
      )}

      {/* Таблица — пока колонки помещаются */}
      {!cardsMode && (
        <div
          ref={scrollRef}
          className={cn(scrollHeight && "overflow-auto")}
          style={scrollHeight ? { maxHeight: scrollHeight } : undefined}
          // своя область прокрутки листается с клавиатуры
          tabIndex={scrollHeight ? 0 : undefined}
          role={scrollHeight ? "region" : undefined}
          aria-label={scrollHeight ? (caption ?? "Таблица с прокруткой") : undefined}
          onScroll={virtualOn ? virtualRows.onScroll : undefined}
        >
          <Table
            data-density={density}
            aria-busy={busy || undefined}
            // в виртуальной прокрутке в DOM не все строки — скринридеру сообщаем, сколько их всего
            aria-rowcount={win ? ariaRowCount(rows.length) : undefined}
            // без горизонтальной прокрутки: лишние колонки скрываются (см. подгонку выше)
            containerClassName={cn("overflow-x-clip", scrollHeight && "overflow-visible")}
          >
            {caption && <caption className="sr-only">{caption}</caption>}
            <TableHeader
              className={cn(
                (scrollHeight || stickyTop !== null) && "sticky z-[2] [&_th]:bg-muted [&_th]:shadow-[inset_0_-1px_0_var(--border)]"
              )}
              style={scrollHeight ? { top: 0 } : stickyTop !== null ? { top: stickyTop } : undefined}
            >
              {table.getHeaderGroups().map((hg) => (
                <TableRow key={hg.id} className="hover:bg-transparent">
                  {hg.headers.map((h) => {
                    const sorted = h.column.getIsSorted()
                    return (
                      <TableHead
                        key={h.id}
                        aria-sort={
                          !h.column.getCanSort() ? undefined : sorted === "asc" ? "ascending" : sorted === "desc" ? "descending" : "none"
                        }
                        className={cn(h.column.columnDef.meta?.align === "right" && "text-right", h.column.columnDef.meta?.grow && "w-full min-w-44", h.column.id === "expand" && dataTableExpand.head)}
                      >
                        {h.isPlaceholder ? null : flexRender(h.column.columnDef.header, h.getContext())}
                      </TableHead>
                    )
                  })}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody className={cn(busy && dataTable.busy)}>
              {win && win.before > 0 && (
                <tr aria-hidden className={dataTable.spacer} style={{ height: win.before }}><td colSpan={visibleCount} className={dataTable.spacer} /></tr>
              )}
              {skeleton
                ? Array.from({ length: 6 }, (_, i) => (
                    <TableRow key={i} className="hover:bg-transparent">
                      {Array.from({ length: visibleCount }, (_, j) => (
                        <TableCell key={j}><Skeleton className="h-4 w-full max-w-32" /></TableCell>
                      ))}
                    </TableRow>
                  ))
                : shownRows.map((row, i) => {
                    const open = expandable && openIds.includes(row.id) && expandState.canExpand(row.original)
                    return (
                    <React.Fragment key={row.id}>
                    <TableRow
                      data-row=""
                      data-expanded={open || undefined}
                      aria-rowindex={win ? ariaRowIndex(win, i) : undefined}
                      data-state={row.getIsSelected() ? "selected" : undefined}
                      className={cn(
                        onRowClick &&
                          "cursor-pointer outline-none focus-visible:bg-muted/60 focus-visible:shadow-[inset_3px_0_0_var(--ring)]",
                        open && dataTableExpand.row
                      )}
                      // строка открывается и с клавиатуры: Tab до строки, Enter или пробел
                      tabIndex={onRowClick ? 0 : undefined}
                      onClick={onRowClick ? () => onRowClick(row.original) : undefined}
                      onKeyDown={onRowClick ? (e) => openOnKey(e, () => onRowClick(row.original)) : undefined}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <TableCell
                          key={cell.id}
                          className={cn(
                            cell.column.columnDef.meta?.align === "right" && "text-right tabular-nums",
                            // max-w-0 + w-full: колонка занимает остаток и сжимается, текст обрезается внутри
                            cell.column.columnDef.meta?.grow && "w-full max-w-0",
                            cell.column.id === "expand" && dataTableExpand.cell
                          )}
                        >
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </TableCell>
                      ))}
                    </TableRow>
                    {open && (
                      <TableRow data-expanded-panel="" className={dataTableExpand.panelRow}>
                        <TableCell colSpan={visibleCount} className={dataTableExpand.panelCell}>
                          <div id={expandState.panelId(row.id)} role="region" aria-label={`Сводка: ${rowLabel(row.original)}`} className={dataTableExpand.panel}>
                            {renderExpanded?.(row.original)}
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                    </React.Fragment>
                    )
                  })}
              {win && win.after > 0 && (
                <tr aria-hidden className={dataTable.spacer} style={{ height: win.after }}><td colSpan={visibleCount} className={dataTable.spacer} /></tr>
              )}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Карточки — когда не помещаются даже обязательные колонки */}
      {cardsMode && (
        <div role="list" aria-label={caption} aria-busy={busy || undefined} className={cn(busy && dataTable.busy)}>
          {skeleton
            ? Array.from({ length: 4 }, (_, i) => (
                <div key={i} role="listitem" className="flex flex-col gap-2 border-b px-4 py-4"><Skeleton className="h-3 w-24" /><Skeleton className="h-4 w-48" /><Skeleton className="h-3 w-32" /></div>
              ))
            : shownRows.map((row) => (
                <MobileCard
                  key={row.id}
                  row={row}
                  onClick={onRowClick ? () => onRowClick(row.original) : undefined}
                  onExpand={expandable && expandState.canExpand(row.original) ? () => setSheetRow(row) : undefined}
                  expandLabel={rowLabel(row.original)}
                />
              ))}
        </div>
      )}
      {/* виртуальная прокрутка на узком экране: карточки порциями */}
      {virtualRows.moreCards > 0 && (
        <div className={dataTable.more}>
          <Button variant="outline" onClick={virtualRows.showMoreCards}>
            Показать ещё {fmtNum(virtualRows.moreCards)}
          </Button>
        </div>
      )}

      {!loading && rows.length === 0 && (
        <Empty className="border-0 py-12">
          <EmptyHeader>
            <EmptyMedia variant="icon"><SearchIcon /></EmptyMedia>
            <EmptyTitle>{emptyTitle}</EmptyTitle>
            <EmptyDescription>{emptyDescription}</EmptyDescription>
          </EmptyHeader>
          {filtered && (
            <EmptyContent><Button variant="outline" onClick={reset}>Сбросить фильтры</Button></EmptyContent>
          )}
        </Empty>
      )}

      {expandable && (
        <Sheet open={sheetRow !== null} onOpenChange={(o) => !o && setSheetRow(null)}>
          <SheetContent side="bottom" className="max-h-[85dvh]">
            <SheetHeader>
              <SheetTitle>Сводка</SheetTitle>
              {sheetRow && getRowLabel && <SheetDescription>{getRowLabel(sheetRow.original)}</SheetDescription>}
            </SheetHeader>
            <div className={dataTableExpand.sheetBody}>{sheetRow && renderExpanded?.(sheetRow.original)}</div>
          </SheetContent>
        </Sheet>
      )}

      {!virtualOn && (skeleton || total > 0) && <Pager table={table} pageSizeOptions={pageSizeOptions} rowCount={total} />}
      {virtualOn && total > 0 && (
        <div className={dataTable.footer}>
          <span className="text-muted-foreground tabular-nums">Строк: {fmtNum(total)}</span>
        </div>
      )}
    </div>
    </ExpandContext.Provider>
    </FilterTodayContext.Provider>
    </ServerContext.Provider>
  )
}
