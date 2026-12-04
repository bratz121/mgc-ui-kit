<script setup lang="ts">
import { inspectionExchange } from "@kit/recipes/inspection-exchange"
import { ChevronDownIcon, ChevronRightIcon } from "@lucide/vue"
import { computed } from "vue"

import Button from "@/components/button/Button.vue"
import type { TreeGridRow } from "./types"

/*
 * Иерархическая таблица — как TreeGrid в React-ките. v-model:expanded — id раскрытых строк.
 * Ячейки — строки в row.cells; разметку ячейки можно задать слотом #cell="{ row, column, index }".
 */
const props = withDefaults(defineProps<{ columns: readonly string[]; rows: readonly TreeGridRow[]; label?: string }>(), { label: "Иерархическая таблица" })
const expanded = defineModel<string[]>("expanded", { default: () => [] })
const open = computed(() => new Set(expanded.value))
const visible = computed(() => {
  const list: { row: TreeGridRow; depth: number }[] = []
  const append = (items: readonly TreeGridRow[], depth: number) => {
    for (const row of items) {
      list.push({ row, depth })
      if (row.children && open.value.has(row.id)) append(row.children, depth + 1)
    }
  }
  append(props.rows, 0)
  return list
})
function toggle(id: string) {
  const next = new Set(expanded.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  expanded.value = [...next]
}
</script>

<template>
  <div role="region" tabindex="0" :aria-label="props.label" data-slot="tree-grid" :class="inspectionExchange.tableRegion">
    <table class="w-full min-w-72 text-left text-sm">
      <caption class="sr-only">{{ props.label }}</caption>
      <thead class="border-b bg-muted">
        <tr>
          <th scope="col" class="p-2.5">Узел</th>
          <th v-for="column in props.columns" :key="column" scope="col" class="p-2.5">{{ column }}</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border">
        <tr v-for="{ row, depth } in visible" :key="row.id">
          <th scope="row" class="p-2 font-medium" :style="{ paddingInlineStart: `${8 + Math.min(depth, 6) * 16}px` }">
            <Button v-if="row.children?.length" size="sm" variant="ghost" :aria-expanded="open.has(row.id)" class="h-auto min-h-8 justify-start text-left whitespace-normal" @click="toggle(row.id)">
              <ChevronDownIcon v-if="open.has(row.id)" data-icon="inline-start" /><ChevronRightIcon v-else data-icon="inline-start" />{{ row.label }}
            </Button>
            <template v-else>{{ row.label }}</template>
          </th>
          <td v-for="(column, index) in props.columns" :key="column" class="p-2.5">
            <slot name="cell" :row="row" :column="column" :index="index">{{ row.cells?.[index] ?? "Не задано" }}</slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
