<script setup lang="ts">
import { computed, ref } from "vue"
import { SearchIcon } from "@lucide/vue"
import Input from "@/components/input/Input.vue"
import NativeSelect from "@/components/form/NativeSelect.vue"
import { clock, PRIORITY, PRIORITY_TONE } from "./labels"
import type { DispatchLog, DispatchPriority } from "./types"

const props = defineProps<{ entries: readonly DispatchLog[] }>()
const query = ref("")
const priority = ref<DispatchPriority | "all">("all")
const rows = computed(() => {
  const needle = query.value.trim().toLocaleLowerCase("ru")
  return props.entries.filter((entry) => (priority.value === "all" || priority.value === entry.priority)
    && [entry.source, entry.message, entry.detail].some((value) => value?.toLocaleLowerCase("ru").includes(needle)))
})
</script>

<template>
  <div class="grid min-w-0 gap-3">
    <div class="flex flex-wrap items-center gap-2">
      <div class="relative min-w-40 flex-1">
        <SearchIcon aria-hidden="true" class="pointer-events-none absolute top-2 left-2.5 size-4 text-muted-foreground" />
        <Input type="search" aria-label="Поиск по журналу" class="pl-9" placeholder="Источник, сообщение или код" v-model="query" />
      </div>
      <NativeSelect :model-value="priority" aria-label="Уровень журнала" @update:model-value="priority = ($event ?? 'all') as typeof priority">
        <option value="all">Все уровни</option>
        <option v-for="(label, key) in PRIORITY" :key="key" :value="key">{{ label }}</option>
      </NativeSelect>
    </div>
    <p class="text-xs text-muted-foreground" role="status">Записей: {{ rows.length }}</p>
    <ul v-if="rows.length" aria-label="Записи журнала" class="max-h-72 divide-y overflow-auto rounded-lg border bg-muted/30">
      <li v-for="entry in rows" :key="entry.id" class="px-3 py-2.5 text-sm">
        <span class="font-mono text-xs tabular-nums text-muted-foreground">{{ clock(entry.at) }} UTC</span>
        <span class="mx-1 rounded px-1 text-xs" :class="PRIORITY_TONE[entry.priority]">{{ PRIORITY[entry.priority] }}</span>
        <span class="break-words"><strong class="font-medium">{{ entry.source }}</strong> · {{ entry.message }}</span>
        <details v-if="entry.detail" class="mt-1 text-xs">
          <summary class="w-fit cursor-pointer text-muted-foreground">Диагностика</summary>
          <pre class="mt-1 break-all whitespace-pre-wrap">{{ entry.detail }}</pre>
        </details>
      </li>
    </ul>
    <p v-else class="rounded-lg border border-dashed p-3 text-sm text-muted-foreground">Записей по этому запросу нет.</p>
  </div>
</template>
