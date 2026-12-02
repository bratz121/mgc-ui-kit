<script setup lang="ts">
import { ArrowRightIcon } from "@lucide/vue"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import type { FieldChange } from "./types"

/* «Было → стало» по полям — как ChangeList в React-ките. */
const props = withDefaults(defineProps<{ changes: readonly FieldChange[]; label?: string; class?: HTMLAttributes["class"] }>(), { label: "Изменения полей" })
</script>

<template>
  <section :aria-label="props.label" data-slot="change-list" :class="cn('w-full min-w-0 rounded-xl border bg-card', props.class)">
    <dl v-if="props.changes.length" class="divide-y divide-border">
      <div v-for="change in props.changes" :key="change.id" class="grid min-w-0 gap-2 p-3 text-sm sm:grid-cols-[minmax(8rem,1fr)_2fr]">
        <dt class="break-words font-medium">{{ change.label }}</dt>
        <dd class="grid min-w-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-2">
          <span class="min-w-0 break-words text-muted-foreground"><span class="sr-only">Было: </span>{{ change.before || "Не задано" }}</span>
          <ArrowRightIcon aria-hidden="true" class="mt-0.5 size-4 text-muted-foreground" />
          <span class="min-w-0 break-words font-medium"><span class="sr-only">Стало: </span>{{ change.after || "Не задано" }}</span>
        </dd>
      </div>
    </dl>
    <p v-else class="p-3 text-sm text-muted-foreground">Изменений нет</p>
  </section>
</template>
