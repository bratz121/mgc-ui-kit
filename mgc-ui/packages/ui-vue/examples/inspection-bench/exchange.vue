<script setup lang="ts">
import { computed, ref } from "vue"
import { CsvExportPanel, CsvImportPreview, FieldMapping, type DelimitedSeparator, type DelimitedTable } from "@mgc/ui-vue"

const text = ref("Оборудование;Замер;Смена\nПривод;184;Утро\nДатчик;31;Вечер")
const separator = ref<DelimitedSeparator>(";")
const imported = ref<DelimitedTable | null>(null)
const mapping = ref<Record<string, string | undefined>>({})
const targets = [{ id: "asset", label: "Актив", required: true }, { id: "reading", label: "Показание", required: true }, { id: "shift", label: "Смена" }]
function receive(table: DelimitedTable) {
  imported.value = table
  mapping.value = {}
}
const keys = computed(() => targets.filter((item) => mapping.value[item.id]))
const ready = computed(() => targets.filter((item) => item.required).every((item) => mapping.value[item.id]))
const rows = computed(() => imported.value?.rows.map((row) => keys.value.map((key) => {
  const index = imported.value?.headers.indexOf(mapping.value[key.id] ?? "") ?? -1
  return row[index] ?? ""
})) ?? [])
</script>

<template>
  <div class="grid w-full min-w-0 gap-4">
    <CsvImportPreview v-model="text" v-model:separator="separator" :on-import="receive" />
    <template v-if="imported">
      <p role="status" class="text-sm text-muted-foreground">Принято строк: {{ imported.rows.length }}</p>
      <FieldMapping v-model="mapping" :targets="targets" :columns="imported.headers" />
      <CsvExportPanel v-if="ready" :headers="keys.map((item) => item.label)" :rows="rows" file-name="замеры.csv" />
      <p v-else class="text-sm text-muted-foreground">Сопоставьте обязательные поля перед выгрузкой.</p>
    </template>
  </div>
</template>
