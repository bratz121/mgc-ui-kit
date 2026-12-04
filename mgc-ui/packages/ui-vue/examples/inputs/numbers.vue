<script setup lang="ts">
import { ref } from "vue"
import { Field, FieldDescription, FieldLabel, NumberInput, TimeInput } from "@mgc/ui-vue"

const qty = ref<number | null>(1284)
const pressure = ref<number | null>(6.5)
const scrap = ref<number | null>(3)
const start = ref("08:00")
</script>

<template>
  <div class="grid w-full items-start gap-6 md:grid-cols-2">
    <Field>
      <FieldLabel for="vue-qty">Выпуск</FieldLabel>
      <NumberInput id="vue-qty" v-model="qty" :min="0" unit="шт" />
      <FieldDescription>Значение: {{ qty ?? "пусто" }}</FieldDescription>
    </Field>
    <Field>
      <FieldLabel for="vue-pressure">Давление</FieldLabel>
      <NumberInput id="vue-pressure" v-model="pressure" :min="0" :max="10" :step="0.1" :precision="1" unit="бар" />
      <FieldDescription>От 0 до 10 бар, шаг 0,1</FieldDescription>
    </Field>
    <Field>
      <FieldLabel for="vue-scrap">Брак на терминале</FieldLabel>
      <NumberInput id="vue-scrap" v-model="scrap" :min="0" size="lg" unit="шт" />
    </Field>
    <Field>
      <FieldLabel for="vue-start">Начало простоя</FieldLabel>
      <TimeInput id="vue-start" v-model="start" />
      <FieldDescription>Время: {{ start || "пусто" }}</FieldDescription>
    </Field>
  </div>
</template>
