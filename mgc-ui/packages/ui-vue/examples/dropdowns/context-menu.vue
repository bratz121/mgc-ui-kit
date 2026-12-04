<script setup lang="ts">
import { ref } from "vue"
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@mgc/ui-vue"

const watching = ref(true)
const priority = ref("normal")
</script>

<template>
  <ContextMenu>
    <ContextMenuTrigger class="flex h-28 w-full items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground">
      Правый клик по строке
    </ContextMenuTrigger>
    <ContextMenuContent>
      <ContextMenuItem>Открыть</ContextMenuItem>
      <ContextMenuCheckboxItem v-model="watching">Следить</ContextMenuCheckboxItem>
      <ContextMenuSub>
        <ContextMenuSubTrigger>Приоритет</ContextMenuSubTrigger>
        <ContextMenuSubContent>
          <ContextMenuRadioGroup v-model="priority">
            <ContextMenuRadioItem value="normal">Обычный</ContextMenuRadioItem>
            <ContextMenuRadioItem value="high">Высокий</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuSubContent>
      </ContextMenuSub>
      <ContextMenuSeparator />
      <ContextMenuItem data-variant="destructive">Удалить</ContextMenuItem>
    </ContextMenuContent>
  </ContextMenu>
</template>
