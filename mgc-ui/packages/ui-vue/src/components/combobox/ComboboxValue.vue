<script setup lang="ts">
import { computed } from "vue"

import { useCombobox } from "./context"

/* Выбранное значение текстом; свой вид — слотом: <ComboboxValue v-slot="{ value }"> (при multiple value — массив). */
const { selected, multiple, labelOf } = useCombobox()
const value = computed(() => (multiple.value ? selected.value : selected.value[0]))
</script>

<template>
  <slot :value="value" :label="selected.map(labelOf).join(', ')">{{ selected.map(labelOf).join(", ") }}</slot>
</template>
