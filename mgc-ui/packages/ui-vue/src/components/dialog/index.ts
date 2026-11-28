import {
  DialogClose as RekaDialogClose,
  DialogDescription as RekaDialogDescription,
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
