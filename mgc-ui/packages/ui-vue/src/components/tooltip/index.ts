import { TooltipProvider as RekaTooltipProvider, TooltipRoot, TooltipTrigger as RekaTooltipTrigger } from "reka-ui"

export { default as TooltipContent } from "./TooltipContent.vue"

/** Подсказки работают внутри TooltipProvider (SidebarProvider ставит его сам). */
export const TooltipProvider = RekaTooltipProvider
export const Tooltip = TooltipRoot
/** Триггер: <TooltipTrigger as-child><Button>…</Button></TooltipTrigger>. */
export const TooltipTrigger = RekaTooltipTrigger
