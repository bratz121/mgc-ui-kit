import { parts } from "./parts"

/* Рецепт stepper — общие классы React (src/components) и Vue (packages/ui-vue). */
export const stepper = parts({
  marker: "flex size-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold tabular-nums [&_svg]:size-4",
  markerCurrent: "border-2 border-primary bg-background text-foreground",
  markerSkipped: "border-dashed border-muted-foreground bg-background text-muted-foreground",
  text: "flex min-w-0 flex-col gap-0.5 pt-1.5 text-left",
  step: "group/step relative min-w-0 pb-5 last:pb-0",
  stepRow: "@2xl:flex-1 @2xl:pr-4 @2xl:pb-0 @2xl:last:pr-0",
  connector: "absolute top-9 bottom-1 left-4 w-px -translate-x-1/2 group-last/step:hidden",
  connectorRow: "@2xl:top-4 @2xl:right-2 @2xl:bottom-auto @2xl:left-10 @2xl:h-px @2xl:w-auto @2xl:translate-x-0",
  link: "rounded-md outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50",
})

/* Доработки Stepper: статус empty (пунктирный круг) и режим навигации (шаг — кнопка, открытый — с кольцом). */
export const stepperNav = parts({
  markerEmpty: "border-dashed border-muted-foreground/70 bg-background text-muted-foreground",
  markerActive: "ring-2 ring-ring ring-offset-2 ring-offset-background",
  button: "rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&:hover_[data-slot=stepper-title]]:underline",
})
