<script setup lang="ts">
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import type { LegendItem } from "./series-visibility"

/*
 * Интерактивная легенда: клик — скрыть/показать серию, наведение — подсветить, двойной клик — «только эта».
 * Состояние — useSeriesVisibility; события: @toggle, @only, @hover, @reset. layout="list" — столбиком со значениями.
 */
const props = withDefaults(
  defineProps<{ items: LegendItem[]; hidden: Set<string>; mark?: "rect" | "line" | "dot"; layout?: "inline" | "list"; class?: HTMLAttributes["class"] }>(),
  { mark: "rect", layout: "inline" }
)
const emit = defineEmits<{ toggle: [key: string]; only: [key: string]; hover: [key: string | null]; reset: [] }>()
const MARK = { rect: "size-2.5 rounded-[2px]", line: "h-0.5 w-3.5 rounded-full", dot: "size-2.5 rounded-full" }
</script>

<template>
  <div
    role="group"
    aria-label="Легенда: нажмите, чтобы скрыть или показать серию"
    :class="cn('flex gap-x-1 gap-y-1 text-sm', props.layout === 'list' ? 'flex-col items-stretch' : 'flex-wrap items-center', props.class)"
  >
    <button
      v-for="it in props.items"
      :key="it.key"
      type="button"
      :aria-pressed="!props.hidden.has(it.key)"
      title="Клик — скрыть/показать · двойной клик — только эта"
      :class="
        cn(
          'inline-flex min-h-8 items-center gap-1.5 rounded-md px-2 text-left transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50',
          props.hidden.has(it.key) && 'text-muted-foreground line-through decoration-1'
        )
      "
      @click="emit('toggle', it.key)"
      @dblclick="emit('only', it.key)"
      @mouseenter="emit('hover', it.key)"
      @mouseleave="emit('hover', null)"
      @focus="emit('hover', it.key)"
      @blur="emit('hover', null)"
    >
      <span aria-hidden="true" :class="cn('shrink-0', MARK[props.mark], props.hidden.has(it.key) && 'opacity-30')" :style="{ background: it.color }" />
      <span :class="cn(props.layout === 'list' && 'flex-1')">{{ it.label }}</span>
      <span v-if="it.value !== undefined" class="shrink-0 text-muted-foreground tabular-nums">{{ it.value }}</span>
    </button>
    <button
      v-if="props.hidden.size > 0"
      type="button"
      class="rounded-md px-2 text-sm text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
      @click="emit('reset')"
    >
      Показать все
    </button>
  </div>
</template>
