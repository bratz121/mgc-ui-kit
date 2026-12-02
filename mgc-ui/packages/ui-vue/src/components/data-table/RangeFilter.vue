<script setup lang="ts">
import type { Column } from "@tanstack/vue-table"
import { computed } from "vue"

import Button from "@/components/button/Button.vue"
import Input from "@/components/input/Input.vue"
import { fmtNum } from "./filters"

/* Фильтр «число от–до» с быстрыми порогами. */
const props = defineProps<{ column: Column<never, unknown> }>()

const unit = computed(() => props.column.columnDef.meta?.unit)
const value = computed(() => (props.column.getFilterValue() as [number | undefined, number | undefined] | undefined) ?? [undefined, undefined])
const bounds = computed(() => {
  const [lo, hi] = props.column.getFacetedMinMaxValues() ?? []
  return lo === undefined || hi === undefined ? null : { lo: Number(lo), hi: Number(hi) }
})
const quick = computed(() => {
  const b = bounds.value
  return b && b.hi > b.lo ? [0.25, 0.5, 0.75].map((k) => Math.round(b.lo + (b.hi - b.lo) * k)) : []
})
const set = (a: number | undefined, b: number | undefined) => props.column.setFilterValue(a === undefined && b === undefined ? undefined : [a, b])
const parse = (s: string | number | undefined) => (s === undefined || String(s).trim() === "" ? undefined : Number(String(s).replace(",", ".")))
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
        @update:model-value="(v) => set(parse(v), value[1])"
      />
      <span class="text-muted-foreground">—</span>
      <Input
        type="number"
        inputmode="decimal"
        class="w-28"
        :aria-label="`До${suffix}`"
        :placeholder="bounds ? `до ${fmtNum(bounds.hi)}` : 'до'"
        :model-value="value[1] ?? ''"
        @update:model-value="(v) => set(value[0], parse(v))"
      />
      <span v-if="unit" class="text-sm text-muted-foreground">{{ unit }}</span>
    </div>
    <div v-if="quick.length" class="flex flex-wrap gap-1.5">
      <Button v-for="q in quick" :key="q" variant="outline" size="xs" @click="set(q, undefined)">больше {{ fmtNum(q) }}{{ unit ? ` ${unit}` : "" }}</Button>
    </div>
  </div>
</template>
