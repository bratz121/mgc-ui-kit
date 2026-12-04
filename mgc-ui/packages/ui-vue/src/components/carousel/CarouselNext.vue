<script setup lang="ts">
import { carousel as carouselClasses } from "@kit/recipes/carousel"
import { ChevronRightIcon } from "@lucide/vue"
import type { HTMLAttributes } from "vue"

import Button from "@/components/button/Button.vue"
import type { ButtonVariants } from "@/components/button/variants"
import { cn } from "@/lib/utils"
import { useCarousel } from "./context"

const props = withDefaults(defineProps<{ class?: HTMLAttributes["class"]; variant?: ButtonVariants["variant"]; size?: ButtonVariants["size"] }>(), {
  variant: "outline",
  size: "icon-sm",
})
const { orientation, canScrollNext, scrollNext } = useCarousel()
</script>

<template>
  <Button
    data-slot="carousel-next"
    :variant="props.variant"
    :size="props.size"
    :disabled="!canScrollNext"
    :class="
      cn(
        'absolute touch-manipulation rounded-full',
        orientation === 'horizontal' ? 'inset-y-0 -right-12 my-auto' : carouselClasses.next,
        props.class
      )
    "
    @click="scrollNext"
  >
    <ChevronRightIcon />
    <span class="sr-only">Следующий слайд</span>
  </Button>
</template>
