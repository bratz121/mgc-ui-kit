<script setup lang="ts">
import { DownloadIcon, PlusIcon } from "@lucide/vue"
import { Button, PageTitle, SectionTitle, StatusBadge, toast } from "@mgc/ui-vue"

const back = () => toast("Возврат к списку заявок")
</script>

<template>
  <!-- :level="3" — только здесь, внутри примера; на странице приложения PageTitle один и остаётся h1 -->
  <div class="flex w-full flex-col gap-6">
    <PageTitle :level="3" title="Мониторинг почты" description="Площадка Липецк, обновлено в 10:42">
      <template #actions>
        <Button variant="outline"><DownloadIcon data-icon="inline-start" />Выгрузить</Button>
        <Button><PlusIcon data-icon="inline-start" />Создать</Button>
      </template>
    </PageTitle>

    <SectionTitle title="Выпуск по линиям" value="1 284 шт" :level="3">
      <Button variant="ghost" size="icon-sm"><DownloadIcon /><span class="sr-only">Выгрузить график</span></Button>
    </SectionTitle>

    <PageTitle :level="3" title="Запрос ЗИ-2026-118" show-back @back="back">
      <template #status><StatusBadge status="in_progress" /></template>
    </PageTitle>

    <PageTitle :level="3" title="Заголовок без плашки" variant="plain" />
  </div>
</template>
