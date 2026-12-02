<script setup lang="ts">
import { ref } from "vue"
import { Button, Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from "@mgc/ui-vue"

const open = ref(false)
const last = ref("—")
function run(name: string) {
  last.value = name
  open.value = false
}
</script>

<template>
  <div class="flex w-full flex-col gap-4">
    <Command class="max-w-sm rounded-lg border">
      <CommandInput placeholder="Раздел или действие" />
      <CommandList>
        <CommandEmpty>Ничего не найдено</CommandEmpty>
        <CommandGroup heading="Разделы">
          <CommandItem value="Заявки" @select="last = 'Заявки'">Заявки</CommandItem>
          <CommandItem value="Оборудование" @select="last = 'Оборудование'">Оборудование</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Действия">
          <CommandItem value="Создать заявку" @select="last = 'Создать заявку'">Создать заявку</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
    <div class="flex items-center gap-4">
      <Button variant="outline" @click="open = true">Открыть в окне</Button>
      <span class="text-sm text-muted-foreground">Выбрано: {{ last }}</span>
    </div>
    <CommandDialog v-model:open="open" title="Поиск" description="Разделы и действия">
      <CommandInput placeholder="Что найти" />
      <CommandList>
        <CommandEmpty>Ничего не найдено</CommandEmpty>
        <CommandGroup heading="Разделы">
          <CommandItem value="Отчёты" @select="run('Отчёты')">Отчёты</CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  </div>
</template>
