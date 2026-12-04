import { parts } from "./parts"

/* Рецепт platformHeader — общие классы React (src/components) и Vue (packages/ui-vue). */
export const platformHeader = parts({
  root: "sticky top-0 z-10 flex h-16 shrink-0 items-center gap-3 border-b bg-background/90 pr-[max(1rem,env(safe-area-inset-right))] pl-[max(1rem,env(safe-area-inset-left))] backdrop-blur md:px-6",
  title: "min-w-0 truncate text-lg font-medium",
  actions: "ml-auto flex items-center gap-2",
})
