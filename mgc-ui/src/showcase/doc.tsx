import * as React from "react"
import { CheckIcon, ChevronDownIcon, CodeIcon, CopyIcon, ListIcon, XIcon } from "lucide-react"
import { cn } from "cn"
import { toast } from "sonner"

import { BrandSlash } from "@/components/brand/slash"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

/* Строительные блоки страниц документации витрины. */

export const slug = (s: string) =>
  s.toLowerCase().replace(/[^a-zа-яё0-9]+/gi, "-").replace(/^-|-$/g, "")

/** Секции страницы (DocSection) и текущая при прокрутке. */
function useToc(root: React.RefObject<HTMLElement | null>) {
  const [items, setItems] = React.useState<{ id: string; title: string }[]>([])
  const [active, setActive] = React.useState<string>("")

  React.useEffect(() => {
    const el = root.current
    if (!el) return
    const sections = Array.from(el.querySelectorAll<HTMLElement>("section[data-toc]"))
    // eslint-disable-next-line react-hooks/set-state-in-effect -- оглавление читается из DOM после рендера страницы
    setItems(sections.map((s) => ({ id: s.id, title: s.dataset.toc ?? "" })))
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: "-80px 0px -60% 0px" }
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [root])
  return { items, active, setActive }
}

const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })

/** Оглавление колонкой справа — на широких экранах (от 1600px). */
function PageToc({ toc }: { toc: ReturnType<typeof useToc> }) {
  const { items, active, setActive } = toc
  if (items.length < 2) return null
  return (
    <nav aria-label="На этой странице" className="sticky top-24 flex max-h-[calc(100svh-7rem)] flex-col gap-1 overflow-y-auto text-sm">
      <span className="mb-1 text-xs font-semibold tracking-[0.06em] text-muted-foreground uppercase">На этой странице</span>
      {items.map((it) => (
        <a
          key={it.id}
          href={`#${it.id}`}
          onClick={(e) => {
            e.preventDefault()
            jump(it.id)
            setActive(it.id)
          }}
          aria-current={active === it.id ? "location" : undefined}
          className="border-l-2 border-transparent py-1 pl-3 text-muted-foreground transition-colors hover:text-foreground aria-[current=location]:border-foreground aria-[current=location]:text-foreground"
        >
          {it.title}
        </a>
      ))}
    </nav>
  )
}

/** Оглавление меню у заголовка — когда колонке справа не хватает места (уже 1600px): ширина уходит контенту. */
function PageTocMenu({ toc }: { toc: ReturnType<typeof useToc> }) {
  if (toc.items.length < 2) return null
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" size="sm" className="w-fit min-[100rem]:hidden" />}>
        <ListIcon data-icon="inline-start" />
        На этой странице
        <ChevronDownIcon data-icon="inline-end" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-72">
        <DropdownMenuGroup>
          {toc.items.map((it) => (
            <DropdownMenuItem key={it.id} onClick={() => jump(it.id)}>
              {it.title}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function DocPage({
  title,
  lead,
  children,
  showToc = true,
}: {
  title: string
  lead?: React.ReactNode
  children: React.ReactNode
  showToc?: boolean
}) {
  const ref = React.useRef<HTMLElement>(null)
  const toc = useToc(ref)
  return (
    // ширина: контент получает всё место; оглавление справа — только от 1600px
    <div className="mx-auto flex w-full max-w-[96rem] gap-10 px-4 py-8 md:px-8 md:py-10">
      <article ref={ref} className="flex min-w-0 flex-1 flex-col gap-12">
        <header className="flex max-w-3xl flex-col gap-3">
          {/* h1 — заголовок страницы; хлебные крошки в шапке — навигация, не заголовок */}
          <h1 className="flex items-baseline gap-3 text-3xl font-semibold tracking-tight md:text-4xl"><BrandSlash />{title}</h1>
          {lead && <p className="text-base text-pretty text-muted-foreground">{lead}</p>}
          {showToc && <PageTocMenu toc={toc} />}
        </header>
        {children}
      </article>
      {showToc && <aside className="hidden w-52 shrink-0 min-[100rem]:block">
        <PageToc toc={toc} />
      </aside>}
    </div>
  )
}

export function DocSection({
  title,
  description,
  children,
}: {
  title: string
  description?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section
      id={slug(title)}
      data-toc={title}
      // content-visibility: браузер не рисует секции вне экрана — страница с десятком примеров открывается быстрее
      className="flex min-w-0 scroll-mt-24 flex-col gap-5 [contain-intrinsic-size:auto_600px] [content-visibility:auto]"
    >
      <div className="flex max-w-3xl flex-col gap-1.5">
        <h2 className="text-xl font-semibold">{title}</h2>
        {description && (
          <p className="text-sm text-pretty text-muted-foreground">{description}</p>
        )}
      </div>
      {children}
    </section>
  )
}

/** true — выбран Vue, а код примера написан для React: это нужно подписать. */
const ShowsReactCode = React.createContext(false)
export const ShowsReactCodeProvider = ShowsReactCode.Provider
const useShowsReactCode = () => React.useContext(ShowsReactCode)

type Viewport = "auto" | "tablet" | "phone"
const VIEWPORT_WIDTH: Record<Viewport, string | undefined> = { auto: undefined, tablet: "768px", phone: "375px" }

/** Живой пример + исходник по кнопке «Код». viewports — переключатель ширины превью. */
export function Example({
  code,
  children,
  className,
  viewports,
  vue,
}: {
  code?: string
  /** Пример на Vue — в режиме Vue код остальных примеров подписан «React». */
  vue?: boolean
  /** Без children — только код, развёрнут сразу. */
  children?: React.ReactNode
  className?: string
  viewports?: boolean
}) {
  const reactCode = useShowsReactCode() && !vue
  const codeOnly = children === undefined || children === null
  const [showCode, setShowCode] = React.useState(codeOnly)
  const [vp, setVp] = React.useState<Viewport>("auto")
  const width = VIEWPORT_WIDTH[vp]
  return (
    <div className="min-w-0 overflow-hidden rounded-xl border bg-card">
      {!codeOnly && (
      <div className={cn("min-w-0", width && "overflow-x-auto bg-muted/40 px-3 py-4")}>
        <div
          className={cn("flex flex-wrap items-center gap-3 p-6", width && "mx-auto rounded-lg border bg-card", className)}
          style={width ? { width, maxWidth: "none" } : undefined}
        >
          {children}
        </div>
      </div>
      )}
      {(code || viewports) && (
        <>
          <div className={cn("flex items-center justify-end gap-1 bg-muted/40 px-2 py-1.5", !codeOnly && "border-t")}>
            {viewports && (
              <div className="mr-auto flex items-center gap-0.5" role="radiogroup" aria-label="Ширина превью">
                {(["auto", "tablet", "phone"] as const).map((v) => (
                  <Button
                    key={v}
                    variant={vp === v ? "secondary" : "ghost"}
                    size="sm"
                    role="radio"
                    aria-checked={vp === v}
                    onClick={() => setVp(v)}
                  >
                    {v === "auto" ? "Авто" : v === "tablet" ? "Планшет · 768" : "Телефон · 375"}
                  </Button>
                ))}
              </div>
            )}
            {code && reactCode && <span className="px-2 text-[13px] text-muted-foreground">Код для React</span>}
            {code && (
              <>
                <Button variant="ghost" size="sm" onClick={() => setShowCode((v) => !v)}>
                  <CodeIcon data-icon="inline-start" />
                  {showCode ? "Скрыть код" : "Код"}
                </Button>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => {
                    navigator.clipboard?.writeText(code.trim())
                    toast.success("Код скопирован")
                  }}
                >
                  <CopyIcon />
                  <span className="sr-only">Скопировать код</span>
                </Button>
              </>
            )}
          </div>
          {showCode && code && (
            <pre
              // прокручиваемый код листается и с клавиатуры
              tabIndex={0}
              aria-label="Код примера"
              className={cn("max-h-[32rem] overflow-auto bg-muted/40 p-4 font-mono text-[13px] leading-relaxed outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset", !codeOnly && "border-t")}
            >
              <code>{code.trim()}</code>
            </pre>
          )}
        </>
      )}
    </div>
  )
}

/** Правила использования: «Делайте» / «Не делайте». */
export function Rules({ do: dos, dont }: { do: React.ReactNode[]; dont: React.ReactNode[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-xl border bg-card p-5">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-success">
          <CheckIcon className="size-4" /> Делайте
        </div>
        <ul className="flex flex-col gap-2 text-sm">
          {dos.map((d, i) => (
            <li key={i} className="flex gap-2">
              <span className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground" />
              {d}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl border bg-card p-5">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-warning">
          <XIcon className="size-4" /> Не делайте
        </div>
        <ul className="flex flex-col gap-2 text-sm">
          {dont.map((d, i) => (
            <li key={i} className="flex gap-2">
              <span className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground" />
              {d}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/** Таблица свойств/вариантов компонента. */
export function PropsTable({
  rows,
}: {
  rows: { name: string; values: string; note: string }[]
}) {
  return (
    <div className="@container min-w-0 rounded-xl border bg-card">
      {/* Широкий контейнер — таблица */}
      <table className="w-full text-left text-sm @max-xl:hidden">
        <thead className="border-b bg-muted/40 text-xs text-muted-foreground">
          <tr>
            <th className="px-4 py-2.5 font-medium">Свойство</th>
            <th className="px-4 py-2.5 font-medium">Значения</th>
            <th className="px-4 py-2.5 font-medium">Назначение</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name} className="border-b last:border-0">
              <td className="px-4 py-2.5 font-mono text-xs">{r.name}</td>
              <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">{r.values}</td>
              <td className="px-4 py-2.5">{r.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* Узкий контейнер — список */}
      <dl className="divide-y @xl:hidden">
        {rows.map((r) => (
          <div key={r.name} className="flex flex-col gap-1 px-4 py-3 text-sm">
            <dt className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="font-mono text-xs font-medium">{r.name}</span>
              <span className="font-mono text-xs text-muted-foreground">{r.values}</span>
            </dt>
            <dd className="text-pretty">{r.note}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

/** Свойство компонента из типов TypeScript (virtual:mgc-props). */
export type ApiProp = { name: string; type: string; required: boolean; default?: string; doc?: string }

/** Таблица API компонента, собранная из типов: свойство, тип, значение по умолчанию, описание из JSDoc. */
export function ApiTable({ props, inherits, label }: { props: ApiProp[]; inherits: string[]; label: string }) {
  const extra = inherits.length > 0 && <p className="px-4 py-2.5 text-xs text-muted-foreground">Плюс {inherits.join(", ")}.</p>
  if (!props.length) {
    return <div className="rounded-xl border bg-card">{extra || <p className="px-4 py-2.5 text-sm text-muted-foreground">Без свойств.</p>}</div>
  }
  const name = (p: ApiProp) => (
    <span className="font-mono text-xs font-medium">
      {p.name}
      {p.required && <span className="ml-1.5 font-sans font-normal text-muted-foreground">обязательное</span>}
    </span>
  )
  return (
    <div className="@container min-w-0 rounded-xl border bg-card">
      <table className="w-full table-fixed text-left text-sm @max-2xl:hidden" aria-label={label}>
        <thead className="border-b bg-muted/40 text-xs text-muted-foreground">
          <tr>
            <th className="w-[22%] px-4 py-2.5 font-medium">Свойство</th>
            <th className="w-[30%] px-4 py-2.5 font-medium">Тип</th>
            <th className="w-[16%] px-4 py-2.5 font-medium">По умолчанию</th>
            <th className="px-4 py-2.5 font-medium">Описание</th>
          </tr>
        </thead>
        <tbody>
          {props.map((p) => (
            <tr key={p.name} className="border-b align-top last:border-0">
              <td className="break-words px-4 py-2.5">{name(p)}</td>
              <td className="break-words px-4 py-2.5 font-mono text-xs text-muted-foreground">{p.type}</td>
              <td className="break-words px-4 py-2.5 font-mono text-xs">{p.default ?? "—"}</td>
              <td className="whitespace-pre-line px-4 py-2.5 text-pretty">{p.doc ?? "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <dl className="divide-y @2xl:hidden" aria-label={label}>
        {props.map((p) => (
          <div key={p.name} className="flex flex-col gap-1 px-4 py-3 text-sm">
            <dt>{name(p)}</dt>
            <dd className="break-words font-mono text-xs text-muted-foreground">
              {p.type}
              {p.default !== undefined && <span className="text-foreground"> = {p.default}</span>}
            </dd>
            {p.doc && <dd className="whitespace-pre-line text-pretty">{p.doc}</dd>}
          </div>
        ))}
      </dl>
      {extra && <div className="border-t">{extra}</div>}
    </div>
  )
}

export function Mono({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded-sm bg-muted px-1 py-0.5 font-mono text-[0.85em]">{children}</code>
  )
}
