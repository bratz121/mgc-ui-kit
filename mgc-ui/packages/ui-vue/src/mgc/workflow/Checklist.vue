<script setup lang="ts">
import { computed, useId, type HTMLAttributes } from "vue"

import Checkbox from "@/components/checkbox/Checkbox.vue"
import { cn } from "@/lib/utils"
import type { ChecklistEntry } from "./types"

/* Чек-лист с прогрессом — как Checklist в React-ките. v-model — массив id отмеченных. */
const props = defineProps<{ items: readonly ChecklistEntry[]; label: string; class?: HTMLAttributes["class"] }>()
const model = defineModel<string[]>({ default: () => [] })
const id = useId()
const selected = computed(() => new Set(model.value))
const complete = computed(() => props.items.filter((item) => selected.value.has(item.id)).length)

function toggle(itemId: string, checked: boolean | "indeterminate" | undefined) {
  const next = new Set(model.value)
  if (checked === true) next.add(itemId)
  else next.delete(itemId)
  model.value = [...next]
}
</script>

<template>
  <section :aria-label="props.label" data-slot="checklist" :class="cn('w-full min-w-0 rounded-xl border bg-card p-3', props.class)">
    <div class="mb-3 grid gap-1">
      <p role="status" class="text-sm font-medium tabular-nums">Выполнено: {{ complete }} из {{ props.items.length }}</p>
      <progress v-if="props.items.length" :value="complete" :max="props.items.length" aria-label="Выполнение чек-листа" class="h-2 w-full accent-primary" />
    </div>
    <ul class="grid gap-1">
      <li v-for="(item, index) in props.items" :key="item.id">
        <label :class="cn('flex min-h-10 items-center gap-3 rounded-md px-2 py-1 text-sm', selected.has(item.id) && 'bg-selected', item.disabled && 'opacity-60')">
          <Checkbox
            :model-value="selected.has(item.id)"
            :disabled="item.disabled"
            :aria-labelledby="`${id}-${index}`"
            :aria-describedby="item.description ? `${id}-${index}-hint` : undefined"
            @update:model-value="toggle(item.id, $event)"
          />
          <span class="min-w-0 break-words"><span :id="`${id}-${index}`">{{ item.label }}</span><small v-if="item.description" :id="`${id}-${index}-hint`" class="block text-muted-foreground">{{ item.description }}</small></span>
        </label>
      </li>
    </ul>
  </section>
</template>
