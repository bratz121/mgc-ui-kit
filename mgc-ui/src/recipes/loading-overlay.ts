import { parts } from "./parts"

/* Рецепт loadingOverlay — общие классы React (src/components) и Vue (packages/ui-vue). */
export const loadingOverlay = parts({
  root: "absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 rounded-[inherit] bg-background/50 backdrop-blur-[1px]",
  spinner: "size-6 animate-spin text-muted-foreground motion-reduce:animate-none",
})
