<script setup lang="ts">
import { timeline as timelineClasses } from "@kit/recipes/timeline"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/* История событий: внутри — TimelineItem или TimelineGroup. Новые события сверху. */
const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <ol data-slot="timeline" :class="cn(timelineClasses.root, props.class)"><slot /></ol>
</template>
