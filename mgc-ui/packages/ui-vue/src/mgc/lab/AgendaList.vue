<script setup lang="ts">
import { CalendarDaysIcon } from "@lucide/vue"

import Badge from "@/components/badge/Badge.vue"
import type { AgendaDay } from "./types"

/* Повестка по дням — как AgendaList в React-ките. Название события — кнопка, если передан onOpen. */
const props = defineProps<{ days: readonly AgendaDay[]; onOpen?: (id: string) => void }>()
</script>

<template>
  <section aria-label="Повестка" data-slot="agenda-list" class="grid w-full min-w-0 gap-3">
    <section v-for="day in props.days" :key="day.id" :aria-label="day.label" class="rounded-xl border bg-card">
      <p class="flex items-center gap-2 border-b px-3 py-2 text-sm font-medium"><CalendarDaysIcon aria-hidden="true" class="size-4" />{{ day.label }}</p>
      <ol v-if="day.events.length" class="divide-y divide-border">
        <li v-for="event in day.events" :key="event.id" class="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-3 p-3">
          <time :datetime="event.start" class="pt-0.5 font-mono text-sm tabular-nums">{{ event.start }}</time>
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-2 text-sm">
              <button v-if="props.onOpen" type="button" class="max-w-full break-words text-left font-medium underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring" @click="props.onOpen(event.id)">{{ event.title }}</button>
              <span v-else class="break-words font-medium">{{ event.title }}</span>
              <Badge v-if="event.state" variant="secondary">{{ event.state }}</Badge>
            </div>
            <p v-if="event.description" class="break-words text-sm text-muted-foreground">{{ event.description }}</p>
          </div>
        </li>
      </ol>
      <p v-else class="p-3 text-sm text-muted-foreground">На этот день ничего не запланировано.</p>
    </section>
    <p v-if="!props.days.length" class="text-sm text-muted-foreground">Выберите период, чтобы увидеть повестку.</p>
  </section>
</template>
