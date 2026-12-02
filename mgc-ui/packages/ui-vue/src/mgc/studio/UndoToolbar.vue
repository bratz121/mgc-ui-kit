<script setup lang="ts">
import { Redo2Icon, Undo2Icon } from "@lucide/vue"
import Button from "@/components/button/Button.vue"

const props = defineProps<{ canUndo: boolean; canRedo: boolean; status?: string }>()
const emit = defineEmits<{ undo: []; redo: [] }>()
</script>

<template>
  <div role="group" aria-label="История правок" class="flex min-w-0 flex-wrap items-center gap-2">
    <Button type="button" variant="outline" size="sm" :disabled="!props.canUndo" @click="emit('undo')"><Undo2Icon data-icon="inline-start" aria-hidden="true" />Отменить правку</Button>
    <Button type="button" variant="outline" size="sm" :disabled="!props.canRedo" @click="emit('redo')"><Redo2Icon data-icon="inline-start" aria-hidden="true" />Вернуть правку</Button>
    <span v-if="props.status" role="status" class="text-sm text-muted-foreground">{{ props.status }}</span>
  </div>
</template>
