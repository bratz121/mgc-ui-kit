<script setup lang="ts">
import { ref } from "vue"
import { ModuleLogin, type ModuleLoginValues } from "@mgc/ui-vue"

const error = ref<string>()
const entered = ref(false)
async function submit({ login, password }: ModuleLoginValues) {
  error.value = undefined
  await new Promise((resolve) => setTimeout(resolve, 700))
  if (login === "demo" && password === "demo") entered.value = true
  else error.value = "Неверное имя пользователя или пароль"
}
function guest() {
  error.value = "Гостевой доступ недоступен"
}
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <div class="relative h-[40rem] overflow-hidden rounded-xl border">
      <ModuleLogin module-key="change" class="absolute inset-0 min-h-0" :error="error" guest :on-submit="submit" @guest="guest">
        <template #support>
          <p class="text-sm text-muted-foreground">Служба поддержки платформы: support@example.ru · доб. 1234</p>
        </template>
      </ModuleLogin>
    </div>
    <p role="status" class="text-sm text-muted-foreground">{{ entered ? "Вход выполнен." : "Попробуйте: логин demo, пароль demo." }}</p>
  </div>
</template>
