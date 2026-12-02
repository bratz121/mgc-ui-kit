<script setup lang="ts">
import { DownloadIcon } from "@lucide/vue"

import Button from "@/components/button/Button.vue"
import { downloadCsv } from "./data-text"
import PreviewTable from "./PreviewTable.vue"

/* Экспорт в CSV с предпросмотром — как CsvExportPanel в React-ките. Файл для Excel: «;», BOM, формулы экранированы. */
const props = withDefaults(defineProps<{ headers: readonly string[]; rows: readonly (readonly string[])[]; fileName?: string }>(), { fileName: "выгрузка.csv" })
</script>

<template>
  <section aria-label="Экспорт CSV" data-slot="csv-export-panel" class="grid min-w-0 gap-2">
    <PreviewTable v-if="props.headers.length" :headers="props.headers" :rows="props.rows.slice(0, 6)" label="Предпросмотр экспорта" />
    <div class="flex flex-wrap items-center justify-between gap-2">
      <span class="text-sm text-muted-foreground">В экспорт попадёт записей: {{ props.rows.length }}</span>
      <Button size="sm" variant="outline" :disabled="!props.headers.length || !props.rows.length" @click="downloadCsv(props.headers, props.rows, props.fileName)"><DownloadIcon data-icon="inline-start" />Скачать CSV</Button>
    </div>
  </section>
</template>
