<script setup lang="ts">
import { confirmPopover } from "@kit/recipes/confirm-popover"
import { layout } from "@kit/recipes/layout"
import { Loader2Icon, TriangleAlertIcon } from "@lucide/vue"
import { ref, useId } from "vue"

import Button from "@/components/button/Button.vue"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/popover"

/*
 * Подтверждение у кнопки — как ConfirmPopover в React-ките: вопрос рядом с действием, без модального окна.
 * Кнопка-триггер — в слоте по умолчанию. Фокус при открытии — на «Отмена». confirm может вернуть промис — кнопка ждёт.
 */
const props = withDefaults(
  defineProps<{
    title: string
    description?: string
    confirmLabel?: string
    cancelLabel?: string
    destructive?: boolean
    side?: "top" | "bottom" | "left" | "right"
    /** Действие; пока промис идёт, кнопка показывает загрузку, окно закрывается после успеха. */
    onConfirm: () => void | Promise<void>
  }>(),
  { description: undefined, confirmLabel: "Да", cancelLabel: "Отмена", side: "top" }
)

const open = ref(false)
const pending = ref(false)
const cancelRef = ref<InstanceType<typeof Button> | null>(null)
const id = useId()

function onOpenChange(next: boolean) {
  if (!pending.value) open.value = next
}
function focusCancel(event: Event) {
  event.preventDefault()
  const el = (cancelRef.value as unknown as { $el?: HTMLElement } | null)?.$el
  el?.focus()
}
async function confirm() {
  pending.value = true
  try {
    await props.onConfirm()
    open.value = false
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <Popover :open="open" @update:open="onOpenChange">
    <PopoverTrigger as-child><slot /></PopoverTrigger>
    <PopoverContent :side="props.side" class="w-80" data-slot="confirm-popover" :aria-labelledby="`${id}-title`" @open-auto-focus="focusCancel">
      <div class="flex gap-2.5">
        <TriangleAlertIcon aria-hidden="true" :class="confirmPopover.icon" />
        <div :class="layout.stackTight">
          <p :id="`${id}-title`" class="font-medium text-pretty">{{ props.title }}</p>
          <p v-if="props.description" class="text-pretty text-muted-foreground">{{ props.description }}</p>
        </div>
      </div>
      <div class="flex justify-end gap-2">
        <Button ref="cancelRef" size="sm" variant="outline" :disabled="pending" @click="open = false">{{ props.cancelLabel }}</Button>
        <Button size="sm" :variant="props.destructive ? 'destructive' : 'default'" :disabled="pending" @click="confirm">
          <Loader2Icon v-if="pending" aria-hidden="true" class="animate-spin" />
          {{ props.confirmLabel }}
        </Button>
      </div>
    </PopoverContent>
  </Popover>
</template>
