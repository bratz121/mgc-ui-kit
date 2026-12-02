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
  "fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0"
)
export const AlertDialogHeader = slotComponent(
  "AlertDialogHeader",
  "div",
  "alert-dialog-header",
  "grid grid-rows-[auto_1fr] place-items-center gap-1.5 text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-4 sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-left sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]"
)
export const AlertDialogFooter = slotComponent(
  "AlertDialogFooter",
  "div",
  "alert-dialog-footer",
  "-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end"
)
export const AlertDialogMedia = slotComponent(
  "AlertDialogMedia",
  "div",
  "alert-dialog-media",
  "mb-2 inline-flex size-10 items-center justify-center rounded-md bg-muted sm:group-data-[size=default]/alert-dialog-content:row-span-2 *:[svg:not([class*='size-'])]:size-6"
)
export const AlertDialogTitle = slotComponent(
  "AlertDialogTitle",
  RekaAlertDialogTitle,
  "alert-dialog-title",
  "font-heading text-base font-medium sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2"
)
export const AlertDialogDescription = slotComponent(
  "AlertDialogDescription",
  RekaAlertDialogDescription,
  "alert-dialog-description",
  "text-sm text-balance text-muted-foreground md:text-pretty *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground"
)

/* ── Sheet — выезжающая панель (на основе Dialog) ── */
export const Sheet = DialogRoot
export const SheetTrigger = DialogTrigger
export const SheetClose = DialogClose
export const SheetHeader = slotComponent("SheetHeader", "div", "sheet-header", "flex flex-col gap-0.5 p-4")
export const SheetFooter = slotComponent("SheetFooter", "div", "sheet-footer", "mt-auto flex flex-col gap-2 p-4")
export const SheetTitle = slotComponent("SheetTitle", DialogTitle, "sheet-title", "font-heading text-base font-medium text-foreground")
export const SheetDescription = slotComponent("SheetDescription", DialogDescription, "sheet-description", "text-sm text-muted-foreground")

/* ── HoverCard — карточка при наведении ── */
export const HoverCard = HoverCardRoot
export const HoverCardTrigger = RekaHoverCardTrigger
