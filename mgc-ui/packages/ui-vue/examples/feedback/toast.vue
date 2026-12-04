<script setup lang="ts">
import { Button, toast } from "@mgc/ui-vue"

const created = () => toast.success("Заявка создана", { description: "ЗН-2026-00481" })
const warn = () => toast.warning("Срок выполнения истекает завтра")
const fail = () => toast.error("Не удалось сохранить")
</script>

<template>
  <!-- <Toaster /> ставится один раз в корне приложения -->
  <div class="flex flex-wrap gap-2">
    <Button variant="outline" @click="created">Успех</Button>
    <Button variant="outline" @click="warn">Предупреждение</Button>
    <Button variant="outline" @click="fail">Ошибка</Button>
  </div>
</template>
