<script setup lang="ts">
import { computed, nextTick, ref } from "vue"
import Badge from "@/components/badge/Badge.vue"
import Button from "@/components/button/Button.vue"
import NativeSelect from "@/components/form/NativeSelect.vue"
import { clock, PRIORITY, PRIORITY_TONE, STATE } from "./labels"
import type { DispatchAlarm, DispatchPriority } from "./types"

const props = defineProps<{ alarms: readonly DispatchAlarm[] }>()
const emit = defineEmits<{ acknowledge: [id: string]; resolve: [id: string] }>()
const filter = ref<DispatchPriority | "all">("all")
const showResolved = ref(false)
const toolbar = ref<HTMLElement>()
const rows = computed(() => props.alarms.filter((alarm) => (filter.value === "all" || filter.value === alarm.priority)
  && (showResolved.value || alarm.state !== "resolved")))
async function action(alarm: DispatchAlarm, event: MouseEvent) {
  const focused = document.activeElement === event.currentTarget
  if (alarm.state === "new") emit("acknowledge", alarm.id)
  else if (alarm.state === "acknowledged") {
    emit("resolve", alarm.id)
    await nextTick()
    if (focused && document.activeElement === document.body) toolbar.value?.querySelector("button")?.focus()
  }
}
</script>

<template>
  <div class="grid min-w-0 gap-3">
    <div ref="toolbar" class="flex flex-wrap items-center gap-2">
      <NativeSelect :model-value="filter" aria-label="Приоритет тревог" class="max-w-full" @update:model-value="filter = ($event ?? 'all') as typeof filter">
        <option value="all">Все приоритеты</option>
        <option v-for="(label, key) in PRIORITY" :key="key" :value="key">{{ label }}</option>
      </NativeSelect>
      <Button type="button" variant="outline" size="sm" :aria-pressed="showResolved" @click="showResolved = !showResolved">Показать закрытые</Button>
      <span class="ml-auto text-xs tabular-nums text-muted-foreground" role="status">В очереди: {{ rows.length }}</span>
    </div>
    <ul v-if="rows.length" aria-label="Очередь тревог" class="max-h-72 divide-y overflow-auto rounded-lg border">
      <li v-for="alarm in rows" :key="alarm.id" class="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5">
        <div class="min-w-0">
          <p class="break-words text-sm font-medium">{{ alarm.title }}</p>
          <p class="break-words text-xs text-muted-foreground">{{ alarm.source }} · {{ clock(alarm.at) }} UTC · {{ STATE[alarm.state] }}</p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <Badge variant="secondary" :class="PRIORITY_TONE[alarm.priority]">{{ PRIORITY[alarm.priority] }}</Badge>
          <Button v-if="alarm.state !== 'resolved'" type="button" size="sm" variant="outline"
            :aria-label="(alarm.state === 'new' ? 'Принять: ' : 'Закрыть: ') + alarm.title" @click="action(alarm, $event)">
            {{ alarm.state === "new" ? "Принять" : "Закрыть" }}
          </Button>
        </div>
      </li>
    </ul>
    <p v-else class="rounded-lg border border-dashed p-3 text-sm text-muted-foreground">Подходящих тревог нет. Попробуйте изменить фильтр.</p>
  </div>
</template>
