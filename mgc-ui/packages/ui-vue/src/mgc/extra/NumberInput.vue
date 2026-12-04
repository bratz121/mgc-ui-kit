<script setup lang="ts">
import { layout } from "@kit/recipes/layout"
import { MinusIcon, PlusIcon } from "@lucide/vue"
import { computed, ref, useAttrs, useId, type HTMLAttributes } from "vue"

import InputGroup from "@/components/form/InputGroup.vue"
import InputGroupAddon from "@/components/form/InputGroupAddon.vue"
import InputGroupButton from "@/components/form/InputGroupButton.vue"
import { cn } from "@/lib/utils"
import { cleanNumber, formatNumber, numberDraft, parseNumber, rangeError, stepNumber } from "./logic"

/*
 * Ввод числа с кнопками «−» и «+» — как NumberInput в React-ките. v-model: number | null (null — пусто).
 * Значение вне min…max не подменяется: поле показывает ошибку, а сохранять ли его, решает форма.
 * id, name, placeholder и aria-* попадают на само поле.
 */
defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    min?: number
    max?: number
    step?: number
    /** Знаков после запятой при вводе; 0 — только целые. */
    precision?: number
    unit?: string
    /** lg — крупные кнопки для терминала и перчаток. */
    size?: "default" | "lg"
    disabled?: boolean
    class?: HTMLAttributes["class"]
  }>(),
  { step: 1, precision: 0, size: "default", min: undefined, max: undefined, unit: undefined }
)
const model = defineModel<number | null>({ default: null })
const attrs = useAttrs()
const errorId = useId()
// черновик — пока поле в фокусе: «12,» ещё не число, но стирать запятую нельзя
const draft = ref<string | null>(null)
const error = computed(() => rangeError(model.value, props.min, props.max, props.unit))
const shown = computed(() => draft.value ?? formatNumber(model.value))
const lg = computed(() => props.size === "lg")
const describedBy = computed(() => [attrs["aria-describedby"], error.value && errorId].filter(Boolean).join(" ") || undefined)

function move(delta: number) {
  const next = stepNumber(model.value, delta, props.min, props.max)
  model.value = next
  if (draft.value !== null) draft.value = numberDraft(next)
}
function onInput(e: Event) {
  const el = e.target as HTMLInputElement
  const text = cleanNumber(el.value, props.precision, props.min === undefined || props.min < 0)
  if (text === null) {
    el.value = shown.value
    return
  }
  draft.value = text
  el.value = text
  const next = parseNumber(text)
  if (next !== undefined) model.value = next
}
function onKeydown(e: KeyboardEvent) {
  if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return
  e.preventDefault()
  move((e.key === "ArrowUp" ? props.step : -props.step) * (e.shiftKey ? 10 : 1))
}
</script>

<template>
  <div data-slot="number-input" :class="cn(layout.field, props.class)">
    <!-- недоступная кнопка на границе не должна гасить всё поле -->
    <InputGroup :class="cn(lg && 'h-14', !props.disabled && 'has-disabled:bg-transparent has-disabled:opacity-100 dark:has-disabled:bg-input/30')">
      <InputGroupAddon>
        <InputGroupButton
          :size="lg ? 'icon-sm' : 'icon-xs'"
          :class="cn(lg && 'size-12 [&>svg]:size-5')"
          tabindex="-1"
          aria-label="Уменьшить"
          :disabled="props.disabled || (props.min !== undefined && model !== null && model <= props.min)"
          @click="move(-props.step)"
        >
          <MinusIcon />
        </InputGroupButton>
      </InputGroupAddon>
      <input
        v-bind="$attrs"
        data-slot="input-group-control"
        type="text"
        role="spinbutton"
        :inputmode="props.precision > 0 ? 'decimal' : 'numeric'"
        autocomplete="off"
        :disabled="props.disabled"
        :value="shown"
        :aria-valuenow="model ?? undefined"
        :aria-valuetext="model === null ? 'пусто' : [formatNumber(model), props.unit].filter(Boolean).join(' ')"
        :aria-valuemin="props.min"
        :aria-valuemax="props.max"
        :aria-invalid="!!attrs['aria-invalid'] || !!error || undefined"
        :aria-describedby="describedBy"
        :class="
          cn(
            'h-full w-full min-w-0 flex-1 bg-transparent px-2.5 text-center text-base tabular-nums outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed md:text-sm',
            lg && 'text-2xl font-semibold md:text-2xl'
          )
        "
        @focus="draft = numberDraft(model)"
        @blur="draft = null"
        @input="onInput"
        @keydown="onKeydown"
      />
      <InputGroupAddon align="inline-end">
        <span v-if="props.unit" aria-hidden="true" class="text-sm text-muted-foreground">{{ props.unit }}</span>
        <InputGroupButton
          :size="lg ? 'icon-sm' : 'icon-xs'"
          :class="cn(lg && 'size-12 [&>svg]:size-5')"
          tabindex="-1"
          aria-label="Увеличить"
          :disabled="props.disabled || (props.max !== undefined && model !== null && model >= props.max)"
          @click="move(props.step)"
        >
          <PlusIcon />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
    <p v-if="error" :id="errorId" role="alert" class="text-sm text-warning">{{ error }}</p>
  </div>
</template>
