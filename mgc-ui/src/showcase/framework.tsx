import * as React from "react"
import { ChevronDownIcon, InfoIcon } from "lucide-react"
import { cn } from "cn"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Skeleton } from "@/components/ui/skeleton"
import { DocPage, DocSection, Example, ShowsReactCodeProvider } from "@/showcase/doc"
import meta from "../../packages/ui-vue/examples/meta.json"

/*
 * Переключатель «React / Vue 3 / Vue 2».
 * В режиме Vue страницы компонентов показывают примеры из packages/ui-vue/examples: они запущены
 * на настоящей Vue 3 или Vue 2.7, а код — из того же файла. Собирает их scripts/build-vue-examples.mjs.
 */

export type Framework = "react" | "vue3" | "vue2"

export const FRAMEWORKS: { value: Framework; label: string; pkg: string }[] = [
  { value: "react", label: "React", pkg: "@mgc/ui" },
  { value: "vue3", label: "Vue 3", pkg: "@mgc/ui-vue" },
  { value: "vue2", label: "Vue 2", pkg: "@mgc/ui-vue2" },
]
export const frameworkOf = (f: Framework) => FRAMEWORKS.find((x) => x.value === f) ?? FRAMEWORKS[0]

const STORAGE_KEY = "mgc-ui-framework"

function readFramework(): Framework {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return v === "vue3" || v === "vue2" ? v : "react"
  } catch {
    return "react"
  }
}

const FrameworkContext = React.createContext<{ framework: Framework; setFramework: (f: Framework) => void }>({
  framework: "react",
  setFramework: () => {},
})

export function FrameworkProvider({ children }: { children: React.ReactNode }) {
  const [framework, setState] = React.useState(readFramework)
  const value = React.useMemo(
    () => ({
      framework,
      setFramework: (f: Framework) => {
        setState(f)
        try {
          localStorage.setItem(STORAGE_KEY, f)
        } catch {
          /* хранилище недоступно */
        }
      },
    }),
    [framework]
  )
  return (
    <FrameworkContext.Provider value={value}>
      <ShowsReactCodeProvider value={framework !== "react"}>{children}</ShowsReactCodeProvider>
    </FrameworkContext.Provider>
  )
}

export const useFramework = () => React.useContext(FrameworkContext)

/** Переключатель в шапке: сегменты на широком экране, меню — на узком. */
export function FrameworkSwitch() {
  const { framework, setFramework } = useFramework()
  return (
    <>
      <div role="radiogroup" aria-label="Фреймворк" className="flex items-center gap-0.5 rounded-lg bg-muted p-0.5 max-xl:hidden">
        {FRAMEWORKS.map((f, i) => {
          const on = f.value === framework
          return (
            <button
              key={f.value}
              type="button"
              role="radio"
              aria-checked={on}
              // одна остановка Tab на группу, выбор — стрелками
              tabIndex={on ? 0 : -1}
              onClick={() => setFramework(f.value)}
              onKeyDown={(e) => {
                const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0
                if (!step) return
                e.preventDefault()
                const next = (i + step + FRAMEWORKS.length) % FRAMEWORKS.length
                setFramework(FRAMEWORKS[next].value)
                ;(e.currentTarget.parentElement?.children[next] as HTMLElement | undefined)?.focus()
              }}
              className={cn(
                "h-8 rounded-md px-3 text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:h-11",
                on && "bg-background font-medium text-foreground shadow-xs"
              )}
            >
              {f.label}
            </button>
          )
        })}
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" className="h-9 xl:hidden" />}>
          <span className="sr-only">Фреймворк: </span>
          {frameworkOf(framework).label}
          <ChevronDownIcon data-icon="inline-end" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuRadioGroup value={framework} onValueChange={(v) => setFramework(v as Framework)}>
            {FRAMEWORKS.map((f) => (
              <DropdownMenuRadioItem key={f.value} value={f.value} closeOnClick>
                {f.label}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  )
}

/* ── Примеры Vue ──────────────────────────────────────────────────────────── */

type VueRuntime = {
  mount: (id: string, el: HTMLElement) => Promise<() => void>
  code: Record<string, string>
}

const runtimes = new Map<Framework, Promise<VueRuntime>>()

/** Сборка примеров грузится только в режиме Vue, один раз на версию. */
function loadRuntime(framework: Framework): Promise<VueRuntime> {
  const cached = runtimes.get(framework)
  if (cached) return cached
  const url = (file: string) => new URL(`${import.meta.env.BASE_URL}vue-examples/${file}?v=${encodeURIComponent(__BUILD_DATE__)}`, location.href).href
  const promise = (async () => {
    if (!document.querySelector("link[data-vue-examples]")) {
      const link = document.createElement("link")
      link.rel = "stylesheet"
      link.href = url("styles.css")
      link.dataset.vueExamples = ""
      // примеры запускаем после стилей — иначе графики и таблицы измерят себя без них
      await new Promise((done, fail) => {
        link.onload = done
        link.onerror = () => {
          link.remove()
          fail(new Error("не загрузились стили"))
        }
        document.head.append(link)
      })
    }
    const [runtime, response] = await Promise.all([
      import(/* @vite-ignore */ url(`${framework}/index.js`)) as Promise<Pick<VueRuntime, "mount">>,
      fetch(url(`${framework}/code.json`)),
    ])
    if (!response.ok) throw new Error(`код примеров: ${response.status}`)
    return { mount: runtime.mount, code: (await response.json()) as Record<string, string> }
  })()
  runtimes.set(framework, promise)
  // не запоминаем неудачу: после сбоя сети следующая попытка загрузит заново
  promise.catch(() => runtimes.delete(framework))
  return promise
}

/** Живой пример: приложение Vue внутри страницы React. */
function VueMount({ id, runtime }: { id: string; runtime: VueRuntime }) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [error, setError] = React.useState("")
  React.useEffect(() => {
    const host = ref.current
    if (!host) return
    // у каждого запуска свой элемент: React в режиме разработки запускает эффект дважды
    const el = host.appendChild(document.createElement("div"))
    el.className = "flex w-full min-w-0 flex-wrap items-center gap-3"
    let stop: (() => void) | undefined
    let cancelled = false
    runtime
      .mount(id, el)
      .then((s) => {
        if (cancelled) return s()
        stop = s
        // признак для автотестов: пример смонтирован, его можно проверять
        host.setAttribute("data-vue-ready", "")
      })
      .catch((e: unknown) => {
        console.error(e)
        if (!cancelled) setError(String(e))
      })
    return () => {
      cancelled = true
      stop?.()
      el.remove()
      host.removeAttribute("data-vue-ready")
    }
  }, [id, runtime])
  return (
    <>
      <div ref={ref} data-vue-example={id} className="w-full min-w-0" />
      {error && <p className="text-sm text-warning">Пример не запустился: {error}</p>}
    </>
  )
}

const EXAMPLES = meta as unknown as Record<string, [name: string, title: string, description: string][]>
/** Есть ли у страницы примеры на Vue. */
export const hasVueExamples = (pageId: string) => pageId in EXAMPLES

export function VueExamplesPage({ pageId, title, lead, framework }: { pageId: string; title: string; lead: string; framework: Framework }) {
  const [state, setState] = React.useState<{ framework: Framework; runtime?: VueRuntime; error?: string }>({ framework })
  React.useEffect(() => {
    let cancelled = false
    loadRuntime(framework).then(
      (runtime) => !cancelled && setState({ framework, runtime }),
      (e: unknown) => !cancelled && setState({ framework, error: String(e) })
    )
    return () => {
      cancelled = true
    }
  }, [framework])
  const { label, pkg } = frameworkOf(framework)
  const runtime = state.framework === framework ? state.runtime : undefined
  const error = state.framework === framework ? state.error : undefined

  return (
    <DocPage
      title={title}
      lead={
        <>
          {lead}. Примеры запущены на {label}, компоненты — из <code className="font-mono text-[0.9em]">{pkg}</code>.
        </>
      }
    >
      {error ? (
        <Alert variant="warning">
          <AlertTitle>Примеры {label} не загрузились</AlertTitle>
          <AlertDescription>
            {import.meta.env.DEV ? "Соберите их: npm run build:vue-examples. " : "Обновите страницу. "}
            {error}
          </AlertDescription>
        </Alert>
      ) : (
        EXAMPLES[pageId].map(([name, heading, description]) => {
          const id = `${pageId}/${name}`
          return (
            <DocSection key={id} title={heading} description={description}>
              {runtime ? (
                <Example code={runtime.code[id]} vue>
                  <VueMount key={`${framework}/${id}`} id={id} runtime={runtime} />
                </Example>
              ) : (
                <Skeleton className="h-40 w-full rounded-xl" aria-label="Пример загружается" />
              )}
            </DocSection>
          )
        })
      )}
    </DocPage>
  )
}

/** Страница-композиция без версии на Vue: честно говорим, что она показана на React. */
export function ReactOnlyNotice({ framework, preview = false }: { framework: Framework; preview?: boolean }) {
  return (
    <div className="mx-auto w-full max-w-[96rem] px-4 pt-6 md:px-8">
      <Alert>
        <InfoIcon />
        <AlertTitle>Этот экран показан на React</AlertTitle>
        <AlertDescription>
          {preview
            ? `Новые компоненты этого раздела пока доступны в @mgc/ui. Перенос на ${frameworkOf(framework).label} идёт отдельным этапом.`
            : `Он собран из компонентов кита, и все они есть в ${frameworkOf(framework).pkg}. Примеры на ${frameworkOf(framework).label} — на страницах раздела «Компоненты».`}
        </AlertDescription>
      </Alert>
    </div>
  )
}
