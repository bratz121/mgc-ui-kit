<script setup lang="ts">
import { inspectionExchange } from "@kit/recipes/inspection-exchange"
import { layout } from "@kit/recipes/layout"
import { computed, ref } from "vue"

import Button from "@/components/button/Button.vue"
import { NativeSelect, NativeSelectOption } from "@/components/form"
import Textarea from "@/components/form/Textarea.vue"
import Input from "@/components/input/Input.vue"
import { parseDelimitedText, type DelimitedSeparator, type DelimitedTable } from "./data-text"
import PreviewTable from "./PreviewTable.vue"

/*
 * Импорт CSV с предпросмотром — как CsvImportPreview в React-ките. v-model — текст, v-model:separator — разделитель.
 * onImport(table) — «Принять данные». Разбор общий с React (src/components/mgc/data-text.ts).
 */
const props = defineProps<{ onImport: (table: DelimitedTable) => void }>()
const text = defineModel<string>({ default: "" })
const separator = defineModel<DelimitedSeparator>("separator", { default: ";" })
const fileError = ref("")
const result = computed(() => parseDelimitedText(text.value, separator.value))

async function onFile(event: Event) {
  const input = event.currentTarget as HTMLInputElement
  const file = input.files?.[0]
  input.value = ""
  fileError.value = ""
  if (!file) return
  if (file.size > 750_000) {
    fileError.value = "Файл слишком большой. Возьмите фрагмент до 750 КБ."
    return
  }
  try {
    text.value = await file.text()
  } catch {
    fileError.value = "Файл не прочитан. Попробуйте ещё раз."
  }
}
function onText(value: string | undefined) {
  fileError.value = ""
  text.value = value ?? ""
}
</script>

<template>
  <section aria-label="Импорт CSV" data-slot="csv-import-preview" class="grid min-w-0 gap-3">
    <div :class="inspectionExchange.importRow">
      <div class="grid gap-1">
        <span class="text-sm font-medium">Файл или текст</span>
        <Input type="file" accept=".csv,.tsv,.txt,text/csv,text/tab-separated-values" aria-label="Файл для импорта" @change="onFile" />
      </div>
      <NativeSelect aria-label="Разделитель CSV" :model-value="separator" @update:model-value="separator = ($event ?? ';') as DelimitedSeparator">
        <NativeSelectOption value=";">Точка с запятой</NativeSelectOption>
        <NativeSelectOption value=",">Запятая</NativeSelectOption>
        <NativeSelectOption :value="'\t'">Табуляция</NativeSelectOption>
      </NativeSelect>
    </div>
    <Textarea aria-label="Текст CSV" :model-value="text" :maxlength="250_000" :rows="4" :aria-invalid="Boolean(result.error) || undefined" @update:model-value="onText" />
    <p v-if="result.error || fileError" role="status" class="text-sm text-warning">{{ fileError || result.error }}</p>
    <PreviewTable v-if="result.headers.length" :headers="result.headers" :rows="result.rows.slice(0, 8)" label="Предпросмотр CSV" />
    <div :class="layout.wrapRow">
      <Button size="sm" :disabled="Boolean(fileError) || !result.rows.length" @click="props.onImport(result)">Принять данные</Button>
      <span role="status" class="text-sm text-muted-foreground">Готово записей: {{ result.rows.length }}</span>
    </div>
  </section>
</template>
