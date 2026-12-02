<script setup lang="ts">
import { CheckIcon, MessageSquareIcon, OctagonXIcon, WrenchIcon } from "@lucide/vue"
import { StatusBadge, Timeline, TimelineGroup, TimelineItem } from "@mgc/ui-vue"
</script>

<template>
  <Timeline class="max-w-xl">
    <TimelineGroup title="Сегодня">
      <TimelineItem title="Ремонт начат" time="14:32" author="Иванов И. И., слесарь" current>
        <template #icon><WrenchIcon /></template>
        <template #status><StatusBadge status="in_progress" /></template>
        Меняем уплотнение гидроцилиндра, запчасть на месте.
      </TimelineItem>
      <TimelineItem title="Добавлен комментарий" time="14:24" author="Петрова А. С., мастер">
        <template #icon><MessageSquareIcon /></template>
        Течь усиливается под нагрузкой.
      </TimelineItem>
      <TimelineItem title="Линия остановлена" time="14:18" author="Автоматически, датчик давления" tone="critical">
        <template #icon><OctagonXIcon /></template>
      </TimelineItem>
    </TimelineGroup>
    <TimelineGroup title="29.11.2026">
      <TimelineItem title="Плановое ТО выполнено" time="09:40" author="Сидоров П. К., наладчик" tone="success">
        <template #icon><CheckIcon /></template>
      </TimelineItem>
      <TimelineItem title="Заявка создана" time="08:05" author="Петрова А. С., мастер" />
    </TimelineGroup>
  </Timeline>
</template>
