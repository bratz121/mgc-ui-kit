<script setup lang="ts">
import { computed, ref } from "vue"
import { ColumnChooser, EditableGrid, QueryBuilder, SavedViews, SortBuilder, ViewModeSwitcher,
  type EditableRow, type QueryCondition, type SavedView, type SortCriterion, type ViewMode } from "@mgc/ui-vue"

const fields = [{ id: "status", label: "Статус", locked: true }, { id: "owner", label: "Ответственный", editable: true }]
const columns = ref(fields.map((item) => item.id))
const mode = ref<ViewMode>("list")
const conditions = ref<QueryCondition[]>([])
const combine = ref<"all" | "any">("all")
const order = ref<SortCriterion[]>([])
const views = ref<SavedView[]>([{ id: "all", label: "Все работы", protected: true }])
const current = ref("all")
const definitions = new Map<string, { columns: string[]; conditions: QueryCondition[]; combine: "all" | "any"; order: SortCriterion[]; mode: ViewMode }>()
const rows = ref<EditableRow[]>([
  { id: "1", label: "Осмотр привода", cells: { status: "Готово", owner: "Смена А" } },
  { id: "2", label: "Замена датчика", cells: { status: "В работе", owner: "Смена Б" } },
  { id: "3", label: "Замер вибрации", cells: { status: "Ожидает", owner: "Смена Б" } },
])
let count = 1
function add() {
  conditions.value = [...conditions.value, { id: "query-" + count++, field: "status", operator: "contains", value: "" }]
}
function edit(row: string, column: string, value: string) {
  rows.value = rows.value.map((entry) => entry.id === row ? { ...entry, cells: { ...entry.cells, [column]: value } } : entry)
}
function select(id: string) {
  current.value = id
  const entry = definitions.get(id)
  columns.value = entry?.columns ?? fields.map((item) => item.id)
  conditions.value = entry?.conditions ?? []
  combine.value = entry?.combine ?? "all"
  order.value = entry?.order ?? []
  mode.value = entry?.mode ?? "list"
}
function save(label: string) {
  const id = "view-" + count++
  definitions.set(id, { columns: [...columns.value], conditions: conditions.value.map((item) => ({ ...item })), combine: combine.value, order: order.value.map((item) => ({ ...item })), mode: mode.value })
  views.value = [...views.value, { id, label }]
  current.value = id
}
function remove(id: string) {
  definitions.delete(id)
  views.value = views.value.filter((item) => item.id !== id)
  if (current.value === id) select("all")
}
const visibleColumns = computed(() => fields.filter((item) => columns.value.includes(item.id)))
const shown = computed(() => {
  const active = conditions.value.filter((item) => item.value.trim())
  return rows.value.filter(({ cells }) => {
    const tests = active.map((item) => {
      const value = (cells[item.field] ?? "").toLocaleLowerCase("ru")
      const query = item.value.trim().toLocaleLowerCase("ru")
      return item.operator === "equals" ? value === query : item.operator === "not-equals" ? value !== query : value.includes(query)
    })
    return !active.length || (combine.value === "all" ? tests.every(Boolean) : tests.some(Boolean))
  }).sort((a, b) => {
    for (const item of order.value) {
      const cmp = (a.cells[item.field] ?? "").localeCompare(b.cells[item.field] ?? "", "ru")
      if (cmp) return item.direction === "asc" ? cmp : -cmp
    }
    return 0
  })
})
</script>

<template>
  <div class="grid w-full min-w-0 gap-4">
    <SavedViews :model-value="current" :views="views" :on-save="save" :on-remove="remove" @update:model-value="select" />
    <div class="grid min-w-0 items-start gap-3 lg:grid-cols-2">
      <div class="grid min-w-0 gap-3">
        <ColumnChooser v-model="columns" :columns="fields" />
        <SortBuilder v-model="order" :fields="fields" />
      </div>
      <QueryBuilder v-model="conditions" v-model:mode="combine" :fields="fields" @add="add" />
    </div>
    <ViewModeSwitcher v-model="mode" />
    <EditableGrid v-if="mode === 'list'" :columns="visibleColumns" :rows="shown" :on-cell-change="edit" />
    <ol v-else-if="shown.length" class="grid gap-2" :class="{ 'sm:grid-cols-2': mode === 'cards' }">
      <li v-for="row in shown" :key="row.id" class="rounded-lg border bg-card p-3 text-sm">
        <strong>{{ row.label }}</strong>
        <p v-for="column in visibleColumns" :key="column.id" class="text-muted-foreground">{{ column.label }}: {{ row.cells[column.id] }}</p>
      </li>
    </ol>
    <p v-else class="text-sm text-muted-foreground">Ничего не найдено.</p>
  </div>
</template>
