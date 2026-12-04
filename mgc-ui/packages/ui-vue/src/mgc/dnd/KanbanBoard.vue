<script setup lang="ts" generic="T extends { id: string; column: string }">
import { move } from "@dnd-kit/helpers"
import { DragDropProvider } from "@dnd-kit/vue"
import { computed, shallowRef } from "vue"

import { accessibilityPlugins } from "./context"
import KanbanLane from "./KanbanLane.vue"
import SortableItem from "./SortableItem.vue"
import type { KanbanColumn } from "./types"

/*
 * Канбан: карточки переносят между колонками. v-model — карточки (у каждой поле column),
 * слот — карточка: v-slot="{ item }", внутрь поставьте <DragHandle />.
 * v-model меняется один раз — когда карточку положили (не на каждом шаге переноса).
 */
const props = defineProps<{ columns: KanbanColumn[]; getLabel: (item: T) => string }>()
const items = defineModel<T[]>({ required: true })
defineSlots<{ default?: (p: { item: T }) => unknown }>()

type Lanes = Record<string, string[]>
// порядок карточек во время переноса; null — переноса нет, порядок берётся из items
const draft = shallowRef<Lanes | null>(null)
const lanes = computed<Lanes>(
  () => draft.value ?? Object.fromEntries(props.columns.map((c) => [c.id, items.value.filter((i) => i.column === c.id).map((i) => i.id)]))
)
const byId = computed(() => new Map(items.value.map((i) => [i.id, i])))
const cards = (columnId: string) => (lanes.value[columnId] ?? []).map((id) => byId.value.get(id)).filter((i): i is T => !!i)

const plugins = accessibilityPlugins((id) => {
  const column = props.columns.find((c) => c.id === id)
  if (column) return column.title
  const it = byId.value.get(id)
  return it ? props.getLabel(it) : id
})

const onDragStart = () => (draft.value = { ...lanes.value })
// переносим карточку в другую колонку на лету — чтобы она «раздвигала» соседей
const onDragOver = (event: unknown) => {
  if (draft.value) draft.value = move(draft.value as never, event as never) as Lanes
}
function onDragEnd(event: { canceled: boolean }) {
  const next = draft.value ? (move(draft.value as never, event as never) as Lanes) : null
  draft.value = null
  if (event.canceled || !next) return
  const shown = new Set(props.columns.map((c) => c.id))
  items.value = [
    ...props.columns.flatMap((c) =>
      (next[c.id] ?? []).flatMap((id) => {
        const it = byId.value.get(id)
        return it ? [it.column === c.id ? it : { ...it, column: c.id }] : []
      })
    ),
    // карточки колонок, которых на доске нет, не теряем
    ...items.value.filter((i) => !shown.has(i.column)),
  ]
}
</script>

<template>
  <DragDropProvider :plugins="plugins as never" @drag-start="onDragStart" @drag-over="onDragOver" @drag-end="onDragEnd">
    <div data-slot="kanban-board" class="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:px-0">
      <KanbanLane v-for="column in props.columns" :key="column.id" :column="column" :count="cards(column.id).length">
        <SortableItem
          v-for="(item, index) in cards(column.id)"
          :id="item.id"
          :key="item.id"
          :index="index"
          :group="column.id"
          :label="props.getLabel(item)"
          type="card"
        >
          <slot :item="item" />
        </SortableItem>
      </KanbanLane>
    </div>
  </DragDropProvider>
</template>
