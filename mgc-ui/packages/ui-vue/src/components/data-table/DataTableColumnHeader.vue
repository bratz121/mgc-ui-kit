<script setup lang="ts" generic="TData, TValue">
import { ArrowDownIcon, ArrowUpIcon, ChevronsUpDownIcon } from "@lucide/vue"
import type { Column } from "@tanstack/vue-table"
import { computed } from "vue"

import { cn } from "@/lib/utils"

const props = defineProps<{ column: Column<TData, TValue>; title: string; class?: string }>()
const right = computed(() => props.column.columnDef.meta?.align === "right")
const sorted = computed(() => props.column.getIsSorted())
const icon = computed(() => (sorted.value === "asc" ? ArrowUpIcon : sorted.value === "desc" ? ArrowDownIcon : ChevronsUpDownIcon))
const hint = computed(() =>
  sorted.value === "asc" ? "По возрастанию — нажмите для убывания" : sorted.value === "desc" ? "По убыванию — нажмите, чтобы сбросить" : "Сортировать"
)
</script>

<template>
  <span v-if="!props.column.getCanSort()" :class="cn(right && 'block text-right', props.class)">{{ props.title }}</span>
  <button
    v-else
    type="button"
    :title="hint"
    :class="
      cn(
        '-mx-1.5 inline-flex h-7 items-center gap-1 rounded-md px-1.5 transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50',
        sorted && 'text-foreground',
        right && 'ml-auto flex flex-row-reverse',
        props.class
      )
    "
    @click="props.column.toggleSorting(sorted === 'asc')"
  >
    {{ props.title }}
    <component :is="icon" :class="cn('size-3.5', !sorted && 'opacity-50')" />
  </button>
</template>
