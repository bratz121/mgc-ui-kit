import { parts } from "./parts"

/* Рецепт label — общие классы React (src/components) и Vue (packages/ui-vue). */
export const label = parts({
  root: "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
})
