<script setup lang="ts">
import { BoldIcon, ItalicIcon, PencilIcon, PlusIcon, SaveIcon, Trash2Icon, UnderlineIcon } from "@lucide/vue"
import { ref } from "vue"

import {
  AsyncButton,
  Badge,
  Button,
  ButtonGroup,
  HoldButton,
  Kbd,
  KbdGroup,
  Spinner,
  StatusBadge,
  STATUS_LIST,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
  toast,
} from "@mgc/ui-vue"
import Section from "./Section.vue"

const bold = ref(false)
const view = ref("week")
const format = ref<string[]>(["bold"])
const save = () => new Promise((r) => setTimeout(r, 900))
</script>

<template>
  <Section id="buttons" title="Кнопки" description="Основная — графитовая. Красный — только бренд и критичные действия.">
    <div class="flex flex-wrap items-center gap-2">
      <Button><PlusIcon data-icon="inline-start" />Создать заявку</Button>
      <Button variant="outline">Отмена</Button>
      <Button variant="secondary">Черновик</Button>
      <Button variant="ghost">Подробнее</Button>
      <Button variant="destructive"><Trash2Icon data-icon="inline-start" />Удалить</Button>
      <Button variant="link">Ссылка</Button>
      <Button disabled>Недоступно</Button>
      <Button size="icon" variant="outline"><PencilIcon /><span class="sr-only">Изменить</span></Button>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <Button size="xs">Очень маленькая</Button>
      <Button size="sm">Маленькая</Button>
      <Button>Обычная</Button>
      <Button size="lg">Большая</Button>
    </div>
  </Section>

  <Section id="behaviour" title="Кнопки с поведением" description="AsyncButton — ожидание сервера, HoldButton — подтверждение удержанием.">
    <div class="flex flex-wrap items-center gap-2">
      <AsyncButton :action="save"><SaveIcon data-icon="inline-start" />Сохранить</AsyncButton>
      <HoldButton @confirm="toast.error('Линия остановлена')">Остановить линию</HoldButton>
      <Button variant="outline" disabled><Spinner />Загрузка</Button>
    </div>
  </Section>

  <Section id="groups" title="Группы и переключатели">
    <div class="flex flex-wrap items-center gap-4">
      <ButtonGroup>
        <Button variant="outline">День</Button>
        <Button variant="outline">Неделя</Button>
        <Button variant="outline">Месяц</Button>
      </ButtonGroup>
      <ToggleGroup v-model="view" type="single" variant="outline" :spacing="0" aria-label="Период">
        <ToggleGroupItem value="day">День</ToggleGroupItem>
        <ToggleGroupItem value="week">Неделя</ToggleGroupItem>
        <ToggleGroupItem value="month">Месяц</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup v-model="format" type="multiple" aria-label="Начертание">
        <ToggleGroupItem value="bold" aria-label="Жирный"><BoldIcon /></ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="Курсив"><ItalicIcon /></ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label="Подчёркнутый"><UnderlineIcon /></ToggleGroupItem>
      </ToggleGroup>
      <Toggle v-model="bold" variant="outline" aria-label="Только мои"><BoldIcon />Только мои</Toggle>
      <KbdGroup><Kbd>Ctrl</Kbd><Kbd>K</Kbd></KbdGroup>
    </div>
  </Section>

  <Section id="badges" title="Бейджи и статусы" description="Статус — всегда точка и текст, цвет не единственный носитель смысла.">
    <div class="flex flex-wrap items-center gap-2">
      <Badge>Основной</Badge>
      <Badge variant="secondary">Вторичный</Badge>
      <Badge variant="outline">Рамка</Badge>
      <Badge variant="success">Норма</Badge>
      <Badge variant="warning">Внимание</Badge>
      <Badge variant="info">Инфо</Badge>
      <Badge variant="destructive">Авария</Badge>
      <Badge variant="brand">MGC</Badge>
      <Badge variant="module">Модуль</Badge>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <StatusBadge v-for="s in STATUS_LIST" :key="s.key" :status="s.key" />
    </div>
  </Section>
</template>
