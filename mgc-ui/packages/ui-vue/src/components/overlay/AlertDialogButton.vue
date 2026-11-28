<script setup lang="ts">
import { AlertDialogAction, AlertDialogCancel } from "reka-ui"
import type { HTMLAttributes } from "vue"

import Button from "@/components/button/Button.vue"
import type { ButtonVariants } from "@/components/button/variants"

/* Кнопка окна подтверждения: cancel — «Отмена» (outline), иначе — действие. */
const props = defineProps<{ cancel?: boolean; variant?: ButtonVariants["variant"]; size?: ButtonVariants["size"]; class?: HTMLAttributes["class"] }>()
</script>

<template>
  <AlertDialogCancel v-if="props.cancel" as-child>
    <Button data-slot="alert-dialog-cancel" :variant="props.variant ?? 'outline'" :size="props.size" :class="props.class"><slot /></Button>
  </AlertDialogCancel>
  <AlertDialogAction v-else as-child>
    <Button data-slot="alert-dialog-action" :variant="props.variant" :size="props.size" :class="props.class"><slot /></Button>
  </AlertDialogAction>
</template>
