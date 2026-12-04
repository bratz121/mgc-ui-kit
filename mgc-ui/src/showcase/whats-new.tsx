/*
 * «Что нового»: после каждого коммита и перезапуска витрина показывает, что изменилось с прошлого захода.
 * Источники — CHANGELOG.md (записи разделов) и каталог сборки (новые компоненты); руками ничего не ведём.
 * Что уже видели — в localStorage этого браузера. Первый заход: новыми считаются только записи «В разработке».
 */
import * as React from "react"
import { SparklesIcon } from "lucide-react"
import { toast } from "sonner"
import changelog from "../../CHANGELOG.md?raw"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { KIT_COMPONENTS } from "@/showcase/kit-components"

type ChangeItem = { id: string; title: string; body: string }
type ChangeSection = { title: string; items: ChangeItem[] }

/** Разделы CHANGELOG: «## В разработке», «## 0.13.0 — …»; запись — пункт верхнего уровня «- **Заголовок.** текст». */
function parseChangelog(text: string, limit = 4): ChangeSection[] {
  const sections: ChangeSection[] = []
  let item: ChangeItem | undefined
  for (const line of text.replace(/\r\n/g, "\n").split("\n")) {
    const heading = /^## (.+)$/.exec(line)
    if (heading) {
      if (sections.length === limit) break
      sections.push({ title: heading[1].trim(), items: [] })
      item = undefined
      continue
    }
    const section = sections.at(-1)
    if (!section) continue
    const bullet = /^- (.+)$/.exec(line)
    if (bullet) {
      const bold = /^\*\*(.+?)\*\*\s*(.*)$/.exec(bullet[1])
      const title = (bold ? bold[1] : bullet[1]).replace(/\.$/, "")
      item = { id: `${section.title}::${title}`, title, body: bold ? bold[2] : "" }
      section.items.push(item)
    } else if (item && /^\s{2,}\S/.test(line)) {
      item.body += " " + line.trim()
    }
  }
  return sections
}

const SECTIONS = parseChangelog(changelog)
const ALL_ITEMS = SECTIONS.flatMap((section) => section.items)
const SEEN_CHANGES = "mgc-ui-seen-changes"
const SEEN_COMPONENTS = "mgc-ui-seen-components"

function readSet(key: string): Set<string> | undefined {
  try {
    const raw = localStorage.getItem(key)
    return raw ? new Set(JSON.parse(raw) as string[]) : undefined
  } catch {
    return undefined
  }
}
function writeSet(key: string, values: Iterable<string>) {
  try { localStorage.setItem(key, JSON.stringify([...values])) } catch { /* приватный режим — просто не запоминаем */ }
}

/** Что изменилось с прошлого захода. Первый заход: новыми считаются записи «В разработке», компоненты — уже знакомы. */
function readFresh() {
  const stored = readSet(SEEN_CHANGES)
  const seenChanges = stored ?? new Set(ALL_ITEMS.filter((item) => !item.id.startsWith("В разработке::")).map((item) => item.id))
  const seenComponents = readSet(SEEN_COMPONENTS)
  return {
    /** Уже заходили — есть с чем сравнивать: только тогда показываем уведомление. */
    returning: stored !== undefined,
    changes: new Set(ALL_ITEMS.filter((item) => !seenChanges.has(item.id)).map((item) => item.id)),
    components: seenComponents ? KIT_COMPONENTS.filter((entry) => !seenComponents.has(entry.name)).map((entry) => entry.name) : [],
  }
}

/** Текст записи: `код` — моноширинным, остальное как есть. */
function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`)/).map((part, i) => part.startsWith("`") && part.endsWith("`")
        ? <code key={i} className="rounded bg-muted px-1 py-0.5 font-mono text-[0.85em]">{part.slice(1, -1)}</code>
        : <React.Fragment key={i}>{part.replace(/\*\*/g, "")}</React.Fragment>)}
    </>
  )
}

const dateFormat = new Intl.DateTimeFormat("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" })

export function WhatsNew({ onOpenComponent }: { onOpenComponent: (name: string) => void }) {
  const [fresh, setFresh] = React.useState(readFresh)
  const [open, setOpen] = React.useState(false)
  const toastId = React.useRef<string | number>(undefined)
  const count = fresh.changes.size + fresh.components.length

  const markSeen = React.useCallback(() => {
    writeSet(SEEN_CHANGES, ALL_ITEMS.map((item) => item.id))
    writeSet(SEEN_COMPONENTS, KIT_COMPONENTS.map((entry) => entry.name))
  }, [])

  // после перезапуска с новыми изменениями — одно уведомление со ссылкой на панель
  React.useEffect(() => {
    if (!count) {
      markSeen()
      return
    }
    // первый заход — сравнивать не с чем: счётчик на кнопке есть, уведомления нет
    if (!fresh.returning) return
    const id = (toastId.current = toast("Обновление витрины", {
      description: `С прошлого захода: ${count.toLocaleString("ru-RU")} ${plural(count, "новое изменение", "новых изменения", "новых изменений")}.`,
      action: { label: "Посмотреть", onClick: () => onOpenChange(true) },
      duration: 10_000,
    }))
    return () => { toast.dismiss(id) }
    // показываем один раз при загрузке
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function onOpenChange(next: boolean) {
    setOpen(next)
    if (next && toastId.current !== undefined) toast.dismiss(toastId.current)
    // закрыли панель — всё прочитано: бейдж и пометки «Новое» гаснут до следующего обновления
    if (!next) {
      markSeen()
      setFresh({ returning: true, changes: new Set(), components: [] })
    }
  }

  const build = dateFormat.format(new Date(__BUILD_DATE__))
  const commit = __COMMIT__.hash ? `коммит ${__COMMIT__.hash}${__COMMIT__.dirty ? " + несохранённые правки" : ""}` : "без git"

  return (
    <>
      <Button variant="outline" size="lg" className="relative" onClick={() => onOpenChange(true)}>
        <SparklesIcon data-icon="inline-start" />
        {/* имя кнопки — из видимого текста («Что нового 14»): так его требует axe (label-content-name-mismatch) */}
        <span className="max-xl:sr-only">Что нового</span>
        {count > 0 && (
          <span className="ml-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-foreground px-1.5 text-[11px] font-semibold text-background tabular-nums">
            {count > 99 ? "99+" : count}
          </span>
        )}
      </Button>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent side="right" className="w-full gap-0 data-[side=right]:sm:max-w-lg">
          <SheetHeader className="border-b">
            <SheetTitle>Что нового</SheetTitle>
            <SheetDescription>Версия {__KIT_VERSION__} · сборка {build} · {commit}</SheetDescription>
          </SheetHeader>
          <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto p-4">
            {fresh.components.length > 0 && (
              <section aria-labelledby="whats-new-components" className="flex flex-col gap-2">
                <h3 id="whats-new-components" className="text-sm font-semibold">Новые компоненты · {fresh.components.length}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {fresh.components.map((name) => (
                    <Button key={name} size="sm" variant="outline" className="font-mono" onClick={() => { onOpenChange(false); onOpenComponent(name) }}>{name}</Button>
                  ))}
                </div>
              </section>
            )}
            {SECTIONS.map((section) => (
              <section key={section.title} aria-label={section.title} className="flex flex-col gap-2">
                <h3 className="text-sm font-semibold text-muted-foreground">{section.title}</h3>
                <ul className="flex flex-col gap-3">
                  {section.items.map((item) => (
                    <li key={item.id} className="flex flex-col gap-1 rounded-lg border p-3 text-sm">
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-medium text-pretty"><Inline text={item.title} /></span>
                        {fresh.changes.has(item.id) && <Badge variant="secondary" className="shrink-0">Новое</Badge>}
                      </div>
                      {item.body && <p className="text-pretty text-muted-foreground"><Inline text={item.body} /></p>}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}

function plural(n: number, one: string, few: string, many: string) {
  const mod10 = n % 10, mod100 = n % 100
  if (mod10 === 1 && mod100 !== 11) return one
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few
  return many
}
