/*
 * Экран результата: 404, нет доступа, ошибка сервера, нет связи с оборудованием, успех, пусто.
 * Образец — Result в Ant Design и Element Plus. Ошибки — янтарные (warning): красный в ките — только «Критично».
 * Своя картинка — проп illustration (например, иллюстрация из набора «пустых состояний»), иначе — значок в круге.
 * Спецификация: docs/03-components.md → ResultState.
 */
import * as React from "react"
import { CircleCheckIcon, InboxIcon, LockIcon, SearchXIcon, ServerCrashIcon, UnplugIcon, type LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

export type ResultStatus = "404" | "403" | "500" | "offline" | "success" | "empty"

const PRESET: Record<ResultStatus, { icon: LucideIcon; title: string; description: string; tone: string }> = {
  "404": { icon: SearchXIcon, title: "Страница не найдена", description: "Возможно, ссылка устарела или страницу перенесли.", tone: "bg-muted text-muted-foreground" },
  "403": { icon: LockIcon, title: "Нет доступа", description: "У вашей роли нет прав на этот раздел. Обратитесь к администратору модуля.", tone: "bg-muted text-muted-foreground" },
  "500": { icon: ServerCrashIcon, title: "Ошибка сервера", description: "Мы уже знаем о проблеме. Попробуйте обновить страницу через минуту.", tone: "bg-warning-soft text-warning" },
  offline: { icon: UnplugIcon, title: "Нет связи с оборудованием", description: "Данные не обновляются. Проверьте подключение терминала к сети цеха.", tone: "bg-warning-soft text-warning" },
  success: { icon: CircleCheckIcon, title: "Готово", description: "Изменения сохранены.", tone: "bg-success-soft text-success" },
  empty: { icon: InboxIcon, title: "Здесь пока пусто", description: "Когда появятся записи, они будут здесь.", tone: "bg-muted text-muted-foreground" },
}

export type ResultStateProps = {
  status: ResultStatus
  /** Заголовок вместо стандартного. */
  title?: React.ReactNode
  /** Пояснение вместо стандартного. */
  description?: React.ReactNode
  /** Кнопки: «На главную», «Повторить». */
  actions?: React.ReactNode
  /** Своя картинка вместо значка. */
  illustration?: React.ReactNode
  /** Код ошибки для поддержки: «ID запроса 7f3a…». */
  details?: React.ReactNode
  className?: string
}

export function ResultState({ status, title, description, actions, illustration, details, className }: ResultStateProps) {
  const preset = PRESET[status]
  const Icon = preset.icon
  const id = React.useId()
  const problem = status === "500" || status === "offline"
  return (
    <section
      data-slot="result-state"
      data-status={status}
      aria-labelledby={`${id}-title`}
      role={problem ? "alert" : undefined}
      className={cn("mx-auto flex w-full max-w-lg flex-col items-center gap-4 px-4 py-10 text-center", className)}
    >
      {illustration ?? (
        <span aria-hidden className={cn("flex size-20 items-center justify-center rounded-full", preset.tone)}>
          <Icon className="size-9" strokeWidth={1.75} />
        </span>
      )}
      <div className="flex flex-col gap-1.5">
        {/^\d+$/.test(status) && <p aria-hidden className="font-mono text-sm font-medium text-muted-foreground tabular-nums">{status}</p>}
        <h2 id={`${id}-title`} className="text-xl font-semibold tracking-tight text-balance">{title ?? preset.title}</h2>
        <p className="text-sm text-pretty text-muted-foreground">{description ?? preset.description}</p>
      </div>
      {actions && <div className="flex flex-wrap justify-center gap-2">{actions}</div>}
      {details && <p className="font-mono text-xs break-all text-muted-foreground">{details}</p>}
    </section>
  )
}
