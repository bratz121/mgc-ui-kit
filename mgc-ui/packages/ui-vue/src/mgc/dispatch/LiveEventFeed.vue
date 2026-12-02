<script setup lang="ts">
import { computed, shallowRef } from "vue"
import { PauseIcon, PlayIcon, RadioIcon } from "@lucide/vue"
import Button from "@/components/button/Button.vue"
import { clock, PRIORITY } from "./labels"
import type { DispatchEvent } from "./types"

const props = withDefaults(defineProps<{ events: readonly DispatchEvent[]; limit?: number }>(), { limit: 20 })
const snapshot = shallowRef<readonly DispatchEvent[] | null>(null)
const ordered = computed(() => [...props.events].sort((a, b) => b.at - a.at))
const unread = computed(() => {
  if (!snapshot.value) return 0
  const known = new Set(snapshot.value.map((event) => event.id))
  return new Set(props.events.filter((event) => !known.has(event.id)).map((event) => event.id)).size
})
const shown = computed(() => (snapshot.value ?? ordered.value).slice(0, Math.max(1, Math.floor(props.limit) || 1)))
function pause() {
  snapshot.value = snapshot.value ? null : ordered.value.map((event) => ({ ...event }))
}
</script>

<template>
  <div class="grid min-w-0 gap-3">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <p class="flex items-center gap-1.5 text-sm text-muted-foreground" role="status">
        <RadioIcon aria-hidden="true" class="size-4" /> {{ snapshot ? "Пауза · новых: " + unread : "Поток открыт" }}
      </p>
      <Button type="button" variant="outline" size="sm" @click="pause">
        <PlayIcon v-if="snapshot" data-icon="inline-start" aria-hidden="true" /><PauseIcon v-else data-icon="inline-start" aria-hidden="true" />
        {{ snapshot ? "Возобновить ленту" : "Остановить ленту" }}
      </Button>
    </div>
    <ol v-if="shown.length" aria-label="Лента событий" class="max-h-72 divide-y overflow-auto rounded-lg border">
      <li v-for="event in shown" :key="event.id" class="grid grid-cols-[auto_minmax(0,1fr)] gap-3 px-3 py-2.5 text-sm">
        <span class="tabular-nums text-muted-foreground">{{ clock(event.at) }}</span>
        <span class="min-w-0 break-words"><strong class="font-medium">{{ event.source }}</strong> · {{ event.message }} <span class="sr-only">({{ PRIORITY[event.priority] }})</span></span>
      </li>
    </ol>
    <p v-else class="rounded-lg border border-dashed p-3 text-sm text-muted-foreground">В этом диапазоне пока нет событий.</p>
  </div>
</template>
