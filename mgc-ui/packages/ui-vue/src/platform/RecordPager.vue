<script setup lang="ts">
import { ChevronLeftIcon, ChevronRightIcon } from "@lucide/vue"

import Button from "@/components/button/Button.vue"

/* Листание записей внутри карточки: «‹ 3 из 128 ›». index — с нуля. */
const props = defineProps<{ index: number; total: number }>()
const emit = defineEmits<{ prev: []; next: [] }>()
</script>

<template>
  <div class="inline-flex items-center gap-1">
    <Button variant="outline" size="icon-sm" :disabled="props.index <= 0" @click="emit('prev')">
      <ChevronLeftIcon /><span class="sr-only">Предыдущая запись</span>
    </Button>
    <span class="min-w-20 text-center text-sm text-muted-foreground tabular-nums">{{ props.index + 1 }} из {{ props.total.toLocaleString("ru-RU") }}</span>
    <Button variant="outline" size="icon-sm" :disabled="props.index >= props.total - 1" @click="emit('next')">
      <ChevronRightIcon /><span class="sr-only">Следующая запись</span>
    </Button>
  </div>
</template>
