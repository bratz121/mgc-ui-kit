<script setup lang="ts">
import { computed } from "vue"

import { cn } from "@/lib/utils"
import { diffLines } from "./data-text"

/* Построчное сравнение текста — как TextDiff в React-ките. changesOnly — только изменённые строки. Алгоритм общий с React. */
const props = withDefaults(defineProps<{ before: string; after: string; changesOnly?: boolean; label?: string }>(), { changesOnly: false, label: "Сравнение текста" })
const diff = computed(() => diffLines(props.before, props.after))
const added = computed(() => diff.value.rows.filter((row) => row.kind === "added").length)
const removed = computed(() => diff.value.rows.filter((row) => row.kind === "removed").length)
const visible = computed(() => (props.changesOnly ? diff.value.rows.filter((row) => row.kind !== "same") : diff.value.rows))
</script>

<template>
  <section :aria-label="props.label" data-slot="text-diff" class="min-w-0 overflow-hidden rounded-xl border bg-card">
    <p class="border-b px-3 py-2 text-sm text-muted-foreground">Добавлено: {{ added }} · Удалено: {{ removed }}<template v-if="diff.limited"> · Сравнение по номерам строк</template></p>
    <ul aria-label="Изменения строк" class="divide-y divide-border">
      <li
        v-for="(row, index) in visible"
        :key="index"
        :class="cn('grid grid-cols-[2ch_2ch_1ch_minmax(0,1fr)] gap-2 px-3 py-1.5 font-mono text-xs sm:grid-cols-[3ch_3ch_1ch_minmax(0,1fr)]', row.kind === 'added' && 'bg-success-soft', row.kind === 'removed' && 'bg-warning-soft')"
      >
        <span class="text-muted-foreground">{{ row.old }}</span><span class="text-muted-foreground">{{ row.next }}</span>
        <span aria-hidden="true">{{ row.kind === "added" ? "+" : row.kind === "removed" ? "−" : "" }}</span>
        <code class="min-w-0 break-words whitespace-pre-wrap"><span class="sr-only">{{ row.kind === "added" ? "Добавлено: " : row.kind === "removed" ? "Удалено: " : "Без изменений: " }}</span>{{ row.text || " " }}</code>
      </li>
    </ul>
    <p v-if="!visible.length" class="p-3 text-sm text-muted-foreground">Различий нет.</p>
  </section>
</template>
