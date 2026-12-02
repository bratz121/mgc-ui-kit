<script setup lang="ts">
import { move } from "@dnd-kit/helpers"
import { DragDropProvider } from "@dnd-kit/vue"

import { cn } from "@/lib/utils"
import { accessibilityPlugins } from "./context"
import SortableItem from "./SortableItem.vue"
import type { WidgetItem, WidgetSize } from "./types"

/*
 * Доска виджетов: 1–3 колонки в ширину у каждого. v-model — виджеты по порядку,
 * слот — сам виджет: v-slot="{ item }", в его шапку поставьте <DragHandle /> (видна только при editing).
 */
const props = defineProps<{ editing?: boolean; getLabel: (item: WidgetItem) => string }>()
const items = defineModel<WidgetItem[]>({ required: true })
defineSlots<{ default?: (p: { item: WidgetItem }) => unknown }>()

const SPAN: Record<WidgetSize, string> = {
  1: "lg:col-span-1",
  2: "md:col-span-2 lg:col-span-2",
  3: "md:col-span-2 lg:col-span-3",
}
const plugins = accessibilityPlugins((id) => {
  const it = items.value.find((i) => i.id === id)
  return it ? props.getLabel(it) : id
})
function onDragEnd(event: { canceled: boolean }) {
  if (!event.canceled) items.value = move(items.value as never, event as never) as WidgetItem[]
}
</script>

<template>
  <DragDropProvider :plugins="plugins as never" @drag-end="onDragEnd">
    <div data-slot="widget-board" class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      <SortableItem
        v-for="(item, index) in items"
        :id="item.id"
        :key="item.id"
        :index="index"
        :label="props.getLabel(item)"
        :disabled="!props.editing"
        :class="cn('min-w-0', SPAN[item.size], props.editing && 'rounded-xl outline-2 outline-offset-2 outline-border outline-dashed')"
      >
        <slot :item="item" />
      </SortableItem>
    </div>
  </DragDropProvider>
</template>
