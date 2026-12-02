<script setup lang="ts">
import { ref } from "vue"
import { Stepper, type StepperStep } from "@mgc/ui-vue"

const steps: StepperStep[] = [
  { id: "request", title: "Запрос", description: "Петрова А. С., 24.11" },
  { id: "estimate", title: "Оценка", description: "Нужно уточнить расчёт", status: "problem" },
  { id: "trial", title: "Пробная партия", description: "Не требуется", status: "skipped" },
  { id: "approve", title: "Согласование", description: "Срок 02.12" },
  { id: "launch", title: "Внедрение" },
]
const opened = ref("")
const open = (id: string) => (opened.value = steps.find((s) => s.id === id)?.title ?? "")
</script>

<template>
  <div class="flex w-full flex-col gap-4">
    <Stepper :steps="steps" value="approve" label="Этапы запроса" clickable @step-click="open" />
    <p class="text-sm text-muted-foreground">Открыт этап: {{ opened || "не выбран" }}</p>
  </div>
</template>
