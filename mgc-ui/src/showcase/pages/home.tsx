import * as React from "react"
import { ArrowRightIcon, FactoryIcon, PlayIcon, RotateCcwIcon } from "lucide-react"

import { BrandSlash } from "@/components/brand/slash"
import { CopyButton } from "@/components/mgc/copy-button"
import { AlarmQueue, type DispatchAlarm } from "@/components/mgc/dispatch-monitoring"
import { OkNok, type OkNokValue } from "@/components/mgc/ok-nok"
import { StatCard } from "@/components/mgc/stat-card"
import { StateTimeline, type StateRow, type TimelineState } from "@/components/mgc/state-timeline"
import { StatusBadge } from "@/components/mgc/status-badge"
import { useModule } from "@/components/platform/module-context"
import { PLATFORM_MODULES, type PlatformModuleKey } from "@/components/platform/modules"
import { ModuleTile } from "@/components/platform/platform-sidebar"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { cn } from "@/lib/utils"
import { DocSection, Example } from "@/showcase/doc"
import { kitStats } from "@/showcase/kit-components"
import type { ShowcasePage } from "@/showcase/registry"

const format = (n: number) => n.toLocaleString("ru-RU")

/* ── Цифры кита — src/showcase/kit-components.ts (из точек входа пакетов при сборке) ── */

/** Системы платформы: «Производственный контур» и его модули, без самого UI-кита. */
const MODULE_KEYS = (Object.keys(PLATFORM_MODULES) as PlatformModuleKey[]).filter((key) => key !== "uiKit")

/* ── Данные живого экрана ── */

const at = (time: string) => `2026-12-01T${time}:00`
const STATES: Record<string, TimelineState> = {
  work: { label: "Работа", tone: "success" },
  stop: { label: "Авария", tone: "critical" },
  setup: { label: "Наладка", color: "var(--chart-1)" },
  parts: { label: "Нет комплектующих", color: "var(--chart-3)" },
}
const ROWS: StateRow[] = [
  {
    id: "line-1",
    label: "Линия сборки №1",
    segments: [
      { id: "1", state: "work", start: at("08:00"), end: at("09:40") },
      { id: "2", state: "setup", start: at("09:40"), end: at("10:05"), description: "Переналадка на ГМ-41" },
      { id: "3", state: "work", start: at("10:05"), end: at("12:10") },
      { id: "4", state: "stop", start: at("12:10"), end: at("12:24"), description: "Течь гидравлики, пресс ПР-114" },
      { id: "5", state: "work", start: at("12:24"), end: at("14:42") },
    ],
  },
  {
    id: "line-2",
    label: "Линия окраски",
    segments: [
      { id: "1", state: "work", start: at("08:00"), end: at("11:15") },
      { id: "2", state: "parts", start: at("11:15"), end: at("11:50"), description: "Ждём грунт со склада" },
      { id: "3", state: "work", start: at("11:50"), end: at("14:42") },
    ],
  },
]

const START = Date.UTC(2026, 11, 1, 11, 42)
const MINUTE = 60_000
const ALARMS: DispatchAlarm[] = [
  { id: "press", title: "Давление гидросистемы выше нормы", source: "Пресс ПР-114", at: START - 3 * MINUTE, priority: "critical", state: "new" },
  { id: "robot", title: "Рост времени цикла", source: "Робот РС-07", at: START - 9 * MINUTE, priority: "warning", state: "new" },
  { id: "dryer", title: "Сушка вышла на режим", source: "Камера ПК-052", at: START - 31 * MINUTE, priority: "info", state: "resolved" },
]

const CHECKS = [
  { id: "torque", title: "Момент затяжки болтов" },
  { id: "seal", title: "Герметичность соединения" },
  { id: "label", title: "Маркировка изделия" },
]

/* ── Части страницы ── */

/** Подпись плитки: что это и где документация компонента. */
function Tile({ title, component, go, pages, className, children }: {
  title: string
  component: string
  go: (id: string) => void
  pages: ShowcasePage[]
  className?: string
  children: React.ReactNode
}) {
  const target = pages.find((page) => page.keywords?.includes(component))?.id ?? "component-catalog"
  return (
    <figure className={cn("flex min-w-0 flex-col gap-2", className)}>
      <figcaption className="flex min-w-0 items-center justify-between gap-2">
        <span className="truncate text-sm font-medium">{title}</span>
        <button
          type="button"
          onClick={() => go(target)}
          aria-label={`Документация компонента ${component}`}
          className="shrink-0 rounded-md border px-1.5 py-0.5 font-mono text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {`<${component} />`}
        </button>
      </figcaption>
      {children}
    </figure>
  )
}

function Hero({ go }: { go: (id: string) => void }) {
  const stats = kitStats()
  const install = `npm i ${new URL(`${import.meta.env.BASE_URL}download/mgc-ui-${__KIT_VERSION__}.tgz`, window.location.href).href}`
  const numbers: [string, string, string][] = [
    [format(stats.components), "компонентов", "самостоятельных, без составных частей"],
    [format(stats.exports), "экспортов", "вместе с частями: CardHeader, TabsTrigger…"],
    ["3", "фреймворка", `React · Vue 3: ${format(stats.vue3)} · Vue 2: ${format(stats.vue2)}`],
    [format(MODULE_KEYS.length), "модулей платформы", "один кит на все системы"],
    ["2", "темы", "светлая и тёмная, для ночной смены"],
  ]
  return (
    <section
      aria-labelledby="home-title"
      style={{
        "--hero-light": `url(${import.meta.env.BASE_URL}images/hero-bg-light.jpg)`,
        "--hero-dark": `url(${import.meta.env.BASE_URL}images/hero-bg-dark.jpg)`,
      } as React.CSSProperties}
      className="dark relative overflow-hidden rounded-2xl border border-sidebar-border bg-sidebar bg-(image:--hero-light) bg-cover bg-right bg-no-repeat text-foreground [:root.dark_&]:bg-(image:--hero-dark)"
    >
      {/* фон — цех справа; затемнение слева держит контраст текста, на телефоне — по всей ширине */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-sidebar/75 md:bg-transparent md:bg-linear-to-r md:from-sidebar md:from-25% md:via-sidebar/30 md:via-50% md:to-transparent" />
      <div className="relative flex flex-col gap-8 p-6 md:p-10 xl:p-12">
        {/* текст слева, ролик — экран в цеху справа; в узкой шапке ролик встаёт под текст */}
        <div className="@container">
          <div className="grid gap-8 @min-[60rem]:grid-cols-[minmax(0,1fr)_26rem] @min-[60rem]:items-center @min-[60rem]:gap-10">
          <div className="flex max-w-3xl min-w-0 flex-col gap-5">
            <p className="text-sm text-muted-foreground">Дизайн-система платформы «Производственный контур» · версия {__KIT_VERSION__}</p>
            <h1 id="home-title" className="flex items-baseline gap-3 text-3xl font-semibold tracking-tight text-balance md:text-5xl">
              <BrandSlash />
              <span>Один UI-кит для всех систем производства</span>
            </h1>
            <p className="max-w-2xl text-base text-pretty text-muted-foreground md:text-lg">
              Компоненты, токены и правила для Андона, ТОиР, отчётов и всех модулей платформы.
              Работает на мониторе, планшете и терминале в цехе — в перчатках, днём и в ночную смену.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" onClick={() => go("component-catalog")}>
                Все компоненты <ArrowRightIcon data-icon="inline-end" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => go("install")}>Установка</Button>
            </div>
            <div className="flex max-w-xl min-w-0 items-center gap-2 rounded-lg border bg-background/40 py-1 pr-1 pl-3">
              <code className="min-w-0 flex-1 truncate font-mono text-sm text-muted-foreground" title={install}>{install}</code>
              <CopyButton text={install} label="Скопировать команду установки" variant="ghost" size="icon-sm" />
            </div>
          </div>
          <KitVideo />
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t pt-6 sm:grid-cols-3 lg:grid-cols-5">
          {numbers.map(([value, label, note]) => (
            <div key={label} className="flex min-w-0 flex-col">
              <dd className="order-1 text-3xl font-semibold tracking-tight tabular-nums md:text-4xl">{value}</dd>
              <dt className="order-2 font-medium">{label}</dt>
              <dd className="order-3 text-sm text-pretty text-muted-foreground">{note}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function RepairRequest() {
  const [equipment, setEquipment] = React.useState("Пресс ПР-114")
  const [priority, setPriority] = React.useState("high")
  const [created, setCreated] = React.useState(false)
  return (
    <form
      className="flex h-full flex-col gap-4 rounded-xl border bg-card p-4"
      onSubmit={(event) => { event.preventDefault(); setCreated(true) }}
    >
      <FieldGroup className="gap-3">
        <Field>
          <FieldLabel htmlFor="home-equipment">Оборудование</FieldLabel>
          <Input id="home-equipment" value={equipment} onChange={(event) => { setEquipment(event.currentTarget.value); setCreated(false) }} />
        </Field>
        <Field>
          <FieldLabel htmlFor="home-priority">Приоритет</FieldLabel>
          <NativeSelect id="home-priority" className="w-full" value={priority} onChange={(event) => { setPriority(event.currentTarget.value); setCreated(false) }}>
            <NativeSelectOption value="high">Высокий — линия стоит</NativeSelectOption>
            <NativeSelectOption value="normal">Обычный</NativeSelectOption>
            <NativeSelectOption value="low">Плановый</NativeSelectOption>
          </NativeSelect>
        </Field>
      </FieldGroup>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
        <p role="status" className="min-w-0 text-sm text-muted-foreground">
          {created ? <StatusBadge status="in_progress" label="Заявка ЗН-2026-00482 в работе" /> : "Заявка уйдёт в ТОиР"}
        </p>
        <Button type="submit" disabled={!equipment.trim()}>Создать заявку</Button>
      </div>
    </form>
  )
}

function QualityCheck() {
  const [values, setValues] = React.useState<Record<string, OkNokValue>>({ torque: "ok", seal: null, label: null })
  const done = CHECKS.filter((check) => values[check.id]).length
  const failed = CHECKS.some((check) => values[check.id] === "nok")
  return (
    <div className="flex h-full flex-col gap-3 rounded-xl border bg-card p-4">
      {CHECKS.map((check) => (
        <div key={check.id} className="flex min-w-0 flex-col items-start gap-1.5">
          <span className="min-w-0 text-sm">{check.title}</span>
          <OkNok
            label={check.title}
            value={values[check.id] ?? null}
            onChange={(value) => setValues((old) => ({ ...old, [check.id]: value }))}
          />
        </div>
      ))}
      <p role="status" className="mt-auto text-sm text-muted-foreground tabular-nums">
        {failed ? "Есть несоответствие — изделие на карантин" : `Проверено ${done} из ${CHECKS.length}`}
      </p>
    </div>
  )
}

function Alarms() {
  const [alarms, setAlarms] = React.useState(ALARMS)
  const update = (id: string, state: DispatchAlarm["state"]) => setAlarms((old) => old.map((alarm) => alarm.id === id ? { ...alarm, state } : alarm))
  return (
    <div className="h-full rounded-xl border bg-card p-4">
      <AlarmQueue alarms={alarms} onAcknowledge={(id) => update(id, "acknowledged")} onResolve={(id) => update(id, "resolved")} />
    </div>
  )
}

function Modules() {
  const { module, setModule } = useModule()
  return (
    <div className="grid h-full grid-cols-2 gap-1 rounded-xl border bg-card p-2 sm:grid-cols-3 lg:grid-cols-2">
      {MODULE_KEYS.map((key) => (
        <button
          key={key}
          type="button"
          onClick={() => setModule(key)}
          aria-pressed={module === key}
          className="flex min-w-0 items-center gap-2 rounded-lg p-1.5 text-left text-sm transition-colors hover:bg-muted aria-pressed:bg-selected focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <ModuleTile moduleKey={key} className="size-7" />
          <span className="min-w-0 truncate">{PLATFORM_MODULES[key].short}</span>
        </button>
      ))}
    </div>
  )
}

function LiveScreen({ go, pages }: { go: (id: string) => void; pages: ShowcasePage[] }) {
  const tile = { go, pages }
  return (
    <section aria-labelledby="home-live" className="flex flex-col gap-6">
      <div className="flex max-w-3xl flex-col gap-2">
        <h2 id="home-live" className="text-2xl font-semibold tracking-tight">Живой экран мастера смены</h2>
        <p className="text-pretty text-muted-foreground">
          Это не картинка: экран собран из компонентов кита, всё нажимается. Подпись справа над блоком ведёт к документации компонента.
        </p>
      </div>
      <div className="grid min-w-0 gap-x-4 gap-y-6 lg:grid-cols-3">
        <Tile title="Показатели смены" component="StatCard" className="lg:col-span-3" {...tile}>
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard label="OEE" value="78,4" unit="%" delta={1.3} deltaLabel="к прошлой смене" chart={{ type: "meter", value: 78.4, target: 85 }} />
            <StatCard label="Выпуск за смену" value="1 248" unit="шт" delta={4.2} deltaLabel="к прошлой смене" icon={<FactoryIcon />} chart={{ type: "bars", data: [1120, 1184, 1090, 1205, 1162, 980, 1197, 1248] }} />
            <StatCard label="Простои" value="47" unit="мин" delta={-7.8} higherIsBetter={false} deltaLabel="к прошлой смене" chart={{ type: "area", data: [62, 58, 71, 49, 55, 42, 51, 47] }} />
          </div>
        </Tile>
        <Tile title="Состояние линий" component="StateTimeline" className="lg:col-span-2" {...tile}>
          <div className="min-w-0 rounded-xl border bg-card p-4">
            <StateTimeline rows={ROWS} states={STATES} start={at("08:00")} end={at("20:00")} now={at("14:42")} label="Смена 01.12.2026" />
          </div>
        </Tile>
        <Tile title="Тревоги" component="AlarmQueue" {...tile}><Alarms /></Tile>
        <Tile title="Контроль качества" component="OkNok" {...tile}><QualityCheck /></Tile>
        <Tile title="Заявка на ремонт" component="Field" {...tile}><RepairRequest /></Tile>
        <Tile title={`${MODULE_KEYS.length} модулей платформы`} component="ModuleTile" {...tile}><Modules /></Tile>
      </div>
    </section>
  )
}

/**
 * Ролик о ките (30 с, со звуком) — экран в цеху справа в шапке. До клика грузится только обложка;
 * клик запускает видео на месте, со звуком, — окно не нужно. Досмотрел — снова обложка и «Смотреть ещё раз».
 * Файлы — public/video: веб-версия 1080p из рендера в Motion Design/mgc-ui/out (ffmpeg, H.264 + AAC, faststart).
 */
function KitVideo() {
  const src = (file: string) => `${import.meta.env.BASE_URL}video/${file}`
  const ref = React.useRef<HTMLVideoElement>(null)
  const [state, setState] = React.useState<"idle" | "playing" | "ended">("idle")
  const play = () => {
    const video = ref.current
    if (!video) return
    if (video.ended) video.currentTime = 0
    // play() — прямо в обработчике клика: так браузер разрешает звук
    video.play().then(() => setState("playing"), () => setState("idle"))
  }
  const started = state === "playing"
  return (
    <figure className="relative isolate m-0 w-full max-w-xl min-w-0">
      <video
        ref={ref}
        controls={started}
        preload="none"
        playsInline
        poster={src("mgc-ui-kit-poster.jpg")}
        aria-label="Ролик о UI-ките MGC GROUP"
        onEnded={() => setState("ended")}
        className="block aspect-video w-full rounded-xl border border-sidebar-border bg-sidebar shadow-[0_24px_48px_-16px_rgb(0_0_0/0.6)]"
      >
        <source src={src("mgc-ui-kit.mp4")} type="video/mp4" />
        <track kind="captions" srcLang="ru" label="Русский" src={src("mgc-ui-kit.ru.vtt")} />
        Браузер не показывает видео — <a href={src("mgc-ui-kit.mp4")}>скачайте ролик</a>.
      </video>
      {!started && (
        <button
          type="button"
          onClick={play}
          className="group absolute inset-0 flex items-end rounded-xl bg-linear-to-t from-sidebar/85 via-sidebar/10 to-transparent p-3 text-left sm:p-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/60 md:p-5"
        >
          <span className="flex items-center gap-3 transition-transform duration-150 ease-out group-active:scale-[0.97] motion-reduce:transition-none">
            <span className="grid size-10 shrink-0 sm:size-11 place-items-center rounded-full bg-foreground text-background shadow-[0_6px_16px_-4px_rgb(0_0_0/0.5)] transition-transform duration-200 ease-out group-hover:scale-105 motion-reduce:transition-none">
              {state === "ended" ? <RotateCcwIcon className="size-5" /> : <PlayIcon className="ml-0.5 size-5 fill-current" />}
            </span>
            <span className="flex flex-col">
              <span className="font-medium">{state === "ended" ? "Смотреть ещё раз" : "Смотреть ролик"}</span>
              <span className="text-sm text-muted-foreground tabular-nums max-sm:sr-only">0:30 · со звуком</span>
            </span>
          </span>
        </button>
      )}
    </figure>
  )
}

export function HomePage({ go, pages }: { go: (id: string) => void; pages: ShowcasePage[] }) {
  const groups = Array.from(new Set(pages.filter((p) => p.group).map((p) => p.group!)))
  return (
    <div className="mx-auto flex w-full max-w-[96rem] flex-col gap-12 px-4 py-6 md:px-8 md:py-8">
      <Hero go={go} />
      <LiveScreen go={go} pages={pages} />

      <DocSection title="Содержание" description="Поиск по всем страницам и компонентам — Ctrl + K.">
        <div className="grid gap-x-10 gap-y-8 md:grid-cols-2 xl:grid-cols-4">
          {groups.map((g) => (
            <div key={g} className="flex flex-col gap-3">
              <h3 className="text-xs font-semibold tracking-[0.06em] text-muted-foreground uppercase">{g}</h3>
              <ul className="flex flex-col">
                {pages.filter((p) => p.group === g).map((p) => (
                  <li key={p.id}>
                    <a
                      href={`#${p.id}`}
                      onClick={(e) => { e.preventDefault(); go(p.id) }}
                      className="group -mx-2 flex flex-col rounded-lg px-2 py-2 transition-colors hover:bg-muted"
                    >
                      <span className="font-medium underline-offset-4 group-hover:underline">{p.title}</span>
                      <span className="text-sm text-muted-foreground">{p.summary}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection title="Быстрый старт" description="Подробно — docs/05-integration.md.">
        <Example
          className="block"
          code={`# 1. Токены — в любой проект (React, Vue 2/3, HTML)
@import "./styles/tokens.css";

# 2. React + Tailwind v4: компоненты shadcn берут стиль из components.json кита
NODE_USE_ENV_PROXY=1 npx shadcn@latest add button data-table

# 3. Каркас приложения
<SidebarProvider style={{ "--sidebar-width": "22.5rem" }}>
  <PlatformSidebar … />
  <SidebarInset>
    <PlatformHeader title="Заявки" />
    …
  </SidebarInset>
</SidebarProvider>`}
        >
          <dl className="grid w-full gap-x-8 gap-y-4 text-sm md:grid-cols-3">
            {[
              ["Данные прежде всего", "Экран — рабочий инструмент мастера, инженера, аналитика. Плотно, читаемо, без декора, который не несёт смысла."],
              ["Красный — сигнал", "Красный — только «Критично», опасные действия и счётчик просроченного. Фирменный красный — у логотипа. Основное действие — графитовая кнопка."],
              ["Одни токены везде", "Цвета, радиусы и шрифты — только через токены. Никаких #hex в компонентах. Тёмная тема — бесплатно."],
            ].map(([t, d]) => (
              <div key={t} className="flex flex-col gap-1">
                <dt className="font-medium">{t}</dt>
                <dd className="text-muted-foreground">{d}</dd>
              </div>
            ))}
          </dl>
        </Example>
      </DocSection>
    </div>
  )
}
