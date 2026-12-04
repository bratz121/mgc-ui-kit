<script setup lang="ts">
import { ringProgress } from "@kit/recipes/ring-progress"
import { computed, type HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/*
 * Круговой прогресс — как RingProgress в React-ките: план смены, OEE, брак.
 * Цвет по умолчанию — «где я» (--module-accent), tone success / warning — по смыслу. target — метка плана.
 * Слот label — содержимое центра вместо процента, sublabel — подпись под ним.
 * aria-label обязателен: передайте атрибутом, он ляжет на элемент с role="progressbar".
 */
const TONE = { default: "stroke-module-accent", success: "stroke-success", warning: "stroke-warning" } as const

const props = withDefaults(
  defineProps<{
    value: number
    max?: number
    size?: number
    thickness?: number
    tone?: keyof typeof TONE
    target?: number
    sublabel?: string
    class?: HTMLAttributes["class"]
  }>(),
  { max: 100, size: 112, thickness: 10, tone: "default", target: undefined, sublabel: undefined }
)

const ratio = computed(() => (props.max > 0 ? Math.min(1, Math.max(0, props.value / props.max)) : 0))
const percent = computed(() => Math.round(ratio.value * 100))
const r = computed(() => (props.size - props.thickness) / 2)
const c = computed(() => 2 * Math.PI * r.value)
const mid = computed(() => props.size / 2)
const targetRatio = computed(() => (props.target === undefined || props.max <= 0 ? undefined : Math.min(1, Math.max(0, props.target / props.max))))
const tick = computed(() => {
  if (targetRatio.value === undefined) return undefined
  const angle = targetRatio.value * 2 * Math.PI - Math.PI / 2
  const inner = r.value - props.thickness / 2 - 2
  const outer = r.value + props.thickness / 2 + 2
  return { x1: mid.value + inner * Math.cos(angle), y1: mid.value + inner * Math.sin(angle), x2: mid.value + outer * Math.cos(angle), y2: mid.value + outer * Math.sin(angle) }
})
const valueText = computed(() => `${percent.value}%${props.target !== undefined ? `, план ${Math.round((targetRatio.value ?? 0) * 100)}%` : ""}`)
</script>

<template>
  <div
    data-slot="ring-progress"
    role="progressbar"
    :aria-valuemin="0"
    :aria-valuemax="props.max"
    :aria-valuenow="props.value"
    :aria-valuetext="valueText"
    :class="cn(ringProgress.root, props.class)"
    :style="{ width: `${props.size}px`, height: `${props.size}px` }"
  >
    <svg aria-hidden="true" :width="props.size" :height="props.size" :viewBox="`0 0 ${props.size} ${props.size}`" class="-rotate-90">
      <circle :cx="mid" :cy="mid" :r="r" fill="none" :stroke-width="props.thickness" class="stroke-foreground/10" />
      <circle
        :cx="mid"
        :cy="mid"
        :r="r"
        fill="none"
        :stroke-width="props.thickness"
        stroke-linecap="round"
        :stroke-dasharray="c"
        :stroke-dashoffset="c * (1 - ratio)"
        :class="cn('transition-[stroke-dashoffset] duration-500 ease-out motion-reduce:transition-none', TONE[props.tone], ratio === 0 && 'opacity-0')"
      />
    </svg>
    <svg v-if="tick" aria-hidden="true" :width="props.size" :height="props.size" :viewBox="`0 0 ${props.size} ${props.size}`" class="absolute inset-0">
      <line v-bind="tick" :stroke-width="2.5" stroke-linecap="round" class="stroke-foreground" />
    </svg>
    <div aria-hidden="true" class="absolute inset-0 flex flex-col items-center justify-center text-center leading-tight">
      <slot name="label">
        <span class="text-xl font-semibold tabular-nums" :style="{ fontSize: `${Math.max(12, props.size * 0.2)}px` }">{{ percent }}%</span>
      </slot>
      <span v-if="props.sublabel" class="mt-0.5 max-w-[80%] text-xs text-muted-foreground">{{ props.sublabel }}</span>
    </div>
  </div>
</template>
