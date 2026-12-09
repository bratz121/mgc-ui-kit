/*
 * Монитор событий цеха кузова: те же 3D-цех и модель, что на странице 3D-лэйаута, плюс слой инцидентов
 * (src/showcase/body3d/incidents.ts). Цех живёт в своих цветах, а событие выделяется светом, знаком и движением;
 * события проигрываются по шагам прямо в сцене, итог уходит в ленту смены.
 */
import { MaximizeIcon, MinimizeIcon, PauseIcon, PlayIcon, RotateCcwIcon, SkipForwardIcon } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"
import type { FeedEntry, IncidentState } from "@/showcase/body3d/incidents"
import type { BodyShop } from "@/showcase/body3d/scene"
import { clock, INCIDENT_LIST, LEVEL_NAME, LEVEL_TEXT, LEVELS, type Level, signSvg } from "@/showcase/body3d/signs"
import { DocPage, DocSection, Rules } from "@/showcase/doc"

const BASE = `${import.meta.env.BASE_URL}3d/body`.replace(/\/{2,}/g, "/")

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

/** Карточка события у маяка. Положение, таймер и строку состояния пишет сцена — без перерисовки React каждый кадр. */
function IncidentCard({ state, ref }: { state: IncidentState | null; ref: React.Ref<HTMLDivElement> }) {
  return (
    <div
      ref={ref}
      hidden={!state?.level}
      data-incident-card
      className="relative z-20 w-64 max-w-full data-[placement=overlay]:pointer-events-none data-[placement=overlay]:absolute data-[placement=overlay]:top-0 data-[placement=overlay]:left-0 data-[placement=overlay]:will-change-transform"
      style={{ visibility: "hidden" }}
    >
      <span data-leader aria-hidden="true" className={cn("pointer-events-none absolute top-0 left-0 h-px origin-left bg-current opacity-70", state && LEVEL_TEXT[state.level ?? "ok"])} />
      <div className="relative rounded-lg border border-border bg-popover/95 p-3 text-popover-foreground shadow-[0_12px_32px_rgb(0_0_0/0.55)] backdrop-blur-sm">
        {state?.level && (
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wide uppercase">
            <Sign level={state.level} size={14} />
            <span className={LEVEL_TEXT[state.level]}>{state.status}</span>
          </div>
        )}
        <p className="mt-1.5 text-sm font-semibold">{state?.title}</p>
        <p className="text-xs text-muted-foreground">{state?.place}</p>
        <p className="mt-2 flex items-baseline gap-2">
          <span data-timer className="font-mono text-2xl font-semibold tabular-nums" />
          <span className="text-xs text-muted-foreground">{state?.timerLabel}</span>
        </p>
        <p data-note className="mt-1 text-xs text-muted-foreground" />
        {state && (
          <ol className="mt-2.5 grid gap-1 border-t border-border pt-2.5 text-xs">
            {state.steps.map((s, i) => (
              <li key={s.title} className={cn("flex items-center gap-2", i > state.step && "text-muted-foreground", i === state.step && "font-semibold")}>
                <span className={cn("size-1.5 rounded-full", i < state.step ? "bg-muted-foreground" : i === state.step ? "bg-current" : "border border-muted-foreground")} />
                {s.title}
              </li>
            ))}
          </ol>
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
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Button
            size="sm"
            variant="outline"
            disabled={!ready}
            onClick={() => setPlayback(!playing)}
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
            {playing ? "Пауза" : "Пуск"}
          </Button>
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
          <Button ref={fullscreenRef} size="sm" variant="ghost" className="ml-auto" onClick={toggleFull}>
            {full ? <MinimizeIcon /> : <MaximizeIcon />}
            {full ? "Свернуть" : "На весь экран"}
          </Button>
        </div>

        <div className={cn("relative flex min-w-0 flex-col gap-3", full && "lg:min-h-0 lg:flex-1 lg:overflow-y-auto")}>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Ракурс цеха">
            <Button size="sm" variant="outline" disabled={!ready} onClick={() => showView("overview")}>Общий вид</Button>
            <Button size="sm" variant="outline" disabled={!ready} onClick={() => showView("weld-cell")}>Сварочная ячейка</Button>
            <Button size="sm" variant="outline" disabled={!ready} onClick={() => showView("line3-rail")}>Каретка линии 3</Button>
          </div>
          <div
            ref={hostRef}
            role="group"
            aria-roledescription="3D-сцена"
            aria-label="Цех «Системы кузова» в 3D с проигрываемыми событиями: поломка, безопасность, брак, нехватка, затор, плановое ТО"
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
            <ul ref={legendRef} className="pointer-events-none absolute top-3 right-3 left-3 z-10 hidden w-fit max-w-[calc(100%_-_1.5rem)] flex-wrap gap-x-3 gap-y-1 rounded-md bg-background/70 px-2.5 py-1.5 text-xs backdrop-blur-sm sm:flex" aria-label="Уровни событий">
              {LEVELS.map((l) => (
                <li key={l} className="flex items-center gap-1.5">
                  <Sign level={l} size={13} />
                  {LEVEL_NAME[l]}
                </li>
              ))}
            </ul>
            {/* ход сценария */}
            <div ref={timelineRef} data-incident-timeline hidden={!incident} className="pointer-events-none absolute inset-x-3 bottom-3 z-10 rounded-lg bg-background/90 px-3 py-2 backdrop-blur-sm">
              {incident && (
                <>
                  <p className="flex items-center gap-2 text-xs font-medium">
                    <Sign level={incident.level ?? "ok"} size={13} />
                    {incident.title} · {incident.place}
                  </p>
                  <ol data-incident-steps aria-label="Шкала события" className="pointer-events-auto mt-1 flex gap-1 overflow-x-auto overscroll-x-contain">
                    {incident.steps.map((s, i) => (
                      <li key={s.index} className="min-w-[6.25rem] flex-1">
                        <button
                          type="button"
                          aria-current={i === incident.step ? "step" : undefined}
                          onClick={() => sceneRef.current?.seekIncidentStep(incident.id, s.index)}
                          className={cn(
                            "flex min-h-11 w-full flex-col justify-center rounded-b-sm border-t-2 px-1.5 py-0.5 text-left text-[11px] leading-tight hover:bg-accent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
                            i < incident.step ? "border-muted-foreground" : i === incident.step ? cn("border-current bg-selected font-semibold", LEVEL_TEXT[incident.level ?? "ok"]) : "border-border",
                          )}
                        >
                          <span className="font-mono tabular-nums">{clock(s.at)}</span>
                          <span className="text-foreground">{s.title}</span>
                        </button>
                      </li>
                    ))}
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
          <IncidentCard ref={cardRef} state={incident} />
        </div>
      </div>

      <aside className={cn("flex min-w-0 flex-col gap-4", full && "lg:min-h-0")}>
        <section aria-labelledby="incident-feed" className="flex min-h-0 flex-col gap-2">
          <h3 id="incident-feed" className="text-sm font-semibold">
            События смены
          </h3>
          <ul className={cn("grid gap-1.5", full && "lg:overflow-y-auto")} aria-live="polite">
            {incident && (
              <li className="flex gap-2.5 rounded-lg border border-border bg-selected p-2.5">
                <Sign level={incident.level ?? "ok"} size={16} className="mt-0.5" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{incident.title}</p>
                  <p className="truncate text-xs text-muted-foreground">{incident.place}</p>
                  <p className={cn("text-xs", LEVEL_TEXT[incident.level ?? "ok"])}>{incident.status} · {playing ? incident.replay ? "повтор" : "идёт сейчас" : "пауза"}</p>
                </div>
              </li>
            )}
            {feed.map((e) => (
              <li key={e.key} className="flex gap-2.5 rounded-lg border border-border p-2.5">
                <Sign level="ok" size={16} className="mt-0.5" />
                <div className="min-w-0 flex-1">
                  <p className="flex items-baseline justify-between gap-2 text-sm font-medium">
                    {e.title}
                    <span className="font-mono text-xs font-normal text-muted-foreground tabular-nums">{e.time}</span>
                  </p>
                  <p className="truncate text-xs text-muted-foreground">{e.place}</p>
                  <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Sign level={e.level} size={11} />
                    Итог: {e.summary}
                  </p>
                </div>
                <Button
                  type="button"
                  size="icon-sm"
                  variant="ghost"
                  className="self-center text-muted-foreground"
                  disabled={!ready}
                  aria-label={`Повторить «${e.title}»`}
                  title="Повторить событие"
                  onClick={() => replay(e.id)}
                >
                  <RotateCcwIcon />
                </Button>
              </li>
            ))}
            {!incident && !feed.length && <li className="rounded-lg border border-dashed border-border p-3 text-xs text-muted-foreground">{ready ? "Пока тихо. Запустите сценарий ниже." : "Цех загружается…"}</li>}
          </ul>
        </section>

        <section aria-labelledby="incident-play" className={cn("flex flex-col gap-2", full && "-order-1 shrink-0")}>
          <div className="flex items-center justify-between gap-2">
            <h3 id="incident-play" className="text-sm font-semibold">
              Проиграть сценарий
            </h3>
            <Button size="xs" variant="ghost" disabled={!ready} onClick={() => play()}>
              <SkipForwardIcon />
              Следующий
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {INCIDENT_LIST.map((s, i) => (
              <Button key={s.id} size="sm" variant={incident?.id === s.id ? "secondary" : "outline"} disabled={!ready} className="justify-start" onClick={() => play(s.id)}>
                <Sign level={s.level} size={14} />
                <span className="truncate">
                  {i + 1}. {s.title}
                </span>
              </Button>
            ))}
          </div>
        </section>
      </aside>
    </dialog>
  )
}

export function BodyIncidentsPage() {
  return (
    <DocPage
      title="Монитор событий цеха"
      lead="Цех кузова в 3D, где события проигрываются прямо в сцене: поломка робота, нарушение безопасности, брак, нехватка комплектующих, затор AGV и плановое ТО. Цех работает в своих цветах, а там, где что-то не так, загораются маяк, контур и знак события."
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
        </ul>
        <Rules
          do={[
            "Цех остаётся цветным, а событие выделяется светом: маяк, контур, волна и знак уровня.",
            "Знак уровня — разной формы: ромб, восьмиугольник, треугольник, круг, квадрат; читается и без цвета.",
            "Волна по полу — один раз, когда событие появилось; постоянно мигает только луч аварии.",
          ]}
          dont={[
            "Не красить норму зелёным везде: зелёный — только итог восстановления, на несколько секунд.",
            "Не вешать кружки на всё оборудование сразу — внимание теряется.",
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
        </ul>
      </DocSection>
    </DocPage>
  )
}
