<script setup lang="ts">
import { ref } from "vue"
import { Field, FieldDescription, FieldError, FieldLabel, TagInput } from "@mgc/ui-vue"

const codes = ref(["ПР-0042", "ПР-0107"])
const error = ref("")
const upper = (value: string) => value.trim().toUpperCase()
const onError = (message: string | null) => (error.value = message ?? "")
</script>

<template>
  <Field class="w-full max-w-xl" :data-invalid="error ? true : undefined">
    <FieldLabel for="ti-codes">Коды деталей</FieldLabel>
    <TagInput id="ti-codes" v-model="codes" mono :transform="upper" :aria-invalid="error ? true : undefined" @error="onError" />
    <FieldDescription>Enter, запятая или вставка списка из Excel</FieldDescription>
    <FieldError v-if="error">{{ error }}</FieldError>
  </Field>
</template>
