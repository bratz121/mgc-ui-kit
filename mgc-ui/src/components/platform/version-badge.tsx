import * as React from "react"
import { CheckIcon, CopyIcon, ExternalLinkIcon } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

/*
 * Плашка версии приложения — одна на все модули, в одном месте:
 *   последняя строка бокового меню, под пользователем — PlatformSidebar ставит её сам (проп version);
 *   экраны без меню (вход, терминал участка) — <VersionBadge /> внизу экрана по центру.
 * В шапку и в контент страниц версия не ставится.
 *
 * Метка среды показывается только вне рабочей системы: «Тест», «Разработка» —
 * чтобы никто не внёс реальные данные в тестовую базу.
 * Спецификация: docs/04-patterns.md → «Версия приложения».
 */

export type AppEnvironment = "production" | "test" | "development"

export type VersionInfo = {
  /** Версия из package.json без «v»: «2.4.1». Руками не пишется — подставляется при сборке. */
  version: string
  /** Название приложения — в окне и в тексте для поддержки. */
  appName?: string
  /** Среда. production — без метки. */
  environment?: AppEnvironment
  /** Дата сборки, ISO: new Date().toISOString() в момент сборки. */
  buildDate?: string
  /** Короткий хеш коммита. */
  commit?: string
  /** Ссылка на список изменений — «Что нового». */
  changelogUrl?: string
}

const ENVIRONMENT: Record<AppEnvironment, { label: string; className?: string }> = {
  production: { label: "Рабочая" },
  test: { label: "Тест", className: "bg-warning-soft text-warning" },
  development: { label: "Разработка", className: "bg-info-soft text-info" },
}

function formatBuildDate(iso: string) {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" })
}

/** Копирование с запасным способом: во внутренней сети по http navigator.clipboard недоступен. */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const area = document.createElement("textarea")
    area.value = text
    area.style.cssText = "position:fixed;opacity:0"
    document.body.append(area)
    area.select()
    const ok = document.execCommand("copy")
    area.remove()
    return ok
  }
}

export function VersionBadge({
  version,
  appName,
  environment = "production",
  buildDate,
  commit,
  changelogUrl,
  compact = false,
  side = "top",
  className,
}: VersionInfo & {
  /** Узкий вид для свёрнутого меню: метка среды под номером. */
  compact?: boolean
  side?: React.ComponentProps<typeof PopoverContent>["side"]
  className?: string
}) {
  const [copied, setCopied] = React.useState<"ok" | "fail" | null>(null)
  const env = ENVIRONMENT[environment]
  const rows: [string, string][] = [
    ...(appName ? [["Система", appName] as [string, string]] : []),
    ["Версия", version],
    ["Среда", env.label],
    ...(buildDate ? [["Сборка", formatBuildDate(buildDate)] as [string, string]] : []),
    ...(commit ? [["Коммит", commit] as [string, string]] : []),
  ]

  return (
    <Popover onOpenChange={(open) => open && setCopied(null)}>
      <PopoverTrigger
        render={
          <button
            type="button"
            data-app-version={version}
            className={cn(
              "inline-flex min-h-7 items-center justify-center gap-1.5 rounded-md px-2 text-[13px] text-muted-foreground tabular-nums transition-colors outline-none hover:bg-foreground/8 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:min-h-11",
              compact && "flex-col gap-0.5 px-1 py-1 text-xs leading-tight",
              className
            )}
          />
        }
      >
        <span className="sr-only">Версия приложения </span>
        <span>v{version}</span>{" "}
        {env.className && (
          <span className={cn("rounded-sm px-1.5 py-0.5 text-xs leading-none font-medium", compact && "px-1", env.className)}>
            {compact && environment === "development" ? "Разраб." : env.label}
          </span>
        )}
      </PopoverTrigger>
      <PopoverContent side={side} align={compact ? "end" : "center"} className="w-72 gap-3">
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
          {rows.map(([name, value]) => (
            <React.Fragment key={name}>
              <dt className="text-muted-foreground">{name}</dt>
              <dd className="min-w-0 text-right font-medium break-words tabular-nums">{value}</dd>
            </React.Fragment>
          ))}
        </dl>
        <div className="flex flex-col gap-1.5">
          <Button
            variant="outline"
            size="sm"
            onClick={async () => setCopied((await copyText(rows.map(([n, v]) => `${n}: ${v}`).join("\n"))) ? "ok" : "fail")}
          >
            {copied === "ok" ? <CheckIcon data-icon="inline-start" /> : <CopyIcon data-icon="inline-start" />}
            {copied === "ok" ? "Скопировано" : "Скопировать для поддержки"}
          </Button>
          {changelogUrl && (
            <Button variant="ghost" size="sm" nativeButton={false} render={<a href={changelogUrl} target="_blank" rel="noopener noreferrer" />}>
              <ExternalLinkIcon data-icon="inline-start" />
              Что нового
            </Button>
          )}
          <span role="status" className="text-center text-xs text-destructive empty:hidden">
            {copied === "fail" ? "Не удалось скопировать — продиктуйте номер версии" : ""}
          </span>
        </div>
      </PopoverContent>
    </Popover>
  )
}
