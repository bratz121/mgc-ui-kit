/*
 * 3D-лэйаут — цех из ролика «300 секунд» со свободной камерой: облететь, рассмотреть, перелететь к участку.
 * Сцена — src/showcase/plant3d (three.js грузится отдельным куском только на этой странице).
 */
import { CompassIcon, MaximizeIcon, MinimizeIcon, MinusIcon, PlusIcon, ScanIcon, SquareIcon, XIcon } from "lucide-react"
import * as React from "react"

import { type Status, StatusBadge } from "@/components/mgc/status-badge"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { DocPage, DocSection, Rules } from "@/showcase/doc"
import { MACHINE_INFO, type MachineType, PLANT_VIEWS } from "@/showcase/plant3d/data"
import type { PlantAuto, PlantScene, PlantSelection } from "@/showcase/plant3d/scene"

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
        ["Загрузка смены", `${70 + ((sel.n * 37) % 28)} %`],
        ["Заказ", `№ 24-${100 + ((sel.n * 173) % 900)}`],
        ["Сигнал", st.note],
      ] as [string, string][],
    }
  }
  if (sel.kind === "worker")
    return {
      title: ROLES[sel.role],
      kicker: sel.area,
      status: sel.moving ? { status: "in_progress", label: "Идёт" } : { status: "waiting", label: "У станка" },
      rows: [["Табельный №", String(1040 + sel.n * 7)], ["Смена", "2 · 15:00–23:00"]] as [string, string][],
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
      <p className="text-xs text-muted-foreground">Экскурсия · {auto.step} из {auto.total}</p>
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
  { dot: "bg-info", label: "Поток продукции" },
]

function PlantStage() {
  const hostRef = React.useRef<HTMLDivElement>(null)
  const sceneRef = React.useRef<PlantScene | null>(null)
  const [status, setStatus] = React.useState<"loading" | "ready" | "error">("loading")
  const [attempt, setAttempt] = React.useState(0)
  const [view, setView] = React.useState(PLANT_VIEWS[0].id)
  const [night, setNight] = React.useState(false)
  const [life, setLife] = React.useState(false)
  const [statusMode, setStatusMode] = React.useState(false)
  const [auto, setAuto] = React.useState<PlantAuto | null>(null)
  const [full, setFull] = React.useState(false)
  const [hint, setHint] = React.useState(false)
  const [selection, setSelection] = React.useState<PlantSelection | null>(null)
  const reduced = useReducedMotion()

  // новая сцена (и после «Повторить») получает текущие переключатели
  const applyState = React.useEffectEvent((s: PlantScene) => {
    s.reducedMotion(reduced)
    // сцена открывается на первом виде — повторная команда оборвала бы вступительный пролёт
    if (view !== PLANT_VIEWS[0].id) s.view(view, true)
    s.night(night, true)
    s.life(life)
    s.status(statusMode)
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
          <Switch id="plant-life" checked={life} onCheckedChange={(on) => { setLife(on); sceneRef.current?.life(on) }} />
          <Label htmlFor="plant-life">Жизнь цеха</Label>
        </div>
        <div className="flex items-center gap-2">
          <Switch id="plant-status" checked={statusMode} onCheckedChange={(on) => { setStatusMode(on); sceneRef.current?.status(on) }} />
          <Label htmlFor="plant-status">Состояние станков</Label>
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
            <div aria-live="polite">{auto && <AutoCard auto={auto} onStop={() => sceneRef.current?.tour(false)} />}</div>
            {statusMode && (
              <ul aria-label="Легенда состояния" className="absolute right-3 bottom-3 grid gap-1 rounded-lg bg-black/70 px-3 py-2 text-xs text-white backdrop-blur-sm">
                {LEGEND.map((l) => (
                  <li key={l.label} className="flex items-center gap-2">
                    <span aria-hidden className={`size-2 rounded-full ${l.dot}`} />
                    {l.label}
                  </li>
                ))}
              </ul>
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
    </div>
  )
}

export function Layout3dPage() {
  return (
    <DocPage title="3D-лэйаут" lead="Цех из ролика «300 секунд» в 3D: облетите его, рассмотрите участки, включите ночь и движение по цеху.">
      <DocSection
        title="Цех"
        description="Наведите на станок, погрузчик или человека — подскажем, что это; нажмите — появится карточка. Левая кнопка мыши или один палец — повернуть, правая кнопка или два пальца — сдвинуть, колесо или щипок — приблизить (колесо — когда сцена в фокусе или на весь экран). Нажмите на сцену и летайте клавишами W, A, S, D; Q и E — вниз и вверх, с Shift — быстрее."
      >
        <PlantStage />
      </DocSection>

      <DocSection title="Как устроено" description="three.js без постобработки; модель и библиотека грузятся только на этой странице.">
        <ul className="grid max-w-3xl list-disc gap-2 pl-5 text-sm">
          <li>При открытии — пролёт по цеху: камера идёт по сплайну через участки и отдаёт управление при первом же движении мыши или клавише. «Экскурсия» облетает участки по очереди с карточкой о каждом.</li>
          <li>«Жизнь цеха» двигает и станки: роботы варят (вспышка и искры), прессы штампуют, по конвейерам едут коробки, над сборкой ходит мостовой кран. Подвижные детали — отдельные экземпляры: их пересчитывают, только пока цех «живой».</li>
          <li>«Состояние станков» — пятно цвета сигнальной колонны под каждым станком (простой и вызов мастера пульсируют), метки «Простой · 12 мин» над станками, которым нужно внимание, и бегущие стрелки потока продукции по проходам: склад → сборка → отгрузка.</li>
          <li>Цех — одна сетка из карты высот плана (184 тыс. вершин): пол, стены и крыши. Тени статичного цеха считаются один раз при загрузке.</li>
          <li>Станки, стеллажи, поддоны, столы, а на крышах — вытяжки, вентиляторы и кондиционеры: около 200 моделей из двух общих форм (куб и цилиндр) — всего два вызова отрисовки на все. Стоят там же, где на плане; «коробки» карты высот под ними при загрузке сплющиваются в пол, а пятна на текстуре заливаются цветом соседнего пола.</li>
          <li>Погрузчики, люди, AGV, сигнальные колонны и светильники — сотни деталей, но рисуются экземплярами: один вызов отрисовки на вид детали, около 30 на весь кадр.</li>
          <li>Кадр рисуется только когда что-то меняется: камера, перелёт, ночь или движение в цехе. Если всё выключено и камера стоит — видеокарта отдыхает.</li>
          <li>Клик по объекту — луч в экземпляры деталей и в сетку цеха (только на клик, не на каждое движение мыши). У станка — название, операция и сигнал колонны, у оснастки — инвентарный номер; участок — по плану. Подвижные объекты кольцо выделения сопровождает, карточка обновляется, когда они едут или встают. Данные в карточке — демонстрационные.</li>
          <li>Пока сцену не видно (прокрутили ниже или открыта другая вкладка), она не рисуется вовсе.</li>
          <li>Всё тяжёлое — при загрузке: шейдеры, текстуры, тени и пробный облёт, по которому подбирается разрешение для полёта под вашу видеокарту. Если в полёте кадр всё же не успевает, картинка становится чуть мягче; камера встала — снова чёткий кадр.</li>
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
            "Не включайте тяжёлую постобработку (AO, свечение) в интерфейсе, который должен открываться на любом ноутбуке",
          ]}
        />
      </DocSection>
    </DocPage>
  )
}
