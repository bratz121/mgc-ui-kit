import { parts } from "./parts"

/* Рецепт actionButtons — общие классы React (src/components) и Vue (packages/ui-vue). */
export const actionButtons = parts({
  holdButton: "relative touch-none overflow-hidden select-none",
  holdProgress: "absolute inset-y-0 left-0 bg-current opacity-15",
})
