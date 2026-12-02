<script setup lang="ts">
import { computed, useId, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"
import { buildGantt, TONES, type GanttScale, type GanttTask, type TimeValue } from "./time-scale"

/*
 * График работ: сроки, выполнение, просрочка и вехи — как Gantt в React-ките. Название, даты и выполнение —
 * текстом слева. clickable и @task-click(task) — открыть задачу.
 */
const props = withDefaults(
  defineProps<{
    tasks: GanttTask[]
    scale?: GanttScale
    /** Линия «сегодня» и расчёт просрочки. */
    today?: TimeValue
    /** Края шкалы; по умолчанию — по задачам. */
    from?: TimeValue
    to?: TimeValue
    label?: string
    emptyText?: string
    clickable?: boolean
    class?: HTMLAttributes["class"]
  }>(),
  { scale: "week", label: "График работ", emptyText: "Задач нет" }
)
const emit = defineEmits<{ "task-click": [task: GanttTask] }>()
const id = useId()
const plan = computed(() => buildGantt(props.tasks, props.scale, props.today, props.from, props.to))
</script>

<template>
  <p v-if="!props.tasks.length" data-slot="gantt" :class="cn('w-full rounded-lg border px-4 py-8 text-center text-sm text-muted-foreground', props.class)">
    {{ props.emptyText }}
  </p>
  <div
    v-else
    data-slot="gantt"
    role="region"
    :aria-label="props.label"
    tabindex="0"
    :class="
      cn(
        'w-full min-w-0 overflow-x-auto rounded-lg border bg-card text-card-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [--gantt-title:9rem] sm:[--gantt-title:15rem]',
        props.class
      )
    "
  >
    <div class="relative min-w-full" :style="{ width: `calc(var(--gantt-title) + ${plan.width}px)` }">
      <!-- сетка и линия «сегодня» — одним слоем под строками -->
      <div aria-hidden="true" class="pointer-events-none absolute inset-y-0 right-0 left-(--gantt-title)">
        <span
          v-for="c in plan.columns"
          :key="c.key"
          :class="cn('absolute inset-y-0 border-l', c.weekend && 'bg-muted/60')"
          :style="{ left: `${c.left}%`, width: `${c.width}%` }"
        />
        <span v-if="plan.todayLeft !== null" class="absolute top-9 bottom-0 w-0.5 -translate-x-1/2 bg-foreground" :style="{ left: `${plan.todayLeft}%` }" />
      </div>

      <div aria-hidden="true" class="relative flex h-9 border-b text-xs text-muted-foreground">
        <span class="sticky left-0 z-20 flex w-(--gantt-title) shrink-0 items-center border-r bg-card px-3">Задача</span>
        <span class="relative flex-1">
          <span
            v-for="c in plan.columns"
            :key="c.key"
            class="absolute inset-y-0 flex items-center truncate px-2 tabular-nums"
            :style="{ left: `${c.left}%`, width: `${c.width}%` }"
            >{{ c.label }}</span
          >
        </span>
      </div>

      <div v-for="(group, g) in plan.groups" :key="group.title">
        <div v-if="group.title" class="relative border-b bg-muted">
          <p :id="`${id}-${g}`" class="sticky left-0 w-fit px-3 py-1.5 text-xs font-semibold">{{ group.title }}</p>
        </div>
        <ul :aria-labelledby="group.title ? `${id}-${g}` : undefined" :aria-label="group.title ? undefined : props.label">
          <li v-for="row in group.rows" :key="row.task.id" class="relative flex min-h-14 border-b">
            <div class="sticky left-0 z-20 flex w-(--gantt-title) shrink-0 flex-col justify-center gap-0.5 border-r bg-card px-3 py-2">
              <button
                v-if="props.clickable"
                type="button"
                class="rounded-sm text-left text-sm leading-5 font-medium break-words outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
                @click="emit('task-click', row.task)"
              >
                {{ row.task.title }}
              </button>
              <span v-else class="text-sm leading-5 font-medium break-words">{{ row.task.title }}</span>
              <span v-if="row.task.description" class="text-xs break-words text-muted-foreground">{{ row.task.description }}</span>
              <span class="flex flex-wrap gap-x-2 text-xs text-muted-foreground tabular-nums">
                <span><span v-if="row.milestone" class="sr-only">веха, </span>{{ row.dates }}</span>
                <span v-if="row.note" :class="cn(row.late > 0 && 'font-medium text-warning')">{{ row.note }}</span>
              </span>
            </div>
            <div aria-hidden="true" class="relative min-w-0 flex-1" :style="TONES[row.tone]">
              <span
                v-if="row.visible && row.milestone"
                data-slot="gantt-milestone"
                class="absolute top-1/2 z-10 size-3.5 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[2px] bg-(--tone) ring-2 ring-card"
                :style="{ left: `${row.left + row.width / 2}%` }"
              />
              <span
                v-else-if="row.visible"
                data-slot="gantt-bar"
                class="absolute top-1/2 z-10 h-6 min-w-1 -translate-y-1/2 overflow-hidden rounded-md border border-(--tone) bg-card"
                :style="{ left: `${row.left}%`, width: `${row.width}%` }"
              >
                <span class="absolute inset-0 bg-(--tone) opacity-20" />
                <span class="absolute inset-y-0 left-0 bg-(--tone)" :style="{ width: `${row.progress ?? 0}%` }" />
              </span>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
