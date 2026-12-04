<script setup lang="ts">
import { Bar, CartesianGrid, ComposedChart, Scatter, XAxis, YAxis } from "vccs"
import { ChartCard, ChartContainer, ChartLegend, ChartTooltip, niceTicks, PlanTick, type ChartTableColumn } from "@mgc/ui-vue"

const data = [
  { day: "Пн", fact: 420, plan: 400 },
  { day: "Вт", fact: 380, plan: 400 },
  { day: "Ср", fact: 455, plan: 430 },
  { day: "Чт", fact: 410, plan: 430 },
  { day: "Пт", fact: 470, plan: 450 },
]
const config = {
  fact: { label: "Факт", color: "var(--chart-1)" },
  plan: { label: "План", color: "var(--foreground)" },
}
const columns: ChartTableColumn<(typeof data)[number]>[] = [
  { key: "day", label: "День" },
  { key: "fact", label: "Факт, шт", align: "right" },
  { key: "plan", label: "План, шт", align: "right" },
]
const ticks = niceTicks(500)
const pieces = (v: unknown) => `${v} шт`
</script>

<template>
  <ChartCard title="Выпуск по дням" description="Текущая неделя, шт" :data="data" :columns="columns" class="w-full">
    <ChartContainer :config="config" class="aspect-auto h-64 w-full">
      <ComposedChart :data="data" :margin="{ top: 8, right: 8, bottom: 0, left: 0 }">
        <CartesianGrid :vertical="false" />
        <XAxis data-key="day" :tick-line="false" :axis-line="false" />
        <YAxis :tick-line="false" :axis-line="false" :width="40" :ticks="ticks" :domain="[0, ticks[ticks.length - 1]]" />
        <ChartTooltip :value-formatter="pieces" />
        <ChartLegend />
        <Bar data-key="fact" fill="var(--color-fact)" :radius="[4, 4, 0, 0]" :bar-size="28" />
        <Scatter data-key="plan" fill="var(--color-plan)">
          <template #shape="{ cx, cy }"><PlanTick :cx="cx" :cy="cy" :size="36" /></template>
        </Scatter>
      </ComposedChart>
    </ChartContainer>
  </ChartCard>
</template>
