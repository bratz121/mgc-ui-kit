<script setup lang="ts">
import { inspectionExchange } from "@kit/recipes/inspection-exchange"
/* Внутренняя таблица предпросмотра для CsvImportPreview и CsvExportPanel — наружу не экспортируется. */
const props = defineProps<{ headers: readonly string[]; rows: readonly (readonly string[])[]; label: string }>()
</script>

<template>
  <div role="region" tabindex="0" :aria-label="props.label" :class="inspectionExchange.tableRegion">
    <table :class="inspectionExchange.table">
      <caption class="sr-only">{{ props.label }}</caption>
      <thead class="border-b bg-muted">
        <tr><th v-for="header in props.headers" :key="header" scope="col" class="p-2.5">{{ header }}</th></tr>
      </thead>
      <tbody class="divide-y divide-border">
        <tr v-for="(row, index) in props.rows" :key="index">
          <td v-for="(header, column) in props.headers" :key="header" :class="inspectionExchange.cell">{{ row[column] || "—" }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
