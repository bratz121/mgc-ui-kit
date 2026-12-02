<script setup lang="ts">
import { XIcon } from "@lucide/vue"
import type { HTMLAttributes } from "vue"

import Button from "@/components/button/Button.vue"
import { cn } from "@/lib/utils"
import type { ActiveFilter } from "./types"

/*
 * Активные фильтры — как FilterBar в React-ките. Событие remove(id); «Сбросить все» — если передан @clear и фильтров больше одного.
 * После удаления фокус переходит на соседнюю кнопку: клавиатура не теряется.
 */
const props = withDefaults(
  defineProps<{ filters: readonly ActiveFilter[]; label?: string; onRemove: (id: string) => void; onClear?: () => void; class?: HTMLAttributes["class"] }>(),
  { label: "Активные фильтры", onClear: undefined }
)

function remove(event: MouseEvent, filter: ActiveFilter) {
  const self = event.currentTarget as HTMLElement
  const region = self.closest("[data-slot=filter-bar]")
  const buttons = [...(region?.querySelectorAll<HTMLButtonElement>("li button") ?? [])]
  const index = buttons.findIndex((button) => button === self)
  const next = buttons[index + 1] ?? buttons[index - 1] ?? region?.querySelector("button")
  if (next !== self) next?.focus()
  props.onRemove(filter.id)
}
</script>

<template>
  <section v-if="props.filters.length" :aria-label="props.label" data-slot="filter-bar" :class="cn('flex min-w-0 flex-wrap items-center gap-2', props.class)">
    <ul class="flex min-w-0 flex-wrap gap-2" :aria-label="props.label">
      <li v-for="filter in props.filters" :key="filter.id" class="inline-flex min-w-0 max-w-full items-center gap-1 rounded-full border bg-muted py-0.5 pr-0.5 pl-2.5 text-sm">
        <span class="min-w-0 break-words"><span class="text-muted-foreground">{{ filter.label }}:</span> {{ filter.value }}</span>
        <Button variant="ghost" size="icon-xs" class="rounded-full" :aria-label="`Убрать фильтр «${filter.label}: ${filter.value}»`" @click="remove($event, filter)"><XIcon /></Button>
      </li>
    </ul>
    <Button v-if="props.onClear && props.filters.length > 1" variant="ghost" size="sm" @click="props.onClear()">Сбросить все</Button>
  </section>
</template>
