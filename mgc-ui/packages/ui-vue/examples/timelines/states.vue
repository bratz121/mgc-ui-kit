<script setup lang="ts">
import { ref } from "vue"
import { StateTimeline, type StateRow, type StateSegment, type TimelineState } from "@mgc/ui-vue"

const at = (time: string) => `2026-11-30T${time}:00`
const states: Record<string, TimelineState> = {
  work: { label: "Работа", tone: "success" },
  stop: { label: "Авария", tone: "critical" },
  setup: { label: "Наладка", color: "var(--chart-1)" },
  parts: { label: "Нет комплектующих", color: "var(--chart-3)" },
  model: { label: "Модель" },
}
const rows: StateRow[] = [
  {
    id: "line",
    label: "Линия сборки №1",
    segments: [
      { id: "1", state: "work", start: at("08:00"), end: at("09:40") },
      { id: "2", state: "setup", start: at("09:40"), end: at("10:05"), description: "Переналадка на ГМ-41" },
      { id: "3", state: "work", start: at("10:05"), end: at("12:10") },
      { id: "4", state: "stop", start: at("12:10"), end: at("12:24"), description: "Течь гидравлики, пресс ПР-114" },
      { id: "5", state: "work", start: at("12:24"), end: at("14:18") },
      { id: "6", state: "parts", start: at("14:18"), description: "Ждём корпуса со склада" },
    ],
  },
  {
    id: "models",
    label: "Модели",
    showLabels: true,
    segments: [
      { id: "1", state: "model", label: "ПР-114", start: at("08:00"), end: at("09:40") },
      { id: "2", state: "model", label: "ГМ-41", start: at("10:05") },
    ],
  },
]
const opened = ref("")
const open = (segment: StateSegment) => (opened.value = segment.description ?? "без комментария")
</script>

<template>
  <div class="flex w-full flex-col gap-4">
    <StateTimeline
      :rows="rows"
      :states="states"
      :start="at('08:00')"
      :end="at('20:00')"
      :now="at('14:42')"
      label="Смена 30.11.2026"
      @segment-click="open"
    />
    <p class="text-sm text-muted-foreground">Открыт отрезок: {{ opened || "не выбран" }}</p>
  </div>
</template>
