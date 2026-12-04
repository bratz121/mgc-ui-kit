<script setup lang="ts">
import { layout } from "@kit/recipes/layout"
import { computed, shallowRef, useId } from "vue"
import Button from "@/components/button/Button.vue"
import Input from "@/components/input/Input.vue"
import type { SignaturePoint, SignatureValue } from "./capture"

const props = withDefaults(defineProps<{ label?: string; disabled?: boolean }>(), { label: "Подпись" })
const model = defineModel<SignatureValue>({ required: true })
const id = useId()
const draft = shallowRef<readonly SignaturePoint[]>([])
let stroke: { id: number; points: SignaturePoint[] } | null = null
const strokes = computed(() => draft.value.length ? [...model.value.strokes, draft.value] : model.value.strokes)
function point(event: PointerEvent): SignaturePoint {
  const bounds = (event.currentTarget as SVGSVGElement).getBoundingClientRect()
  return [
    Math.max(0, Math.min(420, (event.clientX - bounds.left) * 420 / Math.max(1, bounds.width))),
    Math.max(0, Math.min(150, (event.clientY - bounds.top) * 150 / Math.max(1, bounds.height))),
  ]
}
function begin(event: PointerEvent) {
  if (props.disabled || stroke || (event.pointerType === "mouse" && event.button !== 0)) return
  ;(event.currentTarget as SVGSVGElement).setPointerCapture(event.pointerId)
  stroke = { id: event.pointerId, points: [point(event)] }
  draft.value = [...stroke.points]
}
function move(event: PointerEvent) {
  if (!stroke || stroke.id !== event.pointerId || stroke.points.length >= 4096) return
  stroke.points.push(point(event))
  draft.value = [...stroke.points]
}
function finish(event: PointerEvent, commit: boolean) {
  if (!stroke || stroke.id !== event.pointerId) return
  const { points } = stroke
  stroke = null
  draft.value = []
  if (commit && !props.disabled) model.value = { strokes: [...model.value.strokes, points], typed: "" }
}
const toSvg = (points: readonly SignaturePoint[]) => points.map(([x, y]) => x.toFixed(1) + "," + y.toFixed(1)).join(" ")
</script>

<template>
  <fieldset :disabled="props.disabled" class="grid min-w-0 gap-2">
    <legend class="mb-2 text-sm font-medium">{{ props.label }}</legend>
    <svg data-slot="signature-surface" role="img" aria-label="Область рукописной подписи" viewBox="0 0 420 150" preserveAspectRatio="none"
      class="h-40 w-full touch-none rounded-xl border bg-muted/40 text-foreground"
      @pointerdown="begin" @pointermove="move" @pointerup="finish($event, true)" @pointercancel="finish($event, false)" @lostpointercapture="finish($event, false)">
      <line x1="16" y1="118" x2="404" y2="118" stroke="currentColor" stroke-opacity="0.25" stroke-dasharray="4 4" />
      <g v-for="(points, index) in strokes" :key="index">
        <circle v-if="points.length === 1" :cx="points[0][0]" :cy="points[0][1]" r="1.4" fill="currentColor" />
        <polyline v-else :points="toSvg(points)" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" />
      </g>
    </svg>
    <div :class="layout.wrapRow">
      <Button type="button" size="sm" variant="outline" :disabled="props.disabled || !model.strokes.length"
        @click="model = { ...model, strokes: model.strokes.slice(0, -1) }">Убрать последний штрих</Button>
      <Button type="button" size="sm" variant="ghost" :disabled="props.disabled || !(model.strokes.length || model.typed)"
        @click="model = { strokes: [], typed: '' }">Очистить подпись</Button>
    </div>
    <label :for="id" class="text-sm font-medium">Или введите имя</label>
    <Input :id="id" :model-value="model.typed" :disabled="props.disabled" autocomplete="off" :maxlength="100"
      @update:model-value="model = { typed: String($event ?? ''), strokes: [] }" />
    <p role="status" class="text-xs text-muted-foreground">{{ model.typed.trim() ? "Текстовая подпись заполнена." : model.strokes.length ? "Штрихов: " + model.strokes.length : "Подпись пока пустая." }}</p>
  </fieldset>
</template>
