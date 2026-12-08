import * as React from "react"
import { ArrowDownRightIcon, ArrowUpRightIcon, MinusIcon } from "lucide-react"
import { cn } from "cn"

import { compositionParts } from "./logic"

import { statCard, statCardComposition } from "@/recipes/stat-card"

/*
 * KPI-карточка: подпись → крупное значение → изменение к прошлому периоду → мини-график справа.
 * Спецификация: docs/03-components.md → StatCard.
 *
 * Мини-график (chart) — по задаче показателя:
 *   bars  — значения по периодам (смены, дни): текущий период графитом, прошлые приглушены;
 *   area  — тренд: линия 2px + заливка, точка на последнем значении;
 *   meter — доля к цели (OEE, выполнение плана): дуга-шкала, отметка цели.
 * Значение и подписи — цветами текста; цвет у графика — только у текущего периода (графит или tone).
 * Изменение окрашено по смыслу: рост хорошо/плохо задаёт higherIsBetter.
 *
 * emphasis — одна главная цифра экрана: сплошной графит. Не больше одной на экран.
 */

type Tone = "none" | "steel" | "rose" | "olive" | "slate" | "ochre" | "brand"

// Тона = цвета серий графиков (--chart-1…5): метка карточки и её серия на графике совпадают.
// С tone графики и доля карточки рисуются цветом категории, а не модуля
const toneAccent: Record<Tone, string> = {
  none: "",
  steel: "[--stat-accent:var(--chart-1)]",
  rose: "[--stat-accent:var(--chart-2)]",
  olive: "[--stat-accent:var(--chart-3)]",
  slate: "[--stat-accent:var(--chart-4)]",
  ochre: "[--stat-accent:var(--chart-5)]",
  brand: "[--stat-accent:var(--primary)]",
}

const toneClass: Record<Tone, string> = {
  none: "",
  steel: "bg-chart-1",
  rose: "bg-chart-2",
  olive: "bg-chart-3",
  slate: "bg-chart-4",
  ochre: "bg-chart-5",
  brand: "bg-primary",
}

export type StatCardChart =
  | { type: "bars"; data: number[]; labels?: string[] }
  | { type: "area"; data: number[]; labels?: string[] }
  | { type: "meter"; value: number; max?: number; target?: number }

const fmt = (n: number) => n.toLocaleString("ru-RU", { maximumFractionDigits: 1 })

/* ── Мини-графики (SVG, без Recharts: на дашборде их десятки) ─────────────── */

const W = 120
const H = 56

function Bars({ data, labels, hover, onHover }: { data: number[]; labels?: string[]; hover: number | null; onHover: (i: number | null) => void }) {
  const max = Math.max(...data, 0) || 1
  const gap = 3
  const bw = (W - gap * (data.length - 1)) / data.length
  const last = data.length - 1
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full overflow-visible" preserveAspectRatio="none" onMouseLeave={() => onHover(null)}>
      {data.map((v, i) => {
        const h = Math.max(3, (v / max) * (H - 2))
        const x = i * (bw + gap)
        const r = Math.min(3, bw / 2)
        // столбик со скруглённым верхом, низ на базовой линии
        const d = `M${x},${H} V${H - h + r} Q${x},${H - h} ${x + r},${H - h} H${x + bw - r} Q${x + bw},${H - h} ${x + bw},${H - h + r} V${H} Z`
        return (
          <g key={i} onMouseEnter={() => onHover(i)}>
            <rect x={x - gap / 2} y={0} width={bw + gap} height={H} fill="transparent" />
            <path
              d={d}
              className={cn(
                "transition-[fill] duration-150",
                i === last ? "fill-(--stat-accent)" : i === hover ? "fill-(--stat-muted-hover)" : "fill-(--stat-muted)"
              )}
            />
            {labels?.[i] && <title>{`${labels[i]}: ${fmt(v)}`}</title>}
          </g>
        )
      })}
    </svg>
  )
}

function Area({ data, onHover, hover }: { data: number[]; onHover: (i: number | null) => void; hover: number | null }) {
  const gid = React.useId().replace(/:/g, "")
  const min = Math.min(...data)
  const max = Math.max(...data)
  const span = max - min || 1
  const pad = 5
  const pts = data.map((v, i) => [(i / Math.max(1, data.length - 1)) * W, pad + (1 - (v - min) / span) * (H - pad * 2)] as const)
  // сглаженная кривая (кардинальный сплайн → кубические Безье)
  const line = pts
    .map(([x, y], i) => {
      if (i === 0) return `M${x},${y}`
      const [x0, y0] = pts[i - 1]
      const [xp, yp] = pts[i - 2] ?? pts[i - 1]
      const [xn, yn] = pts[i + 1] ?? [x, y]
      const t = 0.18
      return `C${x0 + (x - xp) * t},${y0 + (y - yp) * t} ${x - (xn - x0) * t},${y - (yn - y0) * t} ${x},${y}`
    })
    .join(" ")
  const [lx] = pts[hover ?? pts.length - 1]
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="h-full w-full overflow-visible"
      preserveAspectRatio="none"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        onHover(Math.round(((e.clientX - r.left) / r.width) * (data.length - 1)))
      }}
      onMouseLeave={() => onHover(null)}
    >
      <defs>
        <linearGradient id={gid} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--stat-accent)" stopOpacity="0.28" />
          <stop offset="1" stopColor="var(--stat-accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${line} L${W},${H} L0,${H} Z`} fill={`url(#${gid})`} />
      <path d={line} fill="none" stroke="var(--stat-accent)" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
      {hover !== null && <line x1={lx} x2={lx} y1={0} y2={H} stroke="var(--stat-muted-hover)" strokeWidth="1" vectorEffect="non-scaling-stroke" />}
    </svg>
  )
}

/** Точка на конце линии — отдельным HTML-слоем: в SVG с preserveAspectRatio="none" круг растянулся бы в эллипс. */
function AreaDot({ data, hover }: { data: number[]; hover: number | null }) {
  const min = Math.min(...data)
  const span = Math.max(...data) - min || 1
  const i = hover ?? data.length - 1
  const pad = 5
  const x = (i / Math.max(1, data.length - 1)) * 100
  const y = ((pad + (1 - (data[i] - min) / span) * (H - pad * 2)) / H) * 100
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--stat-accent) ring-2 ring-(--stat-surface) transition-[left,top] duration-100"
      style={{ left: `${x}%`, top: `${y}%` }}
    />
  )
}

function Meter({ value, max = 100, target }: { value: number; max?: number; target?: number }) {
  // полукруг: от 180° до 0°
  const r = 44
  const cx = 60
  const cy = 54
  const at = (v: number) => {
    const a = Math.PI * (1 - Math.min(1, Math.max(0, v / max)))
    return [cx + r * Math.cos(a), cy - r * Math.sin(a)] as const
  }
  const [ex, ey] = at(value)
  const arc = (x: number, y: number) => `M${cx - r},${cy} A${r},${r} 0 0 1 ${x},${y}`
  const [tx, ty] = target !== undefined ? at(target) : [0, 0]
  const tOut = target !== undefined ? [cx + (tx - cx) * 1.2, cy + (ty - cy) * 1.2] : [0, 0]
  const tIn = target !== undefined ? [cx + (tx - cx) * 0.8, cy + (ty - cy) * 0.8] : [0, 0]
  return (
    <svg viewBox="0 0 120 60" className="h-full w-full overflow-visible">
      <path d={arc(cx + r, cy)} fill="none" stroke="var(--stat-track)" strokeWidth="9" strokeLinecap="round" />
      <path d={arc(ex, ey)} fill="none" stroke="var(--stat-accent)" strokeWidth="9" strokeLinecap="round" />
      {target !== undefined && (
        <line x1={tIn[0]} y1={tIn[1]} x2={tOut[0]} y2={tOut[1]} stroke="var(--stat-target)" strokeWidth="2" strokeLinecap="round" />
      )}
      <circle cx={ex} cy={ey} r="3" fill="var(--stat-surface)" />
    </svg>
  )
}

function MiniChart({ chart, unit }: { chart: StatCardChart; unit?: string }) {
  const [hover, setHover] = React.useState<number | null>(null)
  const u = unit ? ` ${unit}` : ""

  if (chart.type === "meter") {
    const pct = Math.round((chart.value / (chart.max ?? 100)) * 100)
    const summary = `${pct}% шкалы${chart.target !== undefined ? `, цель ${fmt(chart.target)}${u}` : ""}`
    return (
      <div role="img" aria-label={summary} className={statCard.miniChart}>
        <Meter {...chart} />
        {chart.target !== undefined && (
          <span className={statCard.miniChartLabel}>цель {fmt(chart.target)}</span>
        )}
      </div>
    )
  }

  const { data, labels } = chart
  if (!data.length) return null
  const i = hover ?? data.length - 1
  const summary = `${chart.type === "bars" ? "По периодам" : "Тренд"}: от ${fmt(data[0])} до ${fmt(data[data.length - 1])}${u}, ${data.length} знач.`
  return (
    // узкая карточка — график во всю ширину под числом; широкая — справа от числа
    <div className="relative flex w-full shrink-0 flex-col items-end gap-1 @min-[16rem]/stat:w-[44%] @min-[16rem]/stat:max-w-[160px] @min-[16rem]/stat:min-w-[96px]">
      {/* подпись наведённого периода — в фиксированной строке над графиком, ничего не сдвигает */}
      <span
        aria-hidden
        className={cn(
          "h-3.5 text-[11px] leading-none whitespace-nowrap text-(--stat-label) transition-opacity",
          hover === null && "opacity-0"
        )}
      >
        {labels?.[i] ? `${labels[i]} · ` : ""}
        {fmt(data[i])}
        {u}
      </span>
      <div role="img" aria-label={summary} className="relative h-14 w-full">
        {chart.type === "bars" ? (
          <Bars data={data} labels={labels} hover={hover} onHover={setHover} />
        ) : (
          <>
            <Area data={data} hover={hover} onHover={setHover} />
            <AreaDot data={data} hover={hover} />
          </>
        )}
      </div>
    </div>
  )
}

/* ── Карточка ─────────────────────────────────────────────────────────────── */

export function StatCard({
  label,
  value,
  unit,
  delta,
  deltaLabel = "к прошлому периоду",
  /** true — рост это хорошо (выпуск), false — рост это плохо (простои, брак). */
  higherIsBetter = true,
  tone = "none",
  icon,
  chart,
  emphasis = false,
  share,
  composition,
  className,
}: {
  label: string
  value: React.ReactNode
  unit?: string
  /** Изменение в процентах к прошлому периоду, со знаком. */
  delta?: number
  deltaLabel?: string
  higherIsBetter?: boolean
  /** Метка категории у подписи — цветом серии графика (chart-1…5). */
  tone?: Tone
  icon?: React.ReactNode
  /** Мини-график справа: bars / area / meter. */
  chart?: StatCardChart
  /** Главная цифра экрана — сплошной графит. Одна на экран. */
  emphasis?: boolean
  /** Доля от целого: полоса внизу карточки — «6% · 12 из 187 заявок». */
  share?: { value: number; total: number; of?: string }
  /** Состав значения: 2–3 части, тонкая полоса цветами chart-1…3 и подпись «QRCI 5 · Кайдзен 3». Больше частей — MeterGroup. */
  composition?: { label: string; value: number }[]
  className?: string
}) {
  const flat = delta === 0
  const up = (delta ?? 0) > 0
  const good = flat ? null : up === higherIsBetter
  const DeltaIcon = flat ? MinusIcon : up ? ArrowUpRightIcon : ArrowDownRightIcon

  return (
    <div
      data-slot="stat-card"
      data-emphasis={emphasis || undefined}
      className={cn(
        "@container/stat relative flex min-w-0 flex-col gap-4 rounded-xl border p-5",
        // переменные графика: обычная карточка — графит на нейтральном фоне
        "border-border bg-card text-card-foreground shadow-xs",
        "[--stat-accent:var(--primary)] [--stat-muted:color-mix(in_oklch,var(--foreground)_11%,transparent)] [--stat-muted-hover:color-mix(in_oklch,var(--foreground)_22%,transparent)]",
        "[--stat-track:var(--muted)] [--stat-target:var(--foreground)] [--stat-surface:var(--card)] [--stat-label:var(--muted-foreground)]",
        // главная цифра: сплошной графит, график — светлыми ступенями того же цвета
        toneAccent[tone],
        "data-emphasis:border-transparent data-emphasis:bg-primary data-emphasis:text-primary-foreground data-emphasis:shadow-md",
        "data-emphasis:[--stat-accent:var(--primary-foreground)] data-emphasis:[--stat-muted:color-mix(in_oklch,var(--primary-foreground)_28%,transparent)] data-emphasis:[--stat-muted-hover:color-mix(in_oklch,var(--primary-foreground)_45%,transparent)]",
        "data-emphasis:[--stat-track:color-mix(in_oklch,var(--primary-foreground)_25%,transparent)] data-emphasis:[--stat-target:var(--primary-foreground)] data-emphasis:[--stat-surface:var(--primary)] data-emphasis:[--stat-label:var(--primary-foreground)]",
        className
      )}
    >
      <div className="flex items-start gap-2">
        {tone !== "none" && <span aria-hidden className={cn("mt-1.5 size-2.5 shrink-0 rounded-[3px]", toneClass[tone])} />}
        <span className="line-clamp-2 min-w-0 flex-1 text-[15px] leading-snug font-medium text-balance">{label}</span>
        {icon && <span className="shrink-0 text-(--stat-label) [&_svg]:size-4">{icon}</span>}
      </div>

      <div className="flex flex-1 flex-col gap-3 @min-[16rem]/stat:flex-row @min-[16rem]/stat:items-end @min-[16rem]/stat:justify-between">
        <div className="flex min-w-0 flex-col gap-1.5">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[2rem] leading-none font-semibold tracking-tight">{value}</span>
            {unit && <span className="text-sm text-(--stat-label)">{unit}</span>}
          </div>
          {delta !== undefined && (
            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[13px] leading-snug">
              <span
                className={cn(
                  "inline-flex items-center gap-0.5 font-semibold",
                  // на сплошном графите — без цвета: читаемость важнее, смысл несёт стрелка
                  emphasis ? "text-primary-foreground" : good === null ? "text-muted-foreground" : good ? "text-success" : "text-warning"
                )}
              >
                <DeltaIcon className="size-3.5" aria-hidden />
                {delta > 0 ? "+" : delta < 0 ? "−" : ""}
                {fmt(Math.abs(delta))}%
                <span className="sr-only">{good === null ? "без изменений" : good ? "— улучшение" : "— ухудшение"}</span>
              </span>
              <span className="text-(--stat-label)">{deltaLabel}</span>
            </div>
          )}
        </div>
        {chart && <MiniChart chart={chart} unit={unit} />}
      </div>

      {share && share.total > 0 && <ShareBar {...share} />}
      {composition && composition.length > 0 && <Composition parts={composition} />}
    </div>
  )
}

/** Доля от целого: тонкая полоса (трек — той же ступенью цвета, светлее) и подпись. */
function ShareBar({ value, total, of }: { value: number; total: number; of?: string }) {
  const pct = Math.min(100, Math.max(0, (value / total) * 100))
  const pctText = pct < 1 && pct > 0 ? "<1" : Math.round(pct).toLocaleString("ru-RU")
  return (
    <div className="flex flex-col gap-1.5">
      <div
        role="meter"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={value}
        aria-label={`Доля: ${pctText}%, ${fmt(value)} из ${fmt(total)}${of ? ` ${of}` : ""}`}
        className={statCard.shareBar}
      >
        <div className="h-full rounded-full bg-(--stat-accent)" style={{ width: `${Math.max(pct, 2)}%` }} />
      </div>
      <div className="flex items-baseline justify-between gap-2 text-xs text-(--stat-label)">
        <span>
          <span className="font-semibold text-card-foreground in-data-emphasis:text-primary-foreground">{pctText}%</span> от всех
        </span>
        <span className="truncate tabular-nums">
          {fmt(value)} из {fmt(total)}
          {of ? ` ${of}` : ""}
        </span>
      </div>
    </div>
  )
}

/** Состав значения: части в одну полосу (цвета серий chart-1…3) и подпись «QRCI 5 · Кайдзен 3». */
function Composition({ parts }: { parts: { label: string; value: number }[] }) {
  const c = compositionParts(parts)
  return (
    <div data-slot="stat-card-composition" className={statCardComposition.root}>
      <div role="img" aria-label={c.label} className={statCardComposition.bar}>
        {c.parts.map((p) => (
          <div key={p.id} title={`${p.label}: ${p.value.toLocaleString("ru-RU")}`} className={statCardComposition.part} style={{ width: `${p.share}%`, background: p.color }} />
        ))}
      </div>
      <span aria-hidden className={statCardComposition.caption}>{c.caption}</span>
    </div>
  )
}
