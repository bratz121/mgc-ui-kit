<script setup lang="ts">
import { computed } from "vue"

import Badge from "@/components/badge/Badge.vue"
import Button from "@/components/button/Button.vue"
import type { QualityCheck } from "./types"

/* Проверки качества данных — как DataQualityPanel в React-ките. «Проверить» — если передан onReview. */
const props = defineProps<{ checks: readonly QualityCheck[]; onReview?: (id: string) => void }>()
const done = computed(() => props.checks.filter((check) => check.passed).length)
</script>

<template>
  <section aria-label="Качество данных" data-slot="data-quality-panel" class="w-full min-w-0 rounded-xl border bg-card">
    <p role="status" class="border-b px-3 py-2 text-sm font-medium tabular-nums">Проверок пройдено: {{ done }} из {{ props.checks.length }}</p>
    <ul class="divide-y divide-border">
      <li v-for="check in props.checks" :key="check.id" class="flex flex-wrap items-center justify-between gap-2 p-3">
        <div class="min-w-0 basis-40 grow">
          <p class="break-words text-sm font-medium">{{ check.label }}</p>
          <p v-if="check.detail" class="break-words text-sm text-muted-foreground">{{ check.detail }}</p>
        </div>
        <Badge :variant="check.passed ? 'success' : 'warning'">{{ check.passed ? "Пройдено" : "Нужно проверить" }}</Badge>
        <Button v-if="!check.passed && props.onReview" variant="outline" size="sm" :aria-label="`Проверить: ${check.label}`" @click="props.onReview(check.id)">Проверить</Button>
      </li>
    </ul>
    <p v-if="!props.checks.length" class="p-3 text-sm text-muted-foreground">Для записи ещё нет правил проверки.</p>
  </section>
</template>
