<script setup lang="ts">
import { ref } from "vue"
import {
  Combobox,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  Field,
  FieldLabel,
} from "@mgc/ui-vue"

const press = [
  { value: "p400", label: "Пресс П-400" },
  { value: "p630", label: "Пресс П-630" },
]
const weld = [
  { value: "r1", label: "Робот сварки R-1" },
  { value: "r2", label: "Робот сварки R-2" },
]
const people = [
  { value: "ivanov", label: "Иванов И. И." },
  { value: "petrov", label: "Петров П. П." },
  { value: "sidorova", label: "Сидорова А. В." },
]
const equipment = ref("")
const team = ref(["ivanov"])
</script>

<template>
  <div class="grid w-full gap-6 md:grid-cols-2">
    <Field>
      <FieldLabel for="cb-equipment">Оборудование</FieldLabel>
      <Combobox
        v-model="equipment"
        :items="[
          { label: 'Прессовый цех', items: press },
          { label: 'Сварочный цех', items: weld },
        ]"
      >
        <ComboboxInput id="cb-equipment" placeholder="Найти оборудование" show-clear />
        <ComboboxContent>
          <ComboboxEmpty>Ничего не найдено</ComboboxEmpty>
          <ComboboxList>
            <ComboboxGroup :items="press">
              <ComboboxLabel>Прессовый цех</ComboboxLabel>
              <ComboboxCollection v-slot="{ item }">
                <ComboboxItem :value="item.value">{{ item.label }}</ComboboxItem>
              </ComboboxCollection>
            </ComboboxGroup>
            <ComboboxSeparator />
            <ComboboxGroup :items="weld">
              <ComboboxLabel>Сварочный цех</ComboboxLabel>
              <ComboboxCollection v-slot="{ item }">
                <ComboboxItem :value="item.value">{{ item.label }}</ComboboxItem>
              </ComboboxCollection>
            </ComboboxGroup>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
    <Field>
      <FieldLabel for="cb-team">Бригада</FieldLabel>
      <Combobox id="cb-team" v-model="team" multiple :items="people" placeholder="Добавить" />
    </Field>
  </div>
</template>
