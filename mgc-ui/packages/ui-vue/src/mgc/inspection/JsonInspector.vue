<script setup lang="ts">
import { inspectionViews } from "@kit/recipes/inspection-views"
import { ChevronDownIcon, ChevronRightIcon } from "@lucide/vue"
import { computed, ref } from "vue"

import Button from "@/components/button/Button.vue"
import CopyButton from "@/mgc/extra/CopyButton.vue"
import SearchField from "@/mgc/workflow/SearchField.vue"
import { jsonRows, jsonSummary, type JsonValue } from "./data-text"

/* Дерево JSON с поиском по пути и копированием пути — как JsonInspector в React-ките. */
const props = withDefaults(defineProps<{ value: JsonValue; label?: string }>(), { label: "Структура JSON" })
const query = ref("")
const expanded = ref(new Set(["$"]))
const needle = computed(() => query.value.trim())
const view = computed(() => jsonRows(props.value, expanded.value, query.value))

function toggle(path: string) {
  const next = new Set(expanded.value)
  if (next.has(path)) next.delete(path)
  else next.add(path)
  expanded.value = next
}
</script>

<template>
  <section :aria-label="props.label" data-slot="json-inspector" class="grid min-w-0 gap-2">
    <SearchField v-model="query" label="Поиск по пути JSON" placeholder="Например: equipment" />
    <ul :class="inspectionViews.jsonList" aria-label="Узлы JSON">
      <li v-for="row in view.rows" :key="row.path" :class="inspectionViews.jsonRow" :style="{ paddingInlineStart: `${6 + Math.min(row.depth, 6) * 14}px` }">
        <Button
          v-if="row.count > 0 && !needle"
          variant="ghost"
          size="icon-xs"
          :aria-label="`${expanded.has(row.path) ? 'Свернуть' : 'Развернуть'} ${row.path}`"
          :aria-expanded="expanded.has(row.path)"
          @click="toggle(row.path)"
        >
          <ChevronDownIcon v-if="expanded.has(row.path)" /><ChevronRightIcon v-else />
        </Button>
        <code class="min-w-0 basis-24 grow break-words text-xs font-medium">{{ needle ? row.path : row.label }}</code>
        <code class="min-w-0 basis-28 grow break-words text-xs text-muted-foreground">{{ jsonSummary(row) }}</code>
        <CopyButton :text="row.path" :label="`Копировать путь ${row.path}`" />
      </li>
    </ul>
    <p v-if="!view.rows.length" class="text-sm text-muted-foreground">Меток с таким путём нет.</p>
    <p v-if="view.more" class="text-sm text-muted-foreground">Сузьте запрос, чтобы показать остальные узлы.</p>
  </section>
</template>
