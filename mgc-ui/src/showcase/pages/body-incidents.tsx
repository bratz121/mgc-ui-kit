/*
 * Монитор событий цеха кузова: те же 3D-цех и модель, что на странице 3D-лэйаута, плюс слой инцидентов
 * (src/showcase/body3d/incidents.ts). Цех живёт в своих цветах, а событие выделяется светом, знаком и движением;
 * события проигрываются по шагам прямо в сцене, итог уходит в ленту смены.
 */
import { MaximizeIcon, MinimizeIcon, PauseIcon, PlayIcon, RotateCcwIcon, SkipForwardIcon } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"
import { type FeedEntry, type IncidentState, stackOrder } from "@/showcase/body3d/incidents"
import type { BodyShop } from "@/showcase/body3d/scene"
import { clock, INCIDENT_LIST, LEVEL_FILL, LEVEL_NAME, LEVEL_SOFT, LEVEL_TEXT, LEVELS, type Level, signSvg } from "@/showcase/body3d/signs"
import { DocPage, DocSection, Rules } from "@/showcase/doc"

const BASE = `${import.meta.env.BASE_URL}3d/body`.replace(/\/{2,}/g, "/")

/** Место события одной строкой: через запятые, без цепочки точек-разделителей. */
const placeText = (place?: string) => place?.split(" · ").join(", ")

/** Знак уровня: форма читается и без цвета. Разметка — общая со сценой (signs.ts), без пользовательских данных. */
function Sign({ level, size = 16, className }: { level: Level; size?: number; className?: string }) {
  return <span className={cn("inline-flex shrink-0", LEVEL_TEXT[level], className)} dangerouslySetInnerHTML={{ __html: signSvg(level, size) }} />
}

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

/**
 * Дорожка этапа: пройденный — приглушённый цвет уровня, текущий заливается по доле этапа.
 * Долю (--step-k) пишет сцена каждый кадр в карточку и шкалу — React здесь не участвует.
 */
function StepTrack({ state, level, className }: { state: "done" | "current" | "next"; level: Level; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("relative block h-1 overflow-hidden rounded-full bg-foreground/12", className)}>
      {state === "done" && <span className={cn("absolute inset-0 opacity-50", LEVEL_FILL[level])} />}
      {state === "current" && <span className={cn("absolute inset-0 origin-left", LEVEL_FILL[level])} style={{ transform: "scaleX(var(--step-k, 0))" }} />}
    </span>
  )
}

const stepState = (i: number, step: number) => (i < step ? "done" : i === step ? "current" : "next")

/** Строка стопки: основное событие (key null) или одновременное с ним. */
type StackItem = { key: string | null; n: number; title: string; place: string; level: Level; status: string; timerLabel: string }

/**
 * Порядок стопки: сверху самое тяжёлое (авария, безопасность, внимание, ТО, норма), при равной тяжести основное — первым.
 * Развёрнуто выбранное событие, а пока пользователь не выбирал — верхнее.
 */
function stackOf(state: IncidentState | null, picked: string | null | undefined) {
  if (!state?.level) return { open: null, rest: [] as StackItem[] }
  const main: StackItem = { key: null, n: 1, title: state.title, place: state.place, level: state.level, status: state.status, timerLabel: state.timerLabel }
  const all = [main, ...state.events.map((e) => ({ ...e, key: e.key as string | null }))]
  const order = stackOrder(all)
  const open = (picked !== undefined && order.find((x) => x.key === picked)) || order[0]
  return { open, rest: order.filter((x) => x !== open) }
}

/** Свёрнутых строк под карточкой — не больше двух, остальное — одной строкой «ещё N». */
const STACK_ROWS = 2

/**
 * Карточка события в углу сцены. Положение, таймеры и строку состояния пишет сцена — без перерисовки React каждый кадр.
 * Когда событий несколько, под развёрнутым — свёрнутые строки с тем же номером, что на метке в цехе.
 */
function IncidentCard({ state, ref, picked, onPick }: { state: IncidentState | null; ref: React.Ref<HTMLDivElement>; picked: string | null | undefined; onPick: (key: string | null) => void }) {
  const { open, rest } = stackOf(state, picked)
  const level = open?.level ?? state?.level ?? "ok"
  const main = open?.key === null
  const many = !!state?.events.length
  const now = state?.steps[state.step]
  const next = state?.steps[state.step + 1]
  const shown = rest.slice(0, STACK_ROWS)
  const more = rest.length - shown.length
  return (
    <div
      ref={ref}
      hidden={!state?.level}
      data-incident-card
      className="relative z-20 w-72 max-w-full data-[placement=overlay]:pointer-events-none data-[placement=overlay]:absolute data-[placement=overlay]:top-0 data-[placement=overlay]:left-0 data-[placement=overlay]:will-change-transform"
      style={{ visibility: "hidden" }}
    >
      {/* выноска от маяка: точка на объекте и линия к карточке */}
      <span data-leader aria-hidden="true" className={cn("pointer-events-none absolute top-0 left-0 h-px origin-left bg-current/80", LEVEL_TEXT[level])}>
        <span className="absolute -top-[3px] -left-[3px] size-[7px] rounded-full bg-current shadow-[0_0_0_2px_var(--background)]" />
      </span>
      <div className="relative overflow-hidden rounded-xl border border-border bg-popover/95 text-popover-foreground shadow-[0_18px_40px_-12px_rgb(0_0_0/0.7),0_2px_8px_rgb(0_0_0/0.35)] backdrop-blur-md">
        <div className={cn("flex items-center gap-2 px-3 py-2 text-xs font-semibold transition-colors duration-300", LEVEL_SOFT[level], LEVEL_TEXT[level])}>
          <Sign level={level} size={14} />
          <span>{open?.status}</span>
          {many && <span className="ml-auto font-medium text-foreground/70 tabular-nums">№ {open?.n}</span>}
        </div>
        <div className="px-3 pt-2.5 pb-3">
          <p className="text-sm leading-snug font-semibold text-balance">{open?.title}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">{placeText(open?.place)}</p>
          <p className="mt-3 flex items-baseline gap-2">
            <span data-timer className="font-mono text-[1.75rem] leading-none font-semibold tracking-tight tabular-nums" />
            <span className="text-xs text-muted-foreground">{open?.timerLabel}</span>
          </p>
          <p data-note className="mt-1.5 min-h-4 text-xs text-muted-foreground" />
          {state && main && (
            <>
              <div className="mt-3 flex gap-1">
                {state.steps.map((s, i) => (
                  <StepTrack key={s.index} state={stepState(i, state.step)} level={level} className="flex-1" />
                ))}
              </div>
              <p className="mt-2 flex items-baseline justify-between gap-3 text-xs">
                <span className="font-medium">{now?.title}</span>
                {next && <span className="truncate text-muted-foreground">далее: {next.title}</span>}
              </p>
            </>
          )}
          {state && !main && <p className="mt-3 truncate text-xs text-muted-foreground">Вызвано событием № 1: {state.title}</p>}
        </div>
        {rest.length > 0 && (
          <ul aria-label="Другие события сейчас" className="pointer-events-auto divide-y divide-border border-t border-border">
            {shown.map((x) => (
              <li key={x.key ?? "main"}>
                <button
                  type="button"
                  onClick={() => onPick(x.key)}
                  aria-label={`Развернуть событие № ${x.n}: ${x.title}, ${LEVEL_NAME[x.level]}`}
                  className="flex min-h-11 w-full items-center gap-2 px-3 py-1.5 text-left text-xs transition-colors duration-150 hover:bg-foreground/[0.06] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring active:bg-foreground/10"
                >
                  <Sign level={x.level} size={13} />
                  <span className={cn("w-3.5 shrink-0 font-semibold tabular-nums", LEVEL_TEXT[x.level])}>{x.n}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium text-foreground">{x.title}</span>
                    <span className="block truncate text-muted-foreground">{x.status}</span>
                  </span>
                  <span data-side-timer={x.key ?? "main"} className="shrink-0 font-mono text-foreground/80 tabular-nums" />
                </button>
              </li>
            ))}
            {more > 0 && <li className="px-3 py-1.5 text-xs text-muted-foreground">ещё {more}, все в «Событиях смены»</li>}
          </ul>
        )}
      </div>
    </div>
  )
}

function IncidentsStage() {
  const panelRef = React.useRef<HTMLDialogElement>(null)
  const fullscreenRef = React.useRef<HTMLButtonElement>(null)
  const hostRef = React.useRef<HTMLDivElement>(null)
  const cardRef = React.useRef<HTMLDivElement>(null)
  const legendRef = React.useRef<HTMLUListElement>(null)
  const timelineRef = React.useRef<HTMLDivElement>(null)
  const sceneRef = React.useRef<BodyShop | null>(null)
  const [status, setStatus] = React.useState<"loading" | "ready" | "error">("loading")
  const [attempt, setAttempt] = React.useState(0)
  const [incident, setIncident] = React.useState<IncidentState | null>(null)
  /** Какое из одновременных событий развёрнуто: undefined — пока не выбирали (развёрнуто самое тяжёлое). */
  const [picked, setPicked] = React.useState<{ id: string; key: string | null } | null>(null)
  const [feed, setFeed] = React.useState<FeedEntry[]>([])
  const [playing, setPlaying] = React.useState(true)
  const [loop, setLoop] = React.useState(true)
  const [tour, setTour] = React.useState(true)
  const [quality, setQuality] = React.useState(true)
  const [reflections, setReflections] = React.useState(false)
  const [canReflect, setCanReflect] = React.useState(false)
  const [full, setFull] = React.useState(false)
  const reduced = useReducedMotion()

  React.useEffect(() => {
    const rail = timelineRef.current?.querySelector("[data-incident-steps]")
    const current = rail?.querySelector('[aria-current="step"]')
    if (!rail || !current) return
    // Держим активный этап в рамке шкалы, не прокручивая страницу.
    const frame = rail.getBoundingClientRect()
    const step = current.getBoundingClientRect()
    if (step.left < frame.left) rail.scrollLeft += step.left - frame.left
    else if (step.right > frame.right) rail.scrollLeft += step.right - frame.right
  }, [incident?.id, incident?.step])

  const applyState = React.useEffectEvent((s: BodyShop) => {
    s.reducedMotion(reduced)
    s.play(playing)
    s.wheelZoom(full || document.activeElement === hostRef.current)
    setQuality(s.highQuality)
    s.reflections(reflections)
    setCanReflect(s.canReflect)
    s.incidents?.loop(loop)
    s.incidents?.tour(tour)
    s.incidents?.attachCard(cardRef.current, legendRef.current, timelineRef.current)
    s.incidents?.play(INCIDENT_LIST[0].id)
  })

  React.useEffect(() => {
    const host = hostRef.current
    if (!host) return
    let alive = true
    let scene: BodyShop | null = null
    setStatus("loading")
    import("@/showcase/body3d/scene")
      .then(({ createBodyShop }) => {
        if (!alive) return
        return createBodyShop({
          host,
          base: BASE,
          onSafe: () => alive && setQuality(false),
          incidents: {
            onState: (s) => alive && setIncident(s),
            onFeed: (e) => alive && setFeed((f) => [e, ...f].slice(0, 8)),
          },
        })
      })
      .then((s) => {
        if (!s) return
        if (!alive) return s.dispose()
        scene = s
        sceneRef.current = s
        applyState(s)
        setStatus("ready")
      })
      .catch(() => alive && setStatus("error"))
    return () => {
      alive = false
      sceneRef.current = null
      scene?.dispose()
    }
  }, [attempt])

  React.useEffect(() => sceneRef.current?.reducedMotion(reduced), [reduced])

  // развёрнутое в карточке событие — сцене: к нему выноска и камера, его таймер в карточке
  const openKey = stackOf(incident, picked && picked.id === incident?.id ? picked.key : undefined).open?.key ?? null
  React.useEffect(() => sceneRef.current?.incidents?.select(openKey), [openKey])

  // Верхний слой браузера обходит изоляцию разделов витрины, не перемонтируя WebGL-сцену.
  const toggleFull = () => {
    const panel = panelRef.current
    if (!panel) return
    panel.close()
    if (full) panel.open = true // снова показываем панель в потоке, без автоматического перевода фокуса
    else panel.showModal()
    setFull(!full)
    fullscreenRef.current?.focus({ preventScroll: true })
  }

  React.useEffect(() => {
    if (!full) return
    const host = hostRef.current
    const overflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    sceneRef.current?.wheelZoom(true)
    return () => {
      document.body.style.overflow = overflow
      sceneRef.current?.wheelZoom(document.activeElement === host)
    }
  }, [full])

  const setPlayback = (on: boolean) => {
    if (on) hostRef.current?.scrollIntoView({ block: "nearest" })
    sceneRef.current?.play(on)
    setPlaying(on)
  }

  const play = (id?: string) => {
    const scene = sceneRef.current
    if (!scene?.incidents) return
    if (id) scene.incidents.play(id)
    else scene.incidents.next()
    setPlayback(true)
  }
  const replay = (id: string) => {
    const scene = sceneRef.current
    if (!scene?.incidents) return
    scene.incidents.replay(id)
    setPlayback(true)
  }
  const showView = (id: string) => {
    const scene = sceneRef.current
    if (!scene) return
    setTour(false)
    scene.incidents?.tour(false)
    scene.view(id)
    hostRef.current?.scrollIntoView({ block: "nearest" })
  }
  const ready = status === "ready"

  return (
    // консоль цеха — всегда в тёмной теме: статусные цвета светятся на тёмном, как в эскизах
    <dialog
      ref={panelRef}
      open
      role={full ? undefined : "presentation"}
      aria-label={full ? "Монитор событий цеха — на весь экран" : undefined}
      onCancel={(event) => {
        event.preventDefault()
        if (full) toggleFull()
      }}
      className={cn(
        "dark m-0 grid w-full min-w-0 max-w-none gap-4 rounded-2xl bg-background p-3 text-foreground lg:grid-cols-[minmax(0,1fr)_19rem]",
        full
          ? "fixed inset-0 h-dvh max-h-none max-lg:flex max-lg:flex-col max-lg:[&>*]:shrink-0 content-start overflow-y-auto overscroll-contain rounded-none lg:grid-cols-[minmax(0,1fr)_21rem] lg:grid-rows-[minmax(0,1fr)]"
          : "static"
      )}
    >
      <div className="flex min-h-0 min-w-0 flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg border border-border bg-card py-1 pr-3 pl-1">
          <Button
            size="sm"
            variant={playing ? "ghost" : "default"}
            disabled={!ready}
            className="min-w-[5.5rem] justify-start"
            onClick={() => setPlayback(!playing)}
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
            {playing ? "Пауза" : "Пуск"}
          </Button>
          <span aria-hidden="true" className="h-5 w-px bg-border" />
          <div className="flex items-center gap-2">
            <Switch
              id="incident-loop"
              checked={loop}
              onCheckedChange={(on) => {
                setLoop(on)
                sceneRef.current?.incidents?.loop(on)
              }}
            />
            <Label htmlFor="incident-loop">По кругу</Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch
              id="incident-tour"
              checked={tour}
              onCheckedChange={(on) => {
                setTour(on)
                sceneRef.current?.incidents?.tour(on)
              }}
            />
            <Label htmlFor="incident-tour">Камера к событию</Label>
          </div>
          <span aria-hidden="true" className="h-5 w-px bg-border" />
          <div className="flex items-center gap-2">
            <Switch
              id="incident-quality"
              checked={quality}
              onCheckedChange={(on) => {
                setQuality(on)
                sceneRef.current?.quality(on)
              }}
            />
            <Label htmlFor="incident-quality">Высокое качество</Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch
              id="incident-reflections"
              checked={reflections}
              disabled={!ready || !canReflect}
              onCheckedChange={(on) => {
                setReflections(on)
                sceneRef.current?.reflections(on)
              }}
            />
            <Label htmlFor="incident-reflections">Отражения пола</Label>
          </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span id="incident-views" className="text-xs text-muted-foreground">
            Ракурс
          </span>
          <ButtonGroup aria-labelledby="incident-views">
            <Button size="sm" variant="outline" disabled={!ready} onClick={() => showView("overview")}>Общий вид</Button>
            <Button size="sm" variant="outline" disabled={!ready} onClick={() => showView("weld-cell")}>Сварочная ячейка</Button>
            <Button size="sm" variant="outline" disabled={!ready} onClick={() => showView("line3-robots")}>Роботы линии 3</Button>
          </ButtonGroup>
          <Button ref={fullscreenRef} size="sm" variant="ghost" className="ml-auto" onClick={toggleFull}>
            {full ? <MinimizeIcon /> : <MaximizeIcon />}
            {full ? "Свернуть" : "На весь экран"}
          </Button>
        </div>
        <div className={cn("relative flex min-w-0 flex-col gap-3", full && "lg:min-h-0 lg:flex-1 lg:overflow-y-auto")}>
          <div
            ref={hostRef}
            role="group"
            aria-roledescription="3D-сцена"
            aria-label="Цех «Системы кузова» в 3D с проигрываемыми событиями: поломка, безопасность, брак, нехватка, затор, плановое ТО, каскад"
            tabIndex={0}
            onFocus={(e) => e.target === e.currentTarget && sceneRef.current?.wheelZoom(true)}
            onBlur={(e) => e.target === e.currentTarget && sceneRef.current?.wheelZoom(full)}
            data-status={status}
            className={cn(
              "relative aspect-video min-w-0 overflow-hidden rounded-xl bg-[oklch(0.2_0.006_260)] select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              full && "min-h-[40dvh] lg:aspect-auto lg:h-full lg:min-h-0 lg:shrink-0"
            )}
          >
            {/* легенда уровней — форма знака и подпись */}
            <ul ref={legendRef} className="pointer-events-none absolute top-3 right-3 left-3 z-10 hidden w-fit max-w-[calc(100%_-_1.5rem)] flex-wrap gap-x-3 gap-y-1 rounded-lg border border-border bg-background/75 px-2.5 py-1.5 text-xs text-foreground/85 backdrop-blur-md sm:flex" aria-label="Уровни событий">
              {LEVELS.map((l) => (
                <li key={l} className="flex items-center gap-1.5">
                  <Sign level={l} size={13} />
                  {LEVEL_NAME[l]}
                </li>
              ))}
            </ul>
            {/* ход сценария */}
            <div ref={timelineRef} data-incident-timeline hidden={!incident} className="pointer-events-none absolute inset-x-3 bottom-3 z-10 rounded-xl border border-border bg-background/85 px-2 pt-2 pb-1 shadow-[0_12px_32px_-10px_rgb(0_0_0/0.6)] backdrop-blur-md">
              {incident && (
                <>
                  <p className="flex min-w-0 items-center gap-2 px-1.5 text-xs">
                    <Sign level={incident.level ?? "ok"} size={13} />
                    <span className="shrink-0 font-semibold">{incident.title}</span>
                    <span className="truncate text-muted-foreground">{placeText(incident.place)}</span>
                  </p>
                  <ol data-incident-steps aria-label="Шкала события" className="pointer-events-auto mt-1 flex gap-1 overflow-x-auto overscroll-x-contain">
                    {incident.steps.map((s, i) => {
                      const st = stepState(i, incident.step)
                      return (
                        <li key={s.index} className="min-w-[6.5rem] flex-1">
                          <button
                            type="button"
                            aria-current={st === "current" ? "step" : undefined}
                            onClick={() => sceneRef.current?.seekIncidentStep(incident.id, s.index)}
                            className="flex min-h-11 w-full flex-col justify-center gap-1.5 rounded-md px-1.5 py-1 text-left text-[11px] leading-tight transition-colors duration-150 hover:bg-foreground/[0.06] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring active:bg-foreground/10"
                          >
                            <StepTrack state={st} level={incident.level ?? "ok"} />
                            <span className="flex min-w-0 items-baseline gap-1.5">
                              <span className={cn("font-mono tabular-nums", st === "current" ? LEVEL_TEXT[incident.level ?? "ok"] : "text-muted-foreground")}>{clock(s.at)}</span>
                              <span className={cn("truncate", st === "current" ? "font-semibold text-foreground" : st === "done" ? "text-foreground/80" : "text-muted-foreground")}>{s.title}</span>
                            </span>
                          </button>
                        </li>
                      )
                    })}
                  </ol>
                </>
              )}
            </div>
            {status === "loading" && (
              <div role="status" className="absolute inset-0 grid place-items-center text-sm text-white/70">
                Строим цех…
              </div>
            )}
            {status === "error" && (
              <div role="alert" className="absolute inset-0 grid place-items-center gap-3 text-sm text-white/80">
                <div className="grid justify-items-center gap-3">
                  Не удалось показать 3D-сцену
                  <Button size="sm" variant="secondary" onClick={() => setAttempt((a) => a + 1)}>
                    Повторить
                  </Button>
                </div>
              </div>
            )}
          </div>
          <IncidentCard ref={cardRef} state={incident} picked={picked && picked.id === incident?.id ? picked.key : undefined} onPick={(key) => incident && setPicked({ id: incident.id, key })} />
        </div>
      </div>

      <aside className={cn("flex min-w-0 flex-col gap-3", full && "lg:min-h-0")}>
        <section aria-labelledby="incident-feed" className="flex min-h-0 flex-col overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex items-baseline justify-between gap-2 px-3 pt-2.5 pb-2">
            <h3 id="incident-feed" className="text-sm font-semibold">
              События смены
            </h3>
            {feed.length > 0 && <span className="text-xs text-muted-foreground tabular-nums">завершено: {feed.length}</span>}
          </div>
          <ul className={cn("divide-y divide-border border-t border-border", full && "lg:overflow-y-auto")} aria-live="polite">
            {incident && (
              <li className={cn("flex gap-2.5 px-3 py-2.5 transition-colors duration-300", LEVEL_SOFT[incident.level ?? "ok"])}>
                <Sign level={incident.level ?? "ok"} size={16} className="mt-0.5" />
                <div className="min-w-0 flex-1">
                  <p className="flex items-baseline justify-between gap-2 text-sm font-medium">
                    {incident.title}
                    <span className={cn("flex shrink-0 items-center gap-1.5 text-xs", LEVEL_TEXT[incident.level ?? "ok"])}>
                      <span aria-hidden="true" className="relative flex size-1.5">
                        {playing && <span className="absolute inset-0 rounded-full bg-current opacity-70 motion-safe:animate-ping" />}
                        <span className="relative size-1.5 rounded-full bg-current" />
                      </span>
                      {playing ? (incident.replay ? "повтор" : "сейчас") : "пауза"}
                    </span>
                  </p>
                  <p className="truncate text-xs text-foreground/70">{placeText(incident.place)}</p>
                  <p className={cn("text-xs font-medium", LEVEL_TEXT[incident.level ?? "ok"])}>{incident.status}</p>
                </div>
              </li>
            )}
            {feed.map((e) => (
              <li key={e.key} className="group flex gap-2.5 px-3 py-2.5">
                <Sign level={e.level} size={16} className="mt-0.5" />
                <div className="min-w-0 flex-1">
                  <p className="flex items-baseline justify-between gap-2 text-sm font-medium">
                    {e.title}
                    <span className="font-mono text-xs font-normal text-muted-foreground tabular-nums">{e.time}</span>
                  </p>
                  <p className="truncate text-xs text-muted-foreground">{placeText(e.place)}</p>
                  <p className="text-xs text-foreground/80">Итог: {e.summary}</p>
                </div>
                <Button
                  type="button"
                  size="icon-sm"
                  variant="ghost"
                  className="self-center text-muted-foreground opacity-70 transition-opacity duration-150 group-hover:opacity-100 focus-visible:opacity-100"
                  disabled={!ready}
                  aria-label={`Повторить «${e.title}»`}
                  title="Повторить событие"
                  onClick={() => replay(e.id)}
                >
                  <RotateCcwIcon />
                </Button>
              </li>
            ))}
            {!incident && !feed.length && (
              <li className="px-3 py-6 text-center text-xs text-pretty text-muted-foreground">
                {ready ? "Пока тихо. Запустите сценарий: он проиграется в цехе, а итог появится здесь." : "Цех загружается…"}
              </li>
            )}
          </ul>
        </section>

        <section aria-labelledby="incident-play" className={cn("flex flex-col rounded-xl border border-border bg-card", full && "-order-1 shrink-0")}>
          <div className="flex items-center justify-between gap-2 py-1.5 pr-1.5 pl-3">
            <h3 id="incident-play" className="text-sm font-semibold">
              Проиграть сценарий
            </h3>
            <Button size="xs" variant="ghost" disabled={!ready} onClick={() => play()}>
              <SkipForwardIcon />
              Следующий
            </Button>
          </div>
          <ul className="grid grid-cols-2 gap-0.5 border-t border-border p-1 lg:grid-cols-1">
            {INCIDENT_LIST.map((s, i) => {
              const active = incident?.id === s.id
              return (
                <li key={s.id}>
                  <Button
                    size="sm"
                    variant="ghost"
                    disabled={!ready}
                    aria-label={`${i + 1}. ${s.title}`}
                    aria-current={active ? "true" : undefined}
                    className={cn("w-full justify-start gap-2.5 px-2 font-normal", active && "bg-selected font-medium hover:bg-selected")}
                    onClick={() => play(s.id)}
                  >
                    <Sign level={s.level} size={14} />
                    <span className="w-3 text-xs text-muted-foreground tabular-nums">{i + 1}</span>
                    <span className="truncate">{s.title}</span>
                    <span className="ml-auto hidden text-xs text-muted-foreground lg:inline">{LEVEL_NAME[s.level]}</span>
                  </Button>
                </li>
              )
            })}
          </ul>
        </section>
      </aside>
    </dialog>
  )
}

export function BodyIncidentsPage() {
  return (
    <DocPage
      title="Монитор событий цеха"
      lead="Цех кузова в 3D, где события проигрываются прямо в сцене: поломка робота, нарушение безопасности, брак, нехватка комплектующих, затор AGV, плановое ТО и каскад из нескольких событий сразу. Цех работает в своих цветах, а там, где что-то не так, загораются маяк, контур и знак события."
    >
      <DocSection
        title="Цех и события"
        description="Выберите сценарий справа или нажмите этап на шкале, чтобы перейти к нему. «Камера к событию» подводит к месту и возвращается в общий вид. Мышь поворачивает и сдвигает камеру, колесо приближает сцену в фокусе, клавиши W, A, S, D двигают камеру."
      >
        <IncidentsStage />
      </DocSection>

      <DocSection title="Язык событий" description="По мотивам ISA-101: серьёзность видна сразу по трём признакам — цвету, форме знака и тексту.">
        <ul className="grid max-w-3xl gap-2 text-sm">
          <li className="flex gap-2.5">
            <Sign level="crit" className="mt-0.5" />
            <span>
              <b>Авария</b> — поломка робота, затор AGV: маяк с вращающимся лучом, волна по полу, цех приглушается, объект в контуре.
            </span>
          </li>
          <li className="flex gap-2.5">
            <Sign level="safety" className="mt-0.5" />
            <span>
              <b>Безопасность</b> — человек в клетке, пересечена световая завеса: вспышка завесы, красный купол над клеткой, аварийный стоп.
            </span>
          </li>
          <li className="flex gap-2.5">
            <Sign level="warn" className="mt-0.5" />
            <span>
              <b>Внимание</b> — брак (НОК), нехватка комплектующих, ремонт: маяк без луча, жёлтый контур, маршрут пунктиром.
            </span>
          </li>
          <li className="flex gap-2.5">
            <Sign level="pm" className="mt-0.5" />
            <span>
              <b>Плановое ТО</b> — остановка по графику: синий маяк и пунктирный контур, без луча и волны, цех не приглушается.
            </span>
          </li>
          <li className="flex gap-2.5">
            <Sign level="ok" className="mt-0.5" />
            <span>
              <b>Норма</b> — восстановлено: зелёный маяк, контур гаснет, карточка уходит в ленту с итогом.
            </span>
          </li>
          <li className="flex gap-2.5">
            <span aria-hidden="true" className="mt-0.5 flex size-4 shrink-0 items-center justify-center">
              <span className="size-3.5 rounded-full border-2 border-success" />
            </span>
            <span>
              <b>Статус робота</b> — кольцо на полу под основанием: зелёное — работает, красное с пульсом — простой. Робот в простое стоит: по графику цеха или пока его остановило событие.
            </span>
          </li>
          <li className="flex gap-2.5">
            <span aria-hidden="true" className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border border-destructive/50 bg-destructive-soft text-[10px] font-semibold text-destructive">
              2
            </span>
            <span>
              <b>Несколько событий сразу</b> — у каждого номер: на метке в цехе и в строке карточки. Развёрнуто самое тяжёлое, остальные свёрнуты под ним; нажмите строку, чтобы развернуть её, — выноска и камера перейдут к этому событию. Больше трёх — строка «ещё N», всё остальное в «Событиях смены».
            </span>
          </li>
        </ul>
        <Rules
          do={[
            "Цех остаётся цветным, а событие выделяется светом: маяк, контур, волна и знак уровня.",
            "Знак уровня — разной формы: ромб, восьмиугольник, треугольник, круг, квадрат; читается и без цвета.",
            "Волна по полу — один раз, когда событие появилось; постоянно мигает только луч аварии.",
            "Несколько событий — одна карточка стопкой: сверху самое тяжёлое, у каждого номер как на метке в цехе.",
          ]}
          dont={[
            "Не заливать робота цветом статуса: статус — только кольцо под основанием, а оранжевый корпус остаётся.",
            "Не вешать кружки на всё оборудование сразу — внимание теряется.",
            "Не открывать по карточке на каждое событие и не тянуть выноски ко всем: выноска одна — к развёрнутому.",
            "Не показывать плановое ТО как аварию: синий, без луча и волны.",
          ]}
        />
      </DocSection>

      <DocSection title="Как устроено" description="three.js; модель, библиотека и сценарии грузятся только на этой странице.">
        <ul className="grid max-w-3xl list-disc gap-2 pl-5 text-sm">
          <li>Сценарий — данные: шаги со временем «как в цехе» (предвестник → инцидент → реакция людей → восстановление) и функция шага. Каждый кадр шаг заново объявляет, что видно; всё необъявленное прячется, поэтому остановка или переключение сценария ничего не оставляют в сцене.</li>
          <li>Роботы в сценарии замирают, дёргаются или делают пробный цикл без сварки; ремонтник, наладчик и тележки AGV — те же экземпляры, что и остальные люди и тележки цеха (заранее созданы и спрятаны).</li>
          <li>Маяк, луч, волна, контур клетки, купол, завеса, пунктир пути — около десяти простых сеток со своим свечением, без света и теней.</li>
          <li>Контур сквозь ограждения и приглушение цеха — только с «Высоким качеством»; на слабых машинах маяки, лучи, подписи и карточка остаются.</li>
          <li>Карточка события и подписи — HTML поверх сцены: положение, таймер и строку состояния каждый кадр пишет сцена, React перерисовывает карточку только при смене шага.</li>
          <li>Одновременные события сценарий объявляет так же, каждый кадр: <code>c.event(ключ, …)</code> — номер, место, уровень, с какой минуты идёт таймер. Номер держится, пока событие открыто; порядок стопки — <code>stackOrder</code>, тяжесть по LEVELS.</li>
        </ul>
      </DocSection>
    </DocPage>
  )
}
