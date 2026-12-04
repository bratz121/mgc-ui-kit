<script setup lang="ts" generic="T extends { id: string }">
import { move } from "@dnd-kit/helpers"
import { DragDropProvider } from "@dnd-kit/vue"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { accessibilityPlugins } from "./context"
import DragHandle from "./DragHandle.vue"
import SortableItem from "./SortableItem.vue"

/* Список, который сортируют перетаскиванием. v-model — элементы по порядку, слот — строка: v-slot="{ item, index }". */
const props = defineProps<{ getLabel: (item: T) => string; class?: HTMLAttributes["class"] }>()
const items = defineModel<T[]>({ required: true })
defineSlots<{ default?: (p: { item: T; index: number }) => unknown }>()

const label = (id: string) => {
  const it = items.value.find((i) => i.id === id)
  return it ? props.getLabel(it) : id
}
const plugins = accessibilityPlugins(label)
function onDragEnd(event: { canceled: boolean }) {
  if (!event.canceled) items.value = move(items.value as never, event as never) as T[]
}
</script>

<template>
  <DragDropProvider :plugins="plugins as never" @drag-end="onDragEnd">
    <ul data-slot="sortable-list" :class="cn('overflow-hidden rounded-xl border bg-card', props.class)">
      <SortableItem
        v-for="(item, index) in items"
        :id="item.id"
        :key="item.id"
        :index="index"
        :label="props.getLabel(item)"
        tag="li"
        class="flex items-center gap-2 border-b bg-card px-2 py-2 last:border-b-0"
        dragging-class="relative z-10 rounded-lg border shadow-[0_8px_24px_-8px_oklch(0_0_0/0.3)]"
      >
        <DragHandle />
        <slot :item="item" :index="index" />
      </SortableItem>
    </ul>
  </DragDropProvider>
</template>
