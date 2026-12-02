<script setup lang="ts">
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import type { ChipOption } from "./types"

/* Горизонтальные чипы-фильтры. v-model — выбранное значение. Имя группы — aria-label. */
const props = defineProps<{ options: ChipOption[]; class?: HTMLAttributes["class"] }>()
const model = defineModel<string>({ required: true })
</script>

<template>
  <div
    data-slot="chip-scroller"
    role="radiogroup"
    :class="cn('flex shrink-0 gap-2 overflow-x-auto px-4 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden', props.class)"
  >
    <button
      v-for="o in props.options"
      :key="o.value"
      type="button"
      role="radio"
      :aria-checked="o.value === model"
      :class="
        cn(
          'flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-sm transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
          o.value === model ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:bg-muted'
        )
      "
      @click="model = o.value"
    >
      {{ o.label }}
      <span v-if="o.count !== undefined" :class="cn('text-xs tabular-nums', o.value === model ? 'text-primary-foreground/70' : 'text-muted-foreground')">{{
        o.count
      }}</span>
    </button>
  </div>
</template>
