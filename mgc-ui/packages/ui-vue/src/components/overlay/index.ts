import {
  AlertDialogDescription as RekaAlertDialogDescription,
  AlertDialogOverlay as RekaAlertDialogOverlay,
  AlertDialogPortal as RekaAlertDialogPortal,
  AlertDialogRoot,
  AlertDialogTitle as RekaAlertDialogTitle,
  AlertDialogTrigger as RekaAlertDialogTrigger,
  DialogClose,
  DialogDescription,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
  HoverCardRoot,
  HoverCardTrigger as RekaHoverCardTrigger,
} from "reka-ui"

import { slotComponent } from "@/lib/simple"

import { alertDialog } from "@kit/recipes/alert-dialog"
import { sheet as sheetClasses } from "@kit/recipes/sheet"
import { drawer } from "@kit/recipes/drawer"

export { default as AlertDialogContent } from "./AlertDialogContent.vue"
export { default as AlertDialogAction } from "./AlertDialogAction.vue"
export { default as AlertDialogCancel } from "./AlertDialogCancel.vue"
export { default as SheetContent } from "./SheetContent.vue"
export { default as HoverCardContent } from "./HoverCardContent.vue"
export { default as ScrollArea } from "./ScrollArea.vue"
export { default as ScrollBar } from "./ScrollBar.vue"

/* ── AlertDialog — классы как в React-ките (ui/alert-dialog.tsx) ── */
export const AlertDialog = AlertDialogRoot
export const AlertDialogTrigger = RekaAlertDialogTrigger
export const AlertDialogPortal = RekaAlertDialogPortal
export const AlertDialogOverlay = slotComponent(
  "AlertDialogOverlay",
  RekaAlertDialogOverlay,
  "alert-dialog-overlay",
  alertDialog.overlay
)
export const AlertDialogHeader = slotComponent(
  "AlertDialogHeader",
  "div",
  "alert-dialog-header",
  alertDialog.header
)
export const AlertDialogFooter = slotComponent(
  "AlertDialogFooter",
  "div",
  "alert-dialog-footer",
  alertDialog.footer
)
export const AlertDialogMedia = slotComponent(
  "AlertDialogMedia",
  "div",
  "alert-dialog-media",
  alertDialog.media
)
export const AlertDialogTitle = slotComponent(
  "AlertDialogTitle",
  RekaAlertDialogTitle,
  "alert-dialog-title",
  alertDialog.title
)
export const AlertDialogDescription = slotComponent(
  "AlertDialogDescription",
  RekaAlertDialogDescription,
  "alert-dialog-description",
  alertDialog.description
)

/* ── Sheet — выезжающая панель (на основе Dialog) ── */
export const Sheet = DialogRoot
export const SheetTrigger = DialogTrigger
export const SheetClose = DialogClose
export const SheetHeader = slotComponent("SheetHeader", "div", "sheet-header", sheetClasses.header)
export const SheetFooter = slotComponent("SheetFooter", "div", "sheet-footer", sheetClasses.footer)
export const SheetTitle = slotComponent("SheetTitle", DialogTitle, "sheet-title", drawer.title)
export const SheetDescription = slotComponent("SheetDescription", DialogDescription, "sheet-description", "text-sm text-muted-foreground")

/* ── HoverCard — карточка при наведении ── */
export const HoverCard = HoverCardRoot
export const HoverCardTrigger = RekaHoverCardTrigger
