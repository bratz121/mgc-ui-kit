/*
 * Логика сетки конструктора экрана — без React, чтобы проверять юнит-тестами.
 * Сетка 12 колонок, ряды одинаковой высоты. Блок не может налезать на другой:
 * поставленный блок раздвигает соседей вниз, затем всё поджимается вверх (как у react-grid-layout).
 */

export const COLS = 12

export type BlockKind =
  | "page-header"
  | "tabs"
  | "primary"
  | "button"
  | "actions-bar"
  | "toolbar"
  | "table"
  | "kpi"
  | "chart"
  | "list"
  | "card"
  | "details"
  | "form"
  | "field"
  | "alert"
  | "empty"

export type Block = { id: string; kind: BlockKind; x: number; y: number; w: number; h: number }

export type Rect = Pick<Block, "x" | "y" | "w" | "h">

export const overlaps = (a: Rect, b: Rect) =>
  a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h

export function clampRect<T extends Rect>(r: T): T {
  const w = Math.max(1, Math.min(COLS, Math.round(r.w)))
  const h = Math.max(1, Math.min(16, Math.round(r.h)))
  const x = Math.max(0, Math.min(COLS - w, Math.round(r.x)))
  const y = Math.max(0, Math.round(r.y))
  return { ...r, x, y, w, h }
}

/** Поджать блоки вверх: каждый поднимается, пока не упрётся в уже поставленный или в верх. */
export function compact(blocks: Block[], pinned?: string): Block[] {
  const order = [...blocks].sort((a, b) => (a.id === pinned ? -1 : b.id === pinned ? 1 : 0) || a.y - b.y || a.x - b.x)
  const placed: Block[] = []
  for (const b of order) {
    let y = b.id === pinned ? b.y : 0
    // закреплённый (перетаскиваемый) блок стоит, где положили; остальные ищут первое свободное место сверху
    if (b.id !== pinned) {
      y = 0
      while (placed.some((p) => overlaps({ ...b, y }, p))) y++
    }
    placed.push({ ...b, y })
  }
  const pos = new Map(placed.map((p) => [p.id, p]))
  return blocks.map((b) => pos.get(b.id)!)
}

/**
 * Поставить блок `moved` в новую позицию: он встаёт ровно туда (по колонкам и ряду),
 * мешающие блоки уходят ниже, затем раскладка поджимается.
 */
export function place(blocks: Block[], moved: Block): Block[] {
  const m = clampRect(moved)
  const exists = blocks.some((b) => b.id === m.id)
  const list = exists ? blocks.map((b) => (b.id === m.id ? m : b)) : [...blocks, m]
  // сначала поджимаем остальных без перемещённого, потом проталкиваем вниз мешающих
  const others = compact(list.filter((b) => b.id !== m.id))
  const pushed: Block[] = [m]
  for (const b of [...others].sort((a, c) => a.y - c.y || a.x - c.x)) {
    let y = b.y
    while (pushed.some((p) => overlaps({ ...b, y }, p))) y++
    pushed.push({ ...b, y })
  }
  // блок, который положили, остаётся в своей колонке, но тоже поднимается в первую свободную строку
  const res = compactKeep(pushed, m.id)
  const pos = new Map(res.map((p) => [p.id, p]))
  return list.map((b) => pos.get(b.id)!)
}

/** Поджатие, при котором перемещённый блок не опускается ниже места, куда его положили, а остальные не обгоняют его. */
function compactKeep(blocks: Block[], movedId: string): Block[] {
  const order = [...blocks].sort((a, b) => a.y - b.y || (a.id === movedId ? -1 : b.id === movedId ? 1 : a.x - b.x))
  const placed: Block[] = []
  for (const b of order) {
    let y = b.y
    while (y > 0 && !placed.some((p) => overlaps({ ...b, y: y - 1 }, p))) y--
    while (placed.some((p) => overlaps({ ...b, y }, p))) y++
    placed.push({ ...b, y })
  }
  return placed
}

/** Первая свободная позиция для нового блока шириной w: сверху вниз, слева направо. */
export function firstFree(blocks: Block[], w: number, h: number): { x: number; y: number } {
  const ww = Math.min(COLS, w)
  for (let y = 0; ; y++) {
    for (let x = 0; x + ww <= COLS; x++) {
      if (!blocks.some((b) => overlaps({ x, y, w: ww, h }, b))) return { x, y }
    }
  }
}

export const bottom = (blocks: Rect[]) => blocks.reduce((m, b) => Math.max(m, b.y + b.h), 0)

/* ── Проверка по правилам «Макеты и расположение» ── */

export type Finding = { tone: "ok" | "warn"; text: string }

const sameRows = (a: Rect, b: Rect) => a.y < b.y + b.h && b.y < a.y + a.h

export function checkLayout(blocks: Block[]): Finding[] {
  const out: Finding[] = []
  if (blocks.length === 0) return [{ tone: "warn", text: "Экран пуст — перетащите компоненты из палитры или начните с шаблона." }]
  const of = (k: BlockKind) => blocks.filter((b) => b.kind === k)
  const top = Math.min(...blocks.map((b) => b.y))

  const header = of("page-header")[0]
  if (!header) out.push({ tone: "warn", text: "Нет заголовка страницы — у каждого экрана есть h1 сверху." })
  else if (header.y !== top) out.push({ tone: "warn", text: "Заголовок страницы — первым сверху, над всем контентом." })

  const primaries = of("primary")
  if (primaries.length > 1) out.push({ tone: "warn", text: `Главная кнопка одна на экран — сейчас ${primaries.length}.` })
  for (const p of primaries) {
    const right = blocks.some((b) => b.id !== p.id && (b.kind === "button" || b.kind === "primary") && sameRows(b, p) && b.x > p.x)
    if (right) out.push({ tone: "warn", text: "Главная кнопка — крайняя справа в ряду кнопок." })
    const inHead = header && sameRows(p, header)
    const inBar = of("actions-bar").length > 0
    if (header && !inHead && !inBar) out.push({ tone: "warn", text: "Главное действие — справа от заголовка страницы или в панели действий внизу формы." })
  }

  for (const t of of("toolbar")) {
    if (of("table").some((tb) => tb.y < t.y)) out.push({ tone: "warn", text: "Поиск и фильтры — над таблицей, а не под ней." })
  }
  for (const tb of of("table")) {
    if (tb.w < 8) out.push({ tone: "warn", text: "Таблице — почти всю ширину (от 8 колонок), иначе появится горизонтальная прокрутка." })
  }
  const bar = of("actions-bar")[0]
  if (bar && bottom(blocks) !== bar.y + bar.h) out.push({ tone: "warn", text: "Панель действий формы — последней, внизу экрана." })
  if (of("tabs").some((t) => header && t.y < header.y)) out.push({ tone: "warn", text: "Вкладки — под заголовком страницы." })

  if (out.length === 0) out.push({ tone: "ok", text: "Расположение соответствует правилам платформы." })
  // одинаковые замечания не повторяем
  return out.filter((f, i) => out.findIndex((o) => o.text === f.text) === i)
}

/* ── Код для разработчика ── */

const TAG: Record<BlockKind, string> = {
  "page-header": "<PageHeader title=\"Заголовок\" />",
  tabs: "<Tabs items={…} />",
  primary: "<Button>Создать</Button>",
  button: "<Button variant=\"outline\">Действие</Button>",
  "actions-bar": "<ActionButtons />",
  toolbar: "<DataTableToolbar />",
  table: "<DataTable columns={…} data={…} />",
  kpi: "<StatCard label=\"Показатель\" value={…} />",
  chart: "<ChartCard title=\"График\">…</ChartCard>",
  list: "<ItemGroup>…</ItemGroup>",
  card: "<Card>…</Card>",
  details: "<DescriptionList items={…} />",
  form: "<FieldGroup>…</FieldGroup>",
  field: "<Field>…</Field>",
  alert: "<Alert>…</Alert>",
  empty: "<Empty>…</Empty>",
}

export function toCode(blocks: Block[]): string {
  const sorted = [...blocks].sort((a, b) => a.y - b.y || a.x - b.x)
  const lines = sorted.map((b) => {
    const cls = [`col-span-${b.w}`, `col-start-${b.x + 1}`, `row-start-${b.y + 1}`, b.h > 1 ? `row-span-${b.h}` : ""].filter(Boolean).join(" ")
    return `  <div className="${cls}">${TAG[b.kind]}</div>`
  })
  return [`<div className="grid grid-cols-12 auto-rows-[2.5rem] gap-4">`, ...lines, `</div>`].join("\n")
}
