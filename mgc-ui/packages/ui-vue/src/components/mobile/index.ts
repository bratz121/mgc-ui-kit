import { slotComponent } from "@/lib/simple"

export { default as MobileHeader } from "./MobileHeader.vue"
export { default as BottomNav } from "./BottomNav.vue"
export { default as Fab } from "./Fab.vue"
export { default as ChipScroller } from "./ChipScroller.vue"
export { default as MobileSection } from "./MobileSection.vue"
export { default as Numpad } from "./Numpad.vue"
export { default as KpiHero } from "./KpiHero.vue"
export { default as MobileListItem } from "./MobileListItem.vue"
export { default as SwipeRow } from "./SwipeRow.vue"
export { default as ChoiceTiles } from "./ChoiceTiles.vue"
export { default as QuantityPad } from "./QuantityPad.vue"
export { default as ElapsedTimer } from "./ElapsedTimer.vue"
export type { BottomNavItem, ChipOption, ChoiceTile, KpiHeroMetric, MobileTone, SwipeAction } from "./types"

/** Нижняя панель действий экрана: кнопки ≥ 44px поровну делят ширину. */
export const ActionBar = slotComponent(
  "ActionBar",
  "div",
  "action-bar",
  "sticky bottom-0 z-10 flex shrink-0 gap-2 border-t bg-background/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur [&>*]:min-h-11 [&>*]:flex-1"
)
