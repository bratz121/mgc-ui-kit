<script setup lang="ts">
import {
  Button,
  Checkbox,
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
  rules,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
  toast,
  useForm,
} from "@mgc/ui-vue"

const AREAS = [
  { value: "press", label: "Прессовый цех" },
  { value: "weld", label: "Сварочный участок" },
  { value: "paint", label: "Окрасочный цех" },
]
/** Номер, который «сервер» считает занятым: так показана ошибка после отправки. */
const TAKEN_SERIAL = "ПР-0001"

// деструктурируем: верхний уровень setup разворачивает refs — так одинаково во Vue 3 и Vue 2
const { values, errors, set, touch, submit, setErrors, reset, errorId } = useForm({
  initial: { serial: "", area: "", downtime: "", details: "", stopped: false },
  rules: {
    serial: [rules.required("Укажите инвентарный номер"), rules.pattern(/^[А-Я]{2}-\d{4}$/, "Формат: две буквы, дефис, четыре цифры — ПР-0042")],
    area: [rules.required("Выберите участок")],
    downtime: [rules.required("Укажите простой"), rules.integer(), rules.min(0), rules.max(1440, "Не больше суток — 1 440 мин")],
    details: [rules.minLength(10), rules.maxLength(500)],
  },
  id: (name: string) => `vv-${name}`,
})

const onSubmit = submit((v) => {
  // в приложении здесь запрос; сервер может отклонить то, что форма проверить не может
  if (v.serial === TAKEN_SERIAL) {
    setErrors({ serial: "Номер уже занят — проверьте табличку на оборудовании" })
    document.getElementById("vv-serial")?.focus()
    return
  }
  toast.success("Заявка создана", { description: `${v.serial} · простой ${Number(v.downtime).toLocaleString("ru-RU")} мин` })
  reset()
})
const onAreaOpen = (open: boolean) => {
  if (!open) touch("area")
}
</script>

<template>
  <form class="w-full max-w-xl" novalidate aria-label="Заявка с проверкой" @submit="onSubmit">
    <FieldGroup>
      <div class="grid gap-4 sm:grid-cols-2">
        <Field :data-invalid="errors.serial ? true : undefined">
          <FieldLabel for="vv-serial">Инвентарный номер</FieldLabel>
          <Input
            id="vv-serial"
            :model-value="values.serial"
            placeholder="ПР-0042"
            autocomplete="off"
            :aria-invalid="errors.serial ? true : undefined"
            :aria-describedby="errors.serial ? errorId('serial') : undefined"
            @update:model-value="set('serial', String($event))"
            @blur="touch('serial')"
          />
          <FieldError :id="errorId('serial')">{{ errors.serial }}</FieldError>
        </Field>
        <Field :data-invalid="errors.area ? true : undefined">
          <FieldLabel for="vv-area">Участок</FieldLabel>
          <Select :model-value="values.area" @update:model-value="set('area', String($event))" @update:open="onAreaOpen">
            <SelectTrigger
              id="vv-area"
              class="w-full"
              :aria-invalid="errors.area ? true : undefined"
              :aria-describedby="errors.area ? errorId('area') : undefined"
            >
              <SelectValue placeholder="Выберите участок" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem v-for="a in AREAS" :key="a.value" :value="a.value">{{ a.label }}</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <FieldError :id="errorId('area')">{{ errors.area }}</FieldError>
        </Field>
      </div>
      <Field :data-invalid="errors.downtime ? true : undefined">
        <FieldLabel for="vv-downtime">Простой</FieldLabel>
        <InputGroup>
          <InputGroupInput
            id="vv-downtime"
            :model-value="values.downtime"
            inputmode="numeric"
            :aria-invalid="errors.downtime ? true : undefined"
            :aria-describedby="errors.downtime ? errorId('downtime') : undefined"
            @update:model-value="set('downtime', String($event))"
            @blur="touch('downtime')"
          />
          <InputGroupAddon align="inline-end"><InputGroupText>мин</InputGroupText></InputGroupAddon>
        </InputGroup>
        <FieldError :id="errorId('downtime')">{{ errors.downtime }}</FieldError>
      </Field>
      <Field :data-invalid="errors.details ? true : undefined">
        <FieldLabel for="vv-details">Описание неисправности</FieldLabel>
        <Textarea
          id="vv-details"
          :model-value="values.details"
          :rows="3"
          placeholder="Необязательно. Если пишете — от 10 символов"
          :aria-invalid="errors.details ? true : undefined"
          :aria-describedby="errors.details ? errorId('details') : undefined"
          @update:model-value="set('details', String($event))"
          @blur="touch('details')"
        />
        <FieldError :id="errorId('details')">{{ errors.details }}</FieldError>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="vv-stopped" :model-value="values.stopped" @update:model-value="set('stopped', $event === true)" />
        <FieldLabel for="vv-stopped" class="font-normal">Линия остановлена</FieldLabel>
      </Field>
      <div class="flex justify-end gap-2">
        <Button type="button" variant="outline" @click="reset()">Сбросить</Button>
        <Button type="submit">Создать заявку</Button>
      </div>
    </FieldGroup>
  </form>
</template>
