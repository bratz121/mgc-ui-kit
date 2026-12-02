<script setup lang="ts">
import { AtSignIcon, CopyIcon, SearchIcon } from "@lucide/vue"
import { ref } from "vue"
import {
  Field,
  FieldGroup,
  FieldLabel,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
  toast,
} from "@mgc/ui-vue"

const search = ref("")
const mail = ref("ivanov")
const reply = ref("")
const copy = () => toast.success("Адрес скопирован")
</script>

<template>
  <FieldGroup class="w-full max-w-xl">
    <Field>
      <FieldLabel for="ig-search">Поиск</FieldLabel>
      <InputGroup>
        <InputGroupAddon><SearchIcon /></InputGroupAddon>
        <InputGroupInput id="ig-search" v-model="search" placeholder="Номер заявки" />
      </InputGroup>
    </Field>
    <Field>
      <FieldLabel for="ig-mail">Почта</FieldLabel>
      <InputGroup>
        <InputGroupAddon><AtSignIcon /></InputGroupAddon>
        <InputGroupInput id="ig-mail" v-model="mail" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>@mgc-group.ru</InputGroupText>
          <InputGroupButton size="icon-xs" @click="copy"><CopyIcon /><span class="sr-only">Скопировать</span></InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </Field>
    <Field>
      <FieldLabel for="ig-reply">Ответ мастеру</FieldLabel>
      <InputGroup>
        <InputGroupTextarea id="ig-reply" v-model="reply" placeholder="Что сделано" />
        <InputGroupAddon align="block-end"><InputGroupText>{{ reply.length }} из 500</InputGroupText></InputGroupAddon>
      </InputGroup>
    </Field>
  </FieldGroup>
</template>
