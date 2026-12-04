<script setup lang="ts">
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@mgc/ui-vue"
</script>

<template>
  <div class="h-64 w-full overflow-hidden rounded-lg border">
    <ResizablePanelGroup orientation="horizontal">
      <ResizablePanel :default-size="35" :min-size="20"><div class="p-4 text-sm">Список заявок</div></ResizablePanel>
      <ResizableHandle with-handle />
      <ResizablePanel :default-size="65" :min-size="30"><div class="p-4 text-sm">Карточка заявки</div></ResizablePanel>
    </ResizablePanelGroup>
  </div>
</template>
