<script setup lang="ts">
import { ref } from "vue"
import { Numpad } from "@mgc/ui-vue"

const pin = ref("")
const entered = ref(false)
const add = (d: string) => (pin.value = (pin.value + d).slice(0, 4))
</script>

<template>
  <div class="mx-auto flex w-full max-w-xs flex-col gap-4">
    <p role="status" class="text-center text-sm text-muted-foreground">
      {{ entered ? "Вход выполнен" : `Введено цифр: ${pin.length} из 4` }}
    </p>
    <Numpad submit-label="Войти" @digit="add" @backspace="pin = pin.slice(0, -1)" @submit="entered = pin.length === 4" />
  </div>
</template>
