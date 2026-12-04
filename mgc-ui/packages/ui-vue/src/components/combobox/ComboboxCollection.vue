<script setup lang="ts">
import { computed, inject } from "vue"

import { COMBOBOX_GROUP_KEY, useCombobox } from "./context"
import type { ComboboxOption } from "./types"

/* Перебор вариантов группы (или всех): <ComboboxCollection v-slot="{ item }"><ComboboxItem :value="item.value">… */
const ctx = useCombobox()
const group = inject(COMBOBOX_GROUP_KEY, undefined)
const items = computed<ComboboxOption[]>(() => group?.value ?? ctx.items.value.flatMap((i) => ("items" in i ? i.items : [i])))
</script>

<template>
  <template v-for="item in items" :key="item.value"><slot :item="item" /></template>
</template>
