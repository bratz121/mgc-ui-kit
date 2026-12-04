/*
 * Ядро DataTable без React и Vue: фильтры колонок, подписи фильтров, подгонка колонок под ширину,
 * части карточки строки, счётчик страницы. React (data-table.tsx) и Vue (packages/ui-vue/…/data-table)
 * только рисуют — поведение таблицы задаётся здесь и проверяется юнит-тестами (tests/unit/table-core.test.ts).
 * Типы TanStack Table сюда не тянем: ядру хватает того, что строка отдаёт значение по id колонки.
 */

/* ── Фильтры ── */

export type FilterKind = "select" | "text" | "range" | "date"
export type FilterOptionLike = { value: string; label: string }
export type RangeValue = [number | undefined, number | undefined]
export type DateValue = [number, number]

/** Строка таблицы, как её видит фильтр. */
type RowLike = { getValue: (id: string) => unknown }

/** Фильтр-список: значение колонки — одно из выбранных. */
export const facetFilterFn = (row: RowLike, id: string, value: string[]) => value.includes(String(row.getValue(id)))

/** filterFn по типу фильтра колонки (meta.filter). */
export const FILTER_FNS = {
  select: facetFilterFn,
  text: (row: RowLike, id: string, q: string) =>
    String(row.getValue(id) ?? "")
      .toLowerCase()
      .includes(q.trim().toLowerCase()),
  range: (row: RowLike, id: string, [min, max]: RangeValue) => {
    const v = Number(row.getValue(id))
    return (min === undefined || v >= min) && (max === undefined || v <= max)
  },
  date: (row: RowLike, id: string, [from, to]: DateValue) => {
    const v = Number(row.getValue(id))
    return v >= from && v <= to
  },
}

type ColumnLike = { id?: string; accessorKey?: unknown; meta?: { filter?: FilterKind } }

/**
 * Колонки с filterFn: по meta.filter, а без него — фильтр-список, если колонка есть среди фасетов тулбара.
 * Колонка узнаётся по id, а без id — по accessorKey.
 */
export function withFilterFns<C extends ColumnLike>(columns: C[], facetIds: ReadonlySet<string>): C[] {
  return columns.map((c) => {
    const kind = c.meta?.filter
    if (kind) return { ...c, filterFn: FILTER_FNS[kind] }
    const id = c.id ?? (c.accessorKey === undefined ? undefined : String(c.accessorKey))
    return id && facetIds.has(id) ? { ...c, filterFn: facetFilterFn } : c
  })
}

export const fmtNum = (n: number) => n.toLocaleString("ru-RU")
const fmtDay = (ms: number) => new Date(ms).toLocaleDateString("ru-RU")

/** Человеческое описание значения фильтра — для плашки над таблицей: «10–20 мин», «01.12.2026 — 07.12.2026», «Пуск, Стоп и ещё 2». */
export function describeFilter(kind: FilterKind | undefined, value: unknown, options?: FilterOptionLike[], unit?: string): string {
  if (kind === "range") {
    const [min, max] = value as RangeValue
    const u = unit ? ` ${unit}` : ""
    if (min !== undefined && max !== undefined) return `${fmtNum(min)}–${fmtNum(max)}${u}`
    return min !== undefined ? `от ${fmtNum(min)}${u}` : `до ${fmtNum(max!)}${u}`
  }
  if (kind === "date") {
    const [from, to] = value as DateValue
    return fmtDay(from) === fmtDay(to) ? fmtDay(from) : `${fmtDay(from)} — ${fmtDay(to)}`
  }
  if (kind === "text") return `«${value as string}»`
  const labels = (value as string[]).map((v) => options?.find((o) => o.value === v)?.label ?? v)
  return labels.length > 2 ? `${labels.slice(0, 2).join(", ")} и ещё ${labels.length - 2}` : labels.join(", ")
}

type FilterMeta = { label?: string; filter?: FilterKind; filterOptions?: FilterOptionLike[]; unit?: string }
type FacetLike = { title: string; options: FilterOptionLike[] }

/** Плашка включённого фильтра: «Статус: Остановка». Без meta.filter колонка из фасетов тулбара — фильтр-список. */
export function filterChip(filter: { id: string; value: unknown }, meta?: FilterMeta, facet?: FacetLike): { id: string; label: string; text: string } {
  const kind = meta?.filter ?? (facet ? "select" : undefined)
  return {
    id: filter.id,
    label: meta?.label ?? facet?.title ?? filter.id,
    text: describeFilter(kind, filter.value, meta?.filterOptions ?? facet?.options, meta?.unit),
  }
}

/** Значение фильтра «число»: пустые обе границы — фильтра нет. */
export const rangeFilterValue = (min: number | undefined, max: number | undefined): RangeValue | undefined =>
  min === undefined && max === undefined ? undefined : [min, max]

/** Граница из поля ввода: пусто — нет границы; запятая — дробная часть. */
export const parseBound = (text: string | number | undefined): number | undefined =>
  text === undefined || String(text).trim() === "" ? undefined : Number(String(text).replace(",", "."))

/** Быстрые пороги «больше …» — четверть, половина и три четверти размаха значений колонки. */
export function rangeQuickValues(lo: number | undefined, hi: number | undefined): number[] {
  if (lo === undefined || hi === undefined || !(hi > lo)) return []
  return [0.25, 0.5, 0.75].map((k) => Math.round(lo + (hi - lo) * k))
}

/** Значение фильтра «период»: с начала первого дня до конца последнего (мс). Без конца — один день. */
export function dayRangeValue(from: Date, to: Date = from): DateValue {
  return [new Date(from.getFullYear(), from.getMonth(), from.getDate()).getTime(), new Date(to.getFullYear(), to.getMonth(), to.getDate(), 23, 59, 59, 999).getTime()]
}

/* ── Подгонка под ширину: автоскрытие колонок по приоритету, карточки — последний шаг ── */

/** Уже этой ширины контейнера — всегда карточки. */
export const CARDS_BELOW = 520

/**
 * Состояние подгонки. hidden — стек автоскрытых колонок и ширина таблицы, которой не хватило:
 * контейнер стал не уже need — колонку можно вернуть. cards — ширина, с которой карточки снова станут таблицей; null — таблица.
 */
export type FitState = { hidden: { id: string; need: number }[]; cards: number | null }
export const INITIAL_FIT: FitState = { hidden: [], cards: null }

type PriorityMeta = { priority?: number; hideBelow?: "md" | "lg" | "xl" }
const PRIORITY_OF = { xl: 3, lg: 2, md: 1 } as const

/** Порядок автоскрытия колонки: больше — скрывается раньше; 0 — не скрывать. hideBelow — устаревшая запись того же (до 0.7). */
export const columnPriority = (meta?: PriorityMeta) => meta?.priority ?? (meta?.hideBelow ? PRIORITY_OF[meta.hideBelow] : 0)

/**
 * Шаг сужения после отрисовки: таблица шире контейнера → скрыть следующую по приоритету колонку,
 * а когда скрывать нечего — перейти к карточкам. Сходится за N шагов (N — число колонок).
 * columns — видимые колонки; pinned — включённые пользователем в «Вид», их не скрываем.
 */
export function shrinkFit(
  fit: FitState,
  { width, tableWidth, columns, pinned }: { width: number; tableWidth: number | null; columns: { id: string; priority: number }[]; pinned: ReadonlySet<string> }
): FitState {
  if (fit.cards !== null || width === 0) return fit
  if (width < CARDS_BELOW) return { ...fit, cards: CARDS_BELOW }
  if (tableWidth === null || tableWidth <= width + 1) return fit
  const candidate = columns.filter((c) => c.priority > 0 && !pinned.has(c.id) && !fit.hidden.some((h) => h.id === c.id)).sort((a, b) => b.priority - a.priority)[0]
  return candidate ? { ...fit, hidden: [...fit.hidden, { id: candidate.id, need: tableWidth }] } : { ...fit, cards: tableWidth }
}

/** Контейнер стал шире: сначала карточки снова становятся таблицей, затем возвращаются скрытые колонки — в обратном порядке. */
export function growFit(fit: FitState, width: number): FitState {
  if (fit.cards !== null) return width >= fit.cards ? { ...fit, cards: null } : fit
  const last = fit.hidden[fit.hidden.length - 1]
  return last && width >= last.need ? { ...fit, hidden: fit.hidden.slice(0, -1) } : fit
}

/** Пользователь включил или выключил колонку в «Вид» — она выходит из автоскрытия. */
export const releaseColumn = (fit: FitState, id: string): FitState => ({ ...fit, hidden: fit.hidden.filter((h) => h.id !== id) })

/** Видимость колонок для таблицы: выбор пользователя плюс автоскрытые. В карточках автоскрытые снова видны — там им хватает места. */
export function fitVisibility(fit: FitState, visibility: Record<string, boolean>): Record<string, boolean> {
  return fit.cards !== null ? visibility : { ...visibility, ...Object.fromEntries(fit.hidden.map((h) => [h.id, false])) }
}

/* ── Карточка строки ── */

type CellLike = { column: { id: string; columnDef: { meta?: { mobile?: "title" | "subtitle" | "badge" | "hidden" } } } }

/** Части карточки по meta.mobile: заголовок, подзаголовок, бейдж, остальные поля; чекбокс и действия — отдельно. */
export function cardParts<C extends CellLike>(cells: C[]) {
  const shown = cells.filter((c) => c.column.columnDef.meta?.mobile !== "hidden")
  const by = (role: "title" | "subtitle" | "badge") => shown.find((c) => c.column.columnDef.meta?.mobile === role)
  return {
    title: by("title"),
    subtitle: by("subtitle"),
    badge: by("badge"),
    rest: shown.filter((c) => c.column.id !== "actions" && c.column.id !== "select" && !["title", "subtitle", "badge"].includes(c.column.columnDef.meta?.mobile ?? "")),
    select: cells.find((c) => c.column.id === "select"),
    actions: cells.find((c) => c.column.id === "actions"),
  }
}

/* ── Страницы ── */

/** «11–20 из 134»: номера первой и последней строки на странице. */
export function pageRange(pageIndex: number, pageSize: number, total: number) {
  return { from: total === 0 ? 0 : pageIndex * pageSize + 1, to: Math.min(total, (pageIndex + 1) * pageSize), total }
}

/* ── Серверный режим: страницы, сортировку, поиск и фильтры считает сервер ── */

/** Запрос к серверу — всё, что пользователь задал в таблице. Значения фильтров — как у колонок (см. FILTER_FNS). */
export type TableQuery = {
  pageIndex: number
  pageSize: number
  sorting: { id: string; desc: boolean }[]
  search: string
  filters: { id: string; value: unknown }[]
}

/** Поиск уходит на сервер, когда пользователь перестал печатать (мс). */
export const SEARCH_DEBOUNCE = 300

/** Запрос из состояния таблицы TanStack. */
export function tableQuery(state: {
  pagination: { pageIndex: number; pageSize: number }
  sorting: { id: string; desc: boolean }[]
  globalFilter?: string
  columnFilters: { id: string; value: unknown }[]
}): TableQuery {
  return {
    pageIndex: state.pagination.pageIndex,
    pageSize: state.pagination.pageSize,
    sorting: state.sorting.map(({ id, desc }) => ({ id, desc })),
    search: (state.globalFilter ?? "").trim(),
    filters: state.columnFilters.map(({ id, value }) => ({ id, value })),
  }
}

/** Ключ запроса; withPage=false — без страницы и её размера, только «что выбираем». */
const keyOf = (q: TableQuery, withPage: boolean) => JSON.stringify(withPage ? q : { ...q, pageIndex: 0, pageSize: 0 })

/** Запросы совпадают — повторно на сервер не ходим. */
export const sameQuery = (a: TableQuery | null, b: TableQuery) => a !== null && keyOf(a, true) === keyOf(b, true)

/**
 * Следующий запрос: сменились сортировка, поиск или фильтры (или размер страницы) — снова первая страница,
 * иначе пользователь окажется на 7-й странице выборки из двух.
 */
export function nextQuery(prev: TableQuery | null, next: TableQuery): TableQuery {
  if (!prev || next.pageIndex === 0) return next
  const selectionChanged = keyOf(prev, false) !== keyOf(next, false) || prev.pageSize !== next.pageSize
  return selectionChanged ? { ...next, pageIndex: 0 } : next
}

/**
 * Запрос над массивом — как его выполнил бы сервер: для прототипов, демо и тестов.
 * value(row, id) — значение колонки; поиск — подстрока в любом значении из searchIn (по умолчанию — во всех колонках фильтров и сортировки).
 */
export function runQuery<T>(
  rows: T[],
  q: TableQuery,
  { value, filterKinds = {}, searchIn }: { value: (row: T, id: string) => unknown; filterKinds?: Record<string, FilterKind>; searchIn: string[] }
): { rows: T[]; rowCount: number } {
  const needle = q.search.toLowerCase()
  let out = rows.filter((row) => {
    if (needle && !searchIn.some((id) => String(value(row, id) ?? "").toLowerCase().includes(needle))) return false
    return q.filters.every((f) => {
      const like: RowLike = { getValue: (id) => value(row, id) }
      const fn = FILTER_FNS[filterKinds[f.id] ?? "select"] as (r: RowLike, id: string, v: unknown) => boolean
      return fn(like, f.id, f.value)
    })
  })
  for (const s of [...q.sorting].reverse()) {
    out = [...out].sort((a, b) => {
      const x = value(a, s.id)
      const y = value(b, s.id)
      const c = typeof x === "number" && typeof y === "number" ? x - y : String(x ?? "").localeCompare(String(y ?? ""), "ru", { numeric: true })
      return s.desc ? -c : c
    })
  }
  return { rows: out.slice(q.pageIndex * q.pageSize, (q.pageIndex + 1) * q.pageSize), rowCount: out.length }
}

/* ── Виртуальная прокрутка: рисуются только строки в окне прокрутки ── */

/** Сколько строк рисовать сверх видимых — сверху и снизу, чтобы при быстрой прокрутке не мелькала пустота. */
export const OVERSCAN = 8
/** Карточек за раз в режиме виртуальной прокрутки на узком экране: дальше — «Показать ещё». */
export const CARD_STEP = 50

/** Высота области прокрутки по умолчанию. */
export const VIRTUAL_HEIGHT = "36rem"
/** Пока строку и область не измерили (первая отрисовка): строка 40 px, область 600 px. */
const ROW_FALLBACK = 40
const VIEWPORT_FALLBACK = 600

/**
 * Окно строк для отрисовки: [start, end) и высота пустых отступов до и после — полоса прокрутки
 * остаётся как у полного списка. Высота строки одинаковая (плотность таблицы), её меряют по первой строке.
 * Строк стало меньше, а прокрутка осталась ниже конца — берём последний экран, не ждём события scroll от браузера.
 */
export function virtualWindow({ scrollTop, viewport, rowHeight, total, overscan = OVERSCAN }: { scrollTop: number; viewport: number; rowHeight: number; total: number; overscan?: number }) {
  const h = rowHeight > 0 && Number.isFinite(rowHeight) ? rowHeight : ROW_FALLBACK
  const view = viewport > 0 ? viewport : VIEWPORT_FALLBACK
  const top = Math.min(Math.max(0, scrollTop), Math.max(0, total * h - view))
  const first = Math.floor(top / h)
  const start = Math.max(0, Math.min(total, first - overscan))
  const end = Math.min(total, first + Math.ceil(view / h) + overscan)
  return { start, end: Math.max(start, end), before: start * h, after: Math.max(0, total - Math.max(start, end)) * h }
}

export type VirtualWindow = ReturnType<typeof virtualWindow>

/**
 * Что рисует таблица в режиме virtual: в таблице — окно строк, в карточках (узкий экран) — первые cardLimit
 * и сколько добавит «Показать ещё» (0 — кнопки нет). Одна функция для React и Vue.
 */
export function virtualRows<T>(
  rows: T[],
  { cards, scrollTop, viewport, rowHeight, cardLimit }: { cards: boolean; scrollTop: number; viewport: number; rowHeight: number; cardLimit: number }
): { win: VirtualWindow | null; shown: T[]; more: number } {
  if (cards) {
    const shown = rows.slice(0, cardLimit)
    return { win: null, shown, more: Math.min(CARD_STEP, rows.length - shown.length) }
  }
  const win = virtualWindow({ scrollTop, viewport, rowHeight, total: rows.length })
  return { win, shown: rows.slice(win.start, win.end), more: 0 }
}

/** Номера для скринридера: строка заголовка — 1, данные — с 2; aria-rowcount — все строки + заголовок. */
export const ariaRowIndex = (win: VirtualWindow, i: number) => win.start + i + 2
export const ariaRowCount = (total: number) => total + 1
