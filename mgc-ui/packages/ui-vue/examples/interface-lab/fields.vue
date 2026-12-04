<script setup lang="ts">
import { computed, ref } from "vue"
import { DurationInput, FormErrorSummary, KeyboardShortcutInput, KeyValueEditor, MentionInput, RangeFields, type KeyValueEntry, type NumericRange } from "@mgc/ui-vue"

const duration = ref<number | null>(null)
const range = ref<NumericRange>({ min: 20, max: 15 })
const issues = computed(() => range.value.min !== null && range.value.max !== null && range.value.min > range.value.max
  ? [{ fieldId: "lab-limit", message: "Минимум больше максимума." }] : [])
const keys = ref<KeyValueEntry[]>([{ id: "1", key: "Участок", value: "Цех № 1" }])
const shortcut = ref<string[]>([])
const message = ref("")
const people = [{ handle: "master", label: "Мастер смены" }, { handle: "quality", label: "Контроль качества" }]
let next = 2
function add() { keys.value = [...keys.value, { id: String(next++), key: "", value: "" }] }
</script>

<template>
  <div class="grid w-full min-w-0 items-start gap-4 lg:grid-cols-2">
    <div class="grid min-w-0 gap-3">
      <FormErrorSummary :issues="issues" />
      <div id="lab-limit" tabindex="-1"><RangeFields v-model="range" label="Допустимый диапазон" unit="мс" /></div>
      <DurationInput v-model="duration" label="Длительность осмотра" />
      <KeyboardShortcutInput v-model="shortcut" />
    </div>
    <div class="grid min-w-0 gap-3">
      <MentionInput v-model="message" :items="people" label="Комментарий смене" placeholder="Введите @ для упоминания" />
      <KeyValueEditor v-model="keys" @add="add" />
    </div>
  </div>
</template>
