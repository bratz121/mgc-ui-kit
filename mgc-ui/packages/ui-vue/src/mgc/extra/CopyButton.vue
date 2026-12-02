<script setup lang="ts">
import { CheckIcon, CopyIcon, TriangleAlertIcon } from "@lucide/vue"
import { onBeforeUnmount, ref } from "vue"

import Button from "@/components/button/Button.vue"
import type { ButtonVariants } from "@/components/button/variants"
import { copyText } from "./logic"

/*
 * Копирует номер заявки, код или ссылку. Работает и на HTTP, где navigator.clipboard недоступен.
 * Результат показывает значок и читает скринридер.
 */
defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<{
    text: string
    /** Что копируем: «Копировать номер заявки». */
    label?: string
    variant?: ButtonVariants["variant"]
    size?: ButtonVariants["size"]
  }>(),
  { label: "Копировать", variant: "ghost", size: "icon-sm" }
)
const state = ref<"idle" | "done" | "error">("idle")
let timer: ReturnType<typeof setTimeout> | undefined
async function copy(e: MouseEvent) {
  state.value = (await copyText(props.text, e.currentTarget as HTMLElement)) ? "done" : "error"
  clearTimeout(timer)
  timer = setTimeout(() => (state.value = "idle"), 2000)
}
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <span data-slot="copy-button" class="inline-flex">
    <Button :variant="props.variant" :size="props.size" :aria-label="props.label" v-bind="$attrs" @click="copy">
      <CheckIcon v-if="state === 'done'" />
      <TriangleAlertIcon v-else-if="state === 'error'" class="text-warning" />
      <CopyIcon v-else />
    </Button>
    <span role="status" class="sr-only">{{ state === "done" ? "Скопировано" : state === "error" ? "Не удалось скопировать" : "" }}</span>
  </span>
</template>
