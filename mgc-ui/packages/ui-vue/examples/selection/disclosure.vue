<script setup lang="ts">
import { ref } from "vue"
import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger, ExpandableText, ShowMoreList } from "@mgc/ui-vue"

const open = ref(false)
const events = Array.from({ length: 8 }, (_, i) => ({ time: `${8 + i}:15`, text: i % 2 ? "Остановка: смена оснастки" : "Пуск линии" }))
</script>

<template>
  <div class="grid w-full gap-6 md:grid-cols-2">
    <ShowMoreList :items="events" :initial="3" :step="3">
      <template #item="{ item }">
        <div class="flex gap-3 border-b py-1.5 text-sm">
          <span class="font-mono text-muted-foreground tabular-nums">{{ item.time }}</span>{{ item.text }}
        </div>
      </template>
    </ShowMoreList>
    <div class="flex flex-col gap-4">
      <ExpandableText :lines="2">
        Пресс остановлен для замены уплотнений гидроцилиндра. Обнаружена течь масла в районе штока, уровень масла снизился на 12 %. После ремонта
        нужны проверка давления и пробный цикл, результаты запишите в журнал.
      </ExpandableText>
      <Collapsible v-model:open="open">
        <CollapsibleTrigger as-child>
          <Button variant="outline" size="sm">{{ open ? "Скрыть параметры" : "Показать параметры" }}</Button>
        </CollapsibleTrigger>
        <CollapsibleContent class="pt-3 text-sm text-muted-foreground">Давление 160 бар, температура масла 45 °C</CollapsibleContent>
      </Collapsible>
    </div>
  </div>
</template>
