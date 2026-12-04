import { TabsContent as RekaTabsContent, TabsRoot, TabsTrigger as RekaTabsTrigger } from "reka-ui"

import { slotComponent } from "@/lib/simple"

import { tabs as tabsClasses } from "@kit/recipes/tabs"

export { default as TabsList } from "./TabsList.vue"

/* Классы — как у Tabs в React-ките (ui/tabs.tsx). Вкладки: v-model / default-value, orientation. */
export const Tabs = slotComponent("Tabs", TabsRoot, "tabs", tabsClasses.root)

export { tabsListVariants, type TabsListVariants } from "./variants"

export const TabsTrigger = slotComponent(
  "TabsTrigger",
  RekaTabsTrigger,
  "tabs-trigger",
  [
    tabsClasses.trigger,
    tabsClasses.triggerLine,
    tabsClasses.triggerActive,
    // MGC: линия активной вкладки графитовая
    tabsClasses.triggerAccent,
  ].join(" ")
)

export const TabsContent = slotComponent("TabsContent", RekaTabsContent, "tabs-content", "flex-1 text-sm outline-none")
