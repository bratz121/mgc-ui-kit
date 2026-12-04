import { parts } from "./parts"

/* Рецепт field — общие классы React (src/components) и Vue (packages/ui-vue). */
export const field = parts({
  set: "flex flex-col gap-4 has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3",
  group: "group/field-group @container/field-group flex w-full flex-col gap-5 data-[slot=checkbox-group]:gap-3 *:data-[slot=field-group]:gap-4",
  base: "group/field flex w-full gap-2 data-[invalid=true]:text-warning",
  orientationHorizontal: "flex-row items-center has-[>[data-slot=field-content]]:items-start *:data-[slot=field-label]:flex-auto has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
  orientationResponsive: "flex-col *:w-full @md/field-group:flex-row @md/field-group:items-center @md/field-group:*:w-auto @md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:*:data-[slot=field-label]:flex-auto [&>.sr-only]:w-auto @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
  content: "group/field-content flex flex-1 flex-col gap-0.5 leading-snug",
  label: "flex w-fit items-center gap-2 text-sm font-medium group-data-[disabled=true]/field:opacity-50",
  separator: "relative -my-2 h-5 text-sm group-data-[variant=outline]/field-group:-mb-2",
  separatorContent: "relative mx-auto block w-fit bg-background px-2 text-muted-foreground",
  error: "ml-4 flex list-disc flex-col gap-1",
})
