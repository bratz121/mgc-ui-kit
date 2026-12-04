<script setup lang="ts">
import { CheckIcon } from "@lucide/vue"
import type { Column } from "@tanstack/vue-table"
import { computed, inject, ref } from "vue"

import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from "@/components/command"
import { cn } from "@/lib/utils"
import type { FilterOption } from "./columns"
import { SERVER_KEY } from "./filters"

/* Список значений фильтра: флажки, счётчики, поиск (если вариантов много). Общий для тулбара и шапки колонки. */
const props = defineProps<{ column: Column<never, unknown>; title: string; options?: FilterOption[]; search: boolean; placeholder: string; reset?: boolean }>()

const server = inject(SERVER_KEY, ref(false))
const counts = computed(() => props.column.getFacetedUniqueValues())
const list = computed<FilterOption[]>(
  () =>
    props.options ??
    Array.from(counts.value.keys())
      .map(String)
      .sort((a, b) => a.localeCompare(b, "ru"))
      .map((v) => ({ value: v, label: v }))
)
const selected = computed(() => new Set((props.column.getFilterValue() as string[] | undefined) ?? []))
function toggle(value: string) {
  const next = new Set(selected.value)
  if (!next.delete(value)) next.add(value)
  props.column.setFilterValue(next.size ? Array.from(next) : undefined)
}
</script>

<template>
  <Command>
    <CommandInput v-if="props.search" :placeholder="props.placeholder" />
    <CommandList :aria-label="props.title">
      <CommandEmpty>Ничего не найдено</CommandEmpty>
      <CommandGroup>
        <CommandItem v-for="o in list" :key="o.value" :value="o.label" @select="toggle(o.value)">
          <span
            :class="
              cn(
                'flex size-4 items-center justify-center rounded-[4px] border border-input',
                selected.has(o.value) && 'border-primary bg-primary text-primary-foreground'
              )
            "
          >
            <CheckIcon v-if="selected.has(o.value)" class="size-3 text-primary-foreground!" />
          </span>
          <component :is="o.icon" v-if="o.icon" />
          <span class="flex-1">{{ o.label }}<span v-if="selected.has(o.value)" class="sr-only"> — выбрано</span></span>
          <span class="text-xs text-muted-foreground tabular-nums">{{ server ? o.count : (counts.get(o.value) ?? 0) }}</span>
        </CommandItem>
      </CommandGroup>
      <template v-if="props.reset && selected.size > 0">
        <CommandSeparator />
        <CommandGroup>
          <CommandItem value="Сбросить фильтр" class="justify-center" @select="props.column.setFilterValue(undefined)">Сбросить фильтр</CommandItem>
        </CommandGroup>
      </template>
    </CommandList>
  </Command>
</template>
