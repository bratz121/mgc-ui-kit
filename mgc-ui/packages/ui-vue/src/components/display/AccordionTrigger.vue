<script setup lang="ts">
import { accordion as accordionClasses } from "@kit/recipes/accordion"
import { ChevronDownIcon, ChevronUpIcon } from "@lucide/vue"
import { AccordionHeader, AccordionTrigger } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <AccordionHeader class="flex">
    <AccordionTrigger
      data-slot="accordion-trigger"
      :class="
        cn(
          accordionClasses.trigger,
          props.class
        )
      "
    >
      <slot />
      <ChevronDownIcon data-slot="accordion-trigger-icon" class="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden" />
      <ChevronUpIcon data-slot="accordion-trigger-icon" :class="accordionClasses.triggerIcon" />
    </AccordionTrigger>
  </AccordionHeader>
</template>
