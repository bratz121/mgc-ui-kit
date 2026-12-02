<script setup lang="ts">
import { Badge, STATUS_LIST, StatusBadge } from "@mgc/ui-vue"
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex flex-wrap items-center gap-2">
      <StatusBadge v-for="s in STATUS_LIST" :key="s.key" :status="s.key" />
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <Badge>Основной</Badge>
      <Badge variant="secondary">Вторичный</Badge>
      <Badge variant="outline">Сварка</Badge>
      <Badge variant="success">+2,4%</Badge>
      <Badge variant="warning">Внимание</Badge>
      <Badge variant="destructive">Авария</Badge>
      <Badge variant="module">Модуль</Badge>
    </div>
  </div>
</template>
