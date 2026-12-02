<script setup lang="ts">
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@mgc/ui-vue"
</script>

<template>
  <div class="flex w-full flex-col items-start gap-6">
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem><BreadcrumbLink href="#navigation">Оборудование</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbPage>Пресс П-400</BreadcrumbPage></BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
    <Tabs default-value="shift">
      <TabsList variant="line">
        <TabsTrigger value="shift">Смена</TabsTrigger>
        <TabsTrigger value="day">Сутки</TabsTrigger>
      </TabsList>
      <TabsContent value="shift" class="pt-2 text-sm">Выпуск за смену: 1 284 шт.</TabsContent>
      <TabsContent value="day" class="pt-2 text-sm">Выпуск за сутки: 3 902 шт.</TabsContent>
    </Tabs>
    <Pagination class="mx-0 w-auto">
      <PaginationContent>
        <PaginationItem><PaginationPrevious /></PaginationItem>
        <PaginationItem><PaginationLink>1</PaginationLink></PaginationItem>
        <PaginationItem><PaginationLink is-active>2</PaginationLink></PaginationItem>
        <PaginationItem><PaginationEllipsis /></PaginationItem>
        <PaginationItem><PaginationNext /></PaginationItem>
      </PaginationContent>
    </Pagination>
  </div>
</template>
