<script setup lang="ts">
import { FactoryIcon, WrenchIcon } from "@lucide/vue"
import {
  Button,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
  ScrollArea,
  Separator,
  StatusBadge,
} from "@mgc/ui-vue"
</script>

<template>
  <div class="grid w-full gap-6 md:grid-cols-2">
    <ItemGroup>
      <Item variant="outline" role="listitem">
        <ItemMedia variant="icon"><FactoryIcon /></ItemMedia>
        <ItemContent>
          <ItemTitle>Линия окраски №2</ItemTitle>
          <ItemDescription>Работает, OEE 82 %</ItemDescription>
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
    <ScrollArea class="h-40 rounded-lg border">
      <div class="p-3 text-sm">
        <div v-for="n in 12" :key="n">
          <p class="py-2">Событие {{ n }}</p>
          <Separator />
        </div>
      </div>
    </ScrollArea>
  </div>
</template>
