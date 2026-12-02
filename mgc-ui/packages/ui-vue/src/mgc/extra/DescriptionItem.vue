<script setup lang="ts">
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/* Значение — value или слот. Пустое value без слота показывается прочерком. */
const props = defineProps<{
  label: string
  value?: string | number | null
  /** Во всю ширину: комментарий, причина. */
  wide?: boolean
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div data-slot="description-item" :class="cn('flex min-w-0 flex-col gap-1', props.wide && 'col-span-full', props.class)">
    <dt class="text-xs text-muted-foreground">{{ props.label }}</dt>
    <dd class="flex min-w-0 flex-wrap items-center gap-2 text-sm break-words">
      <slot>
        <template v-if="props.value !== undefined && props.value !== null && props.value !== ''">{{ props.value }}</template>
        <span v-else class="text-muted-foreground"><span aria-hidden="true">—</span><span class="sr-only">не указано</span></span>
      </slot>
    </dd>
  </div>
</template>
