<script setup lang="ts">
import { ref } from "vue"
import { Button, ConfirmPopover, StatusBadge } from "@mgc/ui-vue"

const deleted = ref(false)
const remove = () => new Promise<void>((resolve) => setTimeout(() => { deleted.value = true; resolve() }, 600))
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <ConfirmPopover title="Удалить заявку ЗН-2026-00481?" description="Восстановить можно из корзины в течение 30 дней." confirm-label="Удалить" destructive :on-confirm="remove">
      <Button variant="outline" :disabled="deleted">Удалить заявку</Button>
    </ConfirmPopover>
    <p role="status" class="text-sm text-muted-foreground">
      <StatusBadge v-if="deleted" status="cancelled" label="Заявка удалена" />
      <template v-else>Нажмите — подтверждение появится рядом с кнопкой.</template>
    </p>
    <Button v-if="deleted" variant="ghost" size="sm" @click="deleted = false">Вернуть</Button>
  </div>
</template>
