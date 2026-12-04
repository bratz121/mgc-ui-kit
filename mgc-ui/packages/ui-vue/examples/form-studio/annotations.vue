<script setup lang="ts">
import { computed, ref } from "vue"
import { ColorPicker, ImageAnnotations, Input, RepeatableFieldGroup, type AnnotationPoint, type SceneAnnotation } from "@mgc/ui-vue"

const selected = ref<string | null>("center")
const items = ref<SceneAnnotation[]>([{ id: "center", label: "Привод", x: 50, y: 45 }, { id: "meter", label: "Датчик", x: 75, y: 65 }])
const swatches = [{ label: "Сталь", value: "#365BA1" }, { label: "Охра", value: "#92601C" }, { label: "Зелёный", value: "#367349" }]
const color = computed({
  get: () => items.value.find((item) => item.id === selected.value)?.color ?? "#365BA1",
  set: (value: string) => { items.value = items.value.map((item) => item.id === selected.value ? { ...item, color: value } : item) },
})
let count = 1
function add(point: AnnotationPoint) {
  const id = "mark-" + count++
  items.value = [...items.value, { ...point, id, label: "Метка " + count, color: color.value }]
  selected.value = id
}
function remove(id: string) {
  items.value = items.value.filter((item) => item.id !== id)
  if (selected.value === id) selected.value = items.value[0]?.id ?? null
}
const works = ref<readonly { id: string; name: string }[]>([{ id: "first", name: "Осмотреть привод" }])
function setName(id: string, name: string | number | undefined) {
  works.value = works.value.map((item) => item.id === id ? { ...item, name: String(name ?? "") } : item)
}
function addWork() { works.value = [...works.value, { id: "work-" + count++, name: "" }] }
</script>

<template>
  <div class="grid w-full min-w-0 gap-4 lg:grid-cols-2">
    <div class="grid min-w-0 gap-3">
      <ImageAnnotations v-model="selected" :items="items" editable @add="add" @remove="remove">
        <svg viewBox="0 0 600 180" preserveAspectRatio="none" class="h-full w-full text-muted-foreground" fill="none" stroke="currentColor" aria-hidden="true">
          <rect x="80" y="55" width="210" height="72" rx="12" />
          <rect x="330" y="65" width="140" height="54" rx="9" />
          <path d="M100 92H500 M285 55V127 M430 65V119" stroke-dasharray="5 5" />
        </svg>
      </ImageAnnotations>
      <ColorPicker v-model="color" label="Цвет выбранной отметки" :swatches="swatches" :disabled="!selected" />
    </div>
    <RepeatableFieldGroup v-model="works" :minimum="1" :maximum="5" label="Работы по схеме" @add="addWork">
      <template #default="{ item, index }">
        <Input :aria-label="'Работа ' + (index + 1)" :model-value="item.name" @update:model-value="setName(item.id, $event)" />
      </template>
    </RepeatableFieldGroup>
  </div>
</template>
