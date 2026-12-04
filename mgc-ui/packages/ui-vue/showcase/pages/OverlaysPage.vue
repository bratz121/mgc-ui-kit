<script setup lang="ts">
import { CopyIcon, FilterIcon, InfoIcon, MoreHorizontalIcon, PencilIcon, Trash2Icon, TriangleAlertIcon } from "@lucide/vue"
import { ref } from "vue"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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
  Field,
  FieldGroup,
  FieldLabel,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  Input,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  StatusBadge,
  Switch,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  toast,
} from "@mgc/ui-vue"
import Section from "./Section.vue"

const showDone = ref(true)
const filterOn = ref(false)
const selected = ref<string[]>(["new"])
const toggle = (v: string) => (selected.value = selected.value.includes(v) ? selected.value.filter((x) => x !== v) : [...selected.value, v])
</script>

<template>
  <Section id="dialogs" title="Диалоги" description="Dialog — форма или просмотр; AlertDialog — подтверждение опасного действия; Sheet — выезжающая панель.">
    <div class="flex flex-wrap items-center gap-2">
      <Dialog>
        <DialogTrigger as-child><Button variant="outline">Открыть диалог</Button></DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Закрыть заявку?</DialogTitle>
            <DialogDescription>Заявка ЗН-2026-00481 перейдёт в статус «Выполнена».</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose as-child><Button variant="outline">Отмена</Button></DialogClose>
            <DialogClose as-child><Button @click="toast.success('Заявка закрыта')">Закрыть заявку</Button></DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog>
        <AlertDialogTrigger as-child><Button variant="destructive"><Trash2Icon data-icon="inline-start" />Удалить партию</Button></AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogMedia class="bg-destructive-soft text-destructive"><TriangleAlertIcon /></AlertDialogMedia>
            <AlertDialogTitle>Удалить партию П-2026-118?</AlertDialogTitle>
            <AlertDialogDescription>Партия и 42 связанные записи будут удалены. Действие нельзя отменить.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Отмена</AlertDialogCancel>
            <AlertDialogAction variant="destructive" @click="toast.error('Партия удалена')">Удалить</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Sheet>
        <SheetTrigger as-child><Button variant="outline"><FilterIcon data-icon="inline-start" />Фильтры</Button></SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Фильтры</SheetTitle>
            <SheetDescription>Отбор заявок в списке</SheetDescription>
          </SheetHeader>
          <FieldGroup class="px-4">
            <Field>
              <FieldLabel for="sh-number">Номер заявки</FieldLabel>
              <Input id="sh-number" placeholder="ЗН-2026-…" />
            </Field>
            <Field orientation="horizontal">
              <Switch id="sh-done" v-model="showDone" />
              <FieldLabel for="sh-done">Показывать выполненные</FieldLabel>
            </Field>
          </FieldGroup>
          <SheetFooter><Button>Применить</Button></SheetFooter>
        </SheetContent>
      </Sheet>

      <Button variant="outline" @click="toast('Изменения сохранены', { description: 'Заявка ЗН-2026-00481' })">Показать уведомление</Button>
      <Button variant="outline" @click="toast.warning('Срок выполнения истекает завтра')">Предупреждение</Button>
    </div>
  </Section>

  <Section id="menus" title="Меню" description="Ширина меню — по содержимому, не уже кнопки. Контекстное меню — правый клик по области.">
    <div class="flex flex-wrap items-center gap-4">
      <DropdownMenu>
        <DropdownMenuTrigger as-child>
          <Button variant="outline" size="icon"><MoreHorizontalIcon /><span class="sr-only">Действия</span></Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuGroup>
            <DropdownMenuLabel>Заявка</DropdownMenuLabel>
            <DropdownMenuItem><PencilIcon />Изменить<DropdownMenuShortcut>Ctrl+E</DropdownMenuShortcut></DropdownMenuItem>
            <DropdownMenuItem><CopyIcon />Дублировать</DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Назначить исполнителя</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>Иванов И. И.</DropdownMenuItem>
                <DropdownMenuItem>Петров П. П.</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuCheckboxItem v-model="filterOn">Следить за изменениями</DropdownMenuCheckboxItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive"><Trash2Icon />Удалить</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <ContextMenu>
        <ContextMenuTrigger class="flex h-24 w-64 items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground">
          Правый клик — меню строки
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuLabel>Строка таблицы</ContextMenuLabel>
          <ContextMenuItem>Открыть<ContextMenuShortcut>Enter</ContextMenuShortcut></ContextMenuItem>
          <ContextMenuItem>Копировать номер</ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem data-variant="destructive">Удалить</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    </div>
  </Section>

  <Section id="popovers" title="Подсказки и поповеры">
    <div class="flex flex-wrap items-center gap-2">
      <Tooltip>
        <TooltipTrigger as-child><Button variant="outline" size="icon"><InfoIcon /><span class="sr-only">Справка</span></Button></TooltipTrigger>
        <TooltipContent>Наведите — короткая подсказка</TooltipContent>
      </Tooltip>
      <Popover>
        <PopoverTrigger as-child><Button variant="outline">Поповер</Button></PopoverTrigger>
        <PopoverContent>
          <PopoverHeader>
            <PopoverTitle>Смена 2</PopoverTitle>
            <PopoverDescription>08:00–20:00, мастер — Сидорова А. В.</PopoverDescription>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
      <HoverCard>
        <HoverCardTrigger href="#" class="text-sm font-medium underline underline-offset-4">ЗН-2026-00481</HoverCardTrigger>
        <HoverCardContent>
          <div class="flex flex-col gap-1">
            <div class="flex items-center justify-between gap-2"><span class="font-medium">Течь масла</span><StatusBadge status="in_progress" /></div>
            <span class="text-muted-foreground">Пресс П-400 · Прессовый цех</span>
          </div>
        </HoverCardContent>
      </HoverCard>
    </div>
  </Section>

  <Section id="command" title="Список с поиском (Command)" description="То же лежит в основе поиска по витрине — Ctrl+K.">
    <Command class="max-w-sm rounded-lg border">
      <CommandInput placeholder="Статус или действие…" />
      <CommandList>
        <CommandEmpty>Ничего не найдено</CommandEmpty>
        <CommandGroup heading="Статусы">
          <CommandItem v-for="s in ['new', 'in_progress', 'done']" :key="s" :value="{ new: 'Новая', in_progress: 'В работе', done: 'Выполнена' }[s]!" :checked="selected.includes(s)" @select="toggle(s)">
            {{ { new: "Новая", in_progress: "В работе", done: "Выполнена" }[s] }}
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Действия">
          <CommandItem value="Сбросить фильтр" @select="selected = []">Сбросить фильтр</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  </Section>
</template>
