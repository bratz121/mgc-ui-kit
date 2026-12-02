<script setup lang="ts">
import { onBeforeUnmount, useId, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { useProgress } from "./progress-context"

/* Подпись — она же доступное имя прогресса. */
const props = defineProps<{ class?: HTMLAttributes["class"] }>()
const { labelId } = useProgress()
const id = useId()
labelId.value = id
onBeforeUnmount(() => {
  if (labelId.value === id) labelId.value = undefined
})
</script>

<template>
  <span :id="id" data-slot="progress-label" :class="cn('text-sm font-medium', props.class)"><slot /></span>
</template>
