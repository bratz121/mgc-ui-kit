<script setup lang="ts">
import { ref } from "vue"
import { Calendar, DatePicker, DateRangePicker, Field, FieldGroup, FieldLabel, FieldTitle } from "@mgc/ui-vue"

const today = new Date(2026, 10, 28)
const date = ref(today)
const period = ref()
const month = ref(new Date(2026, 10, 1))
const picked = ref(today)
</script>

<template>
  <div class="grid w-full gap-6 md:grid-cols-2">
    <FieldGroup>
      <Field>
        <FieldLabel for="dp-date">Дата обнаружения</FieldLabel>
        <DatePicker id="dp-date" v-model="date" />
      </Field>
      <Field>
        <FieldTitle>Период отчёта</FieldTitle>
        <DateRangePicker v-model="period" :today="today" />
      </Field>
    </FieldGroup>
    <div class="w-fit rounded-lg border">
      <Calendar v-model:date="picked" v-model:month="month" />
    </div>
  </div>
</template>
