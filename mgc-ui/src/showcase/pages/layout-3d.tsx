/*
 * 3D-лэйаут — цех из ролика «300 секунд» со свободной камерой: облететь, рассмотреть, перелететь к участку.
 * Сцена — src/showcase/plant3d (three.js грузится отдельным куском только на этой странице).
 */
import { BellRingIcon, ChartColumnBigIcon, CompassIcon, MoonIcon, SunriseIcon, MaximizeIcon, MinimizeIcon, MinusIcon, PauseIcon, PlayIcon, PlusIcon, ScanIcon, SquareIcon, XIcon } from "lucide-react"
import * as React from "react"

import { type Status, StatusBadge } from "@/components/mgc/status-badge"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { DocPage, DocSection, Rules } from "@/showcase/doc"
import { BodyShopStage } from "@/showcase/pages/body-shop-stage"
import { MACHINE_INFO, type MachineType, PLANT_VIEWS } from "@/showcase/plant3d/data"
import type { KpiStats, PlantAuto, PlantScene, PlantSelection } from "@/showcase/plant3d/scene"
import { hourLabel } from "@/showcase/plant3d/day"
import { clockLabel, OEE_TARGET, SHIFT, SHIFT_START_AT } from "@/showcase/plant3d/timeline"

const BASE = `${import.meta.env.BASE_URL}3d/plant`.replace(/\/{2,}/g, "/")

function useReducedMotion() {
  const [reduced, setReduced] = React.useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const on = () => setReduced(mq.matches)
    mq.addEventListener("change", on)
    return () => mq.removeEventListener("change", on)
  }, [])
  return reduced
}

/* Демо-данные карточки: детерминированы номером объекта, чтобы при каждом клике совпадали. */
const OPERATIONS: Partial<Record<MachineType, string>> = {
  cnc: "Фрезеровка корпуса",
  lathe: "Токарная обработка вала",
  robot: "Сварка рамы",
  press: "Штамповка кронштейна",
  molding: "Литьё крышки",
  injection: "Литьё корпуса",
  packer: "Упаковка готовых изделий",
}
const ROLES = { operator: "Оператор", master: "Мастер участка", setter: "Наладчик" } as const
const MACHINE_STATE = [
  { status: "done", label: "Работает", note: "Колонна горит зелёным" },
  { status: "waiting", label: "Нужен мастер", note: "Колонна мигает жёлтым — вызов мастера" },
  { status: "stopped", label: "Простой", note: "Колонна мигает красным — станок стоит" },
] as const
const two = (n: number) => String(n + 1).padStart(2, "0")

type Card = { title: string; kicker: string; status?: { status: Status; label: string }; rows: [string, string][] }

function selectionCard(sel: PlantSelection): Card {
  if (sel.kind === "area") return { title: sel.area, kicker: "Участок", rows: [["Что здесь", "Кликните станок, погрузчик или человека — покажем подробности"]] as [string, string][] }
  if (sel.kind === "machine") {
    const no = `№ ${two(sel.n)}`
    const title = MACHINE_INFO[sel.type].title
    if (sel.mode === null) return { title, kicker: sel.area, rows: [["Инв. номер", no], ["Осмотр", "Плановый, раз в смену"]] as [string, string][] }
    const st = MACHINE_STATE[sel.mode]
    return {
      title,
      kicker: `${sel.area} · ${no}`,
      status: { status: st.status, label: st.label },
      rows: [
        ["Операция", OPERATIONS[sel.type] ?? "—"],
        ["OEE смены", `${Math.round((sel.oee ?? 0) * 100)} %`],
        ["Заказ", `№ 24-${100 + ((sel.n * 173) % 900)}`],
        ["Сигнал", sel.mode ? `${st.note} · ${Math.max(1, sel.minutes ?? 0)} мин` : st.note],
      ] as [string, string][],
    }
  }
  if (sel.kind === "worker")
    return {
      title: ROLES[sel.role],
      kicker: sel.area,
      status: sel.moving ? { status: "in_progress", label: "Идёт" } : { status: "waiting", label: "У станка" },
      rows: [["Табельный №", String(1040 + sel.n * 7)], ["Смена", `1 · ${clockLabel(0)}–${clockLabel(SHIFT.length)}`]] as [string, string][],
    }
  if (sel.kind === "fork")
    return {
      title: `Погрузчик ${two(sel.n)}`,
      kicker: sel.area,
      status: sel.moving ? { status: "in_progress", label: "Везёт поддон" } : { status: "waiting", label: "Грузит" },
      rows: [["Груз", "Поддон, 480 кг"], ["Заряд", `${64 + sel.n * 11} %`]] as [string, string][],
    }
  return {
    title: `AGV ${two(sel.n)}`,
    kicker: sel.area,
    status: sel.moving ? { status: "in_progress", label: "Едет по маршруту" } : { status: "waiting", label: "На остановке" },
    rows: [["Маршрут", "Склад → линии"], ["Заряд", "82 %"]] as [string, string][],
  }
}

function SelectionCard({ sel, onClose }: { sel: PlantSelection; onClose: () => void }) {
  const card = selectionCard(sel)
  return (
    <section aria-label={`Выбрано: ${card.title}`} className="absolute bottom-3 left-3 w-72 max-w-[calc(100%-1.5rem)] rounded-xl border bg-card/95 p-4 text-card-foreground shadow-lg backdrop-blur-sm">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">{card.kicker}</p>
          <h3 className="truncate text-base font-semibold">{card.title}</h3>
        </div>
        <Button size="icon-sm" variant="ghost" aria-label="Закрыть" onClick={onClose}><XIcon /></Button>
      </div>
      {card.status && <StatusBadge status={card.status.status} label={card.status.label} className="mt-2" />}
      <dl className="mt-3 grid gap-1.5 text-sm">
        {card.rows.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-2">
            <dt className="text-muted-foreground">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

/** Камера едет сама: плашка пролёта или карточка остановки экскурсии — с кнопкой «взять управление». */
function AutoCard({ auto, onStop }: { auto: PlantAuto; onStop: () => void }) {
  if (auto.kind === "intro")
    return (
      <div className="absolute top-3 left-3 flex items-center gap-3 rounded-full bg-black/70 py-1 pr-1 pl-3 text-xs text-white backdrop-blur-sm">
        Пролёт по цеху
        <Button size="xs" variant="secondary" onClick={onStop}>Пропустить</Button>
      </div>
    )
  return (
    <section aria-label={`Экскурсия: ${auto.title}`} className="absolute top-3 left-3 w-72 max-w-[calc(100%-1.5rem)] rounded-xl border bg-card/95 p-4 text-card-foreground shadow-lg backdrop-blur-sm">
      <p className="text-xs text-muted-foreground">{auto.kind === "story" ? "Сюжет" : "Экскурсия"} · {auto.step} из {auto.total}</p>
      <h3 className="text-base font-semibold">{auto.title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{auto.text}</p>
      <Button size="sm" variant="secondary" className="mt-3" onClick={onStop}><SquareIcon />Остановить</Button>
    </section>
  )
}

const LEGEND = [
  { dot: "bg-success", label: "Работает" },
  { dot: "bg-warning", label: "Нужен мастер" },
  { dot: "bg-destructive", label: "Простой" },
  { dot: "bg-white", label: "Детали на линии · красные — затор" },
]
const OEE_LEGEND = [
  { dot: "bg-muted-foreground", label: "Цель 85 % выполнена" },
  { dot: "bg-destructive", label: "Ниже цели" },
]
const SPEEDS = ["1", "10", "60"]

/** Легенды включённых слоёв — столбиком в правом нижнем углу сцены. */
function Legends({ status, traffic, kpi }: { status: boolean; traffic: boolean; kpi: boolean }) {
  if (!status && !traffic && !kpi) return null
  const box = "grid gap-1 rounded-lg bg-black/70 px-3 py-2 text-xs text-white backdrop-blur-sm"
  const dots = (items: { dot: string; label: string }[], label: string) => (
    <ul aria-label={label} className={box}>
      {items.map((l) => (
        <li key={l.label} className="flex items-center gap-2">
          <span aria-hidden className={`size-2 rounded-full ${l.dot}`} />
          {l.label}
        </li>
      ))}
    </ul>
  )
  return (
    <div className="absolute right-3 bottom-3 flex flex-col items-end gap-2">
      {traffic && (
        <div aria-label="Легенда карты перемещений" role="group" className={box}>
          <span>Где больше времени за смену</span>
          {/* шкала — одна гамма, как в traffic.ts: от тёмно-красного к светлому */}
          <span aria-hidden className="h-1.5 w-40 rounded-full bg-linear-to-r from-destructive/30 via-destructive to-destructive-soft" />
          <span className="flex justify-between text-white/70"><span>редко</span><span>постоянно</span></span>
          <span className="flex items-center gap-2">
            <span aria-hidden className="size-3 rounded-full border-2 border-dashed border-destructive" />
            Пересечение погрузчиков и людей
          </span>
        </div>
      )}
      {kpi && dots(OEE_LEGEND, "Легенда OEE")}
      {status && dots(LEGEND, "Легенда состояния")}
    </div>
  )
}


const pct = (v: number) => `${Math.round(v * 100)} %`

/** Полоска-метр: заливка до значения, риска — цель. Ниже цели — красный, иначе нейтральный. */
function Meter({ value, target }: { value: number; target?: number }) {
  const below = target !== undefined && value < target
  return (
    <span aria-hidden className="relative block h-1.5 w-full rounded-full bg-muted">
      <span className={`absolute inset-y-0 left-0 rounded-full ${below ? "bg-destructive" : "bg-foreground/60"}`} style={{ width: `${value * 100}%` }} />
      {target !== undefined && <span className="absolute -inset-y-1 w-0.5 rounded-full bg-foreground" style={{ left: `${target * 100}%` }} />}
    </span>
  )
}

/**
 * OEE смены по ряду точек: линия до текущего момента, дальше — пунктир (расписание смены известно заранее),
 * пунктир цели, отметка «сейчас». Наведение — подсказка с временем и значением, щелчок — перейти к моменту.
 */
function OeeTrend({ series, clock, onSeek }: { series: number[]; clock: number; onSeek: (clock: number) => void }) {
  const [hover, setHover] = React.useState<number | null>(null)
  const W = 240
  const H = 56
  const lo = 0.4
  const x = (i: number) => (i / (series.length - 1)) * W
  const y = (v: number) => H - ((Math.max(lo, v) - lo) / (1 - lo)) * H
  const now = (clock / SHIFT.length) * (series.length - 1)
  const cut = Math.floor(now)
  const path = (from: number, to: number) => series.slice(from, to + 1).map((v, k) => `${k ? "L" : "M"}${x(from + k).toFixed(1)},${y(v).toFixed(1)}`).join("")
  const at = (e: React.MouseEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    return Math.round(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * (series.length - 1))
  }
  const tip = hover ?? null
  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        role="img"
        aria-label={`OEE цеха по смене: от ${pct(Math.min(...series))} до ${pct(Math.max(...series))}, цель ${pct(OEE_TARGET)}`}
        className="h-14 w-full cursor-pointer overflow-visible"
        onPointerMove={(e) => setHover(at(e))}
        onPointerLeave={() => setHover(null)}
        onClick={(e) => onSeek((at(e) / (series.length - 1)) * SHIFT.length)}
      >
        <line x1={0} x2={W} y1={y(OEE_TARGET)} y2={y(OEE_TARGET)} className="stroke-muted-foreground" strokeWidth={1} strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
        <path d={path(cut, series.length - 1)} fill="none" className="stroke-muted-foreground/50" strokeWidth={2} strokeDasharray="2 3" vectorEffect="non-scaling-stroke" />
        <path d={path(0, Math.min(cut + 1, series.length - 1))} fill="none" className="stroke-foreground" strokeWidth={2} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        <line x1={x(now)} x2={x(now)} y1={0} y2={H} className="stroke-destructive" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
        {tip !== null && <line x1={x(tip)} x2={x(tip)} y1={0} y2={H} className="stroke-foreground/40" strokeWidth={1} vectorEffect="non-scaling-stroke" />}
      </svg>
      {tip !== null && (
        <span
          role="tooltip"
          className="pointer-events-none absolute -top-8 -translate-x-1/2 rounded-md bg-popover px-2 py-1 text-xs whitespace-nowrap text-popover-foreground shadow-md ring-1 ring-foreground/10"
          style={{ left: `${(tip / (series.length - 1)) * 100}%` }}
        >
          {clockLabel((tip / (series.length - 1)) * SHIFT.length)} · <span className="font-medium tabular-nums">{pct(series[tip])}</span>
        </span>
      )}
      <div className="mt-1 flex justify-between text-xs text-muted-foreground tabular-nums">
        <span>{clockLabel(0)}</span>
        <span>цель {pct(OEE_TARGET)}</span>
        <span>{clockLabel(SHIFT.length)}</span>
      </div>
    </div>
  )
}

/**
 * Панель «OEE смены» под сценой (skill dataviz: сначала форма — главное число, тренд, разложение, сравнение с целью).
 * Цвет — только «ниже цели» (красный); остальное нейтральное. Наведение на участок подсвечивает его столбики в 3D.
 */
function OeePanel({ stats, clock, onSeek, onFocus }: { stats: KpiStats; clock: number; onSeek: (clock: number) => void; onFocus: (area: string | null) => void }) {
  const { plant } = stats
  const gap = Math.round((plant.oee - OEE_TARGET) * 100)
  const worst = [...stats.areas].sort((a, b) => a.oee - b.oee)
  const parts: [string, string, number][] = [
    ["Доступность", "время в работе без простоев", plant.availability],
    ["Производительность", "темп к нормативу", plant.performance],
    ["Качество", "годные с первого раза", plant.quality],
  ]
  return (
    <section aria-label="OEE смены" className="grid gap-4 rounded-xl border bg-card p-4 text-card-foreground md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,1.2fr)]">
      <div className="grid content-start gap-3">
        <div>
          <p className="text-xs text-muted-foreground">OEE цеха на {clockLabel(clock)}</p>
          <p className="flex items-baseline gap-2">
            <span className="text-4xl font-semibold tracking-tight tabular-nums">{pct(plant.oee)}</span>
            <span className={`text-sm font-medium tabular-nums ${gap < 0 ? "text-destructive" : "text-muted-foreground"}`}>
              {gap < 0 ? `−${Math.abs(gap)}` : `+${gap}`} п. п. к цели
            </span>
          </p>
        </div>
        <OeeTrend series={stats.series} clock={clock} onSeek={onSeek} />
      </div>

      <div className="grid content-start gap-3">
        <p className="text-xs text-muted-foreground">OEE = доступность × производительность × качество</p>
        <ul className="grid gap-3">
          {parts.map(([name, hint, v]) => (
            <li key={name} className="grid gap-1">
              <span className="flex items-baseline justify-between gap-2 text-sm">
                <span>{name} <span className="text-xs text-muted-foreground">· {hint}</span></span>
                <span className="font-medium tabular-nums">{pct(v)}</span>
              </span>
              <Meter value={v} />
            </li>
          ))}
        </ul>
      </div>

      <div className="grid content-start gap-2">
        <p className="text-xs text-muted-foreground">Участки — от худшего, риска — цель {pct(OEE_TARGET)}</p>
        <ul aria-label="OEE участков" className="grid gap-0.5" onPointerLeave={() => onFocus(null)}>
          {worst.map((a) => (
            <li key={a.name}>
              <button
                type="button"
                className="grid w-full grid-cols-[minmax(0,1fr)_3rem] items-center gap-x-3 gap-y-1 rounded-md px-2 py-1 text-left text-sm hover:bg-muted focus-visible:bg-muted focus-visible:outline-none"
                onPointerEnter={() => onFocus(a.name)}
                onFocus={() => onFocus(a.name)}
                onBlur={() => onFocus(null)}
                aria-label={`${a.name}: OEE ${pct(a.oee)}${a.oee < OEE_TARGET ? ", ниже цели" : ""}. Подсветить на сцене`}
              >
                <span className="truncate">{a.name} <span className="text-xs text-muted-foreground">· {a.machines} ст.</span></span>
                <span className="text-right font-medium tabular-nums">{pct(a.oee)}</span>
                <span className="col-span-2"><Meter value={a.oee} target={OEE_TARGET} /></span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function PlantStage() {
  const hostRef = React.useRef<HTMLDivElement>(null)
  const sceneRef = React.useRef<PlantScene | null>(null)
  const [status, setStatus] = React.useState<"loading" | "ready" | "error">("loading")
  const [attempt, setAttempt] = React.useState(0)
  const [view, setView] = React.useState(PLANT_VIEWS[0].id)
  const [night, setNight] = React.useState(false)
  const [statusMode, setStatusMode] = React.useState(false)
  const [traffic, setTraffic] = React.useState(false)
  const [kpi, setKpi] = React.useState(false)
  /* машина времени: момент смены (секунды от 08:00), идёт ли время и с какой скоростью */
  const [clock, setClock] = React.useState(SHIFT_START_AT)
  const [playing, setPlaying] = React.useState(false)
  const [speed, setSpeed] = React.useState("10")
  const [downtimes, setDowntimes] = React.useState<number[]>([])
  const [auto, setAuto] = React.useState<PlantAuto | null>(null)
  const [full, setFull] = React.useState(false)
  const [hint, setHint] = React.useState(false)
  const [selection, setSelection] = React.useState<PlantSelection | null>(null)
  const [chart, setChart] = React.useState(false)
  const [dayHour, setDayHour] = React.useState<number | null>(null)
  const seek = (c: number) => {
    setClock(c)
    sceneRef.current?.seek(c)
  }
  // OEE для панели: считается из расписания смены, обновляется вместе с часами
  const [kpiOf, setKpiOf] = React.useState<{ at: (clock: number) => KpiStats } | null>(null)
  const stats = React.useMemo(() => (kpi && status === "ready" && kpiOf ? kpiOf.at(clock) : null), [kpi, status, kpiOf, clock])
  const reduced = useReducedMotion()

  // новая сцена (и после «Повторить») получает текущие переключатели
  const applyState = React.useEffectEvent((s: PlantScene) => {
    s.reducedMotion(reduced)
    // сцена открывается на первом виде — повторная команда оборвала бы вступительный пролёт
    if (view !== PLANT_VIEWS[0].id) s.view(view, true)
    s.night(night, true)
    s.seek(clock)
    s.speed(Number(speed))
    s.play(playing)
    s.status(statusMode)
    s.traffic(traffic)
    s.kpi(kpi)
    s.chart(chart)
    setDayHour(null)
    setDowntimes(s.downtimes)
    setKpiOf({ at: s.kpiStats })
    s.wheelZoom(document.activeElement === hostRef.current || full)
  })

  React.useEffect(() => {
    const host = hostRef.current
    if (!host) return
    let alive = true
    let scene: PlantScene | null = null
    setStatus("loading")
    import("@/showcase/plant3d/scene")
      .then(({ createPlantScene }) =>
        // пролёт — только при первом показе и без «уменьшения движения»
        createPlantScene({
          base: BASE,
          host,
          intro: attempt === 0 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          // сцена, которую уже закрыли (StrictMode, «Повторить»), в состояние страницы не пишет
          onAuto: (a) => alive && setAuto(a),
          onSelect: (sel) => alive && setSelection(sel),
          onDay: (h) => alive && setDayHour(h),
          onClock: (c, p) => {
            if (!alive) return
            setClock(c)
            setPlaying(p)
          },
        })
      )
      .then((s) => {
        if (!alive) return s.dispose()
        scene = s
        sceneRef.current = s
        applyState(s)
        setStatus("ready")
      })
      .catch(() => alive && setStatus("error"))
    return () => {
      alive = false
      setAuto(null)
      setSelection(null)
      sceneRef.current = null
      scene?.dispose()
    }
  }, [attempt])

  React.useEffect(() => sceneRef.current?.reducedMotion(reduced), [reduced])

  /* на весь экран: колесо приближает всегда */
  React.useEffect(() => {
    const on = () => {
      const isFull = document.fullscreenElement === hostRef.current
      setFull(isFull)
      sceneRef.current?.wheelZoom(isFull || document.activeElement === hostRef.current)
    }
    document.addEventListener("fullscreenchange", on)
    return () => document.removeEventListener("fullscreenchange", on)
  }, [])
  const toggleFull = () => {
    if (document.fullscreenElement) void document.exitFullscreen()
    else void hostRef.current?.requestFullscreen()
  }

  /* колесо над сценой не в фокусе листает страницу — подсказываем, как приблизить */
  React.useEffect(() => {
    const host = hostRef.current
    if (!host) return
    let timer = 0
    const onWheel = () => {
      if (document.activeElement === host || document.fullscreenElement === host) return
      setHint(true)
      window.clearTimeout(timer)
      timer = window.setTimeout(() => setHint(false), 1600)
    }
    host.addEventListener("wheel", onWheel, { passive: true })
    return () => {
      host.removeEventListener("wheel", onWheel)
      window.clearTimeout(timer)
    }
  }, [])

  const go = (id: string) => {
    setView(id)
    sceneRef.current?.view(id)
  }
  const onKeyDown = (e: React.KeyboardEvent) => {
    const s = sceneRef.current
    if (!s || e.target !== e.currentTarget) return
    const keys: Record<string, () => void> = {
      "+": () => s.zoom(1.2),
      "=": () => s.zoom(1.2),
      "-": () => s.zoom(1 / 1.2),
      "0": () => s.view(view),
      Escape: () => s.clearSelection(),
    }
    const run = keys[e.key]
    if (run) {
      e.preventDefault()
      run()
    }
  }

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <ToggleGroup value={[view]} onValueChange={(v) => v[0] && go(v[0])} variant="outline" size="sm" aria-label="Ракурс" className="flex-wrap">
          {PLANT_VIEWS.map((v) => (
            <ToggleGroupItem key={v.id} value={v.id}>
              {v.title}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <div className="flex items-center gap-2">
          <Switch id="plant-night" checked={night} onCheckedChange={(on) => { setNight(on); sceneRef.current?.night(on) }} />
          <Label htmlFor="plant-night">Ночь</Label>
        </div>
        <div className="flex items-center gap-2">
          <Switch id="plant-status" checked={statusMode} onCheckedChange={(on) => { setStatusMode(on); sceneRef.current?.status(on) }} />
          <Label htmlFor="plant-status">Состояние станков</Label>
        </div>
        <div className="flex items-center gap-2">
          <Switch id="plant-traffic" checked={traffic} onCheckedChange={(on) => { setTraffic(on); sceneRef.current?.traffic(on) }} />
          <Label htmlFor="plant-traffic">Карта перемещений</Label>
        </div>
        <div className="flex items-center gap-2">
          <Switch id="plant-kpi" checked={kpi} onCheckedChange={(on) => { setKpi(on); sceneRef.current?.kpi(on) }} />
          <Label htmlFor="plant-kpi">OEE участков</Label>
        </div>
        <Button
          size="sm"
          variant="outline"
          aria-pressed={auto?.kind === "tour"}
          disabled={status !== "ready"}
          onClick={() => sceneRef.current?.tour(auto?.kind !== "tour")}
        >
          {auto?.kind === "tour" ? <SquareIcon /> : <CompassIcon />}
          {auto?.kind === "tour" ? "Остановить экскурсию" : "Экскурсия"}
        </Button>
        <Button
          size="sm"
          variant="outline"
          aria-pressed={auto?.kind === "story"}
          disabled={status !== "ready" || reduced}
          title={reduced ? "Недоступно при уменьшении движения" : undefined}
          onClick={() => sceneRef.current?.story(auto?.kind !== "story")}
        >
          {auto?.kind === "story" ? <SquareIcon /> : <BellRingIcon />}
          {auto?.kind === "story" ? "Остановить сюжет" : "Сюжет: вызов мастера"}
        </Button>
        <Button
          size="sm"
          variant="outline"
          aria-pressed={chart}
          disabled={status !== "ready"}
          onClick={() => {
            setChart(!chart)
            sceneRef.current?.chart(!chart)
          }}
        >
          <ChartColumnBigIcon />
          {chart ? "Вернуть станки на места" : "Цех → диаграмма OEE"}
        </Button>
        <Button
          size="sm"
          variant="outline"
          aria-pressed={dayHour !== null}
          disabled={status !== "ready" || reduced}
          title={reduced ? "Недоступно при уменьшении движения" : undefined}
          onClick={() => sceneRef.current?.day(dayHour === null)}
        >
          {dayHour !== null ? <SquareIcon /> : <SunriseIcon />}
          {dayHour !== null ? "Остановить сутки" : "Сутки за 20 секунд"}
        </Button>
      </div>

      <div
        ref={hostRef}
        role="group"
        aria-roledescription="3D-сцена"
        aria-label="Цех в 3D. W, A, S, D — лететь, Q и E — вниз и вверх, стрелки — сдвинуть, Shift и стрелки — повернуть, плюс и минус — приблизить, ноль — вернуть ракурс"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onFocus={(e) => e.target === e.currentTarget && sceneRef.current?.wheelZoom(true)}
        onBlur={(e) => e.target === e.currentTarget && sceneRef.current?.wheelZoom(full)}
        data-status={status}
        className="relative aspect-video min-w-0 overflow-hidden rounded-xl bg-[oklch(0.18_0.008_285)] select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&:fullscreen]:rounded-none"
      >
        {status === "loading" && (
          <div role="status" className="absolute inset-0 grid place-items-center text-sm text-white/70">
            <span className="flex items-center gap-2">
              <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white motion-reduce:animate-none" />
              Загружаем модель цеха…
            </span>
          </div>
        )}
        {status === "error" && (
          <div role="alert" className="absolute inset-0 grid place-items-center p-6 text-center text-sm text-white/80">
            <div className="flex max-w-sm flex-col items-center gap-3">
              <p>Не удалось показать 3D: браузер без WebGL или модель не загрузилась.</p>
              <Button variant="secondary" size="sm" onClick={() => setAttempt((n) => n + 1)}>Повторить</Button>
            </div>
          </div>
        )}
        {status === "ready" && (
          <>
            <div className="absolute top-2 right-2 flex gap-1">
              <Button size="icon-sm" variant="secondary" aria-label="Приблизить" onClick={() => sceneRef.current?.zoom(1.25)}><PlusIcon /></Button>
              <Button size="icon-sm" variant="secondary" aria-label="Отдалить" onClick={() => sceneRef.current?.zoom(1 / 1.25)}><MinusIcon /></Button>
              <Button size="icon-sm" variant="secondary" aria-label="Вернуть ракурс" onClick={() => sceneRef.current?.view(view)}><ScanIcon /></Button>
              <Button size="icon-sm" variant="secondary" aria-label={full ? "Выйти из полноэкранного режима" : "На весь экран"} onClick={toggleFull}>
                {full ? <MinimizeIcon /> : <MaximizeIcon />}
              </Button>
            </div>
            <div aria-live="polite">{selection && <SelectionCard sel={selection} onClose={() => sceneRef.current?.clearSelection()} />}</div>
            <div aria-live="polite">
              {auto && <AutoCard auto={auto} onStop={() => (auto.kind === "story" ? sceneRef.current?.story(false) : sceneRef.current?.tour(false))} />}
            </div>
            <Legends status={statusMode} traffic={traffic} kpi={kpi} />
            {dayHour !== null && (
              <p
                aria-live="off"
                className="pointer-events-none absolute top-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/70 px-3 py-1.5 text-sm font-medium text-white tabular-nums backdrop-blur-sm"
              >
                {dayHour >= 6 && dayHour < 19 ? <SunriseIcon aria-hidden className="size-4" /> : <MoonIcon aria-hidden className="size-4" />}
                Сутки · {hourLabel(dayHour)}
              </p>
            )}
            <p
              aria-hidden
              className={`pointer-events-none absolute inset-x-0 bottom-4 mx-auto w-fit rounded-full bg-black/75 px-3 py-1.5 text-xs text-white transition-opacity ${hint ? "opacity-100" : "opacity-0"}`}
            >
              Нажмите на сцену, чтобы приближать колесом
            </p>
          </>
        )}
      </div>

      {kpi && stats && (
        <OeePanel
          stats={stats}
          clock={clock}
          onSeek={seek}
          onFocus={(area) => sceneRef.current?.kpiFocus(area)}
        />
      )}

      <ShiftTimeline
        clock={clock}
        playing={playing}
        speed={speed}
        downtimes={downtimes}
        disabled={status !== "ready"}
        reduced={reduced}
        onPlay={(on) => {
          setPlaying(on)
          sceneRef.current?.play(on)
        }}
        onSeek={seek}
        onSpeed={(v) => {
          setSpeed(v)
          sceneRef.current?.speed(Number(v))
        }}
      />
    </div>
  )
}

/**
 * Машина времени: шкала смены 08:00–20:00 с отметками простоев. Тянете — цех перематывается: люди и техника
 * встают туда, где были, колонны и OEE — как в тот момент. «Пуск» — время идёт с выбранной скоростью.
 */
function ShiftTimeline({
  clock,
  playing,
  speed,
  downtimes,
  disabled,
  reduced,
  onPlay,
  onSeek,
  onSpeed,
}: {
  clock: number
  playing: boolean
  speed: string
  downtimes: number[]
  disabled: boolean
  reduced: boolean
  onPlay: (on: boolean) => void
  onSeek: (clock: number) => void
  onSpeed: (speed: string) => void
}) {
  const minutes = SHIFT.length / 60
  return (
    <div role="group" aria-label="Машина времени" className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-xl border bg-card px-4 py-3">
      <Button
        size="sm"
        variant="outline"
        aria-pressed={playing}
        disabled={disabled || reduced}
        title={reduced ? "Недоступно при уменьшении движения — двигайте шкалу" : undefined}
        onClick={() => onPlay(!playing)}
      >
        {playing ? <PauseIcon /> : <PlayIcon />}
        {playing ? "Пауза" : "Пуск"}
      </Button>
      <output aria-label="Момент смены" className="w-12 text-lg font-semibold tabular-nums">{clockLabel(clock)}</output>
      <div className="flex min-w-48 flex-1 flex-col gap-1.5">
        <Slider
          aria-label="Время смены, минут от начала"
          value={[Math.round(clock / 60)]}
          min={0}
          max={minutes}
          step={1}
          disabled={disabled}
          onValueChange={(v) => onSeek((Array.isArray(v) ? v[0] : v) * 60)}
        />
        {/* сколько станков стоит в каждые 5 минут смены: ярче — больше */}
        <div aria-hidden className="flex h-1.5 overflow-hidden rounded-full bg-muted">
          {downtimes.map((v, i) => (
            <span key={i} className="h-full flex-1 bg-destructive" style={{ opacity: 0.08 + 0.92 * v }} />
          ))}
        </div>
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>{clockLabel(0)}</span>
          <span className="flex items-center gap-1.5"><span aria-hidden className="size-2 rounded-full bg-destructive/70" />простои станков</span>
          <span>{clockLabel(SHIFT.length)}</span>
        </div>
      </div>
      <ToggleGroup value={[speed]} onValueChange={(v) => v[0] && onSpeed(v[0])} variant="outline" size="sm" aria-label="Скорость времени" disabled={disabled}>
        {SPEEDS.map((v) => (
          <ToggleGroupItem key={v} value={v} aria-label={`Скорость ×${v}`}>
            ×{v}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  )
}

/** Первый цех тяжёлый (модель 184 тыс. вершин, своя сцена WebGL) — грузим только по кнопке. */
function PlantStageGate() {
  const [open, setOpen] = React.useState(false)
  if (open) return <PlantStage />
  return (
    <div className="grid aspect-video min-w-0 place-items-center rounded-xl bg-[oklch(0.18_0.008_285)] text-white">
      <div className="grid max-w-sm justify-items-center gap-3 px-6 text-center">
        <p className="text-sm text-white/70">Цех из ролика «300 секунд»: модель и библиотека загрузятся по кнопке, чтобы не нагружать страницу.</p>
        <Button variant="secondary" onClick={() => setOpen(true)}>
          <PlayIcon />
          Загрузить 3D-цех
        </Button>
      </div>
    </div>
  )
}

export function Layout3dPage() {
  return (
    <DocPage title="3D-лэйаут" lead="Цех в 3D: облетите его, перемотайте смену, посмотрите простои, перемещения и OEE участков.">
      <DocSection
        title="Цех"
        description="Наведите на станок, погрузчик или человека — подскажем, что это; нажмите — появится карточка. Левая кнопка мыши или один палец — повернуть, правая кнопка или два пальца — сдвинуть, колесо или щипок — приблизить (колесо — когда сцена в фокусе или на весь экран). Нажмите на сцену и летайте клавишами W, A, S, D; Q и E — вниз и вверх, с Shift — быстрее."
      >
        <PlantStageGate />
      </DocSection>

      <DocSection
        title="Системы кузова"
        description="Сварочный цех кузова, детальнее: три линии и участок ячеек. Линии стоят на месте: роботы поворачиваются к кондукторам по обе стороны дорожки и варят узлы, прижимы закрываются на время сварки, оператор меняет готовую деталь. Между линиями ездят AGV с тарой, у постов работают операторы. Мышь — повернуть и сдвинуть, колесо — приблизить, когда сцена в фокусе. Нажмите на сцену и летайте клавишами W, A, S, D; Q и E — вниз и вверх, с Shift — быстрее. На планшете, телевизоре и без видеокарты сцена сама упрощается."
      >
        <BodyShopStage />
      </DocSection>

      <DocSection title="Как устроено" description="three.js без постобработки; модель и библиотека грузятся только на этой странице.">
        <ul className="grid max-w-3xl list-disc gap-2 pl-5 text-sm">
          <li>При открытии цех собирается: луч-сканер расходится от центра и прорисовывает план сеткой, стены и крыши поднимаются из пола, станки волной падают сверху и садятся с отскоком, затем появляются люди. Это те же объекты, что рисуются всегда: двигаются их «скелеты» и одна uniform материала пола. До первого кадра сборки холст скрыт — готовый цех не мелькает.</li>
          <li>«Сюжет: вызов мастера» — сцена сама рассказывает историю: станок мигает жёлтым, камера подлетает; от ближайшего мастера по проходам загорается дорожка (кратчайший путь по графу маршрутов); мастер идёт, камера за спиной, над головой — сколько идти в реальном цехе; станок зеленеет, камера облетает его и возвращается. Любое движение мыши или клавиша возвращают управление.</li>
          <li>При открытии — пролёт по цеху: камера идёт по сплайну через участки и отдаёт управление при первом же движении мыши или клавише. «Экскурсия» облетает участки по очереди с карточкой о каждом.</li>
          <li>Машина времени — шкала смены 08:00–20:00 под сценой. Тяните её — цех перематывается: люди и техника встают туда, где были, колонны горят как в тот момент, OEE пересчитывается; красные отметки на шкале — простои. «Пуск» — время идёт со скоростью ×1, ×10 или ×60. Всё живое — функция момента смены, поэтому перемотка ничего не стоит.</li>
          <li>Пока время идёт, двигаются и станки: роботы варят (вспышка и искры), прессы штампуют, по конвейерам едут коробки, над сборкой ходит мостовой кран. Подвижные детали — отдельные экземпляры: их пересчитывают, только пока время идёт; мигание колонн и сварки от скорости не зависит.</li>
          <li>«Состояние станков» — пятно цвета сигнальной колонны под каждым станком (простой и вызов мастера пульсируют), метки «Простой · 12 мин» над станками, которым нужно внимание, и «река продукции» — сотни светящихся деталей текут по маршрутам склад → сборка → отгрузка. Скорость в каждой точке задаёт ближайший станок: у вставшего детали почти стоят, не обгоняют и держат дистанцию — перед ним сама собирается очередь, и затор краснеет.</li>
          <li>«Цех → диаграмма OEE» — станки снимаются с мест, взлетают по дугам волной и выстраиваются над крышами в объёмную диаграмму: ряд на участок, в ряду от худшего к лучшему, под каждым вырастает столб высотой OEE, поперёк — плоскость цели 85 %. Двигаются те же объекты, что стоят в цехе, поэтому наведение и карточка станка работают и в диаграмме; время идёт — столбы растут и проседают. «Вернуть станки на места» — обратный перелёт.</li>
          <li>«Сутки за 20 секунд» — солнце встаёт на востоке, проходит над цехом и садится на западе: у горизонта свет тёплый и тени длинные (тени перерисовываются каждый кадр только в этом режиме), небо меняет цвет, ночью — луна, светильники и фары погрузчиков. Свет — чистая функция часа (day.ts, с юнит-тестом).</li>
          <li>«Карта перемещений» — цифровая диаграмма спагетти: тепловая карта проходов, где погрузчики, AGV и люди проводят больше времени за смену, и красные кольца там, где плотный поток погрузчиков встречается с потоком людей. Считается один раз по маршрутам, на экране — одна плоскость.</li>
          <li>«OEE участков» — столбик над каждым станком: высота — OEE с начала смены, ниже цели 85 % — красный, в норме — светло-серый, цель — полупрозрачная плоскость; над участком — среднее. Столбики вырастают волной и следуют за шкалой времени. Под сценой — панель «OEE смены»: главное число и отставание от цели, тренд за смену (щелчок — перемотка), разложение на доступность × производительность × качество и участки от худшего; наведение на участок подсвечивает его столбики.</li>
          <li>Цех — одна сетка из карты высот плана (184 тыс. вершин): пол, стены и крыши. Тени статичного цеха считаются один раз при загрузке.</li>
          <li>Станки, стеллажи, поддоны, столы, а на крышах — вытяжки, вентиляторы и кондиционеры: около 200 моделей из двух общих форм (куб и цилиндр) — всего два вызова отрисовки на все. Стоят там же, где на плане; «коробки» карты высот под ними при загрузке сплющиваются в пол, а пятна на текстуре заливаются цветом соседнего пола.</li>
          <li>Погрузчики, люди, AGV, сигнальные колонны и светильники — сотни деталей, но рисуются экземплярами: один вызов отрисовки на вид детали, около 30 на весь кадр.</li>
          <li>Кадр рисуется только когда что-то меняется: камера, перелёт, ночь или движение в цехе. Если всё выключено и камера стоит — видеокарта отдыхает.</li>
          <li>Клик по объекту — луч в экземпляры деталей и в сетку цеха (только на клик, не на каждое движение мыши). У станка — название, операция и сигнал колонны, у оснастки — инвентарный номер; участок — по плану. Подвижные объекты кольцо выделения сопровождает, карточка обновляется, когда они едут или встают. Данные в карточке — демонстрационные.</li>
          <li>Пока сцену не видно (прокрутили ниже или открыта другая вкладка), она не рисуется вовсе.</li>
          <li>Всё тяжёлое — при загрузке: шейдеры, текстуры и тени. Разрешение не меняется ни в полёте, ни в «живом» цехе, поэтому картинка не мерцает.</li>
          <li>Прозрачная часть плана вокруг цеха выкидывается из сетки при загрузке: видеокарте не нужно отбрасывать пиксели в шейдере.</li>
          <li>Без видеокарты (программный WebGL) — меньше пикселей и не чаще 10 кадров в секунду; при «уменьшении движения» — без перелётов и движения в цехе.</li>
        </ul>
        <Rules
          do={[
            "Подгружайте three.js и модель отдельным куском — только там, где есть 3D",
            "Останавливайте отрисовку, когда сцена не меняется или её не видно",
            "Повторяющиеся детали — экземплярами (InstancedMesh), статичные тени — один раз",
          ]}
          dont={[
            "Не перехватывайте прокрутку страницы колесом, пока сцена не в фокусе",
            "Не включайте постобработку (AO, свечение) без выключателя: на слабом ноутбуке её должно быть можно снять, AO — в половинном разрешении",
          ]}
        />
      </DocSection>
    </DocPage>
  )
}
