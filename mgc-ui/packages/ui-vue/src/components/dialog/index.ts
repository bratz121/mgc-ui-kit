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

import { alertDialog } from "@kit/recipes/alert-dialog"
import { dialog as dialogClasses } from "@kit/recipes/dialog"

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
  alertDialog.overlay
)

export const DialogHeader = slotComponent("DialogHeader", "div", "dialog-header", "flex flex-col gap-2")
export const DialogFooter = slotComponent(
  "DialogFooter",
  "div",
  "dialog-footer",
  dialogClasses.footer
)
export const DialogTitle = slotComponent("DialogTitle", RekaDialogTitle, "dialog-title", dialogClasses.title)
export const DialogDescription = slotComponent(
  "DialogDescription",
  RekaDialogDescription,
  "dialog-description",
  dialogClasses.description
)
