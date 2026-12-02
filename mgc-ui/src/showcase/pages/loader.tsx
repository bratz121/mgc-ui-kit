import * as React from "react"

import { ModuleLoader } from "@/components/platform/module-loader"
import { PLATFORM_MODULES, type PlatformModuleKey } from "@/components/platform/modules"
import { ModuleTile } from "@/components/platform/platform-sidebar"
import { Button } from "@/components/ui/button"
import { DocPage, DocSection, Example, Rules } from "@/showcase/doc"

const KEYS = (Object.keys(PLATFORM_MODULES) as PlatformModuleKey[]).filter((key) => key !== "uiKit")

/** Страница «под» лоадером — чтобы было видно размытие. */
function FakePage() {
  return (
    <div aria-hidden className="grid h-full gap-3 p-5 sm:grid-cols-3">
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="flex flex-col gap-2 rounded-xl border bg-card p-4">
          <div className="h-3 w-1/2 rounded bg-muted" />
          <div className="h-7 w-1/3 rounded bg-foreground/80" />
          <div className="mt-auto h-12 rounded bg-module-soft" />
        </div>
      ))}
    </div>
  )
}

function LoaderDemo() {
  const [moduleKey, setModuleKey] = React.useState<PlatformModuleKey>("change")
  const [mode, setMode] = React.useState<"progress" | "indeterminate">("progress")
  const [progress, setProgress] = React.useState(0)
  const [run, setRun] = React.useState(0)

  React.useEffect(() => {
    if (mode !== "progress") return
    const timer = window.setInterval(() => setProgress((old) => {
      if (old >= 100) { window.clearInterval(timer); return 100 }
      return Math.min(100, old + 4)
    }), 120)
    return () => window.clearInterval(timer)
  }, [mode, run, moduleKey])

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div role="group" aria-label="Модуль" className="flex flex-wrap gap-1.5">
        {KEYS.map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={moduleKey === key}
            onClick={() => { setModuleKey(key); setProgress(0) }}
            className="flex items-center gap-1.5 rounded-lg border bg-card py-1 pr-2.5 pl-1 text-sm transition-colors hover:bg-muted aria-pressed:border-foreground aria-pressed:bg-selected focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <ModuleTile moduleKey={key} className="size-6" />
            {PLATFORM_MODULES[key].short}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <Button variant={mode === "progress" ? "default" : "outline"} onClick={() => { setMode("progress"); setProgress(0); setRun((n) => n + 1) }}>С процентом — заново</Button>
        <Button variant={mode === "indeterminate" ? "default" : "outline"} onClick={() => setMode("indeterminate")}>Без процента</Button>
      </div>
      <div data-module={moduleKey} className="relative h-[30rem] overflow-hidden rounded-xl border bg-background">
        <FakePage />
        <ModuleLoader
          moduleKey={moduleKey}
          className="absolute"
          title="Загрузка заявок…"
          subtitle="Получаем список изменений и согласований. Обычно это занимает несколько секунд."
          progress={mode === "progress" ? progress : undefined}
        />
      </div>
    </div>
  )
}

export function LoaderPage() {
  return (
    <DocPage
      title="Лоадер"
      lead="Фирменный лоадер для всех модулей: логотип модуля раздвигается слева направо — сначала «ПК», затем название. Образец — «Управление изменениями». Цвет пятен и полосы прогресса берётся из акцента модуля."
    >
      <DocSection title="Пример" description="Выберите модуль и режим. С процентом логотип раскрывается вместе с загрузкой, без процента — по кругу.">
        <Example
          className="block"
          code={`import { ModuleLoader } from "@mgc/ui"

{loading && (
  <ModuleLoader
    moduleKey="change"
    title="Загрузка заявок…"
    subtitle="Получаем список изменений и согласований."
    progress={progress}   // 0–100; без него — неопределённая загрузка
  />
)}`}
        >
          <LoaderDemo />
        </Example>
      </DocSection>
      <Rules
        do={[
          "Показывайте лоадер на загрузку экрана целиком; для кнопок и блоков — Spinner и Skeleton.",
          "Знаете долю — передайте progress: логотип раскроется вместе с ней.",
          "Пишите в title, что именно грузится: «Загрузка заявок…», а не просто «Загрузка».",
        ]}
        dont={[
          "Не показывайте лоадер на запросы короче ~400 мс — мелькание хуже ожидания.",
          "Не перекрашивайте полосу вручную: цвет — из акцента модуля, у платформы графитовый.",
        ]}
      />
    </DocPage>
  )
}
