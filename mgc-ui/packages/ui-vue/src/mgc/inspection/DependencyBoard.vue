<script setup lang="ts">
import { CheckIcon, GitBranchIcon, LockIcon } from "@lucide/vue"
import { computed } from "vue"

import Badge from "@/components/badge/Badge.vue"
import Button from "@/components/button/Button.vue"
import type { DependencyStep } from "./types"

/* Этапы с зависимостями — как DependencyBoard в React-ките. Этап можно завершить, когда готовы все requires; событие — onComplete(id). */
const props = withDefaults(defineProps<{ steps: readonly DependencyStep[]; completed: readonly string[]; onComplete: (id: string) => void; label?: string }>(), {
  label: "Зависимости этапов",
})
const known = computed(() => new Map(props.steps.map((step) => [step.id, step])))
const done = computed(() => new Set(props.completed))
const missing = (step: DependencyStep) => (step.requires ?? []).filter((id) => !known.value.has(id) || !done.value.has(id))
const missingLabel = (step: DependencyStep) => missing(step).map((id) => known.value.get(id)?.label ?? `неизвестный этап ${id}`).join(", ")
</script>

<template>
  <section :aria-label="props.label" data-slot="dependency-board" class="min-w-0 rounded-xl border bg-card">
    <p role="status" class="flex items-center gap-2 border-b p-3 text-sm font-medium"><GitBranchIcon aria-hidden="true" class="size-4" />Завершено: {{ props.steps.filter((step) => done.has(step.id)).length }} из {{ props.steps.length }}</p>
    <ol class="divide-y divide-border">
      <li v-for="step in props.steps" :key="step.id" class="flex min-w-0 flex-wrap items-center justify-between gap-2 p-3">
        <div class="min-w-0 basis-44 grow">
          <p class="break-words text-sm font-medium">{{ step.label }}</p>
          <p v-if="step.description" class="break-words text-sm text-muted-foreground">{{ step.description }}</p>
          <p v-if="!done.has(step.id) && missing(step).length" class="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground"><LockIcon aria-hidden="true" class="size-3.5 shrink-0" />Сначала: {{ missingLabel(step) }}</p>
        </div>
        <Badge v-if="done.has(step.id)" variant="success"><CheckIcon data-icon="inline-start" />Готово</Badge>
        <Button v-else variant="outline" size="sm" :aria-label="`Завершить: ${step.label}`" :disabled="missing(step).length > 0" @click="props.onComplete(step.id)">Завершить</Button>
      </li>
    </ol>
    <p v-if="!props.steps.length" class="p-3 text-sm text-muted-foreground">У процесса нет этапов.</p>
  </section>
</template>
