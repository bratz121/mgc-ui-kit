<script setup lang="ts">
import { WrenchIcon } from "@lucide/vue"
import { StatCard } from "@mgc/ui-vue"
</script>

<template>
  <div class="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-3">
    <StatCard label="Выпуск за смену" :value="1284" unit="шт" :delta="4.2" :chart="{ type: 'bars', data: [980, 1100, 1050, 1284] }" emphasis />
    <StatCard label="Простои" :value="47" unit="мин" :delta="12" :higher-is-better="false" :chart="{ type: 'area', data: [30, 42, 28, 47] }" />
    <StatCard label="OEE" :value="78.4" unit="%" :delta="-1.3" :chart="{ type: 'meter', value: 78.4, target: 85 }" />
    <StatCard label="Открытые заявки" :value="12" tone="rose" :share="{ value: 12, total: 187, of: 'заявок' }">
      <template #icon><WrenchIcon /></template>
    </StatCard>
  </div>
</template>
