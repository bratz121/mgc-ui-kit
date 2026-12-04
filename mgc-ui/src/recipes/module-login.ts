import { parts } from "./parts"

/* Рецепт moduleLogin — общие классы React (src/components) и Vue (packages/ui-vue). */
export const moduleLogin = parts({
  glowLines: "pointer-events-none absolute inset-0 size-full stroke-module-mark",
  root: "dark relative isolate flex min-h-svh w-full items-center justify-center overflow-hidden bg-black p-4 text-foreground",
  glow: "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,color-mix(in_oklch,var(--module-mark)_18%,transparent),transparent_55%)]",
  support: "absolute top-4 right-4 z-10 flex flex-col items-center gap-0.5",
})
