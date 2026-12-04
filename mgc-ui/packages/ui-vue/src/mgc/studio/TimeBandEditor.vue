<script setup lang="ts">
import { layout } from "@kit/recipes/layout"
import { studioFlow } from "@kit/recipes/studio-flow"
import { computed, useId } from "vue"
import { PlusIcon, XIcon } from "@lucide/vue"
import Button from "@/components/button/Button.vue"
import Input from "@/components/input/Input.vue"
import { minutesAt, timeBandErrors, type TimeBand } from "./flow"

const props = withDefaults(defineProps<{ label?: string; maximum?: number }>(), { label: "Окна работ", maximum: 12 })
const model = defineModel<readonly TimeBand[]>({ required: true })
const emit = defineEmits<{ add: [] }>()
const base = useId()
const errors = computed(() => timeBandErrors(model.value))
const total = computed(() => errors.value.size ? null : model.value.reduce((sum, item) => sum + (minutesAt(item.end) ?? 0) - (minutesAt(item.start) ?? 0), 0))
function patch(id: string, field: "label" | "start" | "end", value: string | number | undefined) {
  model.value = model.value.map((item) => item.id === id ? { ...item, [field]: String(value ?? "") } : item)
}
</script>

<template>
  <fieldset :class="studioFlow.timeBandEditor">
    <legend class="px-1 text-sm font-medium">{{ props.label }}</legend>
    <ol class="grid min-w-0 gap-2">
      <li v-for="(item, index) in model" :key="item.id" class="grid min-w-0 items-end gap-2 rounded-lg bg-muted/45 p-2 sm:grid-cols-[minmax(0,1fr)_auto_auto_auto]">
        <Input class="w-full" :aria-label="'Название окна ' + (index + 1)" placeholder="Название работы" :model-value="item.label"
          @update:model-value="patch(item.id, 'label', $event)" />
        <div v-for="field in (['start', 'end'] as const)" :key="field" class="grid min-w-0 gap-1">
          <label :for="base + '-' + index + '-' + field" class="text-xs text-muted-foreground">{{ field === "start" ? "Начало" : "Конец" }}</label>
          <Input :id="base + '-' + index + '-' + field" type="time" :model-value="item[field]"
            :aria-label="(field === 'start' ? 'Начало окна ' : 'Конец окна ') + (index + 1)"
            :aria-invalid="errors.has(item.id) || undefined" :aria-describedby="errors.has(item.id) ? base + '-' + index : undefined"
            @update:model-value="patch(item.id, field, $event)" />
        </div>
        <Button type="button" variant="ghost" size="icon-sm" :aria-label="'Убрать окно ' + (index + 1)"
          @click="model = model.filter((entry) => entry.id !== item.id)"><XIcon aria-hidden="true" /></Button>
        <p v-if="errors.has(item.id)" :id="base + '-' + index" class="text-sm text-warning sm:col-span-4">{{ errors.get(item.id) }}</p>
      </li>
    </ol>
    <div :class="layout.toolbar">
      <Button type="button" size="sm" variant="outline" :disabled="model.length >= props.maximum" @click="emit('add')"><PlusIcon data-icon="inline-start" aria-hidden="true" />Добавить окно</Button>
      <span role="status" class="text-xs tabular-nums text-muted-foreground">{{ total === null ? "Исправьте ошибки перед расчётом длительности." : "Итого: " + total + " мин" }}</span>
    </div>
  </fieldset>
</template>
