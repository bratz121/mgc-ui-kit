import { describe, expect, it } from "vitest"

import {
  CARDS_BELOW,
  cardParts,
  columnPriority,
  dayRangeValue,
  describeFilter,
  FILTER_FNS,
  filterChip,
  fitVisibility,
  growFit,
  INITIAL_FIT,
  pageRange,
  parseBound,
  rangeFilterValue,
  rangeQuickValues,
  releaseColumn,
  shrinkFit,
  withFilterFns,
  type FitState,
  type TableQuery,
  nextQuery,
  runQuery,
  sameQuery,
  tableQuery,
  virtualRows,
  virtualWindow,
} from "@/components/mgc/table-core"

const row = (values: Record<string, unknown>) => ({ getValue: (id: string) => values[id] })

describe("фильтры", () => {
  it("список, текст, число и период", () => {
    expect(FILTER_FNS.select(row({ s: "run" }), "s", ["run", "stop"])).toBe(true)
    expect(FILTER_FNS.select(row({ s: "idle" }), "s", ["run"])).toBe(false)
    expect(FILTER_FNS.text(row({ n: "Пресс №4" }), "n", "  пресс ")).toBe(true)
    expect(FILTER_FNS.text(row({ n: null }), "n", "a")).toBe(false)
    expect(FILTER_FNS.range(row({ v: 15 }), "v", [10, undefined])).toBe(true)
    expect(FILTER_FNS.range(row({ v: 15 }), "v", [undefined, 14])).toBe(false)
    expect(FILTER_FNS.date(row({ d: 5 }), "d", [1, 10])).toBe(true)
    expect(FILTER_FNS.date(row({ d: 11 }), "d", [1, 10])).toBe(false)
  })

  it("filterFn — по meta.filter, а без него — список для колонок из фасетов (по id или accessorKey)", () => {
    const [byMeta, byId, byKey, plain] = withFilterFns(
      [{ id: "a", meta: { filter: "range" as const } }, { id: "status" }, { accessorKey: "line" }, { id: "name" }],
      new Set(["status", "line"])
    ) as { filterFn?: unknown }[]
    expect(byMeta.filterFn).toBe(FILTER_FNS.range)
    expect(byId.filterFn).toBe(FILTER_FNS.select)
    expect(byKey.filterFn).toBe(FILTER_FNS.select)
    expect(plain.filterFn).toBeUndefined()
  })

  it("подписи плашек", () => {
    // разряды ru-RU разделяет неразрывный пробел
    expect(describeFilter("range", [1000, 2000], undefined, "мин")).toBe("1 000–2 000 мин")
    expect(describeFilter("range", [5, undefined])).toBe("от 5")
    expect(describeFilter("range", [undefined, 5], undefined, "шт")).toBe("до 5 шт")
    const day = dayRangeValue(new Date(2026, 11, 4))
    expect(describeFilter("date", day)).toBe("04.12.2026")
    expect(describeFilter("date", dayRangeValue(new Date(2026, 11, 1), new Date(2026, 11, 7)))).toBe("01.12.2026 — 07.12.2026")
    expect(describeFilter("text", "пресс")).toBe("«пресс»")
    const options = [
      { value: "a", label: "Пуск" },
      { value: "b", label: "Стоп" },
    ]
    expect(describeFilter("select", ["a", "b"], options)).toBe("Пуск, Стоп")
    expect(describeFilter(undefined, ["a", "b", "c", "d"], options)).toBe("Пуск, Стоп и ещё 2")
  })

  it("плашка: подпись колонки, иначе заголовок фасета, иначе id", () => {
    const facet = { title: "Статус", options: [{ value: "run", label: "Работа" }] }
    expect(filterChip({ id: "status", value: ["run"] }, undefined, facet)).toEqual({ id: "status", label: "Статус", text: "Работа" })
    expect(filterChip({ id: "t", value: [1, 2] }, { label: "Простой", filter: "range", unit: "мин" })).toEqual({ id: "t", label: "Простой", text: "1–2 мин" })
    expect(filterChip({ id: "x", value: "q" }, { filter: "text" }).label).toBe("x")
  })

  it("фильтр «число»: границы, пустое значение, быстрые пороги", () => {
    expect(parseBound("")).toBeUndefined()
    expect(parseBound(" ")).toBeUndefined()
    expect(parseBound("2,5")).toBe(2.5)
    expect(parseBound(7)).toBe(7)
    expect(rangeFilterValue(undefined, undefined)).toBeUndefined()
    expect(rangeFilterValue(1, undefined)).toEqual([1, undefined])
    expect(rangeQuickValues(0, 100)).toEqual([25, 50, 75])
    expect(rangeQuickValues(5, 5)).toEqual([])
    expect(rangeQuickValues(undefined, 5)).toEqual([])
  })

  it("период — с начала первого дня до конца последнего", () => {
    const [from, to] = dayRangeValue(new Date(2026, 11, 4, 15, 30))
    expect(new Date(from)).toEqual(new Date(2026, 11, 4))
    expect(new Date(to)).toEqual(new Date(2026, 11, 4, 23, 59, 59, 999))
  })
})

describe("подгонка под ширину", () => {
  const columns = [
    { id: "name", priority: 0 },
    { id: "line", priority: 1 },
    { id: "note", priority: 3 },
    { id: "shift", priority: 2 },
  ]
  const shrink = (fit: FitState, width: number, tableWidth: number | null, pinned = new Set<string>()) =>
    shrinkFit(fit, { width, tableWidth, columns: columns.filter((c) => !fit.hidden.some((h) => h.id === c.id)), pinned })

  it("помещается — ничего не меняется", () => {
    expect(shrink(INITIAL_FIT, 1000, 1000)).toBe(INITIAL_FIT)
    expect(shrink(INITIAL_FIT, 0, 2000)).toBe(INITIAL_FIT)
  })

  it("скрывает колонки по приоритету, затем — карточки", () => {
    let fit = shrink(INITIAL_FIT, 800, 1100)
    expect(fit.hidden).toEqual([{ id: "note", need: 1100 }])
    fit = shrink(fit, 800, 950)
    fit = shrink(fit, 800, 900)
    expect(fit.hidden.map((h) => h.id)).toEqual(["note", "shift", "line"])
    fit = shrink(fit, 800, 850)
    expect(fit.cards).toBe(850)
  })

  it("включённые пользователем колонки не скрывает", () => {
    expect(shrink(INITIAL_FIT, 800, 1100, new Set(["note"])).hidden).toEqual([{ id: "shift", need: 1100 }])
  })

  it("уже 520px — сразу карточки", () => {
    expect(shrink(INITIAL_FIT, CARDS_BELOW - 1, null).cards).toBe(CARDS_BELOW)
  })

  it("одна и та же колонка не скрывается дважды (повтор эффекта в React)", () => {
    const fit = shrink(INITIAL_FIT, 800, 1100)
    expect(shrinkFit(fit, { width: 800, tableWidth: 1100, columns, pinned: new Set() }).hidden.map((h) => h.id)).toEqual(["note", "shift"])
  })

  it("при расширении: сначала таблица вместо карточек, затем колонки в обратном порядке", () => {
    const fit: FitState = { hidden: [{ id: "note", need: 1100 }, { id: "shift", need: 950 }], cards: 900 }
    expect(growFit(fit, 899)).toBe(fit)
    const table = growFit(fit, 900)
    expect(table.cards).toBeNull()
    const one = growFit(table, 1000)
    expect(one.hidden.map((h) => h.id)).toEqual(["note"])
    expect(growFit(one, 1099)).toBe(one)
    expect(growFit(one, 1100).hidden).toEqual([])
  })

  it("видимость: выбор пользователя и автоскрытые; в карточках автоскрытые видны", () => {
    const fit: FitState = { hidden: [{ id: "note", need: 1100 }], cards: null }
    expect(fitVisibility(fit, { line: false })).toEqual({ line: false, note: false })
    expect(fitVisibility({ ...fit, cards: 600 }, { line: false })).toEqual({ line: false })
    expect(releaseColumn(fit, "note").hidden).toEqual([])
  })

  it("приоритет: priority, иначе устаревший hideBelow", () => {
    expect(columnPriority({ priority: 4 })).toBe(4)
    expect(columnPriority({ hideBelow: "xl" })).toBe(3)
    expect(columnPriority({ hideBelow: "md" })).toBe(1)
    expect(columnPriority()).toBe(0)
  })
})

describe("карточка и страницы", () => {
  const cell = (id: string, mobile?: "title" | "subtitle" | "badge" | "hidden") => ({ column: { id, columnDef: { meta: mobile ? { mobile } : undefined } } })

  it("части карточки по meta.mobile", () => {
    const cells = [cell("select", "hidden"), cell("name", "title"), cell("line", "subtitle"), cell("status", "badge"), cell("shift"), cell("note", "hidden"), cell("actions")]
    const p = cardParts(cells)
    expect(p.title?.column.id).toBe("name")
    expect(p.subtitle?.column.id).toBe("line")
    expect(p.badge?.column.id).toBe("status")
    expect(p.rest.map((c) => c.column.id)).toEqual(["shift"])
    expect(p.select?.column.id).toBe("select")
    expect(p.actions?.column.id).toBe("actions")
  })

  it("номера строк на странице", () => {
    expect(pageRange(0, 10, 0)).toEqual({ from: 0, to: 0, total: 0 })
    expect(pageRange(1, 10, 134)).toEqual({ from: 11, to: 20, total: 134 })
    expect(pageRange(13, 10, 134)).toEqual({ from: 131, to: 134, total: 134 })
  })
})

describe("серверный режим", () => {
  const q = (over: Partial<TableQuery> = {}): TableQuery => ({ pageIndex: 0, pageSize: 10, sorting: [], search: "", filters: [], ...over })

  it("запрос из состояния таблицы: поиск без пробелов по краям", () => {
    expect(tableQuery({ pagination: { pageIndex: 2, pageSize: 20 }, sorting: [{ id: "a", desc: true }], globalFilter: "  пресс ", columnFilters: [{ id: "s", value: ["run"] }] })).toEqual(
      q({ pageIndex: 2, pageSize: 20, sorting: [{ id: "a", desc: true }], search: "пресс", filters: [{ id: "s", value: ["run"] }] })
    )
  })

  it("смена сортировки, поиска, фильтра или размера страницы — снова первая страница; листание — нет", () => {
    const prev = q({ pageIndex: 6 })
    expect(nextQuery(prev, q({ pageIndex: 7 })).pageIndex).toBe(7)
    expect(nextQuery(prev, q({ pageIndex: 6, search: "пресс" })).pageIndex).toBe(0)
    expect(nextQuery(prev, q({ pageIndex: 6, sorting: [{ id: "a", desc: false }] })).pageIndex).toBe(0)
    expect(nextQuery(prev, q({ pageIndex: 6, filters: [{ id: "s", value: ["run"] }] })).pageIndex).toBe(0)
    expect(nextQuery(prev, q({ pageIndex: 6, pageSize: 50 })).pageIndex).toBe(0)
    expect(nextQuery(null, q({ pageIndex: 3 })).pageIndex).toBe(3)
  })

  it("одинаковый запрос второй раз не отправляется", () => {
    expect(sameQuery(null, q())).toBe(false)
    expect(sameQuery(q({ search: "a" }), q({ search: "a" }))).toBe(true)
    expect(sameQuery(q(), q({ pageIndex: 1 }))).toBe(false)
  })

  it("запрос над массивом — как на сервере: поиск, фильтры, сортировка, страница", () => {
    const rows = Array.from({ length: 25 }, (_, i) => ({ id: `З-${i + 1}`, line: i % 2 ? "Окраска" : "Сборка", min: i }))
    const opts = { value: (r: (typeof rows)[number], id: string) => r[id as keyof typeof r], filterKinds: { min: "range" as const }, searchIn: ["id", "line"] }
    const page = runQuery(rows, q({ filters: [{ id: "line", value: ["Сборка"] }, { id: "min", value: [4, undefined] }], sorting: [{ id: "min", desc: true }], pageSize: 5 }), opts)
    expect(page.rowCount).toBe(11)
    expect(page.rows.map((r) => r.min)).toEqual([24, 22, 20, 18, 16])
    expect(runQuery(rows, q({ search: "з-2", pageIndex: 1, pageSize: 3 }), opts)).toEqual({ rows: rows.slice(21, 24), rowCount: 7 })
    // числа в строках сортируются по-человечески: З-2 раньше З-10
    expect(runQuery(rows, q({ sorting: [{ id: "id", desc: false }], pageSize: 3 }), opts).rows.map((r) => r.id)).toEqual(["З-1", "З-2", "З-3"])
  })
})

describe("виртуальная прокрутка", () => {
  it("окно строк с запасом и отступы — полоса прокрутки как у полного списка", () => {
    expect(virtualWindow({ scrollTop: 0, viewport: 400, rowHeight: 40, total: 1000 })).toEqual({ start: 0, end: 18, before: 0, after: 982 * 40 })
    expect(virtualWindow({ scrollTop: 4000, viewport: 400, rowHeight: 40, total: 1000 })).toEqual({ start: 92, end: 118, before: 92 * 40, after: 882 * 40 })
  })

  it("конец списка, короткий список и неизмеренная высота", () => {
    expect(virtualWindow({ scrollTop: 39_600, viewport: 400, rowHeight: 40, total: 1000 })).toEqual({ start: 982, end: 1000, before: 982 * 40, after: 0 })
    expect(virtualWindow({ scrollTop: 0, viewport: 400, rowHeight: 40, total: 3 })).toEqual({ start: 0, end: 3, before: 0, after: 0 })
    expect(virtualWindow({ scrollTop: 0, viewport: 400, rowHeight: 0, total: 100 }).end).toBe(18)
  })

  it("строк стало меньше, а прокрутка внизу — окно на последнем экране, не пустое", () => {
    // было 5000 строк и прокрутка в конце, после фильтра осталось 30
    const w = virtualWindow({ scrollTop: 199_000, viewport: 400, rowHeight: 40, total: 30 })
    expect(w.end).toBe(30)
    expect(w.start).toBeLessThan(30 - 10)
  })

  it("карточки порциями, таблица — окном", () => {
    const rows = Array.from({ length: 120 }, (_, i) => i)
    const opts = { scrollTop: 0, viewport: 400, rowHeight: 40, cardLimit: 50 }
    expect(virtualRows(rows, { ...opts, cards: true })).toEqual({ win: null, shown: rows.slice(0, 50), more: 50 })
    expect(virtualRows(rows, { ...opts, cards: true, cardLimit: 100 }).more).toBe(20)
    expect(virtualRows(rows, { ...opts, cards: true, cardLimit: 150 }).more).toBe(0)
    const t = virtualRows(rows, { ...opts, cards: false })
    expect(t.shown).toEqual(rows.slice(0, 18))
    expect(t.more).toBe(0)
  })
})
