<script setup lang="ts">
import { ProgressIndicator } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { useProgress } from "./progress-context"

/* MGC: индикатор графитовый, в тёмной теме светлый. */
const props = defineProps<{ class?: HTMLAttributes["class"] }>()
const { pct } = useProgress()
</script>

<template>
  <ProgressIndicator data-slot="progress-indicator" :class="cn('h-full bg-module-accent transition-all', props.class)" :style="{ width: `${pct}%` }" />
</template>
