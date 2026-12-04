<script setup lang="ts">
import { layout } from "@kit/recipes/layout"
import { statisticsCharts } from "@kit/recipes/statistics-charts"
import { useId } from "vue"
import { format, type ChartRow } from "./model"

const props = defineProps<{ label: string; note: string; columns: readonly string[]; rows: readonly ChartRow[] }>()
const id = useId()
</script>

<template>
  <figure class="grid min-w-0 gap-3" :aria-labelledby="id">
    <figcaption :id="id" class="grid gap-1">
      <span class="font-medium">{{ props.label }}</span>
      <span class="text-sm text-muted-foreground">{{ props.note }}</span>
    </figcaption>
    <template v-if="props.rows.length">
      <div aria-hidden="true"><slot /></div>
      <details class="min-w-0 rounded-md border">
        <summary :class="statisticsCharts.dataSummary">Данные графика</summary>
        <div class="max-h-64 overflow-auto border-t">
          <table :class="statisticsCharts.dataTable">
            <caption class="sr-only">{{ props.label }}</caption>
            <thead class="sticky top-0 bg-muted"><tr><th v-for="column in props.columns" :key="column" scope="col" class="px-3 py-2">{{ column }}</th></tr></thead>
            <tbody class="divide-y">
              <tr v-for="row in props.rows" :key="row.id">
                <th scope="row" class="px-3 py-1.5 font-medium">{{ row.cells[0] }}</th>
                <td v-for="(cell, index) in row.cells.slice(1)" :key="props.columns[index + 1]" class="px-3 py-1.5">{{ typeof cell === "number" ? format(cell) : cell }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </details>
    </template>
    <p v-else :class="layout.empty">Недостаточно данных для графика.</p>
  </figure>
</template>
