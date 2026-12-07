<script setup lang="ts">
import { KpiHero } from "@mgc/ui-vue"
</script>

<template>
  <KpiHero
    class="mx-auto w-full max-w-sm"
    label="OEE смены"
    value="78,4"
    unit="%"
    note="план 80 % · +2,1 к вчера"
    :aside="{ label: 'до конца', value: '03:12' }"
    :bars="[62, 70, 74, 40, 81, 86, 79, 83, null, null, null, null]"
    :bars-low="50"
    :current="7"
    :metrics="[
      { label: 'Доступность', value: 86 },
      { label: 'Скорость', value: 93 },
      { label: 'Качество', value: 98 },
    ]"
  />
</template>
