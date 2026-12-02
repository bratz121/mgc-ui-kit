<script setup lang="ts">
import { ref } from "vue"
import { JsonInspector, TextDiff, TreeGrid, VirtualResults, type TreeGridRow } from "@mgc/ui-vue"

const expanded = ref<string[]>([])
const tree: TreeGridRow[] = [
  { id: "l1", label: "Линия А", cells: ["Активна"], children: [
    { id: "n1", label: "Шлюз Север", cells: ["В норме"] }, { id: "n2", label: "Шлюз Юг", cells: ["Недоступен"] },
  ] },
]
const logs = Array.from({ length: 1000 }, (_, i) => ({ id: String(i + 1), label: "Запись № " + (i + 1) }))
const key = (item: { id: string }) => item.id
const changesOnly = ref(false)
</script>

<template>
  <div class="grid w-full min-w-0 gap-4 lg:grid-cols-2">
    <div class="grid min-w-0 content-start gap-2">
      <label class="flex items-center gap-2 text-sm"><input v-model="changesOnly" type="checkbox" class="size-4 accent-primary" />Только изменения</label>
      <TextDiff before="Статус: в норме" after="Статус: недоступен" :changes-only="changesOnly" />
      <JsonInspector :value="{ site: 'Цех 4', readings: [184, 31], ready: false }" />
    </div>
    <div class="grid min-w-0 content-start gap-2">
      <TreeGrid v-model:expanded="expanded" :columns="['Состояние']" :rows="tree" />
      <VirtualResults :items="logs" :get-key="key" label="Виртуальный архив">
        <template #default="{ item }"><span class="text-sm">{{ item.label }}</span></template>
      </VirtualResults>
    </div>
  </div>
</template>
