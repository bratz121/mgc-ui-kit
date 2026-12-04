<script setup lang="ts">
import { carousel as carouselClasses } from "@kit/recipes/carousel"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { useCarousel } from "./context"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
const { orientation } = useCarousel()
</script>

<template>
  <div
    data-slot="carousel-item"
    role="group"
    aria-roledescription="слайд"
    :class="cn(carouselClasses.item, orientation === 'horizontal' ? 'pl-4' : 'pt-4', props.class)"
  >
    <slot />
  </div>
</template>
