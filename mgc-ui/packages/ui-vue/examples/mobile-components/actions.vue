<script setup lang="ts">
import { PlusIcon } from "@lucide/vue"
import { ActionBar, Button, Fab } from "@mgc/ui-vue"
</script>

<template>
  <div class="grid w-full gap-6 md:grid-cols-2">
    <div class="flex h-40 flex-col overflow-hidden rounded-xl border">
      <div class="flex-1" />
      <ActionBar>
        <Button variant="outline" size="lg">Назначить</Button>
        <Button size="lg">Взять в работу</Button>
      </ActionBar>
    </div>
    <div class="relative h-40 overflow-hidden rounded-xl border">
      <Fab :icon="PlusIcon" label="Новая заявка" extended class="bottom-4" />
    </div>
  </div>
</template>
