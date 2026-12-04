<script setup lang="ts">
import { PencilIcon, PlusIcon, Trash2Icon } from "@lucide/vue"
import { Button } from "@mgc/ui-vue"
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex flex-wrap items-center gap-2">
      <Button><PlusIcon data-icon="inline-start" />Создать заявку</Button>
      <Button variant="outline">Отмена</Button>
      <Button variant="secondary">Черновик</Button>
      <Button variant="ghost">Подробнее</Button>
      <Button variant="destructive"><Trash2Icon data-icon="inline-start" />Удалить</Button>
      <Button as="a" href="#buttons" variant="link">Ссылка</Button>
      <Button disabled>Недоступно</Button>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <Button size="xs">Очень маленькая</Button>
      <Button size="sm">Маленькая</Button>
      <Button>Обычная</Button>
      <Button size="lg">Большая</Button>
      <Button size="icon" variant="outline"><PencilIcon /><span class="sr-only">Изменить</span></Button>
    </div>
  </div>
</template>
