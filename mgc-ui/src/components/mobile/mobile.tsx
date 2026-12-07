import * as React from "react"
import type { LucideIcon } from "lucide-react"
import { ArrowLeftIcon, DeleteIcon } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"

import { formatElapsed, pressQuantityKey, QUANTITY_KEYS, quantityHint, settleSwipe } from "@/components/mgc/logic"
import { choiceTiles, elapsedTimer, kpiHero, mobile as mobileClasses, mobileListItem, mobileTone, quantityPad, swipeRow } from "@/recipes/mobile"

/*
 * Мобильные компоненты кита. Для телефонов и планшетов мастеров/наладчиков
 * и для сенсорных терминалов в цехе.
 * Спецификация: docs/04-patterns.md → «Мобильная версия».
 *
 * Правила: цель касания ≥ 44px, главное действие — внизу (зона большого пальца),
 * учёт вырезов экрана через env(safe-area-inset-*).
 */

/* ── Шапка экрана ── */

export function MobileHeader({
  title,
  subtitle,
  onBack,
  actions,
  className,
}: {
  title: React.ReactNode
  subtitle?: React.ReactNode
  onBack?: () => void
  actions?: React.ReactNode
  className?: string
}) {
  return (
    <header
      data-slot="mobile-header"
      className={cn(
        mobileClasses.header,
        !onBack && "pl-4",
        className
      )}
    >
      {onBack && (
        <Button variant="ghost" size="icon-lg" className="size-11" onClick={onBack}>
          <ArrowLeftIcon />
          <span className="sr-only">Назад</span>
        </Button>
      )}
      <div className={mobileClasses.headerText}>
        <h1 className={mobileClasses.headerTitle}>{title}</h1>
        {subtitle && <p className="truncate text-xs text-muted-foreground">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center">{actions}</div>}
    </header>
  )
}

/* ── Нижняя навигация ── */

export type BottomNavItem = { id: string; label: string; icon: LucideIcon; badge?: number; badgeTone?: "default" | "overdue" }

export function BottomNav({
  items,
  value,
  onChange,
  className,
}: {
  items: BottomNavItem[]
  value: string
  onChange: (id: string) => void
  className?: string
}) {
  return (
    <nav
      data-slot="bottom-nav"
      aria-label="Основная навигация"
      className={cn(
        mobileClasses.bottomNav,
        className
      )}
      style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
    >
      {items.map(({ id, label, icon: Icon, badge, badgeTone }) => {
        const active = id === value
        return (
          <button
            key={id}
            type="button"
            aria-current={active ? "page" : undefined}
            onClick={() => onChange(id)}
            className={cn(
              "relative flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] text-muted-foreground outline-none transition-colors focus-visible:bg-muted active:bg-muted",
              active && "font-medium text-foreground"
            )}
          >
            {active && <span aria-hidden className="absolute inset-x-5 top-0 h-0.5 rounded-b-full bg-module-accent" />}
            <span className="relative">
              <Icon className="size-[22px]" strokeWidth={active ? 2.2 : 1.8} />
              {badge ? (
                <span className={cn("absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold tabular-nums", badgeTone === "overdue" ? "bg-destructive text-destructive-foreground" : "bg-primary text-primary-foreground")}>
                  {badge > 99 ? "99+" : badge}
                  {badgeTone === "overdue" && <span className="sr-only"> просрочено</span>}
                </span>
              ) : null}
            </span>
            <span className="truncate">{label}</span>
          </button>
        )
      })}
    </nav>
  )
}

/* ── Нижняя панель действий ── */

export function ActionBar({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      data-slot="action-bar"
      className={cn(
        "sticky bottom-0 z-10 flex shrink-0 gap-2 border-t bg-background/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur [&>*]:min-h-11 [&>*]:flex-1",
        className
      )}
    >
      {children}
    </div>
  )
}

/* ── Плавающая кнопка ── */

export function Fab({
  icon: Icon,
  label,
  onClick,
  extended,
  className,
}: {
  icon: LucideIcon
  label: string
  onClick?: () => void
  /** С подписью — когда действие не очевидно по иконке. */
  extended?: boolean
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "absolute right-4 bottom-20 z-10 flex h-14 items-center justify-center gap-2 rounded-2xl bg-primary text-primary-foreground shadow-[0_6px_16px_-4px_oklch(0_0_0/0.35)] outline-none transition-transform focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95",
        extended ? "px-5" : "w-14",
        className
      )}
    >
      <Icon className="size-6" />
      {extended ? <span className="text-sm font-medium">{label}</span> : <span className="sr-only">{label}</span>}
    </button>
  )
}

/* ── Горизонтальные чипы-фильтры ── */

export function ChipScroller({
  options,
  value,
  onChange,
  className,
}: {
  options: { value: string; label: string; count?: number }[]
  value: string
  onChange: (v: string) => void
  className?: string
}) {
  return (
    <div
      role="radiogroup"
      className={cn("flex shrink-0 gap-2 overflow-x-auto px-4 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden", className)}
    >
      {options.map((o) => {
        const on = o.value === value
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(o.value)}
            className={cn(
              "flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-sm transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
              on ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-muted"
            )}
          >
            {o.label}
            {o.count !== undefined && (
              <span className={cn("text-xs tabular-nums", on ? "text-primary-foreground/70" : "text-muted-foreground")}>{o.count}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}

/* ── Секция списка с заголовком ── */

export function MobileSection({ title, action, children }: { title?: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-2 py-2">
      {title && (
        <div className="flex items-center justify-between px-4">
          <h2 className="text-xs font-semibold tracking-[0.06em] text-muted-foreground uppercase">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}

/* ── Крупная цифровая клавиатура (терминалы) ── */

export function Numpad({ onDigit, onBackspace, onSubmit, submitLabel = "Войти" }: {
  onDigit: (d: string) => void
  onBackspace: () => void
  onSubmit?: () => void
  submitLabel?: string
}) {
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9"]
  const cls = "flex h-16 items-center justify-center rounded-2xl bg-muted text-2xl font-medium tabular-nums outline-none transition-colors active:bg-foreground/15 focus-visible:ring-3 focus-visible:ring-ring/50"
  return (
    <div className="grid grid-cols-3 gap-2">
      {keys.map((k) => <button key={k} type="button" className={cls} onClick={() => onDigit(k)}>{k}</button>)}
      <button type="button" className={cls} onClick={onBackspace}><DeleteIcon className="size-6" /><span className="sr-only">Стереть</span></button>
      <button type="button" className={cls} onClick={() => onDigit("0")}>0</button>
      <button type="button" className={cn(cls, "bg-primary text-base text-primary-foreground active:bg-primary/80")} onClick={onSubmit}>{submitLabel}</button>
    </div>
  )
}

/* ── Главный показатель экрана ── */

export type KpiHeroMetric = { label: string; value: number }

export function KpiHero({
  label,
  value,
  unit,
  note,
  aside,
  bars,
  barsLow,
  current,
  metrics,
  className,
}: {
  label: string
  /** Уже отформатированное значение: «78,4». */
  value: React.ReactNode
  unit?: string
  note?: React.ReactNode
  /** Справа сверху: «до конца» + «03:12». */
  aside?: { label: string; value: React.ReactNode }
  /** Столбики по часам, 0–100; null — час ещё не наступил. */
  bars?: (number | null)[]
  /** Столбики ниже порога — янтарные (отклонение). */
  barsLow?: number
  /** Индекс текущего часа — выделен. */
  current?: number
  /** Составляющие в процентах — подпись, число и полоса. */
  metrics?: KpiHeroMetric[]
  className?: string
}) {
  return (
    <section data-slot="kpi-hero" className={cn(kpiHero.root, className)}>
      <div className={kpiHero.top}>
        <div>
          <p className={kpiHero.label}>{label}</p>
          <p className={kpiHero.valueRow}>
            <span className={kpiHero.value}>{value}</span>
            {unit && <span className={kpiHero.unit}>{unit}</span>}
          </p>
          {note && <p className={kpiHero.note}>{note}</p>}
        </div>
        {aside && (
          <div className={kpiHero.aside}>
            <p className={kpiHero.asideLabel}>{aside.label}</p>
            <p className={kpiHero.asideValue}>{aside.value}</p>
          </div>
        )}
      </div>
      {bars && bars.length > 0 && (
        <div className={kpiHero.bars} aria-hidden>
          {bars.map((b, i) => (
            <span
              key={i}
              className={cn(kpiHero.bar, b === null ? kpiHero.barEmpty : barsLow !== undefined && b < barsLow ? kpiHero.barLow : i === current && kpiHero.barCurrent)}
              style={{ height: `${b === null ? 0 : Math.min(100, Math.max(0, b))}%` }}
            />
          ))}
        </div>
      )}
      {metrics && metrics.length > 0 && (
        <dl className={kpiHero.metrics} style={{ gridTemplateColumns: `repeat(${metrics.length}, minmax(0, 1fr))` }}>
          {metrics.map((m) => (
            <div key={m.label}>
              <dt className={kpiHero.metricLabel}>{m.label}</dt>
              <dd className={kpiHero.metricValue}>{m.value.toLocaleString("ru-RU")} %</dd>
              <div className={kpiHero.track} aria-hidden><div className={kpiHero.fill} style={{ width: `${Math.min(100, Math.max(0, m.value))}%` }} /></div>
            </div>
          ))}
        </dl>
      )}
    </section>
  )
}

/* ── Строка мобильного списка ── */

export type MobileTone = "success" | "warning" | "info" | "critical" | "neutral"

export function MobileListItem({
  code,
  title,
  description,
  label,
  tone = "neutral",
  value,
  onClick,
  className,
}: {
  /** Короткий код в плитке слева: «П-04». */
  code?: string
  title: React.ReactNode
  description?: React.ReactNode
  /** Метка состояния справа: «Авария», «Работает». */
  label?: string
  /** Цвет плитки и метки. critical — только авария. */
  tone?: MobileTone
  value?: React.ReactNode
  onClick?: () => void
  className?: string
}) {
  const Root = onClick ? "button" : "div"
  return (
    <Root
      data-slot="mobile-list-item"
      {...(onClick ? { type: "button" as const, onClick } : {})}
      className={cn(mobileListItem.root, onClick && mobileListItem.interactive, className)}
    >
      {code && <span className={cn(mobileListItem.tile, tone === "critical" ? mobileListItem.tileCritical : mobileTone[tone])}>{code}</span>}
      <span className={mobileListItem.body}>
        <span className={mobileListItem.title}>{title}</span>
        {description && <span className={mobileListItem.description}>{description}</span>}
      </span>
      {(label || value) && (
        <span className={mobileListItem.end}>
          {label && <span className={cn(mobileListItem.label, mobileTone[tone])}>{label}</span>}
          {value && <span className={mobileListItem.value}>{value}</span>}
        </span>
      )}
    </Root>
  )
}

/* ── Строка со свайпом ── */

export type SwipeAction = { id: string; label: string; icon?: LucideIcon; tone?: "default" | "secondary" | "destructive"; onClick: () => void }

const ACTION_WIDTH = 76

export function SwipeRow({ actions, children, className }: { actions: SwipeAction[]; children: React.ReactNode; className?: string }) {
  const width = actions.length * ACTION_WIDTH
  const [offset, setOffset] = React.useState(0)
  const [dragging, setDragging] = React.useState(false)
  const start = React.useRef<{ x: number; y: number; from: number; horizontal: boolean | null } | null>(null)

  const onPointerDown = (e: React.PointerEvent) => {
    start.current = { x: e.clientX, y: e.clientY, from: offset, horizontal: null }
  }
  const onPointerMove = (e: React.PointerEvent) => {
    const s = start.current
    if (!s) return
    const dx = e.clientX - s.x
    if (s.horizontal === null) {
      if (Math.abs(dx) < 6 && Math.abs(e.clientY - s.y) < 6) return
      s.horizontal = Math.abs(dx) > Math.abs(e.clientY - s.y)
      if (s.horizontal) {
        setDragging(true)
        e.currentTarget.setPointerCapture(e.pointerId)
      }
    }
    if (s.horizontal) setOffset(Math.min(0, Math.max(-width, s.from + dx)))
  }
  const onPointerUp = () => {
    // после свайпа — доводка; касание открытой строки — закрывает её
    const swiped = start.current?.horizontal
    setOffset((o) => (swiped ? settleSwipe(o, width) : 0))
    start.current = null
    setDragging(false)
  }

  return (
    <div data-slot="swipe-row" data-open={offset !== 0 || undefined} className={cn(swipeRow.root, className)}>
      <div className={swipeRow.actions} style={{ width }}>
        {actions.map(({ id, label, icon: Icon, tone = "default", onClick }) => (
          <button
            key={id}
            type="button"
            className={cn(swipeRow.action, tone === "destructive" ? swipeRow.actionDestructive : tone === "secondary" ? swipeRow.actionSecondary : swipeRow.actionDefault)}
            onFocus={() => setOffset(-width)}
            onClick={() => {
              setOffset(0)
              onClick()
            }}
          >
            {Icon && <Icon aria-hidden />}
            {label}
          </button>
        ))}
      </div>
      <div
        className={cn(swipeRow.content, !dragging && swipeRow.settle)}
        style={{ transform: `translateX(${offset}px)` }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onFocus={() => setOffset(0)}
      >
        {children}
      </div>
    </div>
  )
}

/* ── Плитки выбора ── */

export type ChoiceTile = { value: string; label: string; icon?: LucideIcon }

export function ChoiceTiles({
  options,
  value,
  onChange,
  columns = 3,
  "aria-label": ariaLabel,
  className,
}: {
  options: ChoiceTile[]
  value: string | null
  onChange: (v: string) => void
  columns?: 2 | 3 | 4
  "aria-label"?: string
  className?: string
}) {
  return (
    <div
      data-slot="choice-tiles"
      role="radiogroup"
      aria-label={ariaLabel}
      className={cn(choiceTiles.root, className)}
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {options.map(({ value: v, label, icon: Icon }) => {
        const on = v === value
        return (
          <button key={v} type="button" role="radio" aria-checked={on} onClick={() => onChange(v)} className={cn(choiceTiles.tile, on ? choiceTiles.on : choiceTiles.off)}>
            {Icon && <Icon aria-hidden />}
            {label}
          </button>
        )
      })}
    </div>
  )
}

/* ── Ввод количества с клавиатурой ── */

export function QuantityPad({
  value,
  onChange,
  label = "Количество",
  plan,
  maxDigits = 6,
  className,
}: {
  value: number
  onChange: (v: number) => void
  label?: string
  /** План: подсказка «осталось N», сверх плана — янтарное предупреждение. */
  plan?: number
  maxDigits?: number
  className?: string
}) {
  const hint = quantityHint(value, plan)
  return (
    <div data-slot="quantity-pad" className={cn(quantityPad.root, className)}>
      <div className={quantityPad.display}>
        <div>
          <p className={quantityPad.label}>{label}</p>
          <p className={cn(quantityPad.value, hint?.over && quantityPad.valueWarning)} aria-live="polite">{value.toLocaleString("ru-RU")}</p>
        </div>
        {hint && plan !== undefined && (
          <p className={quantityPad.hint}>
            план <span className={quantityPad.plan}>{plan.toLocaleString("ru-RU")}</span>
            <br />
            <span className={cn(hint.over && quantityPad.hintWarning)}>{hint.text}</span>
          </p>
        )}
      </div>
      <div className={quantityPad.keys}>
        {QUANTITY_KEYS.map((k) => (
          <button key={k} type="button" className={cn(quantityPad.key, (k === "00" || k === "backspace") && quantityPad.keyAlt)} onClick={() => onChange(pressQuantityKey(value, k, maxDigits))}>
            {k === "backspace" ? <><DeleteIcon aria-hidden /><span className="sr-only">Стереть</span></> : k}
          </button>
        ))}
      </div>
    </div>
  )
}

/* ── Таймер события ── */

export function ElapsedTimer({
  since,
  now,
  label = "Простой идёт",
  caption,
  tone = "critical",
  className,
}: {
  /** Начало события. */
  since: Date | number
  /** Текущее время из приложения. Без него таймер тикает сам раз в секунду. */
  now?: Date | number
  label?: string
  /** По умолчанию — «с ЧЧ:ММ». */
  caption?: React.ReactNode
  /** critical — авария и остановка; neutral — всё остальное. */
  tone?: "critical" | "neutral"
  className?: string
}) {
  const [tick, setTick] = React.useState(() => Date.now())
  React.useEffect(() => {
    if (now !== undefined) return
    const id = window.setInterval(() => setTick(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [now])
  const from = +since
  const elapsed = (now !== undefined ? +now : tick) - from
  const start = new Date(from).toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })
  return (
    <div data-slot="elapsed-timer" role="timer" className={cn(elapsedTimer.root, elapsedTimer[tone], className)}>
      <span className={elapsedTimer.label}>{label}</span>
      <span className={elapsedTimer.time}>{formatElapsed(elapsed)}</span>
      <span className={elapsedTimer.caption}>{caption ?? `с ${start}`}</span>
    </div>
  )
}
