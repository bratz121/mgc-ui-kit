<script setup lang="ts">
import { descriptionList } from "@kit/recipes/description-list"
import { layout } from "@kit/recipes/layout"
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
  <div data-slot="description-item" :class="cn(layout.stackTight, props.wide && 'col-span-full', props.class)">
    <dt class="text-xs text-muted-foreground">{{ props.label }}</dt>
    <dd :class="descriptionList.value">
      <slot>
        <template v-if="props.value !== undefined && props.value !== null && props.value !== ''">{{ props.value }}</template>
        <span v-else class="text-muted-foreground"><span aria-hidden="true">—</span><span class="sr-only">не указано</span></span>
      </slot>
    </dd>
  </div>
</template>
