<script setup lang="ts">
import type { Column } from "@tanstack/vue-table"
import { computed, inject, ref } from "vue"

import Button from "@/components/button/Button.vue"
import Input from "@/components/input/Input.vue"
import { SERVER_KEY } from "./filters"
import { fmtNum, parseBound, rangeFilterValue, rangeQuickValues } from "@kit/components/mgc/table-core"

/* Фильтр «число от–до» с быстрыми порогами. */
const props = defineProps<{ column: Column<never, unknown> }>()

const unit = computed(() => props.column.columnDef.meta?.unit)
const value = computed(() => (props.column.getFilterValue() as [number | undefined, number | undefined] | undefined) ?? [undefined, undefined])
const server = inject(SERVER_KEY, ref(false))
const bounds = computed(() => {
  if (server.value) return null
  const [lo, hi] = props.column.getFacetedMinMaxValues() ?? []
  return lo === undefined || hi === undefined ? null : { lo: Number(lo), hi: Number(hi) }
})
const quick = computed(() => rangeQuickValues(bounds.value?.lo, bounds.value?.hi))
const set = (a: number | undefined, b: number | undefined) => props.column.setFilterValue(rangeFilterValue(a, b))
const suffix = computed(() => (unit.value ? `, ${unit.value}` : ""))
</script>

<template>
  <div class="flex flex-col gap-3 p-3">
    <div class="flex items-center gap-2">
      <Input
        type="number"
        inputmode="decimal"
        class="w-28"
        :aria-label="`От${suffix}`"
        :placeholder="bounds ? `от ${fmtNum(bounds.lo)}` : 'от'"
        :model-value="value[0] ?? ''"
        @update:model-value="(v) => set(parseBound(v), value[1])"
      />
      <span class="text-muted-foreground">—</span>
      <Input
        type="number"
        inputmode="decimal"
        class="w-28"
        :aria-label="`До${suffix}`"
        :placeholder="bounds ? `до ${fmtNum(bounds.hi)}` : 'до'"
        :model-value="value[1] ?? ''"
        @update:model-value="(v) => set(value[0], parseBound(v))"
      />
      <span v-if="unit" class="text-sm text-muted-foreground">{{ unit }}</span>
    </div>
    <div v-if="quick.length" class="flex flex-wrap gap-1.5">
      <Button v-for="q in quick" :key="q" variant="outline" size="xs" @click="set(q, undefined)">больше {{ fmtNum(q) }}{{ unit ? ` ${unit}` : "" }}</Button>
    </div>
  </div>
</template>
