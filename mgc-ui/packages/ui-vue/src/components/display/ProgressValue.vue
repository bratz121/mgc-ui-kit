<script setup lang="ts">
import { progress as progressClasses } from "@kit/recipes/progress"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { useProgress } from "./progress-context"

/* Процент справа; свой текст — слотом: <ProgressValue v-slot="{ percent }">. */
const props = defineProps<{ class?: HTMLAttributes["class"] }>()
const { pct } = useProgress()
</script>

<template>
  <span data-slot="progress-value" aria-hidden="true" :class="cn(progressClasses.value, props.class)">
    <slot :percent="pct">{{ pct }}%</slot>
  </span>
</template>
