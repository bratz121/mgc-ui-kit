import { inject, type ComputedRef, type InjectionKey } from "vue"

export type SwipeDirection = "up" | "down" | "left" | "right"
export type DrawerContext = ComputedRef<{ hasSnapPoints: boolean; modal: boolean | "trap-focus"; showSwipeHandle: boolean; swipeDirection: SwipeDirection }>
export const DRAWER_KEY: InjectionKey<DrawerContext> = Symbol("mgc-drawer")

export function useDrawer() {
  const ctx = inject(DRAWER_KEY, null)
  if (!ctx) throw new Error("DrawerContent должен быть внутри Drawer")
  return ctx
}
