<script setup lang="ts">
import { scrollArea } from "@kit/recipes/scroll-area"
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
      :class="scrollArea.viewport"
    >
      <slot />
    </ScrollAreaViewport>
    <ScrollBar />
    <ScrollBar v-if="props.horizontal" orientation="horizontal" />
  </ScrollAreaRoot>
</template>
