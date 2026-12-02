<script setup lang="ts">
import { ScrollAreaRoot, ScrollAreaViewport } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import ScrollBar from "./ScrollBar.vue"

/* Область прокрутки с тонкими полосами в цвет темы. horizontal — добавить горизонтальную полосу. */
const props = defineProps<{ class?: HTMLAttributes["class"]; horizontal?: boolean }>()
</script>

<template>
  <ScrollAreaRoot data-slot="scroll-area" :class="cn('relative overflow-hidden', props.class)">
    <ScrollAreaViewport
      data-slot="scroll-area-viewport"
      class="size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1"
    >
      <slot />
    </ScrollAreaViewport>
    <ScrollBar />
    <ScrollBar v-if="props.horizontal" orientation="horizontal" />
  </ScrollAreaRoot>
</template>
