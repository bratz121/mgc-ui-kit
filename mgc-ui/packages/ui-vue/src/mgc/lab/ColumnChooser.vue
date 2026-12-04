<script setup lang="ts">
import { layout } from "@kit/recipes/layout"
import { computed } from "vue"

import Checkbox from "@/components/checkbox/Checkbox.vue"
import type { ColumnChoice } from "./types"

/* Выбор колонок реестра — как ColumnChooser в React-ките. v-model — id видимых; обязательные (locked) не снимаются, меньше minimum — нельзя. */
const props = withDefaults(defineProps<{ columns: readonly ColumnChoice[]; minimum?: number }>(), { minimum: 1 })
const model = defineModel<string[]>({ default: () => [] })
const visible = computed(() => props.columns.filter((column) => column.locked || model.value.includes(column.id)))
const isChecked = (column: ColumnChoice) => Boolean(column.locked || model.value.includes(column.id))

function toggle(column: ColumnChoice, next: boolean | "indeterminate" | undefined) {
  model.value = props.columns.filter((item) => item.locked || (item.id === column.id ? next === true : model.value.includes(item.id))).map((item) => item.id)
}
</script>

<template>
  <fieldset data-slot="column-chooser" :class="layout.panel">
    <legend class="px-1 text-sm font-medium">Колонки реестра</legend>
    <ul class="grid gap-1">
      <li v-for="column in props.columns" :key="column.id">
        <label class="flex flex-wrap items-center gap-2 rounded-md px-1 py-1">
          <Checkbox
            :aria-label="column.label"
            :model-value="isChecked(column)"
            :disabled="column.locked || (isChecked(column) && visible.length <= props.minimum)"
            @update:model-value="toggle(column, $event)"
          />
          <span class="text-sm">{{ column.label }}</span>
          <small v-if="column.locked" class="text-muted-foreground">Обязательная</small>
        </label>
      </li>
    </ul>
  </fieldset>
</template>
