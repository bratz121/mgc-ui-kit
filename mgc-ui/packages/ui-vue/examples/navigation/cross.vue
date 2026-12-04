<script setup lang="ts">
import { ref } from "vue"
import { BackLink, ModuleLink, ModuleSwitcher, RecordPager, RelatedRecords, type PlatformModuleKey } from "@mgc/ui-vue"

const index = ref(2)
const related: { module: PlatformModuleKey; title: string; meta: string }[] = [
  { module: "andon", title: "Простой линии 1 — 47 мин", meta: "28.11.2026" },
  { module: "qrci", title: "QRCI-0193: течь гидравлики", meta: "Открыт" },
]
</script>

<template>
  <div class="flex w-full flex-col gap-6">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <BackLink>К заявкам</BackLink>
      <RecordPager :index="index" :total="128" @prev="index -= 1" @next="index += 1" />
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <ModuleLink module="andon" href="#navigation">Простой линии 1</ModuleLink>
      <ModuleLink module="docs" href="#navigation">Инструкция ТО</ModuleLink>
      <ModuleSwitcher current="maintenance" />
    </div>
    <RelatedRecords :items="related" class="max-w-xl" />
  </div>
</template>
