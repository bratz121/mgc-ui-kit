<script setup lang="ts" generic="TData">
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
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useVueTable,
  type ColumnDef,
  type ColumnFiltersState,
  type Row,
  type RowSelectionState,
  type SortingState,
  type Updater,
  type VisibilityState,
} from "@tanstack/vue-table"
import { computed, ref, type Ref } from "vue"

import Badge from "@/components/badge/Badge.vue"
import Button from "@/components/button/Button.vue"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/dropdown-menu"
import { Separator, Skeleton } from "@/components/misc"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/table"
import { cn } from "@/lib/utils"
import type { Density, FacetFilter } from "./columns"

/*
 * DataTable — таблица данных кита MGC (TanStack Table v8), Vue-версия.
 * Спецификация: docs/03-components.md → DataTable, docs/09-vue.md.
 *
 * Широкий контейнер — таблица; узкий (< 576px, container query) — карточки.
 * Слоты: #toolbar-actions (кнопки справа в тулбаре), #bulk-actions="{ rows, clear }" (действия над выбранными).
 * MGC (Vue): фильтр по значениям — меню с флажками и счётчиками (в React — поповер с поиском, Command).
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
    /** Высота области прокрутки — включает закреплённую шапку. */
    maxHeight?: string
    emptyTitle?: string
    emptyDescription?: string
    /** Клик по строке (обработчик @row-click объявлен пропсом, чтобы показывать курсор-указатель). */
    onRowClick?: (row: TData) => void
    class?: string
  }>(),
  {
    getRowId: undefined,
    searchPlaceholder: "Поиск",
    facets: () => [],
    pageSizeOptions: () => [10, 20, 50, 100],
    initialPageSize: 10,
    initialDensity: "default",
    maxHeight: undefined,
    emptyTitle: "Ничего не найдено",
    emptyDescription: "Измените условия поиска или сбросьте фильтры.",
    onRowClick: undefined,
    class: undefined,
  }
)
defineSlots<{
  "toolbar-actions"?: () => unknown
  "bulk-actions"?: (p: { rows: TData[]; clear: () => void }) => unknown
}>()

const sorting = ref<SortingState>([])
const columnFilters = ref<ColumnFiltersState>([])
const columnVisibility = ref<VisibilityState>({})
const rowSelection = ref<RowSelectionState>({})
const globalFilter = ref("")
const density = ref<Density>(props.initialDensity)

function set<T>(target: Ref<T>) {
  return (u: Updater<T>) => (target.value = typeof u === "function" ? (u as (old: T) => T)(target.value) : u)
}

const facetFilterFn = (row: Row<TData>, id: string, value: string[]) => value.includes(String(row.getValue(id)))
const facetIds = computed(() => new Set(props.facets.map((f) => f.columnId)))
const cols = computed(() =>
  props.columns.map((c) => {
    const id = c.id ?? ("accessorKey" in c ? String(c.accessorKey) : undefined)
    return id && facetIds.value.has(id) ? { ...c, filterFn: facetFilterFn as never } : c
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
      return columnVisibility.value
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
})

const filtered = computed(() => columnFilters.value.length > 0 || globalFilter.value !== "")
const selected = computed(() => {
  void rowSelection.value
  return table.getSelectedRowModel().rows.map((r) => r.original)
})
const rows = computed(() => {
  void [sorting.value, columnFilters.value, globalFilter.value, rowSelection.value, props.data]
  return table.getRowModel().rows
})
const clearSelection = () => table.resetRowSelection()
const reset = () => {
  table.resetColumnFilters()
  globalFilter.value = ""
}

/* Фильтры по значениям */
function facetSelected(f: FacetFilter) {
  return new Set((table.getColumn(f.columnId)?.getFilterValue() as string[] | undefined) ?? [])
}
function toggleFacet(f: FacetFilter, value: string, on: boolean) {
  const next = facetSelected(f)
  if (on) next.add(value)
  else next.delete(value)
  table.getColumn(f.columnId)?.setFilterValue(next.size ? Array.from(next) : undefined)
}
function facetCount(f: FacetFilter, value: string) {
  return table.getColumn(f.columnId)?.getFacetedUniqueValues().get(value) ?? 0
}

/* Пагинация */
const pageInfo = computed(() => {
  void [rows.value]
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

const HIDE_BELOW = { md: "@max-3xl/dt:hidden", lg: "@max-4xl/dt:hidden", xl: "@max-5xl/dt:hidden" } as const
const hideClass = (meta?: { hideBelow?: "md" | "lg" | "xl" }) => (meta?.hideBelow ? HIDE_BELOW[meta.hideBelow] : undefined)

/* Карточка строки для узкого контейнера */
function cardParts(row: Row<TData>) {
  const all = row.getVisibleCells()
  const cells = all.filter((c) => c.column.columnDef.meta?.mobile !== "hidden")
  const by = (role: string) => cells.find((c) => c.column.columnDef.meta?.mobile === role)
  return {
    title: by("title"),
    subtitle: by("subtitle"),
    badge: by("badge"),
    rest: cells.filter((c) => c.column.id !== "actions" && !["title", "subtitle", "badge"].includes(c.column.columnDef.meta?.mobile ?? "")),
    select: all.find((c) => c.column.id === "select"),
    actions: all.find((c) => c.column.id === "actions"),
  }
}
</script>

<template>
  <div :class="cn('@container/dt overflow-hidden rounded-xl bg-card text-card-foreground ring-1 ring-foreground/10', props.class)">
    <!-- Тулбар -->
    <div class="flex flex-wrap items-center gap-2 border-b p-3">
      <div
        data-slot="input-group"
        class="relative flex h-8 w-full min-w-0 items-center rounded-lg border border-input shadow-2xs transition-colors has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/50 @2xl/dt:w-72 dark:bg-input/30"
      >
        <SearchIcon class="pointer-events-none ml-2.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        <input
          v-model="globalFilter"
          type="search"
          :placeholder="props.searchPlaceholder"
          :aria-label="props.searchPlaceholder"
          class="h-full min-w-0 flex-1 bg-transparent px-2 text-base outline-none placeholder:text-muted-foreground md:text-sm [&::-webkit-search-cancel-button]:hidden"
        />
        <Button v-if="globalFilter" variant="ghost" size="icon-xs" class="mr-1" @click="globalFilter = ''">
          <XIcon />
          <span class="sr-only">Очистить поиск</span>
        </Button>
      </div>

      <DropdownMenu v-for="f in props.facets" :key="f.columnId">
        <DropdownMenuTrigger as-child>
          <Button variant="outline" class="border-dashed">
            <PlusCircleIcon data-icon="inline-start" />
            {{ f.title }}
            <template v-if="facetSelected(f).size > 0">
              <Separator orientation="vertical" class="mx-0.5 h-4 self-center!" />
              <Badge v-if="facetSelected(f).size > 2" variant="secondary">{{ facetSelected(f).size }} выбрано</Badge>
              <template v-else>
                <Badge v-for="o in f.options.filter((o) => facetSelected(f).has(o.value))" :key="o.value" variant="secondary">{{ o.label }}</Badge>
              </template>
            </template>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent class="w-60">
          <DropdownMenuGroup>
            <DropdownMenuLabel>{{ f.title }}</DropdownMenuLabel>
            <DropdownMenuCheckboxItem
              v-for="o in f.options"
              :key="o.value"
              :model-value="facetSelected(f).has(o.value)"
              @update:model-value="(v: boolean) => toggleFacet(f, o.value, v)"
              @select="(e: Event) => e.preventDefault()"
            >
              <span class="flex-1">{{ o.label }}</span>
              <span class="font-mono text-xs text-muted-foreground tabular-nums">{{ facetCount(f, o.value) }}</span>
            </DropdownMenuCheckboxItem>
          </DropdownMenuGroup>
          <template v-if="facetSelected(f).size > 0">
            <DropdownMenuSeparator />
            <DropdownMenuItem class="justify-center" @select="table.getColumn(f.columnId)?.setFilterValue(undefined)">Сбросить фильтр</DropdownMenuItem>
          </template>
        </DropdownMenuContent>
      </DropdownMenu>

      <Button v-if="filtered" variant="ghost" @click="reset">
        Сбросить
        <XIcon data-icon="inline-end" />
      </Button>

      <div class="ml-auto flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger as-child>
            <Button variant="outline">
              <Settings2Icon data-icon="inline-start" />
              <span class="max-sm:sr-only">Вид</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" class="w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Колонки</DropdownMenuLabel>
              <DropdownMenuCheckboxItem
                v-for="c in table.getAllColumns().filter((c) => c.getCanHide())"
                :key="c.id"
                :model-value="c.getIsVisible()"
                @update:model-value="(v: boolean) => c.toggleVisibility(v)"
                @select="(e: Event) => e.preventDefault()"
              >
                {{ c.columnDef.meta?.label ?? c.id }}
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

    <!-- Панель массовых действий -->
    <div v-if="$slots['bulk-actions'] && selected.length > 0" class="flex flex-wrap items-center gap-2 border-b bg-module-soft px-4 py-2 animate-in fade-in duration-150">
      <span class="text-sm font-medium tabular-nums">Выбрано: {{ selected.length }}</span>
      <div class="flex flex-wrap items-center gap-2"><slot name="bulk-actions" :rows="selected" :clear="clearSelection" /></div>
      <Button variant="ghost" size="sm" class="ml-auto" @click="clearSelection">Снять выделение</Button>
    </div>

    <!-- Таблица — широкий контейнер -->
    <div :class="cn('@max-xl/dt:hidden', props.maxHeight && 'overflow-auto overscroll-contain')" :style="props.maxHeight ? { maxHeight: props.maxHeight } : undefined">
      <Table :data-density="density" :container-class="props.maxHeight ? 'overflow-visible' : undefined">
        <TableHeader :class="cn(props.maxHeight && 'sticky top-0 z-[1] [&_th]:bg-muted')">
          <TableRow v-for="hg in table.getHeaderGroups()" :key="hg.id" class="hover:bg-transparent">
            <TableHead
              v-for="h in hg.headers"
              :key="h.id"
              :aria-sort="h.column.getIsSorted() === 'asc' ? 'ascending' : h.column.getIsSorted() === 'desc' ? 'descending' : undefined"
              :class="cn(h.column.columnDef.meta?.align === 'right' && 'text-right', hideClass(h.column.columnDef.meta))"
            >
              <FlexRender v-if="!h.isPlaceholder" :render="h.column.columnDef.header" :props="h.getContext()" />
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <template v-if="props.loading">
            <TableRow v-for="i in 6" :key="i" class="hover:bg-transparent">
              <TableCell v-for="j in table.getVisibleLeafColumns().length" :key="j"><Skeleton class="h-4 w-full max-w-32" /></TableCell>
            </TableRow>
          </template>
          <template v-else>
            <TableRow
              v-for="row in rows"
              :key="row.id"
              :data-state="row.getIsSelected() ? 'selected' : undefined"
              :class="cn(props.onRowClick && 'cursor-pointer')"
              @click="props.onRowClick?.(row.original)"
            >
              <TableCell
                v-for="cell in row.getVisibleCells()"
                :key="cell.id"
                :class="cn(cell.column.columnDef.meta?.align === 'right' && 'text-right tabular-nums', hideClass(cell.column.columnDef.meta))"
              >
                <FlexRender :render="cell.column.columnDef.cell" :props="cell.getContext()" />
              </TableCell>
            </TableRow>
          </template>
        </TableBody>
      </Table>
    </div>

    <!-- Карточки — узкий контейнер -->
    <div class="@xl/dt:hidden">
      <template v-if="props.loading">
        <div v-for="i in 4" :key="i" class="flex flex-col gap-2 border-b px-4 py-4">
          <Skeleton class="h-3 w-24" />
          <Skeleton class="h-4 w-48" />
          <Skeleton class="h-3 w-32" />
        </div>
      </template>
      <template v-else>
        <div
          v-for="row in rows"
          :key="row.id"
          :data-state="row.getIsSelected() ? 'selected' : undefined"
          :class="cn('flex flex-col gap-3 border-b px-4 py-3.5 last:border-b-0 data-[state=selected]:bg-module-soft', props.onRowClick && 'cursor-pointer active:bg-muted/60')"
          @click="props.onRowClick?.(row.original)"
        >
          <template v-for="p in [cardParts(row)]" :key="row.id">
            <div class="flex items-start gap-3">
              <div v-if="p.select" class="pt-0.5"><FlexRender :render="p.select.column.columnDef.cell" :props="p.select.getContext()" /></div>
              <div class="flex min-w-0 flex-1 flex-col gap-0.5">
                <div v-if="p.subtitle" class="text-xs text-muted-foreground"><FlexRender :render="p.subtitle.column.columnDef.cell" :props="p.subtitle.getContext()" /></div>
                <div v-if="p.title" class="font-medium"><FlexRender :render="p.title.column.columnDef.cell" :props="p.title.getContext()" /></div>
              </div>
              <div class="flex shrink-0 items-center gap-1">
                <FlexRender v-if="p.badge" :render="p.badge.column.columnDef.cell" :props="p.badge.getContext()" />
                <div v-if="p.actions" class="-my-1 -mr-2"><FlexRender :render="p.actions.column.columnDef.cell" :props="p.actions.getContext()" /></div>
              </div>
            </div>
            <dl v-if="p.rest.length > 0" class="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              <div v-for="c in p.rest" :key="c.id" class="flex min-w-0 flex-col">
                <dt class="text-xs text-muted-foreground">{{ c.column.columnDef.meta?.label ?? c.column.id }}</dt>
                <dd class="truncate"><FlexRender :render="c.column.columnDef.cell" :props="c.getContext()" /></dd>
              </div>
            </dl>
          </template>
        </div>
      </template>
    </div>

    <!-- Пусто -->
    <div v-if="!props.loading && rows.length === 0" data-slot="empty" class="flex flex-col items-center justify-center gap-4 px-6 py-12 text-center">
      <div class="flex size-10 items-center justify-center rounded-lg bg-muted text-foreground [&_svg]:size-5"><SearchIcon aria-hidden="true" /></div>
      <div class="flex max-w-sm flex-col items-center gap-1">
        <div class="text-base font-medium">{{ props.emptyTitle }}</div>
        <p class="text-sm text-muted-foreground">{{ props.emptyDescription }}</p>
      </div>
      <Button v-if="filtered" variant="outline" @click="reset">Сбросить фильтры</Button>
    </div>

    <!-- Пагинация -->
    <div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t px-4 py-3 text-sm">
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
          <Button variant="outline" size="icon-sm" class="max-sm:hidden" :disabled="!table.getCanNextPage()" @click="table.setPageIndex(pageInfo.pages - 1)">
            <ChevronsRightIcon /><span class="sr-only">Последняя страница</span>
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>
