<script setup lang="ts">
import { layout } from "@kit/recipes/layout"
import { ChevronLeftIcon, ChevronRightIcon } from "@lucide/vue"
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef, type HTMLAttributes } from "vue"

import Button from "@/components/button/Button.vue"
import { cn } from "@/lib/utils"
import { formatClock, hourTicks, placeMoment, placeSegments, scaleHours, stateColor, type StateRow, type StateSegment, type TimelineState, type TimeValue } from "./time-scale"

/*
 * Лента состояний за смену или сутки — как StateTimeline в React-ките.
 * Подробности отрезка — строкой под лентой: по наведению, фокусу и касанию (на терминале наведения нет).
 * Строка — одна остановка Tab, дальше стрелки, Home и End. @segment-click(segment, row).
 */
const props = withDefaults(
  defineProps<{
    rows: StateRow[]
    /** Состояния и их цвета — из них же собирается легенда. */
    states: Record<string, TimelineState>
    start: TimeValue
    end: TimeValue
    /** Текущее время: линия «сейчас» и конец незакрытых отрезков. Обновляет приложение. */
    now?: TimeValue
    /** Минимальная ширина часа, px. Не помещается — лента прокручивается. */
    hourWidth?: number
    label?: string
    hint?: string
    class?: HTMLAttributes["class"]
  }>(),
  { hourWidth: 72, label: "Лента состояний", hint: "Выберите отрезок, чтобы увидеть время и причину" }
)
const emit = defineEmits<{ "segment-click": [segment: StateSegment, row: StateRow] }>()

const scroller = useTemplateRef<HTMLElement>("scroller")
const overflow = ref(false)
const shown = ref<string | null>(null)
const stops = ref<Record<string, string>>({})

const placed = computed(() =>
  props.rows.map((row) => {
    const items = placeSegments(row, props.states, props.start, props.end, props.now)
    return { row, items, stop: items.find((s) => s.id === stops.value[row.id])?.id ?? items[0]?.id }
  })
)
const ticks = computed(() => hourTicks(props.start, props.end, props.hourWidth))
const nowLeft = computed(() => placeMoment(props.now, props.start, props.end))
const hours = computed(() => scaleHours(props.start, props.end))
const legend = computed(() => {
  const used = new Set(props.rows.filter((r) => !r.showLabels).flatMap((r) => r.segments.map((s) => s.state)))
  return Object.entries(props.states).filter(([key]) => used.has(key)).map(([key, s]) => ({ key, label: s.label, color: stateColor(s) }))
})
const active = computed(() => {
  for (const { row, items } of placed.value) {
    const found = items.find((s) => `${row.id}/${s.id}` === shown.value)
    if (found) return found
  }
  return undefined
})

function toNow() {
  const el = scroller.value
  if (el && nowLeft.value !== null) el.scrollLeft = (el.scrollWidth * nowLeft.value) / 100 - el.clientWidth / 2
}
function shift(n: number) {
  const el = scroller.value
  if (el && hours.value) el.scrollLeft += (el.scrollWidth / hours.value) * n
}

let ro: ResizeObserver | undefined
// к текущему времени — один раз: дальше прокруткой управляет человек
let centered = false
onMounted(() => {
  const el = scroller.value
  if (!el) return
  ro = new ResizeObserver(() => {
    overflow.value = el.scrollWidth > el.clientWidth + 1
    if (!overflow.value || centered) return
    centered = true
    nextTick(toNow)
  })
  ro.observe(el)
  if (el.firstElementChild) ro.observe(el.firstElementChild)
})
onBeforeUnmount(() => ro?.disconnect())

function onKeydown(e: KeyboardEvent) {
  const all = [...(e.currentTarget as HTMLElement).querySelectorAll<HTMLButtonElement>("button")]
  const at = all.indexOf(e.target as HTMLButtonElement)
  const to = { ArrowLeft: at - 1, ArrowRight: at + 1, Home: 0, End: all.length - 1 }[e.key]
  if (at < 0 || to === undefined) return
  e.preventDefault()
  all[Math.min(all.length - 1, Math.max(0, to))].focus()
}
function onFocus(row: string, id: string) {
  shown.value = `${row}/${id}`
  stops.value = { ...stops.value, [row]: id }
}
function onClick(segment: StateSegment, row: StateRow) {
  shown.value = `${row.id}/${segment.id}`
  emit("segment-click", segment, row)
}
</script>

<template>
  <div data-slot="state-timeline" role="group" :aria-label="props.label" :class="cn(layout.stack, props.class)">
    <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
      <ul aria-label="Обозначения" class="flex flex-wrap gap-x-4 gap-y-1 text-xs">
        <li v-for="s in legend" :key="s.key" class="flex items-center gap-1.5">
          <span aria-hidden="true" class="size-2.5 rounded-sm" :style="{ background: s.color }" />
          {{ s.label }}
        </li>
      </ul>
      <div v-if="overflow" class="flex items-center gap-1">
        <Button variant="ghost" size="icon-sm" aria-label="На час назад" @click="shift(-1)"><ChevronLeftIcon /></Button>
        <Button v-if="nowLeft !== null" variant="outline" size="sm" @click="toNow">Сейчас</Button>
        <Button variant="ghost" size="icon-sm" aria-label="На час вперёд" @click="shift(1)"><ChevronRightIcon /></Button>
      </div>
    </div>

    <div
      ref="scroller"
      role="region"
      :aria-label="`${props.label}: шкала времени`"
      tabindex="0"
      class="overflow-x-auto rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <div class="relative flex min-w-full flex-col gap-2 pb-2" :style="{ width: `${hours * props.hourWidth}px` }">
        <div aria-hidden="true" class="relative h-5 text-xs text-muted-foreground tabular-nums">
          <span
            v-for="t in ticks"
            :key="t.at"
            :class="cn('absolute top-0', t.left < 2 ? '' : t.left > 98 ? '-translate-x-full' : '-translate-x-1/2')"
            :style="{ left: `${t.left}%` }"
            >{{ t.label }}</span
          >
        </div>
        <div v-for="{ row, items, stop } in placed" :key="row.id" class="flex flex-col gap-1">
          <span aria-hidden="true" class="sticky left-0 w-fit text-xs font-medium">{{ row.label }}</span>
          <div role="group" :aria-label="row.label" class="relative h-11 rounded-md bg-muted" @keydown="onKeydown">
            <span v-for="t in ticks" :key="t.at" aria-hidden="true" class="absolute inset-y-0 w-px bg-border" :style="{ left: `${t.left}%` }" />
            <button
              v-for="s in items"
              :key="s.id"
              type="button"
              :aria-label="s.name"
              :tabindex="s.id === stop ? 0 : -1"
              :data-active="`${row.id}/${s.id}` === shown || undefined"
              :style="{ left: `${s.left}%`, width: `${s.width}%`, background: row.showLabels ? undefined : stateColor(props.states[s.segment.state]) }"
              :class="
                cn(
                  'absolute inset-y-0 min-w-[3px] overflow-hidden border-r border-background outline-none first-of-type:rounded-l-md last-of-type:rounded-r-md focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-inset data-active:z-10 data-active:ring-2 data-active:ring-foreground data-active:ring-inset',
                  row.showLabels && 'bg-card px-2 text-left text-xs font-medium text-ellipsis whitespace-nowrap text-card-foreground ring-1 ring-border ring-inset'
                )
              "
              @mouseenter="shown = `${row.id}/${s.id}`"
              @focus="onFocus(row.id, s.id)"
              @click="onClick(s.segment, row)"
              >{{ row.showLabels ? s.label : "" }}</button
            >
            <span v-if="!items.length" class="sticky left-0 flex h-full w-fit items-center px-3 text-xs text-muted-foreground">Нет данных</span>
          </div>
        </div>
        <span
          v-if="nowLeft !== null"
          aria-hidden="true"
          class="pointer-events-none absolute top-5 bottom-2 z-20 w-0.5 -translate-x-1/2 bg-foreground ring-1 ring-background"
          :style="{ left: `${nowLeft}%` }"
        />
      </div>
    </div>

    <p data-slot="state-timeline-details" class="flex min-h-10 flex-wrap items-center gap-x-3 gap-y-1 rounded-md border px-3 py-2 text-sm">
      <template v-if="active">
        <span class="font-medium">{{ active.label }}</span>
        <span class="text-muted-foreground tabular-nums">{{ active.range }}</span>
        <span class="tabular-nums">{{ active.duration }}</span>
        <span v-if="active.segment.description" class="min-w-0 break-words text-muted-foreground">{{ active.segment.description }}</span>
      </template>
      <span v-else class="text-muted-foreground">{{ props.hint }}</span>
      <span v-if="props.now !== undefined" class="ml-auto text-xs text-muted-foreground tabular-nums">Сейчас {{ formatClock(props.now) }}</span>
    </p>
  </div>
</template>
