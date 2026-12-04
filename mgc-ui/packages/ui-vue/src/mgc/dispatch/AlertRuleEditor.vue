<script setup lang="ts">
import { dispatchMonitoring } from "@kit/recipes/dispatch-monitoring"
import { layout } from "@kit/recipes/layout"
import { computed, useId } from "vue"
import { BellRingIcon } from "@lucide/vue"
import Input from "@/components/input/Input.vue"
import NativeSelect from "@/components/form/NativeSelect.vue"
import { OPERATORS } from "./labels"
import type { DispatchRule } from "./types"

const props = withDefaults(defineProps<{ reading?: number; unit?: string }>(), { unit: "мс" })
const model = defineModel<DispatchRule>({ required: true })
const id = useId()
const valid = computed(() => model.value.threshold !== null && Number.isFinite(model.value.threshold))
const hint = computed(() => {
  const { operator, threshold } = model.value
  const reading = props.reading
  if (threshold === null || !valid.value) return "Введите числовой порог."
  if (reading === undefined || !Number.isFinite(reading)) return "Нет измерения для проверки."
  const match = operator === "gt" ? reading > threshold : operator === "gte" ? reading >= threshold : operator === "lt" ? reading < threshold : reading <= threshold
  return "Замер " + reading + " " + props.unit + " · " + (match ? "условие выполнено" : "условие не выполнено")
})
function update(value: string | number | undefined) {
  const number = typeof value === "number" ? value : value?.trim() ? Number(value) : NaN
  model.value = { ...model.value, threshold: Number.isFinite(number) ? number : null }
}
</script>

<template>
  <fieldset class="grid min-w-0 gap-3">
    <legend class="sr-only">Условие тревоги</legend>
    <div :class="layout.twoColumns">
      <label class="grid gap-1.5 text-sm">Сравнение
        <NativeSelect :model-value="model.operator" class="w-full" @update:model-value="model = { ...model, operator: $event as DispatchRule['operator'] }">
          <option v-for="(text, key) in OPERATORS" :key="key" :value="key">{{ text }}</option>
        </NativeSelect>
      </label>
      <label class="grid gap-1.5 text-sm">Порог ({{ props.unit }})
        <Input type="number" step="any" :model-value="valid ? model.threshold ?? '' : ''" :aria-invalid="!valid || undefined"
          :aria-describedby="id" @update:model-value="update" />
      </label>
    </div>
    <p :id="id" role="status" :class="dispatchMonitoring.ruleHint"><BellRingIcon aria-hidden="true" class="size-4 shrink-0" />{{ hint }}</p>
  </fieldset>
</template>
