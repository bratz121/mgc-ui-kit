<script setup lang="ts">
import { Progress, ProgressLabel, ProgressValue, Skeleton, Spinner } from "@mgc/ui-vue"
</script>

<template>
  <div class="grid w-full gap-6 md:grid-cols-3">
    <Progress :value="64">
      <ProgressLabel>Загрузка отчёта</ProgressLabel>
      <ProgressValue />
    </Progress>
    <div class="flex flex-col gap-2">
      <Skeleton class="h-4 w-3/4" />
      <Skeleton class="h-4 w-1/2" />
    </div>
    <div class="flex items-center gap-2 text-sm"><Spinner />Загрузка</div>
  </div>
</template>
