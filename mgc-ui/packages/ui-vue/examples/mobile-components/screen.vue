<script setup lang="ts">
import { BellIcon, ClipboardListIcon, HouseIcon } from "@lucide/vue"
import { ref } from "vue"
import { BottomNav, ChipScroller, Item, ItemContent, ItemDescription, ItemTitle, MobileHeader, MobileSection } from "@mgc/ui-vue"

const tab = ref("requests")
const filter = ref("all")
const back = ref(0)
const NAV = [
  { id: "home", label: "Главная", icon: HouseIcon },
  { id: "requests", label: "Заявки", icon: ClipboardListIcon, badge: 3 },
  { id: "alerts", label: "События", icon: BellIcon },
]
const FILTERS = [
  { value: "all", label: "Все", count: 12 },
  { value: "mine", label: "Мои", count: 3 },
  { value: "late", label: "Просрочены", count: 1 },
]
</script>

<template>
  <div class="mx-auto flex h-[30rem] w-full max-w-sm flex-col overflow-hidden rounded-2xl border bg-background">
    <MobileHeader title="Заявки" :subtitle="back ? 'Нажато «Назад»' : 'Прессовый цех'" show-back @back="back += 1" />
    <div class="flex-1 overflow-y-auto" tabindex="0" role="region" aria-label="Список заявок">
      <ChipScroller v-model="filter" :options="FILTERS" aria-label="Фильтр заявок" />
      <MobileSection title="Сегодня">
        <div class="flex flex-col gap-2 px-4">
          <Item v-for="n in 3" :key="n" variant="outline">
            <ItemContent>
              <ItemTitle>ЗН-2026-0048{{ n }}</ItemTitle>
              <ItemDescription>Течь масла, пресс П-400</ItemDescription>
            </ItemContent>
          </Item>
        </div>
      </MobileSection>
    </div>
    <BottomNav v-model="tab" :items="NAV" />
  </div>
</template>
