<script setup lang="ts">
import { layout } from "@kit/recipes/layout"
import { computed } from "vue"

import Button from "@/components/button/Button.vue"
import Checkbox from "@/components/checkbox/Checkbox.vue"
import type { HandoffTask } from "./types"

/*
 * Передача смены — как ShiftHandoff в React-ките. v-model — id отмеченных проверок.
 * «Принять смену» доступна, когда отмечены все обязательные; событие accept.
 */
const props = defineProps<{ outgoing: string; incoming: string; note: string; tasks: readonly HandoffTask[]; accepted: boolean }>()
const checked = defineModel<string[]>({ default: () => [] })
const emit = defineEmits<{ accept: [] }>()
const ready = computed(() => props.tasks.every((task) => !task.required || checked.value.includes(task.id)))
function toggle(id: string, next: boolean | "indeterminate" | undefined) {
  checked.value = next === true ? [...checked.value, id] : checked.value.filter((item) => item !== id)
}
</script>

<template>
  <section aria-label="Передача смены" data-slot="shift-handoff" class="grid min-w-0 gap-3 rounded-xl border bg-card p-3">
    <dl :class="layout.twoColumns">
      <div><dt class="text-xs text-muted-foreground">Сдаёт</dt><dd class="break-words text-sm font-medium">{{ props.outgoing }}</dd></div>
      <div><dt class="text-xs text-muted-foreground">Принимает</dt><dd class="break-words text-sm font-medium">{{ props.incoming }}</dd></div>
    </dl>
    <p class="break-words rounded-lg bg-muted/45 p-2.5 text-sm whitespace-pre-wrap">{{ props.note || "Замечаний нет." }}</p>
    <ul aria-label="Проверки перед приёмкой" class="grid gap-2">
      <li v-for="task in props.tasks" :key="task.id">
        <label class="flex min-h-8 items-center gap-2 text-sm">
          <Checkbox :model-value="checked.includes(task.id)" :disabled="props.accepted" :aria-label="task.label" @update:model-value="toggle(task.id, $event)" />
          <span>{{ task.label }}<small v-if="task.required" class="ml-1 text-muted-foreground">обязательно</small></span>
        </label>
      </li>
    </ul>
    <p v-if="props.accepted" role="status" class="text-sm font-medium text-success">Смена принята.</p>
    <Button v-else class="justify-self-start" size="sm" :disabled="!ready" @click="emit('accept')">Принять смену</Button>
  </section>
</template>
