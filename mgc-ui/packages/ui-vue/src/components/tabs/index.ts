import { TabsContent as RekaTabsContent, TabsRoot, TabsTrigger as RekaTabsTrigger } from "reka-ui"

import { slotComponent } from "@/lib/simple"

export { default as TabsList } from "./TabsList.vue"

/* Классы — как у Tabs в React-ките (ui/tabs.tsx). Вкладки: v-model / default-value, orientation. */
export const Tabs = slotComponent("Tabs", TabsRoot, "tabs", "group/tabs flex min-w-0 gap-2 data-horizontal:flex-col")

export { tabsListVariants, type TabsListVariants } from "./variants"

export const TabsTrigger = slotComponent(
  "TabsTrigger",
  RekaTabsTrigger,
  "tabs-trigger",
  [
    "relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-1.5 py-0.5 text-sm font-medium whitespace-nowrap text-foreground/60 transition-all group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 aria-disabled:pointer-events-none aria-disabled:opacity-50 dark:text-muted-foreground dark:hover:text-foreground group-data-[variant=default]/tabs-list:data-active:shadow-sm group-data-[variant=line]/tabs-list:data-active:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent",
    "data-active:bg-background data-active:text-foreground dark:data-active:border-input dark:data-active:bg-input/30 dark:data-active:text-foreground",
    // MGC: линия активной вкладки — акцент модуля
    "after:absolute after:bg-module-strong after:opacity-0 after:transition-opacity group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-[-5px] group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-1 group-data-vertical/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100",
  ].join(" ")
)

export const TabsContent = slotComponent("TabsContent", RekaTabsContent, "tabs-content", "flex-1 text-sm outline-none")
