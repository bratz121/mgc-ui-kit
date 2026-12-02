<script setup lang="ts">
import { ref } from "vue"
import {
  Button,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@mgc/ui-vue"

const REASONS = ["Нет заготовок", "Наладка", "Поломка", "Нет оператора"]
const open = ref(false)
const reason = ref("")
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <Drawer v-model:open="open" show-swipe-handle>
      <DrawerTrigger as-child><Button size="lg">Зафиксировать простой</Button></DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Причина простоя</DrawerTitle>
          <DrawerDescription>Линия сборки №2</DrawerDescription>
        </DrawerHeader>
        <div class="grid grid-cols-2 gap-2 p-4">
          <Button v-for="r in REASONS" :key="r" :variant="r === reason ? 'default' : 'outline'" class="h-14" @click="reason = r">{{ r }}</Button>
        </div>
        <DrawerFooter>
          <Button size="lg" class="h-12" :disabled="!reason" @click="open = false">Сохранить</Button>
          <DrawerClose as-child><Button variant="outline" size="lg" class="h-12">Отмена</Button></DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
    <span class="text-sm text-muted-foreground">Причина: {{ reason || "не выбрана" }}</span>
  </div>
</template>
