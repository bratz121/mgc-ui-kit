import { Primitive } from "reka-ui"

import Input from "@/components/input/Input.vue"
import { Separator } from "@/components/misc"
import { slotComponent } from "@/lib/simple"

export { default as SidebarProvider } from "./SidebarProvider.vue"
export { default as Sidebar } from "./Sidebar.vue"
export { default as SidebarTrigger } from "./SidebarTrigger.vue"
export { default as SidebarRail } from "./SidebarRail.vue"
export { default as SidebarMenuButton } from "./SidebarMenuButton.vue"
export { default as SidebarMenuAction } from "./SidebarMenuAction.vue"
export { default as SidebarMenuSkeleton } from "./SidebarMenuSkeleton.vue"
export { default as SidebarMenuSubButton } from "./SidebarMenuSubButton.vue"
export { useSidebar, type SidebarContext } from "./context"

/** Часть меню: тег + data-slot + data-sidebar (по нему работают селекторы внутри меню). */
const part = (name: string, tag: Parameters<typeof slotComponent>[1], id: string, base: string, defaults: Record<string, unknown> = {}) =>
  slotComponent(name, tag, `sidebar-${id}`, base, { "data-sidebar": id, ...defaults })

/**
 * Рабочая область справа от меню. В отличие от React-кита — <div>, а не <main>:
 * главный ориентир <main> ставит само приложение (иначе получается два <main>).
 */
export const SidebarInset = slotComponent(
  "SidebarInset",
  "div",
  "sidebar-inset",
  "relative flex w-full min-w-0 flex-1 flex-col bg-background md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2"
)
export const SidebarInput = part("SidebarInput", Input, "input", "h-8 w-full bg-background shadow-none")
export const SidebarHeader = part("SidebarHeader", "div", "header", "flex flex-col gap-2 p-2")
export const SidebarFooter = part("SidebarFooter", "div", "footer", "flex flex-col gap-2 p-2")
export const SidebarSeparator = part("SidebarSeparator", Separator, "separator", "mx-2 w-auto bg-sidebar-border")
export const SidebarContent = part(
  "SidebarContent",
  "div",
  "content",
  "no-scrollbar flex min-h-0 flex-1 flex-col gap-0 overflow-auto group-data-[collapsible=icon]:overflow-hidden"
)
export const SidebarGroup = part("SidebarGroup", "div", "group", "relative flex w-full min-w-0 flex-col p-2")
/** as / as-child — другой тег (в React-ките — render). */
export const SidebarGroupLabel = part(
  "SidebarGroupLabel",
  Primitive,
  "group-label",
  "flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium text-sidebar-foreground/70 ring-sidebar-ring outline-hidden transition-[margin,opacity] duration-200 ease-linear group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0 focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
  { as: "div" }
)
export const SidebarGroupAction = part(
  "SidebarGroupAction",
  Primitive,
  "group-action",
  "absolute top-3.5 right-3 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground ring-sidebar-ring outline-hidden transition-transform group-data-[collapsible=icon]:hidden after:absolute after:-inset-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 md:after:hidden [&>svg]:size-4 [&>svg]:shrink-0",
  { as: "button" }
)
export const SidebarGroupContent = part("SidebarGroupContent", "div", "group-content", "w-full text-sm")
export const SidebarMenu = part("SidebarMenu", "ul", "menu", "flex w-full min-w-0 flex-col gap-0")
export const SidebarMenuItem = part("SidebarMenuItem", "li", "menu-item", "group/menu-item relative")
export const SidebarMenuBadge = part(
  "SidebarMenuBadge",
  "div",
  "menu-badge",
  "pointer-events-none absolute right-1 flex h-5 min-w-5 items-center justify-center rounded-md px-1 text-xs font-medium text-sidebar-foreground tabular-nums select-none group-data-[collapsible=icon]:hidden peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[size=default]/menu-button:top-1.5 peer-data-[size=lg]/menu-button:top-2.5 peer-data-[size=sm]/menu-button:top-1 peer-data-active/menu-button:text-sidebar-accent-foreground"
)
export const SidebarMenuSub = part(
  "SidebarMenuSub",
  "ul",
  "menu-sub",
  "mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l border-sidebar-border px-2.5 py-0.5 group-data-[collapsible=icon]:hidden"
)
export const SidebarMenuSubItem = part("SidebarMenuSubItem", "li", "menu-sub-item", "group/menu-sub-item relative")
