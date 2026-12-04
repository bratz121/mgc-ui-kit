<script setup lang="ts">
import { ref } from "vue"
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Field,
  FieldLabel,
  Input,
} from "@mgc/ui-vue"

const open = ref(false)
const reason = ref("")
</script>

<template>
  <Dialog v-model:open="open">
    <DialogTrigger as-child><Button variant="outline">Закрыть заявку</Button></DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Закрыть заявку?</DialogTitle>
        <DialogDescription>Заявка ЗН-2026-00481 перейдёт в статус «Выполнена».</DialogDescription>
      </DialogHeader>
      <Field>
        <FieldLabel for="dlg-reason">Что сделано</FieldLabel>
        <Input id="dlg-reason" v-model="reason" />
      </Field>
      <DialogFooter>
        <DialogClose as-child><Button variant="outline">Отмена</Button></DialogClose>
        <Button :disabled="!reason" @click="open = false">Закрыть заявку</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
