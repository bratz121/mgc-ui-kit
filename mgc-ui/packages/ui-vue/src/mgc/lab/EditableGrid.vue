<script setup lang="ts">
import { nextTick, ref } from "vue"

import Button from "@/components/button/Button.vue"
import Input from "@/components/input/Input.vue"
import type { EditableColumn, EditableRow } from "./types"

/*
 * Таблица с правкой в ячейке — как EditableGrid в React-ките. onCellChange(rowId, columnId, value).
 * Enter сохраняет, Escape отменяет; фокус возвращается на ячейку.
 */
const props = withDefaults(
  defineProps<{ columns: readonly EditableColumn[]; rows: readonly EditableRow[]; onCellChange: (rowId: string, columnId: string, value: string) => void; label?: string }>(),
  { label: "Редактируемый реестр" }
)
const edit = ref<{ row: string; column: string; draft: string } | null>(null)
const viewport = ref<HTMLDivElement | null>(null)

async function start(row: string, column: string, draft: string) {
  edit.value = { row, column, draft }
  await nextTick()
  viewport.value?.querySelector<HTMLInputElement>("td form input")?.focus()
}
function finish(element: HTMLElement) {
  const cell = element.closest("td")
  edit.value = null
  requestAnimationFrame(() => {
    const trigger = cell?.isConnected ? cell.querySelector<HTMLButtonElement>("button") : null
    ;(trigger ?? viewport.value)?.focus()
  })
}
function save(event: Event, row: string, column: string) {
  if (!edit.value) return
  props.onCellChange(row, column, edit.value.draft)
  finish(event.currentTarget as HTMLElement)
}
function onKeydown(event: KeyboardEvent) {
  if (event.key !== "Escape") return
  event.stopPropagation()
  finish(event.currentTarget as HTMLElement)
}
</script>

<template>
  <div ref="viewport" role="region" :aria-label="props.label" tabindex="0" data-slot="editable-grid" class="w-full min-w-0 overflow-x-auto rounded-xl border outline-none focus-visible:ring-2 focus-visible:ring-ring">
    <table class="w-full min-w-96 text-left text-sm">
      <caption class="sr-only">{{ props.label }}</caption>
      <thead class="border-b bg-muted">
        <tr>
          <th scope="col" class="p-2.5">Запись</th>
          <th v-for="column in props.columns" :key="column.id" scope="col" class="p-2.5">{{ column.label }}</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-border">
        <tr v-for="row in props.rows" :key="row.id">
          <th scope="row" class="p-2.5 font-medium">{{ row.label }}</th>
          <td v-for="column in props.columns" :key="column.id" class="min-w-28 p-2">
            <form v-if="edit && edit.row === row.id && edit.column === column.id" class="grid min-w-32 gap-1" @submit.prevent="save($event, row.id, column.id)">
              <Input v-model="edit.draft" :aria-label="`Правка: ${row.label}: ${column.label}`" @keydown="onKeydown" />
              <div class="flex flex-wrap gap-1">
                <Button size="xs" type="submit">Сохранить</Button>
                <Button size="xs" type="button" variant="ghost" @click="finish($event.currentTarget as HTMLElement)">Отмена</Button>
              </div>
            </form>
            <Button
              v-else-if="column.editable"
              size="sm"
              variant="ghost"
              class="max-w-64 whitespace-normal text-left"
              :aria-label="`${row.cells[column.id] || 'Заполнить'}: редактировать ${row.label}: ${column.label}`"
              @click="start(row.id, column.id, row.cells[column.id] ?? '')"
            >{{ row.cells[column.id] || "Заполнить" }}</Button>
            <span v-else class="break-words">{{ row.cells[column.id] || "Не задано" }}</span>
          </td>
        </tr>
      </tbody>
    </table>
    <p v-if="!props.rows.length" class="p-3 text-sm text-muted-foreground">Нет записей. Измените условия отбора.</p>
  </div>
</template>
