<script setup lang="ts">
import { scrollArea } from "@kit/recipes/scroll-area"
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
        scrollArea.scrollbar,
        props.class
      )
    "
  >
    <ScrollAreaThumb data-slot="scroll-area-thumb" :class="scrollArea.thumb" />
  </ScrollAreaScrollbar>
</template>
