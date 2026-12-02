<script setup lang="ts">
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/*
 * «Слеш» — фирменный мотив логотипов платформы. Цвет нейтральный.
 * Декоративный: смысл всегда несёт текст рядом.
 */
const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <svg aria-hidden="true" viewBox="0 0 10 16" :class="cn('inline-block h-[0.8em] w-auto shrink-0 text-muted-foreground', props.class)">
    <path d="M5 0h5L5 16H0z" fill="currentColor" />
  </svg>
</template>
