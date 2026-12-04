<script setup lang="ts">
import { MeterGroup, type MeterSegment } from "@mgc/ui-vue"

const losses: MeterSegment[] = [
  { id: "breakdown", label: "Поломки", value: 47 },
  { id: "setup", label: "Наладка", value: 35 },
  { id: "parts", label: "Нет комплектующих", value: 18 },
  { id: "staff", label: "Нет людей", value: 3 },
]
</script>

<template>
  <MeterGroup :segments="losses" :total="480" unit="мин" label="Потери смены, 480 минут" />
</template>
