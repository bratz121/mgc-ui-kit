<script setup lang="ts" generic="TData">
import { dataTable } from "@kit/recipes/data-table"
import { layout } from "@kit/recipes/layout"
import { platformHeader } from "@kit/recipes/platform-header"
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
  PlusCircleIcon,
  SearchIcon,
  Settings2Icon,
  XIcon,
} from "@lucide/vue"
import {
  FlexRender,
  getCoreRowModel,
  getFacetedMinMaxValues,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useVueTable,
  type Column,
  type ColumnDef,
  type ColumnFiltersState,
  type RowSelectionState,
  type SortingState,
  type PaginationState,
  type Updater,
  type VisibilityState,
} from "@tanstack/vue-table"
import { computed, nextTick, onBeforeUnmount, onMounted, onUpdated, provide, ref, shallowRef, toRef, watch, type Ref } from "vue"

import Badge from "@/components/badge/Badge.vue"
import Button from "@/components/button/Button.vue"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/display"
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
} from "@/components/dropdown-menu"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/form"
import { Separator, Skeleton } from "@/components/misc"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/popover"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/table"
import { cn } from "@/lib/utils"
import type { Density, FacetFilter } from "./columns"
import DataTableCard from "./DataTableCard.vue"
import FilterOptions from "./FilterOptions.vue"
import {
  CARD_STEP,
  columnPriority,
  filterChip,
  fitVisibility,
  fmtNum,
  growFit,
  INITIAL_FIT,
  nextQuery,
  pageRange,
  releaseColumn,
  sameQuery,
  SEARCH_DEBOUNCE,
  shrinkFit,
  tableQuery,
  virtualRows,
  ariaRowCount,
  ariaRowIndex,
  VIRTUAL_HEIGHT,
  withFilterFns,
  type FitState,
  type TableQuery,
} from "@kit/components/mgc/table-core"
import { SERVER_KEY, TODAY_KEY } from "./filters"

/*
 * DataTable — таблица данных кита MGC (TanStack Table v8), как в React-ките.
 * Спецификация: docs/03-components.md → DataTable, docs/09-vue.md.
 *
 * Без горизонтальной прокрутки: колонки не помещаются — таблица скрывает второстепенные (meta.priority).
 * Карточки — только когда не помещаются даже обязательные колонки или контейнер уже 520px.
 * Слоты: #toolbar-actions (кнопки справа в тулбаре), #bulk-actions="{ rows, clear }" (действия над выбранными).
 *
 * Серверный режим (row-count): страницы, сортировку, поиск и фильтры считает сервер — таблица сообщает запрос
 * в @query-change, data — текущая страница. Виртуальная прокрутка (virtual): все строки одним списком без страниц,
 * в DOM — только видимые. Поведение обоих режимов — в table-core.ts (общее с React).
 */
const props = withDefaults(
  defineProps<{
    columns: ColumnDef<TData, unknown>[]
    data: TData[]
    getRowId?: (row: TData) => string
    searchPlaceholder?: string
    facets?: FacetFilter[]
    loading?: boolean
    pageSizeOptions?: number[]
    initialPageSize?: number
    initialDensity?: Density
    /** Закреплённая шапка: прилипает к верху страницы. Число — отступ сверху в px (высота шапки приложения, обычно 64). */
    stickyHeader?: boolean | number
    /** Своя область прокрутки фиксированной высоты — только для панелей и экранов без прокрутки страницы. */
    maxHeight?: string
    /** Название таблицы для скринридера (caption). */
    caption?: string
    /** «Сегодня» для периодов в фильтрах по дате (по умолчанию — текущая дата). */
    today?: Date
    emptyTitle?: string
    emptyDescription?: string
    /** Клик по строке (@row-click). Объявлен пропсом: строка становится доступной с клавиатуры, курсор — указатель. */
    onRowClick?: (row: TData) => void
    class?: string
    /**
     * Серверный режим: сколько всего строк на сервере. С ним таблица не сортирует, не ищет и не листает сама —
     * сообщает запрос в @query-change, а data — уже готовая страница. Пока грузится следующая — loading:
     * строки остаются на месте, приглушённые. Задайте с первого показа (хотя бы 0).
     */
    rowCount?: number
    /**
     * Запрос к серверу (@query-change): при первом показе и при каждом изменении (поиск — через 300 мс после ввода).
     * signal отменяется, как только ушёл следующий запрос: передайте его в fetch.
     */
    onQueryChange?: (query: TableQuery, options: { signal: AbortSignal }) => void
    /** Виртуальная прокрутка: все строки одним списком без страниц, в DOM — только видимые. Высота — maxHeight (по умолчанию 36rem). */
    virtual?: boolean
  }>(),
  {
    getRowId: undefined,
    searchPlaceholder: "Поиск",
    facets: () => [],
    pageSizeOptions: () => [10, 20, 50, 100],
    initialPageSize: 10,
    initialDensity: "comfortable",
    stickyHeader: false,
    maxHeight: undefined,
    caption: undefined,
    today: undefined,
    emptyTitle: "Ничего не найдено",
    emptyDescription: "Измените условия поиска или сбросьте фильтры.",
    onRowClick: undefined,
    class: undefined,
    rowCount: undefined,
    onQueryChange: undefined,
    virtual: false,
  }
)
const slots = defineSlots<{
  "toolbar-actions"?: () => unknown
  "bulk-actions"?: (p: { rows: TData[]; clear: () => void }) => unknown
}>()
provide(TODAY_KEY, toRef(props, "today"))
// режим выбирается при первом показе: серверная таблица не становится клиентской на лету
const server = props.rowCount !== undefined
const virtualOn = props.virtual && !server
provide(SERVER_KEY, ref(server))

const sorting = ref<SortingState>([])
const pagination = ref<PaginationState>({ pageIndex: 0, pageSize: props.initialPageSize })
const columnFilters = ref<ColumnFiltersState>([])
const columnVisibility = ref<VisibilityState>({})
const rowSelection = ref<RowSelectionState>({})
const globalFilter = ref("")
const density = ref<Density>(props.initialDensity)

function set<T>(target: Ref<T>) {
  return (u: Updater<T>) => (target.value = typeof u === "function" ? (u as (old: T) => T)(target.value) : u)
}

/* ── Подгонка под ширину: автоскрытие колонок по приоритету, карточки — последний шаг ── */

const box = ref<HTMLDivElement>()
// стек скрытых колонок: ширина, которой не хватило, — вернуть колонку, когда контейнер станет шире
const fit = shallowRef<FitState>(INITIAL_FIT)
const pinned = new Set<string>()
const autoHidden = computed(() => fit.value.hidden.map((h) => h.id))
const cardsMode = computed(() => fit.value.cards !== null)
const visibility = computed<VisibilityState>(() =>
  // в карточках автоскрытые колонки снова видны — в карточке им места хватает
  fitVisibility(fit.value, columnVisibility.value)
)
const facetIds = computed(() => new Set(props.facets.map((f) => f.columnId)))
const cols = computed(() => withFilterFns(props.columns as (ColumnDef<TData, unknown> & { accessorKey?: unknown })[], facetIds.value) as ColumnDef<TData, unknown>[])

const table = useVueTable({
  get data() {
    return props.data
  },
  get columns() {
    return cols.value
  },
  getRowId: props.getRowId,
  state: {
    get sorting() {
      return sorting.value
    },
    get pagination() {
      return pagination.value
    },
    get columnFilters() {
      return columnFilters.value
    },
    get columnVisibility() {
      return visibility.value
    },
    get rowSelection() {
      return rowSelection.value
    },
    get globalFilter() {
      return globalFilter.value
    },
  },
  enableRowSelection: true,
  // серверный режим: сортирует, ищет и листает сервер, data — готовая страница
  manualPagination: server,
  manualSorting: server,
  manualFiltering: server,
  get rowCount() {
    return server ? (props.rowCount ?? 0) : undefined
  },
  onPaginationChange: set(pagination),
  onSortingChange: set(sorting),
  onColumnFiltersChange: set(columnFilters),
  onColumnVisibilityChange: set(columnVisibility),
  onRowSelectionChange: set(rowSelection),
  onGlobalFilterChange: set(globalFilter),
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

/** Таблица шире контейнера → скрыть следующую колонку или перейти к карточкам. Сходится за N шагов (N — число колонок). */
function checkFit() {
  const el = box.value
  if (!el || cardsMode.value || skeleton.value || el.clientWidth === 0) return
  const tableEl = el.querySelector("table")
  const columns = table
    .getAllLeafColumns()
    .filter((c) => c.getIsVisible())
    .map((c) => ({ id: c.id, priority: columnPriority(c.columnDef.meta) }))
  const next = shrinkFit(fit.value, { width: el.clientWidth, tableWidth: tableEl ? tableEl.scrollWidth : null, columns, pinned })
  if (next !== fit.value) fit.value = next
}

let ro: ResizeObserver | undefined
onMounted(() => {
  checkFit()
  // Контейнер стал шире → вернуть карточки в таблицу, затем скрытые колонки (в обратном порядке)
  ro = new ResizeObserver(() => {
    const next = growFit(fit.value, box.value?.clientWidth ?? 0)
    if (next !== fit.value) fit.value = next
    void nextTick(checkFit)
  })
  ro.observe(box.value!)
})
onUpdated(() => {
  checkFit()
  measureRow()
})
onBeforeUnmount(() => ro?.disconnect())

/** Пользователь включил колонку в «Вид» — больше не скрываем её автоматически. */
function showColumn(id: string, show: boolean) {
  if (show) pinned.add(id)
  else pinned.delete(id)
  fit.value = releaseColumn(fit.value, id)
  table.getColumn(id)?.toggleVisibility(show)
}

/* ── Данные для шаблона ── */

const filtered = computed(() => columnFilters.value.length > 0 || globalFilter.value !== "")
const selected = computed(() => {
  void [rowSelection.value, props.data]
  return table.getSelectedRowModel().rows.map((r) => r.original)
})
const rows = computed(() => {
  void [sorting.value, columnFilters.value, globalFilter.value, rowSelection.value, pagination.value, props.data, cols.value]
  return table.getRowModel().rows.slice()
})
// нет строк — скелет; строки есть, а грузится следующая страница — те же строки, приглушённые
const skeleton = computed(() => !!props.loading && rows.value.length === 0)
const busy = computed(() => !!props.loading && rows.value.length > 0)

/* ── Серверный режим: запрос — при первом показе и при каждом изменении ── */

const search = ref("")
let searchTimer: ReturnType<typeof setTimeout> | undefined
watch(globalFilter, (v) => {
  if (!server) return
  clearTimeout(searchTimer)
  searchTimer = setTimeout(() => (search.value = v), SEARCH_DEBOUNCE)
})
let lastQuery: TableQuery | null = null
let inFlight: AbortController | null = null
watch(
  [pagination, sorting, search, columnFilters],
  () => {
    if (!server) return
    const q = nextQuery(lastQuery, tableQuery({ pagination: pagination.value, sorting: sorting.value, globalFilter: search.value, columnFilters: columnFilters.value }))
    if (q.pageIndex !== pagination.value.pageIndex) pagination.value = { ...pagination.value, pageIndex: q.pageIndex }
    if (sameQuery(lastQuery, q)) return
    // выбор — в пределах загруженной страницы: новая страница или выборка его снимает
    if (lastQuery) rowSelection.value = {}
    lastQuery = q
    inFlight?.abort()
    inFlight = new AbortController()
    props.onQueryChange?.(q, { signal: inFlight.signal })
  },
  { immediate: true }
)
onBeforeUnmount(() => {
  clearTimeout(searchTimer)
  inFlight?.abort()
})

/* ── Виртуальная прокрутка: окно видимых строк ── */

const scroller = ref<HTMLDivElement>()
const scroll = ref({ top: 0, height: 0 })
const rowHeight = ref(0)
const cardLimit = ref(CARD_STEP)
function measureRow() {
  if (!virtualOn) return
  const h = scroller.value?.querySelector("tbody tr[data-row]")?.getBoundingClientRect().height ?? 0
  if (h > 0 && Math.abs(h - rowHeight.value) > 0.5) rowHeight.value = h
}
let scrollRo: ResizeObserver | undefined
watch(
  [scroller, () => virtualOn],
  ([el]) => {
    scrollRo?.disconnect()
    if (!virtualOn || !el) return
    scrollRo = new ResizeObserver(() => (scroll.value = { ...scroll.value, height: el.clientHeight }))
    scrollRo.observe(el)
    void nextTick(measureRow)
  },
  { flush: "post" }
)
onBeforeUnmount(() => scrollRo?.disconnect())
function onScroll(e: Event) {
  const el = e.currentTarget as HTMLElement
  scroll.value = { top: el.scrollTop, height: el.clientHeight }
}
// карточки ↔ таблица: область прокрутки новая и стоит в начале — старая позиция дала бы пустой отступ сверху
watch(cardsMode, () => (scroll.value = { ...scroll.value, top: 0 }))
const virtual = computed(() =>
  virtualOn
    ? virtualRows(rows.value, { cards: cardsMode.value, scrollTop: scroll.value.top, viewport: scroll.value.height, rowHeight: rowHeight.value, cardLimit: cardLimit.value })
    : null
)
const win = computed(() => virtual.value?.win ?? null)
const shownRows = computed(() => virtual.value?.shown ?? rows.value)
const moreCards = computed(() => virtual.value?.more ?? 0)
const scrollHeight = computed(() => props.maxHeight ?? (virtualOn ? VIRTUAL_HEIGHT : undefined))
const visibleColumns = computed(() => {
  void [visibility.value, cols.value]
  return table
    .getVisibleLeafColumns()
    .map((c) => c.id)
    .join()
})
const clearSelection = () => table.resetRowSelection()
const reset = () => {
  table.resetColumnFilters()
  globalFilter.value = ""
}

/** Фильтры тулбара: только те, чья колонка есть в таблице. */
const toolbarFacets = computed(() => {
  void cols.value
  return props.facets.flatMap((facet) => {
    const column = table.getAllLeafColumns().find((c) => c.id === facet.columnId)
    if (!column) return []
    const value = (columnFilters.value.find((f) => f.id === facet.columnId)?.value as string[] | undefined) ?? []
    return [{ ...facet, column: column as unknown as Column<never, unknown>, selected: facet.options.filter((o) => value.includes(o.value)) }]
  })
})

/** Плашки включённых фильтров: «Статус: Остановка ✕». */
const chips = computed(() =>
  columnFilters.value.map((f) =>
    filterChip(
      f,
      table.getAllLeafColumns().find((c) => c.id === f.id)?.columnDef.meta,
      props.facets.find((x) => x.columnId === f.id)
    )
  )
)

const pageInfo = computed(() => {
  void [rows.value, props.rowCount]
  const { pageIndex, pageSize } = table.getState().pagination
  const total = server ? (props.rowCount ?? 0) : table.getFilteredRowModel().rows.length
  return { pageIndex, pageSize, ...pageRange(pageIndex, pageSize, total), pages: table.getPageCount() }
})

const stickyTop = computed(() => (scrollHeight.value ? "0px" : props.stickyHeader === true ? "0px" : props.stickyHeader ? `${props.stickyHeader}px` : undefined))

function ariaSort(column: Column<TData, unknown>) {
  if (!column.getCanSort()) return undefined
  const s = column.getIsSorted()
  return s === "asc" ? "ascending" : s === "desc" ? "descending" : "none"
}

/** Enter / пробел на строке открывают запись — но не когда фокус на чекбоксе или кнопке внутри. */
function openOnKey(e: KeyboardEvent, row: TData) {
  if (!props.onRowClick || e.target !== e.currentTarget || (e.key !== "Enter" && e.key !== " ")) return
  e.preventDefault()
  props.onRowClick(row)
}
</script>

<template>
  <!-- overflow-clip, а не hidden: не создаёт область прокрутки, и закреплённая шапка прилипает к странице -->
  <div
    ref="box"
    data-slot="data-table"
    :class="cn('@container/dt overflow-clip rounded-xl bg-card text-card-foreground ring-1 ring-foreground/10', props.class)"
  >
    <!-- Тулбар -->
    <div class="flex flex-wrap items-center gap-2 border-b p-3">
      <InputGroup class="w-full @2xl/dt:w-72">
        <InputGroupAddon><SearchIcon /></InputGroupAddon>
        <InputGroupInput v-model="globalFilter" :placeholder="props.searchPlaceholder" :aria-label="props.searchPlaceholder" />
        <InputGroupAddon v-if="globalFilter" align="inline-end">
          <InputGroupButton size="icon-xs" @click="globalFilter = ''"><XIcon /><span class="sr-only">Очистить поиск</span></InputGroupButton>
        </InputGroupAddon>
      </InputGroup>

      <Popover v-for="f in toolbarFacets" :key="f.columnId">
        <PopoverTrigger as-child>
          <Button variant="outline" class="border-dashed">
            <PlusCircleIcon data-icon="inline-start" />
            {{ f.title }}
            <template v-if="f.selected.length > 0">
              <Separator orientation="vertical" class="mx-0.5 h-4 self-center!" />
              <Badge v-if="f.selected.length > 2" variant="secondary">{{ f.selected.length }} выбрано</Badge>
              <template v-else><Badge v-for="o in f.selected" :key="o.value" variant="secondary">{{ o.label }}</Badge></template>
            </template>
          </Button>
        </PopoverTrigger>
        <PopoverContent class="w-60 p-0" align="start" :aria-label="`Фильтр: ${f.title}`">
          <FilterOptions :column="f.column" :title="f.title" :options="f.options" search :placeholder="f.title" reset />
        </PopoverContent>
      </Popover>

      <Button v-if="filtered" variant="ghost" @click="reset">Сбросить<XIcon data-icon="inline-end" /></Button>

      <div :class="platformHeader.actions">
        <DropdownMenu>
          <DropdownMenuTrigger as-child>
            <Button variant="outline">
              <Settings2Icon data-icon="inline-start" />
              <span class="max-sm:sr-only">Вид</span>
              <Badge v-if="autoHidden.length > 0 && !cardsMode" variant="secondary" class="tabular-nums"
                >+{{ autoHidden.length }}<span class="sr-only"> — скрыто колонок</span></Badge
              >
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" class="w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Колонки</DropdownMenuLabel>
              <DropdownMenuCheckboxItem
                v-for="c in table.getAllLeafColumns().filter((c) => c.getCanHide())"
                :key="c.id"
                :model-value="visibility[c.id] !== false"
                @update:model-value="(v: boolean) => showColumn(c.id, v)"
                @select="(e: Event) => e.preventDefault()"
              >
                <span class="flex-1">{{ c.columnDef.meta?.label ?? c.id }}</span>
                <span v-if="!cardsMode && autoHidden.includes(c.id)" class="text-xs text-muted-foreground">не помещается</span>
              </DropdownMenuCheckboxItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel>Плотность строк</DropdownMenuLabel>
              <DropdownMenuRadioGroup v-model="density">
                <DropdownMenuRadioItem value="compact">Компактно</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="default">Обычно</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="comfortable">Просторно</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <slot name="toolbar-actions" />
      </div>
    </div>

    <!-- Включённые фильтры -->
    <div v-if="chips.length" class="flex flex-wrap items-center gap-1.5 border-b px-3 py-2" role="group" aria-label="Включённые фильтры">
      <span v-for="chip in chips" :key="chip.id" class="inline-flex h-7 items-center gap-1 rounded-md bg-selected pr-0.5 pl-2.5 text-[13px]">
        <span class="text-muted-foreground">{{ chip.label }}:</span>
        <span class="max-w-64 truncate font-medium">{{ chip.text }}</span>
        <button
          type="button"
          :aria-label="`Убрать фильтр «${chip.label}»`"
          class="inline-flex size-6 items-center justify-center rounded-md text-muted-foreground outline-none hover:bg-background/70 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
          @click="table.getColumn(chip.id)?.setFilterValue(undefined)"
        >
          <XIcon class="size-3.5" />
        </button>
      </span>
      <Button variant="ghost" size="sm" @click="table.resetColumnFilters()">Сбросить все</Button>
    </div>

    <!-- Панель массовых действий -->
    <div
      v-if="slots['bulk-actions'] && selected.length > 0"
      class="flex animate-in flex-wrap items-center gap-2 border-b bg-selected px-4 py-2 duration-150 fade-in"
    >
      <span class="text-sm font-medium tabular-nums">Выбрано: {{ selected.length }}</span>
      <div :class="layout.wrapRow"><slot name="bulk-actions" :rows="selected" :clear="clearSelection" /></div>
      <Button variant="ghost" size="sm" class="ml-auto" @click="clearSelection">Снять выделение</Button>
    </div>

    <!-- Таблица — пока колонки помещаются -->
    <div
      v-if="!cardsMode"
      ref="scroller"
      :class="cn(scrollHeight && 'overflow-auto')"
      :style="scrollHeight ? { maxHeight: scrollHeight } : undefined"
      :tabindex="scrollHeight ? 0 : undefined"
      :role="scrollHeight ? 'region' : undefined"
      :aria-label="scrollHeight ? (props.caption ?? 'Таблица с прокруткой') : undefined"
      @scroll="virtualOn ? onScroll($event) : undefined"
    >
      <!-- в виртуальной прокрутке в DOM не все строки — скринридеру сообщаем, сколько их всего -->
      <Table
        :data-density="density"
        :aria-busy="busy || undefined"
        :aria-rowcount="win ? ariaRowCount(rows.length) : undefined"
        :container-class="cn('overflow-x-clip', scrollHeight && 'overflow-visible')"
      >
        <caption v-if="props.caption" class="sr-only">{{ props.caption }}</caption>
        <TableHeader
          :class="cn(stickyTop !== undefined && 'sticky z-[2] [&_th]:bg-muted [&_th]:shadow-[inset_0_-1px_0_var(--border)]')"
          :style="stickyTop !== undefined ? { top: stickyTop } : undefined"
        >
          <TableRow v-for="hg in table.getHeaderGroups()" :key="hg.id" class="hover:bg-transparent">
            <TableHead
              v-for="head in hg.headers"
              :key="head.id"
              :aria-sort="ariaSort(head.column)"
              :class="cn(head.column.columnDef.meta?.align === 'right' && 'text-right', head.column.columnDef.meta?.grow && 'w-full min-w-44')"
            >
              <FlexRender v-if="!head.isPlaceholder" :render="head.column.columnDef.header" :props="head.getContext()" />
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody :class="cn(busy && dataTable.busy)">
          <tr v-if="win && win.before > 0" aria-hidden="true" :class="dataTable.spacer" :style="{ height: `${win.before}px` }">
            <td :colspan="visibleColumns.split(',').length" :class="dataTable.spacer" />
          </tr>
          <template v-if="skeleton">
            <TableRow v-for="i in 6" :key="`s${i}`" class="hover:bg-transparent">
              <TableCell v-for="id in visibleColumns.split(',')" :key="id"><Skeleton class="h-4 w-full max-w-32" /></TableCell>
            </TableRow>
          </template>
          <template v-else>
            <!-- строка открывается и с клавиатуры: Tab до строки, Enter или пробел -->
            <TableRow
              v-for="(row, i) in shownRows"
              :key="row.id"
              data-row=""
              :aria-rowindex="win ? ariaRowIndex(win, i) : undefined"
              :data-state="row.getIsSelected() ? 'selected' : undefined"
              :tabindex="props.onRowClick ? 0 : undefined"
              :class="
                cn(props.onRowClick && 'cursor-pointer outline-none focus-visible:bg-muted/60 focus-visible:shadow-[inset_3px_0_0_var(--ring)]')
              "
              @click="props.onRowClick?.(row.original)"
              @keydown="(e: KeyboardEvent) => openOnKey(e, row.original)"
            >
              <!-- grow: колонка занимает остаток и сжимается, текст обрезается внутри -->
              <TableCell
                v-for="cell in row.getVisibleCells()"
                :key="cell.id"
                :class="
                  cn(cell.column.columnDef.meta?.align === 'right' && 'text-right tabular-nums', cell.column.columnDef.meta?.grow && 'w-full max-w-0')
                "
              >
                <FlexRender :render="cell.column.columnDef.cell" :props="cell.getContext()" />
              </TableCell>
            </TableRow>
          </template>
          <tr v-if="win && win.after > 0" aria-hidden="true" :class="dataTable.spacer" :style="{ height: `${win.after}px` }">
            <td :colspan="visibleColumns.split(',').length" :class="dataTable.spacer" />
          </tr>
        </TableBody>
      </Table>
    </div>

    <!-- Карточки — когда не помещаются даже обязательные колонки -->
    <div
      v-else-if="props.loading || rows.length > 0"
      role="list"
      :aria-label="props.caption"
      :aria-busy="busy || undefined"
      :class="cn(busy && dataTable.busy)"
    >
      <template v-if="skeleton">
        <div v-for="i in 4" :key="`s${i}`" role="listitem" class="flex flex-col gap-2 border-b px-4 py-4">
          <Skeleton class="h-3 w-24" />
          <Skeleton class="h-4 w-48" />
          <Skeleton class="h-3 w-32" />
        </div>
      </template>
      <template v-else>
        <DataTableCard
          v-for="row in shownRows"
          :key="row.id"
          :row="row"
          :selected="row.getIsSelected()"
          :clickable="!!props.onRowClick"
          :columns-key="visibleColumns"
          @open="props.onRowClick?.(row.original)"
        />
      </template>
    </div>

    <!-- виртуальная прокрутка на узком экране: карточки порциями -->
    <div v-if="moreCards > 0" :class="dataTable.more">
      <Button variant="outline" @click="cardLimit += CARD_STEP">Показать ещё {{ fmtNum(moreCards) }}</Button>
    </div>

    <!-- Пусто -->
    <Empty v-if="!props.loading && rows.length === 0" class="border-0 py-12">
      <EmptyHeader>
        <EmptyMedia variant="icon"><SearchIcon /></EmptyMedia>
        <EmptyTitle>{{ props.emptyTitle }}</EmptyTitle>
        <EmptyDescription>{{ props.emptyDescription }}</EmptyDescription>
      </EmptyHeader>
      <EmptyContent v-if="filtered"><Button variant="outline" @click="reset">Сбросить фильтры</Button></EmptyContent>
    </Empty>

    <!-- виртуальная прокрутка: без страниц, только число строк -->
    <div v-if="virtualOn && pageInfo.total > 0" :class="dataTable.footer">
      <span class="text-muted-foreground tabular-nums">Строк: {{ fmtNum(pageInfo.total) }}</span>
    </div>

    <!-- Пагинация: у пустой таблицы листать нечего -->
    <div v-else-if="!virtualOn && (skeleton || pageInfo.total > 0)" :class="dataTable.footer">
      <span class="text-muted-foreground tabular-nums">{{ pageInfo.from }}–{{ pageInfo.to }} из {{ pageInfo.total.toLocaleString("ru-RU") }}</span>
      <div class="flex flex-wrap items-center gap-x-6 gap-y-3">
        <div class="flex items-center gap-2">
          <span class="text-muted-foreground max-sm:hidden">Строк на странице</span>
          <Select :model-value="String(pageInfo.pageSize)" @update:model-value="(v) => table.setPageSize(Number(v))">
            <SelectTrigger size="sm" class="w-18" aria-label="Строк на странице"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem v-for="n in props.pageSizeOptions" :key="n" :value="String(n)">{{ n }}</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <span class="tabular-nums">Стр. {{ pageInfo.pages === 0 ? 0 : pageInfo.pageIndex + 1 }} из {{ pageInfo.pages }}</span>
        <div class="flex items-center gap-1">
          <Button variant="outline" size="icon-sm" class="max-sm:hidden" :disabled="!table.getCanPreviousPage()" @click="table.setPageIndex(0)">
            <ChevronsLeftIcon /><span class="sr-only">Первая страница</span>
          </Button>
          <Button variant="outline" size="icon-sm" :disabled="!table.getCanPreviousPage()" @click="table.previousPage()">
            <ChevronLeftIcon /><span class="sr-only">Предыдущая страница</span>
          </Button>
          <Button variant="outline" size="icon-sm" :disabled="!table.getCanNextPage()" @click="table.nextPage()">
            <ChevronRightIcon /><span class="sr-only">Следующая страница</span>
          </Button>
          <Button
            variant="outline"
            size="icon-sm"
            class="max-sm:hidden"
            :disabled="!table.getCanNextPage()"
            @click="table.setPageIndex(pageInfo.pages - 1)"
          >
            <ChevronsRightIcon /><span class="sr-only">Последняя страница</span>
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>
