<script setup lang="ts">
import { ref } from "vue"
import {
  Field,
  FieldGroup,
  FieldLabel,
  NativeSelect,
  NativeSelectOption,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@mgc/ui-vue"

const line = ref("press-1")
const unit = ref("pcs")
</script>

<template>
  <FieldGroup class="w-full max-w-sm">
    <Field>
      <FieldLabel id="sl-line">Линия</FieldLabel>
      <Select v-model="line">
        <SelectTrigger class="w-full" aria-labelledby="sl-line"><SelectValue /></SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Прессовый цех</SelectLabel>
            <SelectItem value="press-1">Пресс П-400</SelectItem>
            <SelectItem value="press-2">Пресс П-630</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Сварочный цех</SelectLabel>
            <SelectItem value="weld-1">Робот R-1</SelectItem>
            <SelectItem value="weld-2" disabled>Робот R-2 (в ремонте)</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </Field>
    <Field>
      <FieldLabel for="ns-unit">Единица измерения (системный список)</FieldLabel>
      <NativeSelect id="ns-unit" v-model="unit">
        <NativeSelectOption value="pcs">шт.</NativeSelectOption>
        <NativeSelectOption value="kg">кг</NativeSelectOption>
      </NativeSelect>
    </Field>
  </FieldGroup>
</template>
