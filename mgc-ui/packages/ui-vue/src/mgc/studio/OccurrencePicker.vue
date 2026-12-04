<script setup lang="ts">
import { layout } from "@kit/recipes/layout"
import { studioFlow } from "@kit/recipes/studio-flow"
import { computed } from "vue"
import NativeSelect from "@/components/form/NativeSelect.vue"
import Checkbox from "@/components/checkbox/Checkbox.vue"
import NumberInput from "@/mgc/extra/NumberInput.vue"
import { occurrenceToRule, WEEKDAYS, type OccurrenceRule } from "./flow"

const props = withDefaults(defineProps<{ label?: string }>(), { label: "Повторение" })
const model = defineModel<OccurrenceRule>({ required: true })
const rule = computed(() => occurrenceToRule(model.value))
function toggle(id: number, enabled: boolean) {
  const days = model.value.days.filter((value) => value !== id)
  if (enabled) days.push(id)
  model.value = { ...model.value, days: days.sort((a, b) => a - b) }
}
</script>

<template>
  <fieldset :class="studioFlow.occurrencePicker">
    <legend class="px-1 text-sm font-medium">{{ props.label }}</legend>
    <div :class="studioFlow.occurrenceFields">
      <NativeSelect :model-value="model.frequency" aria-label="Частота повторения" class="w-full"
        @update:model-value="model = { ...model, frequency: $event as OccurrenceRule['frequency'] }">
        <option value="once">Однократно</option><option value="daily">По дням</option><option value="weekly">По неделям</option>
      </NativeSelect>
      <NumberInput v-if="model.frequency !== 'once'" aria-label="Интервал повторения" :model-value="model.interval || null" :min="1" :max="52"
        @update:model-value="model = { ...model, interval: $event ?? 0 }" />
    </div>
    <ul v-if="model.frequency === 'weekly'" aria-label="Дни недели" :class="layout.chips">
      <li v-for="day in WEEKDAYS" :key="day.id">
        <label class="flex min-h-8 items-center gap-2 rounded-lg border px-2 text-sm" :class="{ 'bg-selected': model.days.includes(day.id) }">
          <Checkbox :model-value="model.days.includes(day.id)" :aria-label="day.label" @update:model-value="toggle(day.id, $event === true)" />{{ day.label }}
        </label>
      </li>
    </ul>
    <p role="status" class="text-sm" :class="model.frequency !== 'once' && !rule ? 'text-warning' : 'text-muted-foreground'">
      <code v-if="rule" class="break-words font-mono">{{ rule }}</code>
      <template v-else>{{ model.frequency === "once" ? "Без повторения." : "Выберите интервал 1–52 и хотя бы один день для недельного повтора." }}</template>
    </p>
  </fieldset>
</template>
