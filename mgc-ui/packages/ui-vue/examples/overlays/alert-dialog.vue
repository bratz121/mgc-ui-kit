<script setup lang="ts">
import { Trash2Icon, TriangleAlertIcon } from "@lucide/vue"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
  toast,
} from "@mgc/ui-vue"

const remove = () => toast.error("Партия удалена")
</script>

<template>
  <AlertDialog>
    <AlertDialogTrigger as-child>
      <Button variant="destructive"><Trash2Icon data-icon="inline-start" />Удалить партию</Button>
    </AlertDialogTrigger>
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogMedia class="bg-destructive-soft text-destructive"><TriangleAlertIcon /></AlertDialogMedia>
        <AlertDialogTitle>Удалить партию П-2026-118?</AlertDialogTitle>
        <AlertDialogDescription>Партия и 42 связанные записи будут удалены. Действие нельзя отменить.</AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>Отмена</AlertDialogCancel>
        <AlertDialogAction variant="destructive" @click="remove">Удалить</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>
