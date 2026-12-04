<script setup lang="ts">
import { ref } from "vue"
import { ComparisonSlider, DependencyBoard, MeasurementGauge, ShiftHandoff, SlaTimer } from "@mgc/ui-vue"

const position = ref(50)
const reading = ref(184)
const now = Date.UTC(2026, 10, 30, 10)
const completed = ref<string[]>([])
const tasks = [{ id: "lock", label: "Проверить блокировку", required: true }, { id: "measure", label: "Сверить показания", required: true }]
const steps = [{ id: "lock", label: "Блокировка" }, { id: "measure", label: "Замер", requires: ["lock"] }]
const checked = ref<string[]>([])
const accepted = ref(false)
function complete(id: string) { if (!completed.value.includes(id)) completed.value = [...completed.value, id] }
function read(event: Event) { reading.value = (event.currentTarget as HTMLInputElement).valueAsNumber }
</script>

<template>
  <div class="grid w-full min-w-0 gap-4 lg:grid-cols-2">
    <div class="grid min-w-0 content-start gap-3">
      <ComparisonSlider v-model="position">
        <template #before><div class="grid h-full place-items-center bg-muted text-sm">До настройки · 184 мс</div></template>
        <template #after><div class="grid h-full place-items-center bg-success-soft text-sm text-success">После настройки · 110 мс</div></template>
      </ComparisonSlider>
      <label class="grid gap-1 text-sm">Тестовый замер: {{ reading }} мс<input type="range" min="0" max="250" :value="reading" class="w-full accent-primary" @input="read" /></label>
      <MeasurementGauge :value="reading" :min="0" :max="250" :target-min="50" :target-max="150" label="Задержка линии" unit="мс" />
      <SlaTimer :deadline-ms="now + 540000" :now-ms="now" />
    </div>
    <div class="grid min-w-0 content-start gap-3">
      <DependencyBoard :steps="steps" :completed="completed" :on-complete="complete" />
      <ShiftHandoff v-model="checked" outgoing="Утренняя смена" incoming="Вечерняя смена" note="Продолжить наблюдение за шлюзом." :tasks="tasks" :accepted="accepted" @accept="accepted = true" />
    </div>
  </div>
</template>
