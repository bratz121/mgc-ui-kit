<script setup lang="ts">
import { BoldIcon, ChevronDownIcon, ItalicIcon } from "@lucide/vue"
import { ref } from "vue"
import {
  Button,
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Kbd,
  KbdGroup,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
} from "@mgc/ui-vue"

const period = ref("week")
const format = ref(["bold"])
const mine = ref(false)
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <ButtonGroup>
      <Button variant="outline">Сохранить</Button>
      <ButtonGroupSeparator />
      <DropdownMenu>
        <DropdownMenuTrigger as-child>
          <Button variant="outline" size="icon"><ChevronDownIcon /><span class="sr-only">Ещё способы сохранить</span></Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>Сохранить и закрыть</DropdownMenuItem>
          <DropdownMenuItem>Сохранить как черновик</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
    <ButtonGroup>
      <ButtonGroupText>Смена</ButtonGroupText>
      <Button variant="outline">1</Button>
      <Button variant="outline">2</Button>
    </ButtonGroup>
    <ToggleGroup v-model="period" type="single" variant="outline" :spacing="0" aria-label="Период">
      <ToggleGroupItem value="day">День</ToggleGroupItem>
      <ToggleGroupItem value="week">Неделя</ToggleGroupItem>
      <ToggleGroupItem value="month">Месяц</ToggleGroupItem>
    </ToggleGroup>
    <ToggleGroup v-model="format" type="multiple" aria-label="Начертание">
      <ToggleGroupItem value="bold" aria-label="Жирный"><BoldIcon /></ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Курсив"><ItalicIcon /></ToggleGroupItem>
    </ToggleGroup>
    <Toggle v-model="mine" variant="outline">Только мои</Toggle>
    <KbdGroup><Kbd>Ctrl</Kbd><Kbd>K</Kbd></KbdGroup>
  </div>
</template>
