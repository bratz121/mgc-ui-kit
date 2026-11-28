<script setup lang="ts">
import { SliderRange, SliderRoot, SliderThumb, SliderTrack } from "reka-ui"
import { computed, useAttrs, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/*
 * Слайдер (v-model: number[]). Один бегунок — [50], диапазон — [20, 80].
 * MGC: доступные имена бегунков. По умолчанию — aria-label слайдера или «Значение» / «…: от», «…: до».
 */
const props = withDefaults(
  defineProps<{
    class?: HTMLAttributes["class"]
    min?: number
    max?: number
    step?: number
    disabled?: boolean
    orientation?: "horizontal" | "vertical"
    thumbLabels?: string[]
  }>(),
  { min: 0, max: 100, step: 1, orientation: "horizontal", thumbLabels: undefined }
)
const model = defineModel<number[]>({ default: () => [0] })
const attrs = useAttrs()
const label = computed(() => attrs["aria-label"] as string | undefined)
const thumbLabel = (i: number) =>
  props.thumbLabels?.[i] ?? (model.value.length > 1 ? `${label.value ? label.value + ": " : ""}${i === 0 ? "от" : "до"}` : (label.value ?? "Значение"))
</script>

<template>
  <SliderRoot
    v-model="model"
    data-slot="slider"
    :min="props.min"
    :max="props.max"
    :step="props.step"
    :disabled="props.disabled"
    :orientation="props.orientation"
    :class="
      cn(
        'relative flex touch-none items-center select-none data-disabled:opacity-50 data-horizontal:w-full data-vertical:h-full data-vertical:min-h-40 data-vertical:w-auto data-vertical:flex-col',
        props.class
      )
    "
  >
    <SliderTrack
      data-slot="slider-track"
      class="relative grow overflow-hidden rounded-full bg-muted select-none data-horizontal:h-1 data-horizontal:w-full data-vertical:h-full data-vertical:w-1"
    >
      <SliderRange data-slot="slider-range" class="absolute bg-primary select-none data-horizontal:h-full data-vertical:w-full" />
    </SliderTrack>
    <SliderThumb
      v-for="(_, i) in model"
      :key="i"
      data-slot="slider-thumb"
      :aria-label="thumbLabel(i)"
      class="relative block size-3 shrink-0 rounded-full border border-ring bg-white ring-ring/50 transition-[color,box-shadow] select-none after:absolute after:-inset-2 hover:ring-3 focus-visible:ring-3 focus-visible:outline-hidden active:ring-3 disabled:pointer-events-none disabled:opacity-50"
    />
  </SliderRoot>
</template>
