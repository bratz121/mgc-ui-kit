<script setup lang="ts">
import { computed } from "vue"

import Badge from "@/components/badge/Badge.vue"
import Button from "@/components/button/Button.vue"
import { cn } from "@/lib/utils"
import type { ReviewItem } from "./types"

/* Очередь проверки — как ReviewQueue в React-ките. v-model — id выбранной записи; onDecision(id, «approve» | «return»). */
const props = defineProps<{ items: readonly ReviewItem[]; onDecision: (id: string, decision: "approve" | "return") => void }>()
const model = defineModel<string | null>({ default: null })
const selected = computed(() => props.items.find((item) => item.id === model.value))
</script>

<template>
  <section aria-label="Очередь проверки" data-slot="review-queue" class="grid w-full min-w-0 gap-3 rounded-xl border bg-card p-3 sm:grid-cols-2">
    <div>
      <p role="status" class="mb-2 text-sm font-medium">На проверке: {{ props.items.length }}</p>
      <ul class="grid gap-1" aria-label="Записи на проверку">
        <li v-for="item in props.items" :key="item.id">
          <Button size="sm" variant="ghost" :class="cn('h-auto min-h-8 w-full min-w-0 justify-start text-left whitespace-normal', item.id === model && 'bg-selected')" :aria-pressed="item.id === model" @click="model = item.id">{{ item.title }}</Button>
        </li>
      </ul>
      <p v-if="!props.items.length" class="text-sm text-muted-foreground">Очередь пуста.</p>
    </div>
    <div v-if="selected" class="min-w-0 rounded-lg bg-muted/50 p-3">
      <p class="break-words text-sm font-medium">{{ selected.title }}</p>
      <Badge v-if="selected.priority === 'attention'" class="mt-1" variant="warning">Требует внимания</Badge>
      <p v-if="selected.description" class="mt-1 break-words text-sm text-muted-foreground">{{ selected.description }}</p>
      <div class="mt-3 flex flex-wrap gap-2">
        <Button size="sm" @click="props.onDecision(selected.id, 'approve')">Принять</Button>
        <Button size="sm" variant="outline" @click="props.onDecision(selected.id, 'return')">На доработку</Button>
      </div>
    </div>
    <p v-else class="self-center text-sm text-muted-foreground">{{ props.items.length ? "Выберите запись слева, чтобы принять решение." : "Все записи обработаны." }}</p>
  </section>
</template>
