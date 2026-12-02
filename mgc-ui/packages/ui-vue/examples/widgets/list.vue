<script setup lang="ts">
import { ref } from "vue"
import { SortableList } from "@mgc/ui-vue"

const operations = ref([
  { id: "cut", name: "Резка", time: "12 мин" },
  { id: "bend", name: "Гибка", time: "8 мин" },
  { id: "weld", name: "Сварка", time: "25 мин" },
  { id: "paint", name: "Окраска", time: "40 мин" },
])
const label = (o: { name: string }) => o.name
</script>

<template>
  <SortableList v-slot="{ item, index }" v-model="operations" :get-label="label" class="w-full max-w-lg">
    <span class="w-6 text-sm text-muted-foreground tabular-nums">{{ index + 1 }}</span>
    <span class="flex-1 text-sm font-medium">{{ item.name }}</span>
    <span class="text-sm text-muted-foreground tabular-nums">{{ item.time }}</span>
  </SortableList>
</template>
