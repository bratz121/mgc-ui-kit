<script setup lang="ts">
import { CircleCheckIcon, ClockIcon, FactoryIcon, InboxIcon, TriangleAlertIcon, WrenchIcon } from "@lucide/vue"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  AlertDescription,
  AlertTitle,
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  ExpandableText,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  Progress,
  ScrollArea,
  ShowMoreList,
  Skeleton,
  StatCard,
  StatusBadge,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@mgc/ui-vue"
import Section from "./Section.vue"

const EVENTS = Array.from({ length: 12 }, (_, i) => ({ time: `${String(8 + i).padStart(2, "0")}:15`, text: ["Пуск линии", "Остановка: смена оснастки", "Брак: царапина", "Пуск линии"][i % 4] }))
</script>

<template>
  <Section id="kpi" title="KPI-карточки (StatCard)">
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard label="Выпуск за смену" :value="1284" unit="шт." :delta="4.2" tone="steel" />
      <StatCard label="Простои" :value="47" unit="мин" :delta="12" :higher-is-better="false" tone="rose">
        <template #icon><ClockIcon class="size-4" /></template>
      </StatCard>
      <StatCard label="OEE" value="78,4" unit="%" :delta="-1.3" tone="olive" />
      <StatCard label="Открытые заявки" :value="23" tone="brand">
        <template #icon><WrenchIcon class="size-4" /></template>
      </StatCard>
    </div>
  </Section>

  <Section id="cards" title="Карточки, прогресс и аватары">
    <div class="grid gap-4 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Пресс П-400</CardTitle>
          <CardDescription>Прессовый цех · инв. ПР-0042</CardDescription>
          <CardAction><StatusBadge status="in_progress" /></CardAction>
        </CardHeader>
        <CardContent class="flex flex-col gap-4">
          <Progress :value="64" label="Выполнение ППР" show-value />
          <div class="flex items-center justify-between gap-2">
            <span class="text-sm text-muted-foreground">Исполнители</span>
            <AvatarGroup>
              <Avatar><AvatarFallback>ИИ</AvatarFallback></Avatar>
              <Avatar><AvatarFallback>ПП</AvatarFallback></Avatar>
              <Avatar><AvatarFallback>СА</AvatarFallback></Avatar>
              <AvatarGroupCount>+2</AvatarGroupCount>
            </AvatarGroup>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Загрузка</CardTitle><CardDescription>Скелетон, пока данные не пришли</CardDescription></CardHeader>
        <CardContent class="flex flex-col gap-2">
          <Skeleton class="h-4 w-3/4" />
          <Skeleton class="h-4 w-1/2" />
          <Skeleton class="h-4 w-2/3" />
        </CardContent>
      </Card>
    </div>
  </Section>

  <Section id="alerts" title="Сообщения (Alert)">
    <div class="grid gap-3 md:grid-cols-2">
      <Alert variant="success"><CircleCheckIcon /><AlertTitle>План выполнен</AlertTitle><AlertDescription>Смена 2 выпустила 1 284 детали.</AlertDescription></Alert>
      <Alert variant="warning"><TriangleAlertIcon /><AlertTitle>Срок ППР истекает</AlertTitle><AlertDescription>Пресс П-400 — до 30.11.2026.</AlertDescription></Alert>
      <Alert variant="info"><ClockIcon /><AlertTitle>Плановая остановка</AlertTitle><AlertDescription>Линия 3 — 01.12.2026, 08:00–12:00.</AlertDescription></Alert>
      <Alert variant="critical"><TriangleAlertIcon /><AlertTitle>Аварийная остановка</AlertTitle><AlertDescription>Линия 1 стоит 14 минут.</AlertDescription></Alert>
    </div>
  </Section>

  <Section id="lists" title="Списки и вкладки">
    <div class="grid gap-6 md:grid-cols-2">
      <ItemGroup>
        <Item variant="outline" role="listitem">
          <ItemMedia variant="icon"><FactoryIcon /></ItemMedia>
          <ItemContent>
            <ItemTitle>Линия окраски №2</ItemTitle>
            <ItemDescription>Работает · OEE 82 %</ItemDescription>
          </ItemContent>
          <ItemActions><Button size="sm" variant="outline">Открыть</Button></ItemActions>
        </Item>
        <Item variant="outline" role="listitem">
          <ItemMedia variant="icon"><WrenchIcon /></ItemMedia>
          <ItemContent>
            <ItemTitle>Сварочный робот R-12</ItemTitle>
            <ItemDescription>На обслуживании до 14:00</ItemDescription>
          </ItemContent>
          <ItemActions><StatusBadge status="waiting" /></ItemActions>
        </Item>
      </ItemGroup>
      <Tabs default-value="shift">
        <TabsList variant="line">
          <TabsTrigger value="shift">Смена</TabsTrigger>
          <TabsTrigger value="day">Сутки</TabsTrigger>
          <TabsTrigger value="week">Неделя</TabsTrigger>
        </TabsList>
        <TabsContent value="shift" class="pt-2">Выпуск за смену: 1 284 шт.</TabsContent>
        <TabsContent value="day" class="pt-2">Выпуск за сутки: 3 902 шт.</TabsContent>
        <TabsContent value="week" class="pt-2">Выпуск за неделю: 26 410 шт.</TabsContent>
      </Tabs>
    </div>
    <Accordion type="single" collapsible default-value="a" class="max-w-xl">
      <AccordionItem value="a">
        <AccordionTrigger>Как создать заявку?</AccordionTrigger>
        <AccordionContent>Нажмите «Создать заявку» на главной, выберите оборудование и опишите неисправность.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="b">
        <AccordionTrigger>Кто получает уведомления?</AccordionTrigger>
        <AccordionContent>Мастер участка и назначенный исполнитель.</AccordionContent>
      </AccordionItem>
    </Accordion>
  </Section>

  <Section id="more" title="Под кат и прокрутка">
    <div class="grid gap-6 md:grid-cols-2">
      <ShowMoreList :items="EVENTS" :initial="3" :step="3">
        <template #item="{ item }">
          <div class="flex gap-3 border-b py-1.5 text-sm"><span class="font-mono text-muted-foreground tabular-nums">{{ item.time }}</span>{{ item.text }}</div>
        </template>
      </ShowMoreList>
      <div class="flex flex-col gap-4">
        <ExpandableText :lines="2">
          Пресс остановлен для замены уплотнений гидроцилиндра. Обнаружена течь масла в районе штока, уровень масла в баке снизился на 12 %. Заказаны
          уплотнения из резервного склада, ориентировочное время ремонта — 3 часа. После ремонта необходима проверка давления и пробный цикл.
        </ExpandableText>
        <ScrollArea class="h-32 rounded-lg border" tabindex="0" aria-label="Журнал событий">
          <div class="flex flex-col p-3 text-sm">
            <span v-for="e in EVENTS" :key="e.time" class="py-1">{{ e.time }} — {{ e.text }}</span>
          </div>
        </ScrollArea>
      </div>
    </div>
  </Section>

  <Section id="nav-bits" title="Путь, страницы, пусто">
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem><BreadcrumbLink href="#">Техобслуживание</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbLink href="#">Заявки</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbPage>ЗН-2026-00481</BreadcrumbPage></BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
    <Pagination>
      <PaginationContent>
        <PaginationItem><PaginationPrevious /></PaginationItem>
        <PaginationItem><PaginationLink>1</PaginationLink></PaginationItem>
        <PaginationItem><PaginationLink is-active>2</PaginationLink></PaginationItem>
        <PaginationItem><PaginationLink>3</PaginationLink></PaginationItem>
        <PaginationItem><PaginationEllipsis /></PaginationItem>
        <PaginationItem><PaginationNext /></PaginationItem>
      </PaginationContent>
    </Pagination>
    <Empty class="border">
      <EmptyHeader>
        <EmptyMedia variant="icon"><InboxIcon /></EmptyMedia>
        <EmptyTitle>Заявок нет</EmptyTitle>
        <EmptyDescription>Новые заявки появятся здесь.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent><Button>Создать заявку</Button></EmptyContent>
    </Empty>
  </Section>
</template>
