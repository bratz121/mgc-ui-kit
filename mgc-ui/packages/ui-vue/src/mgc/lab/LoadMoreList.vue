<script setup lang="ts">
import { ChevronDownIcon, CircleCheckIcon } from "@lucide/vue"

import Button from "@/components/button/Button.vue"

/* Подгрузка «Показать ещё» — как LoadMoreList в React-ките. Список — в слоте; событие load. */
const props = withDefaults(defineProps<{ count: number; total?: number; hasMore: boolean; loading?: boolean; error?: string }>(), { loading: false, total: undefined, error: undefined })
const emit = defineEmits<{ load: [] }>()
</script>

<template>
  <div data-slot="load-more-list" class="grid w-full min-w-0 gap-3" :aria-busy="props.loading || undefined">
    <slot />
    <div class="flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-muted/30 px-3 py-2">
      <span role="status" class="text-sm text-muted-foreground">
        {{ props.error ? props.error : props.loading ? "Загружаем записи…" : `Показано: ${props.count}${props.total === undefined ? "" : ` из ${props.total}`}` }}
      </span>
      <Button v-if="props.hasMore" size="sm" variant="outline" :disabled="props.loading" @click="emit('load')"><ChevronDownIcon data-icon="inline-start" />{{ props.error ? "Повторить" : "Показать ещё" }}</Button>
      <CircleCheckIcon v-else aria-hidden="true" class="size-4 text-muted-foreground" />
    </div>
  </div>
</template>
