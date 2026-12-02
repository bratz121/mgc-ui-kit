<script setup lang="ts">
import { computed, ref } from "vue"
import { BulkActionBar, Button, Checklist, FilterBar, SearchField, TransferList, type ActiveFilter } from "@mgc/ui-vue"

const search = ref("")
const selected = ref(["p1"])
const checked = ref<string[]>([])
const saved = ref("")
const filters = ref<ActiveFilter[]>([{ id: "shift", label: "Смена", value: "Утренняя" }, { id: "status", label: "Статус", value: "Активный" }])
const items = [{ id: "p1", label: "Привод А-114", description: "Цех № 1" }, { id: "p2", label: "Насос Н-602", description: "Цех № 2" }, { id: "p3", label: "Датчик Д-14", disabled: true }]
const tasks = [{ id: "identify", label: "Сверить номера" }, { id: "confirm", label: "Уведомить смену" }]
const visible = computed(() => items.filter((item) => selected.value.includes(item.id) || item.label.toLocaleLowerCase("ru").includes(search.value.trim().toLocaleLowerCase("ru"))))
function remove(id: string) { filters.value = filters.value.filter((item) => item.id !== id) }
function clearFilters() { filters.value = [] }
function save() { saved.value = "Назначено активов: " + selected.value.length; selected.value = [] }
</script>

<template>
  <div class="grid w-full min-w-0 gap-3">
    <SearchField v-model="search" label="Поиск оборудования" placeholder="Насос, датчик, привод" />
    <FilterBar :filters="filters" :on-remove="remove" :on-clear="clearFilters" />
    <TransferList v-model="selected" :items="visible" label="Оборудование для обслуживания" />
    <Checklist v-model="checked" :items="tasks" label="Подготовка списка" />
    <BulkActionBar :count="selected.length" @clear="selected = []">
      <Button type="button" size="sm" :disabled="checked.length !== tasks.length" @click="save">Назначить обслуживание</Button>
    </BulkActionBar>
    <p v-if="saved" role="status" class="text-sm text-success">{{ saved }}</p>
  </div>
</template>
