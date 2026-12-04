import { parts } from "./parts"

/* Рецепт alert — общие классы React (src/components) и Vue (packages/ui-vue). */
export const alert = parts({
  base: "group/alert relative grid w-full gap-0.5 rounded-lg border px-2.5 py-2 text-left text-sm has-data-[slot=alert-action]:relative has-data-[slot=alert-action]:pr-18 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4",
  variantDestructive: "bg-card text-destructive *:data-[slot=alert-description]:text-destructive/90 *:[svg]:text-current",
  variantSuccess: "border-transparent bg-success-soft text-success *:data-[slot=alert-description]:text-foreground/80",
  variantWarning: "border-transparent bg-warning-soft text-warning *:data-[slot=alert-description]:text-foreground/80",
  variantInfo: "border-transparent bg-info-soft text-info *:data-[slot=alert-description]:text-foreground/80",
  variantCritical: "border-transparent bg-destructive-soft text-destructive *:data-[slot=alert-description]:text-foreground/80",
  title: "font-medium group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground",
  description: "text-sm text-balance text-muted-foreground md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
})
