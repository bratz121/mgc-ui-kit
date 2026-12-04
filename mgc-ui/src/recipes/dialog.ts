import { parts } from "./parts"

/* Рецепт dialog — общие классы React (src/components) и Vue (packages/ui-vue). */
export const dialog = parts({
  footer: "-mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t bg-muted/50 p-4 sm:flex-row sm:justify-end",
  title: "font-heading text-base leading-none font-medium",
  description: "text-sm text-muted-foreground *:[a]:underline *:[a]:underline-offset-3 *:[a]:hover:text-foreground",
})
