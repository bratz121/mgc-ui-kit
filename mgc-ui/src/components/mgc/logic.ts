/*
 * Логика компонентов без React и Vue: числа, время, файлы, дерево, доли, копирование.
 * Общий код для React и Vue (packages/ui-vue).
 */

/* ── Числа ── */

/**
 * Текст, который можно оставить в поле, или null — ввод не принимается.
 * Дробную часть отделяет запятая, точка превращается в неё. Два разделителя («1.234,5») не принимаются:
 * угадывать, где тысячи, а где дробь, нельзя.
 */
export function cleanNumber(raw: string, precision: number, negative: boolean): string | null {
  const text = raw.replace(/\s/g, "").replace(/−/g, "-").replace(".", ",")
  const fraction = precision > 0 ? `(,\\d{0,${precision}})?` : ""
  return new RegExp(`^${negative ? "-?" : ""}\\d*${fraction}$`).test(text) ? text : null
}
/** Число, null — пусто, undefined — ввод не закончен («-», «,»). */
export function parseNumber(text: string): number | null | undefined {
  if (text === "") return null
  if (!/\d/.test(text)) return undefined
  return Number(text.replace(",", "."))
}
/** Для поля в фокусе: без пробелов между разрядами. */
export const numberDraft = (v: number | null) => (v === null ? "" : v.toLocaleString("ru-RU", { useGrouping: false, maximumFractionDigits: 10 }))
export const formatNumber = (v: number | null) => (v === null ? "" : v.toLocaleString("ru-RU", { maximumFractionDigits: 10 }))

const decimals = (n: number) => (/e-(\d+)$/.exec(String(n)) ? Number(/e-(\d+)$/.exec(String(n))![1]) : (String(n).split(".")[1]?.length ?? 0))
/** Шаг от текущего значения; за пределы кнопки и стрелки не выводят. */
export function stepNumber(value: number | null, delta: number, min = -Infinity, max = Infinity): number {
  const from = value ?? 0
  const next = Number((from + delta).toFixed(Math.min(10, Math.max(decimals(from), decimals(delta)))))
  return Math.min(max, Math.max(min, next))
}
/** Текст о нарушенной границе или null. Введённое значение не подменяется. */
export function rangeError(value: number | null, min?: number, max?: number, unit?: string): string | null {
  if (value === null || ((min === undefined || value >= min) && (max === undefined || value <= max))) return null
  const u = unit ? ` ${unit}` : ""
  if (min !== undefined && max !== undefined) return `Допустимо от ${formatNumber(min)} до ${formatNumber(max)}${u}`
  return min !== undefined ? `Не меньше ${formatNumber(min)}${u}` : `Не больше ${formatNumber(max!)}${u}`
}

/* ── Время ── */

export const TIME_ERROR = "Введите время от 00:00 до 23:59"
export const cleanTime = (raw: string) => raw.replace(/[^\d:]/g, "").slice(0, 5)
/** «805», «8:05», «0805», «8» → «08:05», «08:00»; "" — пусто; null — такого времени нет. */
export function normalizeTime(text: string): string | null {
  if (text === "") return ""
  const m = /^(\d{1,2}):(\d{1,2})$/.exec(text) ?? /^(\d{1,2})(\d{2})$/.exec(text) ?? /^(\d{1,2})()$/.exec(text)
  if (!m || +m[1] > 23 || +(m[2] || 0) > 59) return null
  return `${m[1].padStart(2, "0")}:${(m[2] || "0").padStart(2, "0")}`
}
/** Ввод закончен: четыре цифры. До этого значение пустое, чтобы не сохранить прежнее время. */
export const finishedTime = (text: string) => (/^\d{2}:?\d{2}$/.test(text) ? (normalizeTime(text) ?? "") : "")
export function stepTime(value: string, minutes: number): string {
  const [h, m] = (normalizeTime(value) || "00:00").split(":").map(Number)
  const total = (((h * 60 + m + minutes) % 1440) + 1440) % 1440
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`
}

/* ── Файлы ── */

export type FileRules = { accept?: string; multiple?: boolean; maxSize?: number; maxFiles?: number }

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} Б`
  const mb = bytes >= 1024 * 1024
  return `${(bytes / (mb ? 1024 * 1024 : 1024)).toLocaleString("ru-RU", { maximumFractionDigits: mb ? 1 : 0 })} ${mb ? "МБ" : "КБ"}`
}
export const fileKey = (f: File) => `${f.name}/${f.size}/${f.lastModified}`

function accepted(file: File, accept?: string) {
  const rules = (accept ?? "").split(",").map((r) => r.trim().toLowerCase()).filter(Boolean)
  if (!rules.length) return true
  const name = file.name.toLowerCase()
  const type = file.type.toLowerCase()
  return rules.some((r) => (r.startsWith(".") ? name.endsWith(r) : r.endsWith("/*") ? type.startsWith(r.slice(0, -1)) : type === r))
}
/** Добавить файлы. При перетаскивании браузер не проверяет accept — проверяем сами. */
export function addFiles(current: File[], added: File[], { accept, multiple = false, maxSize, maxFiles }: FileRules) {
  const errors: string[] = []
  let files = [...current]
  let replaced = false
  for (const file of added) {
    if (!accepted(file, accept)) errors.push(`«${file.name}»: такой тип файла не подходит`)
    else if (maxSize !== undefined && file.size > maxSize) errors.push(`«${file.name}»: больше ${formatBytes(maxSize)}`)
    else if (!multiple) {
      if (replaced) errors.push(`«${file.name}»: можно добавить только один файл`)
      else files = [file]
      replaced = true
    } else if (files.some((f) => fileKey(f) === fileKey(file))) errors.push(`«${file.name}» уже добавлен`)
    else if (maxFiles !== undefined && files.length >= maxFiles) errors.push(`«${file.name}»: не больше ${maxFiles} файлов`)
    else files.push(file)
  }
  return { files, errors }
}

/* ── Дерево ── */

export type TreeNode = {
  id: string
  label: string
  /** Текст справа: «12 заявок». */
  meta?: string
  disabled?: boolean
  children?: TreeNode[]
}
export type TreeRow = { node: TreeNode; level: number; position: number; size: number; parent?: string; branch: boolean; open: boolean }

/** Видимые строки дерева. Поиск оставляет совпадения и путь к ним, ветки пути раскрыты. */
export function treeRows(nodes: TreeNode[], expanded: ReadonlySet<string>, query = ""): TreeRow[] {
  const q = query.trim().toLowerCase()
  const forced = new Set<string>()
  const filter = (list: TreeNode[]): TreeNode[] =>
    list.flatMap((n) => {
      const kids = filter(n.children ?? [])
      if (kids.length) {
        forced.add(n.id)
        return [{ ...n, children: kids }]
      }
      return n.label.toLowerCase().includes(q) ? [n] : []
    })
  const out: TreeRow[] = []
  const walk = (list: TreeNode[], level: number, parent?: string) =>
    list.forEach((node, i) => {
      const branch = !!node.children?.length
      const open = branch && (forced.has(node.id) || expanded.has(node.id))
      out.push({ node, level, position: i + 1, size: list.length, parent, branch, open })
      if (open) walk(node.children!, level + 1, node.id)
    })
  walk(q ? filter(nodes) : nodes, 1)
  return out
}
/** Клавиши дерева (WAI-ARIA Tree View). */
export function treeKey(rows: TreeRow[], id: string, key: string): { focus?: string; toggle?: string; select?: string } | null {
  const at = rows.findIndex((r) => r.node.id === id)
  const row = rows[at]
  if (!row) return null
  switch (key) {
    case "ArrowDown":
      return { focus: rows[Math.min(rows.length - 1, at + 1)].node.id }
    case "ArrowUp":
      return { focus: rows[Math.max(0, at - 1)].node.id }
    case "Home":
      return { focus: rows[0].node.id }
    case "End":
      return { focus: rows[rows.length - 1].node.id }
    case "ArrowRight":
      return !row.branch ? {} : row.open ? { focus: rows[at + 1].node.id } : { toggle: id }
    case "ArrowLeft":
      return row.open ? { toggle: id } : row.parent ? { focus: row.parent } : {}
    case "Enter":
    case " ":
      return row.node.disabled ? {} : { select: id }
    default:
      return null
  }
}

/* ── Доли ── */

export type MeterSegment = { id: string; label: string; value: number; /** По умолчанию — var(--chart-1) … var(--chart-5) по порядку. */ color?: string }

/** Доли от total. Сумма больше total или total не задан — считаем от суммы. */
export function meterParts(segments: MeterSegment[], total?: number) {
  const sum = segments.reduce((s, x) => s + Math.max(0, x.value), 0)
  const whole = Math.max(total ?? 0, sum)
  return segments.map((s, i) => {
    const share = whole > 0 ? (Math.max(0, s.value) / whole) * 100 : 0
    return {
      ...s,
      share,
      color: s.color ?? (i < 5 ? `var(--chart-${i + 1})` : "var(--muted-foreground)"),
      percent: share > 0 && share < 1 ? "< 1%" : `${Math.round(share)}%`,
    }
  })
}

/* ── Копирование ── */

/**
 * Скопировать текст. navigator.clipboard есть только на HTTPS и localhost, а внутренние системы часто на HTTP:
 * там копируем через временное поле. Оно стоит рядом с кнопкой — иначе открытое окно вернёт себе фокус.
 */
export async function copyText(text: string, near: HTMLElement): Promise<boolean> {
  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // нет разрешения — пробуем второй способ
  }
  const area = document.createElement("textarea")
  area.value = text
  area.readOnly = true
  area.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none"
  const focused = document.activeElement as HTMLElement | null
  ;(near.parentElement ?? document.body).append(area)
  area.select()
  let ok: boolean
  try {
    ok = document.execCommand("copy")
  } catch {
    ok = false
  }
  area.remove()
  focused?.focus()
  return ok
}

/* ── Фото ── */

export type GalleryImage = {
  src: string
  /** Что на фото — для скринридера и заголовка просмотра. */
  alt: string
  /** Уменьшенная копия для списка. */
  thumb?: string
  /** Кто и когда снял. */
  caption?: string
}
export const ZOOM = { min: 1, max: 4, step: 0.5 }
export const zoomTo = (zoom: number, delta: number) => Math.min(ZOOM.max, Math.max(ZOOM.min, zoom + delta))

/* ── Мобильные: таймер, количество, свайп ── */

/** Прошедшее время «ЧЧ:ММ:СС». Часы не обрезаются: 100 часов — «100:00:00». Отрицательное — ноль. */
export function formatElapsed(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000))
  const pad = (n: number) => String(n).padStart(2, "0")
  return `${pad(Math.floor(total / 3600))}:${pad(Math.floor(total / 60) % 60)}:${pad(total % 60)}`
}

export type QuantityKey = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "00" | "backspace"
/** Клавиши QuantityPad по порядку: три ряда цифр, затем «00», «0», стирание. */
export const QUANTITY_KEYS: QuantityKey[] = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "00", "0", "backspace"]
/** Новое количество после нажатия клавиши. Лишние цифры сверх maxDigits не принимаются. */
export function pressQuantityKey(value: number, key: QuantityKey, maxDigits = 6): number {
  const text = String(Math.max(0, Math.trunc(value)))
  if (key === "backspace") return text.length > 1 ? Number(text.slice(0, -1)) : 0
  const next = (text === "0" ? "" : text) + key
  const digits = next.replace(/^0+/, "") || "0"
  return digits.length > maxDigits ? value : Number(digits)
}
/** Подсказка под количеством: сколько осталось до плана или на сколько больше плана. */
export function quantityHint(value: number, plan?: number): { over: boolean; text: string } | null {
  if (plan === undefined) return null
  const n = (v: number) => v.toLocaleString("ru-RU")
  return value > plan ? { over: true, text: `больше плана на ${n(value - plan)}` } : { over: false, text: `осталось ${n(plan - value)}` }
}
/** Куда встаёт строка после свайпа: открыта (−width), если сдвинута дальше половины, иначе закрыта (0). */
export function settleSwipe(offset: number, width: number): number {
  return offset < -width / 2 ? -width : 0
}

/* ── Этапы процесса: шкала в ячейке и распределение над реестром ── */

export type StageMeterState = "done" | "current" | "upcoming" | "problem"

/**
 * Деления StageMeter и подпись «8/11 План действий». value — текущий этап с 0; completed — все пройдены.
 * Этап из problem — с замечаниями (красное деление), независимо от положения.
 */
export function stageMeter(steps: readonly { label: string }[], value: number, completed = false, problem: readonly number[] = []) {
  const total = steps.length
  const at = total === 0 ? 0 : Math.min(Math.max(0, Math.trunc(value) || 0), total - 1)
  const segments = steps.map((s, i) => ({
    label: s.label,
    number: i + 1,
    state: (problem.includes(i) ? "problem" : completed || i < at ? "done" : i === at ? "current" : "upcoming") as StageMeterState,
  }))
  const position = completed ? total : total === 0 ? 0 : at + 1
  const name = completed ? "Завершено" : (steps[at]?.label ?? "")
  return {
    segments,
    position,
    total,
    name,
    /** «8/11» */
    count: `${position.toLocaleString("ru-RU")}/${total.toLocaleString("ru-RU")}`,
    /** Для скринридера: «Этап 8 из 11: План действий». */
    summary: completed ? `Завершено: ${total} из ${total} этапов` : `Этап ${position} из ${total}: ${name}`,
  }
}

export type StageCount = { id: string; label: string; count: number }

/** Столбики StageDistribution: высота в % от самого большого этапа; ненулевой — не ниже 8%, чтобы был виден. */
export function stageBars(stages: readonly StageCount[], value: string | null | undefined) {
  const max = Math.max(0, ...stages.map((s) => s.count))
  return stages.map((s, i) => ({
    ...s,
    number: i + 1,
    height: max > 0 && s.count > 0 ? Math.max(8, Math.round((s.count / max) * 100)) : 0,
    selected: s.id === value,
  }))
}

/** Повторный клик по выбранному этапу снимает фильтр. */
export const nextStage = (value: string | null | undefined, id: string): string | null => (value === id ? null : id)

/* ── Раскрытие строк таблицы и панелей ── */

/** Раскрыть или свернуть одну строку; остальные раскрытые не трогаем. */
export const toggleId = (ids: readonly string[], id: string): string[] => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id])

/** «Развернуть все / Свернуть все»: только строки текущей страницы, раскрытые на других страницах остаются. */
export function expandIds(ids: readonly string[], rowIds: readonly string[], open: boolean): string[] {
  return open ? [...ids, ...rowIds.filter((id) => !ids.includes(id))] : ids.filter((id) => !rowIds.includes(id))
}

/** Все строки раскрыты — кнопка показывает «Свернуть все». Строк нет — «Развернуть все». */
export const allExpanded = (ids: readonly string[], rowIds: readonly string[]) => rowIds.length > 0 && rowIds.every((id) => ids.includes(id))

/* ── Разделы записи (SectionAccordion) ── */

export type SectionState = "filled" | "empty" | "problem"

/** «3 из 4 заполнено» и какие разделы видны, если пустые скрыты. Раздел с проблемой — заполнен. */
export function sectionStats(sections: readonly { value: string; state?: SectionState }[], hideEmpty = false) {
  const filled = sections.filter((s) => (s.state ?? "filled") !== "empty").length
  return {
    filled,
    total: sections.length,
    empty: sections.length - filled,
    visible: sections.filter((s) => !hideEmpty || (s.state ?? "filled") !== "empty").map((s) => s.value),
    text: `${filled.toLocaleString("ru-RU")} из ${sections.length.toLocaleString("ru-RU")} заполнено`,
  }
}

/* ── Состав показателя (StatCard composition) ── */

/** Части StatCard: не больше трёх, цвета chart-1…3, подпись «QRCI 5 · Кайдзен 3». Больше частей — это MeterGroup. */
export function compositionParts(parts: readonly { label: string; value: number }[]) {
  const shown = meterParts(parts.slice(0, 3).map((p, i) => ({ id: String(i), label: p.label, value: p.value })))
  const caption = shown.map((p) => `${p.label} ${p.value.toLocaleString("ru-RU")}`)
  return { parts: shown, caption: caption.join(" · "), label: `Состав: ${caption.join(", ")}` }
}
