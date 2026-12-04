<script setup lang="ts">
import { layout } from "@kit/recipes/layout"
import { ArrowDownIcon, ArrowUpIcon, PlusIcon, XIcon } from "@lucide/vue"
import { computed } from "vue"

import Button from "@/components/button/Button.vue"
import type { ColumnChoice, SortCriterion } from "./types"

/* Приоритеты сортировки — как SortBuilder в React-ките. v-model — список критериев по порядку. */
const props = defineProps<{ fields: readonly ColumnChoice[] }>()
const model = defineModel<SortCriterion[]>({ default: () => [] })
const nextField = computed(() => props.fields.find((field) => !model.value.some((criterion) => criterion.field === field.id)))
const label = (field: string) => props.fields.find((item) => item.id === field)?.label ?? field
const directionLabel = (criterion: SortCriterion) => (criterion.direction === "asc" ? "По возрастанию" : "По убыванию")

function move(index: number, delta: -1 | 1) {
  const next = [...model.value]
  const target = index + delta
  if (target < 0 || target >= next.length) return
  ;[next[index], next[target]] = [next[target], next[index]]
  model.value = next
}
function flip(index: number) {
  model.value = model.value.map((item, i) => (i === index ? { ...item, direction: item.direction === "asc" ? "desc" : "asc" } : item))
}
function add() {
  if (nextField.value) model.value = [...model.value, { field: nextField.value.id, direction: "asc" }]
}
</script>

<template>
  <fieldset data-slot="sort-builder" :class="layout.panel">
    <legend class="px-1 text-sm font-medium">Приоритеты сортировки</legend>
    <ol class="grid gap-2">
      <li v-for="(criterion, index) in model" :key="criterion.field" class="flex min-w-0 flex-wrap items-center gap-1.5 rounded-md bg-muted/50 p-2">
        <span class="min-w-0 grow break-words text-sm">{{ index + 1 }}. {{ label(criterion.field) }}</span>
        <Button variant="outline" size="sm" :aria-label="`${directionLabel(criterion)}: ${label(criterion.field)}`" @click="flip(index)">{{ directionLabel(criterion) }}</Button>
        <Button variant="ghost" size="icon-sm" :aria-label="`Выше: ${label(criterion.field)}`" :disabled="!index" @click="move(index, -1)"><ArrowUpIcon /></Button>
        <Button variant="ghost" size="icon-sm" :aria-label="`Ниже: ${label(criterion.field)}`" :disabled="index === model.length - 1" @click="move(index, 1)"><ArrowDownIcon /></Button>
        <Button variant="ghost" size="icon-sm" :aria-label="`Убрать сортировку: ${label(criterion.field)}`" @click="model = model.filter((_, i) => i !== index)"><XIcon /></Button>
      </li>
    </ol>
    <p v-if="!model.length" class="text-sm text-muted-foreground">Используется исходный порядок.</p>
    <Button class="mt-2" variant="outline" size="sm" :disabled="!nextField" @click="add"><PlusIcon data-icon="inline-start" />{{ nextField ? `Добавить: ${nextField.label}` : "Все поля добавлены" }}</Button>
  </fieldset>
</template>
