<script setup lang="ts">
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@mgc/ui-vue"
</script>

<template>
  <Accordion type="single" collapsible default-value="create" class="w-full max-w-xl">
    <AccordionItem value="create">
      <AccordionTrigger>Как создать заявку?</AccordionTrigger>
      <AccordionContent>Нажмите «Создать заявку», выберите оборудование и опишите неисправность.</AccordionContent>
    </AccordionItem>
    <AccordionItem value="notify">
      <AccordionTrigger>Кто получает уведомления?</AccordionTrigger>
      <AccordionContent>Мастер участка и назначенный исполнитель.</AccordionContent>
    </AccordionItem>
  </Accordion>
</template>
