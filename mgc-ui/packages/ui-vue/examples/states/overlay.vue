<script setup lang="ts">
import { ref } from "vue"
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Field, FieldLabel, Input, LoadingOverlay } from "@mgc/ui-vue"

const loading = ref(false)
const energy = ref("1 284")
function save() {
  loading.value = true
  setTimeout(() => (loading.value = false), 1800)
}
</script>

<template>
  <LoadingOverlay :loading="loading" label="Сохраняем показания…" class="max-w-md rounded-xl">
    <Card>
      <CardHeader>
        <CardTitle>Показания счётчиков</CardTitle>
        <CardDescription>Линия сборки №1 · смена 2</CardDescription>
      </CardHeader>
      <CardContent class="flex flex-col gap-3">
        <Field>
          <FieldLabel for="vue-ov-energy">Электроэнергия, кВт·ч</FieldLabel>
          <Input id="vue-ov-energy" v-model="energy" />
        </Field>
        <Button @click="save">Сохранить</Button>
      </CardContent>
    </Card>
  </LoadingOverlay>
</template>
