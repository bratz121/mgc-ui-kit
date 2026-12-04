import { inject, type InjectionKey, type Ref } from "vue"

export type SidebarContext = {
  state: Ref<"expanded" | "collapsed">
  open: Ref<boolean>
  setOpen: (v: boolean) => void
  openMobile: Ref<boolean>
  setOpenMobile: (v: boolean) => void
  isMobile: Ref<boolean>
  toggleSidebar: () => void
}

export const SIDEBAR_KEY: InjectionKey<SidebarContext> = Symbol("mgc-sidebar")

/** Состояние бокового меню (внутри SidebarProvider). */
export function useSidebar(): SidebarContext {
  const ctx = inject(SIDEBAR_KEY, null)
  if (!ctx) throw new Error("useSidebar: компонент должен быть внутри SidebarProvider")
  return ctx
}
