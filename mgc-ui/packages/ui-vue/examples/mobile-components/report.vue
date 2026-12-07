<script setup lang="ts">
import { BoxIcon, DropletIcon, EllipsisIcon, ShieldCheckIcon, WrenchIcon, ZapIcon } from "@lucide/vue"
import { ref } from "vue"
import { Button, ChoiceTiles, ElapsedTimer, QuantityPad } from "@mgc/ui-vue"

const since = Date.now() - (24 * 60 + 10) * 1000
const reason = ref<string | null>("hydraulics")
const quantity = ref(312)
const reasons = [
  { value: "hydraulics", label: "Гидравлика", icon: DropletIcon },
  { value: "electrics", label: "Электрика", icon: ZapIcon },
  { value: "material", label: "Материал", icon: BoxIcon },
  { value: "tooling", label: "Оснастка", icon: WrenchIcon },
  { value: "quality", label: "Качество", icon: ShieldCheckIcon },
  { value: "other", label: "Другое", icon: EllipsisIcon },
]
</script>

<template>
  <div class="mx-auto flex w-full max-w-sm flex-col gap-4">
    <ElapsedTimer :since="since" />
    <ChoiceTiles v-model="reason" :options="reasons" aria-label="Причина простоя" />
    <QuantityPad v-model="quantity" label="Выпуск за смену, шт" :plan="400" />
    <Button size="lg">Закрыть простой</Button>
  </div>
</template>
