<script setup lang="ts">
import { ref } from "vue"
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@mgc/ui-vue"

const grid = ref(true)
const scale = ref("100")
</script>

<template>
  <Menubar>
    <MenubarMenu>
      <MenubarTrigger>Файл</MenubarTrigger>
      <MenubarContent>
        <MenubarGroup>
          <MenubarItem>Новый отчёт<MenubarShortcut>Ctrl+N</MenubarShortcut></MenubarItem>
          <MenubarSub>
            <MenubarSubTrigger>Экспорт</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>Excel</MenubarItem>
              <MenubarItem>PDF</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
        </MenubarGroup>
        <MenubarSeparator />
        <MenubarItem data-variant="destructive">Удалить</MenubarItem>
      </MenubarContent>
    </MenubarMenu>
    <MenubarMenu>
      <MenubarTrigger>Вид</MenubarTrigger>
      <MenubarContent>
        <MenubarCheckboxItem v-model="grid">Показывать сетку</MenubarCheckboxItem>
        <MenubarSeparator />
        <MenubarLabel>Масштаб</MenubarLabel>
        <MenubarRadioGroup v-model="scale">
          <MenubarRadioItem value="100">100%</MenubarRadioItem>
          <MenubarRadioItem value="150">150%</MenubarRadioItem>
        </MenubarRadioGroup>
      </MenubarContent>
    </MenubarMenu>
  </Menubar>
</template>
