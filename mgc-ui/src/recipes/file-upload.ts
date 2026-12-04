import { parts } from "./parts"

/* Рецепт fileUpload — общие классы React (src/components) и Vue (packages/ui-vue). */
export const fileUpload = parts({
  thumb: "size-10 shrink-0 rounded-md border object-cover",
  dropzone: "flex flex-col items-center gap-2 rounded-lg border border-dashed border-input px-4 py-6 text-center transition-colors has-aria-invalid:border-warning data-over:border-primary data-over:bg-muted",
  pickButton: "cursor-pointer peer-focus-visible:border-ring peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50 peer-disabled:pointer-events-none",
  errors: "flex flex-col gap-1 text-sm break-words text-warning",
  list: "flex flex-col rounded-lg border",
})
