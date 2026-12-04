<script setup lang="ts">
import { CheckIcon } from "@lucide/vue"
import { onBeforeUnmount, ref } from "vue"

import Button from "@/components/button/Button.vue"
import type { ButtonVariants } from "@/components/button/variants"
import { Spinner } from "@/components/display"

/*
 * AsyncButton — действие с ожиданием сервера (как в React-ките).
 * idle → loading (спиннер, блокировка, текст процесса) → success (галочка 1.5 с) → idle.
 * Ошибка — возврат в idle; сообщение показывает вызывающий код (toast.error).
 * Повторное нажатие во время загрузки невозможно — защита от двойной отправки.
 */
const props = withDefaults(
  defineProps<{
    action: () => Promise<unknown>
    loadingText?: string
    successText?: string
    variant?: ButtonVariants["variant"]
    size?: ButtonVariants["size"]
    disabled?: boolean
  }>(),
  { loadingText: "Сохранение…", successText: "Готово" }
)
const state = ref<"idle" | "loading" | "success">("idle")
let timer: number | undefined
onBeforeUnmount(() => window.clearTimeout(timer))

async function run() {
  if (state.value !== "idle") return
  state.value = "loading"
  try {
    await props.action()
    state.value = "success"
    timer = window.setTimeout(() => (state.value = "idle"), 1500)
  } catch {
    state.value = "idle"
  }
}
</script>

<template>
  <Button
    :variant="props.variant"
    :size="props.size"
    :disabled="props.disabled || state === 'loading'"
    :aria-busy="state === 'loading'"
    :data-state="state"
    @click="run"
  >
    <template v-if="state === 'loading'"><Spinner data-icon="inline-start" label="" aria-hidden="true" />{{ props.loadingText }}</template>
    <template v-else-if="state === 'success'"><CheckIcon data-icon="inline-start" />{{ props.successText }}</template>
    <slot v-else />
    <span class="sr-only" aria-live="polite">{{ state === "loading" ? props.loadingText : state === "success" ? props.successText : "" }}</span>
  </Button>
</template>
