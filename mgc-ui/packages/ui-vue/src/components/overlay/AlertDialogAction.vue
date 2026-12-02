<script setup lang="ts">
import { AlertDialogAction } from "reka-ui"
import type { HTMLAttributes } from "vue"

import Button from "@/components/button/Button.vue"
import type { ButtonVariants } from "@/components/button/variants"

/*
 * Кнопка действия в окне подтверждения: закрывает окно.
 * Нужно подождать ответа сервера — @click.prevent: окно останется открытым, закройте его через v-model:open.
 */
defineOptions({ inheritAttrs: false })
const props = defineProps<{ variant?: ButtonVariants["variant"]; size?: ButtonVariants["size"]; class?: HTMLAttributes["class"] }>()
</script>

<template>
  <AlertDialogAction as-child>
    <Button v-bind="$attrs" data-slot="alert-dialog-action" :variant="props.variant" :size="props.size" :class="props.class"><slot /></Button>
  </AlertDialogAction>
</template>
