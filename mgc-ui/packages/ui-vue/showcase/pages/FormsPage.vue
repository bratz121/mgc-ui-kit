<script setup lang="ts">
import { AtSignIcon, SearchIcon } from "@lucide/vue"
import { computed, ref } from "vue"

import {
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Combobox,
  DatePicker,
  DateRangePicker,
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
  NativeSelect,
  NativeSelectOption,
  OkNok,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Slider,
  Switch,
  TagInput,
  Textarea,
  type DateRange,
} from "@mgc/ui-vue"
import Section from "./Section.vue"

const WORKSHOPS = [
  { value: "press", label: "Прессовый цех" },
  { value: "weld", label: "Сварочный цех" },
  { value: "paint", label: "Окрасочный цех" },
  { value: "assembly", label: "Сборочный цех" },
  { value: "warehouse", label: "Склад готовой продукции" },
]
const name = ref("Пресс П-400")
const serial = ref("")
const serialError = computed(() => (serial.value && !/^[A-ZА-Я]{2}-\d{4}$/.test(serial.value) ? "Формат: две буквы, дефис и четыре цифры" : ""))
const workshop = ref<string>()
const equipment = ref<string>()
const executors = ref<string[]>(["ivanov"])
const PEOPLE = [
  { value: "ivanov", label: "Иванов И. И." },
  { value: "petrov", label: "Петров П. П." },
  { value: "sidorova", label: "Сидорова А. В." },
  { value: "kuznetsov", label: "Кузнецов Д. С." },
]
const comment = ref("")
const priority = ref("normal")
const notify = ref(true)
const urgent = ref<boolean | "indeterminate">(false)
const temperature = ref([60])
const range = ref([20, 80])
const codes = ref(["ПР-0042", "ПР-0107"])
const codeError = ref<string | null>(null)
const date = ref<Date | undefined>(new Date(2026, 10, 28))
const period = ref<DateRange | undefined>()
const check1 = ref<"ok" | "nok" | "na" | null>("ok")
const check2 = ref<"ok" | "nok" | "na" | null>(null)
const unit = ref("pcs")
</script>

<template>
  <Section id="fields" title="Поля" description="FieldGroup + Field; ошибка — data-invalid + aria-invalid + FieldError.">
    <Card class="max-w-xl">
      <CardHeader><CardTitle>Оборудование</CardTitle></CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <FieldLabel for="eq-name">Название</FieldLabel>
            <Input id="eq-name" v-model="name" placeholder="Например, пресс" />
          </Field>
          <Field :data-invalid="!!serialError || undefined">
            <FieldLabel for="eq-serial">Инвентарный номер</FieldLabel>
            <Input id="eq-serial" v-model="serial" placeholder="ПР-0042" :aria-invalid="!!serialError || undefined" aria-describedby="eq-serial-hint" />
            <FieldDescription id="eq-serial-hint">Две буквы, дефис и четыре цифры</FieldDescription>
            <FieldError>{{ serialError || undefined }}</FieldError>
          </Field>
          <Field>
            <FieldLabel id="eq-workshop-label">Цех</FieldLabel>
            <Select v-model="workshop">
              <SelectTrigger class="w-full" aria-labelledby="eq-workshop-label"><SelectValue placeholder="Выберите цех" /></SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem v-for="w in WORKSHOPS" :key="w.value" :value="w.value">{{ w.label }}</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <FieldLabel for="eq-type">Тип оборудования (поиск)</FieldLabel>
            <Combobox
              id="eq-type"
              v-model="equipment"
              clearable
              placeholder="Начните вводить"
              :items="[
                { value: 'press', label: 'Пресс гидравлический' },
                { value: 'lathe', label: 'Токарный станок' },
                { value: 'mill', label: 'Фрезерный станок' },
                { value: 'robot', label: 'Сварочный робот' },
                { value: 'conveyor', label: 'Конвейер' },
              ]"
            />
          </Field>
          <Field>
            <FieldLabel for="eq-exec">Исполнители</FieldLabel>
            <Combobox id="eq-exec" v-model="executors" multiple placeholder="Добавить" :items="PEOPLE" />
          </Field>
          <Field>
            <FieldLabel for="eq-comment">Комментарий</FieldLabel>
            <Textarea id="eq-comment" v-model="comment" placeholder="Что случилось" />
          </Field>
        </FieldGroup>
      </CardContent>
      <CardFooter class="justify-end gap-2">
        <Button variant="outline">Отмена</Button>
        <Button>Сохранить</Button>
      </CardFooter>
    </Card>
  </Section>

  <Section id="choice" title="Выбор">
    <div class="grid gap-6 md:grid-cols-2">
      <FieldSet>
        <FieldLegend>Приоритет</FieldLegend>
        <RadioGroup v-model="priority" aria-label="Приоритет">
          <Field orientation="horizontal">
            <RadioGroupItem id="pr-low" value="low" />
            <FieldLabel for="pr-low">Низкий</FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <RadioGroupItem id="pr-normal" value="normal" />
            <FieldLabel for="pr-normal">Обычный</FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <RadioGroupItem id="pr-high" value="high" />
            <FieldLabel for="pr-high">Высокий</FieldLabel>
          </Field>
        </RadioGroup>
      </FieldSet>
      <FieldGroup>
        <Field orientation="horizontal">
          <Switch id="sw-notify" v-model="notify" />
          <FieldContent>
            <FieldLabel for="sw-notify">Уведомлять исполнителя</FieldLabel>
            <FieldDescription>Сообщение придёт в почту и в Telegram</FieldDescription>
          </FieldContent>
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="cb-urgent" v-model="urgent" />
          <FieldLabel for="cb-urgent">Срочная заявка</FieldLabel>
        </Field>
        <Field>
          <FieldLabel id="sl-temp">Температура, °C: {{ temperature[0] }}</FieldLabel>
          <Slider v-model="temperature" :max="120" aria-label="Температура" />
        </Field>
        <Field>
          <FieldLabel id="sl-range">Диапазон давления, бар: {{ range[0] }}–{{ range[1] }}</FieldLabel>
          <Slider v-model="range" aria-label="Давление" />
        </Field>
      </FieldGroup>
    </div>
  </Section>

  <Section id="special" title="Специальные поля">
    <FieldGroup class="max-w-xl">
      <Field>
        <FieldLabel for="dp-date">Дата обнаружения</FieldLabel>
        <DatePicker id="dp-date" v-model="date" />
      </Field>
      <Field>
        <FieldTitle>Период отчёта</FieldTitle>
        <DateRangePicker v-model="period" :today="new Date(2026, 10, 28)" />
      </Field>
      <Field :data-invalid="!!codeError || undefined">
        <FieldLabel for="ti-codes">Коды деталей</FieldLabel>
        <TagInput id="ti-codes" v-model="codes" mono :transform="(v: string) => v.trim().toUpperCase()" :aria-invalid="!!codeError || undefined" @error="codeError = $event" />
        <FieldDescription>Enter, запятая или вставка списка из Excel</FieldDescription>
        <FieldError>{{ codeError || undefined }}</FieldError>
      </Field>
      <Field>
        <FieldLabel for="ig-search">Поиск с иконкой</FieldLabel>
        <InputGroup>
          <InputGroupAddon><SearchIcon /></InputGroupAddon>
          <InputGroupInput id="ig-search" placeholder="Номер заявки" />
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel for="ig-mail">Почта</FieldLabel>
        <InputGroup>
          <InputGroupAddon><AtSignIcon /></InputGroupAddon>
          <InputGroupInput id="ig-mail" placeholder="ivanov" />
          <InputGroupAddon align="inline-end"><InputGroupText>@mgc-group.ru</InputGroupText></InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel for="ns-unit">Единица измерения (системный список)</FieldLabel>
        <NativeSelect id="ns-unit" v-model="unit">
          <NativeSelectOption value="pcs">шт.</NativeSelectOption>
          <NativeSelectOption value="kg">кг</NativeSelectOption>
          <NativeSelectOption value="m">м</NativeSelectOption>
        </NativeSelect>
      </Field>
      <Field>
        <FieldTitle>Точки контроля (OkNok)</FieldTitle>
        <div class="flex flex-col gap-2">
          <div class="flex items-center justify-between gap-4 text-sm">Затяжка болтов М12 <OkNok v-model="check1" label="Затяжка болтов М12" /></div>
          <div class="flex items-center justify-between gap-4 text-sm">Утечки масла <OkNok v-model="check2" label="Утечки масла" allow-na /></div>
        </div>
      </Field>
    </FieldGroup>
  </Section>
</template>
