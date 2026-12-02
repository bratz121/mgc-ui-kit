<script setup lang="ts">
import { ref } from "vue"
import { Button, ResultState, ToggleGroup, ToggleGroupItem, type ResultStatus } from "@mgc/ui-vue"

const status = ref<ResultStatus>("offline")
const options: [ResultStatus, string][] = [["404", "404"], ["403", "Нет доступа"], ["500", "Ошибка сервера"], ["offline", "Нет связи"], ["success", "Успех"], ["empty", "Пусто"]]
function pick(value: unknown) {
  if (typeof value === "string" && value) status.value = value as ResultStatus
}
</script>

<template>
  <div class="flex w-full flex-col gap-4">
    <ToggleGroup type="single" variant="outline" class="flex-wrap" aria-label="Состояние" :model-value="status" @update:model-value="pick">
      <ToggleGroupItem v-for="[value, label] in options" :key="value" :value="value">{{ label }}</ToggleGroupItem>
    </ToggleGroup>
    <div class="rounded-xl border bg-card">
      <ResultState :status="status">
        <template #actions>
          <Button v-if="status === 'success'">К списку заявок</Button>
          <template v-else>
            <Button variant="outline">На главную</Button>
            <Button v-if="status === '500' || status === 'offline'">Повторить</Button>
          </template>
        </template>
        <template v-if="status === '500'" #details>ID запроса 7f3a-41c2 · 02.12.2026 09:14</template>
      </ResultState>
    </div>
  </div>
</template>
