<script setup lang="ts">
import type { ComponentPublicInstance, HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { useCarousel } from "./context"

defineOptions({ inheritAttrs: false })
const props = defineProps<{ class?: HTMLAttributes["class"] }>()
const { viewport, orientation } = useCarousel()
const setViewport = (el: Element | ComponentPublicInstance | null) => (viewport.value = (el as HTMLElement | null) ?? undefined)
</script>

<template>
  <div :ref="setViewport" data-slot="carousel-content" class="overflow-hidden">
    <div v-bind="$attrs" :class="cn('flex', orientation === 'horizontal' ? '-ml-4' : '-mt-4 flex-col', props.class)"><slot /></div>
  </div>
</template>
