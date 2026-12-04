<script setup lang="ts">
import { alertDialog } from "@kit/recipes/alert-dialog"
import { AlertDialogContent, AlertDialogOverlay, AlertDialogPortal } from "reka-ui"
import type { HTMLAttributes } from "vue"

import { cn } from "@/lib/utils"

/* Окно подтверждения (удаление, остановка линии). Закрывается только кнопками «Отмена» / действие. */
defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{ class?: HTMLAttributes["class"]; size?: "default" | "sm" }>(), { size: "default" })
</script>

<template>
  <AlertDialogPortal>
    <AlertDialogOverlay
      data-slot="alert-dialog-overlay"
      :class="alertDialog.overlay"
    />
    <AlertDialogContent
      v-bind="$attrs"
      data-slot="alert-dialog-content"
      :data-size="props.size"
      :class="
        cn(
          alertDialog.content,
          props.class
        )
      "
    >
      <slot />
    </AlertDialogContent>
  </AlertDialogPortal>
</template>
