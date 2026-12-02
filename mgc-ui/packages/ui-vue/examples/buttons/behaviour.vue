<script setup lang="ts">
import { SaveIcon } from "@lucide/vue"
import { AsyncButton, Button, HoldButton, Spinner, toast } from "@mgc/ui-vue"

const save = () => new Promise((done) => setTimeout(done, 900))
const stop = () => toast.error("Линия остановлена")
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <AsyncButton :action="save"><SaveIcon data-icon="inline-start" />Сохранить</AsyncButton>
    <HoldButton @confirm="stop">Остановить линию</HoldButton>
    <Button variant="outline" disabled><Spinner />Загрузка</Button>
  </div>
</template>
