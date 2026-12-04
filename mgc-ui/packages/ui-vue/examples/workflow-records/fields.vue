<script setup lang="ts">
import { ref } from "vue"
import { CharacterCountField, ChoiceCardGroup, PasswordInput, Rating } from "@mgc/ui-vue"

const password = ref("")
const note = ref("")
const priority = ref<string | null>("normal")
const rating = ref(0)
const options = [{ id: "normal", label: "Плановый", description: "Внести в план смены" }, { id: "urgent", label: "Срочный", description: "Нужна быстрая проверка" }]
</script>

<template>
  <div class="grid w-full min-w-0 items-start gap-4 lg:grid-cols-2">
    <div class="grid min-w-0 gap-3">
      <PasswordInput v-model="password" label="Пароль для демо" autocomplete="new-password" />
      <CharacterCountField v-model="note" label="Комментарий" :max-length="70" />
    </div>
    <div class="grid min-w-0 gap-3">
      <ChoiceCardGroup v-model="priority" :options="options" label="Приоритет заявки" />
      <Rating v-model="rating" label="Оценка осмотра" />
    </div>
  </div>
</template>
