<script setup lang="ts">
import Badge from "@/components/badge/Badge.vue"
import Button from "@/components/button/Button.vue"
import type { AvailabilityColumn, AvailabilityRow, AvailabilitySlot, AvailabilityState } from "./types"

/* Доступность ресурсов по слотам — как AvailabilityGrid в React-ките. v-model — выбранный свободный слот { rowId, columnId } или null. */
const props = defineProps<{ columns: readonly AvailabilityColumn[]; rows: readonly AvailabilityRow[] }>()
const model = defineModel<AvailabilitySlot | null>({ default: null })
const STATE_LABEL: Record<AvailabilityState, string> = { free: "Свободно", busy: "Занято", closed: "Недоступно" }
const stateOf = (row: AvailabilityRow, columnId: string): AvailabilityState => row.slots[columnId] ?? "closed"
const isSelected = (row: AvailabilityRow, columnId: string) => model.value?.rowId === row.id && model.value.columnId === columnId && stateOf(row, columnId) === "free"
</script>

<template>
  <div role="region" tabindex="0" aria-label="Доступность по слотам" data-slot="availability-grid" class="w-full min-w-0 overflow-x-auto rounded-xl border outline-none focus-visible:ring-2 focus-visible:ring-ring">
    <table class="w-full min-w-80 text-left text-sm">
      <caption class="sr-only">Доступность по слотам</caption>
      <thead class="border-b bg-muted">
        <tr>
          <th scope="col" class="p-2.5">Ресурс</th>
          <th v-for="column in props.columns" :key="column.id" scope="col" class="p-2.5">{{ column.label }}</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border">
        <tr v-for="row in props.rows" :key="row.id">
          <th scope="row" class="p-2.5 font-medium">{{ row.label }}</th>
          <td v-for="column in props.columns" :key="column.id" class="p-2">
            <Button
              v-if="stateOf(row, column.id) === 'free'"
              :variant="isSelected(row, column.id) ? 'default' : 'outline'"
              size="sm"
              :aria-pressed="isSelected(row, column.id)"
              :aria-label="`${STATE_LABEL.free}: ${row.label}, ${column.label}`"
              @click="model = { rowId: row.id, columnId: column.id }"
            >{{ STATE_LABEL.free }}</Button>
            <Badge v-else :variant="stateOf(row, column.id) === 'busy' ? 'warning' : 'secondary'">{{ STATE_LABEL[stateOf(row, column.id)] }}</Badge>
          </td>
        </tr>
      </tbody>
    </table>
    <p v-if="!props.rows.length" class="p-3 text-sm text-muted-foreground">Нет ресурсов для планирования.</p>
  </div>
</template>
