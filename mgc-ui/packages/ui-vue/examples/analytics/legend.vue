<script setup lang="ts">
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "vccs"
import { computed } from "vue"
import { ChartContainer, ChartTooltip, InteractiveLegend, useSeriesVisibility } from "@mgc/ui-vue"

const data = ["Пн", "Вт", "Ср", "Чт", "Пт"].map((day, i) => ({ day, line1: 78 + i, line2: 84 - i * 2, line3: 70 + ((i * 5) % 9) }))
const series = [
  { key: "line1", label: "Линия 1", color: "var(--chart-1)" },
  { key: "line2", label: "Линия 2", color: "var(--chart-2)" },
  { key: "line3", label: "Линия 3", color: "var(--chart-3)" },
]
const config = { line1: { label: "Линия 1" }, line2: { label: "Линия 2" }, line3: { label: "Линия 3" } }
const { hidden, toggle, only, reset, setHover, opacity } = useSeriesVisibility(series.map((s) => s.key))
const shown = computed(() => series.filter((s) => !hidden.value.has(s.key)))
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <InteractiveLegend :items="series" :hidden="hidden" mark="line" @toggle="toggle" @only="only" @hover="setHover" @reset="reset" />
    <ChartContainer :config="config" class="aspect-auto h-64 w-full">
      <LineChart :data="data" :margin="{ top: 8, right: 8, bottom: 0, left: 0 }">
        <CartesianGrid :vertical="false" />
        <XAxis data-key="day" :tick-line="false" :axis-line="false" />
        <YAxis :tick-line="false" :axis-line="false" :width="40" :domain="[60, 90]" :ticks="[60, 70, 80, 90]" />
        <ChartTooltip />
        <Line
          v-for="s in shown"
          :key="s.key"
          type="linear"
          :data-key="s.key"
          :stroke="s.color"
          :stroke-width="2"
          :stroke-opacity="opacity(s.key)"
          :dot="false"
        />
      </LineChart>
    </ChartContainer>
  </div>
</template>
