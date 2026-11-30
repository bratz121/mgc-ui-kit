<script setup lang="ts">
import { DialogDescription, DialogRoot, DialogTitle } from "reka-ui"

import DialogContent from "@/components/dialog/DialogContent.vue"
import Command from "./Command.vue"

/* Палитра команд в диалоге (Ctrl+K). v-model:open. */
const props = withDefaults(defineProps<{ title?: string; description?: string; showCloseButton?: boolean }>(), {
  title: "Палитра команд",
  description: "Найдите команду или раздел",
  showCloseButton: false,
})
const open = defineModel<boolean>("open")
</script>

<template>
  <DialogRoot v-model:open="open">
    <DialogContent class="top-1/3 translate-y-0 overflow-hidden rounded-xl! p-0" :show-close-button="props.showCloseButton">
      <div class="sr-only">
        <DialogTitle>{{ props.title }}</DialogTitle>
        <DialogDescription>{{ props.description }}</DialogDescription>
      </div>
      <Command>
        <slot />
      </Command>
    </DialogContent>
  </DialogRoot>
</template>
