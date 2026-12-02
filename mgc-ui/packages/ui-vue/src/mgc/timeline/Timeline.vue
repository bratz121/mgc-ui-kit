<script setup lang="ts">
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/* История событий: внутри — TimelineItem или TimelineGroup. Новые события сверху. */
const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <ol data-slot="timeline" :class="cn('flex w-full min-w-0 flex-col', props.class)"><slot /></ol>
</template>
