/*
 * Язык событий цеха кузова (по мотивам ISA-101): пять уровней, у каждого свой цвет и своя форма знака —
 * уровень читается и без цвета. Знаки — строки SVG: их рисуют и 3D-сцена (метки над маяками), и страница (карточка, лента).
 */

export type Level = "crit" | "safety" | "warn" | "pm" | "ok"

export const LEVELS: Level[] = ["crit", "safety", "warn", "pm", "ok"]

export const LEVEL_NAME: Record<Level, string> = {
  crit: "Авария",
  safety: "Безопасность",
  warn: "Внимание",
  pm: "Плановое ТО",
  ok: "Норма",
}

/** Цвет уровня в 3D (свечение маяков, контуров, волн) — в тон статусным токенам тёмной темы. */
export const LEVEL_GLOW: Record<Level, string> = {
  crit: "#ff5a4c",
  safety: "#ff5a4c",
  warn: "#f4b63f",
  pm: "#6f9bff",
  ok: "#55cf74",
}

/** Цвет уровня на странице — классы статусных токенов (страница и метки сцены — внутри .dark). */
export const LEVEL_TEXT: Record<Level, string> = {
  crit: "text-destructive",
  safety: "text-destructive",
  warn: "text-warning",
  pm: "text-info",
  ok: "text-success",
}

export const LEVEL_CHIP: Record<Level, string> = {
  crit: "border-destructive/50 bg-destructive-soft text-destructive",
  safety: "border-destructive/50 bg-destructive-soft text-destructive",
  warn: "border-warning/50 bg-warning-soft text-warning",
  pm: "border-info/50 bg-info-soft text-info",
  ok: "border-success/50 bg-success-soft text-success",
}

/** Мягкая подложка уровня (шапка карточки, текущее событие в ленте). */
export const LEVEL_SOFT: Record<Level, string> = {
  crit: "bg-destructive-soft",
  safety: "bg-destructive-soft",
  warn: "bg-warning-soft",
  pm: "bg-info-soft",
  ok: "bg-success-soft",
}

/** Заливка уровня (шкала этапов, индикатор «идёт сейчас»). */
export const LEVEL_FILL: Record<Level, string> = {
  crit: "bg-destructive",
  safety: "bg-destructive",
  warn: "bg-warning",
  pm: "bg-info",
  ok: "bg-success",
}

const mark = (y: number) => `<path d="M12 ${y}v${5.5}M12 ${y + 8.6}v.4" stroke="var(--background)" stroke-width="2.4" stroke-linecap="round"/>`

/** Знак уровня: фигура цвета currentColor, внутренний значок — цветом фона. */
export const LEVEL_SIGN: Record<Level, string> = {
  // авария — ромб
  crit: `<path d="M12 1.5 22.5 12 12 22.5 1.5 12Z" fill="currentColor"/>${mark(6.6)}`,
  // безопасность — восьмиугольник, как знак «стоп»
  safety: `<path d="M8 1.5h8l6.5 6.5v8L16 22.5H8L1.5 16V8Z" fill="currentColor"/>${mark(6.6)}`,
  // внимание — треугольник
  warn: `<path d="M12 2 23 21.5H1Z" fill="currentColor" stroke="currentColor" stroke-linejoin="round" stroke-width="1"/>${mark(8.4)}`,
  // плановое ТО — круг с ключом
  pm: `<circle cx="12" cy="12" r="10.5" fill="currentColor"/><path transform="translate(5 5) scale(.58)" d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z" fill="none" stroke="var(--background)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`,
  // норма — квадрат с галочкой
  ok: `<rect x="2" y="2" width="20" height="20" rx="4" fill="currentColor"/><path d="m7 12.3 3.2 3.2L17 8.7" fill="none" stroke="var(--background)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
}

export const signSvg = (level: Level, size: number) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true">${LEVEL_SIGN[level]}</svg>`

/** 252 → «4:12», −600 → «−10:00». */
export function clock(sec: number) {
  const s = Math.round(Math.abs(sec))
  return `${sec < -0.5 ? "−" : ""}${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`
}

/** Сценарии по порядку (страница берёт список отсюда — без three.js в своём куске). */
export const INCIDENT_LIST: { id: string; title: string; level: Level }[] = [
  { id: "breakdown", title: "Поломка робота", level: "crit" },
  { id: "safety", title: "Безопасность", level: "safety" },
  { id: "nok", title: "Брак (НОК)", level: "warn" },
  { id: "shortage", title: "Нехватка деталей", level: "warn" },
  { id: "jam", title: "Затор AGV", level: "crit" },
  { id: "maintenance", title: "Плановое ТО", level: "pm" },
  { id: "cascade", title: "Каскад", level: "crit" },
]
