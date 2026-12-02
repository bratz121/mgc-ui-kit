<script setup lang="ts">
import { onBeforeUnmount, ref } from "vue"
import { Button, ModuleLoader } from "@mgc/ui-vue"

const progress = ref<number | undefined>(0)
let timer: ReturnType<typeof setInterval> | undefined
function run() {
  clearInterval(timer)
  progress.value = 0
  timer = setInterval(() => {
    progress.value = Math.min(100, (progress.value ?? 0) + 4)
    if (progress.value >= 100) clearInterval(timer)
  }, 120)
}
function endless() {
  clearInterval(timer)
  progress.value = undefined
}
run()
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <div class="flex flex-wrap gap-2">
      <Button @click="run">С процентом — заново</Button>
      <Button variant="outline" @click="endless">Без процента</Button>
    </div>
    <div class="relative h-[26rem] overflow-hidden rounded-xl border bg-background">
      <ModuleLoader module-key="change" class="absolute" title="Загрузка заявок…" subtitle="Получаем список изменений и согласований." :progress="progress" />
    </div>
  </div>
</template>
