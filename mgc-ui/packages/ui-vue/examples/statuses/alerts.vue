<script setup lang="ts">
import { CircleCheckIcon, ClockIcon, TriangleAlertIcon } from "@lucide/vue"
import { Alert, AlertDescription, AlertTitle } from "@mgc/ui-vue"
</script>

<template>
  <div class="grid w-full gap-3 md:grid-cols-2">
    <Alert variant="success">
      <CircleCheckIcon />
      <AlertTitle>План выполнен</AlertTitle>
      <AlertDescription>Смена 2 выпустила 1 284 детали.</AlertDescription>
    </Alert>
    <Alert variant="info">
      <ClockIcon />
      <AlertTitle>Плановая остановка</AlertTitle>
      <AlertDescription>Линия 3 — 01.12.2026, 08:00–12:00.</AlertDescription>
    </Alert>
    <Alert variant="warning">
      <TriangleAlertIcon />
      <AlertTitle>Срок ППР истекает</AlertTitle>
      <AlertDescription>Пресс П-400 — до 30.11.2026.</AlertDescription>
    </Alert>
    <Alert variant="critical">
      <TriangleAlertIcon />
      <AlertTitle>Аварийная остановка</AlertTitle>
      <AlertDescription>Линия 1 стоит 14 минут.</AlertDescription>
    </Alert>
  </div>
</template>
