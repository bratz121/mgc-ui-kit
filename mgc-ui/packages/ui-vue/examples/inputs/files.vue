<script setup lang="ts">
import { ref } from "vue"
import { Field, FieldLabel, FileUpload } from "@mgc/ui-vue"

const files = ref<File[]>([])
</script>

<template>
  <Field class="max-w-xl">
    <FieldLabel for="vue-files">Фото дефекта</FieldLabel>
    <FileUpload
      id="vue-files"
      v-model="files"
      accept="image/*,.pdf"
      multiple
      :max-size="10 * 1024 * 1024"
      :max-files="3"
      hint="Фото или PDF до 10 МБ, не больше 3"
    />
  </Field>
</template>
