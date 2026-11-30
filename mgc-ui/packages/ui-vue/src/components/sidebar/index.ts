import { slotComponent } from "@/lib/simple"

export { default as SidebarProvider } from "./SidebarProvider.vue"
export { default as Sidebar } from "./Sidebar.vue"
export { useSidebar, type SidebarContext } from "./context"

/**
 * Рабочая область справа от меню. В отличие от React-кита — <div>, а не <main>:
 * главный ориентир <main> ставит само приложение (иначе получается два <main>).
 */
export const SidebarInset = slotComponent("SidebarInset", "div", "sidebar-inset", "relative flex w-full min-w-0 flex-1 flex-col bg-background")
