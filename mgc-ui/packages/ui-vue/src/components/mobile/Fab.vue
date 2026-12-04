<script setup lang="ts">
import type { Component, HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/* Плавающая кнопка главного действия. extended — с подписью, когда действие не очевидно по иконке. */
const props = defineProps<{ icon: Component; label: string; extended?: boolean; class?: HTMLAttributes["class"] }>()
</script>

<template>
  <button
    type="button"
    data-slot="fab"
    :class="
      cn(
        'absolute right-4 bottom-20 z-10 flex h-14 items-center justify-center gap-2 rounded-2xl bg-primary text-primary-foreground shadow-[0_6px_16px_-4px_oklch(0_0_0/0.35)] transition-transform outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95',
        props.extended ? 'px-5' : 'w-14',
        props.class
      )
    "
  >
    <component :is="props.icon" class="size-6" />
    <span :class="props.extended ? 'text-sm font-medium' : 'sr-only'">{{ props.label }}</span>
  </button>
</template>
