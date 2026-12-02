<script setup lang="ts">
import { computed, ref, useId } from "vue"

import { cn } from "@/lib/utils"
import { fmt, type StatCardChart } from "./types"

/* Мини-графики карточки (чистый SVG: на дашборде их десятки). Геометрия — как в React-ките. */
const props = defineProps<{ chart: StatCardChart; unit?: string }>()

const W = 120
const H = 56
const PAD = 5
const gid = useId().replace(/[^\w-]/g, "")
const hover = ref<number | null>(null)
const u = computed(() => (props.unit ? ` ${props.unit}` : ""))

const series = computed(() => (props.chart.type === "meter" ? null : props.chart))
const data = computed(() => series.value?.data ?? [])
const last = computed(() => data.value.length - 1)
const index = computed(() => Math.min(hover.value ?? last.value, last.value))
const summary = computed(() => {
  const c = props.chart
  if (c.type === "meter") return `${Math.round((c.value / (c.max ?? 100)) * 100)}% шкалы${c.target !== undefined ? `, цель ${fmt(c.target)}${u.value}` : ""}`
  return `${c.type === "bars" ? "По периодам" : "Тренд"}: от ${fmt(c.data[0] ?? 0)} до ${fmt(c.data[last.value] ?? 0)}${u.value}, ${c.data.length} знач.`
})

/* bars: столбик со скруглённым верхом, низ на базовой линии */
const GAP = 3
const bars = computed(() => {
  const max = Math.max(...data.value, 0) || 1
  const bw = (W - GAP * (data.value.length - 1)) / data.value.length
  return data.value.map((v, i) => {
    const h = Math.max(3, (v / max) * (H - 2))
    const x = i * (bw + GAP)
    const r = Math.min(3, bw / 2)
    return {
      hit: { x: x - GAP / 2, width: bw + GAP },
      d: `M${x},${H} V${H - h + r} Q${x},${H - h} ${x + r},${H - h} H${x + bw - r} Q${x + bw},${H - h} ${x + bw},${H - h + r} V${H} Z`,
    }
  })
})

/* area: сглаженная кривая (кардинальный сплайн → кубические Безье) */
const points = computed(() => {
  const min = Math.min(...data.value)
  const span = Math.max(...data.value) - min || 1
  return data.value.map((v, i) => [(i / Math.max(1, last.value)) * W, PAD + (1 - (v - min) / span) * (H - PAD * 2)] as const)
})
const line = computed(() =>
  points.value
    .map(([x, y], i, pts) => {
      if (i === 0) return `M${x},${y}`
      const [x0, y0] = pts[i - 1]!
      const [xp, yp] = pts[i - 2] ?? pts[i - 1]!
      const [xn, yn] = pts[i + 1] ?? [x, y]
      const t = 0.18
      return `C${x0 + (x - xp) * t},${y0 + (y - yp) * t} ${x - (xn - x0) * t},${y - (yn - y0) * t} ${x},${y}`
    })
    .join(" ")
)
const dot = computed(() => points.value[index.value] ?? [0, 0])
const onMove = (e: MouseEvent) => {
  const r = (e.currentTarget as Element).getBoundingClientRect()
  hover.value = Math.min(last.value, Math.max(0, Math.round(((e.clientX - r.left) / r.width) * last.value)))
}

/* meter: полукруг от 180° до 0° */
const R = 44
const CX = 60
const CY = 54
const arc = (x: number, y: number) => `M${CX - R},${CY} A${R},${R} 0 0 1 ${x},${y}`
const meter = computed(() => {
  const c = props.chart
  if (c.type !== "meter") return null
  const at = (v: number) => {
    const a = Math.PI * (1 - Math.min(1, Math.max(0, v / (c.max ?? 100))))
    return [CX + R * Math.cos(a), CY - R * Math.sin(a)] as const
  }
  const end = at(c.value)
  if (c.target === undefined) return { end, target: undefined, mark: null }
  const [tx, ty] = at(c.target)
  const k = (f: number) => [CX + (tx - CX) * f, CY + (ty - CY) * f] as const
  return { end, target: c.target, mark: [k(0.8), k(1.2)] as const }
})
</script>

<template>
  <div v-if="meter" role="img" :aria-label="summary" class="relative h-[60px] w-[120px] shrink-0">
    <svg viewBox="0 0 120 60" class="h-full w-full overflow-visible">
      <path :d="arc(CX + R, CY)" fill="none" stroke="var(--stat-track)" stroke-width="9" stroke-linecap="round" />
      <path :d="arc(meter.end[0], meter.end[1])" fill="none" stroke="var(--stat-accent)" stroke-width="9" stroke-linecap="round" />
      <line
        v-if="meter.mark"
        :x1="meter.mark[0][0]"
        :y1="meter.mark[0][1]"
        :x2="meter.mark[1][0]"
        :y2="meter.mark[1][1]"
        stroke="var(--stat-target)"
        stroke-width="2"
        stroke-linecap="round"
      />
      <circle :cx="meter.end[0]" :cy="meter.end[1]" r="3" fill="var(--stat-surface)" />
    </svg>
    <span v-if="meter.target !== undefined" class="absolute inset-x-0 bottom-0 text-center text-[11px] leading-none text-(--stat-label)"
      >цель {{ fmt(meter.target) }}</span
    >
  </div>

  <!-- узкая карточка — график во всю ширину под числом; широкая — справа от числа -->
  <div
    v-else-if="series && data.length"
    class="relative flex w-full shrink-0 flex-col items-end gap-1 @min-[16rem]/stat:w-[44%] @min-[16rem]/stat:max-w-[160px] @min-[16rem]/stat:min-w-[96px]"
  >
    <!-- подпись наведённого периода — в фиксированной строке над графиком, ничего не сдвигает -->
    <span aria-hidden="true" :class="cn('h-3.5 text-[11px] leading-none whitespace-nowrap text-(--stat-label) transition-opacity', hover === null && 'opacity-0')">
      {{ series.labels?.[index] ? `${series.labels[index]} · ` : "" }}{{ fmt(data[index] ?? 0) }}{{ u }}
    </span>
    <div role="img" :aria-label="summary" class="relative h-14 w-full">
      <svg
        v-if="series.type === 'bars'"
        :viewBox="`0 0 ${W} ${H}`"
        class="h-full w-full overflow-visible"
        preserveAspectRatio="none"
        @mouseleave="hover = null"
      >
        <g v-for="(b, i) in bars" :key="i" @mouseenter="hover = i">
          <rect :x="b.hit.x" :y="0" :width="b.hit.width" :height="H" fill="transparent" />
          <path
            :d="b.d"
            :class="cn('transition-[fill] duration-150', i === last ? 'fill-(--stat-accent)' : i === hover ? 'fill-(--stat-muted-hover)' : 'fill-(--stat-muted)')"
          />
          <title v-if="series.labels?.[i]">{{ `${series.labels[i]}: ${fmt(data[i]!)}` }}</title>
        </g>
      </svg>
      <template v-else>
        <svg
          :viewBox="`0 0 ${W} ${H}`"
          class="h-full w-full overflow-visible"
          preserveAspectRatio="none"
          @mousemove="onMove"
          @mouseleave="hover = null"
        >
          <defs>
            <linearGradient :id="gid" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stop-color="var(--stat-accent)" stop-opacity="0.28" />
              <stop offset="1" stop-color="var(--stat-accent)" stop-opacity="0" />
            </linearGradient>
          </defs>
          <path :d="`${line} L${W},${H} L0,${H} Z`" :fill="`url(#${gid})`" />
          <path :d="line" fill="none" stroke="var(--stat-accent)" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linecap="round" />
          <line
            v-if="hover !== null"
            :x1="dot[0]"
            :x2="dot[0]"
            :y1="0"
            :y2="H"
            stroke="var(--stat-muted-hover)"
            stroke-width="1"
            vector-effect="non-scaling-stroke"
          />
        </svg>
        <!-- точка — отдельным слоем: в SVG с preserveAspectRatio="none" круг стал бы эллипсом -->
        <span
          aria-hidden="true"
          class="pointer-events-none absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--stat-accent) ring-2 ring-(--stat-surface) transition-[left,top] duration-100"
          :style="{ left: `${(dot[0] / W) * 100}%`, top: `${(dot[1] / H) * 100}%` }"
        />
      </template>
    </div>
  </div>
</template>
