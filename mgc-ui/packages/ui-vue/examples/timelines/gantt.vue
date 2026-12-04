<script setup lang="ts">
import { ref } from "vue"
import { Gantt, ToggleGroup, ToggleGroupItem, type GanttScale, type GanttTask } from "@mgc/ui-vue"

const tasks: GanttTask[] = [
  { id: "1", group: "Подготовка", title: "Чертежи оснастки", description: "Петрова А. С.", start: "2026-11-02", end: "2026-11-13", progress: 100 },
  { id: "2", group: "Подготовка", title: "Закупка комплектующих", description: "Сидоров П. К.", start: "2026-11-09", end: "2026-11-27", progress: 70 },
  { id: "3", group: "Монтаж", title: "Монтаж оснастки", description: "Иванов И. И.", start: "2026-11-23", end: "2026-12-11", progress: 35 },
  { id: "4", group: "Монтаж", title: "Пробная партия", description: "Участок сборки", start: "2026-12-14", end: "2026-12-18" },
  { id: "5", group: "Монтаж", title: "Запуск линии", start: "2026-12-21" },
]
const scale = ref<GanttScale>("week")
const opened = ref("")
const setScale = (value: unknown) => {
  if (value) scale.value = value as GanttScale
}
</script>

<template>
  <div class="flex w-full min-w-0 flex-col gap-4">
    <ToggleGroup type="single" variant="outline" :model-value="scale" aria-label="Масштаб графика" @update:model-value="setScale">
      <ToggleGroupItem value="day">Дни</ToggleGroupItem>
      <ToggleGroupItem value="week">Недели</ToggleGroupItem>
      <ToggleGroupItem value="month">Месяцы</ToggleGroupItem>
    </ToggleGroup>
    <Gantt :tasks="tasks" :scale="scale" today="2026-11-30" label="План запуска линии" clickable @task-click="(t) => (opened = t.title)" />
    <p class="text-sm text-muted-foreground">Открыта задача: {{ opened || "не выбрана" }}</p>
  </div>
</template>
