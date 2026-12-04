<script setup lang="ts">
import { platformSidebar } from "@kit/recipes/platform-sidebar"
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
        platformSidebar.countPill,
        props.tone === 'overdue'
          ? 'bg-destructive text-destructive-foreground'
          : props.tone === 'attention'
            ? 'bg-sidebar-primary text-sidebar-primary-foreground'
            : platformSidebar.countPillQuiet,
        props.class
      )
    "
    >{{ text }}<span v-if="props.tone === 'overdue'" class="sr-only"> просрочено</span></span
  >
</template>
