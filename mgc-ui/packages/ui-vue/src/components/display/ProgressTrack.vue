<script setup lang="ts">
import { progress as progressClasses } from "@kit/recipes/progress"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <div data-slot="progress-track" :class="cn(progressClasses.track, props.class)"><slot /></div>
</template>
