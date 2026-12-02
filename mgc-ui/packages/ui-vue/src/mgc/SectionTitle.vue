<script setup lang="ts">
import type { HTMLAttributes } from "vue"

import BrandSlash from "@/components/brand/BrandSlash.vue"
import { cn } from "@/lib/utils"

/*
 * Заголовок раздела или графика — как SectionTitle в React-ките.
 * value — показатель рядом с названием. Слот — действия в плашке справа, слот #title — своё название.
 */
const props = withDefaults(
  defineProps<{
    title?: string
    /** Показатель рядом с названием: «+4,2%», «1 284 шт». */
    value?: string | number
    /** Уровень заголовка: 2 — раздел страницы, 3 — график внутри раздела. */
    level?: 2 | 3 | 4
    uppercase?: boolean
    class?: HTMLAttributes["class"]
  }>(),
  { value: undefined, level: 2, uppercase: true }
)
</script>

<template>
  <div
    data-slot="section-title"
    :class="
      cn(
        'dark flex min-h-10 w-full min-w-0 flex-wrap items-center gap-x-3 gap-y-1.5 rounded-lg bg-sidebar px-3 py-1.5 text-sidebar-foreground',
        props.class
      )
    "
  >
    <component
      :is="`h${props.level}`"
      :class="
        cn('flex min-w-0 items-baseline gap-2 text-[15px] leading-snug font-semibold break-words', props.uppercase && 'tracking-wide uppercase')
      "
    >
      <BrandSlash />
      <span class="min-w-0"><slot name="title">{{ props.title }}</slot></span>
    </component>
    <span v-if="props.value !== undefined" class="text-sm text-sidebar-foreground/80 tabular-nums">{{ props.value }}</span>
    <div v-if="$slots.default" class="ml-auto flex shrink-0 items-center gap-1"><slot /></div>
  </div>
</template>
