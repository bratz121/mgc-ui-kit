<script setup lang="ts">
import { AlertDialogCancel } from "reka-ui"
import type { HTMLAttributes } from "vue"

import Button from "@/components/button/Button.vue"
import type { ButtonVariants } from "@/components/button/variants"

/* «Отмена» в окне подтверждения. Фокус при открытии — на ней. */
defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ variant?: ButtonVariants["variant"]; size?: ButtonVariants["size"]; class?: HTMLAttributes["class"] }>(), {
  variant: "outline",
  size: "default",
})
</script>

<template>
  <AlertDialogCancel as-child>
    <Button v-bind="$attrs" data-slot="alert-dialog-cancel" :variant="props.variant" :size="props.size" :class="props.class"><slot /></Button>
  </AlertDialogCancel>
</template>
