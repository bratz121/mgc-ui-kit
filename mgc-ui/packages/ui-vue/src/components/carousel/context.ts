import type { EmblaCarouselType, EmblaOptionsType, EmblaPluginType } from "embla-carousel"
import { inject, type InjectionKey, type Ref } from "vue"

export type CarouselApi = EmblaCarouselType
// именованные interface: иначе TypeScript раскрывает внутренние типы Embla и не может записать .d.ts
/* eslint-disable @typescript-eslint/no-empty-object-type */
export interface CarouselOptions extends Omit<EmblaOptionsType, "axis"> {}
export interface CarouselPlugins extends Array<EmblaPluginType> {}
/* eslint-enable @typescript-eslint/no-empty-object-type */
export type CarouselContext = {
  viewport: Ref<HTMLElement | undefined>
  orientation: Readonly<Ref<"horizontal" | "vertical">>
  canScrollPrev: Ref<boolean>
  canScrollNext: Ref<boolean>
  scrollPrev: () => void
  scrollNext: () => void
}
export const CAROUSEL_KEY: InjectionKey<CarouselContext> = Symbol("mgc-carousel")

/** Состояние карусели (внутри Carousel). */
export function useCarousel() {
  const ctx = inject(CAROUSEL_KEY, null)
  if (!ctx) throw new Error("useCarousel: компонент должен быть внутри Carousel")
  return ctx
}
