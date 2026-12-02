<script setup lang="ts">
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <div data-slot="progress-track" :class="cn('relative flex h-1 w-full items-center overflow-x-hidden rounded-full bg-muted', props.class)"><slot /></div>
</template>
