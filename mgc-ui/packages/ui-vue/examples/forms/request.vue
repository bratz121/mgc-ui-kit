<script setup lang="ts">
import { computed, ref } from "vue"
import {
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  Input,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
} from "@mgc/ui-vue"

const WORKSHOPS = [
  { value: "press", label: "Прессовый цех" },
  { value: "weld", label: "Сварочный цех" },
]
const name = ref("Пресс П-400")
const serial = ref("ПР42")
const workshop = ref("press")
const comment = ref("")
const error = computed(() => (/^[А-Я]{2}-\d{4}$/.test(serial.value) ? "" : "Формат: две буквы, дефис и четыре цифры"))
</script>

<template>
  <Card class="w-full max-w-xl">
    <CardHeader><CardTitle>Заявка на ремонт</CardTitle></CardHeader>
    <CardContent>
      <FieldGroup>
        <Field>
          <FieldLabel for="rq-name">Оборудование</FieldLabel>
          <Input id="rq-name" v-model="name" />
        </Field>
        <Field :data-invalid="error ? true : undefined">
          <FieldLabel for="rq-serial">Инвентарный номер</FieldLabel>
          <Input id="rq-serial" v-model="serial" :aria-invalid="error ? true : undefined" aria-describedby="rq-serial-hint" />
          <FieldDescription id="rq-serial-hint">Например, ПР-0042</FieldDescription>
          <FieldError v-if="error">{{ error }}</FieldError>
        </Field>
        <Field>
          <FieldLabel id="rq-workshop">Цех</FieldLabel>
          <Select v-model="workshop">
            <SelectTrigger class="w-full" aria-labelledby="rq-workshop"><SelectValue placeholder="Выберите цех" /></SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem v-for="w in WORKSHOPS" :key="w.value" :value="w.value">{{ w.label }}</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
        <Field>
          <FieldLabel for="rq-comment">Комментарий</FieldLabel>
          <Textarea id="rq-comment" v-model="comment" placeholder="Что случилось" />
        </Field>
      </FieldGroup>
    </CardContent>
    <CardFooter class="justify-end gap-2">
      <Button variant="outline">Отмена</Button>
      <Button :disabled="!!error">Создать</Button>
    </CardFooter>
  </Card>
</template>
