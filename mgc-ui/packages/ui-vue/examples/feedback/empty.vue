<script setup lang="ts">
import { InboxIcon } from "@lucide/vue"
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@mgc/ui-vue"
</script>

<template>
  <Empty class="w-full border">
    <EmptyHeader>
      <EmptyMedia variant="icon"><InboxIcon /></EmptyMedia>
      <EmptyTitle>Заявок нет</EmptyTitle>
      <EmptyDescription>Новые заявки появятся здесь.</EmptyDescription>
    </EmptyHeader>
    <EmptyContent><Button>Создать заявку</Button></EmptyContent>
  </Empty>
</template>
