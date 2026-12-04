<script setup lang="ts">
import { carousel as carouselClasses } from "@kit/recipes/carousel"
import { ChevronLeftIcon } from "@lucide/vue"
import type { HTMLAttributes } from "vue"

import Button from "@/components/button/Button.vue"
import type { ButtonVariants } from "@/components/button/variants"
import { cn } from "@/lib/utils"
import { useCarousel } from "./context"

const props = withDefaults(defineProps<{ class?: HTMLAttributes["class"]; variant?: ButtonVariants["variant"]; size?: ButtonVariants["size"] }>(), {
  variant: "outline",
  size: "icon-sm",
})
const { orientation, canScrollPrev, scrollPrev } = useCarousel()
</script>

<template>
  <Button
    data-slot="carousel-previous"
    :variant="props.variant"
    :size="props.size"
    :disabled="!canScrollPrev"
    :class="
      cn(
        'absolute touch-manipulation rounded-full',
        orientation === 'horizontal' ? 'inset-y-0 -left-12 my-auto' : carouselClasses.previous,
        props.class
      )
    "
    @click="scrollPrev"
  >
    <ChevronLeftIcon />
    <span class="sr-only">Предыдущий слайд</span>
  </Button>
</template>
