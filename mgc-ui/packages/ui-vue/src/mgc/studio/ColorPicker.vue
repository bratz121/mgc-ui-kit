<script setup lang="ts">
import { layout } from "@kit/recipes/layout"
import { computed, ref, useId } from "vue"
import Button from "@/components/button/Button.vue"
import Input from "@/components/input/Input.vue"
import { hexColor, type ColorSwatch } from "./capture"

const props = withDefaults(defineProps<{ swatches?: readonly ColorSwatch[]; label?: string; disabled?: boolean }>(), { swatches: () => [], label: "Цвет" })
const model = defineModel<string>({ required: true })
const draft = ref<string | null>(null)
const error = ref(false)
const id = useId()
const current = computed(() => hexColor.test(model.value) ? model.value.toUpperCase() : "#000000")
const shown = computed(() => draft.value ?? current.value)
const valid = computed(() => hexColor.test(shown.value))
const swatches = computed(() => props.swatches.filter((swatch) => hexColor.test(swatch.value)))
function reset() { draft.value = null; error.value = false }
function set(next: string) {
  if (!hexColor.test(next)) { error.value = true; return }
  reset()
  model.value = next.toUpperCase()
}
function escape(event: KeyboardEvent) {
  if (draft.value === null) return
  event.stopPropagation()
  reset()
}
</script>

<template>
  <fieldset :disabled="props.disabled" class="grid min-w-0 gap-2">
    <legend class="mb-2 text-sm font-medium">{{ props.label }}</legend>
    <div :class="layout.toolbar">
      <input type="color" :value="current" :aria-label="'Выбрать цвет: ' + props.label" :disabled="props.disabled"
        class="size-10 rounded-md border bg-card p-1 focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
        @change="set(($event.currentTarget as HTMLInputElement).value)" />
      <Input :model-value="shown" aria-label="Цвет в формате HEX" :aria-describedby="error ? id : undefined" :aria-invalid="error || undefined"
        class="max-w-32 font-mono" :maxlength="7" :disabled="props.disabled"
        @update:model-value="draft = String($event ?? ''); error = false" @blur="error = draft !== null && !valid"
        @keydown.enter.prevent="set(shown)" @keydown.esc="escape" />
      <Button type="button" variant="outline" size="sm" :disabled="props.disabled || !valid || shown.toUpperCase() === current" @click="set(shown)">Применить цвет</Button>
    </div>
    <p v-if="error" :id="id" role="status" class="text-xs text-warning">Введите решётку и шесть шестнадцатеричных знаков.</p>
    <ul v-if="swatches.length" aria-label="Готовые цвета" class="flex flex-wrap gap-2">
      <li v-for="swatch in swatches" :key="swatch.value">
        <Button type="button" size="sm" variant="outline" :aria-pressed="current === swatch.value.toUpperCase()" :disabled="props.disabled" @click="set(swatch.value)">
          <span aria-hidden="true" class="size-3.5 rounded-sm border border-border" :style="{ backgroundColor: swatch.value }" />{{ swatch.label }}
        </Button>
      </li>
    </ul>
  </fieldset>
</template>
