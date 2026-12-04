<script setup lang="ts">
import { layout } from "@kit/recipes/layout"
import type { HTMLAttributes } from "vue"

import Button from "@/components/button/Button.vue"
import { cn } from "@/lib/utils"

/*
 * Панель массовых действий — как BulkActionBar в React-ките. Видна, когда выбрано больше нуля;
 * число выбранного читается скринридером всегда. Кнопки действий — в слоте, «Снять выбор» — событие clear.
 */
const props = defineProps<{ count: number; class?: HTMLAttributes["class"] }>()
const emit = defineEmits<{ clear: [] }>()
</script>

<template>
  <div data-slot="bulk-action-bar" :class="props.count > 0 ? cn('flex min-w-0 flex-wrap items-center gap-2 rounded-xl border bg-selected p-2', props.class) : undefined">
    <span role="status" :class="props.count > 0 ? 'px-2 text-sm font-medium tabular-nums' : 'sr-only'">Выбрано: {{ Math.max(0, props.count).toLocaleString("ru-RU") }}</span>
    <template v-if="props.count > 0">
      <div :class="layout.toolbar"><slot /></div>
      <Button class="ml-auto" variant="ghost" size="sm" @click="emit('clear')">Снять выбор</Button>
    </template>
  </div>
</template>
