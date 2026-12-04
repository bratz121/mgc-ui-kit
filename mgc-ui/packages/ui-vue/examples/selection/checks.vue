<script setup lang="ts">
import { ref } from "vue"
import {
  Checkbox,
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  RadioGroup,
  RadioGroupItem,
  Switch,
} from "@mgc/ui-vue"

const PRIORITIES = [
  { value: "low", label: "Низкий" },
  { value: "normal", label: "Обычный" },
  { value: "high", label: "Высокий" },
]
const priority = ref("normal")
const notify = ref(true)
const urgent = ref(false)
</script>

<template>
  <div class="grid w-full gap-6 md:grid-cols-2">
    <FieldSet>
      <FieldLegend>Приоритет</FieldLegend>
      <RadioGroup v-model="priority" aria-label="Приоритет">
        <Field v-for="p in PRIORITIES" :key="p.value" orientation="horizontal">
          <RadioGroupItem :id="`pr-${p.value}`" :value="p.value" />
          <FieldLabel :for="`pr-${p.value}`">{{ p.label }}</FieldLabel>
        </Field>
      </RadioGroup>
    </FieldSet>
    <FieldGroup>
      <Field orientation="horizontal">
        <Switch id="sw-notify" v-model="notify" />
        <FieldContent>
          <FieldLabel for="sw-notify">Уведомлять исполнителя</FieldLabel>
          <FieldDescription>Письмо и сообщение в Telegram</FieldDescription>
        </FieldContent>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="cb-urgent" v-model="urgent" />
        <FieldLabel for="cb-urgent">Срочная заявка</FieldLabel>
      </Field>
    </FieldGroup>
  </div>
</template>
