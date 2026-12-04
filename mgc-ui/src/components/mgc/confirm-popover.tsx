/*
 * Подтверждение у кнопки: «Удалить заявку?» — рядом с действием, без модального окна. Образец — Popconfirm (Ant Design, Element Plus).
 * Для необратимого и массового — AlertDialog. Фокус при открытии — на «Отмена»: случайный Enter ничего не удалит.
 * onConfirm может вернуть промис — пока он идёт, кнопка показывает загрузку, окно закрывается после успеха.
 * Спецификация: docs/03-components.md → ConfirmPopover.
 */
import * as React from "react"
import { Loader2Icon, TriangleAlertIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"

import { confirmPopover } from "@/recipes/confirm-popover"
import { layout } from "@/recipes/layout"

export type ConfirmPopoverProps = {
  /** Кнопка, которую нужно подтвердить: <Button variant="outline">Удалить</Button>. */
  children: React.ReactElement
  /** Вопрос: «Удалить заявку ЗН-2026-00481?». */
  title: React.ReactNode
  /** Последствия: «Восстановить можно из корзины в течение 30 дней». */
  description?: React.ReactNode
  confirmLabel?: string
  cancelLabel?: string
  /** Опасное действие: кнопка подтверждения — destructive. */
  destructive?: boolean
  onConfirm: () => void | Promise<void>
  side?: "top" | "bottom" | "left" | "right"
}

export function ConfirmPopover({
  children,
  title,
  description,
  confirmLabel = "Да",
  cancelLabel = "Отмена",
  destructive,
  onConfirm,
  side = "top",
}: ConfirmPopoverProps) {
  const [open, setOpen] = React.useState(false)
  const [pending, setPending] = React.useState(false)
  const cancelRef = React.useRef<HTMLButtonElement>(null)

  async function confirm() {
    setPending(true)
    try {
      await onConfirm()
      setOpen(false)
    } finally {
      setPending(false)
    }
  }

  return (
    <Popover open={open} onOpenChange={(next) => { if (!pending) setOpen(next) }}>
      <PopoverTrigger render={children} />
      <PopoverContent side={side} initialFocus={cancelRef} className="w-80" data-slot="confirm-popover">
        <div className="flex gap-2.5">
          <TriangleAlertIcon aria-hidden className={confirmPopover.icon} />
          <div className={layout.stackTight}>
            <PopoverTitle className="text-pretty">{title}</PopoverTitle>
            {description && <PopoverDescription className="text-pretty">{description}</PopoverDescription>}
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <Button ref={cancelRef} size="sm" variant="outline" disabled={pending} onClick={() => setOpen(false)}>{cancelLabel}</Button>
          <Button size="sm" variant={destructive ? "destructive" : "default"} disabled={pending} onClick={confirm}>
            {pending && <Loader2Icon aria-hidden className="animate-spin" />}
            {confirmLabel}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}
