<script setup lang="ts">
import { ref } from "vue"
import { Field, FieldLabel, Input, NativeSelect, QrCode, type QrErrorLevel } from "@mgc/ui-vue"

const value = ref("ПР-114 · Пресс гидравлический · Участок сборки")
const level = ref<QrErrorLevel>("M")
</script>

<template>
  <div class="flex w-full flex-wrap items-start gap-6">
    <div class="flex min-w-64 flex-1 flex-col gap-3">
      <Field>
        <FieldLabel for="vue-qr-value">Что зашифровать</FieldLabel>
        <Input id="vue-qr-value" v-model="value" />
      </Field>
      <Field>
        <FieldLabel for="vue-qr-level">Запас на повреждение этикетки</FieldLabel>
        <NativeSelect id="vue-qr-level" v-model="level" class="w-full">
          <option value="L">L — 7%, самый компактный</option>
          <option value="M">M — 15%, по умолчанию</option>
          <option value="Q">Q — 25%</option>
          <option value="H">H — 30%, для цеха с грязью и маслом</option>
        </NativeSelect>
      </Field>
    </div>
    <QrCode :value="value" :error-level="level" caption="ПР-114" />
  </div>
</template>
