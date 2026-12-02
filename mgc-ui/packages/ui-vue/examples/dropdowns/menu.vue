<script setup lang="ts">
import { CopyIcon, MoreHorizontalIcon, PencilIcon, Trash2Icon } from "@lucide/vue"
import { ref } from "vue"
import {
  Button,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@mgc/ui-vue"

const watching = ref(false)
const last = ref("—")
</script>

<template>
  <div class="flex items-center gap-4">
    <DropdownMenu>
      <DropdownMenuTrigger as-child>
        <Button variant="outline" size="icon"><MoreHorizontalIcon /><span class="sr-only">Действия с заявкой</span></Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Заявка</DropdownMenuLabel>
          <DropdownMenuItem @select="last = 'Изменить'"><PencilIcon />Изменить<DropdownMenuShortcut>Ctrl+E</DropdownMenuShortcut></DropdownMenuItem>
          <DropdownMenuItem @select="last = 'Дублировать'"><CopyIcon />Дублировать</DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>Назначить</DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem @select="last = 'Иванов'">Иванов И. И.</DropdownMenuItem>
              <DropdownMenuItem @select="last = 'Петров'">Петров П. П.</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuCheckboxItem v-model="watching">Следить за изменениями</DropdownMenuCheckboxItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" @select="last = 'Удалить'"><Trash2Icon />Удалить</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
    <span class="text-sm text-muted-foreground">Выбрано: {{ last }}</span>
  </div>
</template>
