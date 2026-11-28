<script setup lang="ts">
import { ref } from "vue"

import { BackLink, ModuleLink, RecordPager, RelatedRecords, StatusBadge, type Status } from "@mgc/ui-vue"
import Section from "./Section.vue"

const index = ref(2)
const related: { module: "andon" | "qrci" | "docs"; title: string; meta: string; status: Status }[] = [
  { module: "andon", title: "Простой линии 1 — 47 мин", meta: "28.11.2026", status: "done" },
  { module: "qrci", title: "QRCI-0193: течь гидравлики", meta: "Открыт", status: "in_progress" },
  { module: "docs", title: "Инструкция ТО пресса П-400", meta: "Ред. 4", status: "new" },
]
</script>

<template>
  <Section id="cross" title="Переходы между приложениями" description="Ссылки в смежные модули открываются в новой вкладке и окрашены акцентом своего модуля.">
    <div class="flex flex-wrap items-center gap-2">
      <ModuleLink module="andon" href="#">Простой линии 1</ModuleLink>
      <ModuleLink module="qrci" href="#">QRCI-0193</ModuleLink>
      <ModuleLink module="docs" href="#">Инструкция ТО</ModuleLink>
    </div>
    <RelatedRecords :items="related" class="max-w-xl">
      <template #status="{ item }"><StatusBadge :status="(item as (typeof related)[number]).status" /></template>
    </RelatedRecords>
  </Section>

  <Section id="inside" title="Внутри приложения">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <BackLink>К заявкам</BackLink>
      <RecordPager :index="index" :total="128" @prev="index--" @next="index++" />
    </div>
  </Section>
</template>
