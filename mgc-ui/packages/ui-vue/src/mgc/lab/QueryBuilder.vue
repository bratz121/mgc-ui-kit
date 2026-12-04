<script setup lang="ts">
import { layout } from "@kit/recipes/layout"
import { PlusIcon, XIcon } from "@lucide/vue"

import Button from "@/components/button/Button.vue"
import { NativeSelect, NativeSelectOption } from "@/components/form"
import Input from "@/components/input/Input.vue"
import type { ColumnChoice, QueryCondition } from "./types"

/*
 * Конструктор условий — как QueryBuilder в React-ките. v-model — условия, v-model:mode — «all» или «any».
 * Событие add — «Добавить условие» (новое условие создаёт родитель: ему виден список полей и id).
 */
const props = defineProps<{ fields: readonly ColumnChoice[] }>()
const conditions = defineModel<QueryCondition[]>({ default: () => [] })
const mode = defineModel<"all" | "any">("mode", { default: "all" })
const emit = defineEmits<{ add: [] }>()

function update(id: string, next: Partial<QueryCondition>) {
  conditions.value = conditions.value.map((value) => (value.id === id ? { ...value, ...next } : value))
}
</script>

<template>
  <fieldset data-slot="query-builder" :class="layout.panel">
    <legend class="px-1 text-sm font-medium">Конструктор условий</legend>
    <NativeSelect aria-label="Связь условий" :model-value="mode" @update:model-value="mode = $event === 'any' ? 'any' : 'all'">
      <NativeSelectOption value="all">Выполнены все условия</NativeSelectOption>
      <NativeSelectOption value="any">Выполнено любое условие</NativeSelectOption>
    </NativeSelect>
    <ol v-if="conditions.length" class="mt-3 grid gap-2">
      <li v-for="(item, index) in conditions" :key="item.id" class="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-lg bg-muted/50 p-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto]">
        <NativeSelect class="col-span-2 w-full sm:col-span-1" :aria-label="`Поле условия ${index + 1}`" :model-value="item.field" @update:model-value="update(item.id, { field: $event ?? '' })">
          <NativeSelectOption v-for="field in props.fields" :key="field.id" :value="field.id">{{ field.label }}</NativeSelectOption>
        </NativeSelect>
        <NativeSelect class="col-span-2 w-full sm:col-span-1" :aria-label="`Оператор условия ${index + 1}`" :model-value="item.operator" @update:model-value="update(item.id, { operator: $event as QueryCondition['operator'] })">
          <NativeSelectOption value="contains">Содержит</NativeSelectOption>
          <NativeSelectOption value="equals">Равно</NativeSelectOption>
          <NativeSelectOption value="not-equals">Не равно</NativeSelectOption>
        </NativeSelect>
        <Input :aria-label="`Значение условия ${index + 1}`" placeholder="Введите значение" :model-value="item.value" @update:model-value="update(item.id, { value: String($event ?? '') })" />
        <Button variant="ghost" size="icon-sm" :aria-label="`Убрать условие ${index + 1}`" @click="conditions = conditions.filter((condition) => condition.id !== item.id)"><XIcon /></Button>
      </li>
    </ol>
    <Button class="mt-2" size="sm" variant="outline" :disabled="!props.fields.length" @click="emit('add')"><PlusIcon data-icon="inline-start" />Добавить условие</Button>
  </fieldset>
</template>
