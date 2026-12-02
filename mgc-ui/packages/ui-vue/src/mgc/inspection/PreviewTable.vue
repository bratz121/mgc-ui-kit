<script setup lang="ts">
/* Внутренняя таблица предпросмотра для CsvImportPreview и CsvExportPanel — наружу не экспортируется. */
const props = defineProps<{ headers: readonly string[]; rows: readonly (readonly string[])[]; label: string }>()
</script>

<template>
  <div role="region" tabindex="0" :aria-label="props.label" class="min-w-0 overflow-x-auto rounded-xl border outline-none focus-visible:ring-2 focus-visible:ring-ring">
    <table class="w-full min-w-64 text-left text-sm">
      <caption class="sr-only">{{ props.label }}</caption>
      <thead class="border-b bg-muted">
        <tr><th v-for="header in props.headers" :key="header" scope="col" class="p-2.5">{{ header }}</th></tr>
      </thead>
      <tbody class="divide-y divide-border">
        <tr v-for="(row, index) in props.rows" :key="index">
          <td v-for="(header, column) in props.headers" :key="header" class="max-w-60 break-words whitespace-pre-wrap p-2.5">{{ row[column] || "—" }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
