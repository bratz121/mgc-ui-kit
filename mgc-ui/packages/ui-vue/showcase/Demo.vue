<script setup lang="ts">
/*
 * Содержимое витрины — общее для showcase/ и для проверки установки пакета (scripts/check-consumer.mjs):
 * там этот файл копируется в чистое приложение, а импорт "@mgc/ui-vue" указывает на установленный архив.
 */
import { MoonIcon, MoreHorizontalIcon, PencilIcon, PlusIcon, SunIcon, Trash2Icon } from "@lucide/vue"
import { h, ref } from "vue"
import type { ColumnDef } from "@tanstack/vue-table"

import {
  Badge,
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  DataTable,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Input,
  ModuleProvider,
  ModuleSwitcher,
  PlatformHeader,
  PlatformSidebar,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SidebarInset,
  SidebarProvider,
  StatusBadge,
  STATUS_LIST,
  selectColumn,
  sortableHeader,
  useModule,
  type PlatformModuleKey,
  type Status,
} from "@mgc/ui-vue"

const PAGES = [
  { id: "buttons", title: "Кнопки и бейджи", group: "Компоненты" },
  { id: "forms", title: "Формы", group: "Компоненты" },
  { id: "overlays", title: "Диалог и меню", group: "Компоненты" },
  { id: "table", title: "Таблица данных", group: "Компоненты" },
]
const active = ref("buttons")
const go = (id: string) => {
  active.value = id
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
}

const dark = ref(document.documentElement.classList.contains("dark"))
const toggleTheme = () => {
  dark.value = !dark.value
  document.documentElement.classList.toggle("dark", dark.value)
  try {
    localStorage.setItem("mgc-ui-vue-theme", dark.value ? "dark" : "light")
  } catch {
    /* хранилище недоступно */
  }
}

const name = ref("Пресс П-400")
const workshop = ref<string>()
const WORKSHOPS = [
  { value: "press", label: "Прессовый цех" },
  { value: "weld", label: "Сварочный цех" },
  { value: "paint", label: "Окрасочный цех" },
]

type Order = { id: string; title: string; workshop: string; status: Status; hours: number; date: string }
const STATUSES = STATUS_LIST.map((s) => s.key)
const orders: Order[] = Array.from({ length: 23 }, (_, i) => ({
  id: `ЗН-2026-${String(481 + i).padStart(5, "0")}`,
  title: ["Замена гидроцилиндра", "Течь масла", "Калибровка датчика", "ППР линии", "Сбой ЧПУ"][i % 5],
  workshop: WORKSHOPS[i % 3].label,
  status: STATUSES[i % STATUSES.length],
  hours: ((i * 7) % 19) + 0.5,
  date: `${String((i % 27) + 1).padStart(2, "0")}.11.2026`,
}))

const columns: ColumnDef<Order, unknown>[] = [
  selectColumn<Order>(),
  { accessorKey: "id", header: sortableHeader("Номер"), meta: { label: "Номер", mobile: "subtitle" }, cell: ({ getValue }) => h("span", { class: "font-mono text-xs" }, String(getValue())) },
  { accessorKey: "title", header: sortableHeader("Работа"), meta: { label: "Работа", mobile: "title" } },
  { accessorKey: "workshop", id: "workshop", header: "Цех", meta: { label: "Цех", hideBelow: "lg" } },
  {
    accessorKey: "status",
    id: "status",
    header: "Статус",
    meta: { label: "Статус", mobile: "badge" },
    cell: ({ getValue }) => h(StatusBadge, { status: getValue() as Status }),
  },
  {
    accessorKey: "hours",
    header: sortableHeader("Часы"),
    meta: { label: "Часы", align: "right" },
    cell: ({ getValue }) => (getValue() as number).toLocaleString("ru-RU"),
  },
  { accessorKey: "date", header: "Дата", meta: { label: "Дата" } },
]
const facets = [
  { columnId: "status", title: "Статус", options: STATUS_LIST.map((s) => ({ value: s.key, label: s.label })) },
  { columnId: "workshop", title: "Цех", options: WORKSHOPS.map((w) => ({ value: w.label, label: w.label })) },
]

const ModuleLauncher = {
  setup() {
    const { module, setModule } = useModule()
    return () =>
      h(ModuleSwitcher, {
        current: (module.value === "uiKit" ? "platform" : module.value) as PlatformModuleKey,
        onSelect: setModule,
      })
  },
}
</script>

<template>
  <ModuleProvider storage-key="mgc-ui-vue-module">
    <SidebarProvider>
      <PlatformSidebar
        location-name="Площадка Липецк"
        current-module="uiKit"
        :modules="[
          { key: 'andon', url: '#' },
          { key: 'maintenance', url: '#' },
          { key: 'plantReport', url: '#' },
          { key: 'qrci', url: '#' },
          { key: 'change', url: '#' },
          { key: 'audits', url: '#' },
          { key: 'uiKit' },
        ]"
        :pages="PAGES"
        :active-page-id="active"
        :user="{ login: 'p.zheludkov', sessionRemaining: '07:42:15' }"
        @navigate="go"
        @home="go('buttons')"
      />
      <SidebarInset>
        <PlatformHeader title="UI-кит MGC для Vue">
          <template #actions>
            <component :is="ModuleLauncher" />
            <Badge variant="outline" class="font-mono max-md:hidden">ui-vue</Badge>
            <Button variant="outline" size="icon-lg" @click="toggleTheme">
              <SunIcon v-if="dark" />
              <MoonIcon v-else />
              <span class="sr-only">{{ dark ? "Светлая тема" : "Тёмная тема" }}</span>
            </Button>
          </template>
        </PlatformHeader>

        <main class="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-8 md:px-8">
          <section id="buttons" class="flex scroll-mt-20 flex-col gap-4" aria-labelledby="h-buttons">
            <h2 id="h-buttons" class="text-xl font-medium">Кнопки и бейджи</h2>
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
          </section>

          <section id="forms" class="flex scroll-mt-20 flex-col gap-4" aria-labelledby="h-forms">
            <h2 id="h-forms" class="text-xl font-medium">Формы</h2>
            <Card class="max-w-md">
              <CardHeader>
                <CardTitle>Оборудование</CardTitle>
                <CardDescription>Карточка единицы оборудования</CardDescription>
                <CardAction><StatusBadge status="in_progress" /></CardAction>
              </CardHeader>
              <CardContent class="flex flex-col gap-4">
                <div class="flex flex-col gap-2">
                  <label for="eq-name" class="text-sm font-medium">Название</label>
                  <Input id="eq-name" v-model="name" placeholder="Например, пресс" />
                </div>
                <div class="flex flex-col gap-2">
                  <label id="eq-workshop-label" class="text-sm font-medium">Цех</label>
                  <Select v-model="workshop">
                    <SelectTrigger class="w-full" aria-labelledby="eq-workshop-label"><SelectValue placeholder="Выберите цех" /></SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem v-for="w in WORKSHOPS" :key="w.value" :value="w.value">{{ w.label }}</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
              <CardFooter class="justify-end gap-2">
                <Button variant="outline">Отмена</Button>
                <Button>Сохранить</Button>
              </CardFooter>
            </Card>
          </section>

          <section id="overlays" class="flex scroll-mt-20 flex-col gap-4" aria-labelledby="h-overlays">
            <h2 id="h-overlays" class="text-xl font-medium">Диалог и меню</h2>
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
                    <DialogClose as-child><Button>Закрыть заявку</Button></DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
              <DropdownMenu>
                <DropdownMenuTrigger as-child>
                  <Button variant="outline" size="icon"><MoreHorizontalIcon /><span class="sr-only">Действия</span></Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>Заявка</DropdownMenuLabel>
                    <DropdownMenuItem><PencilIcon />Изменить</DropdownMenuItem>
                    <DropdownMenuItem>Назначить исполнителя</DropdownMenuItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive"><Trash2Icon />Удалить</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </section>

          <section id="table" class="flex scroll-mt-20 flex-col gap-4" aria-labelledby="h-table">
            <h2 id="h-table" class="text-xl font-medium">Таблица данных</h2>
            <DataTable :columns="columns" :data="orders" :get-row-id="(o: Order) => o.id" :facets="facets" search-placeholder="Поиск по заявкам">
              <template #toolbar-actions><Button><PlusIcon data-icon="inline-start" /><span class="max-sm:sr-only">Новая заявка</span></Button></template>
              <template #bulk-actions="{ clear }"><Button variant="outline" size="sm" @click="clear">Закрыть выбранные</Button></template>
            </DataTable>
          </section>
        </main>
      </SidebarInset>
    </SidebarProvider>
  </ModuleProvider>
</template>
