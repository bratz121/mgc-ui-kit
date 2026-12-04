<script setup lang="ts" generic="TData">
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
  type Updater,
  type VisibilityState,
} from "@tanstack/vue-table"
import { computed, nextTick, onBeforeUnmount, onMounted, onUpdated, provide, ref, shallowRef, toRef, type Ref } from "vue"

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
import { describeFilter, facetFn, FILTER_FNS, TODAY_KEY } from "./filters"

/*
 * DataTable — таблица данных кита MGC (TanStack Table v8), как в React-ките.
 * Спецификация: docs/03-components.md → DataTable, docs/09-vue.md.
 *
 * Без горизонтальной прокрутки: колонки не помещаются — таблица скрывает второстепенные (meta.priority).
 * Карточки — только когда не помещаются даже обязательные колонки или контейнер уже 520px.
 * Слоты: #toolbar-actions (кнопки справа в тулбаре), #bulk-actions="{ rows, clear }" (действия над выбранными).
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
  }
)
const slots = defineSlots<{
  "toolbar-actions"?: () => unknown
  "bulk-actions"?: (p: { rows: TData[]; clear: () => void }) => unknown
}>()
provide(TODAY_KEY, toRef(props, "today"))

const sorting = ref<SortingState>([])
const columnFilters = ref<ColumnFiltersState>([])
const columnVisibility = ref<VisibilityState>({})
const rowSelection = ref<RowSelectionState>({})
const globalFilter = ref("")
const density = ref<Density>(props.initialDensity)

function set<T>(target: Ref<T>) {
  return (u: Updater<T>) => (target.value = typeof u === "function" ? (u as (old: T) => T)(target.value) : u)
}

/* ── Подгонка под ширину: автоскрытие колонок по приоритету, карточки — последний шаг ── */

/** Ниже этой ширины — всегда карточки. */
const CARDS_BELOW = 520
const PRIORITY_OF = { xl: 3, lg: 2, md: 1 } as const
const box = ref<HTMLDivElement>()
// стек скрытых колонок: ширина, которой не хватило, — вернуть колонку, когда контейнер станет шире
const fit = shallowRef<{ hidden: { id: string; need: number }[]; cards: number | null }>({ hidden: [], cards: null })
const pinned = new Set<string>()
const autoHidden = computed(() => fit.value.hidden.map((h) => h.id))
const cardsMode = computed(() => fit.value.cards !== null)
const visibility = computed<VisibilityState>(() =>
  // в карточках автоскрытые колонки снова видны — в карточке им места хватает
  cardsMode.value ? columnVisibility.value : { ...columnVisibility.value, ...Object.fromEntries(autoHidden.value.map((id) => [id, false])) }
)
const priorityOf = (c: Column<TData, unknown>) => {
  const meta = c.columnDef.meta
  return meta?.priority ?? (meta?.hideBelow ? PRIORITY_OF[meta.hideBelow] : 0)
}

const facetIds = computed(() => new Set(props.facets.map((f) => f.columnId)))
const cols = computed(() =>
  props.columns.map((c) => {
    const kind = c.meta?.filter
    if (kind) return { ...c, filterFn: FILTER_FNS[kind] as never }
    const id = c.id ?? ("accessorKey" in c ? String(c.accessorKey) : undefined)
    return id && facetIds.value.has(id) ? { ...c, filterFn: facetFn as never } : c
  })
)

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
  initialState: { pagination: { pageSize: props.initialPageSize } },
  enableRowSelection: true,
  onSortingChange: set(sorting),
  onColumnFiltersChange: set(columnFilters),
  onColumnVisibilityChange: set(columnVisibility),
  onRowSelectionChange: set(rowSelection),
  onGlobalFilterChange: set(globalFilter),
  globalFilterFn: "includesString",
  getCoreRowModel: getCoreRowModel(),
  getFilteredRowModel: getFilteredRowModel(),
  getSortedRowModel: getSortedRowModel(),
  getPaginationRowModel: getPaginationRowModel(),
  getFacetedRowModel: getFacetedRowModel(),
  getFacetedUniqueValues: getFacetedUniqueValues(),
  getFacetedMinMaxValues: getFacetedMinMaxValues(),
})

/** Таблица шире контейнера → скрыть следующую колонку или перейти к карточкам. Сходится за N шагов (N — число колонок). */
function checkFit() {
  const el = box.value
  if (!el || cardsMode.value || props.loading || el.clientWidth === 0) return
  const width = el.clientWidth
  if (width < CARDS_BELOW) {
    fit.value = { ...fit.value, cards: CARDS_BELOW }
    return
  }
  const tableEl = el.querySelector("table")
  if (!tableEl || tableEl.scrollWidth <= width + 1) return
  const candidate = table
    .getAllLeafColumns()
    .filter((c) => c.getIsVisible() && !pinned.has(c.id) && priorityOf(c) > 0)
    .sort((a, b) => priorityOf(b) - priorityOf(a))[0]
  fit.value = candidate
    ? { ...fit.value, hidden: [...fit.value.hidden, { id: candidate.id, need: tableEl.scrollWidth }] }
    : { ...fit.value, cards: tableEl.scrollWidth }
}

let ro: ResizeObserver | undefined
onMounted(() => {
  checkFit()
  // Контейнер стал шире → вернуть карточки в таблицу, затем скрытые колонки (в обратном порядке)
  ro = new ResizeObserver(() => {
    const width = box.value?.clientWidth ?? 0
    const f = fit.value
    if (f.cards !== null) {
      if (width >= f.cards) fit.value = { ...f, cards: null }
    } else {
      const last = f.hidden[f.hidden.length - 1]
      if (last && width >= last.need) fit.value = { ...f, hidden: f.hidden.slice(0, -1) }
    }
    void nextTick(checkFit)
  })
  ro.observe(box.value!)
})
onUpdated(checkFit)
onBeforeUnmount(() => ro?.disconnect())

/** Пользователь включил колонку в «Вид» — больше не скрываем её автоматически. */
function showColumn(id: string, show: boolean) {
  if (show) pinned.add(id)
  else pinned.delete(id)
  fit.value = { ...fit.value, hidden: fit.value.hidden.filter((h) => h.id !== id) }
  table.getColumn(id)?.toggleVisibility(show)
}

/* ── Данные для шаблона ── */

const filtered = computed(() => columnFilters.value.length > 0 || globalFilter.value !== "")
const selected = computed(() => {
  void [rowSelection.value, props.data]
  return table.getSelectedRowModel().rows.map((r) => r.original)
})
const rows = computed(() => {
  void [sorting.value, columnFilters.value, globalFilter.value, rowSelection.value, props.data, cols.value]
  return table.getRowModel().rows.slice()
})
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
  columnFilters.value.map((f) => {
    const meta = table.getAllLeafColumns().find((c) => c.id === f.id)?.columnDef.meta
    const facet = props.facets.find((x) => x.columnId === f.id)
    return {
      id: f.id,
      label: meta?.label ?? facet?.title ?? f.id,
      text: describeFilter(meta?.filter ?? (facet ? "select" : undefined), f.value, meta?.filterOptions ?? facet?.options, meta?.unit),
    }
  })
)

const pageInfo = computed(() => {
  void rows.value
  const { pageIndex, pageSize } = table.getState().pagination
  const total = table.getFilteredRowModel().rows.length
  return {
    pageIndex,
    pageSize,
    total,
    from: total === 0 ? 0 : pageIndex * pageSize + 1,
    to: Math.min(total, (pageIndex + 1) * pageSize),
    pages: table.getPageCount(),
  }
})

const stickyTop = computed(() => (props.maxHeight ? "0px" : props.stickyHeader === true ? "0px" : props.stickyHeader ? `${props.stickyHeader}px` : undefined))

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
      :class="cn(props.maxHeight && 'overflow-auto')"
      :style="props.maxHeight ? { maxHeight: props.maxHeight } : undefined"
      :tabindex="props.maxHeight ? 0 : undefined"
      :role="props.maxHeight ? 'region' : undefined"
      :aria-label="props.maxHeight ? (props.caption ?? 'Таблица с прокруткой') : undefined"
    >
      <Table :data-density="density" :container-class="cn('overflow-x-clip', props.maxHeight && 'overflow-visible')">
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
        <TableBody>
          <template v-if="props.loading">
            <TableRow v-for="i in 6" :key="`s${i}`" class="hover:bg-transparent">
              <TableCell v-for="id in visibleColumns.split(',')" :key="id"><Skeleton class="h-4 w-full max-w-32" /></TableCell>
            </TableRow>
          </template>
          <template v-else>
            <!-- строка открывается и с клавиатуры: Tab до строки, Enter или пробел -->
            <TableRow
              v-for="row in rows"
              :key="row.id"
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
        </TableBody>
      </Table>
    </div>

    <!-- Карточки — когда не помещаются даже обязательные колонки -->
    <div v-else-if="props.loading || rows.length > 0" role="list" :aria-label="props.caption">
      <template v-if="props.loading">
        <div v-for="i in 4" :key="`s${i}`" role="listitem" class="flex flex-col gap-2 border-b px-4 py-4">
          <Skeleton class="h-3 w-24" />
          <Skeleton class="h-4 w-48" />
          <Skeleton class="h-3 w-32" />
        </div>
      </template>
      <template v-else>
        <DataTableCard
          v-for="row in rows"
          :key="row.id"
          :row="row"
          :selected="row.getIsSelected()"
          :clickable="!!props.onRowClick"
          :columns-key="visibleColumns"
          @open="props.onRowClick?.(row.original)"
        />
      </template>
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

    <!-- Пагинация: у пустой таблицы листать нечего -->
    <div
      v-if="props.loading || pageInfo.total > 0"
      class="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t px-4 py-3 text-sm"
    >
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
