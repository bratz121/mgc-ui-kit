import {
  DialogClose as RekaDialogClose,
  DialogDescription as RekaDialogDescription,
  DialogOverlay as RekaDialogOverlay,
  DialogPortal as RekaDialogPortal,
  DialogRoot,
  DialogTitle as RekaDialogTitle,
  DialogTrigger as RekaDialogTrigger,
} from "reka-ui"

import { slotComponent } from "@/lib/simple"

export { default as DialogContent } from "./DialogContent.vue"

/** Корень диалога — Reka DialogRoot: v-model:open, :default-open. */
export const Dialog = DialogRoot
/** Триггер: <DialogTrigger as-child><Button>…</Button></DialogTrigger>. */
export const DialogTrigger = RekaDialogTrigger
export const DialogClose = RekaDialogClose

export const DialogPortal = RekaDialogPortal
/** Затемнение под окном. DialogContent ставит его сам; отдельно — только для своего окна. */
export const DialogOverlay = slotComponent(
  "DialogOverlay",
  RekaDialogOverlay,
  "dialog-overlay",
  "fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0"
)

export const DialogHeader = slotComponent("DialogHeader", "div", "dialog-header", "flex flex-col gap-2")
export const DialogFooter = slotComponent(
  "DialogFooter",
  "div",
  "dialog-footer",
  "-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 sm:flex-row sm:justify-end"
)
export const DialogTitle = slotComponent("DialogTitle", RekaDialogTitle, "dialog-title", "font-heading text-base leading-none font-medium")
export const DialogDescription = slotComponent(
  "DialogDescription",
  RekaDialogDescription,
  "dialog-description",
  "text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground"
)
