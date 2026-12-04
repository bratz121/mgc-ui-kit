<script setup lang="ts">
import { RingProgress } from "@mgc/ui-vue"
</script>

<template>
  <div class="flex flex-wrap items-center gap-8">
    <RingProgress aria-label="Выполнение плана смены" :value="1248" :max="1800" :target="1530" sublabel="план 1 800" />
    <RingProgress aria-label="OEE участка" :value="86" tone="success" sublabel="OEE" />
    <RingProgress aria-label="Брак за смену" :value="4.2" :max="5" tone="warning" sublabel="порог 5%">
      <template #label><span class="text-lg font-semibold tabular-nums">4,2%</span></template>
    </RingProgress>
    <RingProgress aria-label="Заполненность склада" :value="37" :size="72" :thickness="7" />
  </div>
</template>
