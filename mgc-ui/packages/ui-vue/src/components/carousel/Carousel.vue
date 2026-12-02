<script setup lang="ts">
import useEmblaCarousel from "embla-carousel-vue"
import { computed, provide, ref, toRef, watch, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { CAROUSEL_KEY, type CarouselApi, type CarouselOptions, type CarouselPlugins } from "./context"

/*
 * Карусель (Embla, как в React-ките). opts — настройки Embla, @init-api отдаёт её API.
 * Стрелки клавиатуры листают слайды.
 */
const props = withDefaults(
  defineProps<{
    opts?: CarouselOptions
    plugins?: CarouselPlugins
    orientation?: "horizontal" | "vertical"
    class?: HTMLAttributes["class"]
  }>(),
  { orientation: "horizontal", opts: undefined, plugins: () => [] }
)
const emit = defineEmits<{ initApi: [api: CarouselApi] }>()

const options = computed(() => ({ ...props.opts, axis: props.orientation === "horizontal" ? ("x" as const) : ("y" as const) }))
const [viewport, api] = useEmblaCarousel(options, toRef(props, "plugins") as never)
const canScrollPrev = ref(false)
const canScrollNext = ref(false)
const sync = (a: CarouselApi) => {
  canScrollPrev.value = a.canScrollPrev()
  canScrollNext.value = a.canScrollNext()
}
watch(api, (a) => {
  if (!a) return
  sync(a)
  a.on("select", sync).on("reInit", sync)
  emit("initApi", a)
})
const scrollPrev = () => api.value?.scrollPrev()
const scrollNext = () => api.value?.scrollNext()
provide(CAROUSEL_KEY, { viewport, orientation: toRef(props, "orientation"), canScrollPrev, canScrollNext, scrollPrev, scrollNext })

function onKey(e: KeyboardEvent) {
  if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return
  e.preventDefault()
  if (e.key === "ArrowLeft") scrollPrev()
  else scrollNext()
}
</script>

<template>
  <div data-slot="carousel" role="region" aria-roledescription="карусель" :class="cn('relative', props.class)" @keydown.capture="onKey">
    <slot />
  </div>
</template>
