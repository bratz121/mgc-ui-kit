<script setup lang="ts">
import { ref } from "vue"
import { DragHandle, KanbanBoard } from "@mgc/ui-vue"

const COLUMNS = [
  { id: "new", title: "Новые", accent: "var(--info)" },
  { id: "work", title: "В работе", accent: "var(--warning)" },
  { id: "done", title: "Выполнены", accent: "var(--success)" },
]
const requests = ref([
  { id: "r481", column: "new", title: "Течь масла" },
  { id: "r482", column: "new", title: "Замена датчика" },
  { id: "r483", column: "work", title: "Калибровка" },
])
const label = (r: { title: string }) => r.title
</script>

<template>
  <div class="w-full">
    <KanbanBoard v-slot="{ item }" v-model="requests" :columns="COLUMNS" :get-label="label">
      <div class="flex items-center gap-2 rounded-lg border bg-card p-3 text-sm shadow-xs">
        <span class="flex-1 font-medium">{{ item.title }}</span>
        <DragHandle class="-my-1 -mr-1" />
      </div>
    </KanbanBoard>
  </div>
</template>
