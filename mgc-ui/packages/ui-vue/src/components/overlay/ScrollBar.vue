<script setup lang="ts">
import { ScrollAreaScrollbar, ScrollAreaThumb } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/* Полоса прокрутки ScrollArea. */
const props = withDefaults(defineProps<{ orientation?: "vertical" | "horizontal"; class?: HTMLAttributes["class"] }>(), { orientation: "vertical" })
</script>

<template>
  <ScrollAreaScrollbar
    data-slot="scroll-area-scrollbar"
    :orientation="props.orientation"
    :class="
      cn(
        'flex touch-none p-px transition-colors select-none data-horizontal:h-2.5 data-horizontal:flex-col data-horizontal:border-t data-horizontal:border-t-transparent data-vertical:h-full data-vertical:w-2.5 data-vertical:border-l data-vertical:border-l-transparent',
        props.class
      )
    "
  >
    <ScrollAreaThumb data-slot="scroll-area-thumb" class="relative flex-1 rounded-full bg-border" />
  </ScrollAreaScrollbar>
</template>
