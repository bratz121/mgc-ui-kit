<script setup lang="ts">
import { Area, AreaChart, CartesianGrid, ReferenceLine, XAxis, YAxis } from "vccs"
import { ChartContainer, ChartTooltip, ThresholdSplit } from "@mgc/ui-vue"

const data = [182, 176, 168, 141, 128, 149, 171, 188].map((out, i) => ({ hour: `${8 + i}:00`, out }))
const values = data.map((d) => d.out)
const config = { out: { label: "Выпуск в час", color: "var(--chart-1)" } }
</script>

<template>
  <ChartContainer :config="config" class="aspect-auto h-64 w-full">
    <AreaChart :data="data" :margin="{ top: 8, right: 8, bottom: 0, left: 0 }">
      <ThresholdSplit id="hourly" :values="values" :threshold="150" />
      <CartesianGrid :vertical="false" />
      <XAxis data-key="hour" :tick-line="false" :axis-line="false" />
      <YAxis :tick-line="false" :axis-line="false" :width="40" :domain="[0, 200]" :ticks="[0, 50, 100, 150, 200]" />
      <ReferenceLine :y="150" stroke="var(--muted-foreground)" stroke-dasharray="4 4" />
      <ChartTooltip indicator="line" />
      <Area type="linear" data-key="out" stroke="url(#hourly-line)" fill="url(#hourly-fill)" :fill-opacity="1" :stroke-width="2" :dot="false" />
    </AreaChart>
  </ChartContainer>
</template>
