<script setup lang="ts">
import { computed, useId } from "vue"
import { digits, displayMask } from "./capture"

const props = defineProps<{ id?: string; label: string; mask: string; disabled?: boolean }>()
const model = defineModel<string>({ default: "" })
const uid = useId()
const hint = uid + "-hint"
const template = computed(() => props.mask.replace(/\d/g, ""))
const limit = computed(() => [...template.value].filter((token) => token === "#").length)
const raw = computed(() => digits(model.value).slice(0, limit.value))
const display = computed(() => displayMask(raw.value, template.value))

function sync(field: HTMLInputElement, next: string, before: number) {
  const clean = digits(next).slice(0, limit.value)
  const result = displayMask(clean, template.value)
  let caret = 0
  for (let count = 0; caret < result.length && count < before; caret++) {
    if (/\d/.test(result[caret])) count++
  }
  field.value = result
  field.setSelectionRange(caret, caret)
  model.value = clean
}
function update(event: Event) {
  const field = event.currentTarget as HTMLInputElement
  sync(field, field.value, digits(field.value.slice(0, field.selectionStart ?? field.value.length)).length)
}
function backspace(event: KeyboardEvent) {
  const field = event.currentTarget as HTMLInputElement
  const caret = field.selectionStart ?? 0
  if (!caret || field.selectionEnd !== caret || /\d/.test(display.value[caret - 1])) return
  const before = digits(display.value.slice(0, caret)).length - 1
  if (before < 0) return
  event.preventDefault()
  sync(field, raw.value.slice(0, before) + raw.value.slice(before + 1), before)
}
</script>

<template>
  <div data-slot="masked-input" class="grid min-w-0 gap-1.5">
    <label :for="props.id ?? uid" class="text-sm font-medium">{{ props.label }}</label>
    <input :id="props.id ?? uid" data-slot="input" :value="display" :disabled="props.disabled || !limit" inputmode="numeric" autocomplete="off"
      :aria-describedby="hint" class="h-8 w-full min-w-0 rounded-lg border border-input bg-background px-2.5 text-base outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50 md:text-sm"
      @input="update" @keydown.backspace="backspace" />
    <p :id="hint" class="text-xs text-muted-foreground">Формат: {{ template.replaceAll("#", "0") }}. Введено цифр: {{ raw.length }} из {{ limit }}.</p>
  </div>
</template>
