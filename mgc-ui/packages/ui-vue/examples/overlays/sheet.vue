<script setup lang="ts">
import { FilterIcon } from "@lucide/vue"
import { ref } from "vue"
import {
  Button,
  Field,
  FieldGroup,
  FieldLabel,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Switch,
} from "@mgc/ui-vue"

const done = ref(true)
</script>

<template>
  <Sheet>
    <SheetTrigger as-child>
      <Button variant="outline"><FilterIcon data-icon="inline-start" />Фильтры</Button>
    </SheetTrigger>
    <SheetContent>
      <SheetHeader>
        <SheetTitle>Фильтры</SheetTitle>
        <SheetDescription>Отбор заявок в списке</SheetDescription>
      </SheetHeader>
      <FieldGroup class="px-4">
        <Field orientation="horizontal">
          <Switch id="sh-done" v-model="done" />
          <FieldLabel for="sh-done">Показывать выполненные</FieldLabel>
        </Field>
      </FieldGroup>
      <SheetFooter>
        <SheetClose as-child><Button>Применить</Button></SheetClose>
      </SheetFooter>
    </SheetContent>
  </Sheet>
</template>
