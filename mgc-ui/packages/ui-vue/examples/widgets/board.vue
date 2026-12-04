<script setup lang="ts">
import { ref } from "vue"
import { Button, Card, CardAction, CardContent, CardHeader, CardTitle, DragHandle, WidgetBoard, type WidgetItem } from "@mgc/ui-vue"

const editing = ref(false)
const widgets = ref<WidgetItem[]>([
  { id: "w1", type: "Выпуск за смену", size: 1 },
  { id: "w2", type: "Простои", size: 1 },
  { id: "w3", type: "OEE", size: 1 },
  { id: "w4", type: "Заявки", size: 3 },
])
const label = (w: { type: string }) => w.type
</script>

<template>
  <div class="flex w-full flex-col gap-4">
    <div>
      <Button :variant="editing ? 'default' : 'outline'" :aria-pressed="editing" @click="editing = !editing">
        {{ editing ? "Готово" : "Настроить дашборд" }}
      </Button>
    </div>
    <WidgetBoard v-slot="{ item }" v-model="widgets" :editing="editing" :get-label="label">
      <Card class="h-full">
        <CardHeader>
          <CardTitle>{{ item.type }}</CardTitle>
          <CardAction><DragHandle /></CardAction>
        </CardHeader>
        <CardContent class="text-sm text-muted-foreground">Виджет шириной {{ item.size }}</CardContent>
      </Card>
    </WidgetBoard>
  </div>
</template>
