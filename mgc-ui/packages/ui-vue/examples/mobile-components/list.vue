<script setup lang="ts">
import { ArchiveIcon, CheckIcon } from "@lucide/vue"
import { ref } from "vue"
import { MobileListItem, SwipeRow, type SwipeAction } from "@mgc/ui-vue"

const done = ref("")
const actions: SwipeAction[] = [
  { id: "archive", label: "В архив", icon: ArchiveIcon, tone: "secondary" },
  { id: "accept", label: "Принять", icon: CheckIcon },
]
</script>

<template>
  <div class="mx-auto flex w-full max-w-sm flex-col gap-3">
    <div class="overflow-hidden rounded-2xl border">
      <MobileListItem code="П-04" title="Пресс гидравлический" description="Авария 18 мин · мастер в пути" label="Авария" tone="critical" value="0 шт/ч" interactive />
      <MobileListItem code="С-12" title="Сварочный робот KR-12" description="Заказ 4471 · 312 из 400" label="Работает" tone="success" value="96 шт/ч" interactive />
      <MobileListItem code="Л-02" title="Линия окраски" description="Ждёт материал · 7 мин" label="Простой" tone="warning" value="0 шт/ч" interactive />
    </div>
    <div class="overflow-hidden rounded-2xl border">
      <SwipeRow :actions="actions" @action="done = $event === 'accept' ? 'Заявка принята' : 'Заявка в архиве'">
        <MobileListItem code="К-01" title="Конвейер сборки" description="Сдвиньте влево" label="Новая" tone="info" />
      </SwipeRow>
    </div>
    <p role="status" class="text-sm text-muted-foreground">{{ done }}</p>
  </div>
</template>
