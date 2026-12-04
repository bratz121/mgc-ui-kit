import { useEffect, useMemo, useState } from "react"
import { ArrowUpRightIcon, ChevronDownIcon } from "lucide-react"
import catalog from "virtual:mgc-catalog"

import { CopyButton } from "@/components/mgc/copy-button"
import { LoadMoreList } from "@/components/mgc/lab-operations"
import { SearchField } from "@/components/mgc/workflow-controls"
import { Badge } from "@/components/ui/badge"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { ApiTable, DocPage, type ApiProp } from "@/showcase/doc"
import { frameworkOf, useFramework } from "@/showcase/framework"
import { KIT_SECTIONS, sectionOf } from "@/showcase/kit-components"
import type { ShowcasePage } from "@/showcase/registry"

const SECTION_TITLE = new Map<string, string>(KIT_SECTIONS.map((section) => [section.id, section.title]))
/** Раздел из адреса: меню «Все компоненты» открывает каталог как #catalog:inputs. */
const sectionFromHash = () => {
  const hash = decodeURIComponent(window.location.hash.slice(1))
  return hash.startsWith("catalog:") && SECTION_TITLE.has(hash.slice(8)) ? hash.slice(8) : ""
}
const PAGE_SIZE = 36
const format = (n: number) => n.toLocaleString("ru-RU")
const normalize = (text: string) => text.toLocaleLowerCase("ru-RU").trim()

type ApiMap = Record<string, { props: ApiProp[]; inherits: string[] }>
/** Свойства из типов (virtual:mgc-props) — отдельным куском: нужны только в каталоге. */
function useApi() {
  const [api, setApi] = useState<ApiMap | null>(null)
  useEffect(() => {
    let alive = true
    // не загрузилось (сеть, старая вкладка после выкладки) — каталог работает без свойств, кнопки «Свойства» нет
    import("virtual:mgc-props").then((mod) => { if (alive) setApi(mod.default) }).catch(() => {})
    return () => { alive = false }
  }, [])
  return api
}

export function ComponentCatalogPage({ pages }: { pages: ShowcasePage[] }) {
  const { framework } = useFramework()
  const [query, setQuery] = useState("")
  const [group, setGroup] = useState(sectionFromHash)
  const [support, setSupport] = useState("")
  const [limit, setLimit] = useState(PAGE_SIZE)
  const [expanded, setExpanded] = useState<ReadonlySet<string>>(new Set())
  const api = useApi()
  const toggle = (name: string) => setExpanded((prev) => {
    const next = new Set(prev)
    if (next.has(name)) next.delete(name)
    else next.add(name)
    return next
  })
  useEffect(() => {
    const onHash = () => { setGroup(sectionFromHash()); setLimit(PAGE_SIZE) }
    window.addEventListener("hashchange", onHash)
    return () => window.removeEventListener("hashchange", onHash)
  }, [])
  const resetPage = () => setLimit(PAGE_SIZE)
  const examples = useMemo(() => {
    const known = new Map<string, ShowcasePage>()
    for (const page of pages) {
      if (page.id === "component-catalog") continue
      for (const name of page.keywords ?? []) known.set(normalize(name), page)
    }
    const families = new Map<string, ShowcasePage>()
    for (const entry of catalog) {
      const page = known.get(normalize(entry.name))
      if (page && !families.has(entry.family)) families.set(entry.family, page)
    }
    return catalog.map((entry) => ({ ...entry, section: sectionOf(entry.name) ?? "", example: known.get(normalize(entry.name)) ?? families.get(entry.family) }))
  }, [pages])
  const needle = normalize(query)
  /** Поиск по API: имя свойства, которое совпало с запросом, — если само имя компонента не совпало. */
  const propMatch = (name: string) => (needle ? api?.[name]?.props.find((p) => normalize(p.name).includes(needle))?.name : undefined)
  const visible = examples.filter((entry) => (
    (!group || entry.section === group)
    && (!support || support === "react" && !entry.vue3 && !entry.vue2 || support === "all" && entry.vue3 && entry.vue2 || support === "vue3" && entry.vue3 || support === "vue2" && entry.vue2)
    && (!needle || normalize([entry.name, entry.family, SECTION_TITLE.get(entry.section) ?? "", entry.example?.title ?? ""].join(" ")).includes(needle) || propMatch(entry.name) !== undefined)
  ))
  const selected = visible.slice(0, limit)

  return (
    <DocPage title="Каталог компонентов" showToc={false} lead={<>Полный список публичных экспортов. Найдите имя для импорта, проверьте поддержку фреймворка или откройте пример. Состав берётся из точек входа пакетов при сборке, свойства — из типов TypeScript: поиск находит компонент и по имени свойства.</>}>
      <div className="-mt-6 grid gap-4">
        <dl className="grid grid-cols-3 divide-x rounded-xl border bg-card">
          {[["React", catalog.length], ["Vue 3", catalog.filter((entry) => entry.vue3).length], ["Vue 2", catalog.filter((entry) => entry.vue2).length]].map(([name, count]) => (
            <div key={name} className="min-w-0 px-3 py-2.5 md:px-5">
              <dt className="text-sm text-muted-foreground">{name}</dt><dd className="text-2xl font-semibold tabular-nums">{format(Number(count))}</dd>
            </div>
          ))}
        </dl>
        <div className="grid min-w-0 gap-2 sm:grid-cols-[minmax(0,2fr)_1fr_1fr]">
          <SearchField label="Поиск компонента" value={query} placeholder="Компонент, раздел или свойство" onValueChange={(next) => { setQuery(next); resetPage() }} />
          <NativeSelect className="w-full" aria-label="Раздел компонентов" value={group} onChange={(event) => { setGroup(event.currentTarget.value); resetPage() }}>
            <NativeSelectOption value="">Все разделы</NativeSelectOption>
            {KIT_SECTIONS.map((section) => <NativeSelectOption key={section.id} value={section.id}>{section.title}</NativeSelectOption>)}
          </NativeSelect>
          <NativeSelect className="w-full" aria-label="Поддержка фреймворков" value={support} onChange={(event) => { setSupport(event.currentTarget.value); resetPage() }}>
            <NativeSelectOption value="">Все экспорты</NativeSelectOption><NativeSelectOption value="all">Во всех трёх</NativeSelectOption>
            <NativeSelectOption value="react">Только React</NativeSelectOption><NativeSelectOption value="vue3">Поддерживает Vue 3</NativeSelectOption><NativeSelectOption value="vue2">Поддерживает Vue 2</NativeSelectOption>
          </NativeSelect>
        </div>
        <p role="status" className="text-sm tabular-nums text-muted-foreground">Найдено: {format(visible.length)}</p>
        {!selected.length ? (
          <p className="rounded-xl border border-dashed p-5 text-sm text-muted-foreground">Нет совпадений. Попробуйте часть имени или сбросьте один из фильтров.</p>
        ) : (
          <LoadMoreList count={selected.length} total={visible.length} hasMore={selected.length < visible.length} onLoad={() => setLimit(limit + PAGE_SIZE)}>
            <ul className="grid divide-y divide-border rounded-xl border bg-card" aria-label="Экспорты компонентов">
              {selected.map((entry) => {
                const matching = framework === "react" || (framework === "vue3" ? entry.vue3 : entry.vue2)
                const pkg = frameworkOf(matching ? framework : "react").pkg
                const info = api?.[entry.name]
                const open = expanded.has(entry.name)
                const matchedProp = normalize(entry.name).includes(needle) ? undefined : propMatch(entry.name)
                return (
                  <li key={entry.name} className="grid min-w-0 gap-2 px-3 py-2.5 sm:grid-cols-[minmax(8rem,1fr)_minmax(7rem,0.75fr)_auto] sm:items-center md:px-4">
                    <div className="min-w-0">
                      <p className="break-words font-mono text-sm font-medium">{entry.name}</p>
                      <p className="break-words text-xs text-muted-foreground">
                        {SECTION_TITLE.get(entry.section) ?? "Без раздела"} · {entry.family}
                        {matchedProp && <> · свойство <span className="font-mono text-foreground">{matchedProp}</span></>}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      <Badge variant="secondary">React</Badge>{entry.vue3 && <Badge variant="outline">Vue 3</Badge>}{entry.vue2 && <Badge variant="outline">Vue 2</Badge>}
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 sm:justify-end">
                      {info && (
                        <button type="button" aria-expanded={open} aria-controls={`api-${entry.name}`} onClick={() => toggle(entry.name)}
                          className="inline-flex min-h-7 items-center gap-1 rounded-md px-1.5 text-sm font-medium underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:min-h-11">
                          Свойства{info.props.length > 0 && <span className="tabular-nums text-muted-foreground">{format(info.props.length)}</span>}
                          <ChevronDownIcon aria-hidden="true" className={`size-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
                          <span className="sr-only">: {entry.name}</span>
                        </button>
                      )}
                      {entry.example && <a href={`#${entry.example.id}`} aria-label={`Пример: ${entry.name}`}
                        className="inline-flex min-h-7 items-center gap-1 rounded-md px-1.5 text-sm font-medium underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:min-h-11">
                        Пример <ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
                      </a>}
                      <CopyButton label={`Копировать импорт: ${entry.name} из ${pkg}`} text={`import { ${entry.name} } from "${pkg}"`} />
                    </div>
                    {open && info && (
                      <div id={`api-${entry.name}`} className="min-w-0 sm:col-span-3">
                        {framework !== "react" && <p className="mb-2 text-xs text-muted-foreground">Свойства — по типам пакета React.</p>}
                        <ApiTable props={info.props} inherits={info.inherits} label={`Свойства ${entry.name}`} />
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </LoadMoreList>
        )}
      </div>
    </DocPage>
  )
}
