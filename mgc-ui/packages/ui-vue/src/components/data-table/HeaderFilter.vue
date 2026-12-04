<script setup lang="ts">
import { FilterIcon } from "@lucide/vue"
import type { Column } from "@tanstack/vue-table"
import { computed, ref } from "vue"

import Button from "@/components/button/Button.vue"
import Input from "@/components/input/Input.vue"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/popover"
import { cn } from "@/lib/utils"
import DateFilter from "./DateFilter.vue"
import FilterOptions from "./FilterOptions.vue"
import RangeFilter from "./RangeFilter.vue"

/* Фильтр в шапке колонки: воронка рядом с названием, вид — по meta.filter. */
const props = defineProps<{ column: Column<never, unknown>; title: string }>()

const meta = computed(() => props.column.columnDef.meta)
const active = computed(() => props.column.getFilterValue() !== undefined)
const open = ref(false)
const manyOptions = computed(() => (meta.value?.filterOptions?.length ?? props.column.getFacetedUniqueValues().size) > 6)
const setText = (v: string | number | undefined) => props.column.setFilterValue(String(v ?? "").trim() ? v : undefined)
</script>

<template>
  <Popover v-model:open="open">
    <PopoverTrigger as-child>
      <button
        type="button"
        :aria-label="`Фильтр: ${props.title}${active ? ' (включён)' : ''}`"
        :class="
          cn(
            'relative inline-flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground/70 transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-[state=open]:bg-muted data-[state=open]:text-foreground',
            active && 'bg-selected text-foreground hover:bg-selected hover:text-foreground'
          )
        "
      >
        <FilterIcon class="size-3.5" />
        <span v-if="active" aria-hidden="true" class="absolute top-1 right-1 size-1.5 rounded-full bg-primary" />
      </button>
    </PopoverTrigger>
    <PopoverContent align="start" class="w-auto min-w-64 gap-0 p-0" :aria-label="`Фильтр: ${props.title}`">
      <div class="flex items-center justify-between gap-3 border-b px-3 py-2">
        <span class="text-sm font-medium">{{ props.title }}</span>
        <Button v-if="active" variant="ghost" size="xs" @click="props.column.setFilterValue(undefined)">Сбросить</Button>
      </div>
      <FilterOptions
        v-if="meta?.filter === 'select'"
        :column="props.column"
        :title="props.title"
        :options="meta.filterOptions"
        :search="manyOptions"
        :placeholder="`Найти: ${props.title.toLowerCase()}`"
      />
      <div v-else-if="meta?.filter === 'text'" class="p-3">
        <Input
          aria-label="Содержит"
          placeholder="Содержит…"
          :model-value="(props.column.getFilterValue() as string | undefined) ?? ''"
          @update:model-value="setText"
          @keydown.enter="open = false"
        />
      </div>
      <RangeFilter v-else-if="meta?.filter === 'range'" :column="props.column" />
      <DateFilter v-else-if="meta?.filter === 'date'" :column="props.column" />
    </PopoverContent>
  </Popover>
</template>
