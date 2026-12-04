import { parts } from "./parts"

/* Рецепт mobile — общие классы React (src/components) и Vue (packages/ui-vue). */
export const mobile = parts({
  header: "sticky top-0 z-10 flex min-h-14 shrink-0 items-center gap-1 border-b bg-background/95 px-1 pt-[env(safe-area-inset-top)] backdrop-blur",
  headerText: "flex min-w-0 flex-1 flex-col py-2",
  headerTitle: "truncate text-base leading-tight font-semibold",
  bottomNav: "sticky bottom-0 z-10 grid shrink-0 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur",
})
