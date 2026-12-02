<script setup lang="ts">
import { computed, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/* Счётчик-пилюля в меню. */
const props = withDefaults(defineProps<{ value: number | string; tone?: "default" | "attention" | "overdue"; class?: HTMLAttributes["class"] }>(), { tone: "default" })
const text = computed(() => (typeof props.value === "number" ? props.value.toLocaleString("ru-RU") : props.value))
</script>

<template>
  <span
    :class="
      cn(
        'inline-flex h-5 min-w-6 shrink-0 items-center justify-center rounded-md px-1.5 text-xs font-medium tabular-nums',
        props.tone === 'overdue'
          ? 'bg-destructive text-destructive-foreground'
          : props.tone === 'attention'
            ? 'bg-sidebar-primary text-sidebar-primary-foreground'
            : 'text-sidebar-foreground/80 ring-1 ring-sidebar-border ring-inset',
        props.class
      )
    "
    >{{ text }}<span v-if="props.tone === 'overdue'" class="sr-only"> просрочено</span></span
  >
</template>
