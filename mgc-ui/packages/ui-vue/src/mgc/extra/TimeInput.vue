<script setup lang="ts">
import { layout } from "@kit/recipes/layout"
import { ClockIcon } from "@lucide/vue"
import { computed, ref, useAttrs, useId, type HTMLAttributes } from "vue"

import InputGroup from "@/components/form/InputGroup.vue"
import InputGroupAddon from "@/components/form/InputGroupAddon.vue"
import { cn } from "@/lib/utils"
import { cleanTime, finishedTime, normalizeTime, stepTime, TIME_ERROR } from "./logic"

/*
 * Ввод времени «ЧЧ:ММ», 24 часа — как TimeInput в React-ките. v-model: «ЧЧ:ММ» или пустая строка.
 * «805» и «8:05» превращаются в «08:05» после выхода из поля. Пока ввод не закончен, значение пустое.
 */
defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ /** Шаг стрелок, минут. */ step?: number; disabled?: boolean; class?: HTMLAttributes["class"] }>(), { step: 5 })
const model = defineModel<string>({ default: "" })
const attrs = useAttrs()
const errorId = useId()
const draft = ref<string | null>(null)
const invalid = ref(false)
const describedBy = computed(() => [attrs["aria-describedby"], invalid.value && errorId].filter(Boolean).join(" ") || undefined)

function onInput(e: Event) {
  const el = e.target as HTMLInputElement
  const text = cleanTime(el.value)
  el.value = text
  draft.value = text
  invalid.value = false
  model.value = finishedTime(text)
}
function onBlur() {
  if (draft.value === null) return
  const next = normalizeTime(draft.value)
  invalid.value = next === null
  if (next === null) return
  draft.value = null
  model.value = next
}
function onKeydown(e: KeyboardEvent) {
  if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return
  e.preventDefault()
  const from = draft.value ?? model.value
  draft.value = null
  invalid.value = false
  model.value = stepTime(from, e.key === "ArrowUp" ? props.step : -props.step)
}
</script>

<template>
  <div data-slot="time-input" :class="cn(layout.field, props.class)">
    <InputGroup>
      <InputGroupAddon><ClockIcon aria-hidden="true" /></InputGroupAddon>
      <input
        placeholder="ЧЧ:ММ"
        v-bind="$attrs"
        data-slot="input-group-control"
        type="text"
        inputmode="numeric"
        autocomplete="off"
        :disabled="props.disabled"
        :value="draft ?? model"
        :aria-invalid="!!attrs['aria-invalid'] || invalid || undefined"
        :aria-describedby="describedBy"
        class="h-full w-full min-w-0 flex-1 bg-transparent px-2.5 text-base tabular-nums outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed md:text-sm"
        @input="onInput"
        @blur="onBlur"
        @keydown="onKeydown"
      />
    </InputGroup>
    <p v-if="invalid" :id="errorId" role="alert" class="text-sm text-warning">{{ TIME_ERROR }}</p>
  </div>
</template>
