<script setup lang="ts">
import { timeline as timelineClasses } from "@kit/recipes/timeline"
import { useId, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/* События одного дня или этапа под общей подписью. */
const props = defineProps<{ title: string; class?: HTMLAttributes["class"] }>()
const id = useId()
</script>

<template>
  <li data-slot="timeline-group" :class="cn('min-w-0 pb-6 last:pb-0', props.class)">
    <p :id="id" :class="timelineClasses.group">{{ props.title }}</p>
    <ol :aria-labelledby="id" class="flex flex-col"><slot /></ol>
  </li>
</template>
