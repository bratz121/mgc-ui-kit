<script setup lang="ts">
import { ref } from "vue"
import { Field, FieldGroup, FieldTitle, Slider } from "@mgc/ui-vue"

const temperature = ref([60])
const pressure = ref([20, 80])
</script>

<template>
  <FieldGroup class="w-full max-w-xl">
    <Field>
      <FieldTitle>Температура, °C: {{ temperature[0] }}</FieldTitle>
      <Slider v-model="temperature" :max="120" aria-label="Температура" />
    </Field>
    <Field>
      <FieldTitle>Давление, бар: {{ pressure[0] }}–{{ pressure[1] }}</FieldTitle>
      <Slider v-model="pressure" aria-label="Давление" />
    </Field>
  </FieldGroup>
</template>
